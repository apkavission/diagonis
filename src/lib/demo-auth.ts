
export type DemoRole = "patient" | "staff" | "admin";

export type DemoUser = {
    id: string;
    name: string;
    email: string;
    password: string;
    role: DemoRole;
    createdAt: string;
};

export type DemoSession = {
    id: string;
    name: string;
    email: string;
    role: DemoRole;
    loggedInAt: string;
};

type AuthResult =
    | { success: true; user: DemoUser }
    | { success: false; message: string };

const DEMO_USERS_KEY = "nexalab-demo-users";
const DEMO_SESSION_KEY = "nexalab-demo-session";

const SEEDED_USERS: DemoUser[] = [
    {
        id: "demo-patient-001",
        name: "Demo Patient",
        email: "patient@nexalab.demo",
        password: "Patient@123",
        role: "patient",
        createdAt: "2026-01-01T09:00:00.000Z",
    },
    {
        id: "demo-staff-001",
        name: "Demo Laboratory Staff",
        email: "staff@nexalab.demo",
        password: "Staff@123",
        role: "staff",
        createdAt: "2026-01-01T09:00:00.000Z",
    },
    {
        id: "demo-admin-001",
        name: "Demo Administrator",
        email: "admin@nexalab.demo",
        password: "Admin@123",
        role: "admin",
        createdAt: "2026-01-01T09:00:00.000Z",
    },
];

function isBrowser() {
    return typeof window !== "undefined";
}

function normalizeEmail(email: string) {
    return email.trim().toLowerCase();
}

/**
 * Returns saved demo users.
 * Seeded accounts are created on first browser visit.
 */
export function getDemoUsers(): DemoUser[] {
    if (!isBrowser()) return [];

    try {
        const saved = localStorage.getItem(DEMO_USERS_KEY);

        if (!saved) {
            localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(SEEDED_USERS));
            return SEEDED_USERS;
        }

        const parsed: unknown = JSON.parse(saved);

        if (!Array.isArray(parsed)) {
            localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(SEEDED_USERS));
            return SEEDED_USERS;
        }

        // Keep seeded accounts available if older local data is present.
        const users = parsed as DemoUser[];
        const existingEmails = new Set(
            users.map((user) => normalizeEmail(user.email))
        );

        const missingSeededUsers = SEEDED_USERS.filter(
            (user) => !existingEmails.has(normalizeEmail(user.email))
        );

        if (missingSeededUsers.length > 0) {
            const updated = [...users, ...missingSeededUsers];
            localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(updated));
            return updated;
        }

        return users;
    } catch {
        localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(SEEDED_USERS));
        return SEEDED_USERS;
    }
}

function saveDemoUsers(users: DemoUser[]) {
    if (!isBrowser()) return;
    localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(users));
}

function toSession(user: DemoUser): DemoSession {
    return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        loggedInAt: new Date().toISOString(),
    };
}

export function getDashboardPath(role: DemoRole): string {
    switch (role) {
        case "patient":
            return "/patient/dashboard";
        case "staff":
            return "/staff/dashboard";
        case "admin":
            return "/admin/dashboard";
        default:
            return "/";
    }
}

/**
 * Reads the current browser demo session.
 */
export function getDemoSession(): DemoSession | null {
    if (!isBrowser()) return null;

    try {
        const raw = localStorage.getItem(DEMO_SESSION_KEY);
        if (!raw) return null;

        const session = JSON.parse(raw) as DemoSession;

        if (
            !session ||
            !session.id ||
            !session.email ||
            !["patient", "staff", "admin"].includes(session.role)
        ) {
            localStorage.removeItem(DEMO_SESSION_KEY);
            return null;
        }

        return session;
    } catch {
        localStorage.removeItem(DEMO_SESSION_KEY);
        return null;
    }
}

export function saveDemoSession(user: DemoUser): DemoSession {
    const session = toSession(user);

    if (isBrowser()) {
        localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(session));
    }

    return session;
}

/**
 * Login using the role already assigned to the saved account.
 * The UI never asks the user to select a role.
 */
export function loginDemoUserAuto(
    email: string,
    password: string
): AuthResult {
    const normalizedEmail = normalizeEmail(email);

    if (!normalizedEmail || !password) {
        return {
            success: false,
            message: "Please enter your email address and password.",
        };
    }

    const user = getDemoUsers().find(
        (item) => normalizeEmail(item.email) === normalizedEmail
    );

    if (!user) {
        return {
            success: false,
            message: "No account found with this email address.",
        };
    }

    if (user.password !== password) {
        return {
            success: false,
            message: "The password you entered is incorrect.",
        };
    }

    saveDemoSession(user);

    return {
        success: true,
        user,
    };
}

/**
 * Backward-compatible login function for existing dashboard/code usage.
 */
export function loginDemoUser(
    email: string,
    password: string,
    role?: DemoRole
): AuthResult {
    const result = loginDemoUserAuto(email, password);

    if (!result.success) return result;

    if (role && result.user.role !== role) {
        clearDemoSession();

        return {
            success: false,
            message: "This account does not have the requested access.",
        };
    }

    return result;
}

type RegisterInput = {
    name: string;
    email: string;
    password: string;
    role?: DemoRole;
};

/**
 * New public registrations are always Patient accounts.
 * Staff and Admin roles are reserved for the pre-seeded demo accounts.
 */
export function registerDemoUser(input: RegisterInput): AuthResult {
    const name = input.name.trim();
    const email = normalizeEmail(input.email);
    const password = input.password;

    if (name.length < 2) {
        return {
            success: false,
            message: "Please enter your full name.",
        };
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return {
            success: false,
            message: "Please enter a valid email address.",
        };
    }

    if (password.length < 8) {
        return {
            success: false,
            message: "Your password must contain at least 8 characters.",
        };
    }

    const users = getDemoUsers();

    const alreadyExists = users.some(
        (user) => normalizeEmail(user.email) === email
    );

    if (alreadyExists) {
        return {
            success: false,
            message: "An account with this email already exists. Please log in.",
        };
    }

    const newUser: DemoUser = {
        id: `patient-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name,
        email,
        password,
        role: "patient",
        createdAt: new Date().toISOString(),
    };

    saveDemoUsers([...users, newUser]);
    saveDemoSession(newUser);

    return {
        success: true,
        user: newUser,
    };
}

export function clearDemoSession() {
    if (!isBrowser()) return;
    localStorage.removeItem(DEMO_SESSION_KEY);
}

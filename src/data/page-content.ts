
import { publicImages, serviceCategories } from "@/data/public-content";

export const pageContent = {
    about: {
        eyebrow: "Who we are",
        title: "Science with",
        highlight: "a human perspective.",
        description: "Discover a diagnostic experience designed around scientific care, clarity, and patient confidence.",
        image: publicImages.laboratory,
        imageAlt: "Modern medical laboratory",
        introTitle: "A clearer approach to diagnostic services.",
        introDescription: "NexaLab is a reusable digital platform concept for diagnostic centres. The actual client's background, mission, vision, and verified achievements will be configured after confirmation.",
        introImage: publicImages.scientist,
        introImageAlt: "Laboratory professional working with diagnostic equipment",
        cardsTitle: "The principles behind the experience",
        cardsDescription: "A patient-focused digital experience supported by responsible laboratory workflows.",
        cards: [
            { title: "Patient confidence", description: "Clear information and secure access to personal diagnostic records." },
            { title: "Scientific responsibility", description: "Medical information and laboratory workflows should follow approved professional procedures." },
            { title: "Clear communication", description: "Understand the next step in your diagnostic journey." },
            { title: "Privacy by design", description: "Patient information should remain confidential and appropriately protected." },
            { title: "Continuous improvement", description: "A flexible digital experience that can evolve with the centre." },
            { title: "Professional accountability", description: "Results and medical information must be reviewed by appropriately authorized professionals." }
        ],
        note: "Company history, mission statements, certifications, awards, experience, and professional achievements must be confirmed by the business before publication."
    },

    services: {
        eyebrow: "Our capabilities",
        title: "A connected world of",
        highlight: "diagnostic services.",
        description: "Explore proposed laboratory service categories and learn how the diagnostic journey is organized.",
        image: publicImages.equipment,
        imageAlt: "Diagnostic laboratory equipment",
        introTitle: "The right information starts with the right investigation.",
        introDescription: "Explore the proposed diagnostic service categories. The actual laboratory service list will be published only after Unilab confirms its available investigations.",
        introImage: publicImages.microscope,
        introImageAlt: "Microscope in a medical laboratory",
        cardsTitle: "Diagnostic service categories",
        cardsDescription: "Select a category to explore its information.",
        cards: serviceCategories.map((item) => ({
            title: item.title,
            description: item.description,
            href: `/services/${item.slug}`
        })),
        note: "The categories displayed are proposed catalogue structures. They are not confirmation that Unilab currently provides each service."
    },

    "how-it-works": {
        eyebrow: "The patient journey",
        title: "Every step,",
        highlight: "made clearer.",
        description: "Understand the planned journey from test enquiry and sample registration to authorized report access.",
        image: publicImages.samples,
        imageAlt: "Diagnostic sample preparation",
        introTitle: "A connected journey from enquiry to report.",
        introDescription: "The platform is designed to make each stage easier to understand while respecting the laboratory's approved operating procedures.",
        introImage: publicImages.laboratory,
        introImageAlt: "Clinical laboratory workspace",
        cardsTitle: "Six stages of your journey",
        cardsDescription: "A general workflow model that can be adapted to the centre's actual processes.",
        cards: [
            { title: "Choose a test", description: "Explore the approved catalogue and understand the available options.", href: "/tests" },
            { title: "Request an appointment", description: "Submit your request for centre confirmation.", href: "/book-test" },
            { title: "Sample registration", description: "Your sample is registered using an identification workflow." },
            { title: "Laboratory processing", description: "The laboratory processes the sample according to approved procedures." },
            { title: "Result verification", description: "Authorized professionals review and verify results." },
            { title: "Secure report access", description: "Access published reports through an authorized patient account.", href: "/patient-information" }
        ]
    },

    team: {
        eyebrow: "The people behind the process",
        title: "Expertise deserves",
        highlight: "a human face.",
        description: "Meet the professionals who support the laboratory and patient experience.",
        image: publicImages.team,
        imageAlt: "Healthcare professionals in a clinical setting",
        introTitle: "People, professionalism, and responsibility.",
        introDescription: "The team directory will feature actual staff members, their approved biographies, roles, qualifications, and professional credentials.",
        introImage: publicImages.scientist,
        introImageAlt: "Medical professional working in a laboratory",
        cardsTitle: "Team directory",
        cardsDescription: "Verified profiles will appear here after approval by the centre.",
        cards: [
            { title: "Laboratory leadership", description: "Approved leadership profiles and responsibilities will be displayed here." },
            { title: "Laboratory professionals", description: "Verified laboratory scientist and technician profiles will be displayed here." },
            { title: "Patient support", description: "Approved patient registration and support team profiles will be displayed here." }
        ],
        note: "No staff names, photographs, qualifications, licences, or professional titles are invented in this demo."
    },

    "patient-information": {
        eyebrow: "Patient information",
        title: "Know what to expect.",
        highlight: "Feel more prepared.",
        description: "Find general information about bookings, preparation, sample registration, and secure reports.",
        image: publicImages.consultation,
        imageAlt: "Healthcare professional in a patient consultation",
        introTitle: "Information that helps you prepare.",
        introDescription: "Test-specific instructions must always be approved by qualified laboratory personnel. General website information is not a replacement for professional medical advice.",
        introImage: publicImages.samples,
        introImageAlt: "Laboratory sample containers",
        cardsTitle: "Patient information centre",
        cardsDescription: "Explore the essential information areas.",
        cards: [
            { title: "Before your test", description: "Follow only the preparation instructions approved for your specific test.", href: "/tests" },
            { title: "Appointment information", description: "Understand how to submit and confirm an appointment.", href: "/book-test" },
            { title: "Sample collection", description: "Find out what to expect during the centre's confirmed collection process." },
            { title: "Report access", description: "Learn about secure access to published reports." },
            { title: "Privacy and confidentiality", description: "Understand how personal and diagnostic information should be protected." },
            { title: "Frequently asked questions", description: "Find answers to common questions." }
        ]
    },

    resources: {
        eyebrow: "Knowledge centre",
        title: "Better information.",
        highlight: "Better conversations.",
        description: "Explore educational laboratory information and health awareness resources.",
        image: publicImages.research,
        imageAlt: "Scientific research and laboratory work",
        introTitle: "Knowledge that supports informed conversations.",
        introDescription: "The resource centre will host educational articles reviewed and approved before publication by appropriately qualified professionals.",
        introImage: publicImages.microscope,
        introImageAlt: "Scientific laboratory research",
        cardsTitle: "Explore the resource library",
        cardsDescription: "The following are planned educational content categories.",
        cards: [
            { title: "Understanding laboratory tests", description: "Educational explanations of common laboratory testing concepts." },
            { title: "Preventive health awareness", description: "General educational material on preventive health." },
            { title: "Laboratory science", description: "Articles about laboratory processes and scientific concepts." },
            { title: "Patient preparation guides", description: "Approved, test-specific patient preparation information." },
            { title: "Diagnostic technology", description: "Educational information about diagnostic equipment and technology." },
            { title: "Frequently asked questions", description: "Answers to common non-emergency laboratory questions." }
        ],
        note: "Educational content will be published only after appropriate professional review. No diagnostic advice is provided by this resource directory."
    }
};

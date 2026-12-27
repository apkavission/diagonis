# NexaLab Diagnostics — Phase 1

Reusable diagnostic-centre website and management platform starter.

## 1. Create the project

```powershell
npx create-next-app@latest nexalab-diagnostics --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm
cd nexalab-diagnostics
```

When asked about React Compiler, choose **No** for this starter.

## 2. Replace the starter files

Copy the contents of this Phase 1 package into the project folder and allow files to be replaced. The `src` directory and root configuration files are included.

## 3. Install dependencies

```powershell
npm install
```

## 4. Start development

```powershell
npm run dev
```

Open http://localhost:3000

## 5. Verify production compilation

```powershell
npm run build
```

## Phase 1 includes

- Tailwind CSS v4 styling foundation
- Dark-first theme provider with light-mode toggle
- Shared public header and footer
- Responsive navigation
- Motion reveal and animated CTA components
- Reusable online image component using Next Image
- Homepage visual foundation
- Reduced-motion support
- Supabase packages installed for later secure backend phases

## Important

This is the reusable NexaLab starter brand. Replace brand-specific copy, contact information, locations, services, prices, team details, and credentials only after the actual client confirms them. Do not enter real patient data in this starter.

Supabase credentials are intentionally not configured in Phase 1. Authentication, database schema, RLS, and private report storage will be implemented in their dedicated phases."# diagonis" 

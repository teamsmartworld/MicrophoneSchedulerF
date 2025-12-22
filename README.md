## MicrophoneScheduler – Frontend

**MicrophoneScheduler** is a Single Page Application (SPA) built with **React + Vite** for **Teaterstickorna**, created as part of the **Lexicon Växjö Fullstack Developer** course.  
Its goal is to provide an easy-to-use microphone scheduler for theatre productions, with clear role-based access for administrators, directors and actors.

---

## Features & Roles

- **Administrator**
  - Create and manage theatre productions (acts, scenes).
  - Manage users and roles (promote/demote, delete users).
  - Create and edit characters, assign them to scenes.
  - Manage microphones and assign them to characters/scenes/productions.
  - Generate and adjust microphone schedules, export to Excel/PDF.

- **Director**
  - Overview of productions and microphone schedules.
  - Modify productions and schedules (where allowed by backend rules).
  - View actor comments on scenes.

- **Actor**
  - View personal microphone schedule per production.
  - Comment on scenes (visible to admins and directors).
  - View other actors’ schedules for coordination.

---

## Tech Stack

- **Core**
  - **React** (SPA UI)
  - **Vite** (build/dev server)
  - **React Router DOM** (client-side routing)
  - **React Bootstrap + Bootstrap** (layout & components)
  - **Axios** (HTTP client)

- **Supporting Libraries**
  - `react-cookie` – authentication and consent cookies.
  - `react-hook-form` – advanced form handling/validation.
  - `react-export-table-to-excel` – export schedules to Excel.
  - `@react-pdf/renderer` – render schedules as PDF.
  - `react-select` – enhanced dropdowns/select components.

- **Tooling**
  - **ESLint** with React and hooks plugins.
  - **Vite** for fast dev and optimized builds.

See `package.json` for exact versions.

---

## Getting Started

### Prerequisites

- **Node.js** (LTS recommended)
- **npm** (comes with Node)

### Install Dependencies

From the project root:

```bash
npm install
```

### Run in Development

```bash
npm run dev
```

This starts the Vite dev server (typically on `http://localhost:5173`).  
Make sure the backend API is running at `http://localhost:8080/api/v1` (or adjust `services/api.js` / `services/config.js` accordingly).

### Build for Production

```bash
npm run build
```

Creates an optimized build in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

Serves the built app locally with Vite’s preview server.

---

## Application Architecture

### Entry Point & Providers

- **File**: `src/main.jsx`
- Responsibilities:
  - Mount the app into `#root`.
  - Configure routing and global providers:

```jsx
<BrowserRouter>
  <GlobalProvider>
    <ThemeProvider>
      <CookiesProvider>
        <NavBar />
        <Routes>
          {/* main routes */}
        </Routes>
        {/* <Footer /> */}
      </CookiesProvider>
    </ThemeProvider>
  </GlobalProvider>
</BrowserRouter>
```

- **`GlobalProvider`** (`src/components/context.jsx`)
  - Legacy/global UI state:
    - Background gradients for pages and dashboard.
    - Footer styles.
    - A large set of text labels used by older components (especially in Dashboard).

- **`ThemeProvider`** (`src/hooks/useTheme.jsx`)
  - Handles **dark/light theme** and **language** (`en`/`sv`).
  - Exposes:
    - `theme` – current theme object (colors, backgrounds, footer classes).
    - `currentTheme` – `'dark' | 'light'`.
    - `language` – `'en' | 'sv'`.
    - `toggleTheme()` – switches between dark/light.
    - `toggleLanguage()` – switches between English/Swedish.

- **`CookiesProvider`** (from `react-cookie`)
  - Enables cookie hooks throughout the app.

---

## Routing

### Top-Level Routes

Defined in `src/main.jsx`:

- `/` → `Home` (`src/pages/Home.jsx`)
- `/home` → `Home`
- `/register` → `Register` (`src/components/Register.jsx`)
- `/login` → `LogIn` (`src/pages/LogIn.jsx`)
- `/userservice` → `UserService` (`src/components/UserService.jsx`)
- `/dashboard/*` → `Dashboard` (`src/components/layout/Dashboard.jsx`)
- `/actorscenes` → `ActorScenes` (`src/components/ActorScenes.jsx`)
- `/about` → `About` (`src/components/About.jsx`)

### Dashboard Nested Routes

Inside `src/components/layout/Dashboard.jsx`:

- `/dashboard` → `ManageProductionHome`
- `/dashboard/scene` → `Scene`
- `/dashboard/character` → `Character`
- `/dashboard/characterScene` → `CharacterScene`
- `/dashboard/microphoneProduction` → `MicrophoneProduction`
- `/dashboard/microphone` → `Microphone`

These are accessed via a sidebar with role-based visibility for Admins and Directors.

---

## Authentication & Authorization

### Auth Hook

- **File**: `src/hooks/useAuth.js`
- Uses `react-cookie` and `react-router-dom`.

**API:**

- `login(jwtToken, userName, userRole)`
  - Sets session cookies: `jwtToken`, `userName`, `userRole` (path `/`).
- `logout()`
  - Clears the same cookies and redirects to `/`.
- `isAuthenticated()`
  - Returns `true` if `userName` cookie is non-empty.
- Role helpers:
  - `hasRole(role)`
  - `isAdmin()` → `ROLE_ADMINISTRATOR`
  - `isDirector()` → `ROLE_DIRECTOR`
  - `isActor()` → `ROLE_ACTOR`
- `user`
  - `{ name, role, token }` from cookies.

### API Service

- **File**: `src/services/api.js`
- Axios instance:
  - `baseURL`: `http://localhost:8080/api/v1`
  - Adds `Authorization: Bearer <jwtToken>` header from `jwtToken` cookie when present.

**Interceptors:**

- **Request**:
  - Reads `jwtToken` from `document.cookie` and sets `Authorization` header.
- **Response**:
  - On `401`:
    - Clears `jwtToken`, `userName`, `userRole` cookies.
    - Redirects to `/login`.

**Auth service helper:**

```js
export const authService = {
  login: (credentials) => api.post('/user/login', credentials),
  register: (userData) => api.post('/user/register', userData),
};
```

### Login Flow

- **File**: `src/pages/LogIn.jsx`
- Form fields: `userName`, `password`.
- On submit:
  - POST to `/api/v1/user/login` via `axios`.
  - On success:
    - Calls `useAuth().login(jwtToken, userName, userRole)`.
    - Redirects to `/`.
  - On error:
    - Shows a red `Alert` with “Login failed. Please check your credentials.”
    - Logs details to console.
- Page background: solid `#0A1C2E`.

### Register Flow

- **File**: `src/components/Register.jsx`
- Form fields: `userName`, `password`.
- On submit:
  - Calls `authService.register({ userName, password })`.
  - On success:
    - Immediately calls `authService.login({ userName, password })`.
    - On login success, uses `useAuth().login(...)` and redirects to `/`.
  - On error:
    - If HTTP status `492` → shows “User with the requested username already exists.”
    - Otherwise → “Registration failed. Please try again.”
- Page background: solid `#0A1C2E`.

### Seeded Super Admin

The backend seeds a **superAdmin** user (password typically `1234`).  
Recommended workflow:

1. Log in as **superAdmin**.
2. Create a new **Administrator** user.
3. Promote that user to Admin.
4. Delete the seeded `superAdmin` account.

---

## Theming & Localization

### Themes

- **File**: `src/styles/theme.js`
- Exports a `themes` object with:
  - `dark`:
    - `background` – gradient for main pages.
    - `dashboardBackground` – gradient for dashboard sidebar.
    - `text` / `footerClass` / `footerLinkClass` – colors and classes.
  - `light`:
    - Alternative palette for all of the above.

- **File**: `src/hooks/useTheme.jsx`
  - `ThemeProvider` holds:
    - `currentTheme` (`'dark' | 'light'`)
    - `language` (`'en' | 'sv'`)
  - Derived:
    - `theme = themes[currentTheme]`
  - Functions:
    - `toggleTheme()`
    - `toggleLanguage()`
  - Hook:

    ```js
    const { theme, currentTheme, language, toggleTheme, toggleLanguage } = useTheme();
    ```

### Translations

- **File**: `src/i18n/translations.js`
  - Holds dictionaries keyed by language (`en`, `sv`) and then by message key.

- **File**: `src/hooks/useTranslation.jsx`
  - Uses `language` from `useTheme()`.
  - Returns translation function `t(key)`:

    ```js
    const { t } = useTranslation();
    t('microphoneSchedule'); // returns localized value or key as fallback
    ```

- Usage examples:
  - `Home.jsx` – button labels for microphone schedule, productions, user service.
  - `NavBar` – “About”, “Register”, “Login”, “Sign out”, “Light theme”, “Dark theme”.

---

## Layout & Navigation

### Top NavBar

- **File in use**: `src/components/layout/NavBar.jsx`
- Uses `useTheme`, `useTranslation`, `useAuth`.
- Appearance:
  - Background color: `#0A1C2E`.
  - Text color: `#FFC012` for brands/links.
  - `sticky="top"`.
- Contents:
  - Logo (`Med-namn-transparent.png`) linking to `/home`.
  - Language toggle (England/Sweden flag) → switches `language` via `toggleLanguage`.
  - Theme toggle button → uses `toggleTheme` and translated label.
  - Links:
    - `About` → `/about`
    - If not authenticated:
      - `Register` → `/register`
      - `Login` → `/login`
    - If authenticated:
      - Button with `{user.name} {t('signOut')}` → calls `logout()`.

### Footer

- **File**: `src/components/Footer.jsx`
- Fixed to bottom of the viewport.
- Uses `GlobalContext` to get `footerRowClass` and `footerLinkText` for theme-aware styling.
- Currently shows application name and subtitle; quick links can be enabled via commented Nav section.

### Home Page

- **File**: `src/pages/Home.jsx`
- Uses:
  - `useTheme()` for background gradient (`theme.background`).
  - `useTranslation()` for labels.
  - `useAuth()` for role-based visibility.
  - `react-cookie` for cookie consent detection.
- Shows role-based navigation buttons:
  - Microphone schedule (`/actorscenes`) – Actor/Admin/Director.
  - Theatre productions (`/dashboard`) – Admin/Director.
  - User service (`/userservice`) – Admin only.

---

## Cookies & Consent

### Cookies in Use

- **Auth/session cookies** (session-based):
  - `jwtToken`
  - `userName`
  - `userRole`
  - Set on login, cleared on logout or HTTP 401.

- **Consent cookie**:
  - `cookieConsent`
  - Set in `src/components/CookieConsent.jsx` with a duration of **30 days**.

### Behaviour

- If `cookieConsent` is missing:
  - `CookieConsent` banner is displayed on the Home page.
- If auth cookies are missing or empty:
  - User is treated as logged out.
  - NavBar shows **Register** / **Login** instead of logout/user options.

---

## Production & Scheduling (High-Level)

Most theatre- and schedule-specific logic lives inside components under `src/components/`:

- `ManageProductionHome.jsx` – manage theatre productions.
- `Scene.jsx` – acts and scenes for a production.
- `Character.jsx` – character management.
- `CharacterScene.jsx` – mapping characters to scenes.
- `MicrophoneProduction.jsx` – assigning microphones to scenes/characters.
- `Microphone.jsx` – managing microphone inventory.
- `ActorScenes.jsx` – actor-facing microphone schedule + comment functionality.

These components rely heavily on `GlobalContext` labels and shared API/services and are routed through `/dashboard/*` and `/actorscenes`.

---

## Extending the Project

### Add a New Page/Route

1. Create a component under `src/components/` or `src/pages/` (e.g. `NewPage.jsx`).
2. Import and add a route in `src/main.jsx`:

   ```jsx
   import NewPage from "./components/NewPage.jsx";

   // inside <Routes>
   <Route path="/newpage" element={<NewPage />} />
   ```

3. Add a link to `src/components/layout/NavBar.jsx` if you want it in the top nav.
4. Add translation keys in `src/i18n/translations.js` and reference them via `useTranslation`.

### Call Backend APIs

- Prefer the shared `api` instance:

  ```js
  import api from '../services/api.js';

  const res = await api.get('/some/endpoint');
  ```

- Or extend `authService` / create new service modules in `src/services/` for new feature areas.

---

## Deployment Notes

- Frontend expects the backend at `http://localhost:8080/api/v1` by default.
  - Update `baseURL` in `src/services/api.js` and `config` in `src/services/config.js` for other environments.
- Build via `npm run build` and deploy the contents of `dist` to your static hosting or reverse-proxy server.
- Ensure that your server always serves `index.html` for client routes (e.g. `/dashboard`, `/actorscenes`, `/login`, etc.) so the SPA router can handle navigation.

---

## License & Credits

- Created as part of the **Lexicon Växjö Fullstack Developer** course.
- Built for **Teaterstickorna** to streamline microphone scheduling for theatre productions.

# Kasper — Personal Website

Source code for my personal portfolio website, hosted on Firebase Hosting at **[kvzpxr.web.app](https://kvzpxr.web.app)**. Built without a build step using semantic HTML, CSS custom properties, vanilla JavaScript ES modules, and Cloud Firestore.

## Pages & Features

- **Portfolio (`/`)** — Introduction, live age calculation, featured projects, a live **Development & Updates** timeline powered by Cloud Firestore (with static fallback), social links, persistent dark/light theme toggle, and `prefers-reduced-motion` support.
- **Minigames (`/minigames`)** — Six browser games written in vanilla JavaScript:
  - **Tic-Tac-Toe** (play against the computer)
  - **Memory Match** (card-pair matching)
  - **Memory Grid** (progressive sequence recall)
  - **Reaction Time** (millisecond timer with saved personal best)
  - **Guess the Number** (1–100 high/low)
  - **Snake** (HTML5 `<canvas>` with keyboard & on-screen D-pad controls)
- **Owner Panel (`/owner`)** — Google-authenticated editor for adding, reordering, and publishing entries to the *Development & Updates* timeline directly in Firestore.

## Featured Projects

- **[Carnox](https://carnoxs.web.app)** — Website for **Carnoxs**, a multipurpose Discord bot, featuring command documentation, live statistics, and feature highlights.
- **[Revision Town](https://revision-town.web.app)** — Study and revision web app with AI-assisted tools for generating study materials and organizing revision.

## Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES Modules)
- **Styling & Typography:** [Tailwind CSS](https://tailwindcss.com/) (CDN), [Font Awesome 6](https://fontawesome.com/), Google Fonts (*Outfit*)
- **Backend & Hosting:** [Firebase Hosting](https://firebase.google.com/docs/hosting), [Firebase Authentication](https://firebase.google.com/docs/auth), [Cloud Firestore](https://firebase.google.com/docs/firestore)
- **CI/CD:** GitHub Actions automatic deployment on pushes to `main`

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml         # Automatic Firebase Hosting deploy on push to main
├── public/
│   ├── index.html             # Main portfolio page
│   ├── minigame.html          # Browser minigames (served at /minigames)
│   ├── owner.html             # Authenticated timeline editor (served at /owner)
│   ├── firebase-config.js     # Public Firebase Web SDK configuration
│   └── profile.jpg            # Profile photo
├── .firebaserc                # Firebase project alias
├── firebase.json              # URL rewrites and HTTP security headers
├── LICENSE                    # MIT License
└── README.md
```

## Local Development & Deployment

No build step is required. To preview locally with Firebase Hosting rewrites and headers:

```bash
npx firebase-tools serve --only hosting
```

Pushes to the `main` branch automatically deploy to Firebase Hosting via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), authenticated using the `FIREBASE_SERVICE_ACCOUNT_KVZPXR` GitHub Actions repository secret.

## Connect

- **GitHub:** [@kvzpxr](https://github.com/kvzpxr)
- **Instagram:** [@kvzpxr_](https://www.instagram.com/kvzpxr_/)

## License

The source code in this repository is licensed under the [MIT License](LICENSE).

> **Note:** Personal assets and identity content — including `public/profile.jpg`, my name/handles, and personal biographical copy — are **© 2026 Kasper. All rights reserved.** Please replace them with your own if you fork or adapt this repository.

# TechBuddy Labs — Landing Page

A responsive startup landing page built with semantic HTML, custom CSS, and vanilla JavaScript.

## Features
- Responsive desktop and mobile layouts
- Mobile navigation menu
- Dark/light appearance toggle
- Services, approach, and company sections
- Contact form with client-side validation and accessible status feedback
- Hover transitions and subtle visual details

## Run locally
Open `index.html` in a browser. No build tools or dependencies are required.

## Contact form note
The form currently validates input in the browser and displays a confirmation. It does not send or store messages. Before production, connect it to a form provider (such as Formspree or Netlify Forms) or a backend endpoint.

## Deploy
Push this repository to GitHub. The included GitHub Actions workflow (`.github/workflows/pages.yml`) publishes the site to GitHub Pages on every push to `main`. In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. The live URL will appear there after the workflow succeeds.

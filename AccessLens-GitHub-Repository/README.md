# AccessLens — IAM Permissions Explorer

**A responsive IAM security dashboard prototype for identifying excessive and unused cloud permissions.**

## Live demo
After enabling GitHub Pages, the site will be available at:
`https://YOUR-GITHUB-USERNAME.github.io/YOUR-REPOSITORY-NAME/`

## Features
- Search identities, roles, cloud providers, and permissions
- Filter findings by risk, cloud provider, and finding type
- View permission scope, last-used signal, and risk level
- Review recommendations and risk distribution
- Navigate Overview, Permissions, and Access Reviews screens
- Simulate starting an access review
- Export illustrative findings to CSV
- Responsive layout for desktop and mobile

## Run locally
No build step or package installation is required.

1. Clone or download this repository.
2. Open `index.html` in a modern browser.

Or run a local server:

```bash
python -m http.server 8000
```

Open `http://localhost:8000`.

## Project documentation
- [`PROJECT_BRIEF.md`](PROJECT_BRIEF.md) — problem statement, persona, proposed screens, prioritization, success metrics, and engineering action items.
- [`docs/AccessLens_Annotated_Wireframes_and_User_Flow.pptx`](docs/AccessLens_Annotated_Wireframes_and_User_Flow.pptx) — annotated wireframes and user-flow presentation.

## Tech stack
- HTML
- CSS
- Vanilla JavaScript

## Important prototype note
This repository contains a front-end prototype with illustrative sample data. It does not connect to live AWS, Azure, or Google Cloud accounts. Review creation is simulated, and no real cloud permissions are modified.

For production use, add authenticated backend APIs, cloud-provider integrations, tenant isolation, audit logging, owner approvals, and safe remediation controls. Never revoke production access solely from an inactivity signal.

## Assignment summary
AccessLens helps security engineers find excessive or unused IAM permissions, understand risk context, and route uncertain access through an owner-led review process before remediation.

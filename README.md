# K M DEDEEP — Personal Portfolio

A minimal, responsive personal portfolio built exclusively with **HTML5**, **CSS3**, and **Vanilla JavaScript** — zero frameworks, zero build tools, and ready for instant deployment on **GitHub Pages** or **Vercel**.

## File Structure

```text
PORTFOLIO/
├── index.html      # Semantic HTML5 layout & accessible sections
├── css/
│   └── styles.css  # Dark/light design system, responsive grids & transitions
├── js/
│   ├── data.js     # Single place to edit personal info, skills, projects & milestones
│   └── main.js     # Theme toggle, mobile nav, filters, copy email, contact form & scroll reveal
└── README.md
```

## How to Customize

Open **`js/data.js`** to update:
- Personal details (`profile`: name, headline, email, college, year, location)
- Bio paragraphs (`aboutParagraphs`) and quick info cards (`highlights`)
- Social links (`socialLinks`: leave `url: ""` to keep unused links hidden)
- Focus areas and skills (`skills`)
- Real projects (`projects`: fill in `githubUrl` and `liveUrl` when published)
- Education entries (`education`)
- Achievements, certifications, and milestones (`achievements`)

## Preview Locally

Double-click `index.html` to open it directly in any browser — no install or build step required.

## Deployment

### GitHub Pages
1. Push this folder to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Source**, choose **Deploy from a branch**, select `main` and `/ (root)`, then click **Save**.

### Vercel
1. Push this folder to a GitHub repository (or drag-and-drop into Vercel).
2. Import the repository on Vercel with Framework Preset set to **Other** (no build command or output directory needed).
3. Click **Deploy**.

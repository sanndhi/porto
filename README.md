# Ihsan Anshary — Personal Portfolio

Live at: `https://[your-username].github.io/portfolio`

---

## How to Update Content

**All content lives in one place:** `script.js` — at the top in the `CONTENT` object.

### Update profile info
Edit the `name`, `title`, `tagline`, etc. fields at the top of the `CONTENT` object.

### Add a new project
In `script.js`, find `CONTENT.projects` and add a new object:
```js
{
  id: 4,
  title: "Your Project Title",
  short: "One sentence description.",
  overview: "Longer overview...",
  problem: "What problem does this solve?",
  approach: "How did you approach it?",
  tech: ["Python", "FastAPI"],
  status: "ongoing",       // "ongoing" | "planned" | "complete"
  statusLabel: "Ongoing",
  future: "What's next?",
  github: "https://github.com/...",   // or null
  demo: "https://yourapp.vercel.app"  // or null
}
```

### Add a new achievement
In `CONTENT.achievements`:
```js
{ year: "2025", title: "1st Place", event: "Competition Name", place: 1 }
// place: 1 = gold, 2 = silver, 0 = honorable mention
```

### Swap profile photo
Replace `assets/images/profile-placeholder.svg` with your photo (JPG/PNG/WebP).
Update the `<img>` src in `index.html` if using a different filename.

---

## Deploy to GitHub Pages

1. Create a repo named `portfolio` (or `[username].github.io` for a root domain)
2. Push all files to the `main` branch
3. Go to **Settings → Pages → Branch: main / root**
4. Your site will be live at `https://[username].github.io/portfolio`

---

## File Structure

```
portfolio/
├── index.html       ← HTML structure (sections)
├── style.css        ← All styles and design system
├── script.js        ← All content + interactivity
└── assets/
    ├── images/      ← Profile photo, project screenshots
    └── icons/       ← Skill icons (SVG)
```

## Tech Stack
- HTML5, CSS3, Vanilla JavaScript
- [AOS](https://michalsnik.github.io/aos/) — scroll animations
- [tsParticles](https://particles.js.org/) — hero particle background
- Google Fonts — Space Grotesk + Inter

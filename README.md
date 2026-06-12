# Every Good Work Ministries — Website

A premium, static marketing website built with HTML, CSS, and vanilla JavaScript. Designed in the Mercury.com / Apple.com register: vast whitespace, oversized confident typography, restrained color, and smooth scroll-driven animation.

No frameworks. No build tools. No server required. Just open `index.html` in a browser.

---

## Quick Start

1. Unzip the folder (or clone the repo).
2. Double-click `index.html` — the site opens in your browser immediately.
3. To edit content, open `js/content.js` in any text editor.

---

## How to Edit Text

All website text lives in one file: **`js/content.js`**

1. Open `js/content.js` in any text editor (VS Code, Notepad, TextEdit, etc.).
2. Find the text you want to change — it's organized by section with clear comments.
3. Change the text between the quotes.
4. Save the file and refresh your browser.

**Tip:** If your text contains an apostrophe, either use `\"double quotes\"` around the string or escape it with a backslash: `it\'s`.

---

## How to Add/Swap Photos

Place your photos in the `images/` folder with these exact filenames:

| Filename | Where It Appears | Recommended Size |
|----------|-----------------|-----------------|
| `hero.jpg` | Hero background (full-width) | 1920×1080 or wider |
| `mission.jpg` | Mission section accent photo | 800×700+ |
| `project-01.jpg` | First project card thumbnail | 800×600 |
| `project-01b.jpg` | First project lightbox (2nd photo) | 800×600 |
| `project-02.jpg` | Second project card thumbnail | 800×600 |
| `project-02b.jpg` | Second project lightbox (2nd photo) | 800×600 |
| `project-03.jpg` | Third project card thumbnail | 800×600 |
| `project-03b.jpg` | Third project lightbox (2nd photo) | 800×600 |
| `partner.jpg` | Partner section photo | 800×700+ |
| `logo.png` | Navigation logo (optional) | ~200×60, transparent PNG |

If any image file is missing, the site automatically shows a tasteful gradient placeholder — never a broken image icon.

**Tip:** Compress images before uploading (use TinyPNG or similar) to keep load times fast. Aim for under 300KB per image.

---

## How to Add a New Project

Projects are displayed as a gallery with clickable lightbox slideshows. To add a new project:

1. Open `js/content.js`.
2. Find the `projects.items` array.
3. Copy an existing project entry and paste it after the last one (add a comma after the previous entry's closing `}`).
4. Update the fields:
   - `title` — Short project name
   - `status` — `"Upcoming"`, `"In Progress"`, or `"Completed"`
   - `story` — 2-4 sentences about the project
   - `photos` — Array of image filenames (first one = card thumbnail)
5. Drop your photos into the `images/` folder.

Example:
```javascript
{
  title: "Youth Mentorship Kickoff",
  status: "Upcoming",
  story: "Walking alongside young people in our community. Providing guidance, support, and genuine connection.",
  photos: ["images/project-04.jpg", "images/project-04b.jpg", "images/project-04c.jpg"]
}
```

---

## How to Set Up Contact Forms (Formspree)

Both forms (Contact + Giving email capture) use Formspree — a free service that emails submissions to you without needing a backend.

1. Go to [formspree.io](https://formspree.io/) and create a free account.
2. Create a new form and set the email to `connect@everygoodworkministries.org`.
3. Copy your form ID from the endpoint URL (the part after `/f/`, e.g., `xyzabcde`).
4. Open `js/content.js`, scroll to the bottom, and replace `"REPLACE_WITH_FORM_ID"` with your ID.
5. Save. Both forms now work.

---

## How to Turn On the Donate Button

The Give section currently shows "Online giving coming soon" with an email signup. When you're ready to accept donations:

1. Open `js/content.js`.
2. Find the `give` section.
3. Change `givingLive: false` to `givingLive: true`.
4. Paste your donation page URL into `donateUrl` (e.g., `"https://paypal.me/yourlink"`).
5. Save. The badge and email form are automatically replaced with a live "Give Now" button.

---

## How to Deploy to Vercel (Free)

1. Go to [vercel.com](https://vercel.com/) and create a free account.
2. From your dashboard, click **Add New...** → **Project**.
3. Choose **"Import from Git"** or look for the drag-and-drop/upload option.
4. Drag your entire `every-good-work` folder into the upload area.
5. Click **Deploy**. Within seconds you'll have a live `.vercel.app` URL.
6. (Optional) Go to **Settings → Domains** to connect your custom domain.

That's it — your site is live.

---

## File Structure

```
every-good-work/
├── index.html          ← Main page
├── css/
│   └── styles.css      ← All styles and design tokens
├── js/
│   ├── content.js      ← ALL editable text + projects + settings
│   └── main.js         ← Animations, lightbox, forms, nav
├── images/
│   ├── hero.jpg        ← Hero background
│   ├── mission.jpg     ← Mission section
│   ├── project-01.jpg  ← Project 1 thumbnail
│   ├── project-01b.jpg ← Project 1 slideshow
│   ├── project-02.jpg  ← Project 2 thumbnail
│   ├── project-02b.jpg ← Project 2 slideshow
│   ├── project-03.jpg  ← Project 3 thumbnail
│   ├── project-03b.jpg ← Project 3 slideshow
│   ├── partner.jpg     ← Partner section
│   └── logo.png        ← Nav logo (optional)
└── README.md           ← This file
```

---

Built with care for Every Good Work Ministries.

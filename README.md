# Personal Website — Phuoc-Nguyen Bui

## File Structure

```
your-repo/
│
├── index.html          ← Page structure (rarely need to touch this)
│
├── css/
│   └── style.css       ← All visual styling, colors, layout
│
├── js/
│   ├── render.js       ← Builds the page from data.js (don't edit)
│   └── main.js         ← Scroll animations, nav highlight
│
├── data/
│   └── data.js         ← ✅ YOUR MAIN FILE — edit all content here
│
├── images/
│   ├── profile.jpg           ← Your profile photo
│   ├── pub_miccai2024.jpg    ← Paper thumbnail (MICCAI 2024)
│   ├── pub_artmed2025.jpg    ← Paper thumbnail (AIM 2025)
│   ├── pub_bibm2025.jpg
│   ├── pub_iccv2025.jpg
│   ├── pub_acmmm2025.jpg
│   ├── pub_ieeeaccess2023.jpg
│   ├── pub_bioeng2023.jpg
│   ├── pub_fdse2022.jpg
│   ├── pub_kips2021.jpg
│   ├── pub_preprint1.jpg
│   ├── pub_preprint2.jpg
│   ├── pub_preprint3.jpg
│   ├── pub_preprint4.jpg
│   └── pub_preprint5.jpg
│
└── CV__1_.pdf          ← Your CV file
```

---

## How to Update Content

**Almost everything is in `data/data.js`.** Open that file and edit:

| What to change | Where in data.js |
|---|---|
| Your name, title, tagline | `name`, `title`, `tagline` |
| Profile photo | `photo: "images/profile.jpg"` |
| About paragraphs | `about: [...]` |
| Stats (papers, years...) | `stats: [...]` |
| Add a publication | Add an entry to `publications: [...]` |
| Add a preprint | Add an entry to `preprints: [...]` |
| Add/edit a project | Edit `projects: [...]` |
| Education, experience | `education`, `experience` |
| Awards, activities | `awards`, `activities` |
| Skills | `skills: [...]` |
| Social links | `contact_links: [...]` |

---

## How to Add a Paper Thumbnail

1. Export a figure from your paper (the main architecture diagram works well)
2. Crop to roughly **landscape** shape, save as `.jpg`
3. Name it to match what's in `data.js` (e.g. `pub_miccai2024.jpg`)
4. Drop it in the `images/` folder
5. The website will automatically show it

---

## How to Change Colors

Open `css/style.css` and edit the `:root` block at the top:

```css
:root {
  --navy:       #0d2b5e;   ← dark headings, buttons
  --blue:       #1a4fa0;   ← button hover
  --sky:        #2e7dd1;   ← accents, links, eyebrows
  --light-blue: #e8f1fb;   ← backgrounds, tags
  --accent:     #c8a84b;   ← gold badges (Oral, Top 11%)
  --bg:         #ffffff;   ← page background
  --surface:    #f5f8fd;   ← alternate section background
  --border:     #dce6f4;   ← borders
  --text:       #1a1a2e;   ← body text
  --muted:      #5c6b85;   ← secondary text
}
```

---

## Deploying to GitHub Pages

Upload the **entire folder** to your GitHub repo (`yourusername.github.io`):
- All files and folders must be uploaded together
- Make sure `index.html` is at the root of the repo
- Enable GitHub Pages in Settings → Pages → Deploy from branch: `main`

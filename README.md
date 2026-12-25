# Neerav Mishra, portfolio

A one-page portfolio in plain HTML, CSS and a little JavaScript. No framework and no build step, so any static host can serve it as is.

## Files

| Path | What it is |
|---|---|
| `index.html` | All the content: hero, projects, experience, skills, education, contact |
| `assets/css/style.css` | Styles, including dark mode (colour tokens at the top) |
| `assets/js/main.js` | Theme toggle, project filters, copy email, scroll reveal |
| `assets/img/` | Project screenshots (WebP) and the counterfact chart (SVG) |
| `assets/Neerav-Mishra-Resume.pdf` | The resume behind the Resume buttons |

## Preview locally

Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
```

then visit http://localhost:8000.

## Common edits

- **Availability:** the pill at the top of the hero ("Open to remote internships · Available now") and the contact paragraph.
- **Numbers:** the `proofs.log` panel in the hero and the "Merged" column in the open source list. Recount merged PRs with
  `gh search prs --author itsnjstyle27 --merged --limit 100 -- -user:itsnjstyle27 -user:SK8-infi -user:singhsrijan46`
  (this leaves out your own repositories and two shared student projects).
- **A new project:** copy one `<article class="project">` block, give it `data-tags` from `fullstack`, `systems`, `ml`, and update the counts on the filter buttons.
- **Resume:** replace `assets/Neerav-Mishra-Resume.pdf` with the new file under the same name.

## Publish on GitHub Pages

1. Create a public repository named `itsnjstyle27.github.io`.
2. Push this folder to its `main` branch.
3. In the repository's Settings, open Pages and choose "Deploy from a branch", `main`, `/ (root)`.

The site then lives at https://itsnjstyle27.github.io.

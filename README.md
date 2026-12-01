# My personal website (starter)

Plain HTML + CSS + JavaScript. No packages to install. Project files use a small Node build script.

## Preview it
Double-click `index.html`. After adding or editing a project, run `node scripts/build-projects.js` first.

## Where to edit things
| I want to…                         | Edit this file       |
|------------------------------------|----------------------|
| Change my name, menu, footer links | `data/site.js`       |
| Write about me, add notes, interests | `data/content.js` |
| Add or edit a project | One JSON text file in `projects/personal/` or `projects/university/` |
| Change colours / fonts             | top of `css/style.css` |
| Add a new page                     | copy `interests.html`, rename it, change `data-page="..."`, add a function with that name in `js/main.js` under `pages`, and add it to `nav` in `data/site.js` |

## Adding long text
In `data/content.js`, wrap text in backticks and write normally:
`**bold**`, `*italic*`, `[link](https://...)`, `## Heading`, `- bullet`, and blank lines between paragraphs.

## Adding images
1. Drop the file in `images/` (keep them under ~500 KB; resize big photos first).
2. Use `"images/my-photo.jpg"` in the image field, or `![alt text](images/my-photo.jpg)` inside long text.

## Adding a project
Create a `.json` text file in `projects/personal/` or `projects/university/`, for example `projects/personal/my-project.json`:

```json
{
  "title": "Project title",
  "meta": "2026",
  "summary": "A short description.",
  "image": "images/my-project.png",
  "imageAlt": "Screenshot of the project",
  "tags": ["JavaScript", "Web"],
  "featured": true,
  "details": "## What I built\n\nMore information about the project.",
  "links": [
    { "label": "Live demo", "url": "https://example.com" }
  ]
}
```

`title` and `summary` are required; the other fields are optional. Set `featured` to `true` for a personal project to show it on the home page. Files are shown in filename order, so use a prefix such as `2026-01-` to control their order. Then run:

```sh
node scripts/build-projects.js
```

The script discovers `.json` files in both project folders and updates `data/projects.generated.js`. Commit that generated file along with your project files so the static site displays the latest projects.

## Adding a project walkthrough
Each project gets its own page. Add process steps to its `"walkthrough"` array; each step can contain explanatory text and as many pictures as you need:

```json
"walkthrough": [
  {
    "title": "Research and early sketches",
    "text": "Describe what you explored and how it informed the next step.",
    "images": [
      {
        "src": "images/my-project/sketches.png",
        "alt": "Early sketches for the project",
        "caption": "Initial layout explorations"
      },
      {
        "src": "images/my-project/transparent-detail.png",
        "alt": "Transparent close-up of the prototype",
        "caption": "A closer look at the prototype"
      }
    ]
  }
]
```

Put pictures in `images/` and use their relative paths. PNG and SVG pictures can keep transparent backgrounds, so the page shows through around the artwork. Every picture needs an `alt` description; captions are optional. Add more step objects to tell the story in order, and more image objects to show several pictures in a step. After editing the project JSON, run `node scripts/build-projects.js` again.

## Publishing a new note
Copy the block inside `posts: [ ... ]`, paste it at the top, change `id`, `title`, `date`, `summary`, `body`.

## Putting it online (free)
- **Netlify Drop**: drag this folder onto https://app.netlify.com/drop
- **GitHub Pages**: upload to a GitHub repo, then Settings → Pages. Every time you save a change on GitHub, the site updates.
- **Cloudflare Pages**: connect the same GitHub repo.

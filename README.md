# books-by-autumn

![Cover for *The Last Human*](./public/ebook_cover.jpg)

hi, i'm autumn~ This is the landing page for *The Last Human*, a queer sci-fi romance that’s existential, heartbreaking, and morally complex. Check it out [here](https://books-by-autumn.li)!

## tech used

* **Node (v22)**: primary JavaScript driver.
* **Astro** — Static site framework used to compile layouts and Markdown content into lightweight HTML/CSS.
* **Markdown**   (`src/content/page.md`)— Holds the page copy, anchor jump links, and how-to-obtain sections.
* **CSS (`src/layouts/Base.astro`)** — Handles the base layout, specific styling for jump links and social links, font choice (*Newsreader*), etc. Also contains the CSS generating the cute Martian design and starfield.
* **GitHub Pages & GitHub Actions** — Builds the static site on Node 22 and serves it on `books-by-autumn.li`.

## usage notes

After cloning, you can navigate the project as follows:

* **Install dependencies:**
  ```bash
  npm install
  ```
* **Run the local dev server:**
  ```bash
  npm run dev -- --host
  ```
    * use --host if your dev server and web browser are on different machines in the same local network (for example, if you're using the [pocket programming](https://github.com/jjayeon/pocket-programming) setup).

* **Build the static output:**
  ```bash
  npm run build
  ```
* **Preview the production build locally:**
  ```bash
  npm run preview
  ```
* **Publish to live:** Pushing commits to `main` triggers a GitHub Actions workflow that runs the Astro build and deploys the updated static files to GitHub Pages. Put briefly, push to main = commit to live, so be careful when pushing and use branches for staging.
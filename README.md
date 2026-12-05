# Site notes
- **News:** add a file `_posts/YYYY-MM-DD-short-title.md` with front matter `title:` and optional `category:` (Talk, Paper, Software...), then write the text below it.
- **Every published paper gets a News entry** (`category: Paper`), dated on the publication date: short intro with DOI link, the summary graphic (copy to `assets/news/`, 1200x1600, `class="fig infographic"`) above `<!--more-->`, then main findings and links to article, data and code. See the PLOS ONE posts from 2026 as template. Graphics usually sit in the paper's research folder under `kudos/infographic.png`.
- **Publications:** add an entry at the top of `_data/publications.yml`. Optional `image: /assets/journals/xyz.jpg` replaces the generated journal tile.
- Push to `main`; GitHub Pages rebuilds in ~1 min.

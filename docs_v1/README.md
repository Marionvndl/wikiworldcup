# docs_v1: the animated "data story" site

Jekyll site (same structure as `docs/`): the Wikispeedia World Championship data story with the globe intro,
scroll scenes and interactive charts.

## Where to edit
- Coaches: `_data/team.yml`. Put each photo in `assets/images/` and write its file name in `photo`
  (for example `maria.jpg`). With no photo, the page shows the initial.
- Text and page structure: `index.html` (one `<section>` per chapter).
- Style: `assets/css/story.css`. Fonts: `assets/fonts/`.
- Charts, games, intro animation and scroll effects: `assets/js/story.js`
  (the numbers read off notebook figures are in the chart code; replace them with the exact notebook values).
- Site title and `baseurl`: `_config.yml`.

## Preview and publish
Local preview: `bundle install && bundle exec jekyll serve`, then open `http://localhost:4000/wikiworldcup/`.
GitHub Pages serves one folder: to publish this version, set the Pages source to `/docs_v1`
(or copy its content into `docs/`).

# docs_story — version "data story" of the site

Second version of the website, following the structure of the data story (ADA_story.pdf):

1. Title page · 2. Introduction (rules, dataset, coaches) · 3. Research questions · 4. Summary ·
5.0 Lexicon · 5.1 Setting the difficulty levels · 5.2 Strategies (a: path vs difficulty, b: read the whole article) ·
6. Conclusion · 7. Bonus: championship simulation.

The first version in `docs/` is unchanged. To publish this one instead, replace the content of `docs/` with this folder
(same `baseurl`).

## Where to edit

- Text: `index.html` (one long page, one `<section>` per chapter).
- Coaches: `_data/team.yml` (put photos in `assets/images/` and write the file name in `photo`).
- Figures from the notebooks: `assets/images/`.
- Interactive widgets: `assets/js/story.js`. The numbers at the top of the file (`DECILES`, `LEVELS`, `OR_HUB`, `OR_TOPIC`)
  were read from the figures of the PDF: replace them with the exact values exported from the notebooks.
- Style: `assets/css/story.css` (plain CSS, colors at the top).

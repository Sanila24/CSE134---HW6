# Portfolio pages in Eleventy

This exercise builds the DineRoute and SubSight pages from my portfolio.
Both pages use the shared footer in `src/_includes/footer.njk`.

## Install, build, and preview

From the Homework 5 repository root, run:

```bash
cd ssg-exercise
npm install
npm run build
npm start
```

Open both pages in your browser:

- DineRoute: http://localhost:8080/index.html
- SubSight: http://localhost:8080/subsight.html

If Eleventy prints a different port in the terminal, use that port instead.
The generated HTML is in `_site/`.

## Verify the shared footer

1. Open both pages and scroll to the footer on each.
2. Edit the text in `src/_includes/footer.njk` and save it.
3. With `npm start` running, Eleventy automatically rebuilds both pages.
4. Refresh both tabs and confirm that both footers show the new text.
5. Press Ctrl+C in the terminal to stop the preview server.
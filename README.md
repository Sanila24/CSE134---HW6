# CSE 134B Homework 5

## Cat Facts component

The Cat Facts component appears on the portfolio homepage in `index.html`.
Visitors can request a live cat fact and choose whether to show its character
count.

When a visitor activates **Get a live cat fact**, the component sends a GET
request to `https://catfact.ninja/fact`. While it waits, the button is disabled
and the status reads “Loading a cat fact…”.

When the request succeeds, the component checks the HTTP status, parses the
JSON, and verifies that the `fact` field contains a nonempty string. It uses
`textContent` to update the displayed fact and character count without reloading
the page. The status changes to “Live cat fact loaded.” and the button becomes
available again.

If the request fails or the response is invalid, the current fact stays visible.
The component displays an error message and a **Try again** button so the visitor
can retry without reloading.

The **Hide fact details** and **Show fact details** button toggles the
component’s `compact` attribute. The page saves the selected mode in
`localStorage` under `hw5-cat-facts-mode` and restores it on the next visit.
With JavaScript disabled, visitors can read a sample fact and use the
portfolio navigation.

## Static site generator exercise

The Eleventy project is in `ssg-exercise/`. Its local preview includes two
pages from my portfolio:

- **DineRoute** at `/index.html`
- **SubSight** at `/subsight.html`

Both pages use the shared footer in `ssg-exercise/src/_includes/footer.njk`.
Editing that file and rebuilding updates the footer on both pages.

See the [exercise README](ssg-exercise/README.md) for the commands to install
dependencies, build the pages, and preview them locally.

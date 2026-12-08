export default function (config) {
    const copiedItems = [
        "styles.css",
        "theme.js",
        "project-browser.js",
        "project-explorer.js",
        "source-update.js",
        "form.js",
        "images",
        "media",
        "part1",
        "personal",
        "professional",
        "contacts.html",
        "experiments.html",
        "form-no-js.html",
        "form-with-js.html"
    ];

    for (const item of copiedItems) {
        config.addPassthroughCopy(`src/${item}`);
    }

    return {
        dir: {
            input: "src",
            includes: "_includes",
            output: "_site"
        },
        templateFormats: ["njk"]
    };
}
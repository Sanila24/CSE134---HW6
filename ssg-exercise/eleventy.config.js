export default function (config) {
    config.addPassthroughCopy("src/styles.css");
    config.addPassthroughCopy("src/theme.js");

    return {
        dir: {
            input: "src",
            output: "_site"
        }
    };
}
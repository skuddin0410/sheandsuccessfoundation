export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/images": "images", "src/css": "css", "src/js": "js", "src/admin": "admin", "src/_redirects": "_redirects" });
  eleventyConfig.addCollection("stories", (api) =>
    api.getFilteredByGlob("src/stories/*.md").filter((s) => !s.data.draft).sort((a, b) => b.date - a.date)
  );
  eleventyConfig.addFilter("readableDate", (d) =>
    new Date(d).toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })
  );
  eleventyConfig.addFilter("readMinutes", (content) => Math.max(1, Math.round(String(content || "").replace(/<[^>]+>/g, " ").split(/\s+/).length / 220)));
  return { dir: { input: "src", output: "_site", includes: "_includes", data: "_data" }, htmlTemplateEngine: "njk", markdownTemplateEngine: "njk" };
}

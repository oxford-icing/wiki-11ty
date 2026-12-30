import eleventyNavigationPlugin from "@11ty/eleventy-navigation";
import katex from "katex";

export default function (eleventyConfig) {
  // Input and output directories
  eleventyConfig.setInputDirectory("src");
  eleventyConfig.setOutputDirectory("public");

  // Passthrough
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/fonts");
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/*.png");
  eleventyConfig.addPassthroughCopy("src/*.ico");
  eleventyConfig.addPassthroughCopy("src/site.webmanifest");
  eleventyConfig.addPassthroughCopy("src/_headers");

  // Navigation
  eleventyConfig.addPlugin(eleventyNavigationPlugin);

  // KaTeX
  eleventyConfig.addFilter("latex", (content) => {
    return content.replace(/\$\$(.+?)\$\$/g, (_, equation) => {
      const cleanEquation = equation
        .replace(/&lt;/g, "<") // less than
        .replace(/&gt;/g, ">") // greater than
        .replace(/<em>/g, "_") // rogue emphasis tags
        .replace(/<\/em>/g, "_");

      return katex.renderToString(cleanEquation, { throwOnError: false });
    });
  });

  // Alphabetical sorting of articles, categories
  eleventyConfig.addCollection("article", (collectionApi) => {
    return collectionApi
      .getFilteredByTag("article")
      .sort((a, b) => a.data.title.localeCompare(b.data.title));
  });
  eleventyConfig.addCollection("category", (collectionApi) => {
    return collectionApi
      .getFilteredByTag("category")
      .sort((a, b) => a.data.title.localeCompare(b.data.title));
  });
}

export const config = {
  markdownTemplateEngine: "njk",
  htmlTemplateEngine: "njk",
};

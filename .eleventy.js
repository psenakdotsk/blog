module.exports = function(eleventyConfig) {
  // Copy everything in 'public' straight to the root of _site/
  eleventyConfig.addPassthroughCopy({ "_public": "/" });
};
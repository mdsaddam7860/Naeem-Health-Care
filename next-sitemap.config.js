/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl:
    process.env.SITE_URL || "https://www.naeemhealthcarediagnosticcentre.com",
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  trailingSlash: true,
  outDir: "./out", // Ensures files are written into the exported static folder
  exclude: ["/api/*", "/404"],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
  },
};

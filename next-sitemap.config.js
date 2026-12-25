/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl:
    process.env.SITE_URL || "https://www.naeemhealthcarediagnosticcentre.com",
  generateRobotsTxt: true,
  generateIndexSitemap: false, // Generates sitemap.xml directly instead of sitemap-0.xml
  exclude: ["/api/*"],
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

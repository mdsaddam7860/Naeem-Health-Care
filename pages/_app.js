// pages/_app.js
import Head from "next/head";
import { useRouter } from "next/router";

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const baseUrl =
    process.env.SITE_URL || "https://www.naeemhealthcarediagnosticcentre.com";

  // Clean path (remove query strings) and match your sitemap trailing slash format
  const cleanPath = router.asPath.split("?")[0];
  const normalizedPath =
    cleanPath === "/"
      ? "/"
      : cleanPath.endsWith("/")
      ? cleanPath
      : `${cleanPath}/`;

  const canonicalUrl = `${baseUrl}${normalizedPath}`;

  // Block Vercel preview/development deployments from Google indexing
  const isPreview =
    process.env.NEXT_PUBLIC_PREVIEW === "1" ||
    process.env.VERCEL_ENV === "preview" ||
    process.env.VERCEL_ENV === "development";

  return (
    <>
      <Head>
        <link rel="canonical" href={canonicalUrl} />
        <meta
          name="robots"
          content={isPreview ? "noindex, nofollow" : "index, follow"}
        />
      </Head>
      <Component {...pageProps} />
    </>
  );
}

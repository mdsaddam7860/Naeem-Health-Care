// "npm run build" writes a plain static website into the out/ folder.
const preview = process.env.NEXT_PUBLIC_PREVIEW === '1';

module.exports = {
  output: 'export',
  trailingSlash: !preview,
  ...(preview ? { assetPrefix: '.' } : {}),
};

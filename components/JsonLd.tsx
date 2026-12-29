/** Structured data: tells search engines and AI tools what the page is about. */
export const JsonLd = ({ graph }: { graph: object[] }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c"),
    }}
  />
);

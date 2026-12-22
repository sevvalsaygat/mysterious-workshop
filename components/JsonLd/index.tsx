type JsonLdPropTypes = { data: Record<string, unknown> };

/*
 * Puts structured data (JSON-LD) into the page for search engines; nothing is shown.
 * "<" is escaped so text in the data can never close the <script> tag early.
 */
const JsonLd: React.FC<JsonLdPropTypes> = ({ data }) => {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
};

export default JsonLd;

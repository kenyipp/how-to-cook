export function JsonLd({ data }: { data: object }) {
  // "<" is escaped so that recipe text can never close the script tag
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replaceAll('<', '\\u003c') }} />;
}

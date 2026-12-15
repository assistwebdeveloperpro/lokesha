type SitemapSectionHeadingProps = {
  id: string;
  title: string;
};

const splitTitle = (title: string) => {
  const index = title.lastIndexOf(" in ");
  if (index === -1) return { main: title, accent: "" };
  return { main: title.slice(0, index), accent: title.slice(index + 1) };
};

export function SitemapSectionHeading({ id, title }: SitemapSectionHeadingProps) {
  const { main, accent } = splitTitle(title);

  return (
    <h2 id={id} className="text-xl font-bold text-navy-blue sm:text-2xl">
      {main} {accent && <span className="text-sky-500">{accent}</span>}
    </h2>
  );
}

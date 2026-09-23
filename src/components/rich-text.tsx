type RichTextProps = {
  html: string;
  as?: "p" | "span" | "h1" | "h2" | "h3" | "h4";
  className?: string;
};

/**
 * Renders a text field from src/content.js that contains HTML (<br>, &ndash;, …).
 * The content file is maintained by the team and trusted. Never pass user input
 * or data from external sources here — it is inserted without sanitising.
 */
export function RichText({
  html,
  as: Component = "p",
  className,
}: RichTextProps) {
  return (
    <Component
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

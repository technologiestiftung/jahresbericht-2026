import { createCn } from "cn/config";

/**
 * Class-name merging that knows the custom @theme tokens in src/index.css.
 * Without this, `cn("text-white text-body")` would drop `text-white` (it takes
 * `text-body` for a colour) and `rounded-hairline` would not replace `rounded-lg`.
 * Add new --text-*, --radius-* or --shadow-* tokens here as well.
 */
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "h1",
            "h1-mobile",
            "h2",
            "h2-mobile",
            "h3",
            "h3-mobile",
            "h4",
            "h4-mobile",
            "card-title",
            "card-title-mobile",
            "sticky-title",
            "body",
            "intro",
            "intro-mobile",
            "lead-mobile",
            "caption",
            "footer",
          ],
        },
      ],
      rounded: [{ rounded: ["hairline", "card"] }],
      shadow: [{ shadow: ["nav", "drop", "portrait"] }],
    },
  },
});

import { cn } from "@/lib/utils";

import { ReadMoreAccordion } from "@/components/read-more-accordion";
import { RichText } from "@/components/rich-text";
import type { ContentImage } from "@/content";

type PersonProps = {
  name: string;
  position: string;
  quote: string;
  img: ContentImage;
  /** Side of the portrait on desktop */
  imageSide?: "left" | "right";
  /** Long text shown in a "read more" accordion below the quote */
  accordionContent?: string;
};

export function Person({
  name,
  position,
  quote,
  img,
  imageSide = "left",
  accordionContent,
}: PersonProps) {
  return (
    <div
      className={cn(
        "mb-16 flex flex-col gap-16 md:mb-18 md:flex-row md:gap-0",
        imageSide === "right" && "md:flex-row-reverse",
      )}
    >
      <div className={imageSide === "right" ? "md:ml-20.5" : "md:mr-20.5"}>
        <div className='relative size-75 md:size-65'>
          <div
            role='img'
            aria-label={img.alt}
            className='absolute inset-0 z-2 bg-cover bg-center shadow-portrait'
            style={{ backgroundImage: `url(${img.src})` }}
          />
        </div>
      </div>
      <div className='flex-1'>
        <RichText
          html={`&bdquo;${quote}&ldquo;`}
          className='my-6 font-serif text-intro-mobile text-tsb-blue md:text-intro'
        />
        <p className='font-serif text-body font-bold text-tsb-blue'>{name}</p>
        <RichText
          html={position}
          className='mb-6 font-serif text-body text-tsb-blue'
        />
        {accordionContent && <ReadMoreAccordion html={accordionContent} />}
      </div>
    </div>
  );
}

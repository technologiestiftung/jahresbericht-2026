import { useRef } from "react";

import { RichText } from "@/components/rich-text";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import content from "@/content";
import ArrowIcon from "@/icons/arrow.svg?react";

type ReadMoreAccordionProps = {
  html: string;
  title?: string;
};

export function ReadMoreAccordion({
  html,
  title = content.labels.readForeword,
}: ReadMoreAccordionProps) {
  const triggerRef = useRef<HTMLDivElement>(null);

  // Like 2025: after opening, scroll so the beginning of the text is in view.
  const handleValueChange = (value: unknown[]) => {
    if (value.length === 0 || !triggerRef.current) return;
    const top = triggerRef.current.getBoundingClientRect().top + window.scrollY;
    const offset = window.innerWidth <= 768 ? window.innerHeight * 0.1 : 400;
    window.setTimeout(
      () => window.scrollTo({ top: top - offset, behavior: "smooth" }),
      400,
    );
  };

  return (
    <Accordion onValueChange={handleValueChange}>
      <AccordionItem value='content'>
        <div ref={triggerRef}>
          <AccordionTrigger className='cursor-pointer items-center rounded-none border-0 border-t-2 border-tsb-blue bg-tsb-tint px-6 py-2 select-none hover:no-underline **:data-[slot=accordion-trigger-icon]:hidden'>
            <span className='font-clan text-body font-bold text-tsb-blue'>
              {title}
            </span>
            <ArrowIcon
              aria-hidden
              className='size-7.5 transition-transform duration-250 ease-in-out group-aria-expanded/accordion-trigger:rotate-90'
            />
          </AccordionTrigger>
        </div>
        <AccordionContent className='bg-tsb-light p-6'>
          <RichText
            html={html}
            className='font-serif text-body hyphens-auto text-tsb-blue'
          />
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

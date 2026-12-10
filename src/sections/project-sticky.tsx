import { useEffect, useRef, useState, type CSSProperties } from "react";

import { LinkButton } from "@/components/link-button";
import { RichText } from "@/components/rich-text";
import content, { type Chapter } from "@/content";
import { cn } from "@/lib/utils";

type ProjectStickyProps = {
  chapter: Chapter;
};

/** Sticky project image with the project cards scrolling over it. */
export function ProjectSticky({ chapter }: ProjectStickyProps) {
  const { id, title, projects } = chapter;
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    // Active project = number of cards that have fully left the viewport at the top.
    const handleScroll = () => {
      const passed = cardRefs.current.filter(
        card => card && card.getBoundingClientRect().bottom < 0,
      ).length;
      setActiveIndex(Math.min(passed, projects.length - 1));
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [projects.length]);

  // Preload all images so switching between projects doesn't flicker.
  useEffect(() => {
    for (const { img } of projects) {
      for (const src of [img.src, img.mobileSrc]) {
        if (src) new Image().src = src;
      }
    }
  }, [projects]);

  const { img } = projects[activeIndex];
  const bgUrl = new URL(img.mobileSrc ?? img.src, document.baseURI).href;

  return (
    <section id={`${id}-sticky`} className='relative'>
      <div
        key={activeIndex}
        style={{ "--bg": `url('${bgUrl}')` } as CSSProperties}
        className='sticky top-0 right-0 -z-1 flex h-full min-h-screen w-full flex-col items-center justify-center bg-(image:--bg) bg-cover bg-center bg-no-repeat max-xl:animate-fade-in xl:h-auto xl:bg-none'
      >
        <div
          role='img'
          aria-label={img.alt}
          className='absolute inset-0 xl:hidden'
        />
        {/* Below xl the image is a full-screen background, so the credit sits inside it,
            8px above the fixed nav bar (nav top: 16px + 48px mobile, 32px + 56px md) */}
        {img.copyright && (
          <p className='absolute bottom-18 left-2 rounded-card bg-black/60 px-1.5 py-0.5 font-serif text-caption leading-4 text-white md:bottom-24 xl:hidden'>
            {img.copyright}
          </p>
        )}
        <img
          src={img.src}
          alt={img.alt}
          className='hidden max-w-255.75 animate-fade-in opacity-0 xl:block'
        />
        {img.copyright && (
          <div className='hidden w-255.75 xl:block'>
            <p className='font-serif text-caption text-black/60'>
              {img.copyright}
            </p>
          </div>
        )}
      </div>
      {/* 100vh gaps: each card scrolls over the image on its own */}
      <div className='h-fit w-93.25 pb-[100vh]'>
        {projects.map((project, index) => (
          <div key={project.id} className='not-last:mb-[100vh]'>
            <div
              ref={element => {
                cardRefs.current[index] = element;
              }}
              className='mx-6 w-[calc(100vw-48px)] rounded-hairline border-4 border-tsb-blue bg-white p-6 xl:mx-0 xl:w-auto xl:px-6 xl:py-8'
            >
              <p className='font-clan text-body font-bold text-tsb-blue'>
                {title}
              </p>
              <RichText
                as='h3'
                html={project.title}
                className={cn(
                  "text-sticky-title text-tsb-blue xl:mt-0.75",
                  project.subtitle ? "mb-2" : "mb-6 xl:mb-6.75",
                )}
              />
              {project.subtitle && (
                <RichText
                  html={project.subtitle}
                  className='mb-6 font-clan text-body font-bold text-tsb-blue xl:mb-6.75'
                />
              )}
              <RichText
                html={project.paragraph}
                className='font-serif text-body hyphens-auto text-tsb-blue'
              />
              {project.link && (
                <LinkButton
                  href={project.link}
                  label={project.btnText ?? content.labels.projectButton}
                  className='mt-6 xl:mt-6.75'
                />
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FC,
  type SVGProps,
} from "react";

import content, { type ChapterId } from "@/content";
import BildungIcon from "@/icons/bildung-nav.svg?react";
import KiVerwaltungIcon from "@/icons/ki-verwaltung-nav.svg?react";
import KulturIcon from "@/icons/kultur-nav.svg?react";
import NeueTechnologienIcon from "@/icons/neue-technologien-nav.svg?react";
import PublicDataIcon from "@/icons/public-data-nav.svg?react";
import ResilienzIcon from "@/icons/resilienz-nav.svg?react";
import SmartCityIcon from "@/icons/smart-city-nav.svg?react";
import UpIcon from "@/icons/up.svg?react";
import { cn } from "@/lib/utils";

const icons: Record<ChapterId, FC<SVGProps<SVGSVGElement>>> = {
  smartCity: SmartCityIcon,
  kiVerwaltung: KiVerwaltungIcon,
  publicData: PublicDataIcon,
  resilienz: ResilienzIcon,
  neueTechnologien: NeueTechnologienIcon,
  kultur: KulturIcon,
  bildung: BildungIcon,
};

const { chapters, labels } = content;

export function NavBar() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  // Paused briefly after a click so the smooth scroll doesn't move the indicator.
  const isTrackingScroll = useRef(true);

  useEffect(() => {
    const handleScroll = () => {
      if (!isTrackingScroll.current) return;

      // Active chapter: the one whose intro or sticky section covers the viewport middle.
      const middle = window.innerHeight / 2;
      chapters.forEach((chapter, index) => {
        for (const id of [chapter.id, `${chapter.id}-sticky`]) {
          const rect = document.getElementById(id)?.getBoundingClientRect();
          if (rect && rect.top <= middle && rect.bottom >= middle) {
            setActiveIndex(index);
          }
        }
      });

      // Visible from 2/3 of a screen into the chapters until their end.
      const chaptersEl = document.getElementById("chapters");
      if (!chaptersEl) return;
      const rect = chaptersEl.getBoundingClientRect();
      const start = rect.top + window.scrollY + window.innerHeight * (2 / 3);
      const end = rect.top + window.scrollY + rect.height - window.innerHeight;
      setIsVisible(window.scrollY >= start && window.scrollY <= end);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleChapterClick = (index: number) => {
    isTrackingScroll.current = false;
    setActiveIndex(index);
    window.setTimeout(() => {
      isTrackingScroll.current = true;
    }, 1000);
    document
      .getElementById(chapters[index].id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleUpClick = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <nav
      aria-label={labels.chapterNavigation}
      // Hidden nav: not focusable and not read by screen readers
      inert={!isVisible}
      className={cn(
        "fixed bottom-8 left-1/2 z-30 grid -translate-x-1/2 grid-cols-[1fr_48px] gap-2 transition-all duration-500 ease-in-out md:z-10 md:grid-cols-[1fr_56px]",
        // Hidden below the viewport edge: own height + bottom gap (32px) + shadow (~9px).
        // Arbitrary value because no spacing token covers this calc.
        !isVisible && "translate-y-[calc(100%+41px)]",
      )}
    >
      <div
        aria-hidden
        style={{ "--nav-index": activeIndex } as CSSProperties}
        // Indicator moves by one icon width (40px / 56px) per chapter.
        // 40px on mobile so 7 chapters + up button fit on a 375px screen.
        className='absolute top-0 left-[calc(var(--nav-index)*40px)] z-11 h-0.5 w-10 translate-x-1 bg-tsb-blue transition-all duration-250 ease-in-out md:left-[calc(var(--nav-index)*56px)] md:w-14'
      />
      <div className='flex h-12 justify-center bg-white px-1 shadow-nav md:h-14'>
        {chapters.map((chapter, index) => {
          const Icon = icons[chapter.id];
          return (
            <button
              key={chapter.id}
              type='button'
              aria-label={chapter.navTitle}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => handleChapterClick(index)}
              className='group relative w-10 cursor-pointer px-1 py-2 md:w-14 md:p-2'
            >
              <Icon aria-hidden className='size-8 md:size-10' />
              <span
                aria-hidden
                className="absolute top-0 left-1/2 hidden w-fit -translate-x-1/2 -translate-y-13.75 bg-white px-3 py-2 shadow-nav after:absolute after:-bottom-4.5 after:left-1/2 after:-translate-x-1/2 after:border-12 after:border-transparent after:border-t-white after:content-[''] md:group-hover:block"
              >
                <span className='font-clan text-body font-bold whitespace-nowrap text-tsb-blue'>
                  {chapter.navTitle}
                </span>
              </span>
            </button>
          );
        })}
      </div>
      <button
        type='button'
        aria-label={labels.backToTop}
        onClick={handleUpClick}
        className='h-12 cursor-pointer bg-white p-2 shadow-nav md:h-14'
      >
        <UpIcon aria-hidden className='size-8 md:size-10' />
      </button>
    </nav>
  );
}

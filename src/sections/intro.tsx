import { useEffect, useState } from "react";

import { RichText } from "@/components/rich-text";
import content from "@/content";
import scrollDownIcon from "@/icons/scroll-down.png";
import { cn } from "@/lib/utils";

export function Intro() {
  const { headline, logo, header } = content.intro;
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () =>
      setHasScrolled(window.scrollY > window.innerHeight / 5);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className='min-h-screen bg-tsb-blue xl:full-bleed'>
      <div className='flex h-screen flex-col justify-center px-6 md:mx-auto md:w-full md:max-w-smaller md:justify-start md:px-8 smaller:flex-row smaller:px-0 xl:*:flex-1'>
        <div className='pt-0 md:pt-21'>
          <img
            src={logo.src}
            alt={logo.alt}
            className='mb-8 inline h-10.75 align-baseline md:mb-21.75 md:h-17.25'
          />
          <RichText as='h1' html={headline} />
        </div>
        <div className='flex w-full flex-col items-end justify-end pt-9.25 md:w-auto md:justify-center md:pt-0'>
          <div className='relative w-full text-right'>
            {/* 90vh: header must not push the scroll indicator out of the first screen */}
            <img
              src={header.src}
              alt={header.alt}
              className='inline max-h-[90vh] w-66.75 max-w-112.5 align-baseline md:w-full'
            />
            <div
              className={cn(
                "absolute right-0 bottom-0.5 size-10 animate-bounce-down transition-opacity duration-300 ease-in-out md:size-13.75",
                hasScrolled && "opacity-0",
              )}
            >
              <img
                src={scrollDownIcon}
                alt={content.labels.scrollDownAlt}
                className='size-full'
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

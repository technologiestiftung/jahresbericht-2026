import { useEffect, useState } from "react";

import { LinkButton } from "@/components/link-button";
import { RichText } from "@/components/rich-text";
import { SliderArrow } from "@/components/slider-arrow";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import content from "@/content";
import { cn } from "@/lib/utils";

const { title, content: items } = content.rueckblick;

/** "Unser Jahr im Rückblick": 3 cards per page from 1280px, 1 card below. */
export function ReviewSlider() {
  const [api, setApi] = useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [pageCount, setPageCount] = useState(0);

  useEffect(() => {
    if (!api) return;
    const update = () => {
      setSelectedIndex(api.selectedScrollSnap());
      setPageCount(api.scrollSnapList().length);
    };
    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);

  const handlePrevious = () => api?.scrollPrev();
  const handleNext = () => api?.scrollNext();

  return (
    <section className='w-full px-6 pt-18 pb-20 md:pb-18 xl:mb-40 xl:p-0'>
      <div className='mb-10 md:mb-0 md:-ml-8'>
        <RichText
          as='h2'
          html={title}
          className='w-full text-tsb-blue md:my-20 md:ml-28.5 md:w-fit'
        />
      </div>
      <Carousel
        setApi={setApi}
        opts={{
          loop: true,
          align: "start",
          breakpoints: { "(min-width: 80rem)": { slidesToScroll: 3 } },
        }}
        className='flex w-full xl:-ml-8 xl:grid xl:w-larger xl:grid-cols-[90px_1fr_90px] xl:items-center xl:gap-6'
      >
        <SliderArrow
          direction='previous'
          onClick={handlePrevious}
          className='hidden xl:block'
        />
        <div className='min-w-0 flex-1'>
          <CarouselContent className='-ml-6'>
            {items.map(item => (
              <CarouselItem key={item.img.src} className='pl-6 xl:basis-1/3'>
                {/* Desktop card */}
                <div className='hidden h-full rounded-card border-4 border-tsb-blue bg-white xl:block'>
                  <div
                    role='img'
                    aria-label={item.img.alt}
                    className='h-66.75 bg-cover bg-center bg-no-repeat'
                    style={{ backgroundImage: `url(${item.img.src})` }}
                  />
                  <div className='flex h-82.5 flex-col justify-between px-6 py-8'>
                    <div>
                      <RichText
                        as='h4'
                        html={item.title}
                        className='mb-4.5 text-h4 text-tsb-blue'
                      />
                      <RichText
                        html={item.content}
                        className='font-serif text-intro-mobile text-tsb-blue select-none'
                      />
                    </div>
                    {item.btnText && item.link && (
                      <LinkButton href={item.link} label={item.btnText} />
                    )}
                  </div>
                </div>
                {/* Mobile slide */}
                <div className='h-full xl:hidden'>
                  <div
                    role='img'
                    aria-label={item.img.alt}
                    className='mb-6 h-60 w-full bg-cover bg-center bg-no-repeat'
                    style={{ backgroundImage: `url(${item.img.src})` }}
                  />
                  <div className='h-fit rounded-hairline border-4 border-tsb-blue px-6 py-8'>
                    <RichText
                      as='h3'
                      html={item.title}
                      className='mb-6 text-card-title-mobile text-tsb-blue md:text-card-title'
                    />
                    <RichText
                      html={item.content}
                      className='mb-8 font-serif text-intro-mobile text-tsb-blue select-none md:text-intro'
                    />
                    {item.btnText && item.link && (
                      <LinkButton href={item.link} label={item.btnText} />
                    )}
                  </div>
                  <p className='pt-6 text-center font-clan text-body font-bold text-tsb-blue select-none'>
                    {selectedIndex + 1} / {items.length}
                  </p>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </div>
        <SliderArrow
          direction='next'
          onClick={handleNext}
          className='hidden xl:block'
        />

        {/* Mobile arrows, vertically centred on the 240px image */}
        <SliderArrow
          direction='previous'
          onClick={handlePrevious}
          className='absolute top-24 -left-6 z-20 size-12 bg-white shadow-drop xl:hidden'
        />
        <SliderArrow
          direction='next'
          onClick={handleNext}
          className='absolute top-24 -right-6 z-20 size-12 bg-white shadow-drop xl:hidden'
        />
      </Carousel>
      <div
        aria-hidden
        className='hidden justify-center gap-2 pt-8 select-none xl:flex'
      >
        {Array.from({ length: pageCount }, (_, index) => (
          <div
            key={index}
            className={cn(
              "size-4 rounded-full",
              index === selectedIndex
                ? "bg-tsb-blue"
                : "border-2 border-tsb-blue",
            )}
          />
        ))}
      </div>
    </section>
  );
}

import { ChapterIcon } from "@/components/chapter-icon";
import { RichText } from "@/components/rich-text";
import type { SectionIntro } from "@/content";

type ChapterIntroProps = {
  intro: SectionIntro;
};

/** Blue full-width section: chapter icon, title and intro text. */
export function ChapterIntro({ intro }: ChapterIntroProps) {
  const { id, title, text } = intro;
  return (
    <section
      id={id}
      className='full-bleed min-h-screen bg-tsb-blue px-6 pt-39.5 pb-16 text-white md:min-h-0 md:p-0'
    >
      <div className='mx-auto flex w-full max-w-smaller flex-col-reverse items-center gap-11.25 md:h-screen md:max-h-310 md:flex-row md:gap-6 md:px-8 md:py-20 xl:gap-34.5 xl:p-0'>
        <div className='w-full pt-1 md:w-51 md:pt-0'>
          {id && <ChapterIcon id={id} />}
        </div>
        <div className='w-full flex-1'>
          <h2 className='mb-6 md:mb-9.25'>{title}</h2>
          <RichText
            html={text}
            className='font-serif text-lead-mobile md:text-intro'
          />
        </div>
      </div>
    </section>
  );
}

import { LinkButton } from "@/components/link-button";
import { RichText } from "@/components/rich-text";
import content from "@/content";

export function Outro() {
  const { title, content: items, sub, logos } = content.outro;
  return (
    <section className='mx-auto max-w-smaller px-6 pt-18 pb-20 md:py-20 xl:px-0'>
      <RichText
        as='h2'
        html={title}
        className='pb-12.5 text-tsb-blue md:py-20'
      />
      <div className='mb-20 flex flex-col gap-20 md:mt-6 md:mb-18 md:flex-row md:gap-7'>
        {items.map(item => (
          <div key={item.title} className='flex flex-col'>
            <h3 className='text-card-title-mobile text-tsb-blue md:text-card-title'>
              {item.title}
            </h3>
            <RichText
              html={item.content}
              className='my-6 font-serif text-body text-black'
            />
            <LinkButton
              href={item.link}
              label={item.btnText}
              className='mt-auto'
            />
          </div>
        ))}
      </div>
      <h4 className='mb-10 text-tsb-blue md:mb-18'>{sub}</h4>
      <div className='flex flex-col gap-10 md:flex-row md:gap-20'>
        {logos.map(logo => (
          <img
            key={logo.src}
            src={logo.src}
            alt={logo.alt}
            className='h-30 w-45 md:w-auto'
          />
        ))}
      </div>
    </section>
  );
}

import content from "@/content";

export function Footer() {
  const { title, icons, links } = content.footer;
  return (
    <footer>
      <div className='mx-auto max-w-smaller px-6 pt-20 pb-12 md:py-20 xl:px-0'>
        <div className='flex gap-4'>
          {icons.map(icon => (
            <a
              key={icon.link}
              href={icon.link}
              target='_blank'
              rel='noreferrer'
              className='block size-16'
            >
              <img src={icon.src} alt={icon.alt} className='size-full' />
            </a>
          ))}
        </div>
      </div>
      {/* calc: extra space so the fixed navigation never covers the links */}
      <div className='bg-tsb-blue pb-15 md:full-bleed md:pb-[calc(5vh+60px)]'>
        <div className='mx-auto flex max-w-smaller flex-col-reverse justify-between px-6 pt-8.25 pb-6.75 md:flex-row xl:px-0 xl:py-10.75'>
          <p className='font-clan text-footer text-white'>{title}</p>
          <div className='flex gap-12'>
            {links.map(link => (
              <a
                key={link.link}
                href={link.link}
                target='_blank'
                rel='noreferrer'
              >
                <p className='mb-5 font-clan text-footer font-bold text-white md:mb-0 md:font-normal'>
                  {link.text}
                </p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

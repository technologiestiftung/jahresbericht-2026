import { LinkButton } from "@/components/link-button";
import { Person } from "@/components/person";
import { RichText } from "@/components/rich-text";
import content from "@/content";

/** "Stimmen aus der Stiftung" */
export function Voices() {
  const { title, subtitle, content: people, link, btnText } = content.people;
  return (
    <section className='mx-auto w-full max-w-smaller px-6 pt-7.5 pb-21.25 md:py-20 xl:px-0'>
      <RichText
        as='h2'
        html={title}
        className='pt-10 pb-16 text-tsb-blue md:py-20'
      />
      <RichText as='h3' html={subtitle} className='pb-16 text-tsb-blue' />
      {people.map((person, index) => (
        <Person
          key={person.id}
          name={person.name}
          position={person.position}
          quote={person.intro}
          img={person.img}
          imageSide={index % 2 === 0 ? "left" : "right"}
        />
      ))}
      {link && (
        <div className='flex w-full justify-start md:justify-center'>
          <LinkButton href={link} label={btnText} />
        </div>
      )}
    </section>
  );
}

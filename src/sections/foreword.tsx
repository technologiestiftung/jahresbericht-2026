import { Person } from "@/components/person";
import { RichText } from "@/components/rich-text";
import content from "@/content";

export function Foreword() {
  const { title, people } = content.vorwort;
  return (
    <section className='mx-auto w-full max-w-smaller px-6 pt-18 md:px-8 md:pt-40 xl:px-0 xl:pb-40'>
      <RichText as='h2' html={title} className='mb-16 text-tsb-blue md:my-20' />
      {people.map(person => (
        <Person
          key={person.name}
          name={person.name}
          position={person.position}
          quote={person.vorwort}
          img={person.img}
          accordionContent={person.content}
        />
      ))}
    </section>
  );
}

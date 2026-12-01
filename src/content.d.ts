// Types for src/content.js. Text fields may contain HTML (e.g. <br>, &ndash;).
// Exception: `alt` and every field that ends up in an attribute (aria-label, alt) is plain
// text. Use real characters there („ “ –, \u00A0), never HTML entities.

export type ContentImage = {
  src: string;
  alt: string;
  /** Alternative image below 1280px viewport width */
  mobileSrc?: string;
  copyright?: string;
};

export type Link = {
  text: string;
  link: string;
};

export type SocialIcon = {
  src: string;
  alt: string;
  link: string;
};

export type ForewordPerson = {
  name: string;
  img: ContentImage;
  vorwort: string;
  position: string;
  content: string;
};

export type Voice = {
  id: string;
  name: string;
  position: string;
  intro: string;
  img: ContentImage;
};

export type ReviewItem = {
  title: string;
  content: string;
  link?: string;
  btnText?: string;
  img: ContentImage;
  imgPosition?: "left" | "right";
};

export type Project = {
  id: string;
  title: string;
  /** Optional line below the title */
  subtitle?: string;
  paragraph: string;
  link?: string;
  /** Button label; falls back to `labels.projectButton` */
  btnText?: string;
  img: ContentImage;
};

export type ChapterId =
  | "smartCity"
  | "kiVerwaltung"
  | "publicData"
  | "resilienz"
  | "neueTechnologien"
  | "kultur"
  | "bildung";

export type Chapter = {
  id: ChapterId;
  title: string;
  navTitle: string;
  text: string;
  projects: Project[];
};

export type SectionIntro = {
  id?: ChapterId;
  title: string;
  text: string;
};

export type Content = {
  intro: {
    headline: string;
    logo: ContentImage;
    header: ContentImage;
  };
  offenheit: SectionIntro;
  vorwort: {
    title: string;
    people: ForewordPerson[];
  };
  rueckblick: {
    title: string;
    content: ReviewItem[];
  };
  chapters: Chapter[];
  people: {
    title: string;
    subtitle: string;
    content: Voice[];
    link?: string;
    btnText?: string;
  };
  outro: {
    title: string;
    content: {
      title: string;
      content: string;
      link: string;
      btnText: string;
    }[];
    sub: string;
    logos: ContentImage[];
  };
  footer: {
    title: string;
    icons: SocialIcon[];
    links: Link[];
  };
  labels: {
    scrollDownAlt: string;
    readForeword: string;
    projectButton: string;
    defaultButton: string;
    chapterNavigation: string;
    backToTop: string;
    sliderPrevious: string;
    sliderNext: string;
  };
};

declare const content: Content;
export default content;

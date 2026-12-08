// import { Fragment } from "react";
import { NavBar } from "@/components/nav-bar";
// import content from "@/content";
// import { ChapterIntro } from "@/sections/chapter-intro";
import { Footer } from "@/sections/footer";
// import { Foreword } from "@/sections/foreword";
import { Intro } from "@/sections/intro";
// import { Outro } from "@/sections/outro";
// import { ProjectSticky } from "@/sections/project-sticky";
// import { ReviewSlider } from "@/sections/review-slider";
// import { Voices } from "@/sections/voices";

export function App() {
  return (
    <div className='mx-auto w-full max-w-content'>
      <NavBar />
      <main>
        <Intro />
        {/* <ChapterIntro intro={content.offenheit} /> */}
        {/* <Foreword />
        <ReviewSlider />
        <div id='chapters'>
          {content.chapters.map(chapter => (
            <Fragment key={chapter.id}>
              <ChapterIntro intro={chapter} />
              <ProjectSticky chapter={chapter} />
            </Fragment>
          ))}
        </div>
        <Voices />
        <Outro /> */}
      </main>
      <Footer />
    </div>
  );
}

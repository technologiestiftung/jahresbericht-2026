import { NavBar } from "@/components/nav-bar";
import { Footer } from "@/sections/footer";
import { Intro } from "@/sections/intro";

export function App() {
  return (
    <div className='mx-auto w-full max-w-content'>
      <NavBar />
      <main>
        <Intro />
      </main>
      <Footer />
    </div>
  );
}

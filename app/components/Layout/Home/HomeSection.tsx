import About from "../../HomeSection/About";
import Banner from "../../HomeSection/Banner";
import Blog from "../../HomeSection/Blog";
import CtaBanner from "../../HomeSection/CtaBanner";
import Faq from "../../HomeSection/Faq";
import Process from "../../HomeSection/Process";
import Services from "../../HomeSection/Services";
import Testimonial from "../../HomeSection/Testimonial";

export default function HomeSection() {
  return (
    <main>
      <Banner />
      <About />
      <Services />
      <Process />
      <Blog />
      <Testimonial limit={3} />
      <Faq />
      <CtaBanner />
    </main>
  );
}
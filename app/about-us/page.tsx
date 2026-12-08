import About from "../components/HomeSection/About";
import CtaBanner from "../components/HomeSection/CtaBanner";
import ChooseUs from "../components/Section/choose/Choose";
import MissionVision from "../components/Section/mission/Mission";
import BreadcrumbBanner from "../components/common/BreadcrumbBanner";
import { site } from "@/data";

export default function AboutUs() {
  return (
    <>
      <BreadcrumbBanner breadcrumb={site.aboutPage.breadcrumb} />
      <About showButton={false} />
      <ChooseUs/>
      <MissionVision/>
      <CtaBanner />
    </>
  );
}

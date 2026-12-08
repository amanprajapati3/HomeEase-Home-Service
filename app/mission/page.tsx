import CtaBanner from "../components/HomeSection/CtaBanner";
import MissionVision from "../components/Section/mission/Mission";
import BreadcrumbBanner from "../components/common/BreadcrumbBanner";
import { site } from "@/data";

export default function Mission() {
  return (
    <>
      <BreadcrumbBanner breadcrumb={site.missionVision.breadcrumb} />
      <MissionVision />
      <CtaBanner />
    </>
  );
}

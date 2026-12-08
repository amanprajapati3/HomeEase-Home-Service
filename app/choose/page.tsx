import CtaBanner from "../components/HomeSection/CtaBanner";
import ChooseUs from "../components/Section/choose/Choose";
import BreadcrumbBanner from "../components/common/BreadcrumbBanner";
import { site } from "@/data";

export default function Choose() {
  return (
    <>
      <BreadcrumbBanner breadcrumb={site.chooseUs.breadcrumb} />
      <ChooseUs />
      <CtaBanner />
    </>
  );
}

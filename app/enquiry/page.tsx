import CtaBanner from "../components/HomeSection/CtaBanner";
import BreadcrumbBanner from "../components/common/BreadcrumbBanner";
import Enquiry from "../components/Section/enquiry/Enquiry";
import { site } from "@/data";

export default function EnquiryPage() {
  return (
    <>
      <BreadcrumbBanner breadcrumb={site.enquiryPage.breadcrumb} />
      <Enquiry data={site.enquiryPage} />
      <CtaBanner />
    </>
  );
}

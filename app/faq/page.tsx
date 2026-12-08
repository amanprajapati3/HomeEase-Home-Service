import CtaBanner from "../components/HomeSection/CtaBanner";
import Faq from "../components/HomeSection/Faq";
import BreadcrumbBanner from "../components/common/BreadcrumbBanner";

export default function FaqPage() {
  return (
    <>
      <BreadcrumbBanner
        breadcrumb={{
          title: "Frequently Asked Questions",
          current: "FAQ",
          home: { label: "Home", href: "/" },
          highlightedText: "Questions",
          backgroundImage: "/img14.jpg",
        }}
      />
      <Faq />
      <CtaBanner />
    </>
  );
}

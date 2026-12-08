import CtaBanner from "../components/HomeSection/CtaBanner";
import Services from "../components/HomeSection/Services";
import BreadcrumbBanner from "../components/common/BreadcrumbBanner";

export default function ServicePage() {
  return (
    <>
      <BreadcrumbBanner
        breadcrumb={{
          title: "Our Services",
          current: "Services",
          home: { label: "Home", href: "/" },
          highlightedText: "Services",
          backgroundImage: "/img14.jpg",
        }}
      />
      <Services limit={8} showViewAll={false} layout="grid" />
    </>
  );
}

import Contact from "../components/HomeSection/Contact";
import BreadcrumbBanner from "../components/common/BreadcrumbBanner";

export default function ContactUsPage() {
  return (
    <>
      <BreadcrumbBanner
        breadcrumb={{
          title: "Contact Us",
          current: "Contact Us",
          home: { label: "Home", href: "/" },
          highlightedText: "Us",
          backgroundImage: "/img14.jpg",
        }}
      />
      <Contact />
    </>
  );
}

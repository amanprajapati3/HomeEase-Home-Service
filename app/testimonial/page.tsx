import CtaBanner from "../components/HomeSection/CtaBanner";
import Testimonial from "../components/HomeSection/Testimonial";
import BreadcrumbBanner from "../components/common/BreadcrumbBanner";

export default function TestimonialPage() {
  return (
    <>
      <BreadcrumbBanner
        breadcrumb={{
          title: "What Our Customers Say",
          current: "Testimonials",
          home: { label: "Home", href: "/" },
          highlightedText: "Say",
          backgroundImage: "/img14.jpg",
        }}
      />
      <Testimonial limit={8} showViewAll={false} layout="grid" />
      <CtaBanner />
    </>
  );
}

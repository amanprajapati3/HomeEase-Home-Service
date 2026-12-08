import Blog from "../components/HomeSection/Blog";
import CtaBanner from "../components/HomeSection/CtaBanner";
import BreadcrumbBanner from "../components/common/BreadcrumbBanner";

export default function BlogPage() {
  return (
    <>
      <BreadcrumbBanner
        breadcrumb={{
          title: "Our Blog",
          current: "Blog",
          home: { label: "Home", href: "/" },
          highlightedText: "Blog",
          backgroundImage: "/img14.jpg",
        }}
      />
      <Blog limit={8} showViewAll={false} layout="grid" />
      <CtaBanner />
    </>
  );
}

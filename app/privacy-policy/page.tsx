import BreadcrumbBanner from "../components/common/BreadcrumbBanner";
import CtaBanner from "../components/HomeSection/CtaBanner";
import LegalContent from "../components/Section/legal/LegalContent";
import { site } from "@/data";

const ROUTE = "/privacy-policy" as const;

export default function PrivacyPolicyPage() {
  const page = site.legalPage.pages[ROUTE];
  const link = site.footer.columns.flatMap((c) => c.links).find((l) => l.href === ROUTE);
  const label = link?.label ?? `${page.title} ${page.highlighted}`;

  return (
    <>
      <BreadcrumbBanner
        breadcrumb={{
          title: label,
          current: label,
          home: site.legalPage.breadcrumbHome,
          highlightedText: page.highlighted,
          backgroundImage: site.legalPage.backgroundImage,
        }}
      />
      <LegalContent page={page} ui={site.legalPage} />
      <CtaBanner />
    </>
  );
}

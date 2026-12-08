import siteData from "./site.json";

export type RawSiteData = typeof siteData;

export interface SectionProps<T = unknown> {
  data?: T;
  className?: string;
  contentClassName?: string;
  variant?: string;
  isEditable?: boolean;
  onUpdate?: (newData: Partial<T>) => void;
}

export type HomeServiceHeaderData =
  typeof siteData.HomeServiceIndustries.sections.Header.variants.HomeServiceHeader1;
export type HomeServiceFooterData =
  typeof siteData.HomeServiceIndustries.sections.Footer.variants.HomeServiceFooter1;
export type HomeServiceBannerData =
  typeof siteData.HomeServiceIndustries.sections.Banner.variants.HomeServiceBanner1;
export type HomeServiceAboutPageData =
  typeof siteData.HomeServiceIndustries.sections.AboutPage.variants.HomeServiceAboutPage1;
export type HomeServiceChooseUsData =
  typeof siteData.HomeServiceIndustries.sections.ChooseUs.variants.HomeServiceChooseUs1;
export type HomeServiceMissionVisionData =
  typeof siteData.HomeServiceIndustries.sections.MissionVision.variants.HomeServiceMissionVision1;
export type HomeServiceGalleryData =
  typeof siteData.HomeServiceIndustries.sections.Gallery.variants.HomeServiceGallery1;
export type HomeServiceTeamData =
  typeof siteData.HomeServiceIndustries.sections.Team.variants.HomeServiceTeam1;
export type HomeServicePricePlanData =
  typeof siteData.HomeServiceIndustries.sections.PricePlan.variants.HomeServicePricePlan1;
export type HomeServiceServiceData =
  typeof siteData.HomeServiceIndustries.sections.Service.variants.HomeServiceService1;
export type HomeServiceHowWeWorkData =
  typeof siteData.HomeServiceIndustries.sections.HowWeWork.variants.HomeServiceHowWeWork1;
export type HomeServiceBlogData =
  typeof siteData.HomeServiceIndustries.sections.Blog.variants.HomeServiceBlog1;
export type HomeServiceTestimonialData =
  typeof siteData.HomeServiceIndustries.sections.Testimonial.variants.HomeServiceTestimonial1;
export type HomeServiceFaqData =
  typeof siteData.HomeServiceIndustries.sections.FaqSection.variants.HomeServiceFaqSection1;
export type HomeServiceCtaBannerData =
  typeof siteData.HomeServiceIndustries.sections.CtaBanner.variants.HomeServiceCtaBanner1;
export type HomeServiceContactSectionData =
  typeof siteData.HomeServiceIndustries.sections.ContactSection.variants.HomeServiceContactSection1;
export type HomeServiceLegalPageData =
  typeof siteData.HomeServiceIndustries.sections.LegalPage.variants.HomeServiceLegalPage1;
export type HomeServiceEnquiryPageData =
  typeof siteData.HomeServiceIndustries.sections.EnquiryPage.variants.HomeServiceEnquiryPage1;
export type HomeServiceThankYouPageData =
  typeof siteData.HomeServiceIndustries.sections.ThankYouPage.variants.HomeServiceThankYouPage1;

const sec = siteData.HomeServiceIndustries.sections;

export const site = {
  header: sec.Header.variants.HomeServiceHeader1,
  footer: sec.Footer.variants.HomeServiceFooter1,
  banner: sec.Banner.variants.HomeServiceBanner1,
  aboutPage: sec.AboutPage.variants.HomeServiceAboutPage1,
  chooseUs: sec.ChooseUs.variants.HomeServiceChooseUs1,
  missionVision: sec.MissionVision.variants.HomeServiceMissionVision1,
  gallery: sec.Gallery.variants.HomeServiceGallery1,
  team: sec.Team.variants.HomeServiceTeam1,
  pricePlan: sec.PricePlan.variants.HomeServicePricePlan1,
  service: sec.Service.variants.HomeServiceService1,
  howWeWork: sec.HowWeWork.variants.HomeServiceHowWeWork1,
  blog: sec.Blog.variants.HomeServiceBlog1,
  testimonial: sec.Testimonial.variants.HomeServiceTestimonial1,
  faq: sec.FaqSection.variants.HomeServiceFaqSection1,
  ctaBanner: sec.CtaBanner.variants.HomeServiceCtaBanner1,
  contactSection: sec.ContactSection.variants.HomeServiceContactSection1,
  legalPage: sec.LegalPage.variants.HomeServiceLegalPage1,
  enquiryPage: sec.EnquiryPage.variants.HomeServiceEnquiryPage1,
  thankYouPage: sec.ThankYouPage.variants.HomeServiceThankYouPage1,
};

export default siteData;

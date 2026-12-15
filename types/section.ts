
export interface LinkData {
  label: string;
  url: string;
}

export interface IconTextItem {
  icon: string;
  title: string;
  text: string;
}

export interface QAItem {
  question: string;
  answer: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export interface SectionHeading {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
}

export interface ImageData {
  src: string;
  alt: string;
}

export interface SeoData {
  title: string;
  description: string;
}

/* ------------------------------------------------------------------ */
/* Forms                                                               */
/* ------------------------------------------------------------------ */

export interface FormField {
  name: string;
  label: string;
  type: string; // text | email | tel | textarea | select | date | checkbox
  placeholder?: string;
  required?: boolean;
  minLength?: number;
  pattern?: string;
  patternMessage?: string;
  options?: string[];
  width?: string; // full | half
}

export interface FormData {
  id: string;
  title?: string;
  description?: string;
  fields: FormField[];
  submitLabel: string;
  successTitle: string;
  successText: string;
  privacyNote?: string;
}

export interface StepFormStep {
  title: string;
  description: string;
  fields: FormField[];
}

export interface StepFormData {
  id: string;
  steps: StepFormStep[];
  nextLabel: string;
  backLabel: string;
  submitLabel: string;
  successTitle: string;
  successText: string;
  privacyNote: string;
}

export interface ValidationMessages {
  required: string;
  email: string;
  minLength: string;
  pattern: string;
  checkbox: string;
}

/* ------------------------------------------------------------------ */
/* Common: metadata, header, footer, UI strings                        */
/* ------------------------------------------------------------------ */

export interface MetadataData {
  siteName: string;
  title: string;
  titleTemplate: string;
  description: string;
  language: string;
  url: string;
  keywords: string[];
  ogImage: string;
}

export interface NavChild {
  label: string;
  url: string;
  icon?: string;
  description?: string;
}

export interface NavItem {
  label: string;
  url: string;
  mega?: boolean;
  children?: NavChild[];
  feature?: {
    image: string;
    title: string;
    text: string;
    link: LinkData;
  };
}

export interface HeaderData {
  logo: string;
  logoAlt: string;
  topBar: {
    notice: string;
    phone: string;
    email: string;
    hours: string;
  };
  navigation: NavItem[];
  cta: LinkData;
  mobileContactTitle: string;
  menuLabel: string;
  closeLabel: string;
}

export interface SocialLink {
  platform: string;
  label: string;
  url: string;
}

export interface FooterData {
  /** Faded photo behind the dark section. */
  backgroundImage: string;
  logo: string;
  logoAlt: string;
  description: string;
  ctaBand: {
    eyebrow: string;
    title: string;
    highlight: string;
    primary: LinkData;
    secondary: LinkData;
  };
  columns: { title: string; links: LinkData[] }[];
  contactTitle: string;
  contact: { address: string; phone: string; email: string; hours: string };
  socials: SocialLink[];
  disclaimer: string;
  copyright: string;
  poweredBy: { prefix: string; label: string; url: string };
  contactLabels: { address: string; phone: string; email: string; hours: string };
  bottomLinks: LinkData[];
  backToTop: string;
}

export interface UiStrings {
  readMore: string;
  loading: string;
  viewAll: string;
  viewProfile: string;
  demoBadge: string;
  minRead: string;
  by: string;
  searchPlaceholder: string;
  noResults: string;
  allLabel: string;
  relatedServices: string;
  relatedArticles: string;
  relatedLawyers: string;
  share: string;
  copied: string;
  onThisPage: string;
  bookConsultation: string;
  enquireNow: string;
  lastUpdated: string;
  notFound: {
    code: string;
    title: string;
    text: string;
    primary: LinkData;
    secondary: LinkData;
  };
  validation: ValidationMessages;
}

export interface PageBannerData {
  eyebrow: string;
  title: string;
  highlight?: string;
  description: string;
  image: string;
  breadcrumbs: LinkData[];
}

export interface CommonData {
  Metadata: MetadataData;
  Header: { variants: { JusticeBridgeHeader1: HeaderData } };
  Footer: { variants: { JusticeBridgeFooter1: FooterData } };
  UI: UiStrings;
  Seo: Record<string, SeoData>;
  Forms: {
    contact: FormData;
    enquiry: FormData;
    lawyer: FormData;
    consultation: StepFormData;
  };
}

/* ------------------------------------------------------------------ */
/* Collections: services, lawyers, articles                            */
/* ------------------------------------------------------------------ */

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  icon: string;
  image: string;
  number: string;
  excerpt: string;
  tagline: string;
  intro: string;
  overview: string[];
  matters: string[];
  situations: IconTextItem[];
  process: { title: string; text: string }[];
  documents: string[];
  faqs: QAItem[];
  lawyers: string[];
}

export interface LawyerItem {
  slug: string;
  name: string;
  role: string;
  image: string;
  practiceAreas: string[];
  experience: string;
  languages: string[];
  location: string;
  summary: string;
  bio: string[];
  focus: string[];
  approach: IconTextItem[];
  education: { title: string; detail: string }[];
  availability: string;
}

export interface ArticleBlock {
  type: string; // p | h2 | quote | list
  text?: string;
  items?: string[];
  id?: string;
}

export interface ArticleItem {
  slug: string;
  title: string;
  category: string;
  image: string;
  date: string;
  readTime: number;
  author: string;
  excerpt: string;
  featured?: boolean;
  tags: string[];
  content: ArticleBlock[];
}

/* ------------------------------------------------------------------ */
/* Home sections                                                       */
/* ------------------------------------------------------------------ */

export interface HomeHeroData {
  eyebrow: string;
  title: string;
  highlight: string;
  text: string;
  image: string;
  imageAlt: string;
  /** CSS object-position for the statue photo. */
  imagePosition: string;
  primary: LinkData;
  phone: { label: string; number: string };
  stat: { image: string; imageAlt: string; value: number; suffix: string; label: string };
  scrollBadge: { text: string; label: string; target: string };
  story: { title: string; text: string; link: LinkData };
  marquee: string[];
}

export interface HomeAboutData extends SectionHeading {
  images: ImageData[];
  badge: { value: string; label: string; ring: string };
  paragraphs: string[];
  points: string[];
  link: LinkData;
}

export interface HomeServicesData extends SectionHeading {
  link: LinkData;
  backgroundImage: string;
  learnMore: string;
  cta: { title: string; text: string; link: LinkData };
}

export interface DocumentItem {
  icon: string;
  title: string;
  text: string;
  url: string;
}

export interface HomeDocumentationData extends SectionHeading {
  marquee: string[];
  documents: DocumentItem[];
  image: string;
  link: LinkData;
}

export interface HomeWhyData extends SectionHeading {
  image: string;
  features: IconTextItem[];
  stats: StatItem[];
  quote: { text: string; author: string };
}

export interface HomeLawyersData extends SectionHeading {
  link: LinkData;
}

export interface HomeHowData extends SectionHeading {
  /** Faded photo behind the dark section. */
  backgroundImage: string;
  steps: { icon: string; title: string; text: string }[];
  image: string;
  link: LinkData;
}

export interface RightsGroup {
  id: string;
  icon: string;
  title: string;
  summary: string;
  image: string;
  rights: string[];
}

export interface HomeRightsData extends SectionHeading {
  groups: RightsGroup[];
  link: LinkData;
}

export interface ResourceTile {
  icon: string;
  title: string;
  text: string;
  url: string;
  image?: string;
  label: string;
}

export interface HomeResourcesData extends SectionHeading {
  tiles: ResourceTile[];
}

export interface HomeArticlesData extends SectionHeading {
  link: LinkData;
}

export interface HomeFaqData extends SectionHeading {
  image: string;
  faqs: QAItem[];
  link: LinkData;
  helpCard: { title: string; text: string; phone: string };
}

export interface ContactDetail {
  icon: string;
  title: string;
  lines: string[];
  link?: LinkData;
}

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export interface AboutIntroData {
  statement: string;
  highlight: string;
  image: string;
  columns: { title: string; text: string }[];
}

export interface AboutValuesData extends SectionHeading {
  /** Faded photo behind the dark section. */
  backgroundImage: string;
  values: (IconTextItem & { image: string })[];
}

export interface AboutJourneyData extends SectionHeading {
  items: { label: string; title: string; text: string }[];
  image: string;
}

export interface AboutStatsData {
  image: string;
  stats: StatItem[];
}

export interface AboutCommitmentData extends SectionHeading {
  commitments: string[];
  images: ImageData[];
  link: LinkData;
}

/* ------------------------------------------------------------------ */
/* Services hub & service detail                                       */
/* ------------------------------------------------------------------ */

export interface ServicesHubData extends SectionHeading {
  categories: string[];
}

export interface ServicesAudienceData extends SectionHeading {
  audiences: { title: string; text: string; image: string; points: string[] }[];
}

export interface ServiceDetailSettings {
  overviewTitle: string;
  mattersTitle: string;
  situationsTitle: string;
  processTitle: string;
  documentsTitle: string;
  documentsNote: string;
  faqTitle: string;
  lawyersTitle: string;
  sidebarTitle: string;
  sidebarOther: string;
}

/* ------------------------------------------------------------------ */
/* Documentation, notices, contracts                                   */
/* ------------------------------------------------------------------ */

export interface DocCatalogCategory {
  id: string;
  label: string;
  icon: string;
  image: string;
  documents: { title: string; text: string; turnaround: string }[];
}

export interface DocumentationCatalogData extends SectionHeading {
  categories: DocCatalogCategory[];
}

export interface ChecklistData extends SectionHeading {
  /** Faded photo behind the dark section. */
  backgroundImage: string;
  image: string;
  items: { title: string; text: string }[];
  link: LinkData;
}

export interface NoticeTypesData extends SectionHeading {
  types: { title: string; text: string; icon: string }[];
}

export interface NoticeAnatomyData extends SectionHeading {
  /** Faded photo behind the dark section. */
  backgroundImage: string;
  parts: { label: string; title: string; text: string }[];
  sheet: { heading: string; lines: string[] };
}

export interface NoticeTimelineData extends SectionHeading {
  steps: { title: string; text: string }[];
  image: string;
  note: string;
}

export interface ContractsLibraryData extends SectionHeading {
  filters: string[];
  contracts: { title: string; type: string; text: string; icon: string }[];
}

export interface ContractClausesData extends SectionHeading {
  /** Faded photo behind the dark section. */
  backgroundImage: string;
  image: string;
  clauses: QAItem[];
}

export interface ReviewBandData extends SectionHeading {
  image: string;
  points: string[];
  link: LinkData;
}

/* ------------------------------------------------------------------ */
/* Lawyers                                                             */
/* ------------------------------------------------------------------ */

export interface LawyersDirectoryData extends SectionHeading {
  filterLabel: string;
}

export interface LawyerDetailSettings {
  focusTitle: string;
  approachTitle: string;
  educationTitle: string;
  languagesLabel: string;
  locationLabel: string;
  experienceLabel: string;
  availabilityLabel: string;
  practiceLabel: string;
  enquiryTitle: string;
  otherTitle: string;
}

/* ------------------------------------------------------------------ */
/* Rights, courts, resources                                           */
/* ------------------------------------------------------------------ */

export interface RightsExplorerData extends SectionHeading {
  groups: RightsGroup[];
}

export interface RightsHelpData extends SectionHeading {
  steps: IconTextItem[];
  image: string;
}

export interface CourtTier {
  level: string;
  title: string;
  text: string;
  examples: string[];
}

export interface CourtsHierarchyData extends SectionHeading {
  tiers: CourtTier[];
}

export interface JurisdictionTypesData extends SectionHeading {
  types: IconTextItem[];
  image: string;
}

export interface CourtEtiquetteData extends SectionHeading {
  tips: string[];
  image: string;
}

export interface ResourceLibraryData extends SectionHeading {
  resources: ResourceTile[];
}

export interface GlossaryData extends SectionHeading {
  /** Faded photo behind the dark section. */
  backgroundImage: string;
  terms: { term: string; definition: string }[];
}

export interface HelplineData extends SectionHeading {
  lines: { title: string; text: string; icon: string }[];
}

/* ------------------------------------------------------------------ */
/* Articles                                                            */
/* ------------------------------------------------------------------ */

export interface ArticlesListData extends SectionHeading {
  featuredLabel: string;
}

export interface ArticleDetailSettings {
  disclaimer: string;
  backLabel: string;
}

/* ------------------------------------------------------------------ */
/* Consultation, FAQ, contact                                          */
/* ------------------------------------------------------------------ */

export interface ConsultationIntroData extends SectionHeading {
  image: string;
  expectations: IconTextItem[];
}

export interface FaqCenterData extends SectionHeading {
  categories: { id: string; label: string; faqs: QAItem[] }[];
  aside: { title: string; text: string; link: LinkData; image: string };
}

export interface ContactPageData extends SectionHeading {
  details: ContactDetail[];
  image: string;
  mapLink: LinkData;
  office: { title: string; address: string };
}

/* ------------------------------------------------------------------ */
/* Policies                                                            */
/* ------------------------------------------------------------------ */

export interface PolicySection {
  id: string;
  title: string;
  paragraphs: string[];
  list?: string[];
}

export interface PolicyData {
  layout: string; // toc | numbered | centered
  updated: string;
  summary: string;
  highlights?: IconTextItem[];
  sections: PolicySection[];
}


/* ------------------------------------------------------------------ */
/* Testimonials & awards                                               */
/* ------------------------------------------------------------------ */

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  matter: string;
  /** Practice-area label used by the filter. */
  category: string;
  rating: number;
  image: string;
  featured: boolean;
}

export interface TestimonialsFeaturedData extends SectionHeading {
  sampleLabel: string;
  prevLabel: string;
  nextLabel: string;
}

export interface TestimonialsWallData extends SectionHeading {
  sampleLabel: string;
}

export interface TestimonialsCtaData extends SectionHeading {
  backgroundImage: string;
  points: string[];
  primary: LinkData;
  secondary: LinkData;
}

export interface AwardItem {
  year: string;
  title: string;
  issuer: string;
  text: string;
  icon: string;
}

export interface AwardsShowcaseData extends SectionHeading {
  backgroundImage: string;
  sampleLabel: string;
  items: AwardItem[];
}

export interface AwardsTimelineData extends SectionHeading {
  items: { year: string; title: string; text: string; image: string }[];
}

export interface AwardsValuesData extends SectionHeading {
  image: string;
  items: IconTextItem[];
  link: LinkData;
}

/* ------------------------------------------------------------------ */
/* Template-level listing sections                                     */
/* ------------------------------------------------------------------ */

export interface ServiceListingData {
  services: ServiceItem[];
}

export interface LawyerListingData {
  lawyers: LawyerItem[];
}

export interface ArticleListingData {
  articles: ArticleItem[];
}

export interface TestimonialListingData {
  testimonials: TestimonialItem[];
}

/* ------------------------------------------------------------------ */
/* Root                                                                */
/* ------------------------------------------------------------------ */

export interface TemplateData {
  common: CommonData;
  categories: {
    JusticeBridge: {
      sections: {
        HomeHero: { variants: { JusticeBridgeHero1: HomeHeroData } };
        HomeAbout: { variants: { JusticeBridgeAbout1: HomeAboutData } };
        HomeServices: { variants: { JusticeBridgeServices1: HomeServicesData } };
        HomeDocumentation: { variants: { JusticeBridgeDocumentation1: HomeDocumentationData } };
        HomeWhy: { variants: { JusticeBridgeWhy1: HomeWhyData } };
        HomeLawyers: { variants: { JusticeBridgeLawyers1: HomeLawyersData } };
        HomeHow: { variants: { JusticeBridgeHow1: HomeHowData } };
        HomeRights: { variants: { JusticeBridgeRights1: HomeRightsData } };
        HomeResources: { variants: { JusticeBridgeResources1: HomeResourcesData } };
        HomeArticles: { variants: { JusticeBridgeArticles1: HomeArticlesData } };
        HomeFaq: { variants: { JusticeBridgeFaq1: HomeFaqData } };
        AboutIntro: { variants: { JusticeBridgeAboutIntro1: AboutIntroData } };
        AboutValues: { variants: { JusticeBridgeAboutValues1: AboutValuesData } };
        AboutJourney: { variants: { JusticeBridgeAboutJourney1: AboutJourneyData } };
        AboutStats: { variants: { JusticeBridgeAboutStats1: AboutStatsData } };
        AboutCommitment: { variants: { JusticeBridgeAboutCommitment1: AboutCommitmentData } };
        ServicesHub: { variants: { JusticeBridgeServicesHub1: ServicesHubData } };
        ServicesAudience: { variants: { JusticeBridgeServicesAudience1: ServicesAudienceData } };
        ServiceDetail: { variants: { JusticeBridgeServiceDetail1: ServiceDetailSettings } };
        DocumentationCatalog: { variants: { JusticeBridgeDocumentationCatalog1: DocumentationCatalogData } };
        DocumentationChecklist: { variants: { JusticeBridgeDocumentationChecklist1: ChecklistData } };
        NoticeTypes: { variants: { JusticeBridgeNoticeTypes1: NoticeTypesData } };
        NoticeAnatomy: { variants: { JusticeBridgeNoticeAnatomy1: NoticeAnatomyData } };
        NoticeTimeline: { variants: { JusticeBridgeNoticeTimeline1: NoticeTimelineData } };
        ContractsLibrary: { variants: { JusticeBridgeContractsLibrary1: ContractsLibraryData } };
        ContractClauses: { variants: { JusticeBridgeContractClauses1: ContractClausesData } };
        ContractReview: { variants: { JusticeBridgeContractReview1: ReviewBandData } };
        LawyersDirectory: { variants: { JusticeBridgeLawyersDirectory1: LawyersDirectoryData } };
        LawyerDetail: { variants: { JusticeBridgeLawyerDetail1: LawyerDetailSettings } };
        RightsExplorer: { variants: { JusticeBridgeRightsExplorer1: RightsExplorerData } };
        RightsHelp: { variants: { JusticeBridgeRightsHelp1: RightsHelpData } };
        CourtsHierarchy: { variants: { JusticeBridgeCourtsHierarchy1: CourtsHierarchyData } };
        JurisdictionTypes: { variants: { JusticeBridgeJurisdictionTypes1: JurisdictionTypesData } };
        CourtEtiquette: { variants: { JusticeBridgeCourtEtiquette1: CourtEtiquetteData } };
        ResourceLibrary: { variants: { JusticeBridgeResourceLibrary1: ResourceLibraryData } };
        Glossary: { variants: { JusticeBridgeGlossary1: GlossaryData } };
        Helplines: { variants: { JusticeBridgeHelplines1: HelplineData } };
        ArticlesList: { variants: { JusticeBridgeArticlesList1: ArticlesListData } };
        ArticleDetail: { variants: { JusticeBridgeArticleDetail1: ArticleDetailSettings } };
        ConsultationIntro: { variants: { JusticeBridgeConsultationIntro1: ConsultationIntroData } };
        FaqCenter: { variants: { JusticeBridgeFaqCenter1: FaqCenterData } };
        ContactPage: { variants: { JusticeBridgeContactPage1: ContactPageData } };
        TestimonialsFeatured: { variants: { JusticeBridgeTestimonialsFeatured1: TestimonialsFeaturedData } };
        TestimonialsWall: { variants: { JusticeBridgeTestimonialsWall1: TestimonialsWallData } };
        TestimonialsCta: { variants: { JusticeBridgeTestimonialsCta1: TestimonialsCtaData } };
        AwardsShowcase: { variants: { JusticeBridgeAwardsShowcase1: AwardsShowcaseData } };
        AwardsTimeline: { variants: { JusticeBridgeAwardsTimeline1: AwardsTimelineData } };
        AwardsValues: { variants: { JusticeBridgeAwardsValues1: AwardsValuesData } };
        PageBanner: {
          variants: {
            JusticeBridgeTestimonialsPageBanner1: PageBannerData;
            JusticeBridgeAwardsPageBanner1: PageBannerData;
            JusticeBridgeAboutPageBanner1: PageBannerData;
            JusticeBridgeServicesPageBanner1: PageBannerData;
            JusticeBridgeDocumentationPageBanner1: PageBannerData;
            JusticeBridgeNoticesPageBanner1: PageBannerData;
            JusticeBridgeContractsPageBanner1: PageBannerData;
            JusticeBridgeLawyersPageBanner1: PageBannerData;
            JusticeBridgeLawyerDetailPageBanner1: PageBannerData;
            JusticeBridgeRightsPageBanner1: PageBannerData;
            JusticeBridgeCourtsPageBanner1: PageBannerData;
            JusticeBridgeResourcesPageBanner1: PageBannerData;
            JusticeBridgeArticlesPageBanner1: PageBannerData;
            JusticeBridgeConsultationPageBanner1: PageBannerData;
            JusticeBridgeFaqPageBanner1: PageBannerData;
            JusticeBridgeContactPageBanner1: PageBannerData;
            JusticeBridgePrivacyPageBanner1: PageBannerData;
            JusticeBridgeTermsPageBanner1: PageBannerData;
            JusticeBridgeDisclaimerPageBanner1: PageBannerData;
            JusticeBridgeServiceDetailPageBanner1: PageBannerData;
            JusticeBridgeArticleDetailPageBanner1: PageBannerData;
          };
        };
        ServiceListing: { variants: { JusticeBridgeServiceListing1: ServiceListingData } };
        LawyerListing: { variants: { JusticeBridgeLawyerListing1: LawyerListingData } };
        ArticleListing: { variants: { JusticeBridgeArticleListing1: ArticleListingData } };
        TestimonialListing: { variants: { JusticeBridgeTestimonialListing1: TestimonialListingData } };
        Policies: {
          variants: {
            PrivacyPolicy: PolicyData;
            TermsConditions: PolicyData;
            LegalDisclaimer: PolicyData;
          };
        };
      };
    };
  };
}

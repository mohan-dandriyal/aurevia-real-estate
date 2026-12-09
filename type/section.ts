// Auto-generated explicit types based on data.json

export interface MetadataData {
    title: string;
    description: string;
    language: string;
  }

export interface HeaderData {
    ui: {
      logoLinkLabel: string;
      mainNavigationLabel: string;
      submenuToggleLabel: string;
      openMenuLabel: string;
      closeMenuLabel: string;
      siteMenuLabel: string;
      exploreLabel: string;
      navigationLabel: string;
      servicesEyebrow: string;
      servicesTitle: string;
    };
    logo: string;
    logoText: string;
    navigation: Array<{
      label: string;
      url: string;
      dropdown?: boolean;
      dropdownItems?: Array<{
        label: string;
        url: string;
      }>;
    }>;
    ctaText: string;
    ctaUrl: string;
    links: Array<{
      label: string;
      url: string;
    }>;
    logoAlt: string;
    contactPhone: string;
    servicesNav: Array<{
      label: string;
      icon: string;
      url: string;
    }>;
    logoUrl: string;
  }

export interface FooterData {
    brandSuffix: string;
    brandName: string;
    contactUrl: string;
    designCreditPrefix: string;
    description: string;
    company: Array<{
      label: string;
      url: string;
    }>;
    services: Array<{
      label: string;
      url: string;
    }>;
    explore: Array<{
      label: string;
      url: string;
    }>;
    contact: {
      address: string;
      phone: string;
      email: string;
      social: Array<{
        label: string;
        url: string;
        icon: string;
      }>;
    };
    logo: string;
    copyright: string;
    designCredit?: { label: string; url: string };
    legalLinks: Array<{
      label: string;
      url: string;
    }>;
    columnTitles: {
      company: string;
      services: string;
      explore: string;
      contact: string;
    };
    logoUrl: string;
  }

export interface NotFoundData {
    code: string;
    title: string;
    description: string;
    buttonText: string;
    buttonUrl: string;
  }

export interface PageBannerData {
    breadcrumbLabel: string;
    title: string;
    backgroundImage?: string;
    backgroundImageAlt: string;
    breadcrumbs: Array<{
      label: string;
      url?: string;
    }>;
  }

export interface CtaBannerData {
    titleStart: string;
    titleHighlight: string;
    description: string;
    phone: string;
    phoneLink: string;
  }

export interface StatsData {
    stats: Array<{
      value: string;
      label: string;
    }>;
  }

export interface HomeHeroData {
    ui: {
      carouselDescription: string;
      carouselLabel: string;
      eyebrow: string;
      controlsLabel: string;
      previousLabel: string;
      nextLabel: string;
    };
  slides: {
    title: string[];
    description: string;
    image: string;
    imageAlt: string;
    primaryBtnText: string;
    primaryBtnLink: string;
  }[];
  secondaryBtnText: string;
  secondaryBtnLink: string;
}

export interface FeatureData {
    tagline: string;
    title: string;
    description: string;
    learnMoreText: string;
    image: string;
    imageAlt: string;
    learnMoreUrl: string;
  }

export interface HomeStatsData {
    experience: string;
    satisfaction: string;
    projects: string;
    members: string;
    experienceLabel: string;
    satisfactionLabel: string;
    projectsLabel: string;
    membersLabel: string;
  }

export interface HighlightData {
    tagline: string;
    title: string;
    image: string;
    imageAlt: string;
    steps: Array<{
      title: string;
      desc: string;
      image?: string;
    }>;
  }

export interface LatestProjectsData {
    summary: string;
    properties: Array<{
      id: string;
      title: string;
      image: string;
      tab: string;
      summary: string;
      location?: string;
      price?: string;
    }>;
    title: string;
    tabs: string[];
    viewAllText: string;
    viewAllUrl: string;
    imageAlt: string;
    lightboxImageAlt: string;
    ui: {
      eyebrow: string;
      emptyLabel: string;
      enlargeLabel: string;
      previousLabel: string;
      nextLabel: string;
      closeLabel: string;
      allTabLabel: string;
      itemsPerSlide: number;
    };
  }

export interface HomeBlogData {
    viewAllText: string;
    blogs: Array<{
      id: string;
      title: string;
      image: string;
      date: string;
      excerpt: string;
      author: string;
    }>;
    subtitle: string;
    title: string;
    readMoreText: string;
    detailBasePath: string;
  }

export interface TestimonialData {
    testimonials: Array<{
      id: string;
      name: string;
      role: string;
      content: string;
      rating: number;
    }>;
    gridSubtitle: string;
    gridTitle: string;
    gridDescription: string;
    ui: {
      eyebrow: string;
      sectionTitle: string;
    };
  }

export interface AboutStoryData {
    tagline: string;
    title: string;
    subtitle: string;
    description: string;
    experienceYears: string;
    experienceText: string;
    shapeImage: string;
    image1: string;
    image2: string;
    worldwideServicesLabel: string;
    worldwideServicesDescription: string;
    ui: {
      shapeAlt: string;
      image1Alt: string;
      image2Alt: string;
    };
  }

export interface AchievementsData {
    tagline: string;
    title: string;
    ctaText: string;
    ctaUrl: string;
    stats: Array<{
      value: string;
      suffix: string;
      symbol: string;
      label: string;
    }>;
  }

export interface HistoryTabsData {
    subtitle: string;
    title: string;
    defaultTab: string;
    tabs: Array<{
      id: string;
      label: string;
      image: string;
    }>;
    timeline: Array<{
      date: string;
      title: string;
      desc: string;
      image: string;
    }>;
    ui: {
      initialTabId: string;
    };
  }

export interface WorkProcessData {
    subtitle: string;
    title: string;
    steps: Array<{
      title: string;
      desc: string;
      image?: string;
      icon: string;
    }>;
    ui: {
      stepPrefix: string;
    };
  }

export interface AwardsData {
    awards: Array<{
      year: string;
      title: string;
      desc: string;
    }>;
    ui: {
      subtitle: string;
      title: string;
      description: string;
    };
  }

export interface RecognitionPartnersData {
    subtitle: string;
    title: string;
    organizations: Array<{
      name: string;
      icon: string;
    }>;
  }

export interface BlogListingData {
    blogs: Array<{
      id: string;
      title: string;
      image: string;
      date: string;
      excerpt: string;
      author: string;
      comments: number;
      blockquote: {
        text: string;
        author: string;
      };
      extraImage1: string;
      extraImage1Alt: string;
      extraImage2: string;
      extraImage2Alt: string;
    }>;
    ui: {
      paginationLabel: string;
      itemsPerPage: number;
      detailBasePath: string;
      byLabel: string;
      readMoreText: string;
      commentsLabel: string;
      nextPageLabel: string;
    };
  }

export interface BlogCategoriesData {
    categories: Array<{
      id: string;
      title: string;
      count: string;
    }>;
    ui: {
      allLabel: string;
      queryKey: string;
      listingUrl: string;
    };
  }

export interface BlogDetailData {
    paragraph1: string;
    paragraph2: string;
    paragraph3: string;
    defaultBlockquote: {
      text: string;
      author: string;
    };
    defaultExtraImages: Array<{
      image: string;
      alt: string;
    }>;
    commentsLabel: string;
    authorPrefix: string;
    ui: {
      byLabel: string;
      commentsLabel: string;
      shareLabel: string;
      readMoreText: string;
    };
  }

export interface BlogSidebarSettings {
    title: string;
    recentPostsTitle: string;
    listingUrl: string;
    queryKey: string;
  }

export interface ServiceSidebarSettings {
    title: string;
    detailBasePath: string;
  }

export interface RecentPostsSettings {
    title: string;
    detailBasePath: string;
  }

export interface BrochureData {
    brochures: Array<{
      title: string;
      desc: string;
      image: string;
      fileUrl: string;
    }>;
    sectionTitle: string;
    downloadLabel: string;
  }

export interface BrochureIntroData {
    tagline: string;
    titleStart: string;
    titleEnd: string;
    description: string;
    image: string;
    imageAlt: string;
    collectionTitle: string;
  }

export interface CareerJobsData {
    careers: Array<{
      id: string;
      title: string;
      desc: string;
      location: string;
      jobType: string;
      department: string;
      experience: string;
      education: string;
      postedOn: string;
      deadline: string;
    }>;
    ui: {
      tagline: string;
      title: string;
      applyText: string;
      detailBasePath: string;
    };
  }

export interface CareerIntroData {
    tagline: string;
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    perks: Array<{
      icon: string;
      title: string;
      desc: string;
    }>;
  }

export interface CareerFormData {
    requiredMarker: string;
    personalInfoLabel: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    locationLabel: string;
    locationPlaceholder: string;
    professionalInfoLabel: string;
    currentPositionLabel: string;
    currentPositionPlaceholder: string;
    totalExperienceLabel: string;
    experiencePlaceholder: string;
    experienceOptions: Array<{
      value: string;
      label: string;
    }>;
    noticePeriodLabel: string;
    noticePeriodPlaceholder: string;
    noticePeriodOptions: Array<{
      value: string;
      label: string;
    }>;
    uploadResumeLabel: string;
    uploadInstruction: string;
    uploadFormats: string;
    coverLetterLabel: string;
    coverLetterPlaceholder: string;
    submitButtonText: string;
    submittingText: string;
    successMessage: string;
  }

export interface CareerSidebarData {
    labels: {
      department: string;
      jobType: string;
      experience: string;
      education: string;
      postedOn: string;
      deadline: string;
    };
    pageTitle: string;
    pageDescription: string;
  }

export interface ContactData {
    address: string;
    phone1: string;
    phone2: string;
    email1: string;
    email2: string;
    hours: string;
    mapSrc: string;
    introText: string;
    mapLocationName: string;
    mapLocationAddress: string;
    ui: {
      headingStart: string;
      headingHighlight: string;
      callLabel: string;
      emailLabel: string;
      visitLabel: string;
      hoursLabel: string;
    };
  }

export interface ContactFormData {
    successMessage: string;
    titleNormal: string;
    titleHighlight: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    phonePlaceholder: string;
    subjectPlaceholder: string;
    subjectOptions: Array<{
      value: string;
      label: string;
    }>;
    messagePlaceholder: string;
    submitButtonText: string;
    submittingText: string;
  }

export interface MapSettingsData {
    title: string;
    prefix: string;
  }

export interface EnquiryIntroData {
    tagline: string;
    titleStart: string;
    titleMiddle: string;
    titleHighlight: string;
    description1: string;
    description2: string;
    image: string;
    imageAlt: string;
  }

export interface EnquiryFeaturesData {
    features: Array<{
      icon: string;
      title: string;
      desc: string;
    }>;
  }

export interface EnquiryFormData {
    requiredMarker: string;
    messageCountFormat: string;
    successMessage: string;
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    projectTypeLabel: string;
    projectTypePlaceholder: string;
    projectTypeOptions: Array<{
      value: string;
      label: string;
    }>;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitButtonText: string;
    submittingText: string;
    messageMaxLength: number;
  }

export interface FaqData {
    faqs: Array<{
      question: string;
      answer: string;
    }>;
  }

export interface FaqFormData {
    successMessage: string;
    subtitle: string;
    title: string;
    description: string;
    formSubtitle: string;
    formTitle: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    subjectPlaceholder: string;
    subjectOptions: Array<{
      value: string;
      label: string;
    }>;
    phonePlaceholder: string;
    messagePlaceholder: string;
    submitButtonText: string;
    submittingText: string;
  }

export interface GalleryData {
    portfolio: Array<{
      id: string;
      title: string;
      category: string;
      desc: string;
      image: string;
    }>;
    ui: {
      enlargeLabel: string;
      selectionLabel: string;
      previousPhotoLabel: string;
      nextPhotoLabel: string;
      previousFullscreenLabel: string;
      nextFullscreenLabel: string;
      closeGalleryLabel: string;
      thumbLabel: string;
      fullscreenAlt: string;
      previousLabel: string;
      nextLabel: string;
      closeLabel: string;
      subtitle: string;
      title: string;
      description: string;
    };
  }

export interface PartnerData {
    partners: Array<{
      id: string;
      name: string;
      filename: string;
    }>;
    logoBasePath: string;
    ui: {
      subtitle: string;
      title: string;
      description: string;
    };
  }

export interface PartnersGridData {
    subtitle: string;
    title: string;
    organizations: Array<{
      name: string;
      icon: string;
    }>;
  }

export interface LegalVariant {
    contentsLabel: string;
    content: string;
    terms: Array<{
      title: string;
      desc: string;
    }>;
    introText: string;
  }

export interface PropertyCatalogData {
    properties: Array<{
      id: string;
      title: string;
      price: string;
      location: string;
      image: string;
      beds: number;
      baths: number;
      sqft: number;
      address: string;
      gallery: string[];
      description: string;
      daysOnMarket: string;
      pricePerSqft: string;
      monthlyPayment: string;
      propertyRef: string;
      propertyType: string;
      status: string;
      yearBuilt: number;
      lotSize: string;
      floors: number;
      garage: string;
      heating: string;
      cooling: string;
      amenities: string[];
      nearby: Array<{
        category: string;
        name: string;
        distance: string;
      }>;
      addressDetails: {
        street: string;
        neighborhood: string;
        city: string;
        state: string;
        zip: string;
        country: string;
      };
    }>;
    ui: {
      singularLabel: string;
      pluralLabel: string;
      clearFiltersLabel: string;
      emptyLabel: string;
      paginationLabel: string;
      priceLabel: string;
      ratingLabel: string;
      itemsPerPage: number;
      detailBasePath: string;
      sqftSuffix: string;
      bedsSuffix: string;
      bathsSuffix: string;
      ratingStars: string;
      ratingText: string;
      nextPageLabel: string;
    };
  }

export interface PropertySearchData {
    allLocationsLabel: string;
    searchButtonLabel: string;
    searchLabel: string;
    searchPlaceholder: string;
    categoryLabel: string;
    categoryOptions: string[];
    locationLabel: string;
    locationOptions: string[];
    buttonText: string;
  }

export interface PropertyDetailContentData {
    mapTitle: string;
    galleryPhotoLabel: string;
    sqftSuffix: string;
    bedsLabel: string;
    bathsLabel: string;
    mapFallbackLabel: string;
    tabsLabel: string;
    tabs: {
      overview: string;
      details: string;
      amenities: string;
      nearby: string;
      address: string;
    };
    overviewHeading: string;
    detailsHeading: string;
    amenitiesHeading: string;
    nearbyHeading: string;
    addressHeading: string;
    detailLabels: Record<
      | "propertyRef" | "propertyType" | "status" | "price" | "sqft" | "lotSize" | "beds"
      | "baths" | "floors" | "yearBuilt" | "garage" | "heating" | "cooling",
      string
    >;
    addressLabels: Record<"street" | "neighborhood" | "city" | "state" | "zip" | "country", string>;
    galleryOpenLabel: string;
    viewAllPhotosLabel: string;
    lightboxLabel: string;
    closeLabel: string;
    prevLabel: string;
    nextLabel: string;
  }

export interface PropertyDetailHeroData {
    breadcrumbLabel: string;
    detailLabel: string;
    homeLabel: string;
    homeUrl: string;
    propertyDetailLabel: string;
    titlePrefix: string;
  }

export interface PropertyDetailSidebarData {
    priceLabel: string;
    saleBadge: string;
    daysLabel: string;
    pricePerSqftLabel: string;
    monthlyPaymentLabel: string;
    bookText: string;
    offerText: string;
    questionText: string;
    contactText: string;
    contactUrl: string;
  }

export interface QuoteHeaderData {
    tagline: string;
    title: string;
    description: string;
  }

export interface QuoteFormData {
    requiredMarker: string;
    messageMaxLength: number;
    messageCountFormat: string;
    successMessage: string;
    projectInformationLabel: string;
    projectTypeLabel: string;
    projectTypePlaceholder: string;
    projectTypeOptions: Array<{
      value: string;
      label: string;
    }>;
    propertyTypeLabel: string;
    propertyTypePlaceholder: string;
    propertyTypeOptions: Array<{
      value: string;
      label: string;
    }>;
    projectLocationLabel: string;
    projectLocationPlaceholder: string;
    estimatedAreaLabel: string;
    estimatedAreaPlaceholder: string;
    yourDetailsLabel: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    emailAddressLabel: string;
    emailAddressPlaceholder: string;
    phoneNumberLabel: string;
    phoneNumberPlaceholder: string;
    preferredContactLabel: string;
    preferredContactPlaceholder: string;
    preferredContactOptions: Array<{
      value: string;
      label: string;
    }>;
    projectRequirementsLabel: string;
    preferredBudgetLabel: string;
    preferredBudgetPlaceholder: string;
    budgetOptions: Array<{
      value: string;
      label: string;
    }>;
    expectedStartDateLabel: string;
    expectedStartDatePlaceholder: string;
    projectDescriptionLabel: string;
    projectDescriptionPlaceholder: string;
    submitButtonText: string;
    submittingText: string;
    securityDisclaimer: string;
  }

export interface QuoteSidebarData {
    title: string;
    features: Array<{
      title: string;
      desc: string;
    }>;
    helpTitle: string;
    helpDescription: string;
  }

export interface QuoteFeaturesData {
    features: Array<{
      icon: string;
      title: string;
      desc: string;
    }>;
  }

export interface ServiceListingData {
    services: Array<{
      id: string;
      title: string;
      desc: string;
      image: string;
      detailImage: string;
      description1: string;
      description2: string;
      benefits: string[];
      processDesc: string;
      processSteps: Array<{
        title: string;
        desc: string;
        iconPath: string;
      }>;
    }>;
    title: string;
    ui: {
      eyebrow: string;
      detailBasePath: string;
    };
  }

export interface ServicesOverviewData {
    tagline: string;
    title: string;
    description: string;
    readMoreText: string;
    detailBasePath: string;
  }

export interface ServiceDetailSettingsData {
    benefitsTitle: string;
    benefitsDescription: string;
    processTitle: string;
    closingText: string;
  }

export interface SitemapData {
    sitemapGroups: Array<{
      title: string;
      links: Array<{
        label: string;
        url: string;
      }>;
    }>;
  }

export interface SitemapHeaderData {
    tagline: string;
    title: string;
    description: string;
  }

export interface TeamData {
    teams: Array<{
      id: string;
      name: string;
      role: string;
      image: string;
      bio: string;
      phone: string;
      email: string;
      website: string;
      experience: string;
      availability: string;
      gallery: string[];
      skills: {
        construction: number;
        architecture: number;
        interiorDesign: number;
      };
      socials: {
        facebook: string;
        twitter: string;
        whatsapp: string;
        instagram: string;
        linkedin: string;
      };
    }>;
    subtitle: string;
    title: string;
    ui: {
      title: string;
      detailBasePath: string;
      subtitle: string;
    };
  }

export interface TeamDetailSettingsData {
    rolePrefix: string;
    aboutTitle: string;
    labels: {
      phone: string;
      email: string;
      website: string;
      experience: string;
      availability: string;
    };
    socials: string[];
    galleryTitle: string;
    skillsTitle: string;
    aboutParagraph1: string;
    aboutParagraph2: string;
    skillsDescription: string;
    galleryAlt: string;
    skillLabels: {
      construction: string;
      architecture: string;
      interiorDesign: string;
    };
  }

export type NavigationItem = HeaderData["navigation"][number];
export type HeaderServiceItem = HeaderData["servicesNav"][number];
export type FooterLink = FooterData["company"][number];
export type FooterSocial = FooterData["contact"]["social"][number];
export type BreadcrumbItem = PageBannerData["breadcrumbs"][number];
export type LatestProjectItem = LatestProjectsData["properties"][number];
export type HomeBlogItem = HomeBlogData["blogs"][number];
export type TestimonialItem = TestimonialData["testimonials"][number];
export type HistoryTab = HistoryTabsData["tabs"][number];
export type HistoryTimelineItem = HistoryTabsData["timeline"][number];
export type WorkProcessStep = WorkProcessData["steps"][number];
export type AwardItem = AwardsData["awards"][number];
export type BlogItem = BlogListingData["blogs"][number];
export type BlogCategory = BlogCategoriesData["categories"][number];
export type BrochureItem = BrochureData["brochures"][number];
export type CareerItem = CareerJobsData["careers"][number];
export type FaqItem = FaqData["faqs"][number];
export type GalleryItem = GalleryData["portfolio"][number];
export type PartnerItem = PartnerData["partners"][number];
export type LegalTerm = LegalVariant["terms"][number];
export type PropertyItem = PropertyCatalogData["properties"][number];
export type ServiceItem = ServiceListingData["services"][number];
export type SitemapGroup = SitemapData["sitemapGroups"][number];
export type TeamItem = TeamData["teams"][number];
export type SelectOption = CareerFormData["experienceOptions"][number];
export type IconKey = HeaderServiceItem["icon"];

export interface HomeWeAreData {
  weAre: FeatureData;
  stats: HomeStatsData;
}

export interface SidebarData {
  blogs?: BlogItem[];
  blogCategories?: BlogCategory[];
  services?: ServiceItem[];
}

export interface SidebarSettings {
  title: string;
  recentPostsTitle?: string;
  listingUrl?: string;
  queryKey?: string;
  detailBasePath?: string;
}

export interface PageSectionConfig {
  key: string;
  component: string;
}

export interface PageTemplateConfig {
  components: PageSectionConfig[];
  expand?: string;
}

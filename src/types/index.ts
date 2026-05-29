export interface PlatformListing {
  platform: "Amazon" | "Flipkart" | "Meesho";
  title: string;
  bulletPoints: string[];
  description: string;
  keywords: string[];
  searchTerms: string[];
  category: string;
}

export interface APlusSection {
  heading: string;
  content: string;
  imageDescription: string;
  layout: "banner" | "comparison" | "feature-highlight" | "story";
}

export interface APlusData {
  sections: APlusSection[];
  brandStory: string;
  productHighlights: string[];
}

export interface ListingData {
  productName: string;
  productCategory: string;
  platforms: PlatformListing[];
  aplusContent: APlusData;
  competitorInsights: string[];
}

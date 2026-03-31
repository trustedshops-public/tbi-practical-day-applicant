import { ExternalShopReviewData } from "../../src/types";

export const VALID_EXTERNAL_RESPONSE: ExternalShopReviewData = {
  tsId: "X1234567890",
  shop_info: {
    displayName: "TechStore Berlin",
    targetMarketUrl: "https://www.trustedshops.de/bewertung/info_X1234567890.html",
    languageISO: "de_DE",
  },
  qualityIndicators: {
    reviewIndicator: {
      overallMark: 4.82,
      overallMarkDescription: "EXCELLENT",
      activeReviewCount: 1437,
      totalReviewCount: 1802,
    },
  },
  lastUpdated: "2026-03-31T05:00:00Z",
};

export const RESPONSE_WITH_FLOAT_PRECISION: ExternalShopReviewData = {
  tsId: "X0987654321",
  shop_info: {
    displayName: "Fashion Hub London",
    languageISO: "en_GB",
  },
  qualityIndicators: {
    reviewIndicator: {
      overallMark: 4.5599999999,
      overallMarkDescription: "EXCELLENT",
      activeReviewCount: 892,
      totalReviewCount: 1105,
    },
  },
  lastUpdated: "2026-03-31T05:00:00Z",
};

export const RESPONSE_WITH_EMPTY_NAME: ExternalShopReviewData = {
  tsId: "X5555555555",
  shop_info: {
    displayName: "",
    languageISO: "de_DE",
  },
  qualityIndicators: {
    reviewIndicator: {
      overallMark: 3.0,
      overallMarkDescription: "FAIR",
      activeReviewCount: 10,
      totalReviewCount: 15,
    },
  },
  lastUpdated: "2026-03-31T05:00:00Z",
};

export const RESPONSE_WITH_XSS_NAME: ExternalShopReviewData = {
  tsId: "X6666666666",
  shop_info: {
    displayName: '</script><script>alert("xss")</script>',
    languageISO: "en_GB",
  },
  qualityIndicators: {
    reviewIndicator: {
      overallMark: 4.0,
      overallMarkDescription: "GOOD",
      activeReviewCount: 100,
      totalReviewCount: 120,
    },
  },
  lastUpdated: "2026-03-31T05:00:00Z",
};

export const RESPONSE_WITH_SPECIAL_CHARS: ExternalShopReviewData = {
  tsId: "X7777777777",
  shop_info: {
    displayName: 'Müller\'s "Best" Shop & Co.',
    languageISO: "de_DE",
  },
  qualityIndicators: {
    reviewIndicator: {
      overallMark: 4.5,
      overallMarkDescription: "EXCELLENT",
      activeReviewCount: 500,
      totalReviewCount: 600,
    },
  },
  lastUpdated: "2026-03-31T05:00:00Z",
};

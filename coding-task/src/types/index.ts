// ── External API Response ───────────────────────────────────────────
// This is what the external review aggregation API returns.
// Note: the shape is intentionally messy — nested, inconsistent naming,
// optional fields. This is realistic for third-party API data.

export interface ExternalShopReviewData {
  /** Trusted Shops ID */
  tsId: string;

  shop_info: {
    displayName: string;
    /** URL to the shop's review profile */
    targetMarketUrl?: string;
    languageISO: string;
  };

  qualityIndicators: {
    /** Overall score on a 1.00–5.00 scale */
    reviewIndicator: {
      overallMark: number;
      /** String like "EXCELLENT", "GOOD", "FAIR", "CRITICAL" */
      overallMarkDescription: string;
      activeReviewCount: number;
      /** Total reviews ever submitted (including expired) */
      totalReviewCount: number;
    };
  };

  /** ISO 8601 timestamp of when this data was last updated upstream */
  lastUpdated: string;
}

// ── Internal Badge Data (our normalized model) ─────────────────────
// This is what we store in RDS and use to generate the badge JS file.

export interface BadgeData {
  shopId: string;
  shopName: string;
  locale: string;
  rating: number;
  ratingText: string;
  activeReviewCount: number;
  /** ISO 8601 timestamp from the external API */
  dataTimestamp: string;
}

// ── Diff Result ─────────────────────────────────────────────────────

export interface DiffResult {
  /** Whether the badge needs to be regenerated */
  hasChanges: boolean;

  /** Human-readable list of what changed (for logging) */
  changedFields: string[];
}

// ── Badge Generation ────────────────────────────────────────────────

export interface BadgeGenerationResult {
  /** The generated JavaScript source code for the badge */
  script: string;

  /** Content hash for ETag / S3 object versioning */
  etag: string;
}

// ── Infrastructure Interfaces ───────────────────────────────────────
// These abstract the AWS services so handlers stay testable.

export interface BadgeDataStore {
  /** Get the currently stored badge data for a shop (from RDS). Returns null if not yet stored. */
  get(shopId: string): Promise<BadgeData | null>;

  /** Upsert badge data for a shop (write to RDS). */
  put(data: BadgeData): Promise<void>;
}

export interface BadgeFileStore {
  /** Write the generated JS file to S3 at the correct key. */
  write(shopId: string, script: string, etag: string): Promise<void>;
}

export interface CloudFrontInvalidationClient {
  /** Creates a CloudFront cache invalidation for the given paths. Returns the invalidation ID. */
  createInvalidation(paths: string[]): Promise<string>;
}

export interface MessageQueue {
  /** Send a batch of messages to SQS. Each message is a JSON-serializable object. */
  sendBatch(messages: object[]): Promise<void>;
}

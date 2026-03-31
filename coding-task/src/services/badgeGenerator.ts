import { createHash } from "crypto";
import { BadgeData, BadgeGenerationResult } from "../types";

/**
 * Generates a self-contained JavaScript snippet that renders a
 * Trusted Shops trust badge on a partner's website.
 *
 * This script is written to S3 and served statically via CloudFront.
 * It is loaded by shop pages with a <script> tag.
 *
 * ⚠️  SECURITY NOTE: BadgeData values (shopName, etc.) are interpolated
 *     into the generated JavaScript. You MUST ensure these values cannot
 *     break out of string literals or inject code.
 *
 * TODO 3: Implement this function.
 *
 * Requirements:
 *   - Return a BadgeGenerationResult with { script, etag }
 *   - The `script` should be a valid JS IIFE that creates a DOM element
 *     displaying the shop's trust badge (a simple div is fine)
 *   - The badge should show: shop name, star rating, review count
 *   - The script must be safe against XSS — sanitize all interpolated values
 *   - etag: a hex MD5 hash of the generated script content
 *
 * Hints:
 *   - The script runs in the shop's page context — use an IIFE to avoid
 *     polluting the global scope
 *   - Use JSON.stringify() for safe string interpolation into JS
 */
export function generateBadgeScript(data: BadgeData): BadgeGenerationResult {
  // Your implementation here
  throw new Error("Not implemented");
}

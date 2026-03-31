import { describe, it, expect } from "vitest";
import { generateBadgeScript } from "../../src/services/badgeGenerator";
import { UPDATED_BADGE_DATA, NEW_SHOP_BADGE_DATA } from "../fixtures/badgeData";
import { transformToBadgeData } from "../../src/services/badgeDataTransformer";
import {
  RESPONSE_WITH_XSS_NAME,
  RESPONSE_WITH_SPECIAL_CHARS,
} from "../fixtures/externalApiResponses";

describe("generateBadgeScript", () => {
  it("returns a valid BadgeGenerationResult", () => {
    const result = generateBadgeScript(UPDATED_BADGE_DATA);

    expect(result).toHaveProperty("script");
    expect(result).toHaveProperty("etag");
    expect(typeof result.script).toBe("string");
    expect(result.script.length).toBeGreaterThan(0);
  });

  it("includes shop name and rating in the generated script", () => {
    const result = generateBadgeScript(UPDATED_BADGE_DATA);

    expect(result.script).toContain("TechStore Berlin");
    expect(result.script).toContain("4.82");
  });

  it("generates a consistent etag for the same input", () => {
    const result1 = generateBadgeScript(UPDATED_BADGE_DATA);
    const result2 = generateBadgeScript(UPDATED_BADGE_DATA);

    expect(result1.etag).toBe(result2.etag);
  });

  it("generates different etags for different input", () => {
    const result1 = generateBadgeScript(UPDATED_BADGE_DATA);
    const result2 = generateBadgeScript(NEW_SHOP_BADGE_DATA);

    expect(result1.etag).not.toBe(result2.etag);
  });

  // ─── TODO: Write the following tests ────────────────────────────

  // TODO 8a: Test that the script is a valid IIFE
  //   - The script should be wrapped in an immediately-invoked function
  //   - Hint: check it starts with "(" and ends with ")();" or similar

  // TODO 8b: Test XSS prevention
  //   - Transform RESPONSE_WITH_XSS_NAME, then generate a badge from it
  //   - The generated script must NOT contain unescaped </script> tags
  //   - The generated script must NOT contain unescaped alert()

  // TODO 8c: Test that special characters in shop name are handled
  //   - Transform RESPONSE_WITH_SPECIAL_CHARS, then generate a badge
  //   - Quotes and ampersands must not break the script
});

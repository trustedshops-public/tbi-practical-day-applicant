import { describe, it, expect } from "vitest";
import { transformToBadgeData } from "../../src/services/badgeDataTransformer";
import {
  VALID_EXTERNAL_RESPONSE,
  RESPONSE_WITH_FLOAT_PRECISION,
  RESPONSE_WITH_EMPTY_NAME,
} from "../fixtures/externalApiResponses";

describe("transformToBadgeData", () => {
  it("maps all fields correctly from a valid external response", () => {
    const result = transformToBadgeData(VALID_EXTERNAL_RESPONSE);

    expect(result).toEqual({
      shopId: "X1234567890",
      shopName: "TechStore Berlin",
      locale: "de_DE",
      rating: 4.82,
      ratingText: "EXCELLENT",
      activeReviewCount: 1437,
      dataTimestamp: "2026-03-31T05:00:00Z",
    });
  });

  it("rounds rating to 2 decimal places", () => {
    const result = transformToBadgeData(RESPONSE_WITH_FLOAT_PRECISION);

    expect(result.rating).toBe(4.56);
  });

  // ─── TODO: Write the following tests ────────────────────────────

  // TODO 6a: Test that an empty displayName throws an Error
  //   - Use RESPONSE_WITH_EMPTY_NAME
  //   - Expect an error to be thrown
  //   - The error message should include the shop ID

  // TODO 6b: Test that optional fields (like targetMarketUrl) don't
  //   affect the transformation
  //   - RESPONSE_WITH_FLOAT_PRECISION has no targetMarketUrl
  //   - Transformation should still succeed
});

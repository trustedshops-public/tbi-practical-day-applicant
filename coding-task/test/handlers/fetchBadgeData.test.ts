import { describe, it, expect } from "vitest";
import { handleFetchBadgeData } from "../../src/handlers/fetchBadgeData";
import { MockMessageQueue } from "../../src/services/mockMessageQueue";
import {
  VALID_EXTERNAL_RESPONSE,
  RESPONSE_WITH_FLOAT_PRECISION,
  RESPONSE_WITH_EMPTY_NAME,
} from "../fixtures/externalApiResponses";

describe("fetchBadgeData handler", () => {
  it("transforms and sends all valid shop data to the queue", async () => {
    const queue = new MockMessageQueue();

    const result = await handleFetchBadgeData(
      [VALID_EXTERNAL_RESPONSE, RESPONSE_WITH_FLOAT_PRECISION],
      queue
    );

    expect(result.processed).toBe(2);
    expect(result.failed).toBe(0);
    expect(result.total).toBe(2);
    expect(queue.sentMessages).toHaveLength(2);
  });

  // ─── TODO: Write the following tests ────────────────────────────

  // TODO 10a: Test that a bad record is skipped without aborting the batch
  //   - Pass [VALID_EXTERNAL_RESPONSE, RESPONSE_WITH_EMPTY_NAME]
  //   - Expect processed: 1, failed: 1
  //   - Only one message should be in the queue

  // TODO 10b: Test with an empty input list
  //   - Expect processed: 0, failed: 0, total: 0
  //   - Queue should have no messages
});

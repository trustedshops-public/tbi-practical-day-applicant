import { ExternalShopReviewData, MessageQueue } from "../types";
import { transformToBadgeData } from "../services/badgeDataTransformer";

/**
 * Lambda handler: EventBridge scheduled rule (daily at 05:00 UTC)
 *
 * This is the first Lambda in the pipeline. It:
 *   1. Fetches review data for all shops from the external API
 *   2. Transforms each response into our BadgeData model
 *   3. Sends each BadgeData as a message to SQS for processing
 *
 * For the exercise, external data is passed in directly (no HTTP calls).
 *
 * TODO 4: Implement this function.
 *
 * Requirements:
 *   a) Transform each ExternalShopReviewData using transformToBadgeData()
 *   b) If transformation fails for one shop, log a warning and skip it
 *      — don't let one bad record abort the entire batch
 *   c) Send all successfully transformed BadgeData to the queue
 *      via queue.sendBatch()
 *   d) Return a summary: { processed: number, failed: number, total: number }
 *
 * @param shopDataList - Array of external API responses (provided by the caller)
 * @param queue        - Message queue to send transformed data to
 */
export async function handleFetchBadgeData(
  shopDataList: ExternalShopReviewData[],
  queue: MessageQueue
): Promise<{ processed: number; failed: number; total: number }> {
  // Your implementation here
  throw new Error("Not implemented");
}

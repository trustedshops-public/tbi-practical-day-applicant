import type { SQSEvent } from "aws-lambda";
import {
  BadgeData,
  BadgeDataStore,
  BadgeFileStore,
  CloudFrontInvalidationClient,
} from "../types";
import { diffBadgeData } from "../services/badgeDiff";
import { generateBadgeScript } from "../services/badgeGenerator";

/**
 * Lambda handler: SQS trigger — "badge-data-queue"
 *
 * This is the second Lambda in the pipeline. For each SQS message it:
 *   1. Parses the BadgeData from the message body
 *   2. Fetches the currently stored data from RDS
 *   3. Diffs the incoming data against stored data
 *   4. If changed: regenerates the badge JS, writes it to S3,
 *      updates RDS, and invalidates the CloudFront cache
 *   5. If unchanged: does nothing (skips regeneration)
 *
 * TODO 5: Implement this handler.
 *
 * Requirements:
 *   a) Parse each SQS record's body as BadgeData
 *      - Handle invalid JSON gracefully (log warning, skip the record)
 *
 *   b) For each parsed BadgeData:
 *      - Fetch the existing data from the store (store.get)
 *      - Run diffBadgeData(incoming, existing)
 *      - If hasChanges is false, skip to the next record
 *
 *   c) If hasChanges is true:
 *      - Generate the badge JS using generateBadgeScript()
 *      - Write the file to S3 (fileStore.write)
 *      - Update RDS with the new data (store.put)
 *      - Invalidate the CloudFront path: /badge/{shopId}.js
 *
 *   d) Return a summary:
 *      { updated: number, skipped: number, errors: number }
 *
 *   e) If any step (generate/write/invalidate) fails for a single record,
 *      log the error and count it — don't abort the entire batch
 */
export interface ProcessDependencies {
  store: BadgeDataStore;
  fileStore: BadgeFileStore;
  cdn: CloudFrontInvalidationClient;
}

export async function handleProcessBadgeUpdate(
  event: SQSEvent,
  deps: ProcessDependencies
): Promise<{ updated: number; skipped: number; errors: number }> {
  // Your implementation here
  throw new Error("Not implemented");
}

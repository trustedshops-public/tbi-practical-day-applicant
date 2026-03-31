import { BadgeFileStore } from "../types";

/**
 * In-memory mock of S3 badge file storage.
 *
 * In production this writes to an S3 bucket that backs CloudFront.
 * You don't need to modify this file.
 */
export class MockBadgeFileStore implements BadgeFileStore {
  public readonly files: Map<string, { script: string; etag: string }> =
    new Map();

  async write(shopId: string, script: string, etag: string): Promise<void> {
    this.files.set(shopId, { script, etag });
  }
}

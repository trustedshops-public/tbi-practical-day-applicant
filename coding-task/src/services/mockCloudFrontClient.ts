import { CloudFrontInvalidationClient } from "../types";

/**
 * Mock CloudFront invalidation client.
 *
 * In production this wraps the AWS SDK CloudFront client.
 * You don't need to modify this file.
 */
export class MockCloudFrontClient implements CloudFrontInvalidationClient {
  public readonly invalidations: Array<{ id: string; paths: string[] }> = [];

  async createInvalidation(paths: string[]): Promise<string> {
    if (paths.length === 0) {
      throw new Error("At least one path is required for invalidation");
    }

    const invalidationId = `INV-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    this.invalidations.push({ id: invalidationId, paths });
    return invalidationId;
  }
}

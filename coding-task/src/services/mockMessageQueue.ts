import { MessageQueue } from "../types";

/**
 * In-memory mock of SQS message queue.
 *
 * In production this sends messages to an SQS queue consumed by the
 * processBadgeUpdate Lambda. You don't need to modify this file.
 */
export class MockMessageQueue implements MessageQueue {
  public readonly sentMessages: object[] = [];

  async sendBatch(messages: object[]): Promise<void> {
    this.sentMessages.push(...messages);
  }
}

import type { SQSEvent, SQSRecord } from "aws-lambda";
import { BadgeData } from "../../src/types";

/**
 * Creates a minimal SQS event for testing the processBadgeUpdate handler.
 */
export function createSqsEvent(...messages: BadgeData[]): SQSEvent {
  return {
    Records: messages.map(
      (msg, i): SQSRecord => ({
        messageId: `msg-${i}-${Math.random().toString(36).slice(2)}`,
        receiptHandle: `receipt-${i}`,
        body: JSON.stringify(msg),
        attributes: {
          ApproximateReceiveCount: "1",
          SentTimestamp: Date.now().toString(),
          SenderId: "123456789012",
          ApproximateFirstReceiveTimestamp: Date.now().toString(),
        },
        messageAttributes: {},
        md5OfBody: "",
        eventSource: "aws:sqs",
        eventSourceARN: "arn:aws:sqs:eu-central-1:123456789012:badge-data-queue",
        awsRegion: "eu-central-1",
      })
    ),
  };
}

/**
 * Creates an SQS event with a malformed (non-JSON) message body.
 */
export function createMalformedSqsEvent(rawBody: string): SQSEvent {
  const event = createSqsEvent({} as BadgeData);
  event.Records[0].body = rawBody;
  return event;
}

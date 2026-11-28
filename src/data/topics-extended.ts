import { TOPICS_PART1, type ExtendedTopicData } from './topics-part1';
import { TOPICS_PART2 } from './topics-part2';
import { TOPICS_PART3 } from './topics-part3';

export const EXTENDED_TOPICS: ExtendedTopicData[] = [
  ...TOPICS_PART1,
  ...TOPICS_PART2,
  ...TOPICS_PART3
];

export type { ExtendedTopicData };

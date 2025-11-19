import { Question, Tense } from './types';

export const TOTAL_POINTS_POSSIBLE = 10;
export const POINTS_PER_QUESTION = 0.5;

export const QUESTIONS: Question[] = [
  {
    id: 1,
    sentencePart1: "I",
    sentencePart2: "video games when my mom called me.",
    verb: "play",
    options: ["played", "was playing"],
    correctAnswer: "was playing",
    correctTense: Tense.PAST_CONTINUOUS,
    explanation: "We use Past Continuous for an action in progress (playing) interrupted by a short action (called).",
    type: 'choice'
  },
  {
    id: 2,
    sentencePart1: "Yesterday, she",
    sentencePart2: "to the cinema with her friends.",
    verb: "go",
    options: ["went", "was going"],
    correctAnswer: "went",
    correctTense: Tense.PAST_SIMPLE,
    explanation: "We use Past Simple for completed actions in the past, typically with time expressions like 'Yesterday'.",
    type: 'choice'
  },
  {
    id: 3,
    sentencePart1: "While we",
    sentencePart2: "for the bus, it started to rain.",
    verb: "wait",
    options: ["waited", "were waiting"],
    correctAnswer: "were waiting",
    correctTense: Tense.PAST_CONTINUOUS,
    explanation: "'While' usually signals a long action in progress, so we use Past Continuous.",
    type: 'identify'
  },
  {
    id: 4,
    sentencePart1: "He",
    sentencePart2: "his homework and then went to bed.",
    verb: "finish",
    options: ["finished", "was finishing"],
    correctAnswer: "finished",
    correctTense: Tense.PAST_SIMPLE,
    explanation: "This is a sequence of completed events (finished... then went). We use Past Simple.",
    type: 'text'
  },
  {
    id: 5,
    sentencePart1: "At 8:00 PM last night, I",
    sentencePart2: "dinner.",
    verb: "eat",
    options: ["ate", "was eating"],
    correctAnswer: "was eating",
    correctTense: Tense.PAST_CONTINUOUS,
    explanation: "We use Past Continuous to describe an action happening at a specific moment in the past.",
    type: 'choice'
  },
  {
    id: 6,
    sentencePart1: "They",
    sentencePart2: "not see the accident because they were looking away.",
    verb: "do",
    options: ["did", "were"],
    correctAnswer: "did",
    correctTense: Tense.PAST_SIMPLE,
    explanation: "For negative Past Simple sentences, we use 'did not' (didn't) + infinitive.",
    type: 'text'
  },
  {
    id: 7,
    sentencePart1: "The sun",
    sentencePart2: "when I woke up this morning.",
    verb: "shine",
    options: ["shone", "was shining"],
    correctAnswer: "was shining",
    correctTense: Tense.PAST_CONTINUOUS,
    explanation: "The sun shining provides the background atmosphere/scene. We use Past Continuous.",
    type: 'identify'
  },
  {
    id: 8,
    sentencePart1: "We",
    sentencePart2: "pizza last Friday.",
    verb: "order",
    options: ["ordered", "were ordering"],
    correctAnswer: "ordered",
    correctTense: Tense.PAST_SIMPLE,
    explanation: "'Last Friday' is a specific finished time marker. Use Past Simple.",
    type: 'choice'
  },
  {
    id: 9,
    sentencePart1: "What",
    sentencePart2: "you doing when I arrived?",
    verb: "be",
    options: ["were", "did"],
    correctAnswer: "were",
    correctTense: Tense.PAST_CONTINUOUS,
    explanation: "In Past Continuous questions: (Question Word) + Was/Were + Subject + Verb-ing.",
    type: 'text'
  },
  {
    id: 10,
    sentencePart1: "She",
    sentencePart2: "very happy to see us.",
    verb: "be",
    options: ["was", "was being"],
    correctAnswer: "was",
    correctTense: Tense.PAST_SIMPLE,
    explanation: "Stative verbs (like 'be', 'know', 'like') are rarely used in continuous tenses.",
    type: 'identify'
  },
  {
    id: 11,
    sentencePart1: "While Tom was cooking, Mary",
    sentencePart2: "the table.",
    verb: "set",
    options: ["set", "was setting"],
    correctAnswer: "was setting",
    correctTense: Tense.PAST_CONTINUOUS,
    explanation: "Two long actions happening at the same time (parallel actions). Both use Past Continuous.",
    type: 'choice'
  },
  {
    id: 12,
    sentencePart1: "I",
    sentencePart2: "my keys, so I couldn't open the door.",
    verb: "lose",
    options: ["lost", "was losing"],
    correctAnswer: "lost",
    correctTense: Tense.PAST_SIMPLE,
    explanation: "A completed action with a result. Use Past Simple.",
    type: 'text'
  },
  {
    id: 13,
    sentencePart1: "You",
    sentencePart2: "not listening to me!",
    verb: "be",
    options: ["were", "did"],
    correctAnswer: "were",
    correctTense: Tense.PAST_CONTINUOUS,
    explanation: "Negative Past Continuous: Subject + was/were + not + verb-ing.",
    type: 'identify'
  },
  {
    id: 14,
    sentencePart1: "The phone rang while I",
    sentencePart2: "a shower.",
    verb: "have",
    options: ["had", "was having"],
    correctAnswer: "was having",
    correctTense: Tense.PAST_CONTINUOUS,
    explanation: "The long action (having a shower) was interrupted by the short action (rang).",
    type: 'choice'
  },
  {
    id: 15,
    sentencePart1: "They",
    sentencePart2: "Spain two years ago.",
    verb: "visit",
    options: ["visited", "were visiting"],
    correctAnswer: "visited",
    correctTense: Tense.PAST_SIMPLE,
    explanation: "'Two years ago' indicates a finished time period. Use Past Simple.",
    type: 'text'
  },
  {
    id: 16,
    sentencePart1: "Suddenly, the dog",
    sentencePart2: "out of the house.",
    verb: "run",
    options: ["ran", "was running"],
    correctAnswer: "ran",
    correctTense: Tense.PAST_SIMPLE,
    explanation: "'Suddenly' usually introduces a short, quick action. Use Past Simple.",
    type: 'identify'
  },
  {
    id: 17,
    sentencePart1: "We",
    sentencePart2: "TV when the electricity went out.",
    verb: "watch",
    options: ["watched", "were watching"],
    correctAnswer: "were watching",
    correctTense: Tense.PAST_CONTINUOUS,
    explanation: "The action in progress was 'watching TV' when it was interrupted.",
    type: 'choice'
  },
  {
    id: 18,
    sentencePart1: "I",
    sentencePart2: "up, took a shower, and got dressed.",
    verb: "wake",
    options: ["woke", "was waking"],
    correctAnswer: "woke",
    correctTense: Tense.PAST_SIMPLE,
    explanation: "A list of sequential completed actions. Use Past Simple.",
    type: 'text'
  },
  {
    id: 19,
    sentencePart1: "Why",
    sentencePart2: "she cry in class yesterday?",
    verb: "do",
    options: ["did", "was"],
    correctAnswer: "did",
    correctTense: Tense.PAST_SIMPLE,
    explanation: "A question about a completed past event. Structure: Wh- + did + subject + verb?",
    type: 'identify'
  },
  {
    id: 20,
    sentencePart1: "It",
    sentencePart2: "hard all day yesterday.",
    verb: "rain",
    options: ["rained", "was raining"],
    correctAnswer: "was raining",
    correctTense: Tense.PAST_CONTINUOUS,
    explanation: "To emphasize the duration/continuous nature of an action over a period of time, we often use Continuous.",
    type: 'text'
  }
];
import type { Baseline } from "@dailydrop/rarity-engine";

export interface CasePrompt {
  /** What the player is asked. */
  prompt: string;
  /** Where the answer goes in the story. */
  hint: string;
  /**
   * PROVISIONAL baseline written by the team, not player data.
   * Used for scoring until enough real answers exist (docs/DATA_SOURCES.md).
   * Answers must be pre-normalised (lower case, no articles or punctuation).
   */
  baseline: Baseline;
}

export interface RareCrimesCase {
  id: string;
  title: string;
  teaser: string;
  /** Story with slots {n} and {a:n}; see @dailydrop/story-engine. */
  story: string;
  prompts: CasePrompt[];
}

export const CASES: RareCrimesCase[] = [
  {
    id: "cold-casserole",
    title: "The Cold Casserole",
    teaser: "A body. A casserole. A town full of people with something to hide.",
    story:
      "Last night in the {0}, {a:1} was found frozen next to a cold casserole. The weapon? {a:2}. Police are questioning {3}, who had been feuding with the victim over {4}. The only clue left behind: {a:5}. The suspect escaped by {6}.",
    prompts: [
      { prompt: "Name a room in a house", hint: "Where was the body found?", baseline: { common: ["kitchen", "living room", "bedroom", "bathroom"], uncommon: ["basement", "garage", "attic", "dining room"], rare: ["mudroom", "pantry", "laundry room", "sunroom"] } },
      { prompt: "Name a job", hint: "Who was the victim?", baseline: { common: ["chef", "teacher", "doctor", "lawyer"], uncommon: ["police officer", "nurse", "plumber", "accountant", "firefighter"], rare: ["taxidermist", "beekeeper", "lighthouse keeper", "sommelier"] } },
      { prompt: "Name something in a junk drawer", hint: "What was the weapon?", baseline: { common: ["scissors", "tape", "batteries", "pen"], uncommon: ["rubber band", "screwdriver", "lighter", "takeout menu", "key"], rare: ["expired coupon", "birthday candle", "twist tie", "allen key"] } },
      { prompt: "Name a cartoon character", hint: "Who's the prime suspect?", baseline: { common: ["spongebob", "mickey mouse", "bugs bunny"], uncommon: ["homer simpson", "scooby doo", "shrek", "patrick star", "garfield"], rare: ["squidward", "courage the cowardly dog", "johnny bravo", "pinky"] } },
      { prompt: "Name something people fight over", hint: "What was the motive?", baseline: { common: ["money", "remote", "food"], uncommon: ["parking spot", "love", "inheritance", "wifi password"], rare: ["last pierogi", "thermostat", "armrest", "shotgun seat"] } },
      { prompt: "Name something left at a crime scene", hint: "What clue was found?", baseline: { common: ["footprint", "fingerprint", "blood"], uncommon: ["hair", "glove", "note", "phone"], rare: ["one croc", "receipt", "fake mustache", "lipstick"] } },
      { prompt: "Name a way to travel", hint: "How did they escape?", baseline: { common: ["car", "bike", "plane", "bus"], uncommon: ["train", "boat", "skateboard", "scooter", "motorcycle"], rare: ["zamboni", "hot air balloon", "pogo stick", "unicycle"] } },
    ],
  },
  {
    id: "murder-at-the-rink",
    title: "Murder at the Rink",
    teaser: "Third period. Lights out. Someone didn't make it to intermission.",
    story:
      "During a {0} home game, a beloved arena worker was found face-down next to a spilled tray of {1}. The weapon: {a:2}. Witnesses describe {a:3} in a referee jersey, sent to the box earlier for {4}. Detectives recovered one {5} from the locker room. The suspect fled in {a:6}.",
    prompts: [
      { prompt: "Name a hockey team", hint: "Whose arena was it?", baseline: { common: ["maple leafs", "canadiens", "bruins"], uncommon: ["oilers", "rangers", "penguins", "blackhawks", "red wings", "canucks"], rare: ["kraken", "utah", "coyotes", "nordiques"] } },
      { prompt: "Name a food at a concession stand", hint: "What spilled next to the body?", baseline: { common: ["hot dog", "popcorn", "nachos"], uncommon: ["pizza", "pretzel", "fries", "poutine"], rare: ["churro", "funnel cake", "pickle", "dippin dots"] } },
      { prompt: "Name a piece of hockey equipment", hint: "What was the weapon?", baseline: { common: ["stick", "puck", "skate"], uncommon: ["helmet", "glove", "pads", "jersey"], rare: ["jockstrap", "mouthguard", "skate guard", "blocker"] } },
      { prompt: "Name an animal", hint: "What did the suspect look like?", baseline: { common: ["bear", "dog", "cat"], uncommon: ["lion", "wolf", "moose", "goose", "raccoon"], rare: ["axolotl", "narwhal", "capybara", "platypus"] } },
      { prompt: "Name a hockey penalty", hint: "What did the suspect do earlier?", baseline: { common: ["tripping", "fighting", "slashing"], uncommon: ["hooking", "high sticking", "roughing", "interference", "boarding"], rare: ["delay of game", "too many men", "embellishment", "goaltender interference"] } },
      { prompt: "Name something in a locker room", hint: "What clue was found?", baseline: { common: ["towel", "tape", "jersey"], uncommon: ["shampoo", "sock", "deodorant", "bench"], rare: ["whiteboard", "rubber chicken", "ice bath", "skate sharpener"] } },
      { prompt: "Name a vehicle", hint: "How did they escape?", baseline: { common: ["car", "truck", "zamboni"], uncommon: ["bus", "bike", "taxi", "snowmobile"], rare: ["golf cart", "tractor", "forklift", "dog sled"] } },
    ],
  },
  {
    id: "office-party",
    title: "The Office Party",
    teaser: "Free snacks, bad music, and one guest who never made it home.",
    story:
      "At the {0} office party, the guest of honour was knocked out cold with {a:1} and slipped a spiked {2}. Everyone suspects the {3}, who was caught {4} earlier that night. The room smelled strongly of {5}. The suspect was later found hiding in the {6}.",
    prompts: [
      { prompt: "Name a holiday", hint: "What was the party for?", baseline: { common: ["christmas", "halloween", "thanksgiving"], uncommon: ["new years eve", "easter", "valentines day", "canada day"], rare: ["groundhog day", "boxing day", "arbor day", "pi day"] } },
      { prompt: "Name an office supply", hint: "What was the weapon?", baseline: { common: ["stapler", "pen", "paper clip"], uncommon: ["printer", "sticky note", "hole punch", "scissors", "highlighter"], rare: ["label maker", "rubber stamp", "binder clip", "laminator"] } },
      { prompt: "Name a drink", hint: "What got spiked?", baseline: { common: ["coffee", "water", "eggnog"], uncommon: ["wine", "beer", "soda", "tea", "punch"], rare: ["kombucha", "chocolate milk", "pickle juice", "slushie"] } },
      { prompt: "Name a job at an office", hint: "Who's the suspect?", baseline: { common: ["manager", "intern", "boss"], uncommon: ["receptionist", "ceo", "accountant", "it guy", "janitor"], rare: ["paralegal", "auditor", "mail clerk", "notary"] } },
      { prompt: "Name something embarrassing to get caught doing", hint: "What was the suspect caught doing?", baseline: { common: ["snoring", "crying", "singing"], uncommon: ["picking nose", "dancing", "falling", "sleeping"], rare: ["talking to plants", "practicing a speech", "eating cat food", "air guitar"] } },
      { prompt: "Name a smell", hint: "What did the room smell like?", baseline: { common: ["perfume", "cologne", "smoke"], uncommon: ["coffee", "garlic", "fish", "cheese"], rare: ["burnt popcorn", "wet dog", "sunscreen", "nail polish"] } },
      { prompt: "Name a hiding place", hint: "Where was the suspect found?", baseline: { common: ["closet", "under the bed", "basement"], uncommon: ["attic", "bathroom", "car", "behind the couch"], rare: ["vent", "supply closet", "vending machine", "laundry hamper"] } },
    ],
  },
];

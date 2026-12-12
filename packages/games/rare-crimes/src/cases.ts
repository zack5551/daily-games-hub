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
  // ---- Written by Plot, Dec 2026: cases 4-10 (Dec 14-20, holiday + exam week) ----
  {
    id: "ugly-sweater-incident",
    title: "The Ugly Sweater Incident",
    teaser: "Twelve days of Christmas. One very bad night.",
    story:
      "At the annual ugly sweater party, someone knocked out the host with {a:0} and left them under the {1}. The only witness was a sweater featuring {a:2}. Guests say the suspect, {a:3}, was furious about {4}. Investigators found {a:5} stuffed in a stocking. The suspect fled on {a:6}.",
    prompts: [
      { prompt: "Name a holiday decoration", hint: "What was the weapon?", baseline: { common: ["ornament", "candy cane", "tinsel"], uncommon: ["wreath", "string lights", "star", "snow globe", "nutcracker"], rare: ["inflatable snowman", "mistletoe", "advent calendar", "tree skirt"] } },
      { prompt: "Name a piece of furniture", hint: "Where was the host left?", baseline: { common: ["couch", "table", "bed"], uncommon: ["desk", "chair", "dresser", "bookshelf", "ottoman"], rare: ["futon", "bean bag", "china cabinet", "hammock"] } },
      { prompt: "Name an animal", hint: "What was on the witness's sweater?", baseline: { common: ["reindeer", "dog", "cat"], uncommon: ["penguin", "polar bear", "moose", "cardinal"], rare: ["sloth", "llama", "narwhal", "hedgehog"] } },
      { prompt: "Name a job", hint: "Who's the suspect?", baseline: { common: ["teacher", "doctor", "chef"], uncommon: ["mall santa", "dentist", "plumber", "barista"], rare: ["elf", "lifeguard", "auctioneer", "crossing guard"] } },
      { prompt: "Name something people complain about at the holidays", hint: "What was the suspect furious about?", baseline: { common: ["traffic", "money", "family"], uncommon: ["snow", "shopping", "weight gain", "travel"], rare: ["regifting", "fruitcake", "secret santa", "wrapping paper"] } },
      { prompt: "Name something you'd find in a stocking", hint: "What clue was found?", baseline: { common: ["candy", "chocolate", "orange"], uncommon: ["socks", "gift card", "toothbrush", "lip balm"], rare: ["coal", "lottery ticket", "rubber duck", "batteries"] } },
      { prompt: "Name a winter vehicle", hint: "How did they escape?", baseline: { common: ["sleigh", "snowmobile", "snowplow"], uncommon: ["toboggan", "zamboni", "ski lift", "snowboard"], rare: ["dog sled", "bobsled", "crazy carpet", "hovercraft"] } },
    ],
  },
  {
    id: "food-court-fiasco",
    title: "The Food Court Fiasco",
    teaser: "Last-minute shopping. One shopper never made it to checkout.",
    story:
      "Two days before the holidays, {a:0} was found face-down in the food court next to a tray of {1}. The weapon? {a:2} from the dollar store. Security footage shows a suspect wearing {a:3} near the {4}. Detectives found a receipt for {a:5}. The suspect escaped through the {6}.",
    prompts: [
      { prompt: "Name a job at a mall", hint: "Who was the victim?", baseline: { common: ["cashier", "security guard", "mall santa"], uncommon: ["janitor", "manager", "sales associate", "food court worker"], rare: ["kiosk guy", "mall cop", "personal shopper", "gift wrapper"] } },
      { prompt: "Name a food court food", hint: "What was on the tray?", baseline: { common: ["pizza", "fries", "burger"], uncommon: ["noodles", "tacos", "sushi", "pretzel"], rare: ["cinnamon bun", "corn dog", "bubble tea", "gyro"] } },
      { prompt: "Name a dollar store item", hint: "What was the weapon?", baseline: { common: ["candle", "mug", "pen"], uncommon: ["keychain", "phone case", "notebook", "water gun"], rare: ["fidget spinner", "novelty tie", "bath bomb", "whoopee cushion"] } },
      { prompt: "Name a piece of clothing", hint: "What was the suspect wearing?", baseline: { common: ["hoodie", "hat", "jacket"], uncommon: ["scarf", "beanie", "onesie", "vest"], rare: ["cape", "poncho", "kilt", "fanny pack"] } },
      { prompt: "Name a type of store", hint: "Where was the suspect spotted?", baseline: { common: ["shoe store", "clothing store", "toy store"], uncommon: ["bookstore", "pet store", "candy store", "phone store"], rare: ["candle store", "arcade", "pharmacy", "perfume kiosk"] } },
      { prompt: "Name something expensive", hint: "What was on the receipt?", baseline: { common: ["car", "house", "phone"], uncommon: ["watch", "laptop", "diamond ring", "tv"], rare: ["yacht", "grand piano", "race horse", "hot tub"] } },
      { prompt: "Name a way out of a building", hint: "How did they escape?", baseline: { common: ["door", "window", "fire exit"], uncommon: ["elevator", "escalator", "stairs", "parking garage"], rare: ["air vent", "laundry chute", "loading dock", "revolving door"] } },
    ],
  },
  {
    id: "the-last-slice",
    title: "The Last Slice",
    teaser: "Eight slices. Seven suspects. Do the math.",
    story:
      "Late on a Friday at {0}'s Pizzeria, the owner was found knocked out cold next to a pizza topped with {1}. The weapon? {a:2}. The prime suspect, a delivery driver who drives {a:3}, claims they were busy {4} all night. The only clue: {a:5} left on the counter. The driver was last seen heading to {6}.",
    prompts: [
      { prompt: "Name a first name", hint: "Whose pizzeria was it?", baseline: { common: ["tony", "mario", "joe"], uncommon: ["sal", "luigi", "frank", "vinny"], rare: ["gertrude", "bartholomew", "ezekiel", "winnifred"] } },
      { prompt: "Name a pizza topping", hint: "What was on the pizza?", baseline: { common: ["pepperoni", "cheese", "mushrooms"], uncommon: ["pineapple", "olives", "bacon", "sausage", "peppers"], rare: ["anchovies", "jalapenos", "shrimp", "pickles"] } },
      { prompt: "Name a kitchen tool", hint: "What was the weapon?", baseline: { common: ["rolling pin", "spatula", "pizza cutter"], uncommon: ["ladle", "whisk", "frying pan", "tongs"], rare: ["garlic press", "melon baller", "cheese grater", "meat tenderizer"] } },
      { prompt: "Name a type of vehicle", hint: "What does the suspect drive?", baseline: { common: ["minivan", "pickup truck", "sedan"], uncommon: ["hatchback", "convertible", "sports car", "station wagon"], rare: ["hearse", "limo", "golf cart", "smart car"] } },
      { prompt: "Name a hobby", hint: "What's their alibi?", baseline: { common: ["gaming", "reading", "fishing"], uncommon: ["knitting", "painting", "golfing", "baking"], rare: ["birdwatching", "beekeeping", "yodeling", "juggling"] } },
      { prompt: "Name something you'd leave behind by accident", hint: "What clue was found?", baseline: { common: ["phone", "key", "wallet"], uncommon: ["hat", "umbrella", "jacket", "water bottle"], rare: ["dentures", "retainer", "glove", "lucky sock"] } },
      { prompt: "Name a city", hint: "Where was the driver heading?", baseline: { common: ["toronto", "new york", "paris"], uncommon: ["montreal", "vancouver", "chicago", "los angeles"], rare: ["moose jaw", "timbuktu", "kalamazoo", "flin flon"] } },
    ],
  },
  {
    id: "overtime-on-the-bus",
    title: "Overtime on the Bus",
    teaser: "A road trip. A rookie. A very suspicious snack bag.",
    story:
      "On the team bus to {0}, the equipment manager was found tied up with {1}. The coach blames {a:2}, who has been acting weird ever since {3}. A bag of {4} was found under a seat, and someone had written \"{5}\" on the foggy window. The bus driver was last seen walking toward {a:6}.",
    prompts: [
      { prompt: "Name a Canadian city or town", hint: "Where was the team headed?", baseline: { common: ["toronto", "montreal", "vancouver"], uncommon: ["ottawa", "calgary", "winnipeg", "edmonton", "halifax"], rare: ["flin flon", "medicine hat", "kapuskasing", "tuktoyaktuk"] } },
      { prompt: "Name something long and stretchy", hint: "What were they tied up with?", baseline: { common: ["rope", "rubber band", "tape"], uncommon: ["yarn", "hockey tape", "shoelace", "bungee cord"], rare: ["licorice", "spaghetti", "dental floss", "measuring tape"] } },
      { prompt: "Name a person on a hockey team", hint: "Who's the suspect?", baseline: { common: ["goalie", "captain", "coach"], uncommon: ["defenceman", "defenseman", "winger", "trainer", "enforcer"], rare: ["backup goalie", "water boy", "team dentist", "stick boy"] } },
      { prompt: "Name an embarrassing moment", hint: "What happened to the suspect?", baseline: { common: ["tripping", "falling", "farting"], uncommon: ["voice cracking", "sneezing", "getting dumped", "waving back"], rare: ["calling teacher mom", "butt dialing", "forgetting a name", "wearing pajamas to school"] } },
      { prompt: "Name a snack", hint: "What was in the bag?", baseline: { common: ["chips", "popcorn", "pretzels"], uncommon: ["beef jerky", "trail mix", "gummy bears", "cookies"], rare: ["pickled eggs", "seaweed", "dried mango", "sardines"] } },
      { prompt: "Name a word you'd yell", hint: "What was written on the window?", baseline: { common: ["help", "wow", "go"], uncommon: ["yes", "no", "goal", "stop"], rare: ["timber", "cowabunga", "eureka", "geronimo"] } },
      { prompt: "Name a building", hint: "Where was the driver heading?", baseline: { common: ["hospital", "school", "church"], uncommon: ["arena", "library", "hotel", "gas station", "bank"], rare: ["lighthouse", "castle", "igloo", "observatory"] } },
    ],
  },
  {
    id: "exam-week-crime",
    title: "The Exam Week Crime",
    teaser: "Finals week. Zero sleep. One mystery in the library.",
    story:
      "During exam week, a {0} student was found passed out in the library holding {a:1}. Next to them sat a cup of {2} and a sticky note that said \"{3}\". Witnesses blame the {4}, who was seen sneaking out with {a:5}. Campus police tracked the suspect to the {6}.",
    prompts: [
      { prompt: "Name a university subject", hint: "What were they studying?", baseline: { common: ["math", "history", "biology"], uncommon: ["psychology", "chemistry", "sociology", "engineering", "english"], rare: ["philosophy", "astronomy", "linguistics", "kinesiology"] } },
      { prompt: "Name something in a backpack", hint: "What were they holding?", baseline: { common: ["laptop", "pen", "notebook"], uncommon: ["calculator", "water bottle", "charger", "granola bar"], rare: ["stapler", "banana", "spare sock", "rubber chicken"] } },
      { prompt: "Name a drink", hint: "What was in the cup?", baseline: { common: ["coffee", "water", "energy drink"], uncommon: ["tea", "juice", "milk", "pop"], rare: ["kombucha", "bubble tea", "pickle juice", "gravy"] } },
      { prompt: "Name something you'd write on a sticky note", hint: "What did the note say?", baseline: { common: ["help", "call mom", "buy milk"], uncommon: ["study", "password", "sorry", "to do"], rare: ["butler did it", "im innocent", "feed the cat", "its a trap"] } },
      { prompt: "Name a person on campus", hint: "Who's the suspect?", baseline: { common: ["professor", "ta", "roommate"], uncommon: ["librarian", "dean", "janitor", "security guard"], rare: ["mascot", "exchange student", "tour guide", "lunch lady"] } },
      { prompt: "Name something you could take from a library", hint: "What were they sneaking out with?", baseline: { common: ["book", "laptop", "computer"], uncommon: ["chair", "printer", "dvd", "magazine"], rare: ["globe", "bean bag", "encyclopedia", "skeleton"] } },
      { prompt: "Name a place on campus", hint: "Where was the suspect found?", baseline: { common: ["gym", "cafeteria", "dorm"], uncommon: ["bookstore", "lecture hall", "parking lot", "quad"], rare: ["bell tower", "greenhouse", "roof", "tunnels"] } },
    ],
  },
  {
    id: "gingerbread-heist",
    title: "The Gingerbread Heist",
    teaser: "The prize-winning gingerbread is gone. Only crumbs remain.",
    story:
      "The night before the big baking contest, someone stole the prize-winning gingerbread {0}. The judges' only clue was {a:1} covered in icing. Suspicion fell on {a:2} who bakes with {3} and holds a grudge about {4}. Police found the gingerbread hidden in {a:5}. The thief got away riding {a:6}.",
    prompts: [
      { prompt: "Name a type of building", hint: "What was the gingerbread shaped like?", baseline: { common: ["house", "castle", "church"], uncommon: ["barn", "lighthouse", "skyscraper", "school"], rare: ["igloo", "outhouse", "pyramid", "space station"] } },
      { prompt: "Name a kitchen utensil", hint: "What clue was left behind?", baseline: { common: ["spoon", "spatula", "whisk"], uncommon: ["rolling pin", "fork", "measuring cup", "piping bag"], rare: ["cookie cutter", "melon baller", "turkey baster", "egg slicer"] } },
      { prompt: "Name a job", hint: "Who's the suspect?", baseline: { common: ["chef", "teacher", "firefighter"], uncommon: ["dentist", "mail carrier", "lawyer", "pilot"], rare: ["magician", "astronaut", "mime", "goat farmer"] } },
      { prompt: "Name a weird ingredient", hint: "What's their secret ingredient?", baseline: { common: ["salt", "hot sauce", "garlic"], uncommon: ["pickles", "ketchup", "mayo", "cinnamon"], rare: ["anchovies", "gummy bears", "maple syrup", "ghost pepper"] } },
      { prompt: "Name something people hold grudges about", hint: "What's their grudge?", baseline: { common: ["money", "cheating", "lying"], uncommon: ["breakup", "last cookie", "parking", "gossip"], rare: ["bad haircut", "lost bet", "jury duty", "spoiler"] } },
      { prompt: "Name a container", hint: "Where was it hidden?", baseline: { common: ["box", "bag", "jar"], uncommon: ["suitcase", "backpack", "cooler", "bucket"], rare: ["tuba case", "coffin", "pinata", "mailbox"] } },
      { prompt: "Name an animal you could ride", hint: "How did they escape?", baseline: { common: ["horse", "camel", "elephant"], uncommon: ["donkey", "moose", "ostrich", "pony"], rare: ["llama", "goose", "turtle", "giraffe"] } },
    ],
  },
  {
    id: "snowed-in",
    title: "Snowed In",
    teaser: "A blizzard. A cottage. Nobody leaves until this gets solved.",
    story:
      "Snowed in at a cottage in {0}, a group of friends woke up to find their host locked in the {1}. Someone had eaten all the {2} and left behind {a:3}. The prime suspect, the friend who brought {a:4}, claims they spent the night {5}. When the snow cleared, the suspect escaped by {6}.",
    prompts: [
      { prompt: "Name a province or state", hint: "Where was the cottage?", baseline: { common: ["ontario", "quebec", "florida"], uncommon: ["british columbia", "alberta", "california", "michigan", "new york"], rare: ["nunavut", "prince edward island", "yukon", "vermont"] } },
      { prompt: "Name a room in a cottage", hint: "Where was the host locked?", baseline: { common: ["bathroom", "bedroom", "kitchen"], uncommon: ["basement", "shed", "sauna", "boathouse"], rare: ["outhouse", "bunkie", "attic", "woodshed"] } },
      { prompt: "Name a snack food", hint: "What got eaten?", baseline: { common: ["chips", "cookies", "popcorn"], uncommon: ["smores", "nachos", "candy", "marshmallows"], rare: ["pickled eggs", "butter tarts", "beef jerky", "caviar"] } },
      { prompt: "Name something gross", hint: "What did they leave behind?", baseline: { common: ["booger", "hairball", "dirty sock"], uncommon: ["toenail", "gum", "dirty diaper", "banana peel"], rare: ["used band aid", "fish head", "moldy sandwich", "toenail clipping"] } },
      { prompt: "Name something you'd bring to a cottage", hint: "What did the suspect bring?", baseline: { common: ["sleeping bag", "cooler", "flashlight"], uncommon: ["board game", "guitar", "fishing rod", "bug spray"], rare: ["inflatable flamingo", "karaoke machine", "accordion", "pet rabbit"] } },
      { prompt: "Name something you can do at night", hint: "What's their alibi?", baseline: { common: ["sleeping", "stargazing", "watching tv"], uncommon: ["playing cards", "reading", "fishing", "snacking"], rare: ["sleepwalking", "howling at the moon", "night swimming", "knitting"] } },
      { prompt: "Name a way to travel through snow", hint: "How did they escape?", baseline: { common: ["snowmobile", "skis", "snowshoes"], uncommon: ["sled", "toboggan", "snowplow", "truck"], rare: ["dog sled", "hovercraft", "penguin", "crazy carpet"] } },
    ],
  },
];

// Image imports for quest cards
import BearlyEscaped from "../Pages/Home/QuestMenu/quest_cards/bearly_escaped.png";
import Honeypot from "../Pages/Home/QuestMenu/quest_cards/hhoneypot.png";
import PipsTreasureHunt from "../Pages/Home/QuestMenu/quest_cards/pips_hunt.png";
import PawsOfDestiny from "../Pages/Home/QuestMenu/quest_cards/paws_of_destiny.png";
import ClawsOfCourage from "../Pages/Home/QuestMenu/quest_cards/claws_of_courage.png";
import HoneyHeist from "../Pages/Home/QuestMenu/quest_cards/honey_heist.png";
import MaoMaosCurse from "../Pages/Home/QuestMenu/quest_cards/mao_maos_curse.png";
import MaoMaosHollow from "../Pages/Home/QuestMenu/quest_cards/mao_maos_hollow.png";
import HoneyDreams from "../Pages/Home/QuestMenu/quest_cards/honey_dreams.png";
import FindLola from "../Pages/Home/QuestMenu/quest_cards/picnic_panic_find_lola.png";
import MaoMaosSecret from "../Pages/Home/QuestMenu/quest_cards/mao_maos_secret.png";
import GuardianOfBearClan from "../Pages/Home/QuestMenu/quest_cards/guardian_of_the_bear_clan.png";
import BearNecessities from "../Pages/Home/QuestMenu/quest_cards/bear_necessities.png";
import ClawmarkRiseOfAlpha from "../Pages/Home/QuestMenu/quest_cards/rise_of_the_alpha.png";
import SpiritQuest from "../Pages/Home/QuestMenu/quest_cards/spirit_quest.png";
import LegendOfMaoMao from "../Pages/Home/QuestMenu/quest_cards/the_legend_of_mao_mao.png";

type QuestRequirements = {
  fields: {
    energy: string;
    level: string;
    focus: string;
    saltiness: string;
    sourness: string;
    sweetness: string;
    spicy: string;
  };
};

type QuestRewards = {
  fields: {
    gold: string;
    rolls: string;
    xp: string;
  };
};

export type Quest = {
  duration: string;
  requirements: QuestRequirements;
  rewards: QuestRewards;
  quest_type: string;
  quest_id: string;
  name: string;
  description: string;
  img: string;
};

export const quests: Quest[] = [
  {
    name: "Bearly Escaped!",
    quest_id: "1",
    duration: "0",
    quest_type: "instant",
    description: "Fight your way past the bee swarm!",
    img: BearlyEscaped,
    requirements: {
      fields: {
        energy: "20",
        level: "1",
        focus: "0",
        saltiness: "1",
        sourness: "1",
        sweetness: "1",
        spicy: "1",
      },
    },
    rewards: {
      fields: {
        gold: "10",
        rolls: "1",
        xp: "100",
      },
    },
  },
  {
    name: "Honey Pot",
    quest_id: "2",
    duration: "3600000",
    quest_type: "timed",
    description: "Find some honey and snacks for a Teddy Bear's picnic",
    img: Honeypot,
    requirements: {
      fields: {
        energy: "0",
        level: "1",
        focus: "20",
        saltiness: "1",
        sourness: "1",
        sweetness: "1",
        spicy: "1",
      },
    },
    rewards: {
      fields: {
        gold: "10",
        rolls: "1",
        xp: "100",
      },
    },
  },
  {
    name: "Pip's Hunt",
    quest_id: "3",
    duration: "7200000",
    quest_type: "timed",
    description: "Gather supplies to build shelter",
    img: PipsTreasureHunt,
    requirements: {
      fields: {
        energy: "0",
        level: "2",
        focus: "20",
        saltiness: "2",
        sourness: "1",
        sweetness: "1",
        spicy: "1",
      },
    },
    rewards: {
      fields: {
        gold: "30",
        rolls: "1",
        xp: "100",
      },
    },
  },
  {
    name: "Paws of Destiny",
    quest_id: "4",
    duration: "0",
    quest_type: "instant",
    description: "Paw against Paw. Fight Mao Mao's minion",
    img: PawsOfDestiny,
    requirements: {
      fields: {
        energy: "30",
        level: "2",
        focus: "0",
        saltiness: "1",
        sourness: "1",
        sweetness: "1",
        spicy: "2",
      },
    },
    rewards: {
      fields: {
        gold: "20",
        rolls: "1",
        xp: "100",
      },
    },
  },
  {
    name: "Claws of Courage",
    quest_id: "5",
    duration: "21600000",
    quest_type: "timed",
    description: "Pip fell down a ditch. Claw your way out!",
    img: ClawsOfCourage,
    requirements: {
      fields: {
        energy: "0",
        level: "3",
        focus: "40",
        saltiness: "1",
        sourness: "2",
        sweetness: "1",
        spicy: "1",
      },
    },
    rewards: {
      fields: {
        gold: "50",
        rolls: "1",
        xp: "100",
      },
    },
  },
  {
    name: "Honey Heist",
    quest_id: "6",
    duration: "0",
    quest_type: "instant",
    description:
      "Break into the honey shack and gather as many honey pots as you can!",
    img: HoneyHeist,
    requirements: {
      fields: {
        energy: "40",
        level: "4",
        focus: "0",
        saltiness: "1",
        sourness: "1",
        sweetness: "3",
        spicy: "1",
      },
    },
    rewards: {
      fields: {
        gold: "50",
        rolls: "1",
        xp: "100",
      },
    },
  },
  {
    name: "Mao Mao's Curse",
    quest_id: "7",
    duration: "0",
    quest_type: "instant",
    description: "Mao Mao caugh you in a snare. Fight your way out!",
    img: MaoMaosCurse,
    requirements: {
      fields: {
        energy: "50",
        level: "5",
        focus: "0",
        saltiness: "1",
        sourness: "3",
        sweetness: "1",
        spicy: "4",
      },
    },
    rewards: {
      fields: {
        gold: "50",
        rolls: "1",
        xp: "100",
      },
    },
  },
  {
    name: "Mao Mao's Hollow",
    quest_id: "8",
    duration: "14400000",
    quest_type: "timed",
    description:
      "Explore Mao Mao's lair. Gather information about her and her weaknesses.",
    img: MaoMaosHollow,
    requirements: {
      fields: {
        energy: "0",
        level: "5",
        focus: "60",
        saltiness: "4",
        sourness: "1",
        sweetness: "1",
        spicy: "1",
      },
    },
    rewards: {
      fields: {
        gold: "100",
        rolls: "1",
        xp: "100",
      },
    },
  },
  {
    name: "Honey Dreams",
    quest_id: "9",
    duration: "18000000",
    quest_type: "timed",
    description:
      "Pip's dreams brings them to a time of the past. Pip learns about their ancestors and what magic they hold.",
    img: HoneyDreams,
    requirements: {
      fields: {
        energy: "0",
        level: "6",
        focus: "60",
        saltiness: "1",
        sourness: "1",
        sweetness: "4",
        spicy: "3",
      },
    },
    rewards: {
      fields: {
        gold: "150",
        rolls: "1",
        xp: "100",
      },
    },
  },
  {
    name: "Picnic Panic",
    quest_id: "10",
    duration: "28800000",
    quest_type: "timed",
    description:
      "Lola was suppose to meet you for a picnic but she's lost! Find her before the day is up!",
    img: FindLola,
    requirements: {
      fields: {
        energy: "0",
        level: "7",
        focus: "80",
        saltiness: "3",
        sourness: "1",
        sweetness: "4",
        spicy: "1",
      },
    },
    rewards: {
      fields: {
        gold: "200",
        rolls: "1",
        xp: "100",
      },
    },
  },
  {
    name: "Mao Mao's Secret",
    quest_id: "11",
    duration: "0",
    quest_type: "instant",
    description:
      "Fight the cave spiders to gain Mao Mao's Journal. That info might help you on your quest!",
    img: MaoMaosSecret,
    requirements: {
      fields: {
        energy: "60",
        level: "7",
        focus: "0",
        saltiness: "5",
        sourness: "1",
        sweetness: "1",
        spicy: "5",
      },
    },
    rewards: {
      fields: {
        gold: "175",
        rolls: "1",
        xp: "100",
      },
    },
  },
  {
    name: "Guardian of the Bear Clan",
    quest_id: "12",
    duration: "14400000",
    quest_type: "timed",
    description:
      "Send out a message to your fellow bears! All must join together to battle Mao Mao to save Lola!",
    img: GuardianOfBearClan,
    requirements: {
      fields: {
        energy: "0",
        level: "8",
        focus: "80",
        saltiness: "1",
        sourness: "1",
        sweetness: "5",
        spicy: "6",
      },
    },
    rewards: {
      fields: {
        gold: "300",
        rolls: "1",
        xp: "100",
      },
    },
  },
  {
    name: "Bear Necessities",
    quest_id: "13",
    duration: "0",
    quest_type: "instant",
    description: "Chest Found! Break it open and find what's inside",
    img: BearNecessities,
    requirements: {
      fields: {
        energy: "60",
        level: "8",
        focus: "0",
        saltiness: "5",
        sourness: "1",
        sweetness: "1",
        spicy: "1",
      },
    },
    rewards: {
      fields: {
        gold: "250",
        rolls: "1",
        xp: "100",
      },
    },
  },
  {
    name: "Rise of the Alpha",
    quest_id: "14",
    duration: "43200000",
    quest_type: "timed",
    description:
      "Gather your clan together to take on the final battle against Mao Mao",
    img: ClawmarkRiseOfAlpha,
    requirements: {
      fields: {
        energy: "0",
        level: "9",
        focus: "80",
        saltiness: "1",
        sourness: "5",
        sweetness: "1",
        spicy: "6",
      },
    },
    rewards: {
      fields: {
        gold: "800",
        rolls: "1",
        xp: "100",
      },
    },
  },
  {
    name: "Spirit Quest",
    quest_id: "15",
    duration: "86400000",
    quest_type: "timed",
    description:
      "Reach the pinacle of enlightenment! Spend 24hrs meditating to level up for the final battle!",
    img: SpiritQuest,
    requirements: {
      fields: {
        energy: "0",
        level: "9",
        focus: "100",
        saltiness: "6",
        sourness: "1",
        sweetness: "6",
        spicy: "1",
      },
    },
    rewards: {
      fields: {
        gold: "1200",
        rolls: "1",
        xp: "100",
      },
    },
  },
  {
    name: "The Legend of Mao Mao",
    quest_id: "16",
    duration: "86400000",
    quest_type: "timed",
    description:
      "Mao Mao challenges you to a duel. Who will walk away victorious",
    img: LegendOfMaoMao,
    requirements: {
      fields: {
        energy: "0",
        level: "10",
        focus: "100",
        saltiness: "8",
        sourness: "7",
        sweetness: "1",
        spicy: "1",
      },
    },
    rewards: {
      fields: {
        gold: "2000",
        rolls: "1",
        xp: "0",
      },
    },
  },
];

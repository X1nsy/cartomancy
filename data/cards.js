window.CODEX = {
  "meta": {
    "name": "Cartomancy",
    "subtitle": "A Balatro Codex",
    "generated": "2026-12-04",
    "total": 351
  },
  "parts": [
    {
      "id": "jokers",
      "numeral": "II",
      "label": "Jokers",
      "title": "The Jokers",
      "short": "150 jokers, every rarity.",
      "blurb": "The heart of the deck. Passive engines that bend every hand.",
      "intro": "Every Joker in the game, grouped by rarity. Hover a plate for its effect; click to pin it; click again to open the full page.",
      "note": "Jokers are the run. The rest of the book is support.",
      "accent": "#3fae6a",
      "tint": "58,120,92",
      "layout": "wall",
      "legend": [
        [
          "Chips",
          "chips"
        ],
        [
          "Mult",
          "mult"
        ],
        [
          "×Mult",
          "xmult"
        ],
        [
          "Money",
          "money"
        ]
      ],
      "entries": [
        {
          "id": "joker",
          "name": "Joker",
          "kind": "joker",
          "rarity": "common",
          "cost": 2,
          "effect": "+4 Mult",
          "stats": {
            "mult": "+4"
          },
          "tags": [
            "Flat Mult",
            "Baseline"
          ],
          "combos": [
            "abstract-joker",
            "blue-joker"
          ],
          "verdict": "The baseline. Fine early, sold by Ante 3 unless something scales it.",
          "flavor": "The first bad idea. It works.",
          "file": "Joker.png"
        },
        {
          "id": "greedy-joker",
          "name": "Greedy Joker",
          "kind": "joker",
          "rarity": "common",
          "cost": 5,
          "effect": "Played cards with Diamond suit give +4 Mult when scored",
          "stats": {
            "mult": "+4"
          },
          "tags": [
            "+Mult",
            "Deck",
            "On score"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Greedy_Joker.png"
        },
        {
          "id": "lusty-joker",
          "name": "Lusty Joker",
          "kind": "joker",
          "rarity": "common",
          "cost": 5,
          "effect": "Played cards with Heart suit give +4 Mult when scored",
          "stats": {
            "mult": "+4"
          },
          "tags": [
            "+Mult",
            "Deck",
            "On score"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Lusty_Joker.png"
        },
        {
          "id": "wrathful-joker",
          "name": "Wrathful Joker",
          "kind": "joker",
          "rarity": "common",
          "cost": 5,
          "effect": "Played cards with Spade suit give +4 Mult when scored",
          "stats": {
            "mult": "+4"
          },
          "tags": [
            "+Mult",
            "Deck",
            "On score"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Wrathful_Joker.png"
        },
        {
          "id": "gluttonous-joker",
          "name": "Gluttonous Joker",
          "kind": "joker",
          "rarity": "common",
          "cost": 5,
          "effect": "Played cards with Club suit give +4 Mult when scored",
          "stats": {
            "mult": "+4"
          },
          "tags": [
            "+Mult",
            "Deck",
            "On score"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Gluttonous_Joker.png"
        },
        {
          "id": "jolly-joker",
          "name": "Jolly Joker",
          "kind": "joker",
          "rarity": "common",
          "cost": 3,
          "effect": "+8 Mult if played hand contains a Pair",
          "stats": {
            "mult": "+8"
          },
          "tags": [
            "+Mult"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Jolly_Joker.png"
        },
        {
          "id": "zany-joker",
          "name": "Zany Joker",
          "kind": "joker",
          "rarity": "common",
          "cost": 4,
          "effect": "+12 Mult if played hand contains a Three of a Kind",
          "stats": {
            "mult": "+12"
          },
          "tags": [
            "+Mult"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Zany_Joker.png"
        },
        {
          "id": "mad-joker",
          "name": "Mad Joker",
          "kind": "joker",
          "rarity": "common",
          "cost": 4,
          "effect": "+20 Mult if played hand contains a Four of a Kind",
          "stats": {
            "mult": "+20"
          },
          "tags": [
            "+Mult"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Mad_Joker.png"
        },
        {
          "id": "crazy-joker",
          "name": "Crazy Joker",
          "kind": "joker",
          "rarity": "common",
          "cost": 4,
          "effect": "+12 Mult if played hand contains a Straight",
          "stats": {
            "mult": "+12"
          },
          "tags": [
            "+Mult"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Crazy_Joker.png"
        },
        {
          "id": "droll-joker",
          "name": "Droll Joker",
          "kind": "joker",
          "rarity": "common",
          "cost": 4,
          "effect": "+10 Mult if played hand contains a Flush",
          "stats": {
            "mult": "+10"
          },
          "tags": [
            "+Mult"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Droll_Joker.png"
        },
        {
          "id": "sly-joker",
          "name": "Sly Joker",
          "kind": "joker",
          "rarity": "common",
          "cost": 3,
          "effect": "+50 Chips if played hand contains a Pair",
          "stats": {
            "chips": "+50"
          },
          "tags": [
            "Chips",
            "Pair"
          ],
          "combos": [
            "half-joker",
            "jupiter"
          ],
          "verdict": "A cheap Pair payoff. It falls off once hands outgrow +50 Chips.",
          "flavor": "A pair is a promise.",
          "file": "Sly_Joker.png"
        },
        {
          "id": "wily-joker",
          "name": "Wily Joker",
          "kind": "joker",
          "rarity": "common",
          "cost": 4,
          "effect": "+100 Chips if played hand contains a Three of a Kind",
          "stats": {
            "chips": "+100"
          },
          "tags": [
            "Chips"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Wily_Joker.png"
        },
        {
          "id": "clever-joker",
          "name": "Clever Joker",
          "kind": "joker",
          "rarity": "common",
          "cost": 4,
          "effect": "+150 Chips if played hand contains a Four of a Kind",
          "stats": {
            "chips": "+150"
          },
          "tags": [
            "Chips"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Clever_Joker.png"
        },
        {
          "id": "devious-joker",
          "name": "Devious Joker",
          "kind": "joker",
          "rarity": "common",
          "cost": 4,
          "effect": "+100 Chips if played hand contains a Straight",
          "stats": {
            "chips": "+100"
          },
          "tags": [
            "Chips"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Devious_Joker.png"
        },
        {
          "id": "crafty-joker",
          "name": "Crafty Joker",
          "kind": "joker",
          "rarity": "common",
          "cost": 4,
          "effect": "+80 Chips if played hand contains a Flush",
          "stats": {
            "chips": "+80"
          },
          "tags": [
            "Chips"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Crafty_Joker.png"
        },
        {
          "id": "half-joker",
          "name": "Half Joker",
          "kind": "joker",
          "rarity": "common",
          "cost": 5,
          "effect": "+20 Mult if played hand contains 3 or fewer cards",
          "stats": {
            "mult": "+20"
          },
          "tags": [
            "Mult",
            "Thin hand"
          ],
          "combos": [
            "baron",
            "mime"
          ],
          "verdict": "Rewards thin hands: pairs, trips, and high-card builds that play three or fewer.",
          "flavor": "Three cards is a hand. The rest is decoration.",
          "file": "Half_Joker.png"
        },
        {
          "id": "joker-stencil",
          "name": "Joker Stencil",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 8,
          "effect": "×1 Mult for each empty Joker slot",
          "stats": {
            "mult": "×1"
          },
          "tags": [
            "×Mult"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Joker_Stencil.png"
        },
        {
          "id": "four-fingers",
          "name": "Four Fingers",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 7,
          "effect": "All Flushes and Straights can be made with 4 cards",
          "stats": {},
          "tags": [],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Four_Fingers.png"
        },
        {
          "id": "mime",
          "name": "Mime",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 5,
          "effect": "Retrigger all card held in hand abilities",
          "stats": {},
          "tags": [
            "Retrigger",
            "Held in hand"
          ],
          "combos": [
            "baron",
            "blueprint"
          ],
          "verdict": "Doubles held-in-hand value, so it is a Baron and Steel-card engine more than a standalone.",
          "flavor": "Say it again.",
          "file": "Mime.png"
        },
        {
          "id": "credit-card",
          "name": "Credit Card",
          "kind": "joker",
          "rarity": "common",
          "cost": 1,
          "effect": "Go up to -$20 in debt",
          "stats": {},
          "tags": [
            "Economy"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Credit_Card.png"
        },
        {
          "id": "ceremonial-dagger",
          "name": "Ceremonial Dagger",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 6,
          "effect": "When Blind is selected, destroy card to the right and permanently add double its sell value to this Mult",
          "stats": {},
          "tags": [
            "Economy",
            "Destroy",
            "Scaling",
            "Blind"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Ceremonial_Dagger.png"
        },
        {
          "id": "banner",
          "name": "Banner",
          "kind": "joker",
          "rarity": "common",
          "cost": 5,
          "effect": "+40 Chips for each remaining Discard",
          "stats": {
            "chips": "+40"
          },
          "tags": [
            "Chips",
            "Discard"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Banner.png"
        },
        {
          "id": "mystic-summit",
          "name": "Mystic Summit",
          "kind": "joker",
          "rarity": "common",
          "cost": 5,
          "effect": "+15 Mult when 0 Discards remaining",
          "stats": {
            "mult": "+15"
          },
          "tags": [
            "+Mult",
            "Discard"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Mystic_Summit.png"
        },
        {
          "id": "marble-joker",
          "name": "Marble Joker",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 6,
          "effect": "Adds one Stone card to deck at the start of every round",
          "stats": {},
          "tags": [],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Marble_Joker.png"
        },
        {
          "id": "loyalty-card",
          "name": "Loyalty Card",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 5,
          "effect": "×4 Mult every 6 hands played",
          "stats": {
            "mult": "×4"
          },
          "tags": [
            "×Mult"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Loyalty_Card.png"
        },
        {
          "id": "8-ball",
          "name": "8 Ball",
          "kind": "joker",
          "rarity": "common",
          "cost": 5,
          "effect": "Create a Planet card if played hand contains 2 or more 8s",
          "stats": {},
          "tags": [
            "Create"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "8_Ball.png"
        },
        {
          "id": "misprint",
          "name": "Misprint",
          "kind": "joker",
          "rarity": "common",
          "cost": 4,
          "effect": "+[Random] Mult",
          "stats": {},
          "tags": [],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Misprint.png"
        },
        {
          "id": "dusk",
          "name": "Dusk",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 5,
          "effect": "Retrigger all played cards in final hand of round",
          "stats": {},
          "tags": [
            "Retrigger"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Dusk.png"
        },
        {
          "id": "raised-fist",
          "name": "Raised Fist",
          "kind": "joker",
          "rarity": "common",
          "cost": 5,
          "effect": "Adds double the rank of lowest card held in hand to Mult",
          "stats": {},
          "tags": [
            "Held in hand",
            "Deck"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Raised_Fist.png"
        },
        {
          "id": "chaos-the-clown",
          "name": "Chaos the Clown",
          "kind": "joker",
          "rarity": "common",
          "cost": 4,
          "effect": "1 free Reroll per Shop",
          "stats": {},
          "tags": [
            "Scaling",
            "Shop"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Chaos_the_Clown.png"
        },
        {
          "id": "fibonacci",
          "name": "Fibonacci",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 8,
          "effect": "Each played Ace, 2, 3, 5, or 8 gives +8 Mult when scored",
          "stats": {
            "mult": "+8"
          },
          "tags": [
            "+Mult",
            "On score"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Fibonacci.png"
        },
        {
          "id": "steel-joker",
          "name": "Steel Joker",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 7,
          "effect": "This Joker gains ×0.25 Mult for each Steel Card in your full deck",
          "stats": {
            "mult": "×0.25"
          },
          "tags": [
            "×Mult",
            "Scaling"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Steel_Joker.png"
        },
        {
          "id": "scary-face",
          "name": "Scary Face",
          "kind": "joker",
          "rarity": "common",
          "cost": 4,
          "effect": "Played Face cards give +30 Chips when scored",
          "stats": {
            "chips": "+30"
          },
          "tags": [
            "Chips",
            "Face cards",
            "On score"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Scary_Face.png"
        },
        {
          "id": "abstract-joker",
          "name": "Abstract Joker",
          "kind": "joker",
          "rarity": "common",
          "cost": 4,
          "effect": "+3 Mult for each Joker card",
          "stats": {
            "mult": "+3 / Joker"
          },
          "tags": [
            "Mult",
            "Scaling",
            "Board width"
          ],
          "combos": [
            "blueprint",
            "brainstorm"
          ],
          "verdict": "Scales with board width. A natural pickup in any Joker-heavy build.",
          "flavor": "Every Joker is a vote.",
          "file": "Abstract_Joker.png"
        },
        {
          "id": "delayed-gratification",
          "name": "Delayed Gratification",
          "kind": "joker",
          "rarity": "common",
          "cost": 4,
          "effect": "Gain $2 per discard if no discards are used by end of the round",
          "stats": {},
          "tags": [
            "Economy",
            "Discard",
            "Scaling"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Delayed_Gratification.png"
        },
        {
          "id": "hack",
          "name": "Hack",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 6,
          "effect": "Retrigger each played 2, 3, 4, or 5",
          "stats": {},
          "tags": [
            "Retrigger"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Hack.png"
        },
        {
          "id": "pareidolia",
          "name": "Pareidolia",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 5,
          "effect": "All cards are considered Face cards",
          "stats": {},
          "tags": [
            "Face cards"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Pareidolia.png"
        },
        {
          "id": "gros-michel",
          "name": "Gros Michel",
          "kind": "joker",
          "rarity": "common",
          "cost": 5,
          "effect": "+15 Mult 1 in 4 chance this card is destroyed at end of round",
          "stats": {
            "mult": "+15"
          },
          "tags": [
            "+Mult",
            "Destroy"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Gros_Michel.png"
        },
        {
          "id": "even-steven",
          "name": "Even Steven",
          "kind": "joker",
          "rarity": "common",
          "cost": 4,
          "effect": "Played cards with even rank give +4 Mult when scored",
          "stats": {
            "mult": "+4"
          },
          "tags": [
            "+Mult",
            "Deck",
            "On score"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Even_Steven.png"
        },
        {
          "id": "odd-todd",
          "name": "Odd Todd",
          "kind": "joker",
          "rarity": "common",
          "cost": 4,
          "effect": "Played cards with even rank give +30 chips when scored",
          "stats": {
            "chips": "+30"
          },
          "tags": [
            "Chips",
            "Deck",
            "On score"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Odd_Todd.png"
        },
        {
          "id": "scholar",
          "name": "Scholar",
          "kind": "joker",
          "rarity": "common",
          "cost": 4,
          "effect": "Played Aces each give extra +20 Chips and +4 Mult when scored",
          "stats": {
            "chips": "+20",
            "mult": "+4"
          },
          "tags": [
            "+Mult",
            "Chips",
            "On score"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Scholar.png"
        },
        {
          "id": "business-card",
          "name": "Business Card",
          "kind": "joker",
          "rarity": "common",
          "cost": 4,
          "effect": "Played face cards have a 1 in 2 chance to give $2 when scored",
          "stats": {},
          "tags": [
            "Economy",
            "Face cards",
            "On score"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Business_Card.png"
        },
        {
          "id": "supernova",
          "name": "Supernova",
          "kind": "joker",
          "rarity": "common",
          "cost": 5,
          "effect": "Adds the number of times poker hand has been played to Mult",
          "stats": {},
          "tags": [],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Supernova.png"
        },
        {
          "id": "ride-the-bus",
          "name": "Ride the Bus",
          "kind": "joker",
          "rarity": "common",
          "cost": 6,
          "effect": "+1 Mult per consecutive hand played without a scoring face card",
          "stats": {
            "mult": "+1"
          },
          "tags": [
            "+Mult",
            "Scaling",
            "Face cards",
            "On score"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Ride_the_Bus.png"
        },
        {
          "id": "space-joker",
          "name": "Space Joker",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 5,
          "effect": "1 in 4 chance to upgrade level of played poker hand",
          "stats": {},
          "tags": [
            "Level up"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Space_Joker.png"
        },
        {
          "id": "egg",
          "name": "Egg",
          "kind": "joker",
          "rarity": "common",
          "cost": 4,
          "effect": "Gains $3 sell value at end of round",
          "stats": {},
          "tags": [
            "Economy",
            "Scaling"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Egg.png"
        },
        {
          "id": "burglar",
          "name": "Burglar",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 6,
          "effect": "When Blind is chosen, gain +3 Hands and lose all discards",
          "stats": {},
          "tags": [
            "Discard",
            "Scaling",
            "Blind"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Burglar.png"
        },
        {
          "id": "blackboard",
          "name": "Blackboard",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 6,
          "effect": "×3 Mult if all cards held in hand are Spades or Clubs",
          "stats": {
            "mult": "×3"
          },
          "tags": [
            "×Mult",
            "Held in hand"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Blackboard.png"
        },
        {
          "id": "runner",
          "name": "Runner",
          "kind": "joker",
          "rarity": "common",
          "cost": 5,
          "effect": "+20 Chips Gains +10 Chips if played hand contains a Straight",
          "stats": {
            "chips": "+20"
          },
          "tags": [
            "Chips",
            "Scaling"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Runner.png"
        },
        {
          "id": "ice-cream",
          "name": "Ice Cream",
          "kind": "joker",
          "rarity": "common",
          "cost": 5,
          "effect": "+100 Chips -5 Chips for every hand played",
          "stats": {
            "chips": "+100"
          },
          "tags": [
            "Chips"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Ice_Cream.png"
        },
        {
          "id": "dna",
          "name": "DNA",
          "kind": "joker",
          "rarity": "rare",
          "cost": 8,
          "effect": "If first hand of round has only 1 card, add a permanent copy to deck and draw it to hand",
          "stats": {},
          "tags": [
            "Create",
            "Scaling"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "DNA.png"
        },
        {
          "id": "splash",
          "name": "Splash",
          "kind": "joker",
          "rarity": "common",
          "cost": 3,
          "effect": "Every played card counts in scoring",
          "stats": {},
          "tags": [
            "On score"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Splash.png"
        },
        {
          "id": "blue-joker",
          "name": "Blue Joker",
          "kind": "joker",
          "rarity": "common",
          "cost": 5,
          "effect": "+2 Chips for each remaining card in deck",
          "stats": {
            "chips": "+2 / card"
          },
          "tags": [
            "Chips",
            "Deck size"
          ],
          "combos": [
            "bull",
            "blueprint"
          ],
          "verdict": "Pays for not thinning. Strong in decks that keep 40 or more cards.",
          "flavor": "The deck you keep is the deck that pays.",
          "file": "Blue_Joker.png"
        },
        {
          "id": "sixth-sense",
          "name": "Sixth Sense",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 6,
          "effect": "In first hand of round is a single 6, destroy it and create a Spectral card",
          "stats": {},
          "tags": [
            "Destroy",
            "Create"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Sixth_Sense.png"
        },
        {
          "id": "constellation",
          "name": "Constellation",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 6,
          "effect": "Gains ×0.1 Mult per Planet card used",
          "stats": {
            "mult": "×0.1"
          },
          "tags": [
            "×Mult",
            "Scaling"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Constellation.png"
        },
        {
          "id": "hiker",
          "name": "Hiker",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 5,
          "effect": "Every played card permanently gains +4 Chips when scored",
          "stats": {
            "chips": "+4"
          },
          "tags": [
            "Chips",
            "Scaling",
            "On score"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Hiker.png"
        },
        {
          "id": "faceless-joker",
          "name": "Faceless Joker",
          "kind": "joker",
          "rarity": "common",
          "cost": 4,
          "effect": "Earn 5$ if 3 or more face cards are discarded at the same time",
          "stats": {},
          "tags": [
            "Discard",
            "Face cards"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Faceless_Joker.png"
        },
        {
          "id": "green-joker",
          "name": "Green Joker",
          "kind": "joker",
          "rarity": "common",
          "cost": 4,
          "effect": "+1 Mult per hand played -1 Mult per discard",
          "stats": {
            "mult": "+1"
          },
          "tags": [
            "+Mult",
            "Discard",
            "Scaling"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Green_Joker.png"
        },
        {
          "id": "superposition",
          "name": "Superposition",
          "kind": "joker",
          "rarity": "common",
          "cost": 4,
          "effect": "Create a Tarot card if poker hand contains an Ace and a Straight",
          "stats": {},
          "tags": [
            "Create"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Superposition.png"
        },
        {
          "id": "to-do-list",
          "name": "To Do List",
          "kind": "joker",
          "rarity": "common",
          "cost": 4,
          "effect": "Gain $4 if poker hand is a [Hand Type], poker hand changes every payout",
          "stats": {},
          "tags": [
            "Economy",
            "Scaling"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "To_Do_List.png"
        },
        {
          "id": "cavendish",
          "name": "Cavendish",
          "kind": "joker",
          "rarity": "common",
          "cost": 4,
          "effect": "×3 Mult 1 in 1000 chance this card is destroyed at end of round",
          "stats": {
            "mult": "×3"
          },
          "tags": [
            "×Mult",
            "Destroy"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Cavendish.png"
        },
        {
          "id": "card-sharp",
          "name": "Card Sharp",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 6,
          "effect": "×3 Mult if played in poker hand has already been played this round",
          "stats": {
            "mult": "×3"
          },
          "tags": [
            "×Mult"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Card_Sharp.png"
        },
        {
          "id": "red-card",
          "name": "Red Card",
          "kind": "joker",
          "rarity": "common",
          "cost": 5,
          "effect": "Gains +3 Mult when any Booster Pack is skipped",
          "stats": {
            "mult": "+3"
          },
          "tags": [
            "+Mult",
            "Scaling",
            "Shop"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Red_Card.png"
        },
        {
          "id": "madness",
          "name": "Madness",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 7,
          "effect": "When Blind is selected, gain ×0.5 Mult and destroy a random Joker",
          "stats": {
            "mult": "×0.5"
          },
          "tags": [
            "×Mult",
            "Destroy",
            "Scaling",
            "Blind"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Madness.png"
        },
        {
          "id": "square-joker",
          "name": "Square Joker",
          "kind": "joker",
          "rarity": "common",
          "cost": 4,
          "effect": "Gains +4 Chips if played hand has exactly 4 cards",
          "stats": {
            "chips": "+4"
          },
          "tags": [
            "Chips",
            "Scaling"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Square_Joker.png"
        },
        {
          "id": "seance",
          "name": "Séance",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 6,
          "effect": "If poker hand is a Straight Flush, create a random Spectral card",
          "stats": {},
          "tags": [
            "Create"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Séance.png"
        },
        {
          "id": "riff-raff",
          "name": "Riff-raff",
          "kind": "joker",
          "rarity": "common",
          "cost": 6,
          "effect": "When Blind is selected, create 2 Common Jokers",
          "stats": {},
          "tags": [
            "Create",
            "Blind"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Riff-Raff.png"
        },
        {
          "id": "vampire",
          "name": "Vampire",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 7,
          "effect": "Gains ×0.2 Mult per Enhanced card played, removed card Enhancement",
          "stats": {
            "mult": "×0.2"
          },
          "tags": [
            "×Mult",
            "Scaling",
            "Enhancement"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Vampire.png"
        },
        {
          "id": "shortcut",
          "name": "Shortcut",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 7,
          "effect": "Allows Straights to be made with gaps of 1 rank",
          "stats": {},
          "tags": [
            "Deck"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Shortcut.png"
        },
        {
          "id": "hologram",
          "name": "Hologram",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 7,
          "effect": "Gains 0.25X Mult per playing card added to your deck",
          "stats": {},
          "tags": [
            "Scaling"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Hologram.png"
        },
        {
          "id": "vagabond",
          "name": "Vagabond",
          "kind": "joker",
          "rarity": "rare",
          "cost": 8,
          "effect": "Create a Tarot card if hand is played with $3 or less",
          "stats": {},
          "tags": [
            "Economy",
            "Create"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Vagabond.png"
        },
        {
          "id": "baron",
          "name": "Baron",
          "kind": "joker",
          "rarity": "rare",
          "cost": 8,
          "effect": "Each King held in hand gives ×1.5 Mult",
          "stats": {
            "mult": "×1.5 / King"
          },
          "tags": [
            "×Mult",
            "Held in hand",
            "Kings"
          ],
          "combos": [
            "mime",
            "blueprint",
            "brainstorm"
          ],
          "verdict": "Wants Kings held, not played. Pair with Mime or a copy effect and a deck stacked with Kings.",
          "flavor": "He plays the long game.",
          "edition": "polychrome",
          "file": "Baron.png"
        },
        {
          "id": "cloud-9",
          "name": "Cloud 9",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 7,
          "effect": "Earn $1 for each 9 in your full deck at end of round",
          "stats": {},
          "tags": [
            "Economy"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Cloud_9.png"
        },
        {
          "id": "rocket",
          "name": "Rocket",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 6,
          "effect": "Earn $1 at end of round. Gains $2 when Boss Blind is defeated",
          "stats": {},
          "tags": [
            "Economy",
            "Scaling",
            "Blind"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Rocket.png"
        },
        {
          "id": "obelisk",
          "name": "Obelisk",
          "kind": "joker",
          "rarity": "rare",
          "cost": 8,
          "effect": "0.2X Mult per consecutive hand played without playing your most played Poker Hand",
          "stats": {},
          "tags": [
            "Scaling"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Obelisk.png"
        },
        {
          "id": "midas-mask",
          "name": "Midas Mask",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 7,
          "effect": "All Face cards become Gold cards when played",
          "stats": {},
          "tags": [
            "Face cards"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Midas_Mask.png"
        },
        {
          "id": "luchador",
          "name": "Luchador",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 5,
          "effect": "Sell this card to disable the current Boss Blind",
          "stats": {},
          "tags": [
            "Economy",
            "Blind"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Luchador.png"
        },
        {
          "id": "photograph",
          "name": "Photograph",
          "kind": "joker",
          "rarity": "common",
          "cost": 5,
          "effect": "First played face card gives ×2 Mult when scored",
          "stats": {
            "mult": "×2"
          },
          "tags": [
            "×Mult",
            "Face cards",
            "On score"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Photograph.png"
        },
        {
          "id": "gift-card",
          "name": "Gift Card",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 6,
          "effect": "Add $1 of sell value to every Joker and Consumable card at end of round",
          "stats": {},
          "tags": [
            "Economy"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Gift_Card.png"
        },
        {
          "id": "turtle-bean",
          "name": "Turtle Bean",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 6,
          "effect": "+5 hand size, reduces by 1 every round",
          "stats": {},
          "tags": [
            "Hand size"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Turtle_Bean.png"
        },
        {
          "id": "erosion",
          "name": "Erosion",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 6,
          "effect": "+4 Mult for each card below 52 in your full deck",
          "stats": {
            "mult": "+4"
          },
          "tags": [
            "+Mult"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Erosion.png"
        },
        {
          "id": "reserved-parking",
          "name": "Reserved Parking",
          "kind": "joker",
          "rarity": "common",
          "cost": 6,
          "effect": "Each face card held in hand has a 1 in 2 chance to give $1",
          "stats": {},
          "tags": [
            "Economy",
            "Held in hand",
            "Face cards"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Reserved_Parking.png"
        },
        {
          "id": "mail-in-rebate",
          "name": "Mail-In Rebate",
          "kind": "joker",
          "rarity": "common",
          "cost": 4,
          "effect": "Earn $3 for each discarded Ace, rank changes every round",
          "stats": {},
          "tags": [
            "Economy",
            "Discard",
            "Deck"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Mail-In_Rebate.png"
        },
        {
          "id": "to-the-moon",
          "name": "To the Moon",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 5,
          "effect": "Each an extra $1 of interest for every $5 you have at end of round",
          "stats": {},
          "tags": [
            "Economy"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "To_the_Moon.png"
        },
        {
          "id": "hallucination",
          "name": "Hallucination",
          "kind": "joker",
          "rarity": "common",
          "cost": 4,
          "effect": "1 in 2 chance to create a Tarot card when any Booster Pack is opened",
          "stats": {},
          "tags": [
            "Create",
            "Shop"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Hallucination.png"
        },
        {
          "id": "fortune-teller",
          "name": "Fortune Teller",
          "kind": "joker",
          "rarity": "common",
          "cost": 6,
          "effect": "+1 Mult per Tarot card used this run",
          "stats": {
            "mult": "+1"
          },
          "tags": [
            "+Mult",
            "Scaling"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Fortune_Teller.png"
        },
        {
          "id": "juggler",
          "name": "Juggler",
          "kind": "joker",
          "rarity": "common",
          "cost": 4,
          "effect": "+1 hand size",
          "stats": {},
          "tags": [
            "Hand size"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Juggler.png"
        },
        {
          "id": "drunkard",
          "name": "Drunkard",
          "kind": "joker",
          "rarity": "common",
          "cost": 4,
          "effect": "+1 discard",
          "stats": {},
          "tags": [
            "Discard"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Drunkard.png"
        },
        {
          "id": "stone-joker",
          "name": "Stone Joker",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 6,
          "effect": "This Joker gains +25 Chips for each Stone Card in your full deck",
          "stats": {
            "chips": "+25"
          },
          "tags": [
            "Chips",
            "Scaling"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Stone_Joker.png"
        },
        {
          "id": "golden-joker",
          "name": "Golden Joker",
          "kind": "joker",
          "rarity": "common",
          "cost": 6,
          "effect": "Earn $4 at the end of round",
          "stats": {},
          "tags": [
            "Economy"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Golden_Joker.png"
        },
        {
          "id": "lucky-cat",
          "name": "Lucky Cat",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 6,
          "effect": "Gains ×0.2 Mult each time a Lucky card successfully triggers",
          "stats": {
            "mult": "×0.2"
          },
          "tags": [
            "×Mult",
            "Scaling"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Lucky_Cat.png"
        },
        {
          "id": "baseball-card",
          "name": "Baseball Card",
          "kind": "joker",
          "rarity": "rare",
          "cost": 8,
          "effect": "Uncommon Jokers each give ×1.5 Mult",
          "stats": {
            "mult": "×1.5 / Uncommon"
          },
          "tags": [
            "×Mult",
            "Uncommon"
          ],
          "combos": [
            "mime",
            "bull"
          ],
          "verdict": "A ×1.5 per Uncommon. Build a board of Uncommons and let it multiply.",
          "flavor": "A team of second strings.",
          "file": "Baseball_Card.png"
        },
        {
          "id": "bull",
          "name": "Bull",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 6,
          "effect": "+2 Chips for each dollar you have",
          "stats": {
            "chips": "+2 / $"
          },
          "tags": [
            "Chips",
            "Economy"
          ],
          "combos": [
            "blue-joker",
            "campfire"
          ],
          "verdict": "Turns a fat wallet into Chips. Pairs with economy builds and Gold cards.",
          "flavor": "Money is just chips you have not spent.",
          "file": "Bull.png"
        },
        {
          "id": "diet-cola",
          "name": "Diet Cola",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 6,
          "effect": "Sell this card to create a free Double Tag",
          "stats": {},
          "tags": [
            "Economy",
            "Create"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Diet_Cola.png"
        },
        {
          "id": "trading-card",
          "name": "Trading Card",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 6,
          "effect": "If first discard of round has only 1 card, destroy it and earn $3",
          "stats": {},
          "tags": [
            "Economy",
            "Discard",
            "Destroy"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Trading_Card.png"
        },
        {
          "id": "flash-card",
          "name": "Flash Card",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 5,
          "effect": "+2 Mult per reroll in the shop",
          "stats": {
            "mult": "+2"
          },
          "tags": [
            "+Mult",
            "Scaling",
            "Shop"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Flash_Card.png"
        },
        {
          "id": "popcorn",
          "name": "Popcorn",
          "kind": "joker",
          "rarity": "common",
          "cost": 5,
          "effect": "+20 Mult -4 Mult per round played",
          "stats": {
            "mult": "+20"
          },
          "tags": [
            "+Mult",
            "Scaling"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Popcorn.png"
        },
        {
          "id": "spare-trousers",
          "name": "Spare Trousers",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 6,
          "effect": "Gains +2 Mult if played hand contains a Two Pair",
          "stats": {
            "mult": "+2"
          },
          "tags": [
            "+Mult",
            "Scaling"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Spare_Trousers.png"
        },
        {
          "id": "ancient-joker",
          "name": "Ancient Joker",
          "kind": "joker",
          "rarity": "rare",
          "cost": 8,
          "effect": "Each played card with suit Suit gives ×1.5 Mult when scored",
          "stats": {
            "mult": "×1.5"
          },
          "tags": [
            "×Mult",
            "Deck",
            "On score"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Ancient_Joker.png"
        },
        {
          "id": "ramen",
          "name": "Ramen",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 6,
          "effect": "×2 Mult, loses ×0.01 Mult per card discarded",
          "stats": {
            "mult": "×2"
          },
          "tags": [
            "×Mult",
            "Discard",
            "Scaling"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Ramen.png"
        },
        {
          "id": "walkie-talkie",
          "name": "Walkie Talkie",
          "kind": "joker",
          "rarity": "common",
          "cost": 4,
          "effect": "Each played 10 or 4 gives +10 Chips and +4 Mult",
          "stats": {
            "chips": "+10",
            "mult": "+4"
          },
          "tags": [
            "+Mult",
            "Chips"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Walkie_Talkie.png"
        },
        {
          "id": "seltzer",
          "name": "Seltzer",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 6,
          "effect": "Retrigger all cards played for the next 10 hands",
          "stats": {},
          "tags": [
            "Retrigger"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Seltzer.png"
        },
        {
          "id": "castle",
          "name": "Castle",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 6,
          "effect": "This Joker gains +3 Chips per discarded (suit)Spade card, suit changes every round",
          "stats": {
            "chips": "+3"
          },
          "tags": [
            "Chips",
            "Discard",
            "Scaling",
            "Deck"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Castle.png"
        },
        {
          "id": "smiley-face",
          "name": "Smiley Face",
          "kind": "joker",
          "rarity": "common",
          "cost": 4,
          "effect": "Played face cards give +4 Mult when scored",
          "stats": {
            "mult": "+4"
          },
          "tags": [
            "+Mult",
            "Face cards",
            "On score"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Smiley_Face.png"
        },
        {
          "id": "campfire",
          "name": "Campfire",
          "kind": "joker",
          "rarity": "rare",
          "cost": 9,
          "effect": "This Joker gains ×0.5 Mult for each card sold, resets when Boss Blind is defeated",
          "stats": {
            "mult": "×1 + .25 / sold"
          },
          "tags": [
            "×Mult",
            "Scaling",
            "Sell"
          ],
          "combos": [
            "bull",
            "blueprint"
          ],
          "verdict": "A sell-engine that snowballs, then resets at the Boss. Needs a steady supply of junk.",
          "flavor": "Sell the junk. Feed the fire.",
          "file": "Campfire.png"
        },
        {
          "id": "golden-ticket",
          "name": "Golden Ticket",
          "kind": "joker",
          "rarity": "common",
          "cost": 5,
          "effect": "Played Gold cards earn $3 when scored",
          "stats": {},
          "tags": [
            "Economy",
            "On score"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Golden_Ticket.png"
        },
        {
          "id": "mr-bones",
          "name": "Mr. Bones",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 5,
          "effect": "Prevents Death if chips scored are at least 25% of required chips",
          "stats": {},
          "tags": [
            "Chips",
            "On score"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Mr._Bones.png"
        },
        {
          "id": "acrobat",
          "name": "Acrobat",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 6,
          "effect": "×3 Mult on final hand of round",
          "stats": {
            "mult": "×3"
          },
          "tags": [
            "×Mult"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Acrobat.png"
        },
        {
          "id": "sock-and-buskin",
          "name": "Sock and Buskin",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 6,
          "effect": "Retrigger all played face cards",
          "stats": {},
          "tags": [
            "Retrigger",
            "Face cards"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Sock_and_Buskin.png"
        },
        {
          "id": "swashbuckler",
          "name": "Swashbuckler",
          "kind": "joker",
          "rarity": "common",
          "cost": 4,
          "effect": "Adds the sell value of all owned Jokers left of this card to Mult",
          "stats": {},
          "tags": [
            "Economy"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Swashbuckler.png"
        },
        {
          "id": "troubadour",
          "name": "Troubadour",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 6,
          "effect": "+2 hand size, -1 hands per round",
          "stats": {},
          "tags": [
            "Hand size",
            "Scaling"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Troubadour.png"
        },
        {
          "id": "certificate",
          "name": "Certificate",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 6,
          "effect": "When round begins, add a random playing card with a random seal to your hand",
          "stats": {},
          "tags": [
            "Enhancement"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Certificate.png"
        },
        {
          "id": "smeared-joker",
          "name": "Smeared Joker",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 7,
          "effect": "Hearts and Diamonds count as the same suit, Spades and Clubs count as the same suit.",
          "stats": {},
          "tags": [
            "Deck"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Smeared_Joker.png"
        },
        {
          "id": "throwback",
          "name": "Throwback",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 6,
          "effect": "×0.25 Mult for each Blind skipped this run",
          "stats": {
            "mult": "×0.25"
          },
          "tags": [
            "×Mult",
            "Blind"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Throwback.png"
        },
        {
          "id": "hanging-chad",
          "name": "Hanging Chad",
          "kind": "joker",
          "rarity": "common",
          "cost": 4,
          "effect": "Retrigger first card used in scoring",
          "stats": {},
          "tags": [
            "Retrigger",
            "On score"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Hanging_Chad.png"
        },
        {
          "id": "rough-gem",
          "name": "Rough Gem",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 7,
          "effect": "Played cards with Diamond suit earn $1 when scored",
          "stats": {},
          "tags": [
            "Economy",
            "Deck",
            "On score"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Rough_Gem.png"
        },
        {
          "id": "bloodstone",
          "name": "Bloodstone",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 7,
          "effect": "1 in 3 chance for played cards with Heart suit to give ×2 Mult when scored",
          "stats": {
            "mult": "×2"
          },
          "tags": [
            "×Mult",
            "Deck",
            "On score"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Bloodstone.png"
        },
        {
          "id": "arrowhead",
          "name": "Arrowhead",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 7,
          "effect": "Played cards with Spade suit give +50 Chips when scored",
          "stats": {
            "chips": "+50"
          },
          "tags": [
            "Chips",
            "Deck",
            "On score"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Arrowhead.png"
        },
        {
          "id": "onyx-agate",
          "name": "Onyx Agate",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 7,
          "effect": "Played cards with Club suit give +8 Mult when scored",
          "stats": {
            "mult": "+8"
          },
          "tags": [
            "+Mult",
            "Deck",
            "On score"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Onyx_Agate.png"
        },
        {
          "id": "glass-joker",
          "name": "Glass Joker",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 6,
          "effect": "Gains ×0.5 Mult for every Glass Card that is destroyed",
          "stats": {
            "mult": "×0.5"
          },
          "tags": [
            "×Mult",
            "Destroy",
            "Scaling"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Glass_Joker.png"
        },
        {
          "id": "showman",
          "name": "Showman",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 5,
          "effect": "Joker, Tarot, Planet, and Spectral cards may appear multiple times",
          "stats": {},
          "tags": [],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Showman.png"
        },
        {
          "id": "flower-pot",
          "name": "Flower Pot",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 6,
          "effect": "×3 Mult if played hand has a scoring Diamond card, Club card, Heart card, and Spade card",
          "stats": {
            "mult": "×3"
          },
          "tags": [
            "×Mult",
            "On score"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Flower_Pot.png"
        },
        {
          "id": "blueprint",
          "name": "Blueprint",
          "kind": "joker",
          "rarity": "rare",
          "cost": 10,
          "effect": "Copies ability of Joker to the right",
          "stats": {},
          "tags": [
            "Copy",
            "Position"
          ],
          "combos": [
            "baron",
            "brainstorm"
          ],
          "verdict": "The best card in the game when it copies the right neighbour. Order matters.",
          "flavor": "Stand to the left. Do what he does.",
          "file": "Blueprint.png"
        },
        {
          "id": "wee-joker",
          "name": "Wee Joker",
          "kind": "joker",
          "rarity": "rare",
          "cost": 8,
          "effect": "This Joker gains +8 Chips when each played 2 is scored",
          "stats": {
            "chips": "+8"
          },
          "tags": [
            "Chips",
            "Scaling",
            "On score"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Wee_Joker.png"
        },
        {
          "id": "merry-andy",
          "name": "Merry Andy",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 7,
          "effect": "+3 discards, -1 hand size",
          "stats": {},
          "tags": [
            "Discard",
            "Hand size"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Merry_Andy.png"
        },
        {
          "id": "oops-all-6s",
          "name": "Oops! All 6s",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 4,
          "effect": "Doubles all probabilities",
          "stats": {},
          "tags": [],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Oops!_All_6s.png"
        },
        {
          "id": "the-idol",
          "name": "The Idol",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 6,
          "effect": "×2 Mult for each [Card] when scored, Card changes every round",
          "stats": {
            "mult": "×2"
          },
          "tags": [
            "×Mult",
            "On score"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Idol.png"
        },
        {
          "id": "seeing-double",
          "name": "Seeing Double",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 6,
          "effect": "×2 Mult if played hand has a scoring Club card and a scoring card of any other suit",
          "stats": {
            "mult": "×2"
          },
          "tags": [
            "×Mult",
            "Deck",
            "On score"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Seeing_Double.png"
        },
        {
          "id": "matador",
          "name": "Matador",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 7,
          "effect": "Earn $8 if played hand triggers the Boss Blind ability",
          "stats": {},
          "tags": [
            "Economy",
            "Blind"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Matador.png"
        },
        {
          "id": "hit-the-road",
          "name": "Hit the Road",
          "kind": "joker",
          "rarity": "rare",
          "cost": 8,
          "effect": "Gains ×0.5 Mult per discarded Jack this round",
          "stats": {
            "mult": "×0.5"
          },
          "tags": [
            "×Mult",
            "Discard",
            "Scaling"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Hit_the_Road.png"
        },
        {
          "id": "the-duo",
          "name": "The Duo",
          "kind": "joker",
          "rarity": "rare",
          "cost": 8,
          "effect": "×2 Mult if the played hand contains a Pair",
          "stats": {
            "mult": "×2"
          },
          "tags": [
            "×Mult"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Duo.png"
        },
        {
          "id": "the-trio",
          "name": "The Trio",
          "kind": "joker",
          "rarity": "rare",
          "cost": 8,
          "effect": "×3 Mult if played hand contains a Three of a Kind",
          "stats": {
            "mult": "×3"
          },
          "tags": [
            "×Mult"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Trio.png"
        },
        {
          "id": "the-family",
          "name": "The Family",
          "kind": "joker",
          "rarity": "rare",
          "cost": 8,
          "effect": "×4 Mult if played hand contains a Four of a Kind",
          "stats": {
            "mult": "×4"
          },
          "tags": [
            "×Mult"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Family.png"
        },
        {
          "id": "the-order",
          "name": "The Order",
          "kind": "joker",
          "rarity": "rare",
          "cost": 8,
          "effect": "×3 Mult if played hand contains a Straight",
          "stats": {
            "mult": "×3"
          },
          "tags": [
            "×Mult"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Order.png"
        },
        {
          "id": "the-tribe",
          "name": "The Tribe",
          "kind": "joker",
          "rarity": "rare",
          "cost": 8,
          "effect": "×2 Mult if played hand contains a Flush",
          "stats": {
            "mult": "×2"
          },
          "tags": [
            "×Mult"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Tribe.png"
        },
        {
          "id": "stuntman",
          "name": "Stuntman",
          "kind": "joker",
          "rarity": "rare",
          "cost": 7,
          "effect": "+300 Chips, -2 hand size",
          "stats": {
            "chips": "+300"
          },
          "tags": [
            "Chips",
            "Hand size"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Stuntman.png"
        },
        {
          "id": "invisible-joker",
          "name": "Invisible Joker",
          "kind": "joker",
          "rarity": "rare",
          "cost": 8,
          "effect": "After 3 rounds, sell this card to Duplicate a random Joker",
          "stats": {},
          "tags": [
            "Economy",
            "Create"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Invisible_Joker.png"
        },
        {
          "id": "brainstorm",
          "name": "Brainstorm",
          "kind": "joker",
          "rarity": "rare",
          "cost": 10,
          "effect": "Copies ability of leftmost Joker",
          "stats": {},
          "tags": [
            "Copy",
            "Position"
          ],
          "combos": [
            "blueprint",
            "baron"
          ],
          "verdict": "Copies the leftmost Joker, so build the line around what sits first.",
          "flavor": "The first card sets the tone.",
          "file": "Brainstorm.png"
        },
        {
          "id": "satellite",
          "name": "Satellite",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 6,
          "effect": "Earn $1 at the end of round per unique Planet card used this run",
          "stats": {},
          "tags": [
            "Economy",
            "Scaling"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Satellite.png"
        },
        {
          "id": "shoot-the-moon",
          "name": "Shoot the Moon",
          "kind": "joker",
          "rarity": "common",
          "cost": 5,
          "effect": "+13 Mult for each Queen held in hand",
          "stats": {
            "mult": "+13"
          },
          "tags": [
            "+Mult",
            "Held in hand"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Shoot_the_Moon.png"
        },
        {
          "id": "drivers-license",
          "name": "Driver's License",
          "kind": "joker",
          "rarity": "rare",
          "cost": 7,
          "effect": "×3 Mult if deck has at least 16 Enhanced cards",
          "stats": {
            "mult": "×3"
          },
          "tags": [
            "×Mult",
            "Enhancement"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Driver's_License.png"
        },
        {
          "id": "cartomancer",
          "name": "Cartomancer",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 6,
          "effect": "Create a Tarot card when Blind is selected",
          "stats": {},
          "tags": [
            "Create",
            "Blind"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Cartomancer.png"
        },
        {
          "id": "astronomer",
          "name": "Astronomer",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 8,
          "effect": "All Planet cards and Celstial Packs in the shop are free",
          "stats": {},
          "tags": [
            "Shop"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Astronomer.png"
        },
        {
          "id": "burnt-joker",
          "name": "Burnt Joker",
          "kind": "joker",
          "rarity": "rare",
          "cost": 8,
          "effect": "Upgrade the level of the first Discarded poker hand each round",
          "stats": {},
          "tags": [
            "Discard",
            "Level up"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Burnt_Joker.png"
        },
        {
          "id": "bootstraps",
          "name": "Bootstraps",
          "kind": "joker",
          "rarity": "uncommon",
          "cost": 7,
          "effect": "+2 Mult for every $5 you have",
          "stats": {
            "mult": "+2"
          },
          "tags": [
            "+Mult",
            "Economy"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Bootstraps.png"
        },
        {
          "id": "canio",
          "name": "Canio",
          "kind": "joker",
          "rarity": "legendary",
          "cost": 20,
          "effect": "Gain ×1 Mult when a face card is destroyed",
          "stats": {},
          "tags": [],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Canio.png"
        },
        {
          "id": "triboulet",
          "name": "Triboulet",
          "kind": "joker",
          "rarity": "legendary",
          "cost": 20,
          "effect": "Played Kings and Queens each give ×2 Mult when scored",
          "stats": {
            "mult": "×2"
          },
          "tags": [
            "×Mult",
            "On score"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Triboulet.png"
        },
        {
          "id": "yorick",
          "name": "Yorick",
          "kind": "joker",
          "rarity": "legendary",
          "cost": 20,
          "effect": "×5 Mult only after using 23 Discards",
          "stats": {
            "mult": "×5"
          },
          "tags": [
            "×Mult",
            "Discard"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Yorick.png"
        },
        {
          "id": "chicot",
          "name": "Chicot",
          "kind": "joker",
          "rarity": "legendary",
          "cost": 20,
          "effect": "Disables effect of every Boss Blind",
          "stats": {},
          "tags": [
            "Blind"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Chicot.png"
        },
        {
          "id": "perkeo",
          "name": "Perkeo",
          "kind": "joker",
          "rarity": "legendary",
          "cost": 20,
          "effect": "Creates a Negative copy of 1 random consumable card in your posession at the end of the shop",
          "stats": {},
          "tags": [
            "Create",
            "Shop",
            "Edition"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Perkeo.png"
        }
      ]
    },
    {
      "id": "tarots",
      "numeral": "III",
      "label": "Tarots",
      "title": "The Tarots",
      "short": "22 one-shot rituals.",
      "blurb": "Twenty-two ways to change a card, a suit, or the shape of the run.",
      "intro": "The full major arcana. Each Tarot is a single-use ritual; hover for the exact effect.",
      "note": "Tarots are tempo. Spend them on the hand you are about to play.",
      "accent": "#8e6bd6",
      "tint": "86,64,128",
      "layout": "wall",
      "legend": [
        [
          "Chips",
          "chips"
        ],
        [
          "Mult",
          "mult"
        ],
        [
          "×Mult",
          "xmult"
        ],
        [
          "Money",
          "money"
        ]
      ],
      "entries": [
        {
          "id": "the-fool",
          "name": "The Fool",
          "kind": "tarot",
          "rarity": "tarot",
          "cost": 3,
          "effect": "Spawns the last Tarot or Planet card used during this run, Excludes The Fool",
          "stats": {},
          "tags": [
            "Create"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Fool.png"
        },
        {
          "id": "the-magician",
          "name": "The Magician",
          "kind": "tarot",
          "rarity": "tarot",
          "cost": 3,
          "effect": "Enhances 1 selected card into a Lucky Card",
          "stats": {},
          "tags": [
            "Enhancement"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Magician.png"
        },
        {
          "id": "the-high-priestess",
          "name": "The High Priestess",
          "kind": "tarot",
          "rarity": "tarot",
          "cost": 3,
          "effect": "Spawns up to 2 random Planet cards, Must have room",
          "stats": {},
          "tags": [
            "Create"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_High_Priestess.png"
        },
        {
          "id": "the-empress",
          "name": "The Empress",
          "kind": "tarot",
          "rarity": "tarot",
          "cost": 3,
          "effect": "Enhances up to 2 selected cards to Mult Cards",
          "stats": {},
          "tags": [
            "Enhancement"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Empress.png"
        },
        {
          "id": "the-emperor",
          "name": "The Emperor",
          "kind": "tarot",
          "rarity": "tarot",
          "cost": 3,
          "effect": "Creates up to 2 random Tarot cards, Must have room",
          "stats": {},
          "tags": [
            "Create"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Emperor.png"
        },
        {
          "id": "the-hierophant",
          "name": "The Hierophant",
          "kind": "tarot",
          "rarity": "tarot",
          "cost": 3,
          "effect": "Enhances up to 2 selected cards to Bonus Cards",
          "stats": {},
          "tags": [
            "Enhancement"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Hierophant.png"
        },
        {
          "id": "the-lovers",
          "name": "The Lovers",
          "kind": "tarot",
          "rarity": "tarot",
          "cost": 3,
          "effect": "Enhances 1 selected card into a Wild Card",
          "stats": {},
          "tags": [
            "Enhancement"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Lovers.png"
        },
        {
          "id": "the-chariot",
          "name": "The Chariot",
          "kind": "tarot",
          "rarity": "tarot",
          "cost": 3,
          "effect": "Enhances 1 selected card into a Steel Card",
          "stats": {},
          "tags": [
            "Enhancement"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Chariot.png"
        },
        {
          "id": "justice",
          "name": "Justice",
          "kind": "tarot",
          "rarity": "tarot",
          "cost": 3,
          "effect": "Enhances 1 selected card into a Glass Card",
          "stats": {},
          "tags": [
            "Enhancement"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Justice.png"
        },
        {
          "id": "the-hermit",
          "name": "The Hermit",
          "kind": "tarot",
          "rarity": "tarot",
          "cost": 3,
          "effect": "Doubles money, Max of $20",
          "stats": {},
          "tags": [
            "Economy"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Hermit.png"
        },
        {
          "id": "the-wheel-of-fortune",
          "name": "The Wheel of Fortune",
          "kind": "tarot",
          "rarity": "tarot",
          "cost": 3,
          "effect": "1 in 4 chance to add Foil, Holographic, or Polychrome edition to a random Joker",
          "stats": {},
          "tags": [
            "Edition"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Wheel_of_Fortune.png"
        },
        {
          "id": "strength",
          "name": "Strength",
          "kind": "tarot",
          "rarity": "tarot",
          "cost": 3,
          "effect": "Increases rank of up to 2 selected cards by 1",
          "stats": {},
          "tags": [
            "Scaling",
            "Deck"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Strength.png"
        },
        {
          "id": "the-hanged-man",
          "name": "The Hanged Man",
          "kind": "tarot",
          "rarity": "tarot",
          "cost": 3,
          "effect": "Destroys up to 2 selected cards",
          "stats": {},
          "tags": [
            "Destroy"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Hanged_Man.png"
        },
        {
          "id": "death",
          "name": "Death",
          "kind": "tarot",
          "rarity": "tarot",
          "cost": 3,
          "effect": "Select 2 cards, convert the left card into the right card",
          "stats": {},
          "tags": [],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Death.png"
        },
        {
          "id": "temperance",
          "name": "Temperance",
          "kind": "tarot",
          "rarity": "tarot",
          "cost": 3,
          "effect": "Gives the total sell value of all current Jokers, Max of $50",
          "stats": {},
          "tags": [
            "Economy"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Temperance.png"
        },
        {
          "id": "the-devil",
          "name": "The Devil",
          "kind": "tarot",
          "rarity": "tarot",
          "cost": 3,
          "effect": "Enhances 1 selected card into a Gold Card",
          "stats": {},
          "tags": [
            "Enhancement"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Devil.png"
        },
        {
          "id": "the-tower",
          "name": "The Tower",
          "kind": "tarot",
          "rarity": "tarot",
          "cost": 3,
          "effect": "Enhances 1 selected card into a Stone Card",
          "stats": {},
          "tags": [
            "Enhancement"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Tower.png"
        },
        {
          "id": "the-star",
          "name": "The Star",
          "kind": "tarot",
          "rarity": "tarot",
          "cost": 3,
          "effect": "Converts up to 3 selected cards to Diamonds",
          "stats": {},
          "tags": [],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Star.png"
        },
        {
          "id": "the-moon",
          "name": "The Moon",
          "kind": "tarot",
          "rarity": "tarot",
          "cost": 3,
          "effect": "Converts up to 3 selected cards to Clubs",
          "stats": {},
          "tags": [],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Moon.png"
        },
        {
          "id": "the-sun",
          "name": "The Sun",
          "kind": "tarot",
          "rarity": "tarot",
          "cost": 3,
          "effect": "Converts up to 3 selected cards to Hearts",
          "stats": {},
          "tags": [],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Sun.png"
        },
        {
          "id": "judgement",
          "name": "Judgement",
          "kind": "tarot",
          "rarity": "tarot",
          "cost": 3,
          "effect": "Spawns a random Joker card, Must have room",
          "stats": {},
          "tags": [
            "Create"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Judgement.png"
        },
        {
          "id": "the-world",
          "name": "The World",
          "kind": "tarot",
          "rarity": "tarot",
          "cost": 3,
          "effect": "Converts up to 3 selected cards to Spades",
          "stats": {},
          "tags": [],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_World.png"
        }
      ]
    },
    {
      "id": "planets",
      "numeral": "IV",
      "label": "Planets",
      "title": "The Planets",
      "short": "12 hands, levelled up.",
      "blurb": "Permanent upgrades to the poker hands you keep playing.",
      "intro": "Every Planet card and the hand it levels. Hover for the chips and mult it adds.",
      "note": "Planets compound. Pick a hand and keep feeding it.",
      "accent": "#29a9b8",
      "tint": "32,96,120",
      "layout": "wall",
      "legend": [
        [
          "Chips",
          "chips"
        ],
        [
          "Mult",
          "mult"
        ],
        [
          "×Mult",
          "xmult"
        ],
        [
          "Money",
          "money"
        ]
      ],
      "entries": [
        {
          "id": "mercury",
          "name": "Mercury",
          "kind": "planet",
          "rarity": "planet",
          "cost": 3,
          "effect": "Pair +1 Mult and +15 Chips",
          "stats": {
            "chips": "+15",
            "mult": "+1"
          },
          "tags": [
            "+Mult",
            "Chips"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Mercury.png"
        },
        {
          "id": "venus",
          "name": "Venus",
          "kind": "planet",
          "rarity": "planet",
          "cost": 3,
          "effect": "Three of a Kind +2 Mult and +20 Chips",
          "stats": {
            "chips": "+20",
            "mult": "+2"
          },
          "tags": [
            "+Mult",
            "Chips"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Venus.png"
        },
        {
          "id": "earth",
          "name": "Earth",
          "kind": "planet",
          "rarity": "planet",
          "cost": 3,
          "effect": "Full House +2 Mult and +25 Chips",
          "stats": {
            "chips": "+25",
            "mult": "+2"
          },
          "tags": [
            "+Mult",
            "Chips"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Earth.png"
        },
        {
          "id": "mars",
          "name": "Mars",
          "kind": "planet",
          "rarity": "planet",
          "cost": 3,
          "effect": "Four of a Kind +3 Mult and +30 Chips",
          "stats": {
            "chips": "+30",
            "mult": "+3"
          },
          "tags": [
            "+Mult",
            "Chips"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Mars.png"
        },
        {
          "id": "jupiter",
          "name": "Jupiter",
          "kind": "planet",
          "rarity": "planet",
          "cost": 3,
          "effect": "Flush +2 Mult and +15 Chips",
          "stats": {
            "chips": "+15",
            "mult": "+2"
          },
          "tags": [
            "+Mult",
            "Chips"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Jupiter.png"
        },
        {
          "id": "saturn",
          "name": "Saturn",
          "kind": "planet",
          "rarity": "planet",
          "cost": 3,
          "effect": "Straight +2 Mult and +30 Chips",
          "stats": {
            "chips": "+30",
            "mult": "+2"
          },
          "tags": [
            "+Mult",
            "Chips"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Saturn.png"
        },
        {
          "id": "uranus",
          "name": "Uranus",
          "kind": "planet",
          "rarity": "planet",
          "cost": 3,
          "effect": "Two Pair +1 Mult and +20 Chips",
          "stats": {
            "chips": "+20",
            "mult": "+1"
          },
          "tags": [
            "+Mult",
            "Chips"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Uranus.png"
        },
        {
          "id": "neptune",
          "name": "Neptune",
          "kind": "planet",
          "rarity": "planet",
          "cost": 3,
          "effect": "Straight Flush +3 Mult and +40 Chips",
          "stats": {
            "chips": "+40",
            "mult": "+3"
          },
          "tags": [
            "+Mult",
            "Chips"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Neptune.png"
        },
        {
          "id": "pluto",
          "name": "Pluto",
          "kind": "planet",
          "rarity": "planet",
          "cost": 3,
          "effect": "High Card +1 Mult and +10 Chips",
          "stats": {
            "chips": "+10",
            "mult": "+1"
          },
          "tags": [
            "+Mult",
            "Chips"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Pluto.png"
        },
        {
          "id": "planet-x",
          "name": "Planet X",
          "kind": "planet",
          "rarity": "planet",
          "cost": 3,
          "effect": "Five of a Kind +3 Mult and +35 Chips",
          "stats": {
            "chips": "+35",
            "mult": "+3"
          },
          "tags": [
            "+Mult",
            "Chips"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Planet_X.png"
        },
        {
          "id": "ceres",
          "name": "Ceres",
          "kind": "planet",
          "rarity": "planet",
          "cost": 3,
          "effect": "Flush House +3 Mult and +40 Chips",
          "stats": {
            "chips": "+40",
            "mult": "+3"
          },
          "tags": [
            "+Mult",
            "Chips"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Ceres.png"
        },
        {
          "id": "eris",
          "name": "Eris",
          "kind": "planet",
          "rarity": "planet",
          "cost": 3,
          "effect": "Flush Five +3 Mult and +35 Chips",
          "stats": {
            "chips": "+35",
            "mult": "+3"
          },
          "tags": [
            "+Mult",
            "Chips"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Eris.png"
        }
      ]
    },
    {
      "id": "spectrals",
      "numeral": "V",
      "label": "Spectrals",
      "title": "The Spectrals",
      "short": "18 strange rituals.",
      "blurb": "The weird ones: copies, seals, destruction, and shortcuts.",
      "intro": "Spectral cards are the strange aisle of the shop. Hover for the cost and the consequence.",
      "note": "Spectrals are powerful and often destroy something. Read before you cast.",
      "accent": "#4a7bd5",
      "tint": "64,80,150",
      "layout": "wall",
      "legend": [
        [
          "Chips",
          "chips"
        ],
        [
          "Mult",
          "mult"
        ],
        [
          "×Mult",
          "xmult"
        ],
        [
          "Money",
          "money"
        ]
      ],
      "entries": [
        {
          "id": "familiar",
          "name": "Familiar",
          "kind": "spectral",
          "rarity": "spectral",
          "cost": 4,
          "effect": "Destroy 1 random card in your hand, add 3 random Enhanced face cards to your hand",
          "stats": {},
          "tags": [
            "Destroy",
            "Face cards",
            "Enhancement"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Familiar.png"
        },
        {
          "id": "grim",
          "name": "Grim",
          "kind": "spectral",
          "rarity": "spectral",
          "cost": 4,
          "effect": "Destroy 1 random card in your hand, add 2 random Enhanced Aces to your hand",
          "stats": {},
          "tags": [
            "Destroy",
            "Enhancement"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Grim.png"
        },
        {
          "id": "incantation",
          "name": "Incantation",
          "kind": "spectral",
          "rarity": "spectral",
          "cost": 4,
          "effect": "Destroy 1 random card in your hand, add 4 random Enhanced numbered cards to your hand",
          "stats": {},
          "tags": [
            "Destroy",
            "Enhancement"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Incantation.png"
        },
        {
          "id": "talisman",
          "name": "Talisman",
          "kind": "spectral",
          "rarity": "spectral",
          "cost": 4,
          "effect": "Add Gold Seal to 1 selected card in your hand",
          "stats": {},
          "tags": [
            "Enhancement"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Talisman.png"
        },
        {
          "id": "aura",
          "name": "Aura",
          "kind": "spectral",
          "rarity": "spectral",
          "cost": 4,
          "effect": "Add Foil, Holographic, or Polychrome effect to 1 selected card in hand",
          "stats": {},
          "tags": [
            "Edition"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Aura.png"
        },
        {
          "id": "wraith",
          "name": "Wraith",
          "kind": "spectral",
          "rarity": "spectral",
          "cost": 4,
          "effect": "Creates a random Rare Joker, sets money to $0",
          "stats": {},
          "tags": [
            "Economy",
            "Create"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Wraith.png"
        },
        {
          "id": "sigil",
          "name": "Sigil",
          "kind": "spectral",
          "rarity": "spectral",
          "cost": 4,
          "effect": "Converts all cards in hand to a single random suit",
          "stats": {},
          "tags": [
            "Deck"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Sigil.png"
        },
        {
          "id": "ouija",
          "name": "Ouija",
          "kind": "spectral",
          "rarity": "spectral",
          "cost": 4,
          "effect": "Converts all cards in hand to a single random rank -1 hand size",
          "stats": {},
          "tags": [
            "Hand size",
            "Deck"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Ouija.png"
        },
        {
          "id": "ectoplasm",
          "name": "Ectoplasm",
          "kind": "spectral",
          "rarity": "spectral",
          "cost": 4,
          "effect": "Add Negative to a random Joker, -1 hand size",
          "stats": {},
          "tags": [
            "Hand size",
            "Edition"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Ectoplasm.png"
        },
        {
          "id": "immolate",
          "name": "Immolate",
          "kind": "spectral",
          "rarity": "spectral",
          "cost": 4,
          "effect": "Destroys 5 random cards in hand, gain $20",
          "stats": {},
          "tags": [
            "Economy",
            "Destroy",
            "Scaling"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Immolate.png"
        },
        {
          "id": "ankh",
          "name": "Ankh",
          "kind": "spectral",
          "rarity": "spectral",
          "cost": 4,
          "effect": "Create a copy of a random Joker, destroy all other Jokers",
          "stats": {},
          "tags": [
            "Destroy",
            "Create"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Ankh.png"
        },
        {
          "id": "deja-vu",
          "name": "Déjà Vu",
          "kind": "spectral",
          "rarity": "spectral",
          "cost": 4,
          "effect": "Add a Red Seal to 1 selected card in your hand",
          "stats": {},
          "tags": [
            "Enhancement"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Deja_Vu.png"
        },
        {
          "id": "hex",
          "name": "Hex",
          "kind": "spectral",
          "rarity": "spectral",
          "cost": 4,
          "effect": "Add Polychrome to a random Joker, destroy all other Jokers",
          "stats": {},
          "tags": [
            "Destroy",
            "Edition"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Hex.png"
        },
        {
          "id": "trance",
          "name": "Trance",
          "kind": "spectral",
          "rarity": "spectral",
          "cost": 4,
          "effect": "Add a Blue Seal to 1 selected card in your hand",
          "stats": {},
          "tags": [
            "Enhancement"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Trance.png"
        },
        {
          "id": "medium",
          "name": "Medium",
          "kind": "spectral",
          "rarity": "spectral",
          "cost": 4,
          "effect": "Add a Purple Seal to 1 selected card in your hand",
          "stats": {},
          "tags": [
            "Enhancement"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Medium.png"
        },
        {
          "id": "cryptid",
          "name": "Cryptid",
          "kind": "spectral",
          "rarity": "spectral",
          "cost": 4,
          "effect": "Create 2 copies of 1 selected card in your hand",
          "stats": {},
          "tags": [
            "Create"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Cryptid.png"
        },
        {
          "id": "the-soul",
          "name": "The Soul",
          "kind": "spectral",
          "rarity": "spectral",
          "cost": 4,
          "effect": "Creates a Legendary Joker",
          "stats": {},
          "tags": [
            "Create"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Soul.png"
        },
        {
          "id": "black-hole",
          "name": "Black Hole",
          "kind": "spectral",
          "rarity": "spectral",
          "cost": 4,
          "effect": "Upgrade every poker hand by 1 level",
          "stats": {},
          "tags": [
            "Level up"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Black_Hole.png"
        }
      ]
    },
    {
      "id": "vouchers",
      "numeral": "VI",
      "label": "Vouchers",
      "title": "The Vouchers",
      "short": "32 shop upgrades.",
      "blurb": "Permanent shop and run upgrades, in base and upgraded tiers.",
      "intro": "Every Voucher in the game. Hover for the effect; the base and upgraded tiers sit side by side.",
      "note": "Vouchers are the long game. Buy the ones that fix your economy or your slots.",
      "accent": "#d9b45a",
      "tint": "120,92,40",
      "layout": "wall",
      "legend": [
        [
          "Chips",
          "chips"
        ],
        [
          "Mult",
          "mult"
        ],
        [
          "×Mult",
          "xmult"
        ],
        [
          "Money",
          "money"
        ]
      ],
      "entries": [
        {
          "id": "overstock",
          "name": "Overstock",
          "kind": "voucher",
          "rarity": "voucher",
          "cost": "—",
          "effect": "+1 card slot available in shop",
          "stats": {},
          "tags": [
            "Base"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Overstock.png"
        },
        {
          "id": "clearance-sale",
          "name": "Clearance Sale",
          "kind": "voucher",
          "rarity": "voucher",
          "cost": "—",
          "effect": "All cards and packs in shop are 25% off",
          "stats": {},
          "tags": [
            "Base"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Clearance_Sale.png"
        },
        {
          "id": "hone",
          "name": "Hone",
          "kind": "voucher",
          "rarity": "voucher",
          "cost": "—",
          "effect": "Foil, Holographic, and Polychrome cards appear 2X more often",
          "stats": {},
          "tags": [
            "Base"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Hone.png"
        },
        {
          "id": "reroll-surplus",
          "name": "Reroll Surplus",
          "kind": "voucher",
          "rarity": "voucher",
          "cost": "—",
          "effect": "Rerolls cost $2 less",
          "stats": {},
          "tags": [
            "Base"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Reroll_Surplus.png"
        },
        {
          "id": "crystal-ball",
          "name": "Crystal Ball",
          "kind": "voucher",
          "rarity": "voucher",
          "cost": "—",
          "effect": "+1 consumable slot",
          "stats": {},
          "tags": [
            "Base"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Crystal_Ball.png"
        },
        {
          "id": "telescope",
          "name": "Telescope",
          "kind": "voucher",
          "rarity": "voucher",
          "cost": "—",
          "effect": "Celestial Packs always contain the Planet card for your most played Poker Hand",
          "stats": {},
          "tags": [
            "Base"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Telescope.png"
        },
        {
          "id": "grabber",
          "name": "Grabber",
          "kind": "voucher",
          "rarity": "voucher",
          "cost": "—",
          "effect": "Permanently gain +1 hand per round",
          "stats": {},
          "tags": [
            "Base"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Grabber.png"
        },
        {
          "id": "wasteful",
          "name": "Wasteful",
          "kind": "voucher",
          "rarity": "voucher",
          "cost": "—",
          "effect": "Permanently gain +1 discard per round",
          "stats": {},
          "tags": [
            "Base"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Wasteful.png"
        },
        {
          "id": "tarot-merchant",
          "name": "Tarot Merchant",
          "kind": "voucher",
          "rarity": "voucher",
          "cost": "—",
          "effect": "Tarot cards appear 2X more frequently in the shop",
          "stats": {},
          "tags": [
            "Base"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Tarot_Merchant.png"
        },
        {
          "id": "planet-merchant",
          "name": "Planet Merchant",
          "kind": "voucher",
          "rarity": "voucher",
          "cost": "—",
          "effect": "Planet cards appear 2X more frequently in the shop",
          "stats": {},
          "tags": [
            "Base"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Planet_Merchant.png"
        },
        {
          "id": "seed-money",
          "name": "Seed Money",
          "kind": "voucher",
          "rarity": "voucher",
          "cost": "—",
          "effect": "Raise the cap on interest earned per round to $10",
          "stats": {},
          "tags": [
            "Base"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Seed_Money.png"
        },
        {
          "id": "blank",
          "name": "Blank",
          "kind": "voucher",
          "rarity": "voucher",
          "cost": "—",
          "effect": "Does nothing? sic",
          "stats": {},
          "tags": [
            "Base"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Blank.png"
        },
        {
          "id": "magic-trick",
          "name": "Magic Trick",
          "kind": "voucher",
          "rarity": "voucher",
          "cost": "—",
          "effect": "Playing cards can be purchased from the Shop",
          "stats": {},
          "tags": [
            "Base"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Magic_Trick.png"
        },
        {
          "id": "hieroglyph",
          "name": "Hieroglyph",
          "kind": "voucher",
          "rarity": "voucher",
          "cost": "—",
          "effect": "-1 Ante, -1 hand per round",
          "stats": {},
          "tags": [
            "Base"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Hieroglyph.png"
        },
        {
          "id": "directors-cut",
          "name": "Director's Cut",
          "kind": "voucher",
          "rarity": "voucher",
          "cost": "—",
          "effect": "Reroll Boss Blind 1 time per Ante. $10 per roll",
          "stats": {},
          "tags": [
            "Base"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Director's_Cut.png"
        },
        {
          "id": "paint-brush",
          "name": "Paint Brush",
          "kind": "voucher",
          "rarity": "voucher",
          "cost": "—",
          "effect": "+1 hand size",
          "stats": {},
          "tags": [
            "Base"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Paint_Brush.png"
        },
        {
          "id": "overstock-plus",
          "name": "Overstock Plus",
          "kind": "voucher",
          "rarity": "voucher",
          "cost": "—",
          "effect": "+1 card slot available in shop",
          "stats": {},
          "tags": [
            "Base"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Overstock_Plus.png"
        },
        {
          "id": "liquidation",
          "name": "Liquidation",
          "kind": "voucher",
          "rarity": "voucher",
          "cost": "—",
          "effect": "All cards and packs in shop are 50% off",
          "stats": {},
          "tags": [
            "Upgrade"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Liquidation.png"
        },
        {
          "id": "glow-up",
          "name": "Glow Up",
          "kind": "voucher",
          "rarity": "voucher",
          "cost": "—",
          "effect": "Foil, Holographic, and Polychrome cards appear 4X more often",
          "stats": {},
          "tags": [
            "Upgrade"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Glow_Up.png"
        },
        {
          "id": "reroll-glut",
          "name": "Reroll Glut",
          "kind": "voucher",
          "rarity": "voucher",
          "cost": "—",
          "effect": "Rerolls cost $2 less",
          "stats": {},
          "tags": [
            "Upgrade"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Reroll_Glut.png"
        },
        {
          "id": "omen-globe",
          "name": "Omen Globe",
          "kind": "voucher",
          "rarity": "voucher",
          "cost": "—",
          "effect": "Spectral cards may appear in any Arcana Pack",
          "stats": {},
          "tags": [
            "Upgrade"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Omen_Globe.png"
        },
        {
          "id": "observatory",
          "name": "Observatory",
          "kind": "voucher",
          "rarity": "voucher",
          "cost": "—",
          "effect": "Planet cards in your consumable area give ×1.5 Mult for their specified Poker Hand",
          "stats": {},
          "tags": [
            "Upgrade"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Observatory.png"
        },
        {
          "id": "nacho-tong",
          "name": "Nacho Tong",
          "kind": "voucher",
          "rarity": "voucher",
          "cost": "—",
          "effect": "Permanently gain +1 hand per round",
          "stats": {},
          "tags": [
            "Upgrade"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Nacho_Tong.png"
        },
        {
          "id": "recyclomancy",
          "name": "Recyclomancy",
          "kind": "voucher",
          "rarity": "voucher",
          "cost": "—",
          "effect": "Permanently gain +1 discard per round",
          "stats": {},
          "tags": [
            "Upgrade"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Recyclomancy.png"
        },
        {
          "id": "money-tree",
          "name": "Money Tree",
          "kind": "voucher",
          "rarity": "voucher",
          "cost": "—",
          "effect": "Raise the cap on interest earned per round to $20",
          "stats": {},
          "tags": [
            "Upgrade"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Money_Tree.png"
        },
        {
          "id": "antimatter",
          "name": "Antimatter",
          "kind": "voucher",
          "rarity": "voucher",
          "cost": "—",
          "effect": "+1 Joker slot",
          "stats": {},
          "tags": [
            "Upgrade"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Antimatter.png"
        },
        {
          "id": "tarot-tycoon",
          "name": "Tarot Tycoon",
          "kind": "voucher",
          "rarity": "voucher",
          "cost": "—",
          "effect": "Tarot cards appear 4X more frequently in the shop",
          "stats": {},
          "tags": [
            "Upgrade"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Tarot_Tycoon.png"
        },
        {
          "id": "planet-tycoon",
          "name": "Planet Tycoon",
          "kind": "voucher",
          "rarity": "voucher",
          "cost": "—",
          "effect": "Planet cards appear 4X more frequently in the shop",
          "stats": {},
          "tags": [
            "Upgrade"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Planet_Tycoon.png"
        },
        {
          "id": "illusion",
          "name": "Illusion",
          "kind": "voucher",
          "rarity": "voucher",
          "cost": "—",
          "effect": "Playing cards in the Shop may have an Enhancement, Edition, and/or a Seal",
          "stats": {},
          "tags": [
            "Upgrade"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Illusion.png"
        },
        {
          "id": "petroglyph",
          "name": "Petroglyph",
          "kind": "voucher",
          "rarity": "voucher",
          "cost": "—",
          "effect": "-1 Ante, -1 discard per round",
          "stats": {},
          "tags": [
            "Upgrade"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Petroglyph.png"
        },
        {
          "id": "retcon",
          "name": "Retcon",
          "kind": "voucher",
          "rarity": "voucher",
          "cost": "—",
          "effect": "Reroll Boss Blind unlimited times, $10 per roll",
          "stats": {},
          "tags": [
            "Upgrade"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Retcon.png"
        },
        {
          "id": "palette",
          "name": "Palette",
          "kind": "voucher",
          "rarity": "voucher",
          "cost": "—",
          "effect": "+1 hand size",
          "stats": {},
          "tags": [
            "Upgrade"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Palette.png"
        }
      ]
    },
    {
      "id": "decks",
      "numeral": "VI",
      "label": "Decks",
      "title": "The Decks",
      "short": "15 starting decks.",
      "blurb": "Every starting deck and the rule it changes.",
      "intro": "The fifteen base decks. Hover for the modifier each one brings to the run.",
      "note": "The deck is the first decision of the run. Pick the one that supports your plan.",
      "accent": "#3fae6a",
      "tint": "70,100,90",
      "layout": "wall",
      "legend": [
        [
          "Chips",
          "chips"
        ],
        [
          "Mult",
          "mult"
        ],
        [
          "×Mult",
          "xmult"
        ],
        [
          "Money",
          "money"
        ]
      ],
      "entries": [
        {
          "id": "red",
          "name": "Red",
          "kind": "deck",
          "rarity": "deck",
          "cost": "—",
          "effect": "+1 discard every round",
          "stats": {},
          "tags": [
            "Deck"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Red_Deck.png"
        },
        {
          "id": "blue",
          "name": "Blue",
          "kind": "deck",
          "rarity": "deck",
          "cost": "—",
          "effect": "+1 hand every round",
          "stats": {},
          "tags": [
            "Deck"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Blue_Deck.png"
        },
        {
          "id": "yellow",
          "name": "Yellow",
          "kind": "deck",
          "rarity": "deck",
          "cost": "—",
          "effect": "Start with extra $10",
          "stats": {},
          "tags": [
            "Deck"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Yellow_Deck.png"
        },
        {
          "id": "green",
          "name": "Green",
          "kind": "deck",
          "rarity": "deck",
          "cost": "—",
          "effect": "At the end of each Round: $2 per remaining Hand, $1 per remaining Discard, Earn no Interest",
          "stats": {},
          "tags": [
            "Deck"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Green_Deck.png"
        },
        {
          "id": "black",
          "name": "Black",
          "kind": "deck",
          "rarity": "deck",
          "cost": "—",
          "effect": "+1 Joker slot. -1 hand every round",
          "stats": {},
          "tags": [
            "Deck"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Black_Deck.png"
        },
        {
          "id": "magic",
          "name": "Magic",
          "kind": "deck",
          "rarity": "deck",
          "cost": "—",
          "effect": "Start run with the Crystal Ball voucher active and two copies of The Fool",
          "stats": {},
          "tags": [
            "Deck"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Magic_Deck.png"
        },
        {
          "id": "nebula",
          "name": "Nebula",
          "kind": "deck",
          "rarity": "deck",
          "cost": "—",
          "effect": "Start run with the Telescope voucher active, -1 consumable slot",
          "stats": {},
          "tags": [
            "Deck"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Nebula_Deck.png"
        },
        {
          "id": "ghost",
          "name": "Ghost",
          "kind": "deck",
          "rarity": "deck",
          "cost": "—",
          "effect": "Spectral cards may appear in the shop, start with a Hex card",
          "stats": {},
          "tags": [
            "Deck"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Ghost_Deck.png"
        },
        {
          "id": "abandoned",
          "name": "Abandoned",
          "kind": "deck",
          "rarity": "deck",
          "cost": "—",
          "effect": "Start run with no Face Cards in your deck",
          "stats": {},
          "tags": [
            "Deck"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Abandoned_Deck.png"
        },
        {
          "id": "checkered",
          "name": "Checkered",
          "kind": "deck",
          "rarity": "deck",
          "cost": "—",
          "effect": "Start run with 26 Spades and 26 Hearts in deck",
          "stats": {},
          "tags": [
            "Deck"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Checkered_Deck.png"
        },
        {
          "id": "zodiac",
          "name": "Zodiac",
          "kind": "deck",
          "rarity": "deck",
          "cost": "—",
          "effect": "Start run with Tarot Merchant, Planet Merchant, and Overstock",
          "stats": {},
          "tags": [
            "Deck"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Zodiac_Deck.png"
        },
        {
          "id": "painted",
          "name": "Painted",
          "kind": "deck",
          "rarity": "deck",
          "cost": "—",
          "effect": "+2 hand size, -1 Joker slot",
          "stats": {},
          "tags": [
            "Deck"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Painted_Deck.png"
        },
        {
          "id": "anaglyph",
          "name": "Anaglyph",
          "kind": "deck",
          "rarity": "deck",
          "cost": "—",
          "effect": "After defeating each Boss Blind, gain a Double Tag",
          "stats": {},
          "tags": [
            "Deck"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Anaglyph_Deck.png"
        },
        {
          "id": "plasma",
          "name": "Plasma",
          "kind": "deck",
          "rarity": "deck",
          "cost": "—",
          "effect": "Balance Chips and Mult when calculating score for played hand, ×2 base Blind size",
          "stats": {},
          "tags": [
            "Deck"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Plasma_Deck.png"
        },
        {
          "id": "erratic",
          "name": "Erratic",
          "kind": "deck",
          "rarity": "deck",
          "cost": "—",
          "effect": "All Ranks and Suits in deck are randomized",
          "stats": {},
          "tags": [
            "Deck"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Erratic_Deck.png"
        }
      ]
    },
    {
      "id": "packs",
      "numeral": "VI",
      "label": "Packs",
      "title": "The Booster Packs",
      "short": "15 packs, three sizes.",
      "blurb": "Arcana, Celestial, Standard, Buffoon, and Spectral packs.",
      "intro": "Every booster pack, its size, and what it contains. Hover for the pick count.",
      "note": "Packs are tempo and variance. Buy them when you can use the contents now.",
      "accent": "#8e6bd6",
      "tint": "110,70,100",
      "layout": "rows",
      "legend": [
        [
          "Chips",
          "chips"
        ],
        [
          "Mult",
          "mult"
        ],
        [
          "×Mult",
          "xmult"
        ],
        [
          "Money",
          "money"
        ]
      ],
      "entries": [
        {
          "id": "arcana",
          "name": "Arcana",
          "kind": "pack",
          "rarity": "pack",
          "cost": 4,
          "effect": "Choose 1 of up to 3 Tarot cards to be used immediately",
          "stats": {},
          "tags": [
            "Arcana",
            "Normal"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "jumbo-arcana",
          "name": "Jumbo Arcana",
          "kind": "pack",
          "rarity": "pack",
          "cost": 6,
          "effect": "Choose 1 of up to 5 Tarot cards to be used immediately",
          "stats": {},
          "tags": [
            "Arcana",
            "Jumbo"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "mega-arcana",
          "name": "Mega Arcana",
          "kind": "pack",
          "rarity": "pack",
          "cost": 8,
          "effect": "Choose 2 of up to 5 Tarot cards to be used immediately",
          "stats": {},
          "tags": [
            "Arcana",
            "Mega"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "celestial",
          "name": "Celestial",
          "kind": "pack",
          "rarity": "pack",
          "cost": 4,
          "effect": "Choose 1 of up to 3 Planet cards to be used immediately",
          "stats": {},
          "tags": [
            "Celestial",
            "Normal"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "jumbo-celestial",
          "name": "Jumbo Celestial",
          "kind": "pack",
          "rarity": "pack",
          "cost": 6,
          "effect": "Choose 1 of up to 5 Planet cards to be used immediately",
          "stats": {},
          "tags": [
            "Celestial",
            "Jumbo"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "mega-celestial",
          "name": "Mega Celestial",
          "kind": "pack",
          "rarity": "pack",
          "cost": 8,
          "effect": "Choose 2 of up to 5 Planet cards to be used immediately",
          "stats": {},
          "tags": [
            "Celestial",
            "Mega"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "standard",
          "name": "Standard",
          "kind": "pack",
          "rarity": "pack",
          "cost": 4,
          "effect": "Choose 1 of up to 3 Playing cards to add to your deck",
          "stats": {},
          "tags": [
            "Standard",
            "Normal"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "jumbo-standard",
          "name": "Jumbo Standard",
          "kind": "pack",
          "rarity": "pack",
          "cost": 6,
          "effect": "Choose 1 of up to 5 Playing cards to add to your deck",
          "stats": {},
          "tags": [
            "Standard",
            "Jumbo"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "mega-standard",
          "name": "Mega Standard",
          "kind": "pack",
          "rarity": "pack",
          "cost": 8,
          "effect": "Choose 2 of up to 5 Playing cards to add to your deck",
          "stats": {},
          "tags": [
            "Standard",
            "Mega"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "buffoon",
          "name": "Buffoon",
          "kind": "pack",
          "rarity": "pack",
          "cost": 4,
          "effect": "Choose 1 of up to 2 Joker cards",
          "stats": {},
          "tags": [
            "Buffoon",
            "Normal"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "jumbo-buffoon",
          "name": "Jumbo Buffoon",
          "kind": "pack",
          "rarity": "pack",
          "cost": 6,
          "effect": "Choose 1 of up to 4 Joker cards",
          "stats": {},
          "tags": [
            "Buffoon",
            "Jumbo"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "mega-buffoon",
          "name": "Mega Buffoon",
          "kind": "pack",
          "rarity": "pack",
          "cost": 8,
          "effect": "Choose 2 of up to 4 Joker cards",
          "stats": {},
          "tags": [
            "Buffoon",
            "Mega"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "spectral",
          "name": "Spectral",
          "kind": "pack",
          "rarity": "pack",
          "cost": 4,
          "effect": "Choose 1 of up to 2 Spectral cards to be used immediately",
          "stats": {},
          "tags": [
            "Spectral",
            "Normal"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "jumbo-spectral",
          "name": "Jumbo Spectral",
          "kind": "pack",
          "rarity": "pack",
          "cost": 6,
          "effect": "Choose 1 of up to 4 Spectral cards to be used immediately",
          "stats": {},
          "tags": [
            "Spectral",
            "Jumbo"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "mega-spectral",
          "name": "Mega Spectral",
          "kind": "pack",
          "rarity": "pack",
          "cost": 8,
          "effect": "Choose 2 of up to 4 Spectral cards to be used immediately",
          "stats": {},
          "tags": [
            "Spectral",
            "Mega"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        }
      ]
    },
    {
      "id": "tags",
      "numeral": "VI",
      "label": "Tags",
      "title": "The Tags",
      "short": "24 skip rewards.",
      "blurb": "What you get for skipping a Blind.",
      "intro": "Every Tag in the game. Hover for the reward and the situation it is worth taking.",
      "note": "A Tag is a trade: the Blind's money and Shop for a shortcut.",
      "accent": "#29a9b8",
      "tint": "90,90,110",
      "layout": "wall",
      "legend": [
        [
          "Chips",
          "chips"
        ],
        [
          "Mult",
          "mult"
        ],
        [
          "×Mult",
          "xmult"
        ],
        [
          "Money",
          "money"
        ]
      ],
      "entries": [
        {
          "id": "uncommon",
          "name": "Uncommon",
          "kind": "tag",
          "rarity": "tag",
          "cost": "—",
          "effect": "Shop has an Uncommon Joker",
          "stats": {},
          "tags": [
            "Tag"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Uncommon_Tag.png"
        },
        {
          "id": "rare",
          "name": "Rare",
          "kind": "tag",
          "rarity": "tag",
          "cost": "—",
          "effect": "Shop has a Rare Joker",
          "stats": {},
          "tags": [
            "Tag"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Rare_Tag.png"
        },
        {
          "id": "negative",
          "name": "Negative",
          "kind": "tag",
          "rarity": "tag",
          "cost": "—",
          "effect": "Shop has a Negative Joker",
          "stats": {},
          "tags": [
            "Tag"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Negative_Tag.png"
        },
        {
          "id": "foil",
          "name": "Foil",
          "kind": "tag",
          "rarity": "tag",
          "cost": "—",
          "effect": "Shop has a Foil Joker",
          "stats": {},
          "tags": [
            "Tag"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Foil_Tag.png"
        },
        {
          "id": "holographic",
          "name": "Holographic",
          "kind": "tag",
          "rarity": "tag",
          "cost": "—",
          "effect": "Shop has a Holographic Joker",
          "stats": {},
          "tags": [
            "Tag"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Holographic_Tag.png"
        },
        {
          "id": "polychrome",
          "name": "Polychrome",
          "kind": "tag",
          "rarity": "tag",
          "cost": "—",
          "effect": "Shop has a Polychrome Joker",
          "stats": {},
          "tags": [
            "Tag"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Polychrome_Tag.png"
        },
        {
          "id": "investment",
          "name": "Investment",
          "kind": "tag",
          "rarity": "tag",
          "cost": "—",
          "effect": "After defeating the Boss Blind, gain $15",
          "stats": {},
          "tags": [
            "Tag"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Investment_Tag.png"
        },
        {
          "id": "voucher",
          "name": "Voucher",
          "kind": "tag",
          "rarity": "tag",
          "cost": "—",
          "effect": "Adds one Voucher to the next shop",
          "stats": {},
          "tags": [
            "Tag"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Voucher_Tag.png"
        },
        {
          "id": "boss",
          "name": "Boss",
          "kind": "tag",
          "rarity": "tag",
          "cost": "—",
          "effect": "Rerolls the Boss Blind",
          "stats": {},
          "tags": [
            "Tag"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Boss_Tag.png"
        },
        {
          "id": "standard",
          "name": "Standard",
          "kind": "tag",
          "rarity": "tag",
          "cost": "—",
          "effect": "Gives a free Standard Pack",
          "stats": {},
          "tags": [
            "Tag"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Standard_Tag.png"
        },
        {
          "id": "charm",
          "name": "Charm",
          "kind": "tag",
          "rarity": "tag",
          "cost": "—",
          "effect": "Gives a free Mega Arcana Pack",
          "stats": {},
          "tags": [
            "Tag"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Charm_Tag.png"
        },
        {
          "id": "meteor",
          "name": "Meteor",
          "kind": "tag",
          "rarity": "tag",
          "cost": "—",
          "effect": "Gives a free Mega Celestial Pack",
          "stats": {},
          "tags": [
            "Tag"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Meteor_Tag.png"
        },
        {
          "id": "buffoon",
          "name": "Buffoon",
          "kind": "tag",
          "rarity": "tag",
          "cost": "—",
          "effect": "Gives a free Buffoon Pack",
          "stats": {},
          "tags": [
            "Tag"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Buffoon_Tag.png"
        },
        {
          "id": "handy",
          "name": "Handy",
          "kind": "tag",
          "rarity": "tag",
          "cost": "—",
          "effect": "Gives $1 per played hand this run (Will give $X)",
          "stats": {},
          "tags": [
            "Tag"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Handy_Tag.png"
        },
        {
          "id": "garbage",
          "name": "Garbage",
          "kind": "tag",
          "rarity": "tag",
          "cost": "—",
          "effect": "Gives $1 per unused discard this run (Will give $X)",
          "stats": {},
          "tags": [
            "Tag"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Garbage_Tag.png"
        },
        {
          "id": "ethereal",
          "name": "Ethereal",
          "kind": "tag",
          "rarity": "tag",
          "cost": "—",
          "effect": "Gives a free Spectral Pack",
          "stats": {},
          "tags": [
            "Tag"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Ethereal_Tag.png"
        },
        {
          "id": "coupon",
          "name": "Coupon",
          "kind": "tag",
          "rarity": "tag",
          "cost": "—",
          "effect": "Initial cards and booster packs in next shop are free",
          "stats": {},
          "tags": [
            "Tag"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Coupon_Tag.png"
        },
        {
          "id": "double",
          "name": "Double",
          "kind": "tag",
          "rarity": "tag",
          "cost": "—",
          "effect": "Gives a copy of the next selected Tag Double Tag excluded",
          "stats": {},
          "tags": [
            "Tag"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Double_Tag.png"
        },
        {
          "id": "juggle",
          "name": "Juggle",
          "kind": "tag",
          "rarity": "tag",
          "cost": "—",
          "effect": "Hold +3 cards in next round",
          "stats": {},
          "tags": [
            "Tag"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Juggle_Tag.png"
        },
        {
          "id": "d6",
          "name": "D6",
          "kind": "tag",
          "rarity": "tag",
          "cost": "—",
          "effect": "Rerolls in next shop start at $0",
          "stats": {},
          "tags": [
            "Tag"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "D6_Tag.png"
        },
        {
          "id": "top-up",
          "name": "Top-up",
          "kind": "tag",
          "rarity": "tag",
          "cost": "—",
          "effect": "Create up to 2 common JokersMust have room",
          "stats": {},
          "tags": [
            "Tag"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Top-up_Tag.png"
        },
        {
          "id": "speed",
          "name": "Speed",
          "kind": "tag",
          "rarity": "tag",
          "cost": "—",
          "effect": "Gives $5 per skipped Blind this run Minimum of $5",
          "stats": {},
          "tags": [
            "Tag"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Speed_Tag.png"
        },
        {
          "id": "orbital",
          "name": "Orbital",
          "kind": "tag",
          "rarity": "tag",
          "cost": "—",
          "effect": "Upgrade [Random Poker Hand] by 3 levels",
          "stats": {},
          "tags": [
            "Tag"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Orbital_Tag.png"
        },
        {
          "id": "economy",
          "name": "Economy",
          "kind": "tag",
          "rarity": "tag",
          "cost": "—",
          "effect": "Doubles your money Maximum of $40",
          "stats": {},
          "tags": [
            "Tag"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "Economy_Tag.png"
        }
      ]
    },
    {
      "id": "bosses",
      "numeral": "VI",
      "label": "Boss Blinds",
      "title": "The Boss Blinds",
      "short": "23 rules that ruin plans.",
      "blurb": "Every Boss Blind and the rule it imposes.",
      "intro": "The full Boss Blind roster. Hover for the rule and the counter you need to bring.",
      "note": "Boss Blinds are checks. Build a deck that can survive the ones that counter you.",
      "accent": "#c0453a",
      "tint": "130,60,60",
      "layout": "wall",
      "legend": [
        [
          "Chips",
          "chips"
        ],
        [
          "Mult",
          "mult"
        ],
        [
          "×Mult",
          "xmult"
        ],
        [
          "Money",
          "money"
        ]
      ],
      "entries": [
        {
          "id": "the-hook",
          "name": "The Hook",
          "kind": "boss",
          "rarity": "boss",
          "cost": "—",
          "effect": "Discards 2 random cards per hand played",
          "stats": {},
          "tags": [
            "Discard",
            "Scaling"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Hook.png"
        },
        {
          "id": "the-ox",
          "name": "The Ox",
          "kind": "boss",
          "rarity": "boss",
          "cost": "—",
          "effect": "Playing a (most played hand) sets money to $0",
          "stats": {},
          "tags": [
            "Economy"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Ox.png"
        },
        {
          "id": "the-house",
          "name": "The House",
          "kind": "boss",
          "rarity": "boss",
          "cost": "—",
          "effect": "First hand is drawn face down",
          "stats": {},
          "tags": [],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_House.png"
        },
        {
          "id": "the-wall",
          "name": "The Wall",
          "kind": "boss",
          "rarity": "boss",
          "cost": "—",
          "effect": "Extra large blind",
          "stats": {},
          "tags": [
            "Blind"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Wall.png"
        },
        {
          "id": "the-wheel",
          "name": "The Wheel",
          "kind": "boss",
          "rarity": "boss",
          "cost": "—",
          "effect": "1 in 7 cards get drawn face down",
          "stats": {},
          "tags": [],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Wheel.png"
        },
        {
          "id": "the-arm",
          "name": "The Arm",
          "kind": "boss",
          "rarity": "boss",
          "cost": "—",
          "effect": "Decrease level of played poker hand",
          "stats": {},
          "tags": [
            "Level up"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Arm.png"
        },
        {
          "id": "the-club",
          "name": "The Club",
          "kind": "boss",
          "rarity": "boss",
          "cost": "—",
          "effect": "All Club cards are debuffed",
          "stats": {},
          "tags": [],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Club.png"
        },
        {
          "id": "the-fish",
          "name": "The Fish",
          "kind": "boss",
          "rarity": "boss",
          "cost": "—",
          "effect": "Cards drawn face down after each hand played",
          "stats": {},
          "tags": [],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Fish.png"
        },
        {
          "id": "the-psychic",
          "name": "The Psychic",
          "kind": "boss",
          "rarity": "boss",
          "cost": "—",
          "effect": "Must play 5 cards",
          "stats": {},
          "tags": [],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Psychic.png"
        },
        {
          "id": "the-goad",
          "name": "The Goad",
          "kind": "boss",
          "rarity": "boss",
          "cost": "—",
          "effect": "All Spade cards are debuffed",
          "stats": {},
          "tags": [],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Goad.png"
        },
        {
          "id": "the-water",
          "name": "The Water",
          "kind": "boss",
          "rarity": "boss",
          "cost": "—",
          "effect": "Start with 0 discards",
          "stats": {},
          "tags": [
            "Discard"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Water.png"
        },
        {
          "id": "the-window",
          "name": "The Window",
          "kind": "boss",
          "rarity": "boss",
          "cost": "—",
          "effect": "All Diamond cards are debuffed",
          "stats": {},
          "tags": [],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Window.png"
        },
        {
          "id": "the-manacle",
          "name": "The Manacle",
          "kind": "boss",
          "rarity": "boss",
          "cost": "—",
          "effect": "-1 Hand Size",
          "stats": {},
          "tags": [
            "Hand size"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Manacle.png"
        },
        {
          "id": "the-eye",
          "name": "The Eye",
          "kind": "boss",
          "rarity": "boss",
          "cost": "—",
          "effect": "No repeat hand types this round",
          "stats": {},
          "tags": [],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Eye.png"
        },
        {
          "id": "the-mouth",
          "name": "The Mouth",
          "kind": "boss",
          "rarity": "boss",
          "cost": "—",
          "effect": "Play only 1 hand type this round",
          "stats": {},
          "tags": [],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Mouth.png"
        },
        {
          "id": "the-plant",
          "name": "The Plant",
          "kind": "boss",
          "rarity": "boss",
          "cost": "—",
          "effect": "All face cards are debuffed",
          "stats": {},
          "tags": [
            "Face cards"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Plant.png"
        },
        {
          "id": "the-serpent",
          "name": "The Serpent",
          "kind": "boss",
          "rarity": "boss",
          "cost": "—",
          "effect": "After Play or Discard, always draw 3 cards",
          "stats": {},
          "tags": [
            "Discard"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Serpent.png"
        },
        {
          "id": "the-pillar",
          "name": "The Pillar",
          "kind": "boss",
          "rarity": "boss",
          "cost": "—",
          "effect": "Cards played previously this Ante are debuffed",
          "stats": {},
          "tags": [
            "Blind"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Pillar.png"
        },
        {
          "id": "the-needle",
          "name": "The Needle",
          "kind": "boss",
          "rarity": "boss",
          "cost": "—",
          "effect": "Play only 1 hand",
          "stats": {},
          "tags": [],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Needle.png"
        },
        {
          "id": "the-head",
          "name": "The Head",
          "kind": "boss",
          "rarity": "boss",
          "cost": "—",
          "effect": "All Heart cards are debuffed",
          "stats": {},
          "tags": [],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Head.png"
        },
        {
          "id": "the-tooth",
          "name": "The Tooth",
          "kind": "boss",
          "rarity": "boss",
          "cost": "—",
          "effect": "Lose $1 per card played",
          "stats": {},
          "tags": [
            "Economy",
            "Scaling"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Tooth.png"
        },
        {
          "id": "the-flint",
          "name": "The Flint",
          "kind": "boss",
          "rarity": "boss",
          "cost": "—",
          "effect": "Base Chips and Mult are halved",
          "stats": {},
          "tags": [
            "Chips"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Flint.png"
        },
        {
          "id": "the-mark",
          "name": "The Mark",
          "kind": "boss",
          "rarity": "boss",
          "cost": "—",
          "effect": "All face cards are drawn face down",
          "stats": {},
          "tags": [
            "Face cards"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": "The_Mark.png"
        }
      ]
    },
    {
      "id": "hands",
      "numeral": "VI",
      "label": "Poker Hands",
      "title": "The Poker Hands",
      "short": "12 hands, base scores.",
      "blurb": "The base chips and mult of every Poker Hand.",
      "intro": "Every Poker Hand and its level-1 score. Secret hands are included at the bottom.",
      "note": "Know the base score before you build around a hand.",
      "accent": "#3fae6a",
      "tint": "60,100,110",
      "layout": "rows",
      "legend": [
        [
          "Chips",
          "chips"
        ],
        [
          "Mult",
          "mult"
        ],
        [
          "×Mult",
          "xmult"
        ],
        [
          "Money",
          "money"
        ]
      ],
      "entries": [
        {
          "id": "high-card",
          "name": "High Card",
          "kind": "hand",
          "rarity": "hand",
          "cost": "—",
          "effect": "Base score at level 1: 5 Chips × 1 Mult.",
          "stats": {
            "chips": "5",
            "mult": "1"
          },
          "tags": [
            "Base hand"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "pair",
          "name": "Pair",
          "kind": "hand",
          "rarity": "hand",
          "cost": "—",
          "effect": "Base score at level 1: 10 Chips × 2 Mult.",
          "stats": {
            "chips": "10",
            "mult": "2"
          },
          "tags": [
            "Base hand"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "two-pair",
          "name": "Two Pair",
          "kind": "hand",
          "rarity": "hand",
          "cost": "—",
          "effect": "Base score at level 1: 20 Chips × 2 Mult.",
          "stats": {
            "chips": "20",
            "mult": "2"
          },
          "tags": [
            "Base hand"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "three-of-a-kind",
          "name": "Three of a Kind",
          "kind": "hand",
          "rarity": "hand",
          "cost": "—",
          "effect": "Base score at level 1: 30 Chips × 3 Mult.",
          "stats": {
            "chips": "30",
            "mult": "3"
          },
          "tags": [
            "Base hand"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "straight",
          "name": "Straight",
          "kind": "hand",
          "rarity": "hand",
          "cost": "—",
          "effect": "Base score at level 1: 30 Chips × 4 Mult.",
          "stats": {
            "chips": "30",
            "mult": "4"
          },
          "tags": [
            "Base hand"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "flush",
          "name": "Flush",
          "kind": "hand",
          "rarity": "hand",
          "cost": "—",
          "effect": "Base score at level 1: 35 Chips × 4 Mult.",
          "stats": {
            "chips": "35",
            "mult": "4"
          },
          "tags": [
            "Base hand"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "full-house",
          "name": "Full House",
          "kind": "hand",
          "rarity": "hand",
          "cost": "—",
          "effect": "Base score at level 1: 40 Chips × 4 Mult.",
          "stats": {
            "chips": "40",
            "mult": "4"
          },
          "tags": [
            "Base hand"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "four-of-a-kind",
          "name": "Four of a Kind",
          "kind": "hand",
          "rarity": "hand",
          "cost": "—",
          "effect": "Base score at level 1: 60 Chips × 7 Mult.",
          "stats": {
            "chips": "60",
            "mult": "7"
          },
          "tags": [
            "Base hand"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "straight-flush",
          "name": "Straight Flush",
          "kind": "hand",
          "rarity": "hand",
          "cost": "—",
          "effect": "Base score at level 1: 100 Chips × 8 Mult.",
          "stats": {
            "chips": "100",
            "mult": "8"
          },
          "tags": [
            "Base hand"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "five-of-a-kind",
          "name": "Five of a Kind",
          "kind": "hand",
          "rarity": "hand-secret",
          "cost": "—",
          "effect": "Base score at level 1: 120 Chips × 12 Mult.",
          "stats": {
            "chips": "120",
            "mult": "12"
          },
          "tags": [
            "Secret hand"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "flush-house",
          "name": "Flush House",
          "kind": "hand",
          "rarity": "hand-secret",
          "cost": "—",
          "effect": "Base score at level 1: 140 Chips × 14 Mult.",
          "stats": {
            "chips": "140",
            "mult": "14"
          },
          "tags": [
            "Secret hand"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "flush-five",
          "name": "Flush Five",
          "kind": "hand",
          "rarity": "hand-secret",
          "cost": "—",
          "effect": "Base score at level 1: 160 Chips × 16 Mult.",
          "stats": {
            "chips": "160",
            "mult": "16"
          },
          "tags": [
            "Secret hand"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        }
      ]
    },
    {
      "id": "stakes",
      "numeral": "VI",
      "label": "Stakes",
      "title": "The Stakes",
      "short": "8 difficulty tiers.",
      "blurb": "The cumulative rules that make each Stake harder.",
      "intro": "Every Stake in order. Hover for the rule it adds; each tier keeps the ones below it.",
      "note": "Stakes stack. The run gets harder in specific, predictable ways.",
      "accent": "#d9b45a",
      "tint": "100,80,60",
      "layout": "rows",
      "legend": [
        [
          "Chips",
          "chips"
        ],
        [
          "Mult",
          "mult"
        ],
        [
          "×Mult",
          "xmult"
        ],
        [
          "Money",
          "money"
        ]
      ],
      "entries": [
        {
          "id": "white",
          "name": "White",
          "kind": "stake",
          "rarity": "stake",
          "cost": "—",
          "effect": "The base stake. No extra rules.",
          "stats": {},
          "tags": [
            "Base"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "red",
          "name": "Red",
          "kind": "stake",
          "rarity": "stake",
          "cost": "—",
          "effect": "Small Blind gives no reward money.",
          "stats": {},
          "tags": [
            "Cumulative"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "green",
          "name": "Green",
          "kind": "stake",
          "rarity": "stake",
          "cost": "—",
          "effect": "Required score scales faster per Ante.",
          "stats": {},
          "tags": [
            "Cumulative"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "black",
          "name": "Black",
          "kind": "stake",
          "rarity": "stake",
          "cost": "—",
          "effect": "Eternal Jokers can appear in the Shop.",
          "stats": {},
          "tags": [
            "Cumulative"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "blue",
          "name": "Blue",
          "kind": "stake",
          "rarity": "stake",
          "cost": "—",
          "effect": "Start each round with -1 discard.",
          "stats": {},
          "tags": [
            "Cumulative"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "purple",
          "name": "Purple",
          "kind": "stake",
          "rarity": "stake",
          "cost": "—",
          "effect": "Required score scales faster per Ante.",
          "stats": {},
          "tags": [
            "Cumulative"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "orange",
          "name": "Orange",
          "kind": "stake",
          "rarity": "stake",
          "cost": "—",
          "effect": "Perishable Jokers can appear in the Shop.",
          "stats": {},
          "tags": [
            "Cumulative"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "gold",
          "name": "Gold",
          "kind": "stake",
          "rarity": "stake",
          "cost": "—",
          "effect": "Rental Jokers can appear in the Shop. Lose $3 at the end of each round.",
          "stats": {},
          "tags": [
            "Cumulative"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        }
      ]
    },
    {
      "id": "modifiers",
      "numeral": "VI",
      "label": "Modifiers",
      "title": "The Modifiers",
      "short": "Enhancements, seals, editions, stickers.",
      "blurb": "Everything that can be attached to a card or a Joker.",
      "intro": "The full modifier set: 8 enhancements, 4 seals, 5 editions, and 3 in-run stickers.",
      "note": "Modifiers are multipliers on your cards. Learn the few that matter to your build.",
      "accent": "#8e6bd6",
      "tint": "80,80,120",
      "layout": "rows",
      "legend": [
        [
          "Chips",
          "chips"
        ],
        [
          "Mult",
          "mult"
        ],
        [
          "×Mult",
          "xmult"
        ],
        [
          "Money",
          "money"
        ]
      ],
      "entries": [
        {
          "id": "enhancement-bonus",
          "name": "Bonus",
          "kind": "modifier",
          "rarity": "enhancement",
          "cost": "—",
          "effect": "+30 Chips when scored.",
          "stats": {},
          "tags": [
            "Enhancement"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "enhancement-mult",
          "name": "Mult",
          "kind": "modifier",
          "rarity": "enhancement",
          "cost": "—",
          "effect": "+4 Mult when scored.",
          "stats": {},
          "tags": [
            "Enhancement"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "enhancement-wild",
          "name": "Wild",
          "kind": "modifier",
          "rarity": "enhancement",
          "cost": "—",
          "effect": "Counts as every suit.",
          "stats": {},
          "tags": [
            "Enhancement"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "enhancement-glass",
          "name": "Glass",
          "kind": "modifier",
          "rarity": "enhancement",
          "cost": "—",
          "effect": "×2 Mult when scored. 1 in 4 chance to be destroyed.",
          "stats": {},
          "tags": [
            "Enhancement"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "enhancement-steel",
          "name": "Steel",
          "kind": "modifier",
          "rarity": "enhancement",
          "cost": "—",
          "effect": "×1.5 Mult while held in hand.",
          "stats": {},
          "tags": [
            "Enhancement"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "enhancement-stone",
          "name": "Stone",
          "kind": "modifier",
          "rarity": "enhancement",
          "cost": "—",
          "effect": "+50 Chips when scored. No rank or suit.",
          "stats": {},
          "tags": [
            "Enhancement"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "enhancement-gold",
          "name": "Gold",
          "kind": "modifier",
          "rarity": "enhancement",
          "cost": "—",
          "effect": "$3 if held in hand at the end of the round.",
          "stats": {},
          "tags": [
            "Enhancement"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "enhancement-lucky",
          "name": "Lucky",
          "kind": "modifier",
          "rarity": "enhancement",
          "cost": "—",
          "effect": "1 in 5 chance for +20 Mult; 1 in 15 chance for $20.",
          "stats": {},
          "tags": [
            "Enhancement"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "seal-gold-seal",
          "name": "Gold Seal",
          "kind": "modifier",
          "rarity": "seal",
          "cost": "—",
          "effect": "$3 when scored.",
          "stats": {},
          "tags": [
            "Seal"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "seal-red-seal",
          "name": "Red Seal",
          "kind": "modifier",
          "rarity": "seal",
          "cost": "—",
          "effect": "Retriggers the card once.",
          "stats": {},
          "tags": [
            "Seal"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "seal-blue-seal",
          "name": "Blue Seal",
          "kind": "modifier",
          "rarity": "seal",
          "cost": "—",
          "effect": "Creates a Planet card for the final hand if held.",
          "stats": {},
          "tags": [
            "Seal"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "seal-purple-seal",
          "name": "Purple Seal",
          "kind": "modifier",
          "rarity": "seal",
          "cost": "—",
          "effect": "Creates a Tarot card when discarded.",
          "stats": {},
          "tags": [
            "Seal"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "edition-base",
          "name": "Base",
          "kind": "modifier",
          "rarity": "edition",
          "cost": "—",
          "effect": "No edition effect.",
          "stats": {},
          "tags": [
            "Edition"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "edition-foil",
          "name": "Foil",
          "kind": "modifier",
          "rarity": "edition",
          "cost": "—",
          "effect": "+50 Chips. +$2 sell value.",
          "stats": {},
          "tags": [
            "Edition"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "edition-holographic",
          "name": "Holographic",
          "kind": "modifier",
          "rarity": "edition",
          "cost": "—",
          "effect": "+10 Mult. +$3 sell value.",
          "stats": {},
          "tags": [
            "Edition"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "edition-polychrome",
          "name": "Polychrome",
          "kind": "modifier",
          "rarity": "edition",
          "cost": "—",
          "effect": "×1.5 Mult. +$5 sell value.",
          "stats": {},
          "tags": [
            "Edition"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "edition-negative",
          "name": "Negative",
          "kind": "modifier",
          "rarity": "edition",
          "cost": "—",
          "effect": "+1 Joker or consumable slot. +$5 sell value.",
          "stats": {},
          "tags": [
            "Edition"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "sticker-eternal",
          "name": "Eternal",
          "kind": "modifier",
          "rarity": "sticker",
          "cost": "—",
          "effect": "Cannot be sold or destroyed.",
          "stats": {},
          "tags": [
            "Sticker"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "sticker-perishable",
          "name": "Perishable",
          "kind": "modifier",
          "rarity": "sticker",
          "cost": "—",
          "effect": "Debuffed after 5 rounds.",
          "stats": {},
          "tags": [
            "Sticker"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        },
        {
          "id": "sticker-rental",
          "name": "Rental",
          "kind": "modifier",
          "rarity": "sticker",
          "cost": "—",
          "effect": "Lose $3 at the end of the round.",
          "stats": {},
          "tags": [
            "Sticker"
          ],
          "combos": [],
          "verdict": "",
          "flavor": "",
          "file": null
        }
      ]
    }
  ],
  "reference": [
    "vouchers",
    "decks",
    "packs",
    "tags",
    "bosses",
    "hands",
    "stakes",
    "modifiers"
  ],
  "glossaryIntro": "The words the game uses, in plain order. Every keyword in a dossier points back here.",
  "glossary": [
    {
      "id": "ante",
      "term": "Ante",
      "category": "Run",
      "short": "A set of three blinds. Clear the Boss to advance.",
      "note": "Antes get harder: the score target rises and the Boss rule changes. Most runs end because the economy could not keep up with the ante curve.",
      "related": [
        "blind",
        "boss-blind"
      ]
    },
    {
      "id": "blind",
      "term": "Blind",
      "category": "Run",
      "short": "A scoring challenge. Small, Big, or Boss.",
      "note": "Small and Big blinds pay cash. The Boss blind pays more and changes the rules.",
      "related": [
        "ante",
        "boss-blind",
        "tag"
      ]
    },
    {
      "id": "boss-blind",
      "term": "Boss Blind",
      "category": "Run",
      "short": "The third blind of an ante, with a rule that debuffs or restricts.",
      "note": "Read the Boss before you spend. A hand that ignores the restriction is worth more than a stronger hand that walks into it.",
      "related": [
        "blind",
        "debuffed",
        "ante"
      ]
    },
    {
      "id": "debuffed",
      "term": "Debuffed",
      "category": "Rules",
      "short": "Disabled for the round. It sits there but contributes nothing.",
      "note": "Debuffed cards still count for hand size and still occupy a slot. They just do not score or trigger.",
      "related": [
        "boss-blind",
        "joker"
      ]
    },
    {
      "id": "chips",
      "term": "Chips",
      "category": "Scoring",
      "short": "The flat part of the score. Added before Mult.",
      "note": "Chips are the floor. A card that adds 50 Chips is worth more than it looks once Mult is large.",
      "related": [
        "mult",
        "xmult"
      ]
    },
    {
      "id": "mult",
      "term": "Mult",
      "category": "Scoring",
      "short": "The multiplier. Additive Mult stacks first.",
      "note": "Additive Mult is added together, then applied. It is the middle layer, between Chips and ×Mult.",
      "related": [
        "chips",
        "xmult"
      ]
    },
    {
      "id": "xmult",
      "term": "×Mult",
      "category": "Scoring",
      "short": "A multiplier applied after additive Mult.",
      "note": "Two ×Mult sources multiply each other. Order matters: a ×1.5 after a ×2 is a ×3 total, not a ×3.5.",
      "related": [
        "mult",
        "edition"
      ]
    },
    {
      "id": "hand",
      "term": "Hand",
      "category": "Scoring",
      "short": "The cards you play, or the poker hand they form.",
      "note": "Hand size is how many cards you hold. The hand you play is the subset you select.",
      "related": [
        "discard",
        "retrigger"
      ]
    },
    {
      "id": "discard",
      "term": "Discard",
      "category": "Scoring",
      "short": "Throw cards away and draw replacements.",
      "note": "Discards are limited per round. They are tempo, not card advantage; spend them to find the hand you need.",
      "related": [
        "hand",
        "blind"
      ]
    },
    {
      "id": "joker",
      "term": "Joker",
      "category": "Cards",
      "short": "A passive card that changes scoring, economy, or rules.",
      "note": "Jokers are the build. The deck is the raw material; the Jokers decide what the material is worth.",
      "related": [
        "joker-slot",
        "rarity",
        "edition"
      ]
    },
    {
      "id": "joker-slot",
      "term": "Joker Slot",
      "category": "Cards",
      "short": "How many Jokers you can hold.",
      "note": "Five at the start. Vouchers and Negative editions add more. A full board is not automatically a good board.",
      "related": [
        "joker",
        "negative"
      ]
    },
    {
      "id": "rarity",
      "term": "Rarity",
      "category": "Cards",
      "short": "Common, Uncommon, Rare, Legendary.",
      "note": "Rarity sets shop odds, cost, and frame colour. It is not a power ranking; a Common can carry a run.",
      "related": [
        "joker",
        "edition"
      ]
    },
    {
      "id": "edition",
      "term": "Edition",
      "category": "Cards",
      "short": "A finish on a card: Foil, Holographic, Polychrome, Negative.",
      "note": "Editions stack on top of the base card. They are the main reason a card is worth more than its face.",
      "related": [
        "foil",
        "holographic",
        "polychrome",
        "negative"
      ]
    },
    {
      "id": "foil",
      "term": "Foil",
      "category": "Editions",
      "short": "Edition: +50 Chips.",
      "note": "A flat Chips bonus. Best on cards that already score, and better when retriggered.",
      "related": [
        "edition"
      ]
    },
    {
      "id": "holographic",
      "term": "Holographic",
      "category": "Editions",
      "short": "Edition: +10 Mult.",
      "note": "Additive Mult. Reliable, and it scales with retriggers.",
      "related": [
        "edition"
      ]
    },
    {
      "id": "polychrome",
      "term": "Polychrome",
      "category": "Editions",
      "short": "Edition: ×1.5 Mult.",
      "note": "The best general-purpose edition. It multiplies after additive Mult, so it gets better as the board gets better.",
      "related": [
        "edition",
        "xmult"
      ]
    },
    {
      "id": "negative",
      "term": "Negative",
      "category": "Editions",
      "short": "Edition: +1 Joker slot.",
      "note": "The card still has to be bought. Negative is about board space, not free value.",
      "related": [
        "edition",
        "joker-slot"
      ]
    },
    {
      "id": "enhancement",
      "term": "Enhancement",
      "category": "Cards",
      "short": "A modifier on a playing card.",
      "note": "Bonus, Mult, Wild, Glass, Steel, Stone, Gold, Lucky. Enhancements change what a card does when played or held.",
      "related": [
        "seal",
        "trigger"
      ]
    },
    {
      "id": "seal",
      "term": "Seal",
      "category": "Cards",
      "short": "A marker on a playing card: Red, Blue, Gold, Purple.",
      "note": "Red retriggers, Blue makes a Planet, Gold pays, Purple makes a Tarot. Seals are the deck's engine.",
      "related": [
        "enhancement",
        "retrigger"
      ]
    },
    {
      "id": "retrigger",
      "term": "Retrigger",
      "category": "Rules",
      "short": "Trigger a card or Joker's effect again.",
      "note": "Retriggers stack additively: two retriggers means three triggers total. They are the core of held-in-hand builds.",
      "related": [
        "trigger",
        "seal"
      ]
    },
    {
      "id": "trigger",
      "term": "Trigger",
      "category": "Rules",
      "short": "Resolve an effect once.",
      "note": "A trigger is one resolution. Retriggering resolves it again, and again.",
      "related": [
        "retrigger",
        "enhancement"
      ]
    },
    {
      "id": "voucher",
      "term": "Voucher",
      "category": "Shop",
      "short": "A permanent upgrade bought in the shop.",
      "note": "Vouchers stack across a run. They are the slow compounding layer under the Joker board.",
      "related": [
        "booster-pack",
        "interest"
      ]
    },
    {
      "id": "booster-pack",
      "term": "Booster Pack",
      "category": "Shop",
      "short": "A bought pack of cards, Tarots, Planets, or Spectrals.",
      "note": "You pick one to keep unless the pack says otherwise. Packs are the main source of consumables.",
      "related": [
        "tarot",
        "planet",
        "spectral"
      ]
    },
    {
      "id": "tarot",
      "term": "Tarot",
      "category": "Consumables",
      "short": "A one-use consumable that changes cards or creates a Joker.",
      "note": "Tarots are the deck editor. They are how a run turns a pile of cards into a plan.",
      "related": [
        "planet",
        "spectral",
        "booster-pack"
      ]
    },
    {
      "id": "planet",
      "term": "Planet",
      "category": "Consumables",
      "short": "A one-use consumable that levels up a poker hand.",
      "note": "Planets are permanent for the run. They raise the floor of the hand you already play.",
      "related": [
        "tarot",
        "hand"
      ]
    },
    {
      "id": "spectral",
      "term": "Spectral",
      "category": "Consumables",
      "short": "A rare, one-use consumable with a powerful or risky effect.",
      "note": "Spectrals can create, destroy, or rewrite cards. They are the highest-variance purchases in the shop.",
      "related": [
        "tarot",
        "planet"
      ]
    },
    {
      "id": "interest",
      "term": "Interest",
      "category": "Economy",
      "short": "Money paid at cash-out: $1 for every $5 held.",
      "note": "Capped at $5 before upgrades. Holding money is a real strategy, but only if you survive the next blind.",
      "related": [
        "cash-out",
        "money"
      ]
    },
    {
      "id": "cash-out",
      "term": "Cash Out",
      "category": "Economy",
      "short": "The end-of-round payout.",
      "note": "Blind reward, interest, and $1 per unused hand. Unused hands are money, so do not overplay a won round.",
      "related": [
        "interest",
        "money"
      ]
    },
    {
      "id": "money",
      "term": "Money",
      "category": "Economy",
      "short": "The currency of the run.",
      "note": "Earned from blinds, interest, and Gold cards; spent in the shop. Money is tempo you can save for later.",
      "related": [
        "interest",
        "cash-out"
      ]
    },
    {
      "id": "stake",
      "term": "Stake",
      "category": "Run",
      "short": "A difficulty modifier chosen at the start of a run.",
      "note": "Higher stakes change the rules, not just the numbers. Read the stake before you build.",
      "related": [
        "ante",
        "blind"
      ]
    },
    {
      "id": "tag",
      "term": "Tag",
      "category": "Run",
      "short": "A one-use reward for skipping a blind.",
      "note": "Tags are a bet that the next blind is worth less than the reward. Skip when the tag fixes a real problem.",
      "related": [
        "blind",
        "booster-pack"
      ]
    },
    {
      "id": "eternal",
      "term": "Eternal",
      "category": "Sticker",
      "short": "A Joker that cannot be sold or destroyed.",
      "note": "Eternal Jokers appear on Black Stake and above. They are powerful but lock a slot forever.",
      "related": [
        "sticker",
        "joker"
      ]
    },
    {
      "id": "perishable",
      "term": "Perishable",
      "category": "Sticker",
      "short": "A Joker that debuffs itself after 5 rounds.",
      "note": "Perishable Jokers appear on Orange Stake and above. They are cheap tempo, not long-term investments.",
      "related": [
        "sticker",
        "debuffed"
      ]
    },
    {
      "id": "rental",
      "term": "Rental",
      "category": "Sticker",
      "short": "A Joker that costs $3 at the end of every round.",
      "note": "Rental Jokers appear on Gold Stake. They are strong effects with a running cost; plan your economy around them.",
      "related": [
        "sticker",
        "economy"
      ]
    },
    {
      "id": "skip",
      "term": "Skip",
      "category": "Run",
      "short": "Pass a Blind to take its Tag instead of playing it.",
      "note": "Skipping gives up the Blind reward and the Shop visit. Take it when the Tag is worth more than the round.",
      "related": [
        "tag",
        "blind"
      ]
    },
    {
      "id": "level",
      "term": "Level",
      "category": "Poker",
      "short": "The upgrade level of a Poker Hand.",
      "note": "Planet cards raise a hand’s level, adding chips and mult to its base score. Levels persist for the run.",
      "related": [
        "planet",
        "hand"
      ]
    },
    {
      "id": "blind-size",
      "term": "Blind Size",
      "category": "Run",
      "short": "The score required to beat a Blind.",
      "note": "Blind size scales with Ante and Stake. Boss Blinds often multiply it or add a rule.",
      "related": [
        "blind",
        "ante",
        "stake"
      ]
    }
  ]
};

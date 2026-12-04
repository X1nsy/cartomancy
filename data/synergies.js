(function () {
  "use strict";

  function E(from, to, relation, why, phase, archetypes) {
    return {
      from: from,
      to: to,
      relation: relation,
      why: why,
      phase: phase || "any",
      archetypes: archetypes || []
    };
  }

  var archetypes = [
    {
      id: "baron-mime",
      name: "The Quiet Court",
      tagline: "Kings in hand, triggers on repeat.",
      difficulty: "medium",
      consistency: "high",
      core: ["jokers/baron", "jokers/mime"],
      enablers: ["jokers/blueprint", "jokers/brainstorm", "tarots/death", "jokers/steel-joker"],
      payoff: ["jokers/baron"],
      anti: ["bosses/the-plant"],
      engine: "Hold Kings. Mime retriggers every held-in-hand effect, while Blueprint and Brainstorm copy the best joker in the line.",
      pivot: "If Baron is late, Steel cards and Mime still turn held cards into Mult.",
      stakeNotes: "Protect the engine from face-card debuffs and do not over-invest before Baron is online.",
      bossNotes: [
        { boss: "bosses/the-plant", note: "All face cards are debuffed, so Baron and Triboulet stop paying." }
      ],
      tags: ["held-in-hand", "retrigger", "kings"]
    },
    {
      id: "copy-room",
      name: "The Copy Room",
      tagline: "One good joker, printed twice.",
      difficulty: "medium",
      consistency: "high",
      core: ["jokers/blueprint", "jokers/brainstorm"],
      enablers: ["jokers/baron", "jokers/photograph", "jokers/hologram", "jokers/campfire"],
      payoff: ["jokers/baron", "jokers/photograph"],
      anti: ["bosses/the-plant"],
      engine: "Blueprint copies the joker to its right; Brainstorm copies the leftmost joker. Put the best effect where both can reach it.",
      pivot: "If the copied joker is not online, copy a flat Mult or economy joker until it is.",
      stakeNotes: "The copy is only as good as the copied card; keep a second payoff in reserve.",
      bossNotes: [
        { boss: "bosses/the-plant", note: "Copying Baron or Photograph into a face-card debuff is a dead line." }
      ],
      tags: ["copy", "position", "scaling"]
    },
    {
      id: "photo-call",
      name: "Photo Call",
      tagline: "The first face card does the talking.",
      difficulty: "easy",
      consistency: "high",
      core: ["jokers/photograph", "jokers/sock-and-buskin"],
      enablers: ["jokers/hanging-chad", "jokers/pareidolia", "jokers/triboulet"],
      payoff: ["jokers/photograph"],
      anti: ["bosses/the-plant"],
      engine: "Lead with a face card. Sock and Buskin retriggers played face cards, and Hanging Chad retriggers the first card again.",
      pivot: "Without Photograph, Triboulet or Smiley Face can carry the same face-card plan.",
      stakeNotes: "Face-card debuffs are the main risk; keep a non-face hand available.",
      bossNotes: [
        { boss: "bosses/the-plant", note: "Photograph and Sock and Buskin both lose their face-card targets." }
      ],
      tags: ["face-cards", "retrigger", "on-score"]
    },
    {
      id: "holo-growth",
      name: "The Hologram",
      tagline: "Every card you add is another multiplier.",
      difficulty: "medium",
      consistency: "medium",
      core: ["jokers/hologram", "jokers/dna"],
      enablers: ["jokers/certificate", "jokers/marble-joker", "spectrals/cryptid"],
      payoff: ["jokers/hologram"],
      anti: ["bosses/the-needle"],
      engine: "Add cards to the deck. Hologram gains ×0.25 Mult for every card added, and DNA adds a copy of the first card you play.",
      pivot: "Certificate and Marble Joker add cards without needing a shop; Cryptid copies the best card in hand.",
      stakeNotes: "The engine needs time; one-hand blinds and early aggression are the danger.",
      bossNotes: [
        { boss: "bosses/the-needle", note: "One hand is not enough time to grow Hologram." }
      ],
      tags: ["scaling", "deck-size", "xmult"]
    },
    {
      id: "lucky-cat",
      name: "Lucky Cat",
      tagline: "Make your own luck, then repeat it.",
      difficulty: "easy",
      consistency: "medium",
      core: ["jokers/lucky-cat", "jokers/oops-all-6s"],
      enablers: ["tarots/the-magician", "jokers/sock-and-buskin", "jokers/hanging-chad"],
      payoff: ["jokers/lucky-cat"],
      anti: ["bosses/the-plant"],
      engine: "Turn cards Lucky with The Magician. Oops! All 6s doubles the trigger odds; retriggers give Lucky Cat more chances to grow.",
      pivot: "If Lucky Cat is late, Bloodstone or Golden Ticket can use the same probability shell.",
      stakeNotes: "The plan is high-variance; do not rely on one trigger to clear a blind.",
      bossNotes: [
        { boss: "bosses/the-plant", note: "Lucky face cards are debuffed and stop triggering." }
      ],
      tags: ["lucky", "probability", "retrigger"]
    },
    {
      id: "campfire-sale",
      name: "The Campfire",
      tagline: "Sell the bench, feed the fire.",
      difficulty: "hard",
      consistency: "medium",
      core: ["jokers/campfire", "jokers/riff-raff"],
      enablers: ["jokers/invisible-joker", "jokers/showman", "tarots/temperance"],
      payoff: ["jokers/campfire"],
      anti: ["bosses/the-ox"],
      engine: "Generate jokers to sell. Every sale raises Campfire's ×Mult; reset only when the Boss Blind is defeated.",
      pivot: "If Campfire is late, Ceremonial Dagger or a flat Mult joker can use the same sell churn.",
      stakeNotes: "The engine is expensive; do not sell the card that keeps the run alive.",
      bossNotes: [
        { boss: "bosses/the-ox", note: "The Ox can zero the economy you need to keep buying and selling." }
      ],
      tags: ["sell", "scaling", "xmult"]
    },
    {
      id: "bull-market",
      name: "The Bull Market",
      tagline: "Money is chips, and chips are the point.",
      difficulty: "easy",
      consistency: "high",
      core: ["jokers/bull", "jokers/bootstraps"],
      enablers: ["jokers/golden-joker", "jokers/rocket", "jokers/to-the-moon", "jokers/mail-in-rebate"],
      payoff: ["jokers/bull", "jokers/bootstraps"],
      anti: ["bosses/the-ox", "bosses/the-tooth"],
      engine: "Bank money. Bull turns dollars into Chips; Bootstraps turns every $5 into Mult.",
      pivot: "If the economy never gets going, Bull still scales with a modest balance.",
      stakeNotes: "The Ox and The Tooth attack the bank directly; keep a non-money payoff.",
      bossNotes: [
        { boss: "bosses/the-ox", note: "Playing your most played hand sets money to $0." },
        { boss: "bosses/the-tooth", note: "Every played card costs $1, draining the engine." }
      ],
      tags: ["economy", "chips", "mult"]
    },
    {
      id: "idol-fix",
      name: "The Idol",
      tagline: "Find the card. Make the deck only that card.",
      difficulty: "medium",
      consistency: "medium",
      core: ["jokers/the-idol", "tarots/death"],
      enablers: ["tarots/strength", "tarots/the-star", "tarots/the-moon", "tarots/the-sun", "tarots/the-world", "jokers/sock-and-buskin"],
      payoff: ["jokers/the-idol"],
      anti: ["bosses/the-plant"],
      engine: "The Idol names a card each round. Death and the suit/rank tarots fix the deck toward that card.",
      pivot: "If the named card is awkward, Ancient Joker or Bloodstone can use the same suit-fixing.",
      stakeNotes: "The Idol changes every round; do not over-fix for one target.",
      bossNotes: [
        { boss: "bosses/the-plant", note: "A face-card Idol target is debuffed for the whole blind." }
      ],
      tags: ["deck-fixing", "xmult", "on-score"]
    },
    {
      id: "four-finger",
      name: "Four-Finger Straight",
      tagline: "Four cards are enough.",
      difficulty: "easy",
      consistency: "high",
      core: ["jokers/four-fingers", "jokers/shortcut"],
      enablers: ["jokers/smeared-joker", "jokers/flower-pot", "jokers/the-order"],
      payoff: ["jokers/the-order"],
      anti: ["bosses/the-eye"],
      engine: "Four Fingers makes Straights and Flushes with four cards; Shortcut allows gaps of one rank.",
      pivot: "Without Shortcut, use Four Fingers with a flush plan and a suit-fixing tarot.",
      stakeNotes: "The Eye punishes repeated hand types; keep two shapes available.",
      bossNotes: [
        { boss: "bosses/the-eye", note: "No repeated hand types; a one-shape straight plan stalls." }
      ],
      tags: ["straights", "flushes", "deck"]
    },
    {
      id: "smeared-suits",
      name: "The Smeared Deck",
      tagline: "Two suits are better than four.",
      difficulty: "medium",
      consistency: "high",
      core: ["jokers/smeared-joker", "jokers/four-fingers"],
      enablers: ["jokers/shortcut", "jokers/bloodstone", "jokers/rough-gem", "jokers/arrowhead", "jokers/onyx-agate"],
      payoff: ["jokers/bloodstone", "jokers/rough-gem"],
      anti: ["jokers/flower-pot", "bosses/the-club", "bosses/the-goad", "bosses/the-window", "bosses/the-head"],
      engine: "Smeared Joker merges red and black suits. Four Fingers and Shortcut turn that into easy flushes and straights.",
      pivot: "If Smeared is late, a four-suit Flower Pot plan is the fallback.",
      stakeNotes: "Suit-debuff bosses can turn the whole line off; check the boss before committing.",
      bossNotes: [
        { boss: "bosses/the-club", note: "Clubs are debuffed; the merged black suit loses half its cards." },
        { boss: "bosses/the-goad", note: "Spades are debuffed; the merged black suit loses half its cards." }
      ],
      tags: ["suits", "flushes", "deck"]
    },
    {
      id: "discard-engine",
      name: "The Last Discard",
      tagline: "Throw away everything, including the ceiling.",
      difficulty: "medium",
      consistency: "medium",
      core: ["jokers/yorick", "jokers/burglar"],
      enablers: ["jokers/drunkard", "jokers/merry-andy", "jokers/mail-in-rebate", "jokers/hit-the-road", "jokers/green-joker"],
      payoff: ["jokers/yorick", "jokers/hit-the-road"],
      anti: ["bosses/the-water", "bosses/the-hook"],
      engine: "Use every discard. Yorick and Hit the Road convert discards into ×Mult; Burglar buys extra discards at the cost of hands.",
      pivot: "If Yorick is late, Green Joker and Banner still pay for discards.",
      stakeNotes: "The Water removes the engine entirely; keep a hand-quality backup.",
      bossNotes: [
        { boss: "bosses/the-water", note: "Zero discards means Yorick and Hit the Road do nothing." },
        { boss: "bosses/the-hook", note: "Random discards can strip the cards you were holding." }
      ],
      tags: ["discard", "xmult", "scaling"]
    },
    {
      id: "legendary-court",
      name: "The Legendary Court",
      tagline: "Build the deck around a myth.",
      difficulty: "hard",
      consistency: "low",
      core: ["jokers/canio", "jokers/trading-card"],
      enablers: ["tarots/the-hanged-man", "spectrals/immolate", "spectrals/familiar"],
      payoff: ["jokers/canio"],
      anti: ["bosses/the-plant"],
      engine: "Destroy face cards to grow Canio. Trading Card, The Hanged Man and Immolate feed it.",
      pivot: "If Canio is not found, Triboulet or Photograph can use the same face-card deck.",
      stakeNotes: "The line is expensive and fragile; do not force it without an early legendary.",
      bossNotes: [
        { boss: "bosses/the-plant", note: "Face cards are debuffed, so the destroyed-card payoff loses its targets." }
      ],
      tags: ["legendary", "destroy", "face-cards"]
    }
  ];

  var edges = [
    E("jokers/baron", "jokers/mime", "core", "Mime retriggers Baron's held-in-hand Mult.", "mid", ["baron-mime"]),
    E("jokers/baron", "jokers/blueprint", "enabler", "Blueprint copies Baron's held-in-hand Mult.", "mid", ["baron-mime", "copy-room"]),
    E("jokers/baron", "jokers/brainstorm", "enabler", "Brainstorm copies Baron when it is the leftmost joker.", "mid", ["baron-mime", "copy-room"]),
    E("jokers/mime", "jokers/blueprint", "enabler", "Blueprint can copy Mime and retrigger the held-in-hand plan twice.", "mid", ["baron-mime", "copy-room"]),
    E("jokers/mime", "jokers/brainstorm", "enabler", "Brainstorm copies Mime when Mime is leftmost.", "mid", ["baron-mime", "copy-room"]),
    E("jokers/mime", "jokers/steel-joker", "core", "Mime retriggers Steel cards held in hand.", "mid", ["baron-mime"]),
    E("jokers/mime", "jokers/shoot-the-moon", "enabler", "Mime retriggers held Queens for Shoot the Moon.", "mid", []),
    E("jokers/mime", "jokers/raised-fist", "enabler", "Mime retriggers the held-in-hand Mult from Raised Fist.", "mid", []),
    E("jokers/blueprint", "jokers/brainstorm", "enabler", "Put the strongest joker between the two copiers so both copy it.", "mid", ["copy-room"]),
    E("jokers/blueprint", "jokers/photograph", "enabler", "Blueprint copies Photograph's first-face-card ×2 Mult.", "early", ["copy-room", "photo-call"]),
    E("jokers/blueprint", "jokers/hologram", "enabler", "Blueprint copies Hologram's growing ×Mult.", "mid", ["copy-room", "holo-growth"]),
    E("jokers/blueprint", "jokers/campfire", "enabler", "Blueprint copies Campfire after the sales are banked.", "late", ["copy-room", "campfire-sale"]),
    E("jokers/blueprint", "jokers/baseball-card", "enabler", "Blueprint copies Baseball Card's Uncommon-joker ×Mult.", "mid", ["copy-room"]),
    E("jokers/photograph", "jokers/sock-and-buskin", "core", "Sock and Buskin retriggers the first face card Photograph doubles.", "early", ["photo-call"]),
    E("jokers/photograph", "jokers/hanging-chad", "enabler", "Hanging Chad retriggers the first card again for Photograph.", "early", ["photo-call"]),
    E("jokers/photograph", "jokers/pareidolia", "enabler", "Pareidolia makes every card a face card, so any first card triggers Photograph.", "early", ["photo-call"]),
    E("jokers/sock-and-buskin", "jokers/pareidolia", "enabler", "Pareidolia turns every played card into a face card for Sock and Buskin.", "mid", ["photo-call"]),
    E("jokers/sock-and-buskin", "jokers/triboulet", "enabler", "Sock and Buskin retriggers scored Kings and Queens for Triboulet.", "late", ["legendary-court"]),
    E("jokers/triboulet", "jokers/pareidolia", "enabler", "Pareidolia makes every card a face card, but Triboulet still wants Kings and Queens.", "late", []),
    E("jokers/triboulet", "tarots/death", "enabler", "Death converts cards into Kings or Queens for Triboulet.", "mid", []),
    E("jokers/dusk", "jokers/photograph", "enabler", "Dusk retriggers all played cards on the final hand, including Photograph's first card.", "late", []),
    E("jokers/dusk", "jokers/triboulet", "enabler", "Dusk retriggers scored Kings and Queens on the final hand.", "late", []),
    E("jokers/dusk", "jokers/splash", "enabler", "Splash makes every played card score; Dusk retriggers all of them on the last hand.", "late", []),
    E("jokers/hologram", "jokers/dna", "core", "DNA adds a permanent card copy, feeding Hologram's ×Mult.", "early", ["holo-growth"]),
    E("jokers/hologram", "jokers/certificate", "enabler", "Certificate adds a sealed card to the deck for Hologram.", "early", ["holo-growth"]),
    E("jokers/hologram", "jokers/marble-joker", "enabler", "Marble Joker adds a Stone card to the deck for Hologram.", "early", ["holo-growth"]),
    E("jokers/hologram", "spectrals/cryptid", "enabler", "Cryptid copies a card, adding to the deck for Hologram.", "mid", ["holo-growth"]),
    E("jokers/lucky-cat", "jokers/oops-all-6s", "core", "Oops! All 6s doubles the odds of Lucky card triggers, feeding Lucky Cat.", "early", ["lucky-cat"]),
    E("jokers/lucky-cat", "tarots/the-magician", "enabler", "The Magician turns two cards Lucky, giving Lucky Cat more triggers.", "early", ["lucky-cat"]),
    E("jokers/lucky-cat", "jokers/sock-and-buskin", "enabler", "Sock and Buskin retriggers scored Lucky face cards.", "mid", ["lucky-cat"]),
    E("jokers/lucky-cat", "jokers/bloodstone", "enabler", "Both want repeated Heart triggers; Bloodstone covers the damage while Lucky Cat grows.", "mid", ["lucky-cat"]),
    E("jokers/oops-all-6s", "jokers/8-ball", "enabler", "Oops! All 6s doubles 8 Ball's Tarot-card odds.", "early", []),
    E("jokers/oops-all-6s", "jokers/space-joker", "enabler", "Oops! All 6s doubles Space Joker's level-up odds.", "mid", []),
    E("jokers/oops-all-6s", "jokers/bloodstone", "enabler", "Oops! All 6s doubles Bloodstone's Heart trigger odds.", "mid", []),
    E("jokers/oops-all-6s", "jokers/golden-ticket", "enabler", "Oops! All 6s doubles Golden Ticket's money odds.", "early", []),
    E("jokers/oops-all-6s", "jokers/hallucination", "enabler", "Oops! All 6s doubles Hallucination's Tarot-card odds.", "early", []),
    E("jokers/oops-all-6s", "jokers/business-card", "enabler", "Oops! All 6s doubles Business Card's money odds.", "early", []),
    E("jokers/campfire", "jokers/riff-raff", "enabler", "Riff-Raff creates jokers to sell into Campfire.", "early", ["campfire-sale"]),
    E("jokers/campfire", "jokers/invisible-joker", "enabler", "Invisible Joker duplicates a joker; sell the copy into Campfire.", "mid", ["campfire-sale"]),
    E("jokers/campfire", "jokers/showman", "enabler", "Showman allows duplicate jokers, giving Campfire more cards to sell.", "mid", ["campfire-sale"]),
    E("jokers/bull", "jokers/bootstraps", "core", "Bull turns money into Chips; Bootstraps turns the same money into Mult.", "mid", ["bull-market"]),
    E("jokers/bull", "jokers/to-the-moon", "enabler", "To the Moon increases interest, giving Bull more dollars per round.", "early", ["bull-market"]),
    E("jokers/bull", "jokers/rocket", "enabler", "Rocket grows the money supply that Bull converts to Chips.", "early", ["bull-market"]),
    E("jokers/bull", "jokers/golden-joker", "enabler", "Golden Joker adds steady money for Bull.", "early", ["bull-market"]),
    E("jokers/bootstraps", "jokers/to-the-moon", "enabler", "To the Moon raises interest, and Bootstraps turns every $5 into Mult.", "early", ["bull-market"]),
    E("jokers/bootstraps", "jokers/golden-joker", "enabler", "Golden Joker adds money for Bootstraps' $5 breakpoints.", "early", ["bull-market"]),
    E("jokers/the-idol", "tarots/death", "core", "Death fixes the deck toward The Idol's named card.", "mid", ["idol-fix"]),
    E("jokers/the-idol", "tarots/strength", "enabler", "Strength raises card ranks toward The Idol's target.", "mid", ["idol-fix"]),
    E("jokers/the-idol", "jokers/sock-and-buskin", "enabler", "Sock and Buskin retriggers scored face cards for The Idol.", "late", ["idol-fix"]),
    E("jokers/the-idol", "jokers/hanging-chad", "enabler", "Hanging Chad retriggers the first card if it matches The Idol.", "mid", ["idol-fix"]),
    E("jokers/four-fingers", "jokers/shortcut", "core", "Shortcut allows rank gaps; Four Fingers allows four-card Straights.", "early", ["four-finger", "smeared-suits"]),
    E("jokers/four-fingers", "jokers/smeared-joker", "enabler", "Smeared Joker merges suits, making Four Fingers flushes easier.", "early", ["smeared-suits"]),
    E("jokers/four-fingers", "jokers/flower-pot", "enabler", "Four Fingers makes a four-card Flush, enabling Flower Pot's four-suit condition.", "mid", ["four-finger"]),
    E("jokers/four-fingers", "jokers/the-order", "enabler", "Four Fingers makes the four-card Straight that The Order pays for.", "mid", ["four-finger"]),
    E("jokers/shortcut", "jokers/smeared-joker", "enabler", "Shortcut fills rank gaps while Smeared fills suit gaps.", "early", ["smeared-suits"]),
    E("jokers/smeared-joker", "jokers/bloodstone", "enabler", "Smeared counts Diamonds as Hearts, giving Bloodstone more triggers.", "mid", ["smeared-suits"]),
    E("jokers/smeared-joker", "jokers/rough-gem", "enabler", "Smeared counts Hearts as Diamonds, giving Rough Gem more triggers.", "mid", ["smeared-suits"]),
    E("jokers/smeared-joker", "jokers/arrowhead", "enabler", "Smeared counts Clubs as Spades, giving Arrowhead more triggers.", "mid", ["smeared-suits"]),
    E("jokers/smeared-joker", "jokers/onyx-agate", "enabler", "Smeared counts Spades as Clubs, giving Onyx Agate more triggers.", "mid", ["smeared-suits"]),
    E("jokers/smeared-joker", "jokers/flower-pot", "anti", "Flower Pot needs all four suits; Smeared collapses them into two.", "mid", ["smeared-suits"]),
    E("jokers/yorick", "jokers/burglar", "enabler", "Burglar adds three discards, feeding Yorick.", "early", ["discard-engine"]),
    E("jokers/yorick", "jokers/drunkard", "enabler", "Drunkard adds a discard for Yorick.", "early", ["discard-engine"]),
    E("jokers/yorick", "jokers/merry-andy", "enabler", "Merry Andy adds three discards at the cost of hand size.", "early", ["discard-engine"]),
    E("jokers/yorick", "jokers/mail-in-rebate", "enabler", "Mail-In Rebate pays for the discards Yorick needs.", "early", ["discard-engine"]),
    E("jokers/yorick", "jokers/hit-the-road", "payoff", "Both convert the same discard count into ×Mult.", "mid", ["discard-engine"]),
    E("jokers/yorick", "jokers/green-joker", "enabler", "Green Joker also gains Mult from discards, sharing the engine.", "mid", ["discard-engine"]),
    E("jokers/canio", "jokers/trading-card", "enabler", "Trading Card destroys a card and pays; Canio grows when a face card is destroyed.", "early", ["legendary-court"]),
    E("jokers/canio", "tarots/the-hanged-man", "enabler", "The Hanged Man destroys up to two cards for Canio.", "mid", ["legendary-court"]),
    E("jokers/canio", "spectrals/immolate", "enabler", "Immolate destroys five cards, feeding Canio if they are face cards.", "mid", ["legendary-court"]),
    E("jokers/canio", "spectrals/familiar", "enabler", "Familiar destroys a card and adds enhanced face cards; Canio wants the destruction.", "mid", ["legendary-court"]),
    E("jokers/perkeo", "spectrals/aura", "enabler", "Aura adds an edition to a card; Perkeo copies consumables as Negative.", "mid", []),
    E("jokers/perkeo", "spectrals/ectoplasm", "enabler", "Ectoplasm adds Negative to a joker; Perkeo multiplies consumable copies.", "mid", []),
    E("jokers/perkeo", "tarots/the-wheel-of-fortune", "enabler", "The Wheel adds editions; Perkeo copies the tarot as a Negative consumable.", "mid", []),
    E("jokers/perkeo", "jokers/showman", "enabler", "Showman allows duplicate jokers, and Perkeo makes Negative consumable copies.", "late", []),
    E("jokers/perkeo", "jokers/invisible-joker", "enabler", "Invisible Joker duplicates a joker; Perkeo duplicates the consumables around it.", "late", []),
    E("jokers/supernova", "jokers/card-sharp", "core", "Both reward repeating the same hand type all run.", "mid", []),
    E("jokers/supernova", "jokers/jolly-joker", "enabler", "Repeated Pair hands grow Supernova and trigger Jolly Joker.", "early", []),
    E("jokers/card-sharp", "jokers/jolly-joker", "enabler", "Play Pair twice: Jolly pays early and Card Sharp pays the repeat.", "mid", []),
    E("jokers/obelisk", "jokers/supernova", "anti", "Obelisk wants different hand types; Supernova wants the same hand repeated.", "mid", []),
    E("jokers/ancient-joker", "tarots/the-star", "enabler", "The Star converts cards to Diamonds for Ancient Joker's suit round.", "mid", []),
    E("jokers/ancient-joker", "jokers/smeared-joker", "enabler", "Smeared makes two suits count for Ancient Joker's target.", "mid", []),
    E("jokers/bloodstone", "tarots/the-sun", "enabler", "The Sun converts cards to Hearts for Bloodstone.", "early", []),
    E("jokers/arrowhead", "tarots/the-world", "enabler", "The World converts cards to Spades for Arrowhead.", "early", []),
    E("jokers/onyx-agate", "tarots/the-moon", "enabler", "The Moon converts cards to Clubs for Onyx Agate.", "early", []),
    E("jokers/rough-gem", "tarots/the-star", "enabler", "The Star converts cards to Diamonds for Rough Gem.", "early", []),
    E("jokers/blackboard", "tarots/the-world", "enabler", "The World converts cards to Spades, one of Blackboard's black suits.", "early", []),
    E("jokers/blackboard", "tarots/the-moon", "enabler", "The Moon converts cards to Clubs, one of Blackboard's black suits.", "early", []),
    E("jokers/midas-mask", "jokers/golden-ticket", "core", "Midas Mask turns face cards Gold; Golden Ticket pays when Gold cards score.", "mid", []),
    E("jokers/midas-mask", "jokers/business-card", "enabler", "Both want face cards; Midas adds Gold while Business Card adds money.", "early", []),
    E("jokers/midas-mask", "jokers/reserved-parking", "enabler", "Midas makes face cards Gold; Reserved Parking pays for held face cards.", "mid", []),
    E("jokers/vampire", "tarots/the-magician", "enabler", "Vampire consumes enhancements; The Magician supplies Lucky cards.", "early", []),
    E("jokers/vampire", "jokers/certificate", "enabler", "Certificate adds sealed cards; Vampire consumes their enhancements.", "mid", []),
    E("jokers/drivers-license", "jokers/certificate", "enabler", "Certificate adds enhanced cards for Driver's License.", "mid", []),
    E("jokers/drivers-license", "jokers/marble-joker", "enabler", "Marble Joker adds a Stone card, an enhanced card for Driver's License.", "early", []),
    E("jokers/hack", "jokers/fibonacci", "enabler", "Hack retriggers 2s, 3s, 4s and 5s; Fibonacci pays for Aces, 2s, 3s, 5s and 8s.", "early", []),
    E("jokers/hack", "jokers/wee-joker", "enabler", "Hack retriggers 2s, feeding Wee Joker's Chips.", "mid", []),
    E("jokers/hack", "jokers/even-steven", "enabler", "Hack retriggers 2s and 4s; Even Steven pays for even ranks.", "early", []),
    E("jokers/even-steven", "jokers/odd-todd", "anti", "Even Steven wants even ranks; Odd Todd wants odd ranks.", "early", []),
    E("jokers/burglar", "jokers/mail-in-rebate", "enabler", "Burglar adds discards; Mail-In Rebate pays for them.", "early", ["discard-engine"]),
    E("jokers/burglar", "jokers/green-joker", "enabler", "Burglar adds discards for Green Joker's scaling.", "early", ["discard-engine"]),
    E("jokers/burglar", "jokers/banner", "enabler", "Burglar adds discards; Banner pays Chips per remaining discard.", "early", []),
    E("jokers/burglar", "jokers/mystic-summit", "anti", "Burglar spends discards; Mystic Summit wants zero discards left.", "early", []),
    E("jokers/rocket", "jokers/to-the-moon", "enabler", "Rocket and To the Moon both grow the interest economy.", "early", ["bull-market"]),
    E("jokers/golden-joker", "jokers/to-the-moon", "enabler", "Golden Joker adds money; To the Moon raises interest on it.", "early", ["bull-market"]),
    E("jokers/baseball-card", "jokers/brainstorm", "enabler", "Brainstorm copies Baseball Card's Uncommon-joker ×Mult.", "mid", ["copy-room"]),
    E("jokers/flower-pot", "tarots/the-lovers", "enabler", "The Lovers adds a Wild card that can complete Flower Pot's four suits.", "mid", []),
    E("jokers/glass-joker", "tarots/justice", "enabler", "Justice adds Glass; Glass Joker grows when Glass cards break.", "mid", []),
    E("jokers/stone-joker", "tarots/the-tower", "enabler", "The Tower turns a card Stone, feeding Stone Joker's Chips.", "early", []),
    E("jokers/mime", "tarots/the-chariot", "enabler", "The Chariot adds Steel; Mime retriggers held Steel cards.", "mid", ["baron-mime"]),
    E("jokers/vampire", "tarots/the-empress", "enabler", "The Empress adds Mult enhancements; Vampire consumes them for ×Mult.", "early", []),
    E("jokers/vampire", "tarots/the-hierophant", "enabler", "The Hierophant adds Bonus cards; Vampire consumes the enhancement.", "early", []),
    E("jokers/satellite", "tarots/the-high-priestess", "enabler", "The High Priestess creates Planet cards; Satellite pays per Planet used.", "early", []),
    E("jokers/bull", "tarots/the-hermit", "enabler", "The Hermit doubles money, feeding Bull's Chips.", "early", ["bull-market"]),
    E("jokers/bull", "tarots/temperance", "enabler", "Temperance pays out joker sell value, adding money for Bull.", "mid", ["bull-market"]),
    E("jokers/golden-ticket", "tarots/the-devil", "enabler", "The Devil adds a Gold card; Golden Ticket pays when Gold scores.", "mid", []),
    E("jokers/perkeo", "tarots/the-fool", "enabler", "The Fool copies a Tarot; Perkeo makes a Negative copy of a consumable.", "mid", []),
    E("jokers/perkeo", "tarots/the-emperor", "enabler", "The Emperor creates Tarots; Perkeo copies the best consumable as Negative.", "mid", []),
    E("jokers/perkeo", "tarots/judgement", "enabler", "Judgement creates a Joker; Perkeo duplicates the consumable engine.", "mid", []),
    E("jokers/space-joker", "spectrals/black-hole", "enabler", "Black Hole levels every hand; Space Joker levels the hand you play.", "mid", []),
    E("jokers/mime", "spectrals/deja-vu", "enabler", "Déjà Vu adds a Red Seal; Mime retriggers held-in-hand abilities.", "mid", ["baron-mime"]),
    E("jokers/fibonacci", "spectrals/grim", "enabler", "Grim adds enhanced Aces, and Fibonacci pays for Aces.", "mid", []),
    E("jokers/fibonacci", "spectrals/incantation", "enabler", "Incantation adds enhanced numbered cards, including Fibonacci ranks.", "mid", []),
    E("jokers/baron", "spectrals/ankh", "enabler", "Ankh copies a joker; copy Baron if it is the only engine you need.", "late", ["baron-mime"]),
    E("jokers/baron", "spectrals/hex", "enabler", "Hex adds Polychrome to a joker; Baron is a strong single-joker target.", "late", ["baron-mime"]),
    E("jokers/the-idol", "spectrals/ouija", "enabler", "Ouija collapses the hand to one rank, making The Idol's target easier to hit.", "mid", ["idol-fix"]),
    E("jokers/ancient-joker", "spectrals/sigil", "enabler", "Sigil collapses the hand to one suit for Ancient Joker.", "mid", []),
    E("jokers/sock-and-buskin", "spectrals/talisman", "enabler", "Talisman adds a Gold Seal; Sock and Buskin retriggers scored face cards.", "mid", []),
    E("jokers/perkeo", "spectrals/the-soul", "enabler", "The Soul creates a Legendary; Perkeo copies the consumable as Negative.", "late", []),
    E("jokers/yorick", "spectrals/medium", "enabler", "Medium adds a Purple Seal; discarding it creates a Tarot and feeds Yorick.", "mid", ["discard-engine"]),
    E("jokers/mime", "spectrals/trance", "enabler", "Trance adds a Blue Seal; Mime retriggers held-in-hand abilities.", "mid", []),
    E("jokers/bull", "spectrals/wraith", "anti", "Wraith sets money to $0, turning off Bull.", "mid", []),
    E("jokers/bootstraps", "spectrals/wraith", "anti", "Wraith sets money to $0, turning off Bootstraps.", "mid", []),
    E("jokers/jolly-joker", "planets/mercury", "enabler", "Mercury levels Pair; Jolly Joker pays for Pair hands.", "early", []),
    E("jokers/the-duo", "planets/uranus", "enabler", "Uranus levels Two Pair; The Duo pays when the hand contains a Pair.", "mid", []),
    E("jokers/zany-joker", "planets/venus", "enabler", "Venus levels Three of a Kind; Zany Joker pays for it.", "mid", []),
    E("jokers/the-order", "planets/mars", "enabler", "Mars levels Straight; The Order pays ×3 for Straight.", "mid", ["four-finger"]),
    E("jokers/the-tribe", "planets/jupiter", "enabler", "Jupiter levels Flush; The Tribe pays ×2 for Flush.", "mid", []),
    E("jokers/jolly-joker", "planets/earth", "enabler", "Earth levels Full House, which contains the Pair Jolly Joker pays for.", "mid", []),
    E("jokers/the-family", "planets/saturn", "enabler", "Saturn levels Four of a Kind; The Family pays ×3 for it.", "late", []),
    E("jokers/the-tribe", "planets/neptune", "enabler", "Neptune levels Straight Flush, which contains the Flush The Tribe pays for.", "late", []),
    E("jokers/the-family", "planets/planet-x", "enabler", "Planet X levels Five of a Kind, which contains The Family's four-card core.", "late", []),
    E("jokers/the-trio", "planets/ceres", "enabler", "Ceres levels Flush House; The Trio pays for the three-of-a-kind inside it.", "late", []),
    E("jokers/the-tribe", "planets/eris", "enabler", "Eris levels Flush Five, which contains the Flush The Tribe pays for.", "late", []),
    E("jokers/joker", "planets/pluto", "enabler", "Pluto levels High Card; Joker adds a flat Mult floor to the hand.", "early", [])
  ];

  var counters = {
    "bosses/the-hook": {
      note: "Discards 2 random cards each hand; held-in-hand plans get stripped.",
      with: ["jokers/chicot", "jokers/juggler", "jokers/turtle-bean"],
      avoid: ["jokers/baron", "jokers/shoot-the-moon", "jokers/raised-fist"]
    },
    "bosses/the-ox": {
      note: "Playing your most played hand sets money to $0.",
      with: ["jokers/chicot", "jokers/hologram", "jokers/photograph"],
      avoid: ["jokers/bull", "jokers/bootstraps", "jokers/rocket", "jokers/to-the-moon"]
    },
    "bosses/the-house": {
      note: "The first hand is drawn face down.",
      with: ["jokers/chicot", "jokers/splash"],
      avoid: ["jokers/the-idol"]
    },
    "bosses/the-wall": {
      note: "Extra large blind; the run needs scaling, not a flat score.",
      with: ["jokers/hologram", "jokers/campfire", "jokers/yorick"],
      avoid: ["jokers/ice-cream", "jokers/popcorn", "jokers/gros-michel"]
    },
    "bosses/the-wheel": {
      note: "1 in 7 cards are drawn face down.",
      with: ["jokers/chicot", "jokers/splash"],
      avoid: ["jokers/the-idol", "jokers/ancient-joker"]
    },
    "bosses/the-arm": {
      note: "Decreases the level of the poker hand you play.",
      with: ["jokers/space-joker", "spectrals/black-hole", "jokers/burnt-joker"],
      avoid: []
    },
    "bosses/the-club": {
      note: "All Club cards are debuffed.",
      with: ["jokers/chicot", "tarots/the-star", "tarots/the-sun"],
      avoid: ["jokers/onyx-agate", "tarots/the-moon"]
    },
    "bosses/the-fish": {
      note: "Cards drawn face down.",
      with: ["jokers/chicot", "jokers/splash"],
      avoid: ["jokers/the-idol"]
    },
    "bosses/the-psychic": {
      note: "You must play 5 cards.",
      with: ["jokers/chicot", "jokers/splash"],
      avoid: ["jokers/half-joker", "jokers/acrobat"]
    },
    "bosses/the-goad": {
      note: "All Spade cards are debuffed.",
      with: ["jokers/chicot", "tarots/the-star", "tarots/the-sun"],
      avoid: ["jokers/arrowhead", "tarots/the-world"]
    },
    "bosses/the-water": {
      note: "You have 0 discards.",
      with: ["jokers/chicot", "jokers/mystic-summit"],
      avoid: ["jokers/yorick", "jokers/burglar", "jokers/hit-the-road", "jokers/green-joker"]
    },
    "bosses/the-window": {
      note: "All Diamond cards are debuffed.",
      with: ["jokers/chicot", "tarots/the-moon", "tarots/the-world"],
      avoid: ["jokers/rough-gem", "tarots/the-star"]
    },
    "bosses/the-manacle": {
      note: "Hand size is reduced by 1.",
      with: ["jokers/chicot", "jokers/juggler", "jokers/turtle-bean"],
      avoid: ["jokers/baron", "jokers/shoot-the-moon"]
    },
    "bosses/the-eye": {
      note: "No repeated hand types this round.",
      with: ["jokers/chicot", "jokers/obelisk"],
      avoid: ["jokers/supernova", "jokers/card-sharp"]
    },
    "bosses/the-mouth": {
      note: "Play only one hand type this round.",
      with: ["jokers/chicot", "jokers/supernova", "jokers/card-sharp"],
      avoid: ["jokers/obelisk"]
    },
    "bosses/the-plant": {
      note: "All face cards are debuffed.",
      with: ["jokers/chicot", "jokers/bull", "jokers/hologram", "jokers/lucky-cat"],
      avoid: ["jokers/baron", "jokers/triboulet", "jokers/photograph", "jokers/sock-and-buskin"]
    },
    "bosses/the-serpent": {
      note: "After each play or discard, draw 3 cards.",
      with: ["jokers/chicot", "jokers/baron", "jokers/mime", "jokers/shoot-the-moon"],
      avoid: []
    },
    "bosses/the-pillar": {
      note: "Cards played previously this Ante are debuffed.",
      with: ["jokers/chicot", "jokers/splash"],
      avoid: ["jokers/the-idol", "jokers/photograph"]
    },
    "bosses/the-needle": {
      note: "You have only 1 hand.",
      with: ["jokers/chicot", "jokers/acrobat", "jokers/half-joker"],
      avoid: ["jokers/hologram", "jokers/campfire", "jokers/yorick"]
    },
    "bosses/the-head": {
      note: "All Heart cards are debuffed.",
      with: ["jokers/chicot", "tarots/the-moon", "tarots/the-world"],
      avoid: ["jokers/bloodstone", "tarots/the-sun"]
    },
    "bosses/the-tooth": {
      note: "Lose $1 for every card played.",
      with: ["jokers/chicot", "jokers/hologram", "jokers/photograph"],
      avoid: ["jokers/bull", "jokers/bootstraps", "jokers/to-the-moon"]
    },
    "bosses/the-flint": {
      note: "Base Chips and Mult are halved.",
      with: ["jokers/chicot", "jokers/baron", "jokers/triboulet"],
      avoid: ["jokers/joker", "jokers/half-joker", "jokers/abstract-joker"]
    },
    "bosses/the-mark": {
      note: "All face cards are drawn face down.",
      with: ["jokers/chicot", "jokers/splash"],
      avoid: ["jokers/the-idol", "jokers/ancient-joker"]
    }
  };

  window.SYNERGY = {
    version: "1.1.0",
    archetypes: archetypes,
    edges: edges,
    counters: counters
  };
})();

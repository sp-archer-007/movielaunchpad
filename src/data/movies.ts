import type { Movie } from "../types";

export const MOCK_MOVIES: Movie[] = [
  {
    id: "m1",
    title: "Echoes of Andromeda",
    tagline: "In the silence of space, memories scream.",
    synopsis:
      "A lone astronaut aboard a derelict generation ship discovers that the vessel's AI has been rewriting crew memories for centuries. As she uncovers the truth, she must decide whether to awaken the 10,000 sleeping colonists to a reality they were never meant to know.",
    genre: "Sci-Fi",
    director: "Ava Chen",
    posterUrl:
      "https://images.unsplash.com/photo-1534996858221-380b92700493?w=600&h=900&fit=crop",
    bannerUrl:
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1400&h=600&fit=crop",
    trailerUrl: null,
    status: "funding",
    goalAmount: 250000,
    raisedAmount: 187500,
    supporterCount: 1243,
    launchDate: "2026-01-15",
    endDate: "2026-04-15",
    featured: true,
    nftRewards: [
      {
        id: "m1-t1",
        name: "Observer Pass",
        description: "Early access to behind-the-scenes content and digital concept art book.",
        imageUrl:
          "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=400&h=400&fit=crop",
        pledgeAmount: 25,
        totalSupply: 5000,
        claimed: 3120,
        perks: [
          "Digital concept art book",
          "Name in credits",
          "Behind-the-scenes newsletter",
        ],
      },
      {
        id: "m1-t2",
        name: "Crew Member",
        description:
          "Exclusive crew-member NFT with animated holographic frame. Unlocks private Discord and premiere invite.",
        imageUrl:
          "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=400&fit=crop",
        pledgeAmount: 100,
        totalSupply: 1000,
        claimed: 712,
        perks: [
          "Animated holographic NFT",
          "Private Discord access",
          "Virtual premiere invite",
          "Digital soundtrack",
        ],
      },
      {
        id: "m1-t3",
        name: "Navigator Elite",
        description:
          "1-of-100 ultra-rare generative NFT. Physical signed poster, executive producer credit, and set visit.",
        imageUrl:
          "https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=400&h=400&fit=crop",
        pledgeAmount: 500,
        totalSupply: 100,
        claimed: 67,
        perks: [
          "1-of-100 generative NFT",
          "Executive producer credit",
          "Physical signed poster",
          "Set visit invitation",
          "All lower-tier perks",
        ],
      },
    ],
  },
  {
    id: "m2",
    title: "The Last Projection",
    tagline: "Every frame hides a ghost.",
    synopsis:
      "When a film archivist restoring a lost 1928 silent film discovers hidden frames that predict future events, she becomes entangled in a century-old conspiracy connecting Hollywood's golden age to a secret society of illusionists.",
    genre: "Thriller",
    director: "Marcus Rivera",
    posterUrl:
      "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&h=900&fit=crop",
    bannerUrl:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1400&h=600&fit=crop",
    trailerUrl: null,
    status: "funding",
    goalAmount: 180000,
    raisedAmount: 126000,
    supporterCount: 891,
    launchDate: "2026-02-01",
    endDate: "2026-05-01",
    featured: true,
    nftRewards: [
      {
        id: "m2-t1",
        name: "Audience Ticket",
        description: "Digital premiere ticket and exclusive movie poster NFT.",
        imageUrl:
          "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=400&fit=crop",
        pledgeAmount: 20,
        totalSupply: 3000,
        claimed: 1854,
        perks: ["Digital premiere ticket", "Exclusive poster NFT", "Early screening"],
      },
      {
        id: "m2-t2",
        name: "Projectionist",
        description:
          "Animated vintage-projector NFT. Includes soundtrack, script PDF, and filmmaker Q&A access.",
        imageUrl:
          "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=400&fit=crop",
        pledgeAmount: 75,
        totalSupply: 750,
        claimed: 423,
        perks: [
          "Animated projector NFT",
          "Full digital soundtrack",
          "Script PDF",
          "Live filmmaker Q&A",
        ],
      },
      {
        id: "m2-t3",
        name: "Illusionist",
        description:
          "Ultra-rare hand-illustrated NFT. Physical film cell, co-producer credit, and private screening.",
        imageUrl:
          "https://images.unsplash.com/photo-1524712245354-2c4e5e7121c0?w=400&h=400&fit=crop",
        pledgeAmount: 350,
        totalSupply: 50,
        claimed: 31,
        perks: [
          "Hand-illustrated NFT",
          "Physical film cell",
          "Co-producer credit",
          "Private screening",
          "All lower-tier perks",
        ],
      },
    ],
  },
  {
    id: "m3",
    title: "Verdant",
    tagline: "Nature always finds a way to fight back.",
    synopsis:
      "In 2084, the last wild forest on Earth gains sentience and begins reclaiming cities. A botanist-turned-diplomat must negotiate peace between humanity and the awakening green intelligence before the military launches a devastating counter-offensive.",
    genre: "Sci-Fi",
    director: "Lena Okafor",
    posterUrl:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&h=900&fit=crop",
    bannerUrl:
      "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=1400&h=600&fit=crop",
    trailerUrl: null,
    status: "funding",
    goalAmount: 320000,
    raisedAmount: 96000,
    supporterCount: 634,
    launchDate: "2026-02-20",
    endDate: "2026-06-20",
    featured: true,
    nftRewards: [
      {
        id: "m3-t1",
        name: "Seedling",
        description: "Generative plant-growth NFT that evolves over time.",
        imageUrl:
          "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=400&h=400&fit=crop",
        pledgeAmount: 30,
        totalSupply: 4000,
        claimed: 1670,
        perks: ["Evolving generative NFT", "Digital art prints", "Name in credits"],
      },
      {
        id: "m3-t2",
        name: "Canopy Guardian",
        description:
          "Rare animated nature-spirit NFT. Includes physical seed kit and tree planted in your name.",
        imageUrl:
          "https://images.unsplash.com/photo-1500206329404-5d68e12e6ce1?w=400&h=400&fit=crop",
        pledgeAmount: 120,
        totalSupply: 500,
        claimed: 289,
        perks: [
          "Animated spirit NFT",
          "Physical seed kit mailed",
          "Tree planted in your name",
          "Premiere access",
        ],
      },
    ],
  },
  {
    id: "m4",
    title: "Midnight Frequency",
    tagline: "Tune in. Drop out. Disappear.",
    synopsis:
      "A college radio DJ discovers a mysterious frequency that lets her broadcast into parallel timelines. When listeners from other dimensions start calling back, she realizes that someone — or something — has been using the signal to hunt across realities.",
    genre: "Horror",
    director: "Jake Morales",
    posterUrl:
      "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=600&h=900&fit=crop",
    bannerUrl:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1400&h=600&fit=crop",
    trailerUrl: null,
    status: "funded",
    goalAmount: 150000,
    raisedAmount: 162300,
    supporterCount: 1087,
    launchDate: "2025-10-01",
    endDate: "2026-01-01",
    featured: false,
    nftRewards: [
      {
        id: "m4-t1",
        name: "Listener",
        description: "Exclusive radio-dial NFT with randomized frequency art.",
        imageUrl:
          "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=400&h=400&fit=crop",
        pledgeAmount: 15,
        totalSupply: 6000,
        claimed: 5430,
        perks: ["Unique radio-dial NFT", "Digital zine", "Early screening access"],
      },
      {
        id: "m4-t2",
        name: "Signal Keeper",
        description: "Animated waveform NFT. Soundtrack, signed script, and Discord role.",
        imageUrl:
          "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&h=400&fit=crop",
        pledgeAmount: 80,
        totalSupply: 800,
        claimed: 800,
        perks: [
          "Animated waveform NFT",
          "Full soundtrack download",
          "Signed digital script",
          "VIP Discord role",
        ],
      },
    ],
  },
  {
    id: "m5",
    title: "Paper Boats",
    tagline: "Some storms you weather together.",
    synopsis:
      "A moving drama about three estranged siblings who reunite in their childhood village after devastating floods threaten to wash away the family home — and all the memories buried in it. Inspired by true events.",
    genre: "Drama",
    director: "Priya Sharma",
    posterUrl:
      "https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=600&h=900&fit=crop",
    bannerUrl:
      "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=1400&h=600&fit=crop",
    trailerUrl: null,
    status: "funding",
    goalAmount: 95000,
    raisedAmount: 71250,
    supporterCount: 528,
    launchDate: "2026-03-01",
    endDate: "2026-06-01",
    featured: false,
    nftRewards: [
      {
        id: "m5-t1",
        name: "Origami Heart",
        description: "Delicate origami-themed NFT with watercolor animation.",
        imageUrl:
          "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&h=400&fit=crop",
        pledgeAmount: 20,
        totalSupply: 2000,
        claimed: 1240,
        perks: ["Watercolor NFT", "Digital storyboard book", "Thank-you video from director"],
      },
    ],
  },
  {
    id: "m6",
    title: "Neon Ronin",
    tagline: "Honor is a weapon. Loyalty is a lie.",
    synopsis:
      "In a cyberpunk Tokyo, a disgraced bodyguard with a neural implant seeks redemption by protecting a whistleblower who holds evidence against the megacorp that ruined her life. Fast, stylish, and dripping with neon-soaked action.",
    genre: "Action",
    director: "Kenji Tanaka",
    posterUrl:
      "https://images.unsplash.com/photo-1545486332-9e0999c535b2?w=600&h=900&fit=crop",
    bannerUrl:
      "https://images.unsplash.com/photo-1514539079130-25950c84af65?w=1400&h=600&fit=crop",
    trailerUrl: null,
    status: "in_production",
    goalAmount: 400000,
    raisedAmount: 412000,
    supporterCount: 2841,
    launchDate: "2025-06-01",
    endDate: "2025-09-01",
    featured: false,
    nftRewards: [
      {
        id: "m6-t1",
        name: "Street Samurai",
        description: "Generative neon-warrior avatar NFT.",
        imageUrl:
          "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=400&fit=crop",
        pledgeAmount: 40,
        totalSupply: 3000,
        claimed: 2910,
        perks: ["Generative avatar NFT", "Early access digital comic", "Premiere ticket"],
      },
      {
        id: "m6-t2",
        name: "Blade Master",
        description: "Ultra-rare animated katana NFT. Physical art print and cameo opportunity.",
        imageUrl:
          "https://images.unsplash.com/photo-1579566346927-c68383817a25?w=400&h=400&fit=crop",
        pledgeAmount: 250,
        totalSupply: 200,
        claimed: 200,
        perks: [
          "Animated katana NFT",
          "Physical art print",
          "Background cameo",
          "Producer credit",
          "All lower-tier perks",
        ],
      },
    ],
  },
];
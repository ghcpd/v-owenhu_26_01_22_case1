/**
 * Mock data for GameVault application
 * Contains equipment, users, reviews, and comments with proper typing
 */

import type {
  Equipment,
  UserProfile,
  Review,
  Comment,
  BuildGuide,
} from '@/types';

// Mock Users - 5 profiles with different titles
export const mockUsers: UserProfile[] = [
  {
    id: 'user-001',
    username: 'dragonslayer99',
    displayName: 'DragonSlayer99',
    title: 'Grandmaster Crafter',
    avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=dragonslayer99',
    bannerImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&h=300&fit=crop',
    bio: 'Master crafter with 15 years of experience across all major MMOs. Specializing in legendary weapon creation and optimization guides.',
    stats: {
      itemsDiscovered: 1247,
      topBuildsCreated: 89,
      communityReputation: 15420,
      followersCount: 3241,
      followingCount: 156,
    },
    joinedAt: '2020-03-15T10:30:00Z',
    isVerified: true,
  },
  {
    id: 'user-002',
    username: 'theorymaster',
    displayName: 'TheoryMaster',
    title: 'Theorycrafter',
    avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=theorymaster',
    bannerImage: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=1200&h=300&fit=crop',
    bio: 'Numbers don\'t lie. I break down every stat, calculate every DPS, and find the hidden mechanics that make builds truly shine.',
    stats: {
      itemsDiscovered: 856,
      topBuildsCreated: 234,
      communityReputation: 28750,
      followersCount: 8924,
      followingCount: 89,
    },
    joinedAt: '2019-11-20T14:45:00Z',
    isVerified: true,
  },
  {
    id: 'user-003',
    username: 'lorekeeper_aria',
    displayName: 'Aria the Lorekeeper',
    title: 'Lore Keeper',
    avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=lorekeeper',
    bannerImage: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&h=300&fit=crop',
    bio: 'Every item has a story. I document the rich histories and hidden narratives behind gaming\'s most iconic equipment.',
    stats: {
      itemsDiscovered: 2103,
      topBuildsCreated: 45,
      communityReputation: 12890,
      followersCount: 4521,
      followingCount: 234,
    },
    joinedAt: '2021-01-08T09:15:00Z',
    isVerified: true,
  },
  {
    id: 'user-004',
    username: 'item_hunter_max',
    displayName: 'MaxHunter',
    title: 'Item Hunter',
    avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=maxhunter',
    bannerImage: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1200&h=300&fit=crop',
    bio: 'If it exists in a game, I\'ve found it. Rare drop specialist and completionist extraordinaire.',
    stats: {
      itemsDiscovered: 4567,
      topBuildsCreated: 23,
      communityReputation: 9870,
      followersCount: 2156,
      followingCount: 445,
    },
    joinedAt: '2022-05-12T16:20:00Z',
    isVerified: false,
  },
  {
    id: 'user-005',
    username: 'newbie_adventurer',
    displayName: 'AdventureAwaits',
    title: 'Rookie Adventurer',
    avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=newbie',
    bannerImage: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200&h=300&fit=crop',
    bio: 'Just started my journey! Learning the ropes and excited to discover amazing gear.',
    stats: {
      itemsDiscovered: 45,
      topBuildsCreated: 2,
      communityReputation: 120,
      followersCount: 15,
      followingCount: 78,
    },
    joinedAt: '2025-01-05T11:00:00Z',
    isVerified: false,
  },
];

// Mock Equipment - 10+ items across different categories
export const mockEquipment: Equipment[] = [
  // Fantasy Items
  {
    id: 'eq-001',
    name: 'Dragonbane Greatsword',
    rarity: 'Legendary',
    type: 'Weapon',
    genre: 'Fantasy',
    element: 'Fire',
    levelRequirement: 60,
    classRequirement: ['Warrior', 'Paladin'],
    description: 'A massive two-handed sword forged in dragonfire, capable of slaying even the mightiest wyrms.',
    lore: `## The Legend of Dragonbane

In the Age of Dragons, when fire rained from the skies and mortals lived in fear, a lone blacksmith named Aldric dared to challenge the great wyrm Infernus.

### The Forging

Using scales from a fallen dragon and metal quenched in the beast's own blood, Aldric created a weapon of unprecedented power. The sword glows with an inner fire, its edge never dulling, its flames never dying.

### Known Bearers

- **Sir Galahad the Dragonslayer** - First wielder, slew 17 dragons
- **Queen Elara of the Northern Realms** - Defended her kingdom for 40 years
- **The Unnamed Hero** - Current bearer, identity unknown

> "When you hold Dragonbane, you don't just carry a sword. You carry the hopes of every soul who ever feared the dragons' wrath."
> — Chronicles of the Dragon Wars`,
    usageGuide: `## Optimal Build Guide

### Recommended Stats
- **Strength**: 150+
- **Fire Resistance**: 80%+ (required for wielding)
- **Critical Hit**: 25%+

### Skill Rotation
1. **Dragon's Fury** - Opening strike, 300% weapon damage
2. **Flame Sweep** - AoE clear, hits up to 8 targets
3. **Inferno Slash** - Execute ability below 30% HP

### Synergies
- Pairs excellently with **Ember's Heart Amulet**
- Use with **Flame Dancer's Boots** for movement speed after kills
- Stack fire damage with **Pyroclasm Ring**

### Tips
- The sword's passive heals 5% HP on dragon-type kills
- Active ability has 60s cooldown, save for boss phases
- Fire damage increased by 50% during night phases`,
    stats: {
      attack: 450,
      criticalChance: 15,
      criticalDamage: 200,
      elementalDamage: 120,
      speed: -5,
    },
    thumbnail: 'https://images.unsplash.com/photo-1589656966895-2f33e7653819?w=200&h=200&fit=crop',
    upvotes: 2847,
    downvotes: 89,
    commentCount: 342,
    createdAt: '2024-06-15T10:30:00Z',
    updatedAt: '2025-01-10T15:45:00Z',
    isTrending: true,
    isNew: false,
    isMetaBuild: true,
  },
  {
    id: 'eq-002',
    name: 'Frostweave Robes',
    rarity: 'Epic',
    type: 'Armor',
    genre: 'Fantasy',
    element: 'Ice',
    levelRequirement: 45,
    classRequirement: ['Mage', 'Necromancer'],
    description: 'Elegant robes woven from enchanted ice crystals that never melt, providing unparalleled magical protection.',
    lore: `## The Frozen Loom

These robes were created by the Ice Witch of the Northern Spire, using a loom made entirely of eternal ice.

### Properties
- Self-repairing when exposed to cold
- Reduces casting time of ice spells by 20%
- Grants immunity to freezing effects`,
    usageGuide: `## Mage Build Optimization

### Best Use Cases
- **Ice Mage builds** - Core item, don't skip
- **Frost/Fire hybrid** - Works but suboptimal

### Stat Priority
1. Intelligence (max)
2. Mana Regeneration
3. Cooldown Reduction`,
    stats: {
      defense: 180,
      mana: 350,
      resistance: 45,
      criticalChance: 8,
    },
    thumbnail: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=200&h=200&fit=crop',
    upvotes: 1523,
    downvotes: 67,
    commentCount: 189,
    createdAt: '2024-08-20T14:20:00Z',
    updatedAt: '2025-01-08T09:30:00Z',
    isTrending: true,
    isNew: false,
    isMetaBuild: false,
  },
  {
    id: 'eq-003',
    name: 'Shadow Dancer\'s Cloak',
    rarity: 'Rare',
    type: 'Armor',
    genre: 'Fantasy',
    element: 'Dark',
    levelRequirement: 35,
    classRequirement: ['Rogue', 'Ranger'],
    description: 'A midnight-black cloak that seems to absorb light itself, granting enhanced stealth capabilities.',
    lore: `## Woven in Darkness

Created by the Assassin's Guild during the Shadow Wars, this cloak has been passed down through generations of master thieves.`,
    usageGuide: `## Stealth Build Guide

Perfect for assassination builds. Stack with other dark damage items for maximum burst.`,
    stats: {
      defense: 95,
      speed: 25,
      criticalChance: 12,
      criticalDamage: 50,
    },
    thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
    upvotes: 892,
    downvotes: 34,
    commentCount: 98,
    createdAt: '2024-10-05T11:15:00Z',
    updatedAt: '2025-01-05T18:20:00Z',
    isTrending: false,
    isNew: false,
    isMetaBuild: true,
  },
  // Sci-Fi Items
  {
    id: 'eq-004',
    name: 'Quantum Phase Rifle',
    rarity: 'Legendary',
    type: 'Weapon',
    genre: 'Sci-Fi',
    element: 'Void',
    levelRequirement: 55,
    classRequirement: ['Ranger', 'Engineer'],
    description: 'An advanced energy weapon that fires projectiles through quantum tunnels, bypassing all conventional shields.',
    lore: `## Technology Beyond Comprehension

Developed by the Quantum Research Division of the Galactic Federation, this rifle represents the pinnacle of energy weapon technology.

### Quantum Tunneling Mechanism
The rifle doesn't fire projectiles in the traditional sense. Instead, it creates a quantum bridge between the barrel and the target, instantaneously transferring destructive energy across any distance within range.

### Historical Significance
- First deployed during the Void Wars of 2847
- Only 12 units were ever manufactured
- Each rifle is bonded to its user at the quantum level`,
    usageGuide: `## Combat Optimization

### Firing Modes
1. **Standard Shot** - 100% damage, no charge time
2. **Overcharge** - 350% damage, 2s charge
3. **Quantum Barrage** - 50% damage x 8 hits, 10s cooldown

### Build Synergies
- Combine with **Neural Interface Helmet** for auto-aim
- Use **Quantum Stabilizers** to reduce charge time
- Stack with **Void Energy Cells** for +30% damage`,
    stats: {
      attack: 380,
      criticalChance: 22,
      criticalDamage: 180,
      speed: 10,
    },
    thumbnail: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=200&h=200&fit=crop',
    upvotes: 3156,
    downvotes: 142,
    commentCount: 445,
    createdAt: '2024-04-10T08:45:00Z',
    updatedAt: '2025-01-12T12:00:00Z',
    isTrending: true,
    isNew: false,
    isMetaBuild: true,
  },
  {
    id: 'eq-005',
    name: 'Nanoweave Combat Suit',
    rarity: 'Epic',
    type: 'Armor',
    genre: 'Sci-Fi',
    element: 'Physical',
    levelRequirement: 50,
    classRequirement: ['Warrior', 'Engineer', 'Ranger'],
    description: 'A full-body suit constructed from billions of nanobots that adapt to incoming damage in real-time.',
    lore: `## Adaptive Defense Technology

The suit constantly analyzes incoming attacks and restructures its molecular composition to provide optimal protection.`,
    usageGuide: `## Defensive Build

Best for tanks and frontline fighters. The adaptive resistance makes it versatile against all damage types.`,
    stats: {
      defense: 320,
      health: 500,
      resistance: 35,
      speed: -3,
    },
    thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=200&h=200&fit=crop',
    upvotes: 1876,
    downvotes: 98,
    commentCount: 234,
    createdAt: '2024-07-22T16:30:00Z',
    updatedAt: '2025-01-09T14:15:00Z',
    isTrending: false,
    isNew: false,
    isMetaBuild: false,
  },
  // Cyberpunk Items
  {
    id: 'eq-006',
    name: 'Neural Override Implant',
    rarity: 'Legendary',
    type: 'Accessory',
    genre: 'Cyberpunk',
    element: 'Lightning',
    levelRequirement: 65,
    classRequirement: ['Hacker', 'Rogue'],
    description: 'A cutting-edge brain implant that allows direct neural hacking of electronic systems and enemy cyborgs.',
    lore: `## The Ultimate Hack

Developed in the shadows of Neo-Tokyo's underground labs, this implant represents the fusion of human consciousness with machine code.

### Capabilities
- Instant system infiltration
- Memory manipulation
- Electronic device control
- Enemy robot conversion

### Warnings
*Side effects may include: digital hallucinations, temporary personality fragmentation, and the occasional desire to speak in binary.*`,
    usageGuide: `## Hacker Build Essentials

### Key Abilities
1. **System Breach** - Disable enemy tech for 5s
2. **Neural Hijack** - Control enemy robot for 10s
3. **Data Spike** - Pure damage, scales with Intelligence

### Combo Potential
Chain System Breach into Neural Hijack for devastating crowd control.`,
    stats: {
      attack: 200,
      mana: 400,
      criticalChance: 18,
      speed: 15,
    },
    thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=200&h=200&fit=crop',
    upvotes: 2234,
    downvotes: 156,
    commentCount: 378,
    createdAt: '2024-09-01T20:00:00Z',
    updatedAt: '2025-01-11T10:30:00Z',
    isTrending: true,
    isNew: false,
    isMetaBuild: true,
  },
  {
    id: 'eq-007',
    name: 'Holographic Decoy Generator',
    rarity: 'Rare',
    type: 'Accessory',
    genre: 'Cyberpunk',
    element: 'Light',
    levelRequirement: 40,
    classRequirement: ['Rogue', 'Ranger', 'Hacker'],
    description: 'Projects convincing holographic copies of the user to confuse enemies and escape danger.',
    lore: `## Smoke and Mirrors 2.0

When running isn't fast enough, leave a copy of yourself behind. Works 60% of the time, every time.`,
    usageGuide: `## Escape and Evasion

Deploy when outnumbered. The decoy attracts aggro for 5 seconds, giving you time to reposition or flee.`,
    stats: {
      defense: 50,
      speed: 30,
      luck: 25,
    },
    thumbnail: 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=200&h=200&fit=crop',
    upvotes: 743,
    downvotes: 45,
    commentCount: 112,
    createdAt: '2024-11-15T13:45:00Z',
    updatedAt: '2025-01-07T16:00:00Z',
    isTrending: false,
    isNew: true,
    isMetaBuild: false,
  },
  // Consumables
  {
    id: 'eq-008',
    name: 'Phoenix Feather Elixir',
    rarity: 'Epic',
    type: 'Consumable',
    genre: 'Fantasy',
    element: 'Fire',
    levelRequirement: 30,
    classRequirement: ['Warrior', 'Mage', 'Paladin', 'Rogue', 'Ranger', 'Necromancer'],
    description: 'A legendary potion that grants a second chance at life, automatically reviving the user upon death.',
    lore: `## Bottled Resurrection

Crafted from genuine phoenix feathers dissolved in liquid starlight, this elixir defies death itself.`,
    usageGuide: `## Emergency Use Only

Save for boss fights or PvP encounters. The 30-minute cooldown means you only get one shot.`,
    stats: {
      health: 1000,
    },
    thumbnail: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=200&h=200&fit=crop',
    upvotes: 1456,
    downvotes: 23,
    commentCount: 167,
    createdAt: '2024-12-01T09:00:00Z',
    updatedAt: '2025-01-10T08:00:00Z',
    isTrending: false,
    isNew: true,
    isMetaBuild: false,
  },
  {
    id: 'eq-009',
    name: 'Void Crystal Shard',
    rarity: 'Uncommon',
    type: 'Consumable',
    genre: 'Sci-Fi',
    element: 'Void',
    levelRequirement: 20,
    classRequirement: ['Mage', 'Necromancer', 'Hacker'],
    description: 'A fragment of crystallized void energy that temporarily boosts magical abilities.',
    lore: `## Fragments of Nothing

Harvested from the spaces between dimensions, these crystals contain pure potential energy.`,
    usageGuide: `## Mana Battery

Use before extended casting sessions. Grants +50% mana regeneration for 10 minutes.`,
    stats: {
      mana: 200,
      elementalDamage: 30,
    },
    thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=200&h=200&fit=crop',
    upvotes: 234,
    downvotes: 12,
    commentCount: 45,
    createdAt: '2025-01-02T12:30:00Z',
    updatedAt: '2025-01-12T11:00:00Z',
    isTrending: false,
    isNew: true,
    isMetaBuild: false,
  },
  {
    id: 'eq-010',
    name: 'Chrono-Stabilizer Band',
    rarity: 'Common',
    type: 'Accessory',
    genre: 'Sci-Fi',
    element: 'Physical',
    levelRequirement: 10,
    classRequirement: ['Warrior', 'Mage', 'Paladin', 'Rogue', 'Ranger', 'Necromancer', 'Engineer', 'Hacker'],
    description: 'A basic wristband that provides minor protection against time manipulation effects.',
    lore: `## Standard Issue

Given to all recruits in the Temporal Corps. Nothing fancy, but it keeps you from getting unstuck in time.`,
    usageGuide: `## Starter Gear

Useful early game when facing temporal enemies. Replace once you find better accessories.`,
    stats: {
      defense: 25,
      resistance: 10,
    },
    thumbnail: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop',
    upvotes: 89,
    downvotes: 5,
    commentCount: 23,
    createdAt: '2025-01-10T15:00:00Z',
    updatedAt: '2025-01-12T10:00:00Z',
    isTrending: false,
    isNew: true,
    isMetaBuild: false,
  },
  // Additional items for variety
  {
    id: 'eq-011',
    name: 'Stormcaller\'s Staff',
    rarity: 'Legendary',
    type: 'Weapon',
    genre: 'Fantasy',
    element: 'Lightning',
    levelRequirement: 58,
    classRequirement: ['Mage'],
    description: 'An ancient staff crackling with barely contained lightning, said to have been wielded by the Storm God himself.',
    lore: `## Heaven's Wrath

When the Storm God fell in the Divine War, his weapon was scattered across the realm. Reassembled by the Archmage Volstrom, it retains a fraction of its godly power.`,
    usageGuide: `## Lightning Mage Core

Essential for any lightning build. The chain lightning passive alone makes it worth equipping.`,
    stats: {
      attack: 320,
      mana: 250,
      criticalChance: 20,
      elementalDamage: 150,
    },
    thumbnail: 'https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?w=200&h=200&fit=crop',
    upvotes: 1987,
    downvotes: 76,
    commentCount: 289,
    createdAt: '2024-05-20T14:00:00Z',
    updatedAt: '2025-01-08T17:30:00Z',
    isTrending: false,
    isNew: false,
    isMetaBuild: true,
  },
  {
    id: 'eq-012',
    name: 'Bloodmoon Dagger',
    rarity: 'Epic',
    type: 'Weapon',
    genre: 'Fantasy',
    element: 'Dark',
    levelRequirement: 42,
    classRequirement: ['Rogue', 'Necromancer'],
    description: 'A cursed blade that grows stronger with each life it claims, glowing crimson under the moonlight.',
    lore: `## The Crimson Curse

Forged during a blood moon eclipse, this dagger thirsts for souls. Each kill empowers its wielder but erodes their humanity.`,
    usageGuide: `## Assassination Build

Stack kills to maximize damage. The life steal makes solo content trivial.`,
    stats: {
      attack: 280,
      criticalChance: 25,
      criticalDamage: 150,
      speed: 20,
    },
    thumbnail: 'https://images.unsplash.com/photo-1569242840510-9fe6f0112cee?w=200&h=200&fit=crop',
    upvotes: 1234,
    downvotes: 89,
    commentCount: 178,
    createdAt: '2024-08-08T19:20:00Z',
    updatedAt: '2025-01-06T13:45:00Z',
    isTrending: true,
    isNew: false,
    isMetaBuild: false,
  },
];

// Mock Reviews - 3-5 per popular item
export const mockReviews: Review[] = [
  // Reviews for Dragonbane Greatsword
  {
    id: 'review-001',
    equipmentId: 'eq-001',
    userId: 'user-002',
    user: mockUsers[1],
    title: 'Best-in-slot for Dragon Raids',
    content: `## Comprehensive Analysis

After extensive testing across 50+ dragon encounters, I can confirm this is the absolute best weapon for dragon content.

### Damage Breakdown
- Base damage: 450
- Fire bonus vs dragons: +75%
- Passive heal on kill: 5% max HP

### Conclusion
**Rating: 5/5** - If you're serious about dragon content, this is non-negotiable.`,
    rating: 5,
    upvotes: 456,
    downvotes: 12,
    createdAt: '2024-12-15T10:00:00Z',
    updatedAt: '2025-01-10T08:30:00Z',
  },
  {
    id: 'review-002',
    equipmentId: 'eq-001',
    userId: 'user-003',
    user: mockUsers[2],
    title: 'The Lore is Incredible',
    content: `As a lore enthusiast, I have to give props to the writers. The backstory of Aldric and the dragon Infernus is beautifully crafted.

The item feels legendary not just in stats, but in narrative weight. Every swing carries the weight of history.`,
    rating: 5,
    upvotes: 234,
    downvotes: 8,
    createdAt: '2024-11-20T14:30:00Z',
    updatedAt: '2024-11-20T14:30:00Z',
  },
  {
    id: 'review-003',
    equipmentId: 'eq-001',
    userId: 'user-004',
    user: mockUsers[3],
    title: 'Took 3 months to farm, worth it',
    content: `The drop rate is brutal (0.5% from Infernus), but once you have it, everything changes.

Pro tip: Farm on Tuesdays when the dragon spawn rate is increased.`,
    rating: 4,
    upvotes: 189,
    downvotes: 23,
    createdAt: '2024-10-05T16:45:00Z',
    updatedAt: '2024-10-05T16:45:00Z',
  },
  // Reviews for Quantum Phase Rifle
  {
    id: 'review-004',
    equipmentId: 'eq-004',
    userId: 'user-002',
    user: mockUsers[1],
    title: 'Breaks the meta wide open',
    content: `## Meta Analysis

The shield penetration alone makes this weapon game-changing. In PvP, shield tanks simply cannot counter you.

### Key Stats
- 100% shield bypass
- 22% crit chance (insane for a rifle)
- Quantum Barrage does 400% total damage

This is a must-have for competitive play.`,
    rating: 5,
    upvotes: 567,
    downvotes: 34,
    createdAt: '2024-09-10T11:20:00Z',
    updatedAt: '2025-01-05T15:00:00Z',
  },
  {
    id: 'review-005',
    equipmentId: 'eq-004',
    userId: 'user-001',
    user: mockUsers[0],
    title: 'Crafting Guide for Quantum Cores',
    content: `If you're trying to craft this, here's what you need:

1. **Quantum Cores x5** - Drop from Void Rifts
2. **Stabilized Neutronium** - Mined in asteroid belts
3. **Phase Crystal** - Rare drop from Phase Spiders

Total craft time: ~2 weeks of dedicated farming.`,
    rating: 4,
    upvotes: 345,
    downvotes: 12,
    createdAt: '2024-08-25T09:00:00Z',
    updatedAt: '2024-08-25T09:00:00Z',
  },
  // Reviews for Neural Override Implant
  {
    id: 'review-006',
    equipmentId: 'eq-006',
    userId: 'user-002',
    user: mockUsers[1],
    title: 'Hacker Class is Now S-Tier',
    content: `This single item elevated Hackers from B-tier to the absolute top. The crowd control is unmatched.

Neural Hijack on a tank robot? That's a 10-second death sentence for the enemy team.`,
    rating: 5,
    upvotes: 423,
    downvotes: 67,
    createdAt: '2024-10-20T18:30:00Z',
    updatedAt: '2025-01-02T12:00:00Z',
  },
  {
    id: 'review-007',
    equipmentId: 'eq-006',
    userId: 'user-005',
    user: mockUsers[4],
    title: 'Confusing for new players',
    content: `As a newbie, I found this item really hard to use effectively. The abilities have long cooldowns and require precise timing.

Would recommend for experienced players only.`,
    rating: 3,
    upvotes: 89,
    downvotes: 45,
    createdAt: '2025-01-08T20:15:00Z',
    updatedAt: '2025-01-08T20:15:00Z',
  },
];

// Mock Comments with nested structure
export const mockComments: Comment[] = [
  {
    id: 'comment-001',
    equipmentId: 'eq-001',
    userId: 'user-001',
    user: mockUsers[0],
    content: 'Just got this to drop! Any tips for maximizing DPS with it?',
    upvotes: 45,
    downvotes: 2,
    createdAt: '2025-01-10T14:30:00Z',
    parentId: null,
    replies: [
      {
        id: 'comment-002',
        equipmentId: 'eq-001',
        userId: 'user-002',
        user: mockUsers[1],
        content: 'Stack fire damage and use Dragon\'s Fury as your opener. The bonus damage on first hit is massive.',
        upvotes: 67,
        downvotes: 1,
        createdAt: '2025-01-10T15:00:00Z',
        parentId: 'comment-001',
        replies: [],
      },
      {
        id: 'comment-003',
        equipmentId: 'eq-001',
        userId: 'user-003',
        user: mockUsers[2],
        content: 'Don\'t forget about the night-time bonus! Fire damage is increased 50% at night.',
        upvotes: 34,
        downvotes: 0,
        createdAt: '2025-01-10T15:30:00Z',
        parentId: 'comment-001',
        replies: [],
      },
    ],
  },
  {
    id: 'comment-004',
    equipmentId: 'eq-001',
    userId: 'user-004',
    user: mockUsers[3],
    content: 'Is this better than the Frostbrand for general content?',
    upvotes: 23,
    downvotes: 5,
    createdAt: '2025-01-09T11:00:00Z',
    parentId: null,
    replies: [
      {
        id: 'comment-005',
        equipmentId: 'eq-001',
        userId: 'user-002',
        user: mockUsers[1],
        content: 'Frostbrand is better for trash mobs, but Dragonbane crushes single-target bosses.',
        upvotes: 56,
        downvotes: 3,
        createdAt: '2025-01-09T12:15:00Z',
        parentId: 'comment-004',
        replies: [],
      },
    ],
  },
  {
    id: 'comment-006',
    equipmentId: 'eq-004',
    userId: 'user-005',
    user: mockUsers[4],
    content: 'How do I even get the Quantum Cores to craft this? Been farming for weeks!',
    upvotes: 12,
    downvotes: 0,
    createdAt: '2025-01-11T09:45:00Z',
    parentId: null,
    replies: [
      {
        id: 'comment-007',
        equipmentId: 'eq-004',
        userId: 'user-001',
        user: mockUsers[0],
        content: 'Void Rifts in the Quantum Zone. They spawn every 2 hours. Bring a full party!',
        upvotes: 28,
        downvotes: 0,
        createdAt: '2025-01-11T10:30:00Z',
        parentId: 'comment-006',
        replies: [],
      },
    ],
  },
];

// Mock Build Guides
export const mockBuildGuides: BuildGuide[] = [
  {
    id: 'build-001',
    userId: 'user-002',
    title: 'Ultimate Dragon Slayer Build',
    description: 'The definitive build for conquering all dragon content',
    content: `## Dragon Slayer Build Guide

### Overview
This build focuses on maximizing fire damage and survivability against dragon-type enemies.

### Core Equipment
1. **Dragonbane Greatsword** - Your main weapon
2. **Flame Dancer's Boots** - Movement speed on kills
3. **Pyroclasm Ring** - +30% fire damage

### Stat Priority
1. Strength (150+)
2. Fire Resistance (80%+)
3. Critical Hit (25%+)
4. Health (10,000+)

### Rotation
1. Dragon's Fury (opener)
2. Flame Sweep (AoE)
3. Basic attacks x3
4. Inferno Slash (execute)`,
    equipmentIds: ['eq-001', 'eq-008'],
    upvotes: 1234,
    downvotes: 45,
    createdAt: '2024-11-15T10:00:00Z',
    updatedAt: '2025-01-10T12:00:00Z',
  },
  {
    id: 'build-002',
    userId: 'user-002',
    title: 'Quantum Sniper - PvP Meta',
    description: 'One-shot anything with this glass cannon build',
    content: `## Quantum Sniper Build

### Warning
This build has zero survivability. You either kill them first or die trying.

### Equipment
1. **Quantum Phase Rifle** - Core weapon
2. **Neural Interface Helmet** - Auto-aim
3. **Void Energy Cells** - +30% damage

### Playstyle
Stay at maximum range. Use Overcharge for guaranteed one-shots on squishy targets.`,
    equipmentIds: ['eq-004'],
    upvotes: 876,
    downvotes: 123,
    createdAt: '2024-10-20T15:30:00Z',
    updatedAt: '2025-01-08T09:00:00Z',
  },
];

// Helper function to get equipment by ID
export function getEquipmentById(id: string): Equipment | undefined {
  return mockEquipment.find((eq) => eq.id === id);
}

// Helper function to get user by ID
export function getUserById(id: string): UserProfile | undefined {
  return mockUsers.find((user) => user.id === id);
}

// Helper function to get reviews by equipment ID
export function getReviewsByEquipmentId(equipmentId: string): Review[] {
  return mockReviews.filter((review) => review.equipmentId === equipmentId);
}

// Helper function to get comments by equipment ID
export function getCommentsByEquipmentId(equipmentId: string): Comment[] {
  return mockComments.filter((comment) => comment.equipmentId === equipmentId);
}

// Helper function to get user by username
export function getUserByUsername(username: string): UserProfile | undefined {
  return mockUsers.find((user) => user.username === username);
}

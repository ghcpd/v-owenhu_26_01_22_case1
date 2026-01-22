# GameVault - Ultimate Equipment & Lore Database

A comprehensive gaming encyclopedia and equipment management system built with React 18, TypeScript, and modern web technologies. GameVault serves as a central hub for players to discover item statistics, compare legendary gear, share optimal character builds, and manage virtual inventories across multiple game genres (RPGs, MMOs, etc.).

![GameVault Preview](https://via.placeholder.com/800x400/6366f1/ffffff?text=GameVault+-+Equipment+Database)

## 🎮 Features

### 1. Discovery Feed / Homepage (/)
- **Infinite scroll feed** with navigation tabs (Trending Items, New Gear, Meta Builds)
- Feed items display item/build title, truncated description, stat summary, thumbnail
- Community rating and comment counts
- Tab switching filters items without page refresh

### 2. Equipment Detail Page (/equipment/:id)
- **Detailed equipment header** with item name, rarity level (Common to Legendary), and type
- Action buttons: Add to Collection, Share Build
- **Community review list** sortable by Rating or Date
- Rich text/Markdown support for "Lore" and "Usage Guides"
- **Floating rating bar** with optimistic UI updates
- Expandable lore sections with smooth CSS transitions

### 3. Search & Filter Page (/search?q=keyword)
- **Deep filters**: By Rarity, By Element, By Level Requirement, By Class
- **Sorting options**: Highest Stats, Most Recent, Most Popular
- Keyword highlighting in search results
- Active filter badges with quick removal

### 4. Player Profile / Inventory Page (/profile/:username)
- Custom banner, player avatar, bio, and gaming stats
- Stats: Items Discovered, Top Builds Created, Community Reputation
- **Content tabs**: My Inventory, Saved Gear, Published Guides, Followed Creators

### 5. Global Functionality
- **Interactive rating system** with upvote/downvote buttons
  - Mutually exclusive states
  - Clicking again removes the vote
  - Optimistic UI updates
- **Build Creator modal** with Markdown editor
- **Sticky top navbar** with integrated category menu
- **Expandable search bar** on focus with instant suggestions

## 🛠️ Technical Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI Framework |
| TypeScript | Type Safety (strict mode, no `any`) |
| Vite | Build Tool |
| Tailwind CSS | Styling |
| Lucide React | Icons |
| shadcn/ui | Component Library |
| Zustand | State Management |
| React Router v6 | Routing |
| React Markdown | Markdown Rendering |

## 📱 Responsive Design

### Mobile (< 768px)
- Bottom navigation bar (Home, Database, Search, Profile)
- Sidebars hidden/collapsed into drawer
- Simplified icon-only rating bar

### Desktop (> 1024px)
- Fixed width container (~1000px)
- Two-column layout (70% main content / 30% stats/trending)
- Floating "Back to Top" button

## 🎯 Key Implementation Details

### Optimistic Rating Update

The rating system uses Zustand for state management with optimistic UI updates:

```typescript
// When user clicks vote, UI updates immediately
const handleVote = (voteType: 'upvote' | 'downvote') => {
  // 1. Get current state
  const currentState = getVoteState(itemId);
  
  // 2. Calculate new state based on rules:
  //    - Same vote type → Remove vote
  //    - No vote → Add vote
  //    - Different vote → Switch vote
  const { newState, adjustment } = handleVoteTransition(currentState, voteType);
  
  // 3. Update store immediately (optimistic)
  set({
    votes: { ...state.votes, [itemId]: newState },
    voteAdjustments: { ...state.voteAdjustments, [itemId]: adjustment }
  });
  
  // 4. Display adjusted vote counts
  const adjustedUpvotes = originalUpvotes + adjustment.upvotes;
  const adjustedDownvotes = originalDownvotes + adjustment.downvotes;
};
```

### Dynamic Equipment Filtering

The search page implements real-time filtering with multiple criteria:

```typescript
const filteredEquipment = useMemo(() => {
  let result = [...mockEquipment];
  
  // 1. Text search (name, description, type, element)
  if (searchQuery) {
    result = result.filter(eq => 
      eq.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }
  
  // 2. Multi-select filters (rarity, element, class, type, genre)
  if (selectedRarities.length > 0) {
    result = result.filter(eq => selectedRarities.includes(eq.rarity));
  }
  
  // 3. Range filter (level requirement)
  result = result.filter(eq => 
    eq.levelRequirement >= levelRange[0] &&
    eq.levelRequirement <= levelRange[1]
  );
  
  // 4. Sort by selected option
  switch (sortBy) {
    case 'highest-stats':
      result.sort((a, b) => calculateTotalStats(b.stats) - calculateTotalStats(a.stats));
      break;
    // ...
  }
  
  return result;
}, [searchQuery, selectedRarities, /* ...other dependencies */]);
```

## 📦 Mock Data Structure

All data is strongly typed with no implicit `any`:

```typescript
type Rarity = 'Common' | 'Uncommon' | 'Rare' | 'Epic' | 'Legendary';
type EquipmentType = 'Weapon' | 'Armor' | 'Accessory' | 'Consumable';
type GameGenre = 'Fantasy' | 'Sci-Fi' | 'Cyberpunk' | 'Post-Apocalyptic';
type ElementType = 'Fire' | 'Ice' | 'Lightning' | 'Nature' | 'Dark' | 'Light' | 'Physical' | 'Void';

interface Equipment {
  id: string;
  name: string;
  rarity: Rarity;
  type: EquipmentType;
  genre: GameGenre;
  element: ElementType;
  // ... strongly typed throughout
}
```

### Mock Data Includes:
- **10+ Equipment items** across Fantasy, Sci-Fi, and Cyberpunk genres
- **5 User profiles** with different titles (Grandmaster Crafter, Theorycrafter, etc.)
- **3-5 Reviews per popular item** with ratings and detailed content
- **Two-level nested comments** for community discussions

## 🚀 Getting Started

### Prerequisites
- **Node.js 18+** (recommended: Node.js 20)
- **pnpm** package manager

### Installation

#### Windows (Recommended)
Double-click `start.bat` or run in terminal:
```cmd
start.bat
```

#### Manual Setup
```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The application will be available at `http://localhost:5173`

## ✅ Success Criteria Verification

| Criteria | Status |
|----------|--------|
| Feed tab switching filters items without page refresh | ✅ |
| "Read More" expands smoothly with CSS transitions | ✅ |
| Vote/Rating state updates instantly (Optimistic UI) | ✅ |
| Desktop layout is centered and dual-column | ✅ |
| Mobile displays functional bottom-nav | ✅ |
| Search bar provides instant filtering suggestions | ✅ |

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/           # shadcn/ui components
│   ├── layout/       # Navbar, BottomNav, BackToTop
│   ├── equipment/    # EquipmentCard, RarityBadge, VotingBar, StatsDisplay
│   └── common/       # BuildCreator, shared components
├── pages/
│   ├── HomePage.tsx
│   ├── EquipmentDetailPage.tsx
│   ├── SearchPage.tsx
│   └── ProfilePage.tsx
├── stores/
│   └── useInventoryStore.ts  # Zustand stores
├── data/
│   └── mockData.ts   # Mock equipment, users, reviews
├── types/
│   └── index.ts      # TypeScript type definitions
├── lib/
│   └── utils.ts      # Utility functions
├── App.tsx           # Main app with routing
├── main.tsx          # Entry point
└── index.css         # Tailwind & custom styles
```

## 🎨 Design Highlights

- **Gaming-themed aesthetic** with glowing rarity effects
- **Dark mode by default** optimized for gaming
- **Smooth animations** and transitions throughout
- **Clear visual hierarchy** between stats and lore
- **Responsive breakpoints** for mobile/tablet/desktop

## 📝 License

This project is for demonstration purposes.

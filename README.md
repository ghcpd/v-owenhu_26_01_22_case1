# GameVault - Ultimate Equipment & Lore Database

A comprehensive gaming encyclopedia and equipment management system built with React 18, TypeScript, and modern web technologies. GameVault serves as a central hub for players to discover item statistics, compare legendary gear, share optimal character builds, and manage virtual inventories across multiple game genres.

![GameVault Banner](https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=1200&h=300&fit=crop)

## 🎮 Project Overview

GameVault is a full-featured gaming equipment database that combines:
- **Equipment Discovery**: Browse and explore legendary items from Fantasy, Sci-Fi, Cyberpunk, and Post-Apocalyptic game worlds
- **Build Sharing**: Create and share optimal character builds with the community using Markdown
- **Inventory Management**: Track your collection and save favorite gear for quick access
- **Community Engagement**: Rate, review, and discuss equipment with other players
- **Advanced Filtering**: Deep search capabilities with rarity, element, type, and level filters

## ✨ Key Features

### 1. Discovery Feed / Homepage (/)
- **Infinite Scroll**: Automatically loads more content as you scroll
- **Navigation Tabs**: Switch between Trending Items, New Gear, and Meta Builds
- **Equipment Cards**: Rich preview cards showing item thumbnails, stats, and community ratings
- **Real-time Updates**: Tab switching filters items without page refresh

### 2. Equipment Detail Page (/equipment/:id)
- **Detailed Header**: Item name, rarity level, type, and action buttons
- **Stats Sidebar**: Floating stats panel with complete equipment attributes
- **Lore Section**: Expandable rich text content with smooth CSS transitions
- **Usage Guides**: Markdown-supported strategy guides
- **Community Reviews**: Sortable by Rating or Date with star ratings
- **Nested Comments**: Two-level comment system for community discussions

### 3. Search & Filter Page (/search)
- **Advanced Filters**: By Rarity, Element, Type, and Level Requirement
- **Sorting Options**: Highest Stats or Most Recent
- **Keyword Highlighting**: Matched terms are highlighted in search results
- **Responsive Filters**: Collapsible sidebar on mobile devices
- **Real-time Results**: Instant filtering as you adjust criteria

### 4. Player Profile / Inventory Page (/profile/:username)
- **Custom Banner**: Personalized profile with hero image
- **Player Stats**: Items Discovered, Builds Created, Community Reputation
- **Content Tabs**: 
  - My Inventory (collected equipment)
  - Saved Gear (bookmarked items)
  - Published Guides (community contributions)
  - Following (followed creators)

### 5. Global Functionality
- **Optimistic UI Rating System**: Instant feedback on upvote/downvote actions
- **Build Creator Modal**: Floating action button with Markdown editor
- **Sticky Navbar**: Integrated search and category navigation
- **Bottom Navigation**: Mobile-optimized navigation bar
- **Back to Top Button**: Appears after scrolling 300px

## 🛠️ Technology Stack

- **Frontend Framework**: React 18.2
- **Language**: TypeScript (strict mode, no implicit any)
- **Build Tool**: Vite 5.0
- **Styling**: Tailwind CSS 3.4
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Icons**: Lucide React
- **State Management**: Zustand (with persistence)
- **Data Fetching**: TanStack Query
- **Routing**: React Router v6
- **Markdown**: react-markdown
- **Package Manager**: pnpm

## 📋 Prerequisites

- **Node.js**: 18.0 or higher
- **pnpm**: 8.0 or higher (install via `npm install -g pnpm`)

## 🚀 Getting Started

### Installation & Running

1. **Quick Start (Windows)**:
   ```bash
   # Simply run the startup script
   start.bat
   ```

2. **Manual Installation**:
   ```bash
   # Install dependencies
   pnpm install

   # Start development server
   pnpm dev
   ```

3. **Open in Browser**:
   - The application will automatically open at `http://localhost:5173`
   - Or manually navigate to the URL after starting the server

### Available Scripts

```bash
pnpm dev        # Start development server
pnpm build      # Build for production
pnpm preview    # Preview production build
pnpm lint       # Run ESLint
```

## 🏗️ Project Structure

```
src/
├── components/
│   ├── equipment/
│   │   └── EquipmentCard.tsx          # Equipment preview card
│   ├── layout/
│   │   ├── Layout.tsx                  # Main layout wrapper
│   │   ├── Navbar.tsx                  # Top navigation bar
│   │   └── BottomNav.tsx               # Mobile bottom navigation
│   ├── shared/
│   │   ├── BackToTop.tsx               # Scroll to top button
│   │   ├── BuildCreator.tsx            # Build guide modal
│   │   ├── RatingButtons.tsx           # Optimistic voting UI
│   │   └── RarityBadge.tsx             # Rarity indicator
│   └── ui/                             # shadcn/ui components
├── data/
│   └── mockData.ts                     # Mock equipment, users, builds
├── lib/
│   ├── formatters.ts                   # Utility functions
│   └── utils.ts                        # Helper utilities
├── pages/
│   ├── HomePage.tsx                    # Discovery feed
│   ├── EquipmentDetailPage.tsx         # Equipment details
│   ├── SearchPage.tsx                  # Search & filter
│   └── ProfilePage.tsx                 # User profile
├── stores/
│   ├── inventoryStore.ts               # Zustand inventory state
│   └── ratingStore.ts                  # Zustand rating state
├── types/
│   └── index.ts                        # TypeScript definitions
├── App.tsx                             # Main app component
├── main.tsx                            # Entry point
└── index.css                           # Global styles
```

## 🎯 Feature Implementation Details

### Optimistic Rating Update

The rating system provides instant UI feedback before any backend confirmation:

```typescript
// Key implementation in src/stores/ratingStore.ts
vote: (id, voteType) => {
  set(state => {
    const currentVote = state.ratings[id];
    
    // If clicking the same vote, remove it
    if (currentVote === voteType) {
      const newRatings = { ...state.ratings };
      delete newRatings[id];
      return { ratings: newRatings };
    }
    
    // Otherwise, set the new vote (mutually exclusive)
    return {
      ratings: { ...state.ratings, [id]: voteType },
    };
  });
}
```

**Behavior**:
- Click upvote → Item is upvoted
- Click upvote again → Vote is removed
- Click downvote while upvoted → Changes to downvote
- All changes reflect instantly in the UI

### Dynamic Equipment Filtering

The search page implements multi-criteria filtering with real-time results:

```typescript
// Key implementation in src/pages/SearchPage.tsx
const getFilteredResults = (): Equipment[] => {
  let results = [...mockEquipment];

  // Text search across multiple fields
  if (searchQuery.trim()) {
    const query = searchQuery.toLowerCase();
    results = results.filter(eq =>
      eq.name.toLowerCase().includes(query) ||
      eq.description.toLowerCase().includes(query)
    );
  }

  // Apply rarity, element, type, and level filters
  // Each filter is independently toggleable
  
  // Sort by stats or date
  if (sortBy === 'stats') {
    results.sort((a, b) => {
      const aTotal = Object.values(a.stats).reduce((sum, val) => sum + (val || 0), 0);
      const bTotal = Object.values(b.stats).reduce((sum, val) => sum + (val || 0), 0);
      return bTotal - aTotal;
    });
  }

  return results;
};
```

### Infinite Scroll Implementation

The homepage implements virtual scrolling for performance:

```typescript
// Scroll detection with threshold
useEffect(() => {
  const handleScroll = () => {
    if (
      window.innerHeight + window.scrollY >= 
      document.documentElement.scrollHeight - 500 &&
      !loading && hasMore
    ) {
      loadMoreItems();
    }
  };

  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
}, [loading, hasMore, displayedItems]);
```

## 🎨 Design System

### Color Palette (Gaming Theme)

- **Primary**: Orange (#f97316) - Action buttons, highlights
- **Secondary**: Purple (#a855f7) - Special features, legendary items
- **Background**: Slate 900-950 - Dark theme base
- **Success**: Green (#22c55e) - Upvotes, positive actions
- **Danger**: Red (#ef4444) - Downvotes, warnings

### Rarity Colors

| Rarity | Color | Hex |
|--------|-------|-----|
| Common | Gray | #9ca3af |
| Uncommon | Green | #4ade80 |
| Rare | Blue | #60a5fa |
| Epic | Purple | #a78bfa |
| Legendary | Orange | #fb923c |
| Mythic | Red | #f87171 |

### Responsive Breakpoints

- **Mobile**: < 768px (Bottom nav, single column)
- **Tablet**: 768px - 1024px (Two columns)
- **Desktop**: > 1024px (Fixed 1000px container, three columns)

## 📱 Responsive Design

### Mobile Features (< 768px)
- ✅ Bottom navigation bar with icons
- ✅ Collapsible filter sidebar
- ✅ Single column layout
- ✅ Simplified rating buttons (icon only)
- ✅ Touch-optimized buttons and spacing

### Desktop Features (> 1024px)
- ✅ Fixed width container (~1000px max)
- ✅ Two-column layout (70% main / 30% sidebar)
- ✅ Sticky stats panel
- ✅ Floating Back to Top button
- ✅ Expanded search bar

## 📊 Mock Data

The application includes comprehensive mock data:

- **10 Equipment Items**: Covering Fantasy, Sci-Fi, Cyberpunk, and Post-Apocalyptic genres
- **5 User Profiles**: With unique titles (Grandmaster Crafter, Shadow Theorist, etc.)
- **10+ Build Guides**: Detailed Markdown content with strategies
- **10+ Comments**: Including nested replies for realistic discussions

All data is **strongly typed** with TypeScript:
```typescript
type Rarity = 'Common' | 'Uncommon' | 'Rare' | 'Epic' | 'Legendary' | 'Mythic';
type EquipmentType = 'Weapon' | 'Armor' | 'Accessory' | 'Consumable';
type Element = 'Fire' | 'Water' | 'Earth' | 'Wind' | 'Lightning' | 'Dark' | 'Light' | 'Neutral';
```

## ✅ Success Criteria Verification

- ✅ **Feed Tab Switching**: Filters items correctly without page refresh
- ✅ **Read More Expansion**: Lore expands smoothly with CSS transitions
- ✅ **Optimistic UI**: Vote state updates instantly with proper state management
- ✅ **Desktop Layout**: Centered dual-column with sticky sidebar
- ✅ **Mobile Bottom Nav**: Functional navigation with active states
- ✅ **Search Filtering**: Instant suggestions and keyword highlighting

## 🔧 Development Notes

### Code Quality
- **TypeScript Strict Mode**: Enabled with no implicit any
- **ESLint**: Configured for React and TypeScript best practices
- **Component Architecture**: Modular design with clear separation of concerns
- **State Management**: Zustand with localStorage persistence
- **Performance**: React.memo and useCallback where appropriate

### Known Limitations
- No backend integration (mock data only)
- No real authentication system
- No actual data persistence beyond localStorage
- Search is client-side only (no server-side filtering)

## 🐛 Troubleshooting

### Port Already in Use
If port 5173 is occupied:
```bash
# Kill the process on port 5173 (Windows)
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Or use a different port
pnpm dev -- --port 3000
```

### Module Not Found Errors
```bash
# Clear node_modules and reinstall
Remove-Item node_modules -Recurse -Force
Remove-Item pnpm-lock.yaml
pnpm install
```

### TypeScript Errors
```bash
# Clear TypeScript cache
Remove-Item tsconfig.tsbuildinfo
```

## 📝 Future Enhancements

Potential improvements for production:
- Real backend API integration
- User authentication with JWT
- Real-time multiplayer features
- Equipment comparison tool
- Build calculator with stat optimization
- Social features (friends, guilds)
- Achievement system
- Localization support

## 📄 License

This is a demo project created for educational purposes.

## 👨‍💻 Author

Created as a comprehensive UI case study demonstrating modern React development practices.

---

**Enjoy exploring GameVault! 🎮⚔️🛡️**

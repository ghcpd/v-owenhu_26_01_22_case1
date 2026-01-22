# GameVault UI Case

GameVault is a gaming encyclopedia and equipment manager built with React 18 + TypeScript + Vite. It showcases discovery feeds, deep equipment detail, search & filters, player inventories, and an optimistic voting system for builds and reviews.

## Project Overview
- Discovery feed with tabs (Trending, New Gear, Meta Builds) and infinite scroll.
- Equipment detail with rarity/type header, lore with animated "Read More", reviews sorted by rating/date, floating rating bar, and a Build Creator modal using Markdown.
- Search page with instant suggestions, rarity/element/level/class filters, and sortable results.
- Player profile with banner, avatar, stats, and tabs for Inventory, Saved Gear, Guides, and Followed Creators.
- Responsive layout: sticky navbar + dual-column on desktop, bottom navigation on mobile.

## Feature Implementation Notes
- **Optimistic Rating Update**: `RatingBar` keeps local `VoteState` and derives score by applying an optimistic delta to the serverless base score. Toggling up/down is mutually exclusive and clicking again resets. In production this would wrap a TanStack Query mutation; here it simulates immediate UI feedback without waiting for a backend.
- **Dynamic Equipment Filtering**: `searchEquipment` applies text matching then layered filters (rarity → element → level → class) before sorting (Highest Stats sums stat values, Most Recent uses latest review date). The Search page reflects filter state instantly and highlights matched keywords in names/descriptions.

## Getting Started
Requirements: Node.js 18+ and pnpm.

1) Install deps & start: run `start.bat` (Windows).
2) The script opens `http://localhost:5173` and runs `pnpm dev`.
3) Verify UI quickly:
   - Switch feed tabs; infinite scroll appends items.
   - Open an item detail; click Read More for lore animation; test Add to Collection and Share Build modal.
   - Use Search: type a keyword, toggle filters, and switch sort to see results reorder; check highlighted terms.
   - On mobile width, confirm bottom nav and compact rating bar; on desktop ensure centered dual-column and Back to Top button.

## Tech Stack
React 18, TypeScript (strict), Vite, Tailwind CSS, shadcn-inspired UI primitives, Lucide icons, React Router, TanStack Query, Zustand for inventory state, remark for Markdown preview.

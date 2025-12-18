# VibePM Redesign - Policy Management Style

## Design Analysis (from screenshot)
- Clean light theme with white/gray backgrounds
- Left sidebar with icon + label navigation
- Header with search bar, icons, user avatar
- Tabbed navigation (All Policies, My Policies, Admin)
- Filter panel with collapsible sections
- Card grid with colored category badges
- Blue accent color, soft shadows, rounded corners
- Professional, minimal aesthetic

## Files to Modify
1. `src/app/globals.css` - New light professional theme
2. `src/components/Header.tsx` - Search bar, cleaner layout
3. `src/components/Sidebar.tsx` - Convert to left navigation
4. `src/components/KanbanBoard.tsx` - Add tabs, filter panel
5. `src/components/Column.tsx` - Redesign as card section
6. `src/components/TaskCard.tsx` - Match card style with badges
7. `src/app/page.tsx` - New layout (sidebar left, content right)

## Todo Items

- [ ] **1. Update layout structure** (`page.tsx`)
  - Move sidebar to left side
  - Restructure main content area

- [ ] **2. Redesign theme** (`globals.css`)
  - Light professional color palette
  - Soft shadows, rounded corners
  - Remove cosmic/neon effects

- [ ] **3. Redesign Header** (`Header.tsx`)
  - Add search bar
  - Simplify to icons + avatar
  - Clean, minimal style

- [ ] **4. Redesign Sidebar** (`Sidebar.tsx`)
  - Vertical icon + label navigation
  - Active state highlighting
  - Collapsible on mobile

- [ ] **5. Add tabs to KanbanBoard** (`KanbanBoard.tsx`)
  - Tab navigation (All Tasks, My Tasks, etc.)
  - Filter panel on left side

- [ ] **6. Redesign TaskCard** (`TaskCard.tsx`)
  - White card with shadow
  - Colored category badges
  - Clean typography

- [ ] **7. Update Column styling** (`Column.tsx`)
  - Match new card grid style

---

## Review
_To be completed after implementation_

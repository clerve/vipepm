# Task Details Fields Implementation

## Overview
Add additional task detail fields: Task ID (auto-generated), Category, Assignee, Target Date, and Priority.

## Files to Modify
1. `src/types/index.ts` - Add new fields to Task interface
2. `src/contexts/LanguageContext.tsx` - Add translations for new field labels
3. `src/hooks/useTasks.ts` - Update addTask to generate sequential Task ID
4. `src/components/TaskCard.tsx` - Add fields to edit form and display

## Todo Items

- [ ] **1. Update Task interface** (`src/types/index.ts`)
  - Add `taskId: string` (display ID like "TASK-001")
  - Add `category?: string`
  - Add `assignee?: string`
  - Add `targetDate?: string` (ISO date string)
  - Add `priority?: "low" | "medium" | "high"`

- [ ] **2. Add translations** (`src/contexts/LanguageContext.tsx`)
  - Add field labels: taskId, category, assignee, targetDate, priority
  - Add priority values: low, medium, high
  - Add placeholder texts

- [ ] **3. Update useTasks hook** (`src/hooks/useTasks.ts`)
  - Generate sequential taskId (TASK-001, TASK-002, etc.)
  - Pass through new optional fields in addTask

- [ ] **4. Update TaskCard edit form** (`src/components/TaskCard.tsx`)
  - Add input fields for category, assignee, targetDate
  - Add priority select dropdown
  - Display Task ID (read-only)

- [ ] **5. Update TaskCard display view** (`src/components/TaskCard.tsx`)
  - Show Task ID badge
  - Show category tag if set
  - Show assignee if set
  - Show target date if set
  - Show priority indicator

## Design Approach
- Keep changes minimal and focused
- All new fields are optional except taskId (auto-generated)
- Use existing styling patterns
- Maintain mobile responsiveness

---

## Review

### Summary of Changes

**Files Modified (4):**

1. **`src/types/index.ts`**
   - Added `Priority` type ("low" | "medium" | "high")
   - Added new fields to Task interface: `taskId`, `category?`, `assignee?`, `targetDate?`, `priority?`

2. **`src/contexts/LanguageContext.tsx`**
   - Added 9 new translation keys (EN + AR) for field labels and priority values

3. **`src/hooks/useTasks.ts`**
   - Added task counter in localStorage for sequential ID generation
   - `addTask` now auto-generates taskId (TASK-001, TASK-002, etc.)

4. **`src/components/TaskCard.tsx`**
   - Added state for new editable fields
   - Added 2x2 grid of input fields in edit form (category, assignee, date, priority)
   - Added badge display for task details (color-coded by type)
   - Task ID shown as cyan badge in both edit and display views

### Design Decisions
- All new fields optional except `taskId` (auto-generated)
- Sequential counter stored in localStorage (`vibepm-task-counter`)
- Color-coded priority badges: High=magenta, Medium=orange, Low=gray
- Compact 2-column grid layout for form fields
- Existing tasks without `taskId` handled gracefully

### Status
✅ Complete - All todo items implemented

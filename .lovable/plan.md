
## Phase 1: Permission-Based UI & Switch Account (Items 1, 2, 9)
- Fix sidebar tab visibility based on granular role permissions
- Hide/show CRUD buttons (Edit, Delete, Create) per module per role
- Ensure proxy/switch account instantly re-renders sidebar, pages, and action buttons
- Enforce permissions at logic level (prevent unauthorized actions)

## Phase 2: API Layer & Dynamic Data (Items 4, 5, 6)
- Create `src/services/api/` with structured mock API layer (async, Promise-based)
- Standard response format `{ success, message, data, error }`
- Replace direct mock data imports with API service calls
- Add loading states, error handling, empty states across all pages
- Create `src/docs/api-contracts.md` with endpoint documentation

## Phase 3: Component Refactoring (Items 3, 8)
- Extract reusable components: ActionButton, DataTable, StatCard, ChartCard, ConfirmModal
- Clean separation of UI, logic, and data layers
- Scalable folder structure with barrel exports

## Phase 4: Responsive Design & Animations (Item 7)
- Make sidebar collapsible/drawer on mobile
- Responsive tables (horizontal scroll or card view)
- Adaptive layouts for all pages
- Framer-motion page transitions, button interactions, modal animations

## Phase 5: Dynamic HTML Report (Item 11)
- Build a printable/exportable report page
- Header with branding, KPI cards, platform breakdown, charts, tables
- All content driven by mock data (dates, titles, metrics)

**Recommendation:** Start with Phase 1 since it directly impacts current UX and is foundational for everything else.

# VTU Admin Panel Design Guidelines

## Design Approach
**Selected Framework:** Material Design + Modern Admin Dashboard Patterns (inspired by Google Analytics, Stripe Dashboard, Vercel Analytics)
- Rationale: Data-heavy enterprise application requiring clarity, efficient workflows, and professional credibility
- Focus: Information hierarchy, data visualization, and rapid task completion

## Core Design Elements

### A. Color Palette

**Dark Mode (Primary):**
- Background: 222 15% 8% (deep charcoal)
- Surface: 222 15% 12% (elevated panels)
- Surface Elevated: 222 15% 16% (cards, modals)
- Primary: 217 91% 60% (professional blue - trust, finance)
- Success: 142 71% 45% (profit indicators, approvals)
- Warning: 38 92% 50% (pending transactions, alerts)
- Danger: 0 84% 60% (losses, suspensions, critical actions)
- Text Primary: 0 0% 95%
- Text Secondary: 0 0% 65%

**Light Mode (Optional Toggle):**
- Background: 0 0% 98%
- Surface: 0 0% 100%
- Primary: 217 91% 50%
- Borders: 0 0% 88%

### B. Typography

**Font Stack:**
- Primary: 'Inter' (via Google Fonts CDN) - all UI elements
- Monospace: 'JetBrains Mono' - financial figures, API keys, transaction IDs

**Scale:**
- Display (Headings): text-3xl font-bold (Dashboard titles)
- Section Headers: text-xl font-semibold
- Card Titles: text-lg font-medium
- Body: text-sm font-normal
- Caption/Meta: text-xs text-muted-foreground
- Financial Figures: text-2xl font-mono font-semibold (emphasis on numbers)

### C. Layout System

**Spacing Primitives:** Consistent use of Tailwind units: 2, 4, 6, 8, 12, 16
- Component padding: p-6
- Card spacing: gap-4 to gap-6
- Section margins: mb-8 to mb-12
- Grid gaps: gap-6 (desktop), gap-4 (mobile)

**Grid Structure:**
- Sidebar: Fixed 280px (desktop), collapsible drawer (mobile)
- Main Content: flex-1 with max-w-7xl container
- Dashboard Cards: 3-column grid (lg:grid-cols-3), 2-col (md), 1-col (mobile)
- Data Tables: Full-width with horizontal scroll on mobile

### D. Component Library

**Navigation:**
- Persistent sidebar with collapsible sections (Dashboard, Users, Services, Transactions, Reports, Settings)
- Top bar: Admin profile, notifications bell, quick search, logout
- Breadcrumbs for deep navigation paths

**Dashboard Cards:**
- Metric cards with large numbers, trend indicators (↑↓), sparkline charts
- Color-coded borders for quick recognition (profit=success, loss=danger)
- Hover state: subtle lift with shadow-lg

**Data Tables:**
- Sticky headers with sort indicators
- Row hover: subtle background change
- Action column: icon buttons (view, edit, delete) with tooltips
- Pagination with rows per page selector
- Advanced filters in collapsible panel above table

**Forms:**
- Grouped input fields with clear labels above
- Inline validation with real-time feedback
- Action buttons: Primary (filled), Secondary (outline)
- Multi-step forms with progress indicators for complex operations

**Charts & Visualizations:**
- Line charts for trends (funding, expenses over time)
- Donut charts for expense breakdown by service
- Bar charts for user role comparisons
- Use Chart.js or Recharts library via CDN

**Modals & Dialogs:**
- Confirmation dialogs for destructive actions (delete user, process refund)
- Full-page forms for complex operations (add user, edit pricing)
- Overlay backdrop with blur effect

**Status Indicators:**
- Pills/badges for user roles (Normal, Reseller, API) with distinct colors
- Transaction status chips (Success=green, Pending=yellow, Failed=red)
- Online/offline indicators for services and API status

### E. Key Screens Layout

**1. Dashboard (Landing):**
- Top: 4 metric cards (Total Fundings, Expenses, Profit, Active Users)
- Middle row: Revenue trend line chart (left 2/3), Top services donut chart (right 1/3)
- Bottom: Recent transactions table (first 10 rows) + Quick actions panel

**2. User Management:**
- Search bar + Filter dropdowns (role, status) + Add User button
- User cards grid (shows avatar, name, role badge, wallet balance, quick actions)
- Click user → Full profile modal with tabs (Details, Transactions, Funding History, Login History)

**3. Transaction Management:**
- Advanced filter panel (collapsible): date range, service type, status, user
- Transactions table with columns: ID, User, Service, Amount, Status, Date, Actions
- Bulk actions toolbar (appears when rows selected): Approve, Reject, Export

**4. Pricing Management:**
- Service tabs (Airtime, Data, TV, Electricity)
- Per service: Pricing table with columns (Plan/Package, API Price, Normal, Reseller, API User, Actions)
- Live API price sync status indicator + Manual override toggle

**5. Reports & Analytics:**
- Date range selector + Export format dropdown
- Chart visualization area with toggleable metrics
- Summary cards above detailed breakdown tables

### F. Interactions & Micro-animations

**Use Sparingly:**
- Smooth transitions on card hover (transform: translateY(-2px))
- Loading skeletons for async data (pulse animation)
- Success checkmark animation on action completion
- Number count-up animation for dashboard metrics on load

**Icons:**
- Use Heroicons (via CDN) consistently throughout
- Financial: currency-dollar, chart-bar, wallet
- Users: user, user-group, identification
- Actions: pencil, trash, check-circle, x-circle

### G. Accessibility & Responsiveness

**Dark Mode Implementation:**
- Default to dark mode for reduced eye strain during extended use
- Toggle in top bar with smooth color transitions
- Maintain WCAG AAA contrast ratios for text

**Mobile Adaptations:**
- Hamburger menu for sidebar navigation
- Stack metric cards vertically
- Horizontal scroll for data tables with sticky first column
- Bottom navigation for primary actions on mobile
- Touch-friendly tap targets (min 44px)

### H. Data Visualization Principles

- Use color consistently (blue=funding, red=expenses, green=profit)
- Always show comparison metrics (vs. previous period)
- Tooltips on chart hover with detailed breakdowns
- Empty states with helpful illustrations and CTAs
- Loading states that preserve layout (no content jump)

## Images

**No Hero Images:** This is a data-focused admin panel - prioritize dashboard efficiency over marketing visuals
**Iconography:** Use icon library for all visual elements rather than custom images
**User Avatars:** Placeholder avatar system with initials on colored backgrounds
**Empty States:** Simple illustrations (use undraw.co or similar via CDN) for empty tables/reports

This design creates a professional, efficient, data-rich admin experience optimized for the financial operations and user management workflows of a VTU platform.

# Comprehensive UI & Data Overhaul

## Phase 1: Foundation & Design System
- Update global styles: bolder fonts, proper shadows, professional spacing
- Badge color system (role-based, status-based colors)
- Responsive checks across all screens

## Phase 2: Dashboard Revamp
- KPI Cards: Active Projects, Total Spend, Total Revenue, Avg CPL, Avg ROAS, Total Leads
- Chart: Single performance graph with date filters (7 days, last month, 6 months, quarterly, custom)
- Remove tabs (team/platform/project reports), hide quarterly team lead button
- Grid boxes: Top Spenders, Platform Spend Split, System Alerts

## Phase 3: Users Management
- KPI Cards: Total, Active, Inactive, Pending users
- User list with avatar (image or initials with random colors), name, email, role badge, projects, status, last login, actions
- Create user flow: send signup email invite → user signs up → admin approval → role assignment → activation email
- Export functionality

## Phase 4: Roles & Permissions
- 5 roles: Super Admin, Admin, Manager, Client, User
- Grid box layout showing each role with permission badges (Full/View/None)
- Super Admin: no edit/delete buttons, full access badges
- Others: edit/delete buttons, granular permission display
- Permission list as specified

## Phase 5: Platforms
- Grid layout (2x2 cards)
- Each card: icon, name, description, connected status, project count, Spend MTD, Avg ROAS
- Buttons: View Connected Projects, Connect/Disconnect, Edit
- Filters: Connected/Disconnected/All, search bar
- Create: name, description, status, icon upload

## Phase 6: Projects
- KPI Cards: Total, Active, On Hold, Budget Warning
- Searchbar, filter by (status, type, manager, country, client), sort by (name, budget, status, created)
- Table: project name, client, type, platform(s), manager, budget, spent%, status, created, actions
- Create/Edit form: name, type, description, client dropdown, Assign Users & Platforms (multiple rows with +/- buttons), Platforms & Account IDs (multiple with account IDs), country, status, WhatsApp Lead checkbox

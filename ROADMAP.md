# SELF Project Roadmap

## Milestone 1: Bootstrap + PWA + UI Shell [DONE]
- [x] Initialize Next.js project (App Router, TS, Tailwind)
- [x] Install shadcn/ui and basic components
- [x] Create layout with bottom navigation
- [x] Create placeholder pages (Home, Transactions, Insights, Settings)
- [x] Verify `npm run dev` and basic UX


## Milestone 2: DB (PGlite) + Schema + Repos + Seed [DONE]
- [x] Set up PGlite in-browser SQLite
- [x] Define Zod schemas and database types
- [x] Implement repository pattern for Transactions and Categories
- [x] Seed default categories


## Milestone 3: Auth (local) + Session [DONE]
- [x] Create login/registration UI
- [x] Implement local-only hashing and session management
- [x] Secure routes (client-side protection)


## Milestone 4: Transactions CRUD [DONE]
- [x] Add transaction form (Zod + React Hook Form)
- [x] Transaction list with grouping and icons
- [x] Delete functionality
- [x] Edit functionality (Placeholder added)


## Milestone 5: Dashboard + Charts [DONE]
- [x] Monthly summary calculations
- [x] Recharts integration (Pie Chart for breakdown, Area Chart for trend)
- [x] Recent transactions preview


## Milestone 6: Insights
- [ ] Monthly trend analytics
- [ ] Category breakdown ranking
- [ ] Top merchants view

## Milestone 7: CSV import/export
- [ ] PapaParse integration for CSV import
- [ ] Data validation and bulk insert
- [ ] CSV/JSON export functionality

# Blogs Task Kodex - Task Brief

## Project Home

Use this folder as the app root:

```text
D:\Dev\src\active\blogs-task-kodex
```

## Reference Links

- Task page: https://learn.sheryians.com/tasks
- Live reference: https://blogs-task-kodex.vercel.app/

## Visible Baseline

The live reference currently shows a standalone blog platform named Inkwell with:

- A navbar brand: Inkwell
- Auth links: Login and Sign Up
- Homepage heading: Welcome to Inkwell
- Intro copy for technology, programming, and software engineering articles
- Latest Articles section
- Empty state showing 0 articles

## Requirements To Confirm

The task page appears gated or unavailable from a plain fetch, so confirm these before final implementation:

- Required pages and routes
- Whether authentication needs real backend logic or only UI/local state
- Whether article CRUD is required
- Whether article detail pages are required
- Expected data storage: local state, localStorage, JSON server, API, database, or provided backend
- Deployment expectations

## Likely Routes

- `/` - homepage with latest articles
- `/login` - login form
- `/signup` - registration form
- `/articles/:id` - article detail, if required
- `/articles/new` - create article, if required
- `/articles/:id/edit` - edit article, if required

## Build Order

1. Scaffold the app in this folder.
2. Add app layout, navbar, and route structure.
3. Build the homepage and empty article state.
4. Build login and signup UI.
5. Add article data rendering.
6. Add article detail page if required.
7. Add protected create/edit flow if required.
8. Test routes and deploy when ready.

## Commit Plan

1. `scaffold app`
2. `add layout and routes`
3. `build auth screens`
4. `build articles UI`
5. `add article actions`
6. `final polish and deploy`
# FineBank Client

The web app of FineBank, a learning project that shows bank accounts and transactions in one place. The API is in the [FineBank](https://github.com/marijanaaa/FineBank) repository. Use only the test users of the Plaid Sandbox, never a real bank login.

## Run everything with Docker

This is the easiest way. Keep the `FineBank` and `FineBank-Client` folders next to each other, and set up the API once as its README describes. Then:

1. In `FineBank-Client`, create the HTTPS certificate once: `npm run certificate`
2. In `FineBank`, start everything: `docker compose up --build`
3. Open `https://localhost:5173`

## Run it for development

Use this when you change the web app, because changes show up right away. You need Node.js 22.12 or newer and the .NET SDK (for the HTTPS certificate).

1. In `FineBank`, start the API without the web app: `docker compose up --build api`
2. In `FineBank-Client`, run:

   ```bash
   npm install
   npm run certificate
   npm run dev
   ```

3. Open `https://localhost:5173`

Both ways use port 5173, so run only one of them at a time. If the app says that FineBank cannot be reached, the API is not running.

If your API runs on another address, copy `.env.example` to `.env` and change `API_URL`.

## Connect a test bank

Select **Connect a bank**, choose **First Platypus Bank** and log in with `user_good` and `pass_good`.

## Commands

| Command                | What it does                                                              |
| ---------------------- | ------------------------------------------------------------------------- |
| `npm run dev`          | Starts the app and forwards `/api` to the API                             |
| `npm run build`        | Checks the types and builds the app into `dist`                           |
| `npm test`             | Runs the component tests with a fake API                                  |
| `npm run test:e2e`     | Runs the browser tests in Chrome. The API must be running with Plaid keys |
| `npm run lint`         | Checks the code rules                                                     |
| `npm run format`       | Formats the code                                                          |
| `npm run generate:api` | Updates `src/api/schema.ts` from the running API                          |

The browser tests create new test users in the database of the running API.

## Structure

- `src/api`: calls to the API, generated types and one folder of hooks for each area
- `src/components/atoms`: the smallest parts, such as buttons and cards
- `src/components/molecules`: small groups of atoms, such as form fields and dialogs
- `src/components/organisms`: larger parts, such as the side menu and account cards
- `src/components/templates`: page layouts
- `src/components/pages`: one folder for each page
- `src/router`: page addresses and login protection
- `src/styles`: colours, text sizes and global styles from Figma
- `e2e`: browser tests

## Not built yet

Bills, Expenses, Goals, Settings, Google login, search, notifications, and the goals, bills and charts on Overview are waiting for their API endpoints.

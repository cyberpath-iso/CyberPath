# CyberPath

CyberPath is one web app for our university security organization (ISO) with three sections: the ISO Website, CyberQuest and Career Pathways.

## Requirements

- Node.js 24 (see `.nvmrc`)
- npm

## Getting started

In PowerShell, from the repo folder:

```powershell
npm ci
npm run dev
```

Then open http://localhost:3000.

## Scripts

| Script                 | What it does                                    |
| ---------------------- | ----------------------------------------------- |
| `npm run dev`          | Starts the dev server.                          |
| `npm run build`        | Builds the app for production.                  |
| `npm run start`        | Runs the production build.                      |
| `npm run lint`         | Runs ESLint.                                    |
| `npm run typecheck`    | Checks types with `tsc --noEmit`.               |
| `npm run format`       | Formats every file with Prettier.               |
| `npm run format:check` | Fails if any file is not formatted. CI runs it. |

## Folders and owners

| Folder                       | What goes there                                                                      | Owner                                       |
| ---------------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------- |
| `src/app/(site)`             | ISO Website screens                                                                  | Frontend 1                                  |
| `src/app/quest`              | CyberQuest screens                                                                   | Frontend 2                                  |
| `src/app/pathways`           | Career Pathways screens                                                              | Frontend 3                                  |
| `src/contracts`              | The API contract                                                                     | Technical Lead with both teams              |
| `src/server/progress`        | Saved progress and reactions                                                         | Backend 1                                   |
| `src/server/auth`            | Visitor session cookie                                                               | Backend 1                                   |
| `src/server/db`              | Database schema and connection                                                       | Backend 1                                   |
| `src/server/challenges`      | Answer checks and hints                                                              | Backend 2                                   |
| `src/server/recommendations` | Quiz and career matching                                                             | Backend 3                                   |
| `src/server/content`         | Reads the CMS                                                                        | Backend 1 with Frontend 1 (to be confirmed) |
| `content/challenges`         | Pointer only: challenges and answers live in the private `CyberPath-challenges` repo | Challenge Developers                        |
| `content/careers`            | Career mapping content                                                               | Researchers                                 |
| `sanity`                     | Article layouts for the editor                                                       | Frontend 1 with Editorial                   |
| `docs/adr`                   | Decision notes                                                                       | Technical Lead                              |

## Working rules

- Work on short-lived branches.
- `main` is protected and always releasable.
- Every change needs one approval.
- Sessions, career matching and anything touching answers need two approvals.
- Every decision gets a note in `docs/adr`.
- Versions are pinned. No major upgrades before launch.

## Ground rules for the code

- Code is grouped by feature, not by file type.
- Only server code under `src/server` touches the database.
- Features ask each other for data. They never read each other's tables.
- The app stores nothing itself. Data lives in the database, Sanity and object storage.
- No deliberately vulnerable code runs on the platform.

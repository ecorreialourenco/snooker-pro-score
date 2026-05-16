# Snooker Pro Score

A mobile snooker scoring and player management app built with **React Native** and **Expo**. Track live frames between two players, manage your roster, and keep game history on device—no account required.

## Features

- **Player management** — Add, edit, and remove players; view stats (wins, games played, rank, total score).
- **Live scoring** — Tap balls to record pots and fouls using British snooker rules (15 reds, then colours in sequence).
- **Game modes**
  - **Normal** — Standard turn-based scoring.
  - **Timed** — Per-turn countdown to keep play moving.
- **Pause & resume** — Leave a frame mid-game and pick it up later.
- **Game history** — Completed games are stored locally and linked to players.
- **Bilingual UI** — English (GB) and Portuguese (PT), with language persisted between sessions.
- **Offline-first** — All data is stored on device via AsyncStorage.

## Tech stack

| Layer       | Technology                                       |
| ----------- | ------------------------------------------------ |
| Framework   | [Expo](https://expo.dev/) ~55, React Native 0.83 |
| Language    | TypeScript                                       |
| Navigation  | React Navigation (native stack + bottom tabs)    |
| State       | React Context (`SnookerContext`)                 |
| Persistence | `@react-native-async-storage/async-storage`      |
| i18n        | i18next / react-i18next                          |
| Testing     | Jest, React Testing Library                      |

## Project structure

```
├── App.tsx                 # Root navigation & providers
├── src/
│   ├── components/         # Reusable UI (players, game mode, score card, …)
│   ├── context/            # SnookerContext — players, games, language
│   ├── i18n/               # Translations (en-GB, pt-PT) and config
│   ├── screens/            # App screens (home, players, game flow)
│   ├── services/           # StorageService — AsyncStorage CRUD
│   ├── types/              # Player, Game, navigation types
│   └── utils/              # SnookerCalculator — ball values & rules
├── jest.config.js
└── app.json                # Expo app config
```

Path alias: `@/*` maps to `src/*` (see `tsconfig.json`).

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- For device/simulator runs: [Expo Go](https://expo.dev/go) on a phone, or Xcode (iOS) / Android Studio (Android) for native builds

### Install

```bash
git clone <repository-url>
cd snooker-pro-score
npm install
```

### Run the app

```bash
npm start          # Expo dev server (scan QR with Expo Go)
npm run ios        # Open iOS simulator
npm run android    # Open Android emulator
```

## Testing

```bash
npm test              # Run all tests
npm run test:watch    # Watch mode
npm run test:coverage # Coverage report (output in coverage/)
```

Tests live next to source files under `src/**/__tests__/`. Coverage thresholds are configured in `jest.config.js` (minimum 40% globally).

## How scoring works

Scoring follows standard British snooker ball values:

| Ball   | Points |
| ------ | ------ |
| Red    | 1      |
| Yellow | 2      |
| Green  | 3      |
| Brown  | 4      |
| Blue   | 5      |
| Pink   | 6      |
| Black  | 7      |

During a frame the app tracks reds remaining, the current target (red vs colour vs colour sequence), fouls, and per-player totals. Logic is centralised in `src/utils/SnookerCalculator.ts`.

## App flow

1. **Home** (`HomeScreen`) — Choose language and enter the app.
2. **Players tab** (`PlayersScreen`, `PlayerDetailScreen`) — Manage players and view stats.
3. **Game tab** (`GameScreen`) — Start a new game (pick mode → pick two players) or resume a paused game.
4. **Playing** (`GamePlayingScreen`) — Record shots; pause, finish, or abandon as needed.
5. **Finished** (`GameFinishedScreen`) — View winner and return to the game menu.

## License

Private project — see repository owner for usage terms.

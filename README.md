# React Checkpoint 02 — FIFA Player Cards

GOMYCODE checkpoint — Front End Development : React JS Fundamentals.

**Author:** Hakim Athamnia — [github.com/hakimathamnia](https://github.com/hakimathamnia)

## What the app does

Displays FIFA-style cards for four players. Each card shows the player's
name, team, nationality, jersey number, age and an image.

| Player | Team | Nationality | Jersey | Age |
|---|---|---|---|---|
| Riyad Mahrez | Al-Shamal | Algeria | 26 | 35 |
| Rayan Aït-Nouri | Manchester City | Algeria | 21 | 25 |
| Erling Haaland | Manchester City | Norway | 9 | 26 |
| Lamine Yamal | FC Barcelona | Spain | 10 | 19 |

The images are jersey illustrations stored in `public/images/`.

## Project structure

```
public/images/      # jersey illustrations + default-player.svg
src/
├── players.js      # array of player objects (name, team, nationality, jerseyNumber, age, imageUrl)
├── Player.js       # Player component: react-bootstrap Card + inline styles
├── PlayersList.js  # maps through the players and renders a Player for each one
├── App.js          # root component, renders PlayersList
├── index.js
└── reportWebVitals.js
```

## Key points

- **Destructuring:** `Player` destructures all its props directly in the function parameters.
- **Default props:** each destructured prop has a default value (`name = 'Unknown Player'`,
  `imageUrl = '/images/default-player.svg'`, ...). Since React 19, `Player.defaultProps`
  is no longer supported for function components, so default values in the destructuring
  are the recommended way.
- **map + spread operator:** `PlayersList` uses `players.map(...)` and passes the props with
  `<Player {...player} />`, with a unique `key` for each element.
- **Inline styling:** the `Player` card uses style objects (`styles.card`, `styles.header`, ...).
- **Responsive grid:** React-Bootstrap `Row` / `Col` (1 card per row on mobile, 2 on tablet, 4 on desktop).

## Run the project

```bash
npm install
npm start
```

Then open [http://localhost:3000](http://localhost:3000).

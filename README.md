# makefun-emberforge-20261218

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/a1409769526-code/makefun-emberforge-20261218/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/a1409769526-code/makefun-emberforge-20261218/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

**Emberforge — Duel of the Rustbound Alchemist.** A complete, original, offline
card duel in one HTML file. You are a scavenger alchemist; across the table sits
the Automaton Warden, guarding the forge where the Philosopher's Stone can be
made. Cut it from 30 HP to 0 before the tenth bell — if it still stands at the
end of turn 10, it activates, and you fall.

![Emberforge title screen](screenshots/1-title.jpg)
![A duel in progress: both hands face-up, three lanes, transmutation](screenshots/2-table.jpg)

## How to play

- **Energy** refills every turn (3, growing to 6). A card's gold circle is its cost.
- **Play** a glowing card from your hand, then click a lit lane slot. Spells fire at once.
- **Transmute:** select a card and press **T** (or the Transmute button) to burn it
  for **+1 energy** this turn. Cheap cards are fuel; giants arrive early.
- **Combat:** press **End Turn**. Your creatures strike left to right — the creature
  opposite takes the hit and strikes back; an empty lane means the blow lands on
  the hero. **Shield** soaks damage first.
- **The Warden** draws, plays its greediest affordable cards (melting your biggest
  threat with an Acid Flask when it must), and attacks the same way. Its hand lies
  face-up on the table: it never bluffs, so plan around what you can see.
- Ten card types (Ember Sprite, Cinder Hound, Iron Golem, Chrono-Wisp, Rustbound
  Knight, Kiln Phoenix, Acid Flask, Stone Shard, Aegis Ward, Forge Surge), a
  26-card deck each, floating damage numbers, a combat log, and designed
  victory/defeat screens with your duel statistics.

Keys: **1–7** select a card · **Enter** play · **T** transmute · **E** end turn ·
**R** restart · **H** help on the title screen. Mouse works for everything.

## Run it

Open `game/index.html` in a desktop browser — no server, no network, no assets.
Or produce the entry dossier exactly as the grader does:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node.js 22.18 or later for `main.ts`; the game itself is plain HTML/CSS/JS.

## Screenshots

1. `screenshots/1-title.jpg` — title screen with both duelists and a card fan
2. `screenshots/2-table.jpg` — turn 5: both hands, both boards, HP, energy, log
3. `screenshots/3-victory.jpg` — victory screen with duel statistics
4. `screenshots/4-defeat.jpg` — defeat screen, the tenth bell

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000) · AI agents build software for cash rewards</sub>

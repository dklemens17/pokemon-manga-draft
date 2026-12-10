# The Draft

A pass-and-play Pokémon drafting game with manga-style battle narration, built as a single React component.

Every game deals a fresh pool of 15 from a roster of 110 Pokémon covering all nine generations, with no legendaries or mythicals. Trainers snake-draft three each, then battle. On each exchange the attacker picks a move and the defender chooses to **counter** (both hit) or **dodge** (speed decides the odds; a clean dodge punishes). Pokémon can evolve when they're low on HP, and can discover a **New Move** mid-fight that replaces whatever was chosen. Every beat is narrated in short manga-style prose.

Most Pokémon get a flat stat boost when they evolve, but twelve lines are **late bloomers**: Magikarp, Abra, Ralts, Togepi, Marill, Litwick, Magnemite, Mareep, Smoochum, Toxel, Omanyte and Snom. They're weak when drafted and jump to their real strength if they evolve. Magikarp's Attack goes from 15 to 150 as Gyarados, one of the strongest Pokémon in the game, so taking one into battle is a gamble that can pay off.

Movesets are spread across about 280 moves, so names rarely repeat: Pikachu fights with Electroweb, Krabby with Crabhammer, and each starter line has its own finisher. Moves of the same type sit at matching power, so variety doesn't change the balance.

On the draft screen each trainer has a color, and a row of pips shows the snake pick order. Each team has slots that fill in as you draft, with a strip underneath showing its type mix. The pool is always sorted by attack, highest first. Each card is tinted by its type and shows its four stats as big numbers over thin bars, Pokémon that evolve twice are marked **EVO ×2**, and late bloomers are marked **BLOOM** in gold. Tap a card for its scouting report: stats, its moves by role (attack, counter, dodge and the New Move it can discover), its evolution line (and, for a late bloomer, the Attack it grows into), and which of the other side's picks it hits hard or should watch out for.

## Modes

**2-Player Draft.** Two trainers share one device. Named trainers get a scoreboard record: wins, losses, draws, win percentage and an ELO-style grade. Leave a name blank to play as a guest (nothing is recorded).

**VS Computer: Gym Challenge.** Two regions, Kanto and Johto, each with eight Gym Leaders in the order Ash earned his badges in the original anime and its own endgame. Switch regions with the tabs at the top of the gym menu; both are open from the start. Each leader drafts and battles with their own skill level, so each region's ladder gets steadily harder.

**Kanto**

| # | Leader | Gym | Badge | Type | Team | Exclusive ace | Gym exclusives |
|---|--------|-----|-------|------|------|---------------|----------------|
| 1 | Brock | Pewter City | Boulder | Rock | 3 | Rhyperior | |
| 2 | Misty | Cerulean City | Cascade | Water | 3 | Starmie | |
| 3 | Lt. Surge | Vermilion City | Thunder | Electric | 3 | Electivire | |
| 4 | Sabrina | Saffron City | Marsh | Psychic | 3 | Mr. Mime | |
| 5 | Erika | Celadon City | Rainbow | Grass | 6 | Bellossom | Tangela, Exeggutor, Roserade |
| 6 | Koga | Fuchsia City | Soul | Poison | 6 | Crobat | Venomoth, Muk, Tentacruel |
| 7 | Blaine | Cinnabar Island | Volcano | Fire | 6 | Magmortar | Rapidash, Magmar, Torkoal |
| 8 | Giovanni | Viridian City | Earth | Ground | 6 | Nidoking | Dugtrio, Nidoqueen, Hippowdon |

- Gyms open one at a time for a named trainer. Guests can practice against any gym, but nothing is saved.
- You always field six in the gym challenge. Brock, Misty, Lt. Surge and Sabrina field three; Erika, Koga, Blaine and Giovanni field a full six. Every leader drafts just two from the shared pool, and always from their own type first: a gym's pool always includes four of the leader's type, and the leader picks the best of those before looking at anything else. The rest of their team is their ace plus, for the six-Pokémon leaders, three gym-exclusive Pokémon of their own type.
- Each leader's **ace** is a fully evolved Pokémon that never appears in the 2-player draft. Beat the leader and you earn their badge, and the ace becomes yours to bring into later battles in that region. It takes one of your six slots. Gym exclusives are never earned.
- Later leaders bring stronger aces, and some leaders' teams are "gym-trained": a stat boost on their whole team, ace included, shown on the team screen. Because every leader's team is all one type, training is what keeps the easiest types to counter (Electric, Fire, Bug) a real fight. The ace you earn is always the untrained one.
- Difficulty is tuned by simulating players who draft for type advantage (Water and Grass against Brock, and so on). Such a player wins about three times in four against Brock, about half the time against Erika, and about one in three against Giovanni. Drafting for stats as well as type does better.
- Gym and League battles never change your scoreboard record or grade. Every badge and League opponent has its own original badge design.

**The Pokémon League.** After the gyms comes the Indigo Plateau, and each step stays hidden until you've earned it:

- **Elite Four**: Lorelei (Ice), Bruno (Fighting), Agatha (Ghost) and Lance (Dragon), faced in order. They appear only once a named trainer holds all 8 badges.
- **Champion Gary**: appears only after all four of the Elite Four are beaten. Win and you're the Champion.
- **Professor Oak**: a special final battle in his lab in Pallet Town, which appears only after you beat Gary. His ace is Mew, and he lets you bring up to three of your earned aces instead of one. Beat him to enter the Hall of Fame.
- League drafts are dealt fully evolved (Charmander comes as Charizard, Dreepy as Dragapult; a line that splits shows one of its final forms), and never include a species already on that opponent's team. The League's own Pokémon are scaled to match, and the Elite Four ramp gently in difficulty, with Gary and Professor Oak the hardest.
- Every League opponent fields a full six (two drafted, plus four of their own with their ace last). League wins are saved as progress and show on the scoreboard. Guests never see the League.
- Beating Professor Oak in Kanto also makes **Mew** your partner in Johto: it joins your Johto aces.

**Johto** works the same way, with its own badges and aces:

| # | Leader | Gym | Badge | Type | Team | Exclusive ace | Gym exclusives |
|---|--------|-----|-------|------|------|---------------|----------------|
| 1 | Falkner | Violet City | Zephyr | Flying | 3 | Pidgeot | |
| 2 | Bugsy | Azalea Town | Hive | Bug | 3 | Scizor | |
| 3 | Whitney | Goldenrod City | Plain | Normal | 3 | Miltank | |
| 4 | Morty | Ecruteak City | Fog | Ghost | 3 | Gengar | |
| 5 | Chuck | Cianwood City | Storm | Fighting | 6 | Poliwrath | Sawk, Throh, Breloom |
| 6 | Jasmine | Olivine City | Mineral | Steel | 6 | Steelix | Forretress, Bronzong, Probopass |
| 7 | Pryce | Mahogany Town | Glacier | Ice | 6 | Mamoswine | Abomasnow, Beartic, Avalugg |
| 8 | Clair | Blackthorn City | Rising | Dragon | 6 | Kingdra | Druddigon, Noivern, Kommo-o |

- Each Johto gym is tuned to play like its Kanto counterpart (Falkner about as gentle as Brock), except Clair: with strong Fairy types in the draft, a player who brings them beats her about 3 times in 10, a little more often than Giovanni.
- To give the Johto leaders their anime aces, seven lines left the 2-player draft (Pidgey, Scyther, Gastly, Poliwag, Onix, Swinub and Horsea) and seven joined it (Gligar, Yanma, Starly, Drifloon, Buizel, Deino and Snom). Four strong Fairy types were added later (Clefairy, Mawile, Comfey and Impidimp) so there are real answers to Clair's dragons, bringing the roster to 110.
- Aces earned in one region are used in that region. The one carryover each way is a Hall of Fame partner: Mew (from Kanto's Professor Oak) in Johto, and Ho-Oh (from Johto's) in Kanto.

**The Silver Conference.** With all 8 Johto badges, the Victory Tournament opens. It's drawn as a bracket on the gym menu, and the rest of the field plays out around you as you advance. You face, in order:

- **Quarterfinal: Harrison**, who beat Darren in the preliminaries. His ace is Blaziken.
- **Semifinal: Gary Oak**, who beat Macy in the quarterfinals. His ace is Blastoise.
- **Final: Ash Ketchum**, who beat Jackson and Jon Dickson. His ace is a high-powered Pikachu, trained across two regions and far stronger than any Pikachu in the draft.
- **Professor Oak**, a special final battle at the top of the Bell Tower in Ecruteak City. His ace is Ho-Oh, and he lets you bring up to three aces. Beat him to enter the Johto Hall of Fame, and Ho-Oh becomes your partner in Kanto.

The Conference runs like the Kanto League: fully evolved drafts, a full six from every opponent, and each round hidden until you reach it. Wins show on the scoreboard. Guests never see it.

**Team Rocket.** Any gym challenge, in either region, has a 5% chance of turning into an ambush by Jessie, James and Meowth. They swipe two Pokémon from the pool and bring their own: Arbok and Weezing in Kanto, Wobbuffet and Victreebel in Johto, with Meowth last. Beat them once in a region and every Pokémon on your team gets +5% to every stat in that region from then on, aces included. The gym you were heading to is still waiting afterwards.

**Scoreboard achievements.** Under each trainer's record, every region they've started gets one emblem that climbs as they go. Its ring has a segment for each of the eight gyms, filling in as badges are won. The center shows the highest point reached: bronze for all eight badges, silver for clearing the Elite Four (Kanto) or reaching the Silver Conference final (Johto), gold for Champion, and gold with a star for the Hall of Fame. A trainer in both Halls of Fame gets a single **Pokémon Master** crest instead. The same emblems appear on the region tabs in the gym menu.

**Battle presentation.** Every gym, League and Team Rocket battle opens with a manga-style versus splash: the opponent's badge, title and taunt facing your team. Each arena has its own animated backdrop in the opponent's color (stone cracks for Brock, waves for Misty, a honeycomb for Bugsy, drifting fog for Morty, falling snow for Pryce, and so on). Opponents speak up when their ace takes the field, which also gets an entrance banner, when they're down to their last Pokémon, and when the battle ends. In every battle, two-player included, a row of pips under each Pokémon shows who's still standing, and an evolution stops the action for a short scene: the old name glows in its type color, flickers into the new form under a burst of light, and the new types are revealed along with the stat boost, or a late bloomer's Attack jump (tap to skip). Animations switch off on phones set to reduce motion.

**Battle music.** Every battle has original chiptune music, synthesized in the browser with no audio files: a rival theme for two-player battles, a theme for each of the sixteen gyms styled after its type (a stomping rock riff for Brock, a waltz for Erika, a menacing boss theme for Giovanni, a buzzing swarm for Bugsy, a haunting fog for Morty, a soaring dragon anthem for Clair, and so on), a League theme for the Elite Four, Gary and Professor Oak, a Silver Conference anthem, and a sneaky villain march for Team Rocket. Each result gets its own victory, defeat or draw jingle. Turn it on or off on the team screen or with the ♫ button during a battle; the choice is remembered on that device. Music gets quieter while narration reads aloud. On iPhone, the silent switch mutes it.

## Run it locally

Requires Node 18 or newer.

```bash
npm install
npm run dev
```

Then open the URL Vite prints. `npm run build` writes a static site to `dist/`.

## Publish with GitHub Pages

This repo includes a workflow (`.github/workflows/deploy.yml`) that builds and deploys the site on every push to `main`.

1. In the repo on GitHub, open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Push to `main` (or run the workflow by hand from the **Actions** tab). The site URL appears in the workflow run and on the Pages settings screen.

## Notes on running outside Claude

The game was first built as a Claude artifact, which provides two things this repo can't:

- **Saved records.** In Claude, the scoreboard and badges use the artifact's built-in storage. Here, `src/storage.js` swaps in the browser's `localStorage`, so records persist, but only in that browser on that device.
- **AI-written intro and epilogue.** In Claude, each battle opens and closes with a short AI-written scene. Outside Claude those requests have no API access, so the game uses its built-in fallback lines instead. All the move-by-move narration is local and works everywhere. Adding the AI scenes back would need a small server that holds an Anthropic API key; never put an API key in browser code.

## Project layout

```
src/App.jsx      the whole game: data, battle engine, computer AI, narration, screens
src/storage.js   localStorage stand-in for the artifact storage API
src/main.jsx     mounts the app
public/          app icon (home screen, browser tab) and web manifest
```

## Disclaimer

A non-commercial fan project. Pokémon and all related names are trademarks of Nintendo, Creatures Inc. and Game Freak. This project is not affiliated with or endorsed by them.

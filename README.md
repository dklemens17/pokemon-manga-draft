# The Draft

A pass-and-play Pokémon drafting game with manga-style battle narration, built as a single React component.

Every game deals a fresh pool of 15 from a roster of 110 Pokémon covering all nine generations, with no legendaries or mythicals. Trainers snake-draft three each (four each in 2v2), then battle. On each exchange the attacker picks a move and the defender chooses to **counter** (both hit) or **dodge** (speed decides the odds; a clean dodge punishes). Pokémon can evolve when they're low on HP, and can discover a **New Move** mid-fight that replaces whatever was chosen. Every beat is narrated in short manga-style prose.

Every line evolves into a final form worth fighting with. Sixteen lines are **late bloomers**: Magikarp, Abra, Ralts, Togepi, Marill, Litwick, Magnemite, Mareep, Smoochum, Toxel, Omanyte, Snom, Hoothoot, Ledyba, Voltorb and Slugma. They're weak when drafted, and their Attack at least doubles if they evolve. Magikarp's Attack goes from 15 to 150 as Gyarados, one of the strongest Pokémon in the game, so taking one into battle is a gamble that can pay off.

A roster review rebuilt nearly sixty final forms that were too weak or too lopsided to be worth evolving into. Ledian, Noctowl, Magcargo, Furret, Electrode, Wigglytuff, Raticate and Persian are now real fighters; every Eevee evolution is built for its own role; and Goodra, Corviknight, Staraptor, Lucario, Metagross, Dragapult and other late-game picks now hit as hard as they should. A few base forms with stats that made no sense were also fixed: Shuckle, Ditto, Delibird, Corsola, Absol, Hitmonlee and Hitmonchan. Golem, Aegislash and Machamp came down a little, since their defense or attack was far beyond anything else. The weakest tenth of fully evolved Pokémon went from a draft value of 55 to 79.

Movesets are spread across about 280 moves, so names rarely repeat: Pikachu fights with Electroweb, Krabby with Crabhammer, and each starter line has its own finisher. Moves of the same type sit at matching power, so variety doesn't change the balance.

On the draft screen each trainer has a color, and a row of pips shows the snake pick order. Each team has slots that fill in as you draft, with a strip underneath showing its type mix. The pool is always sorted by attack, highest first. Each card is tinted by its type and shows its four stats as big numbers over thin bars, Pokémon that evolve twice are marked **EVO ×2**, and late bloomers are marked **BLOOM** in gold. Tap a card for its scouting report: stats, its moves by role (attack, counter, dodge and the New Move it can discover), its evolution line (and, for a late bloomer, the Attack it grows into), and which of the other side's picks it hits hard or should watch out for.

## Modes

**2-Player Draft.** Two trainers share one device. Named trainers get a scoreboard record: wins, losses, draws, win percentage and an ELO-style grade. Leave a name blank to play as a guest (nothing is recorded).

- Tick **2v2 doubles** on the setup screen to draft four each and battle two at a time (see Doubles below).
- After the draft, each trainer taps a Pokémon to choose who leads. In 2v2, tap two to choose the opening pair: tapping a chosen one frees its spot, and with both spots taken, a new tap replaces the earlier pick. The rest of the team follows in draft order.

**VS Computer: Gym Challenge.** Three regions, Kanto, Johto and Hoenn, each with eight Gym Leaders in the order Ash earned his badges in the original anime and its own endgame. Switch regions with the tabs at the top of the gym menu; all three are open from the start. Each leader drafts and battles with their own skill level, so each region's ladder gets steadily harder.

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
- Beating Professor Oak in Kanto also makes **Mew** your partner in Johto and Hoenn: it joins your aces there.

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
- Aces earned in one region are used in that region. The exception is each region's partner, which joins your aces in the other two once you finish its region: **Mew** from Kanto's Professor Oak, **Ho-Oh** from Johto's, and **Rayquaza** from the Sky Pillar in Hoenn.

**The Silver Conference.** With all 8 Johto badges, the Victory Tournament opens. It's drawn as a bracket on the gym menu, and the rest of the field plays out around you as you advance. You face, in order:

- **Quarterfinal: Harrison**, who beat Darren in the preliminaries. His ace is Blaziken.
- **Semifinal: Gary Oak**, who beat Macy in the quarterfinals. His ace is Blastoise.
- **Final: Ash Ketchum**, who beat Jackson and Jon Dickson. His ace is a high-powered Pikachu, trained across two regions and far stronger than any Pikachu in the draft.
- **Professor Oak**, a special final battle at the top of the Bell Tower in Ecruteak City. His ace is Ho-Oh, and he lets you bring up to three aces. Beat him to enter the Johto Hall of Fame, and Ho-Oh becomes your partner in Kanto and Hoenn.

The Conference runs like the Kanto League: fully evolved drafts, a full six from every opponent, and each round hidden until you reach it. Wins show on the scoreboard. Guests never see it.

**Hoenn** is fought entirely in doubles: every gym, both villain teams and the final battle put two Pokémon per side on the field.

| # | Leader | Gym | Badge | Type | Team | Exclusive ace | Gym exclusives |
|---|--------|-----|-------|------|------|---------------|----------------|
| 1 | Roxanne | Rustboro City | Stone | Rock | 4 | Probopass | Relicanth |
| 2 | Brawly | Dewford Town | Knuckle | Fighting | 4 | Hariyama | Medicham |
| 3 | Wattson | Mauville City | Dynamo | Electric | 4 | Manectric | Plusle |
| 4 | Flannery | Lavaridge Town | Heat | Fire | 4 | Torkoal | Camerupt |
| 5 | Norman | Petalburg City | Balance | Normal | 6 | Slaking | Vigoroth, Linoone, Spinda |
| 6 | Winona | Fortree City | Feather | Flying | 6 | Altaria | Swellow, Pelipper, Tropius |
| 7 | Tate & Liza | Mossdeep City | Mind | Psychic | 6 | Solrock | Lunatone, Claydol, Grumpig |
| 8 | Juan | Sootopolis City | Rain | Water | 6 | Milotic | Whiscash, Crawdaunt, Sealeo |

- The first four leaders field four Pokémon (two drafted, one gym exclusive and their ace); the last four field a full six. Tuned the same way as the other regions: a type-counter player beats Roxanne about three times in four, Flannery about half the time, and Juan about one time in four.

**Magma, Aqua and the Sky Pillar.** With all 8 Hoenn badges, two paths open, and you can take them in either order. The gym menu draws them as two tracks that meet at the Sky Pillar:

- **Team Magma**: Admin **Tabitha** on Mt. Chimney (ace Camerupt), then leader **Maxie** in the Magma Hideout, whose ace is **Groudon**.
- **Team Aqua**: Admin **Shelly** at the Weather Institute (ace Sharpedo), then leader **Archie** in the Seafloor Cavern, whose ace is **Kyogre**.
- Beat a boss and their legendary chooses you: Groudon and Kyogre join your Hoenn aces. Mew and Ho-Oh join them too if you've finished Kanto or Johto.
- **Rayquaza** waits at the top of the Sky Pillar once both bosses are beaten. It has no trainer and drafts nothing: it's one Pokémon with 580 HP against your six, two of yours on the field at a time, and it attacks twice every turn. You can bring up to three aces. A strong drafter with no aces beats it about one time in six; bringing Groudon, Kyogre and a third ace turns that into most of the time. Beat it and Rayquaza becomes your partner in Kanto and Johto, tamed to the strength of Ho-Oh and Mew (120 HP instead of 580).
- All five draft fully evolved Pokémon, like the other regions' endgames. Wins show on the scoreboard; guests never see the path.

**Doubles and Synergy.** In a doubles battle each side has two Pokémon on the field. Turns still alternate, but in pairs: the attacking side picks a move and then a target for each of its Pokémon, and each targeted Pokémon picks its own counter or dodge (it sees exactly what's coming first). Faster attackers strike first; if a target goes down before a second attack lands, that attack hits the other foe, who has no time to prepare. When a Pokémon faints, its trainer sends in a replacement from the bench; with nobody left, the side fights on with one.

- **Moves that hit both foes**: ten big moves sweep the whole field in a double battle and strike both opposing Pokémon at once, each taking 75% of a normal hit: Earthquake, Heat Wave, Eruption, Blizzard, Boomburst, Dazzling Gleam, Petal Blizzard, Sludge Wave, Hurricane and Draco Meteor. They're drawn from the mid-battle New Moves where hitting everyone makes sense (a quake, a heat wave, a blizzard, a sound blast, a meteor shower...), and they spread whether they come as a New Move or were learned on a skill path. Their move buttons say ◎ HITS BOTH and skip the target choice; both foes get to counter or dodge; the hit lands with an effect frame on each foe and a screen shake, and the log tags it HITS BOTH FOES. The computer uses them too, when hitting both is worth more than one big hit. Counters and dodge-strikes still answer one Pokémon. They can join a Synergy tandem like any other move.
- **Synergy**: when both of a side's Pokémon use moves of the same type in one exchange, they attack in tandem: both moves land together as one combined strike at ×1.5 power, and each Pokémon it hits answers once (one counter, or one dodge against the whole strike) after it lands. It works on defense too: when both defenders strike back with the same type, their counters land together as one strike at ×1.5. The screen shakes, a SYNERGY! banner in the type's color slams across it, and the move buttons tag any choice that would make Synergy with the partner's pick.
- The computer plans its pairs with Synergy in mind.
- Quick Battle works in 2v2 too, leaving New Moves, Transform and Pokémon in trouble to you.

**Team Rocket.** Any gym challenge, in any region, has a 5% chance of turning into an ambush by Jessie, James and Meowth. They swipe two Pokémon from the pool and bring their own: Arbok and Weezing in Kanto, Wobbuffet and Victreebel in Johto, Seviper and Cacturne in Hoenn (where the ambush is a double battle), with Meowth last. Beat them once in a region and every Pokémon on your team gets +5% to every stat in that region from then on, aces included. The gym you were heading to is still waiting afterwards.

**Scoreboard titles.** Each trainer's scoreboard row has one tidy line of titles. Winning a region's championship earns its title: **Indigo Champ** for beating Champion Gary in Kanto, **Silver Champ** for winning the Silver Conference in Johto, and **Sky Champ** for calming Rayquaza in Hoenn. A title is silver until the region is finished all the way (its Hall of Fame; in Hoenn, Rayquaza is both), then it turns gold with a star. Finish all three regions and the titles fold into a single **Pokémon Master** crest. Next to the titles is the trainer's badge total. In the gym menu, each region tab keeps a ring emblem that fills in badge by badge, and the header shows that region's title.

**Battle presentation.** Every gym, League, villain and Team Rocket battle opens with a manga-style versus splash: the opponent's badge, title and taunt facing your team. Each arena has its own animated backdrop in the opponent's color (stone cracks for Brock, waves for Misty, a honeycomb for Bugsy, drifting fog for Morty, falling snow for Pryce, rising embers for Team Magma, deep water for Team Aqua, and so on). Opponents speak up when their ace takes the field, which also gets an entrance banner, when they're down to their last Pokémon, and when the battle ends. In every battle, two-player included, a row of pips under each Pokémon shows who's still standing, and an evolution stops the action for a short scene: the old name glows in its type color, flickers into the new form under a burst of light, and the new types are revealed along with the stat boost, or a late bloomer's Attack jump (tap to skip). Animations switch off on phones set to reduce motion.

**Big moments.**

- **New Move cut-in**: when a Pokémon discovers a New Move, a manga strip with speed lines slams across the screen with its name and the move in the type's color.
- **Last Pokémon**: when the opponent is down to their last Pokémon, the music speeds up, the arena's backdrop grows stronger and the screen's border pulses in their color. When you're down to your last one, the screen's edges pulse red like a heartbeat.
- **Streaks**: DOUBLE KO! (then TRIPLE KO! and UNSTOPPABLE!) when one of your Pokémon knocks out two or more in a row, and COMEBACK! when you win after being down to your last Pokémon while the opponent still had two or more.
- **Badge stamp**: a new gym badge spins in, flies down into its slot in the region's badge case and stamps in with a sparkle burst (tap to skip).
- **Rayquaza**: the Sky Pillar is a storm, with driving rain and lightning. Rayquaza's HP is a long boss bar across the top that shudders when hit, with lost HP lingering for a moment before it drains, and the screen jolts on each of its two attacks.
- **Groudon and Kyogre**: Groudon's arrival heats the screen up with rising embers; Kyogre's floods it with water. A trace of each stays at the edge of the screen while it's on the field. When it's your own Groudon or Kyogre, the arrival comes with THE LAND BURNS! or THE SEAS RISE!
- **Sound effects**: every hit has a synthesized sound for its type, plus effects for critical hits, dodges, knockouts, Synergy, New Moves, evolutions, the badge stamp and the legendaries' arrivals. They're on the same switch as the music.

None of these block a tap except the badge stamp, which you can tap through.

**Manga look.**

- **Effect frames**: every hit plays a hand-drawn impact on the card that was hit, in three quick frames like manga panels: a white flash, a burst shaped by the move's type (flame tongues, a splash crown, lightning forks, a leaf swirl, ice shards, a rock-shattering star, psychic ripples, a goo splat, wind arcs, or a classic impact star), then the burst breaking up. Each comes with a sound word (FWOOM, ZZAK, KRAK and so on), bigger and in gold with CRITICAL on a critical hit, smaller when it's not very effective, and the card jolts. Dodges and misses get speed lines and a WHIFF while the card slides aside.
- **Paper and ink**: a fine paper grain over the whole game, screentone dot shading on the versus splash and story panels, brush-ink frames, and brush strokes under the names on the versus splash.
- **Story panels**: the newest line of the story sits in a brush-framed panel, opponents speak in paper speech bubbles (Rayquaza gets a square narration box), and the result screen announces the winner over focus lines.

All the art is original and generated: the effect frames and brush shapes are SVG, and the paper grain is a small tiling image, all kept inside `src/App.jsx`.

**Battle music.** Every battle has original chiptune music, synthesized in the browser with no audio files: a rival theme for two-player battles, a theme for each of the 24 gyms styled after its type (a stomping rock riff for Brock, a waltz for Erika, a menacing boss theme for Giovanni, a buzzing swarm for Bugsy, a haunting fog for Morty, a soaring dragon anthem for Clair, surf rock for Brawly, a call-and-answer theme for the twins Tate & Liza, and so on), a League theme for the Elite Four, Gary and Professor Oak, a Silver Conference anthem, a heavy march for Teams Magma and Aqua, a thundering finale for Rayquaza, and a sneaky villain march for Team Rocket. Each result gets its own victory, defeat or draw jingle. Turn it on or off on the team screen or with the ♫ button during a battle; the choice is remembered on that device. Music gets quieter while narration reads aloud. On iPhone, the silent switch mutes it.

**Story Mode.** A Pokémon journey through Kanto, Johto and Hoenn, told in manga panels, with its own saves. Enter a trainer name to start a story; every name keeps its own, so any number of stories can run side by side, and the Story Mode lobby lists them all (each one shows its partner, chapter and badges). Story progress is separate from the Gym Challenge.

- **Your partner.** Choose from 21: Pikachu, Bulbasaur, Charmander, Squirtle, Chikorita, Cyndaquil, Totodile, Treecko, Torchic, Mudkip, Eevee, Growlithe, Vulpix, Abra, Gastly, Dratini, Larvitar, Gible, Ralts, Riolu and Magikarp. A partner that hasn't evolved never drops below 45 HP, Attack or Defense, so Abra and Magikarp can hold their own until they bloom.
- **Kanto.** Thirteen chapters follow the show's first season: Pallet Town and the Spearow storm, Team Rocket's debut in Viridian City, BROCK & ONIX, the Moon Stone at Mt. Moon, MISTY & STARMIE, the road south with the hidden village's Bulbasaur, the stray Charmander and the Squirtle Squad, LT. SURGE & RAICHU, the Lavender ghosts and SABRINA & KADABRA, ERIKA & GLOOM, the Safari Zone and KOGA & VENOMOTH, Blaine's riddles and BLAINE & MAGMAR, GIOVANNI & PERSIAN, and the Indigo League against Jeanette, Ritchie and, in the final, Gary, whose partner always has the type edge on yours. The writing is original. Short scenes are broken up by choices (some cost something, some give a Pokémon or a bond point), wild encounters and battles. Every trainer battle opens on a versus splash that pairs the trainer with their partner.
- **Johto.** When Kanto is done, ON TO JOHTO takes your whole team across the sea. Ten chapters follow the Johto seasons: Professor Elm offers Bayleef, Quilava or Croconaw, Gary is waiting in New Bark Town, Team Rocket follows you over, and Butch & Cassidy raid the Slowpoke Well. You'll meet FALKNER & PIDGEOT, BUGSY & SCYTHER, WHITNEY & MILTANK, MORTY & GENGAR, CHUCK & POLIWRATH, JASMINE & STEELIX, PRYCE & PILOSWINE and CLAIR & KINGDRA. Along the way there's the Bug-Catching Contest, a kimono girl's Eevee, the legendary beasts in the Burned Tower, the sick lighthouse Ampharos, the Whirl Islands, Lance and the red Gyarados at the Lake of Rage, and the dragon clan elder's question. The Silver Conference ends with Jackson, Gary (with his counter-partner again) and, in the final, HARRISON & BLAZIKEN.
- **Hoenn.** Hoenn battles two at a time: every trainer, Gym and villain battle is a double battle, and your first two Pokémon lead together. Wild Pokémon still come one at a time, so you can catch them. Twelve chapters follow the Advanced Generation seasons. Professor Birch offers Grovyle, Combusken or Marshtomp, May and Max join you, and Team Rocket goes double. You'll meet ROXANNE & NOSEPASS, BRAWLY & HARIYAMA, WATTSON & MAGNETON, FLANNERY & TORKOAL, NORMAN & SLAKING, WINONA & ALTARIA, TATE & LIZA with SOLROCK & LUNATONE, and JUAN & MILOTIC. Team Magma's MAXIE & CAMERUPT fight you on Mt. Chimney, Team Aqua's SHELLY & WAILORD and ARCHIE & SHARPEDO in the Seafloor Cavern. Then Groudon and Kyogre wake, and you have to climb the Sky Pillar and prove yourself to RAYQUAZA. That's a six-on-one boss battle in the storm, with Rayquaza acting twice a turn. Feebas waits in Sootopolis for anyone patient enough. The Ever Grande Conference ends with Morrison and TYSON & MEOWTH.
- **Levels carry on.** Your team keeps its levels from region to region (Kanto ends around 45, Johto around 65, Hoenn around 90).
- **Side quests.** Every town has one, 31 in all, offered after its Gym (or its big event) and before the road out: a ★ SIDE QUEST card with the story, who's asking and the reward. TAKE THE QUEST plays it out; NOT NOW asks once more, then passes it by for good. While a quest runs, a gold banner tracks its steps. Quests have their own choices, trainer battles (Bug Catcher Dex, the Fighting Dojo's Master, Burglar Rory in the Pokémon Mansion, Dragon Tamer Ryu, the Trick Master, Ace Trainers on both Victory Roads...) and wild Pokémon, and end in a QUEST COMPLETE! card with a fanfare. Rewards are vitamins, Poké Balls, XP, AP for the partner, and rare Pokémon you won't find in the tall grass: the Mt. Moon fossils, Staryu, Ditto, Snorlax, Hitmonlee or Hitmonchan, Aerodactyl, Togepi, Sudowoodo, Wobbuffet, Shuckle, Octillery, Garchomp, Gardevoir, Mawile, Cacturne, Seviper, Absol, Metagross and Goodra.
- **Vitamins.** HP Up, Protein, Iron and Carbos come from side quests. Use them on any Pokémon from its STATS tab on the team screen: each is worth 2 free training points in its stat, up to 3 per stat for each Pokémon, and they stay through Reset Tea.
- **Gyms are harder.** Gym Leaders, rivals, villain bosses, Rayquaza and the League finals play sharper and hit harder. They're tuned so a sharp player whose team is at the chapter's level, with whatever stat build, wins about 65% of the time on the first try. Training, exploring and side quests are how you tip the odds.
- **Grit.** Lose to a trainer and your team is fired up for the rematch: +5% Attack, Defense and Speed against that trainer for every loss, up to +20%, until you beat them. The result screen and the WHO WILL YOU SEND OUT? screen show it (REMATCH · GRIT +10%). First tries stay hard, but nobody hits a wall.
- **Showdowns.** Important battles (all 24 Gyms, rival battles, villain bosses and admins, Rayquaza, and League matches) open with a SHOWDOWN card instead of a one-line panel. It slams onto the page with a screen shake, a short synthesized sting and speed lines in the opponent's color. It shows what kind of battle it is and where, YOU VS their name in huge lettering, their taunt in a speech bubble, what's on the line (with the badge for Gyms), how many Pokémon they carry and of which types, and a threat rating from MANAGEABLE to OVERWHELMING. The rating compares your best level with the level the battle is tuned for (READY AT LV…), and a rematch shows your Grit. The battle button glows. Opponents are never drawn: only lettering, color, the badge and the lines.
- **Who goes first is up to you.** Every story battle starts with WHO WILL YOU SEND OUT? It shows what you're facing (the wild Pokémon, or the trainer's first Pokémon and how many more are waiting) and your whole party with HP, level and types. Each Pokémon gets matchup tags: STRONG VS the foe, ITS ATTACKS ARE RESISTED, WEAK TO THEIR ATTACKS or RESISTS THEIR ATTACKS. Tap one to send it out. In Hoenn's double battles, tap two. Pokémon that battle earn full XP, so the whole team grows, not just the partner. When one faints you still choose who comes in next. Wild battles go straight in after the pick.
- **Catching.** Wild battles add THROW BALL (it takes your attack turn; the lower its HP, the better your odds) and RUN. Each chapter has wild Pokémon from that stretch of the show, and Explore stops let you train and catch as long as you like. You carry six. When a new Pokémon arrives to a full party (a catch, a gift, or one that joins after a battle), the game asks: PARTY FULL! shows the newcomer above your party, and you tap the Pokémon it replaces (that one goes to the PC box) or keep the newcomer in the box for now. Every Pokémon Center opens the PC after healing, so you can swap anyone in from the box: tap a Pokémon on one side, then one on the other, and they trade places (or tap an empty slot). The team screen has the same SWAP POKÉMON screen, and a boxed Pokémon there gets a SWAP INTO PARTY button. Some Pokémon join through the story instead: Haunter in Lavender Town, a Clefairy at Mt. Moon if you take the Moon Stone, a "golden" Magikarp from a very honest salesman.
- **Joining the team is a big moment.** When a Pokémon joins through the story (a gift, a starter you're offered, one you win over in battle, or your first partner when a story begins), the page goes dark and a Poké Ball in its type color drops in, wobbles three times and bursts open in a flash of light (POP!). Its name slams onto the page with a JOINS THE TEAM! banner, then a card shows its types, level, stats, best move and where it's going (your party slot, or that the party is full and you'll choose next). It has its own synthesized fanfare and waits for a tap (a tap during the intro jumps to the end). Afterwards the story log keeps a NEW TEAMMATE panel for it. The Pokémon itself is never drawn: just the ball, the light and the lettering. With reduced motion on, the finished card appears at once.
- **Pokémon Centers** heal the team, restock Poké Balls and Potions, save a checkpoint, and offer the PC for swapping Pokémon. Lose a battle and you wake up at the last one, with your XP and training kept. HP carries over between battles until then.
- **Levels.** Pokémon earn XP from battles (the bench earns 60%, and even a loss earns half). There's no catch-up XP: levels come from the battles you choose to fight, so exploring and side quests matter. Training up to two levels ahead of the chapter's pace earns full XP; past that it tapers off. Each level gives natural growth plus 2 **stat points** and 1 **Ability Point (AP)**.
- **Training.** Training is part of the journey, not a menu. After every battle (and whenever a Pokémon joins the team), each Pokémon with points to spend is trained before the story goes on, one Pokémon and one choice at a time:
  1. **Stats.** Four big tiles: Health, Attack, Defense and Speed, each with its own color and symbol, its value, a bar, and what one tap adds. Tap to train; UNDO takes it back. Dots on each tile show its cost: a stat costs more once it has 16 points in it, and more again past 32, so maxing one stat is a real trade. When the points left won't cover a stat's cost (2 points, and Attack now costs 3), the button becomes SAVE 2 FOR ATTACK: the points carry over to the next level, and saved points can also be spent any time on the team screen's STATS tab. A new catch with lots of points can spend them all at once with a plan (Balanced, Attacker, Tank or Speedster).
  2. **Skills.** "Which path should it grow?" Every path is drawn as a track: eight tiers left to right, two skills per tier. Learned skills are filled in and joined by a line, the ones you could learn now pulse, and the ones you gave up are crossed out. Each path card says what's next ("TIER 3 · 3 AP: FLAMETHROWER OR FIRE MASTERY") or why it's waiting ("Opens at level 20"). Tap a path, and its two skills appear as big cards with OR between them. Each card is marked by what it does (NEW MOVE, POWER, GUARD, RECOVERY, SPEED, STATS or TEAMWORK) and says exactly what it does. Pick one, learn it, and a LEARNED! stamp lands. You can also SAVE your AP for a bigger skill later, or let a new catch AUTO-LEARN.
  3. **TRAINED!** A summary of its stats, then on to the next Pokémon, and back to the story.
- **Skill trees.** Besides the AP from each level, a Gym badge gives the partner a bond point. Every Pokémon has three or four branches: a **type branch** for each of its types (Charmander gains a Flying branch when it becomes Charizard), a **fighting style** slot (Striker, Guardian, Speedster or Tactician; single-type Pokémon that aren't partners get two), and for the partner a **signature branch** of its own (Pikachu's Stormchaser, Charmander's Tail Flame, Magikarp's Splash to Glory, and so on). Each branch has eight tiers, and each tier offers two options where you can only ever take one. Tiers open at levels 1, 8, 14, 20, 27 and 34 and cost 1, 2, 3, 4, 5 and 8 AP, so a branch costs 23 AP up to its peak and a Pokémon can only peak one branch by the Indigo League. Two more tiers open later: **MASTER** at level 50, in Johto (10 AP), and **LEGEND** at level 70, in Hoenn (14 AP). A full branch costs 47 AP, so even at the end a Pokémon masters about two of its three or four branches. The MASTER and LEGEND tiers bring the biggest moves (Sacred Fire, Psystrike, Precipice Blades, Frenzy Plant and so on) and the strongest abilities. The peaks are the big "gets": Pikachu's Electric branch peaks at Thunder as a regular attack (on the way it can take Static, Overcharge or Lightning Rod), its Stormchaser branch at Volt Tackle or Thunder Armor, with Grit (more damage below half HP) along the way.
- **What skills do.** New moves (up to four attacks, three counters and three dodge-strikes; learning a move twice sharpens that type instead), and in-battle abilities: damage boosts by type, on super-effective hits or below an HP threshold, crit chance and crit damage, stronger counters and dodge-strikes, better dodging, Afterimage (a failed dodge takes less), Endure (survive one knockout blow), Second Wind (heal once when low), Last Stand, opening bursts, momentum that builds with every hit, Vengeance when a teammate falls, life drain, thorns, resistances, and more. Endure, Second Wind and Vengeance announce themselves in the battle story. Erika gives you a **Reset Tea** that lets one Pokémon forget its training and start over. The team screen shows every Pokémon's paths as the same tracks (tap a dot for the skill, and spend saved AP there), its stats and its moves.
- **No repeated New Moves.** A Pokémon's mid-battle New Move never repeats a move it already knows: if it learned that move on a skill path (Golbat's Air Slash, say), the New Move becomes the next move of the same type at least as strong that it doesn't know yet (Drill Peck).
- **Learned moves are always upgrades.** In Story Mode every Pokémon starts with lighter versions of its usual moves: any starting move at least as strong as the weakest move of the same kind it could learn on its paths (its types, plus its signature path for a partner) is swapped for the strongest weaker move of the same type. So every move learned on a path beats every move it started with. The moves tab marks each move START or ★ LEARNED. Wild Pokémon use the same starting moves (a catch fights the way it did when you met it); trainers, leaders and the draft keep the usual moves, and trainer strength was re-tuned to the same win-rate targets.
- **Evolution** happens by level (starters at 16 and 36, and so on). A Pokémon that's ready can evolve in the middle of a battle when it's in trouble, or after the battle, where you can also say NOT YET and evolve it later from the team screen. Eevee chooses its evolution at level 20; Kirlia chooses between Gardevoir and Gallade. Pikachu's partner can turn down the Thunder Stone in Vermilion City and stay as it is for good, with 10% more of every stat.
- **Balance.** Every trainer in all three regions is tuned by simulation against a typical team at the chapter's level, with doubles in Hoenn. Gyms, Gary, the Johto and Hoenn finals and Rayquaza come out at about 70% on the first try, Magma and Aqua at about 75%, other trainers about 85%, and Team Rocket about 93% (they always blast off eventually). Every chapter has a Pokémon Center before its big battles.
- **Your partner in the draft.** When a trainer name in a two-player draft or the Gym Challenge matches a story, there's a 20% chance that trainer's story partner shows up in the pool, marked with a gold ★ and its level. Only that trainer can draft it. It uses its form's normal draft stats, plus its story skills and moves, and a small bonus (capped at 15%) from the stat points it trained with.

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
public/          app icon (home screen, browser tab) and web manifests (site.webmanifest installs as a standalone app; site-ios.webmanifest keeps iPhone/iPad home-screen icons opening in Safari, so saves stay in one place)
```

## Disclaimer

A non-commercial fan project. Pokémon and all related names are trademarks of Nintendo, Creatures Inc. and Game Freak. This project is not affiliated with or endorsed by them.

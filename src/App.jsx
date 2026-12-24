import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Swords } from 'lucide-react';

// ===================== DESIGN TOKENS =====================
const COLORS = {
  ink: '#211D1A', panel: '#2B2521', paper: '#EDE6D6', ash: '#9C9184',
  hairline: '#45392F', jade: '#3E8577', jadeBright: '#4FA393',
  hpGood: '#4FA393', hpMid: '#D9B54A', hpLow: '#C0503D',
};
const BLOOM_COLOR = '#F0C24B'; // late bloomers (Magikarp and co.): weak now, a powerhouse if they evolve
const FONT_DISPLAY = "'Big Shoulders Display', sans-serif";
const FONT_BODY = "'Work Sans', sans-serif";
const FONT_MONO = "'JetBrains Mono', monospace";

// ===================== MOVES =====================
const MOVES = {
  // Powers sit on the game's compressed scale (big moves top out around 90-100). Every Pokémon's
  // move slots were spread across this list so names repeat less; each slot kept its type and its
  // power within 5, and each kit's total power stayed within 10, so battles balance the same.
  // Normal
  'Transform':{type:'Normal',power:0}, 'Double Slap':{type:'Normal',power:40}, 'Fury Attack':{type:'Normal',power:40}, 'Fury Swipes':{type:'Normal',power:40},
  'Pound':{type:'Normal',power:40}, 'Quick Attack':{type:'Normal',power:40}, 'Scratch':{type:'Normal',power:40}, 'Tackle':{type:'Normal',power:40},
  'Covet':{type:'Normal',power:45}, 'Pay Day':{type:'Normal',power:45}, 'Rapid Spin':{type:'Normal',power:45}, 'Horn Attack':{type:'Normal',power:50}, 'Double Hit':{type:'Normal',power:55},
  'Headbutt':{type:'Normal',power:55}, 'Stomp':{type:'Normal',power:55}, 'Crush Claw':{type:'Normal',power:60}, 'Slash':{type:'Normal',power:60},
  'Swift':{type:'Normal',power:60}, 'Hyper Fang':{type:'Normal',power:65}, 'Mega Punch':{type:'Normal',power:65}, 'Slam':{type:'Normal',power:65},
  'Strength':{type:'Normal',power:65}, 'Body Slam':{type:'Normal',power:70}, 'Extreme Speed':{type:'Normal',power:70}, 'Take Down':{type:'Normal',power:70},
  'Double Edge':{type:'Normal',power:75}, 'Hyper Voice':{type:'Normal',power:80}, 'Skull Bash':{type:'Normal',power:90}, 'Boomburst':{type:'Normal',power:95},
  'Giga Impact':{type:'Normal',power:95}, 'Hyper Beam':{type:'Normal',power:95}, 'Last Resort':{type:'Normal',power:95},
  // Fire
  'Ember':{type:'Fire',power:40}, 'Fire Spin':{type:'Fire',power:40}, 'Flame Charge':{type:'Fire',power:45}, 'Fire Fang':{type:'Fire',power:55},
  'Incinerate':{type:'Fire',power:55}, 'Flame Burst':{type:'Fire',power:60}, 'Flame Wheel':{type:'Fire',power:60}, 'Fire Punch':{type:'Fire',power:65},
  'Mystical Fire':{type:'Fire',power:65}, 'Blaze Kick':{type:'Fire',power:70}, 'Lava Plume':{type:'Fire',power:70}, 'Fiery Dance':{type:'Fire',power:75},
  'Heat Crash':{type:'Fire',power:75}, 'Flamethrower':{type:'Fire',power:80}, 'Heat Wave':{type:'Fire',power:85}, 'Inferno':{type:'Fire',power:85},
  'Fire Blast':{type:'Fire',power:90}, 'Flare Blitz':{type:'Fire',power:90}, 'Blast Burn':{type:'Fire',power:95}, 'Eruption':{type:'Fire',power:95},
  'Overheat':{type:'Fire',power:95}, 'Sacred Fire':{type:'Fire',power:100},
  'Precipice Blades':{type:'Ground',power:100}, 'Origin Pulse':{type:'Water',power:100}, 'Dragon Ascent':{type:'Flying',power:100},
  // Water
  'Aqua Jet':{type:'Water',power:40}, 'Bubble':{type:'Water',power:40}, 'Water Gun':{type:'Water',power:40}, 'Whirlpool':{type:'Water',power:40},
  'Chilling Water':{type:'Water',power:45}, 'Water Shuriken':{type:'Water',power:45}, 'Brine':{type:'Water',power:55}, 'Bubble Beam':{type:'Water',power:55},
  'Octazooka':{type:'Water',power:60}, 'Water Pulse':{type:'Water',power:60}, 'Aqua Tail':{type:'Water',power:65}, 'Razor Shell':{type:'Water',power:65},
  'Dive':{type:'Water',power:70}, 'Scald':{type:'Water',power:70}, 'Waterfall':{type:'Water',power:70}, 'Liquidation':{type:'Water',power:75},
  'Muddy Water':{type:'Water',power:75}, 'Surf':{type:'Water',power:75}, 'Crabhammer':{type:'Water',power:85}, 'Hydro Pump':{type:'Water',power:90},
  'Wave Crash':{type:'Water',power:90}, 'Hydro Cannon':{type:'Water',power:95},
  // Electric
  'Nuzzle':{type:'Electric',power:35}, 'Thunder Shock':{type:'Electric',power:40}, 'Charge Beam':{type:'Electric',power:45}, 'Electroweb':{type:'Electric',power:45},
  'Shock Wave':{type:'Electric',power:55}, 'Spark':{type:'Electric',power:55}, 'Thunder Fang':{type:'Electric',power:55}, 'Discharge':{type:'Electric',power:60},
  'Electro Ball':{type:'Electric',power:60}, 'Thunder Punch':{type:'Electric',power:65}, 'Overdrive':{type:'Electric',power:75}, 'Wild Charge':{type:'Electric',power:75},
  'Thunderbolt':{type:'Electric',power:80}, 'Supercell Slam':{type:'Electric',power:85}, 'Zap Cannon':{type:'Electric',power:95}, 'Thunder':{type:'Electric',power:100},
  'Volt Tackle':{type:'Electric',power:100},
  // Grass
  'Absorb':{type:'Grass',power:35}, 'Leafage':{type:'Grass',power:40}, 'Mega Drain':{type:'Grass',power:40}, 'Bullet Seed':{type:'Grass',power:45},
  'Trailblaze':{type:'Grass',power:45}, 'Vine Whip':{type:'Grass',power:45}, 'Razor Leaf':{type:'Grass',power:55}, 'Leaf Tornado':{type:'Grass',power:60},
  'Magical Leaf':{type:'Grass',power:60}, 'Flower Trick':{type:'Grass',power:65}, 'Giga Drain':{type:'Grass',power:65}, 'Seed Bomb':{type:'Grass',power:65},
  'Leaf Blade':{type:'Grass',power:75}, 'Power Whip':{type:'Grass',power:85}, 'Solar Beam':{type:'Grass',power:85}, 'Petal Dance':{type:'Grass',power:90}, 'Petal Blizzard':{type:'Grass',power:90},
  'Wood Hammer':{type:'Grass',power:90}, 'Frenzy Plant':{type:'Grass',power:95}, 'Leaf Storm':{type:'Grass',power:95},
  // Ice
  'Powder Snow':{type:'Ice',power:35}, 'Ice Shard':{type:'Ice',power:40}, 'Icicle Spear':{type:'Ice',power:45}, 'Icy Wind':{type:'Ice',power:45},
  'Frost Breath':{type:'Ice',power:55}, 'Aurora Beam':{type:'Ice',power:60}, 'Avalanche':{type:'Ice',power:60}, 'Ice Fang':{type:'Ice',power:60},
  'Freeze-Dry':{type:'Ice',power:65}, 'Ice Punch':{type:'Ice',power:65}, 'Ice Spinner':{type:'Ice',power:70}, 'Icicle Crash':{type:'Ice',power:75},
  'Ice Beam':{type:'Ice',power:80}, 'Blizzard':{type:'Ice',power:95},
  // Fighting
  'Mach Punch':{type:'Fighting',power:40}, 'Rock Smash':{type:'Fighting',power:40}, 'Double Kick':{type:'Fighting',power:45}, 'Karate Chop':{type:'Fighting',power:45},
  'Low Kick':{type:'Fighting',power:50}, 'Force Palm':{type:'Fighting',power:55}, 'Drain Punch':{type:'Fighting',power:60}, 'Brick Break':{type:'Fighting',power:65},
  'Sky Uppercut':{type:'Fighting',power:70}, 'Sacred Sword':{type:'Fighting',power:75}, 'Cross Chop':{type:'Fighting',power:80}, 'Hammer Arm':{type:'Fighting',power:80},
  'Close Combat':{type:'Fighting',power:85}, 'Dynamic Punch':{type:'Fighting',power:85}, 'Focus Blast':{type:'Fighting',power:90}, 'High Jump Kick':{type:'Fighting',power:90},
  'Superpower':{type:'Fighting',power:90},
  // Poison
  'Poison Sting':{type:'Poison',power:35}, 'Smog':{type:'Poison',power:35}, 'Acid':{type:'Poison',power:45}, 'Clear Smog':{type:'Poison',power:45},
  'Poison Fang':{type:'Poison',power:45}, 'Poison Tail':{type:'Poison',power:45}, 'Sludge':{type:'Poison',power:55}, 'Venoshock':{type:'Poison',power:55},
  'Poison Jab':{type:'Poison',power:60}, 'Cross Poison':{type:'Poison',power:70}, 'Gunk Shot':{type:'Poison',power:70}, 'Sludge Bomb':{type:'Poison',power:75},
  'Sludge Wave':{type:'Poison',power:85},
  // Ground
  'Mud Slap':{type:'Ground',power:30}, 'Sand Tomb':{type:'Ground',power:35}, 'Bone Rush':{type:'Ground',power:50}, 'Bulldoze':{type:'Ground',power:50},
  'Mud Shot':{type:'Ground',power:50}, 'Bone Club':{type:'Ground',power:55}, 'Mud Bomb':{type:'Ground',power:55}, 'Dig':{type:'Ground',power:60},
  'Scorching Sands':{type:'Ground',power:65}, 'Stomping Tantrum':{type:'Ground',power:65}, 'Earth Power':{type:'Ground',power:85}, 'High Horsepower':{type:'Ground',power:85},
  'Earthquake':{type:'Ground',power:90},
  // Flying
  'Peck':{type:'Flying',power:35}, 'Gust':{type:'Flying',power:40}, 'Air Cutter':{type:'Flying',power:50}, 'Pluck':{type:'Flying',power:50},
  'Wing Attack':{type:'Flying',power:50}, 'Acrobatics':{type:'Flying',power:55}, 'Aerial Ace':{type:'Flying',power:55}, 'Dual Wingbeat':{type:'Flying',power:60},
  'Air Slash':{type:'Flying',power:70}, 'Drill Peck':{type:'Flying',power:70}, 'Fly':{type:'Flying',power:75}, 'Hurricane':{type:'Flying',power:85},
  'Brave Bird':{type:'Flying',power:90}, 'Sky Attack':{type:'Flying',power:95},
  // Psychic
  'Confusion':{type:'Psychic',power:45}, 'Psywave':{type:'Psychic',power:45}, 'Heart Stamp':{type:'Psychic',power:55}, 'Psycho Cut':{type:'Psychic',power:55},
  'Psybeam':{type:'Psychic',power:60}, 'Zen Headbutt':{type:'Psychic',power:65}, 'Extrasensory':{type:'Psychic',power:70}, 'Psyshock':{type:'Psychic',power:75},
  'Psychic':{type:'Psychic',power:80}, 'Dream Eater':{type:'Psychic',power:90}, 'Future Sight':{type:'Psychic',power:95}, 'Psystrike':{type:'Psychic',power:95},
  // Bug
  'Infestation':{type:'Bug',power:35}, 'Struggle Bug':{type:'Bug',power:35}, 'Bug Bite':{type:'Bug',power:40}, 'Fury Cutter':{type:'Bug',power:40},
  'Fell Stinger':{type:'Bug',power:45}, 'Pin Missile':{type:'Bug',power:45}, 'Silver Wind':{type:'Bug',power:55}, 'Skitter Smack':{type:'Bug',power:55},
  'Signal Beam':{type:'Bug',power:60}, 'U-turn':{type:'Bug',power:60}, 'Leech Life':{type:'Bug',power:65}, 'Lunge':{type:'Bug',power:65},
  'X-Scissor':{type:'Bug',power:65}, 'Bug Buzz':{type:'Bug',power:75}, 'Megahorn':{type:'Bug',power:85},
  // Rock
  'Accelerock':{type:'Rock',power:40}, 'Rollout':{type:'Rock',power:40}, 'Rock Throw':{type:'Rock',power:45}, 'Smack Down':{type:'Rock',power:45},
  'Rock Tomb':{type:'Rock',power:50}, 'Ancient Power':{type:'Rock',power:55}, 'Rock Blast':{type:'Rock',power:65}, 'Power Gem':{type:'Rock',power:70},
  'Rock Slide':{type:'Rock',power:70}, 'Stone Edge':{type:'Rock',power:85}, 'Head Smash':{type:'Rock',power:90}, 'Rock Wrecker':{type:'Rock',power:100},
  // Ghost
  'Astonish':{type:'Ghost',power:35}, 'Lick':{type:'Ghost',power:35}, 'Shadow Sneak':{type:'Ghost',power:40}, 'Hex':{type:'Ghost',power:55},
  'Ominous Wind':{type:'Ghost',power:55}, 'Shadow Punch':{type:'Ghost',power:55}, 'Shadow Claw':{type:'Ghost',power:60}, 'Shadow Ball':{type:'Ghost',power:75},
  'Spirit Shackle':{type:'Ghost',power:75}, 'Phantom Force':{type:'Ghost',power:90}, 'Poltergeist':{type:'Ghost',power:95},
  // Dragon
  'Dragon Rage':{type:'Dragon',power:35}, 'Twister':{type:'Dragon',power:45}, 'Dual Chop':{type:'Dragon',power:50}, 'Breaking Swipe':{type:'Dragon',power:55},
  'Dragon Breath':{type:'Dragon',power:55}, 'Dragon Tail':{type:'Dragon',power:55}, 'Dragon Darts':{type:'Dragon',power:60}, 'Scale Shot':{type:'Dragon',power:60},
  'Dragon Claw':{type:'Dragon',power:75}, 'Dragon Pulse':{type:'Dragon',power:80}, 'Dragon Rush':{type:'Dragon',power:85}, 'Glaive Rush':{type:'Dragon',power:95},
  'Outrage':{type:'Dragon',power:95}, 'Draco Meteor':{type:'Dragon',power:100},
  // Dark
  'Pursuit':{type:'Dark',power:40}, 'Assurance':{type:'Dark',power:50}, 'Brutal Swing':{type:'Dark',power:55}, 'Feint Attack':{type:'Dark',power:55},
  'Sucker Punch':{type:'Dark',power:55}, 'Bite':{type:'Dark',power:60}, 'Knock Off':{type:'Dark',power:60}, 'Night Slash':{type:'Dark',power:65},
  'Crunch':{type:'Dark',power:70}, 'Throat Chop':{type:'Dark',power:70}, 'Dark Pulse':{type:'Dark',power:75}, 'Night Daze':{type:'Dark',power:75},
  'Foul Play':{type:'Dark',power:80}, 'Darkest Lariat':{type:'Dark',power:85},
  // Steel
  'Bullet Punch':{type:'Steel',power:40}, 'Metal Claw':{type:'Steel',power:45}, 'Magnet Bomb':{type:'Steel',power:55}, 'Steel Wing':{type:'Steel',power:55},
  'Gyro Ball':{type:'Steel',power:60}, 'Smart Strike':{type:'Steel',power:60}, 'Iron Tail':{type:'Steel',power:65}, 'Iron Head':{type:'Steel',power:70},
  'Flash Cannon':{type:'Steel',power:80}, 'Heavy Slam':{type:'Steel',power:85}, 'Meteor Mash':{type:'Steel',power:90}, 'Steel Beam':{type:'Steel',power:95}, 'Gigaton Hammer':{type:'Steel',power:100},
  // Fairy
  'Disarming Voice':{type:'Fairy',power:45}, 'Fairy Wind':{type:'Fairy',power:45}, 'Draining Kiss':{type:'Fairy',power:55}, 'Play Rough':{type:'Fairy',power:70},
  'Dazzling Gleam':{type:'Fairy',power:75}, 'Moonblast':{type:'Fairy',power:80}, 'Spirit Break':{type:'Fairy',power:85},
};

// ===================== TYPE CHART =====================
const TYPE_CHART = {
  Normal:   { strong:[], weak:['Rock','Steel'], immune:['Ghost'] },
  Fire:     { strong:['Grass','Ice','Bug','Steel'], weak:['Fire','Water','Rock','Dragon'] },
  Water:    { strong:['Fire','Ground','Rock'], weak:['Water','Grass','Dragon'] },
  Electric: { strong:['Water','Flying'], weak:['Electric','Grass','Dragon'], immune:['Ground'] },
  Grass:    { strong:['Water','Ground','Rock'], weak:['Fire','Grass','Poison','Flying','Bug','Dragon','Steel'] },
  Ice:      { strong:['Grass','Ground','Flying','Dragon'], weak:['Fire','Water','Ice','Steel'] },
  Fighting: { strong:['Normal','Ice','Rock','Dark','Steel'], weak:['Poison','Flying','Psychic','Bug','Fairy'], immune:['Ghost'] },
  Poison:   { strong:['Grass','Fairy'], weak:['Poison','Ground','Rock','Ghost'], immune:['Steel'] },
  Ground:   { strong:['Fire','Electric','Poison','Rock','Steel'], weak:['Grass','Bug'], immune:['Flying'] },
  Flying:   { strong:['Grass','Fighting','Bug'], weak:['Electric','Rock','Steel'] },
  Psychic:  { strong:['Fighting','Poison'], weak:['Psychic','Steel'], immune:['Dark'] },
  Bug:      { strong:['Grass','Psychic','Dark'], weak:['Fire','Fighting','Poison','Flying','Ghost','Steel','Fairy'] },
  Rock:     { strong:['Fire','Ice','Flying','Bug'], weak:['Fighting','Ground','Steel'] },
  Ghost:    { strong:['Psychic','Ghost'], weak:['Dark'], immune:['Normal'] },
  Dragon:   { strong:['Dragon'], weak:['Steel'], immune:['Fairy'] },
  Dark:     { strong:['Psychic','Ghost'], weak:['Fighting','Dark','Fairy'] },
  Steel:    { strong:['Ice','Rock','Fairy'], weak:['Fire','Water','Steel','Electric'] },
  Fairy:    { strong:['Fighting','Dragon','Dark'], weak:['Fire','Poison','Steel'] },
};

function getEffectiveness(moveType, defenderTypes) {
  let mult = 1;
  const chart = TYPE_CHART[moveType];
  if (!chart) return mult;
  for (const dType of defenderTypes) {
    if (chart.immune && chart.immune.includes(dType)) return 0;
    if (chart.strong.includes(dType)) mult *= 2;
    else if (chart.weak.includes(dType)) mult *= 0.5;
  }
  return mult;
}

// ===================== POKEMON DB =====================
function mon(name, types, hp, atk, def, spd, attack, counter, dodge, finishing, evo) {
  return { name, types, stats:{hp,atk,def,spd}, moves:{attack,counter,dodge}, finishing, evolvesTo: evo || null };
}

const POKEMON_DB = [
  mon('Bulbasaur', ['Grass','Poison'], 45,49,49,45, ['Vine Whip','Clear Smog'],['Quick Attack','Swift'],['Razor Leaf','Sludge'], ['Solar Beam'], {name:'Ivysaur', types:['Grass','Poison'], mult:1.3, evolvesTo:{name:'Venusaur', types:['Grass','Poison'], mult:1.4}}),
  mon('Charmander', ['Fire'], 39,52,43,65, ['Fire Spin','Slash'],['Scratch','Flame Burst'],['Flamethrower','Aerial Ace'], ['Blast Burn'], {name:'Charmeleon', types:['Fire'], mult:1.3, evolvesTo:{name:'Charizard', types:['Fire','Flying'], mult:1.4}}),
  mon('Squirtle', ['Water'], 44,48,65,43, ['Water Gun','Ice Fang'],['Rapid Spin','Knock Off'],['Aqua Tail','Strength'], ['Hydro Cannon'], {name:'Wartortle', types:['Water'], mult:1.3, evolvesTo:{name:'Blastoise', types:['Water'], mult:1.4}}),
  mon('Pikachu', ['Electric'], 35,55,40,90, ['Electroweb','Iron Tail'],['Quick Attack','Take Down'],['Thunderbolt','Swift'], ['Thunder'], {name:'Raichu', types:['Electric'], stats:[70,95,65,115]}),
  mon('Eevee', ['Normal'], 55,55,50,55, ['Covet','Extrasensory'],['Quick Attack','Swift'],['Feint Attack','Headbutt'], ['Last Resort'], {branch:[
    {name:'Vaporeon', types:['Water'], stats:[110,88,62,65], note:'A Water Stone glimmers in the light.'},
    {name:'Jolteon', types:['Electric'], stats:[72,100,65,130], note:'A Thunder Stone crackles with energy.'},
    {name:'Flareon', types:['Fire'], stats:[70,108,62,65], note:'A Fire Stone glows warm to the touch.'},
    {name:'Espeon', types:['Psychic'], stats:[70,108,62,110], note:'Their bond deepens as dawn breaks.'},
    {name:'Umbreon', types:['Dark'], stats:[92,70,105,65], note:'Their bond deepens under the moonlit sky.'},
    {name:'Leafeon', types:['Grass'], stats:[66,100,100,90], note:'The scent of fresh leaves drifts through the air.'},
    {name:'Glaceon', types:['Ice'], stats:[66,105,95,62], note:'A crystalline chill spreads through the air.'},
    {name:'Sylveon', types:['Fairy'], stats:[92,105,70,62], note:'Ribbons of soft light swirl warmly around them.'},
  ]}),
  mon('Rattata', ['Normal'], 35,56,35,72, ['Quick Attack','Sucker Punch'],['Tackle','Headbutt'],['Hyper Fang','Strength'], ['Giga Impact'], {name:'Raticate', types:['Normal'], stats:[70,90,65,100]}),
  mon('Ekans', ['Poison'], 35,60,44,55, ['Poison Sting','Crunch'],['Knock Off','Sludge'],['Poison Fang','Gunk Shot'], ['Sludge Bomb'], {name:'Arbok', types:['Poison'], stats:[72,95,70,82]}),
  mon('Sandshrew', ['Ground'], 50,75,85,40, ['Sand Tomb','Rock Throw'],['Scratch','Night Slash'],['Dig','Rock Slide'], ['Earth Power'], {name:'Sandslash', types:['Ground'], mult:1.3}),
  mon('Vulpix', ['Fire'], 38,41,40,65, ['Fire Spin','Powder Snow'],['Quick Attack','Flame Burst'],['Heat Wave','Confusion'], ['Inferno'], {name:'Ninetales', types:['Fire'], stats:[78,80,75,100]}),
  mon('Growlithe', ['Fire'], 55,70,45,60, ['Ember','Crunch'],['Bite','Fire Fang'],['Flame Wheel','Swift'], ['Flare Blitz'], {name:'Arcanine', types:['Fire'], mult:1.4}),
  mon('Abra', ['Psychic'], 30,20,15,90, ['Confusion','Shadow Ball'],['Psybeam','Feint Attack'],['Psyshock','Extrasensory'], ['Future Sight'], {name:'Kadabra', types:['Psychic'], stats:[40,120,30,105], evolvesTo:{name:'Alakazam', types:['Psychic'], stats:[55,135,50,120]}}),
  mon('Machop', ['Fighting'], 70,80,50,35, ['Karate Chop','Ice Punch'],['Force Palm','Rock Slide'],['Cross Chop','Brick Break'], ['Dynamic Punch'], {name:'Machoke', types:['Fighting'], mult:1.3, evolvesTo:{name:'Machamp', types:['Fighting'], stats:[105,135,85,60]}}),
  mon('Geodude', ['Rock','Ground'], 40,80,100,20, ['Rock Throw','Sand Tomb'],['Tackle','Mud Shot'],['Rock Blast','Dig'], ['Head Smash'], {name:'Graveler', types:['Rock','Ground'], mult:1.3, evolvesTo:{name:'Golem', types:['Rock','Ground'], stats:[85,125,130,45]}}),
  mon('Drowzee', ['Psychic'], 50,45,65,42, ['Confusion','Icy Wind'],['Headbutt','Take Down'],['Psychic','Zen Headbutt'], ['Dream Eater'], {name:'Hypno', types:['Psychic'], stats:[88,78,85,65]}),
  mon('Magnemite', ['Electric','Steel'], 35,35,70,45, ['Thunder Shock','Flash Cannon'],['Metal Claw','Electro Ball'],['Wild Charge','Magnet Bomb'], ['Thunder'], {name:'Magneton', types:['Electric','Steel'], stats:[50,115,95,70], evolvesTo:{name:'Magnezone', types:['Electric','Steel'], stats:[70,130,115,70]}}),
  mon('Dratini', ['Dragon'], 41,64,45,50, ['Dragon Rage','Aqua Tail'],['Twister','Icy Wind'],['Dragon Pulse','Iron Tail'], ['Draco Meteor'], {name:'Dragonair', types:['Dragon'], mult:1.3, evolvesTo:{name:'Dragonite', types:['Dragon','Flying'], mult:1.45}}),
  mon('Chikorita', ['Grass'], 45,49,65,32, ['Trailblaze','Swift'],['Tackle','Body Slam'],['Razor Leaf','Magical Leaf'], ['Solar Beam'], {name:'Bayleef', types:['Grass'], mult:1.25, evolvesTo:{name:'Meganium', types:['Grass'], mult:1.35}}),
  mon('Cyndaquil', ['Fire'], 39,52,43,65, ['Flame Charge','Stomping Tantrum'],['Scratch','Incinerate'],['Flamethrower','Flame Wheel'], ['Inferno'], {name:'Quilava', types:['Fire'], mult:1.3, evolvesTo:{name:'Typhlosion', types:['Fire'], mult:1.4}}),
  mon('Totodile', ['Water'], 50,65,64,43, ['Water Gun','Crunch'],['Knock Off','Ice Fang'],['Scald','Crush Claw'], ['Hydro Cannon'], {name:'Croconaw', types:['Water'], mult:1.3, evolvesTo:{name:'Feraligatr', types:['Water'], mult:1.4}}),
  mon('Hoothoot', ['Normal','Flying'], 60,30,30,50, ['Gust','Confusion'],['Fury Attack','Swift'],['Air Slash','Pluck'], ['Hyper Beam'], {name:'Noctowl', types:['Normal','Flying'], stats:[100,80,62,72]}),
  mon('Ledyba', ['Bug','Flying'], 40,20,30,55, ['Bug Bite','Dual Wingbeat'],['Gust','Silver Wind'],['Lunge','Struggle Bug'], ['Megahorn'], {name:'Ledian', types:['Bug','Flying'], stats:[80,80,75,90]}),
  mon('Spinarak', ['Bug','Poison'], 40,60,40,30, ['Pin Missile','Poison Jab'],['Poison Sting','Skitter Smack'],['U-turn','Poison Fang'], ['Megahorn'], {name:'Ariados', types:['Bug','Poison'], stats:[75,90,72,45]}),
  mon('Chinchou', ['Water','Electric'], 75,38,38,67, ['Water Gun','Spark'],['Charge Beam','Bubble'],['Bubble Beam','Discharge'], ['Hydro Pump'], {name:'Lanturn', types:['Water','Electric'], stats:[115,75,66,70]}),
  mon('Natu', ['Psychic','Flying'], 40,50,45,70, ['Peck','Extrasensory'],['Psywave','Drill Peck'],['Psychic','Acrobatics'], ['Dream Eater'], {name:'Xatu', types:['Psychic','Flying'], stats:[72,92,70,98]}),
  mon('Mareep', ['Electric'], 55,40,40,35, ['Thunder Shock','Headbutt'],['Tackle','Electro Ball'],['Wild Charge','Discharge'], ['Thunder'], {name:'Flaaffy', types:['Electric'], stats:[70,80,55,45], evolvesTo:{name:'Ampharos', types:['Electric'], stats:[90,115,85,55]}}),
  mon('Hoppip', ['Grass','Flying'], 35,35,40,50, ['Gust','Giga Drain'],['Bullet Seed','Air Cutter'],['Air Slash','Seed Bomb'], ['Solar Beam'], {name:'Skiploom', types:['Grass','Flying'], mult:1.2, evolvesTo:{name:'Jumpluff', types:['Grass','Flying'], stats:[80,78,78,110]}}),
  mon('Wooper', ['Water','Ground'], 55,45,45,15, ['Whirlpool','Mud Shot'],['Sand Tomb','Chilling Water'],['Earth Power','Aqua Tail'], ['Hydro Pump'], {name:'Quagsire', types:['Water','Ground'], stats:[95,84,82,35]}),
  mon('Snubbull', ['Fairy'], 60,80,50,30, ['Fairy Wind','Knock Off'],['Covet','Headbutt'],['Play Rough','Crunch'], ['Dazzling Gleam'], {name:'Granbull', types:['Fairy'], mult:1.3}),
  mon('Teddiursa', ['Normal'], 60,80,50,50, ['Fury Swipes','Brutal Swing'],['Slash','Crush Claw'],['Mega Punch','Throat Chop'], ['Giga Impact'], {name:'Ursaring', types:['Normal'], mult:1.35, evolvesTo:{name:'Ursaluna', types:['Ground','Normal'], mult:1.3}}),
  mon('Houndour', ['Dark','Fire'], 45,60,30,65, ['Ember','Dark Pulse'],['Brutal Swing','Flame Burst'],['Inferno','Assurance'], ['Foul Play'], {name:'Houndoom', types:['Dark','Fire'], stats:[78,100,62,95]}),
  mon('Larvitar', ['Rock','Ground'], 50,64,50,41, ['Rock Tomb','Sand Tomb'],['Brutal Swing','Throat Chop'],['Rock Blast','Mud Shot'], ['Stone Edge'], {name:'Pupitar', types:['Rock','Ground'], mult:1.3, evolvesTo:{name:'Tyranitar', types:['Rock','Dark'], mult:1.45}}),
  mon('Ralts', ['Psychic','Fairy'], 30,25,25,40, ['Psywave','Disarming Voice'],['Fairy Wind','Extrasensory'],['Psychic','Draining Kiss'], ['Future Sight'], {name:'Kirlia', types:['Psychic','Fairy'], stats:[38,85,35,50], evolvesTo:{branch:[
    {name:'Gardevoir', types:['Psychic','Fairy'], stats:[68,125,75,80], note:'It vows to protect its trainer with everything it has.'},
    {name:'Gallade', types:['Psychic','Fighting'], stats:[68,125,75,80], note:'A Dawn Stone flashes, and blades extend from its arms.'},
  ]}}),
  mon('Poochyena', ['Dark'], 35,55,35,35, ['Sucker Punch','Headbutt'],['Tackle','Assurance'],['Dark Pulse','Take Down'], ['Foul Play'], {name:'Mightyena', types:['Dark'], stats:[75,92,70,72]}),
  mon('Oddish', ['Grass','Poison'], 45,50,55,30, ['Mega Drain','Gunk Shot'],['Acid','Absorb'],['Magical Leaf','Sludge'], ['Petal Dance'], {name:'Gloom', types:['Grass','Poison'], mult:1.25, evolvesTo:{name:'Vileplume', types:['Grass','Poison'], mult:1.35}}),
  mon('Bellsprout', ['Grass','Poison'], 50,75,35,40, ['Vine Whip','Poison Jab'],['Acid','Giga Drain'],['Razor Leaf','Gunk Shot'], ['Power Whip'], {name:'Weepinbell', types:['Grass','Poison'], mult:1.25, evolvesTo:{name:'Victreebel', types:['Grass','Poison'], mult:1.35}}),
  mon('Meowth', ['Normal'], 40,45,35,90, ['Fury Swipes','Assurance'],['Feint Attack','Slam'],['Slash','Dark Pulse'], ['Hyper Beam'], {name:'Persian', types:['Normal'], stats:[75,85,65,115]}),
  mon('Psyduck', ['Water'], 50,52,48,55, ['Water Gun','Zen Headbutt'],['Confusion','Whirlpool'],['Dive','Ice Punch'], ['Hydro Pump'], {name:'Golduck', types:['Water'], stats:[80,88,76,85]}),
  mon('Mankey', ['Fighting'], 40,80,35,70, ['Karate Chop','Throat Chop'],['Low Kick','Brick Break'],['Cross Chop','Rock Slide'], ['Superpower'], {name:'Primeape', types:['Fighting'], mult:1.3, evolvesTo:{name:'Annihilape', types:['Fighting','Ghost'], mult:1.35}}),
  mon('Doduo', ['Normal','Flying'], 35,85,45,75, ['Peck','Stomp'],['Fury Attack','Pluck'],['Dual Wingbeat','Drill Peck'], ['Giga Impact'], {name:'Dodrio', types:['Normal','Flying'], stats:[70,105,65,105]}),
  mon('Shellder', ['Water'], 35,65,100,40, ['Chilling Water','Aurora Beam'],['Bite','Icicle Spear'],['Razor Shell','Ice Shard'], ['Hydro Pump'], {name:'Cloyster', types:['Water','Ice'], stats:[58,92,135,70]}),
  mon('Krabby', ['Water'], 35,105,90,50, ['Bubble','Ice Punch'],['Whirlpool','Knock Off'],['Razor Shell','Bubble Beam'], ['Crabhammer'], {name:'Kingler', types:['Water'], stats:[65,125,105,72]}),
  mon('Voltorb', ['Electric'], 40,30,50,100, ['Charge Beam','Rollout'],['Tackle','Spark'],['Supercell Slam','Discharge'], ['Zap Cannon'], {name:'Electrode', types:['Electric'], stats:[70,82,72,140]}),
  mon('Cubone', ['Ground'], 50,50,95,35, ['Bone Club','Rock Tomb'],['Mud Slap','Bone Rush'],['Rock Slide','Headbutt'], ['High Horsepower'], {name:'Marowak', types:['Ground'], mult:1.3}),
  mon('Koffing', ['Poison'], 40,65,95,35, ['Clear Smog','Flamethrower'],['Tackle','Smog'],['Gunk Shot','Fire Punch'], ['Sludge Bomb'], {name:'Weezing', types:['Poison'], mult:1.3}),
  mon('Rhyhorn', ['Ground','Rock'], 80,85,95,25, ['Smack Down','Mud Bomb'],['Mud Slap','Rock Tomb'],['Rock Blast','Bulldoze'], ['Earth Power'], {name:'Rhydon', types:['Ground','Rock'], mult:1.3}),
  mon('Goldeen', ['Water'], 45,67,60,63, ['Whirlpool','Icy Wind'],['Horn Attack','Chilling Water'],['Waterfall','Water Pulse'], ['Hydro Pump'], {name:'Seaking', types:['Water'], stats:[80,92,70,70]}),
  mon('Magikarp', ['Water'], 45,15,35,70, ['Tackle','Ice Fang'],['Aqua Jet','Whirlpool'],['Waterfall','Take Down'], ['Hydro Pump'], {name:'Gyarados', types:['Water','Flying'], stats:[105,150,105,100]}),
  mon('Omanyte', ['Rock','Water'], 35,40,100,35, ['Water Gun','Ancient Power'],['Smack Down','Chilling Water'],['Razor Shell','Icy Wind'], ['Stone Edge'], {name:'Omastar', types:['Rock','Water'], stats:[70,115,125,55]}),
  mon('Kabuto', ['Rock','Water'], 35,80,90,55, ['Smack Down','Aqua Jet'],['Rapid Spin','Razor Shell'],['Rock Blast','Ancient Power'], ['Stone Edge'], {name:'Kabutops', types:['Rock','Water'], stats:[68,112,100,80]}),
  mon('Sentret', ['Normal'], 35,46,34,20, ['Fury Swipes','Sucker Punch'],['Covet','Slam'],['Double Edge','Headbutt'], ['Boomburst'], {name:'Furret', types:['Normal'], stats:[90,76,64,90]}),
  mon('Phanpy', ['Ground'], 90,60,60,40, ['Rapid Spin','Ice Fang'],['Mud Slap','Mud Bomb'],['Rock Slide','Ancient Power'], ['High Horsepower'], {name:'Donphan', types:['Ground'], mult:1.3}),
  mon('Slugma', ['Fire'], 40,40,40,20, ['Ember','Ancient Power'],['Rock Throw','Incinerate'],['Heat Crash','Power Gem'], ['Eruption'], {name:'Magcargo', types:['Fire','Rock'], stats:[65,85,110,30]}),
  mon('Remoraid', ['Water'], 35,65,35,65, ['Water Gun','Signal Beam'],['Psybeam','Aqua Jet'],['Octazooka','Icy Wind'], ['Hydro Pump'], {name:'Octillery', types:['Water'], stats:[80,100,72,65]}),
  mon('Smoochum', ['Ice','Psychic'], 45,30,15,65, ['Powder Snow','Heart Stamp'],['Psywave','Icicle Spear'],['Icicle Crash','Extrasensory'], ['Blizzard'], {name:'Jynx', types:['Ice','Psychic'], stats:[65,115,50,95]}),
  mon('Ditto', ['Normal'], 75,48,48,48, ['Transform','Tackle'],['Swift','Slam'],['Double Edge','Quick Attack'], ['Hyper Beam','Earthquake'], null),
  mon('Aerodactyl', ['Rock','Flying'], 80,95,65,115, ['Wing Attack','Ice Fang'],['Smack Down','Dual Wingbeat'],['Rock Blast','Crunch'], ['Stone Edge','Brave Bird'], null),
  mon('Girafarig', ['Normal','Psychic'], 70,80,65,85, ['Psywave','Double Hit'],['Stomp','Psycho Cut'],['Psychic','Crunch'], ['Hyper Beam','Future Sight'], {name:'Farigiraf', types:['Normal','Psychic'], mult:1.25}),
  mon('Shuckle', ['Bug','Rock'], 60,55,170,15, ['Rollout','Infestation'],['Struggle Bug','Ancient Power'],['Rock Blast','Lunge'], ['Megahorn','Stone Edge'], null),
  mon('Sudowoodo', ['Rock'], 70,100,115,30, ['Rock Throw','Double Edge'],['Mud Slap','Rock Tomb'],['Rock Blast','Mud Bomb'], ['Head Smash','Earthquake'], null),
  mon('Skarmory', ['Steel','Flying'], 65,80,140,70, ['Air Cutter','Steel Wing'],['Metal Claw','Acrobatics'],['Drill Peck','Gyro Ball'], ['Steel Beam','Brave Bird'], null),
  mon('Corsola', ['Water','Rock'], 70,70,100,40, ['Whirlpool','Ancient Power'],['Smack Down','Bubble'],['Brine','Dive'], ['Hydro Pump','Stone Edge'], null),
  mon('Delibird', ['Ice','Flying'], 65,90,60,90, ['Ice Shard','Dual Wingbeat'],['Peck','Icicle Spear'],['Icicle Crash','Acrobatics'], ['Blizzard','Hurricane'], null),
  mon('Riolu', ['Fighting'], 45,55,40,65, ['Mach Punch','Metal Claw'],['Force Palm','Iron Head'],['High Jump Kick','Flash Cannon'], ['Close Combat','Meteor Mash'], {name:'Lucario', types:['Fighting','Steel'], stats:[75,108,70,95]}),
  mon('Munchlax', ['Normal'], 100,70,45,20, ['Covet','Ice Punch'],['Stomp','Knock Off'],['Body Slam','Mega Punch'], ['Skull Bash','Earthquake'], {name:'Snorlax', types:['Normal'], mult:1.5}),
  mon('Rockruff', ['Rock'], 45,65,45,60, ['Accelerock','Feint Attack'],['Rock Tomb','Crunch'],['Rock Slide','Double Edge'], ['Stone Edge'], {name:'Lycanroc', types:['Rock'], stats:[75,108,66,108]}),
  mon('Absol', ['Dark'], 65,120,60,75, ['Night Slash','Icy Wind'],['Sucker Punch','Rock Slide'],['Assurance','Shadow Ball'], ['Foul Play'], null),
  mon('Goomy', ['Dragon'], 45,50,40,35, ['Dragon Rage','Water Gun'],['Dual Chop','Bubble'],['Breaking Swipe','Water Pulse'], ['Outrage'], {name:'Sliggoo', types:['Dragon'], stats:[68,80,70,60], evolvesTo:{name:'Goodra', types:['Dragon'], stats:[100,110,95,80]}}),
  mon('Hitmonchan', ['Fighting'], 60,105,80,76, ['Mach Punch','Fire Punch'],['Low Kick','Thunder Punch'],['Dynamic Punch','Ice Punch'], ['Close Combat'], null),
  mon('Hitmonlee', ['Fighting'], 60,120,55,85, ['Double Kick','Rock Slide'],['Low Kick','Mud Bomb'],['High Jump Kick','Bulldoze'], ['Close Combat'], null),
  // ----- Fan favorites from every generation (no legendaries or mythicals) -----
  // Kanto
  mon('Jigglypuff', ['Normal','Fairy'], 115,45,20,20, ['Double Slap','Disarming Voice'],['Pound','Rollout'],['Hyper Voice','Play Rough'], ['Giga Impact'], {name:'Wigglytuff', types:['Normal','Fairy'], stats:[135,80,52,48]}),
  mon('Slowpoke', ['Water','Psychic'], 90,65,65,15, ['Chilling Water','Confusion'],['Headbutt','Water Pulse'],['Zen Headbutt','Surf'], ['Future Sight'], {branch:[
    {name:'Slowbro', types:['Water','Psychic'], note:'A Shellder clamps down on its tail.'},
    {name:'Slowking', types:['Water','Psychic'], note:"A Shellder bites onto its head, and a King's Rock makes it wise."},
  ], mult:1.3}),
  mon('Clefairy', ['Fairy'], 75,62,62,40, ['Disarming Voice','Pound'],['Draining Kiss','Double Slap'],['Moonblast','Body Slam'], ['Meteor Mash'], {name:'Clefable', types:['Fairy'], mult:1.45}),
  // Johto
  mon('Togepi', ['Fairy'], 35,20,65,20, ['Fairy Wind','Ancient Power'],['Pound','Draining Kiss'],['Dazzling Gleam','Air Slash'], ['Sky Attack'], {name:'Togetic', types:['Fairy','Flying'], stats:[55,80,85,40], evolvesTo:{name:'Togekiss', types:['Fairy','Flying'], stats:[85,120,95,80]}}),
  mon('Marill', ['Water','Fairy'], 70,20,50,40, ['Bubble','Rollout'],['Aqua Jet','Bubble Beam'],['Play Rough','Aqua Tail'], ['Superpower'], {name:'Azumarill', types:['Water','Fairy'], stats:[100,100,80,50]}),
  mon('Gligar', ['Ground','Flying'], 60,70,90,80, ['Sand Tomb','Wing Attack'],['Poison Fang','Night Slash'],['Dig','Acrobatics'], ['Earthquake'], {name:'Gliscor', types:['Ground','Flying'], mult:1.3}),
  mon('Yanma', ['Bug','Flying'], 65,65,45,95, ['Bug Bite','Gust'],['Quick Attack','Silver Wind'],['Air Slash','Signal Beam'], ['Hurricane'], {name:'Yanmega', types:['Bug','Flying'], mult:1.45}),
  // Hoenn
  mon('Treecko', ['Grass'], 40,45,35,70, ['Bullet Seed','Pursuit'],['Quick Attack','Fury Cutter'],['Leaf Blade','X-Scissor'], ['Leaf Storm'], {name:'Grovyle', types:['Grass'], mult:1.3, evolvesTo:{name:'Sceptile', types:['Grass'], stats:[78,105,72,120]}}),
  mon('Torchic', ['Fire'], 45,60,40,45, ['Flame Charge','Peck'],['Double Kick','Quick Attack'],['Blaze Kick','Sky Uppercut'], ['Flare Blitz','Brave Bird'], {name:'Combusken', types:['Fire','Fighting'], mult:1.3, evolvesTo:{name:'Blaziken', types:['Fire','Fighting'], mult:1.4}}),
  mon('Mudkip', ['Water'], 50,70,50,40, ['Water Gun','Mud Shot'],['Tackle','Rock Smash'],['Muddy Water','Rock Slide'], ['Earthquake','Hydro Cannon'], {name:'Marshtomp', types:['Water','Ground'], mult:1.3, evolvesTo:{name:'Swampert', types:['Water','Ground'], mult:1.4}}),
  mon('Snorunt', ['Ice'], 50,50,50,50, ['Powder Snow','Headbutt'],['Ice Shard','Bite'],['Ice Fang','Shadow Ball'], ['Blizzard'], {branch:[
    {name:'Glalie', types:['Ice'], stats:[80,88,80,80], note:'A hard shell of ice locks into place.'},
    {name:'Froslass', types:['Ice','Ghost'], stats:[72,92,68,110], note:'A Dawn Stone glitters with a cold light.'},
  ]}),
  mon('Beldum', ['Steel','Psychic'], 40,55,80,30, ['Bullet Punch','Confusion'],['Metal Claw','Zen Headbutt'],['Iron Head','Hammer Arm'], ['Meteor Mash'], {name:'Metang', types:['Steel','Psychic'], mult:1.3, evolvesTo:{name:'Metagross', types:['Steel','Psychic'], stats:[85,130,125,70]}}),
  mon('Mawile', ['Steel','Fairy'], 65,88,88,50, ['Bite','Fairy Wind'],['Iron Head','Sucker Punch'],['Play Rough','Crunch'], ['Steel Beam'], null),
  // Sinnoh
  mon('Turtwig', ['Grass'], 55,68,64,31, ['Razor Leaf','Bite'],['Tackle','Mega Drain'],['Giga Drain','Crunch'], ['Wood Hammer','Earthquake'], {name:'Grotle', types:['Grass'], mult:1.3, evolvesTo:{name:'Torterra', types:['Grass','Ground'], mult:1.4}}),
  mon('Chimchar', ['Fire'], 44,58,44,61, ['Ember','Mach Punch'],['Fury Swipes','Flame Wheel'],['Fire Punch','Thunder Punch'], ['Close Combat','Flare Blitz'], {name:'Monferno', types:['Fire','Fighting'], mult:1.3, evolvesTo:{name:'Infernape', types:['Fire','Fighting'], mult:1.4}}),
  mon('Piplup', ['Water'], 53,51,53,40, ['Bubble','Peck'],['Pound','Metal Claw'],['Waterfall','Drill Peck'], ['Hydro Pump','Flash Cannon'], {name:'Prinplup', types:['Water'], mult:1.3, evolvesTo:{name:'Empoleon', types:['Water','Steel'], mult:1.4}}),
  mon('Gible', ['Dragon','Ground'], 58,70,45,42, ['Sand Tomb','Dragon Breath'],['Dual Chop','Slash'],['Dragon Claw','Dig'], ['Dragon Rush','Earthquake'], {name:'Gabite', types:['Dragon','Ground'], mult:1.3, evolvesTo:{name:'Garchomp', types:['Dragon','Ground'], mult:1.45}}),
  mon('Shinx', ['Electric'], 45,65,34,45, ['Spark','Bite'],['Tackle','Thunder Fang'],['Wild Charge','Crunch'], ['Supercell Slam'], {name:'Luxio', types:['Electric'], mult:1.25, evolvesTo:{name:'Luxray', types:['Electric'], stats:[82,118,78,72]}}),
  mon('Starly', ['Normal','Flying'], 40,55,30,60, ['Wing Attack','Double Hit'],['Quick Attack','Pluck'],['Aerial Ace','Take Down'], ['Brave Bird'], {name:'Staravia', types:['Normal','Flying'], mult:1.25, evolvesTo:{name:'Staraptor', types:['Normal','Flying'], stats:[85,120,72,100]}}),
  mon('Drifloon', ['Ghost','Flying'], 80,50,34,70, ['Astonish','Gust'],['Ominous Wind','Air Cutter'],['Shadow Ball','Acrobatics'], ['Phantom Force'], {name:'Drifblim', types:['Ghost','Flying'], stats:[115,82,58,95]}),
  mon('Buizel', ['Water'], 55,65,35,85, ['Aqua Jet','Quick Attack'],['Bite','Water Pulse'],['Aqua Tail','Crunch'], ['Wave Crash'], {name:'Floatzel', types:['Water'], stats:[85,100,60,115]}),
  // Unova
  mon('Snivy', ['Grass'], 45,45,55,63, ['Leaf Tornado','Tackle'],['Mega Drain','Dragon Tail'],['Leaf Blade','Slam'], ['Leaf Storm'], {name:'Servine', types:['Grass'], mult:1.25, evolvesTo:{name:'Serperior', types:['Grass'], mult:1.35}}),
  mon('Zorua', ['Dark'], 40,65,40,65, ['Pursuit','Shadow Claw'],['Scratch','Feint Attack'],['Night Daze','Night Slash'], ['Foul Play','Flamethrower'], {name:'Zoroark', types:['Dark'], stats:[72,110,62,105]}),
  mon('Litwick', ['Ghost','Fire'], 50,30,55,20, ['Fire Spin','Astonish'],['Hex','Smog'],['Shadow Ball','Flame Burst'], ['Inferno','Overheat'], {name:'Lampent', types:['Ghost','Fire'], stats:[60,95,60,55], evolvesTo:{name:'Chandelure', types:['Ghost','Fire'], stats:[60,145,90,80]}}),
  mon('Larvesta', ['Bug','Fire'], 55,85,55,60, ['Bug Bite','Flame Charge'],['Ember','Leech Life'],['Fiery Dance','Bug Buzz'], ['Heat Wave','Hurricane'], {name:'Volcarona', types:['Bug','Fire'], mult:1.3}),
  mon('Deino', ['Dark','Dragon'], 52,65,50,38, ['Bite','Dragon Breath'],['Assurance','Dragon Tail'],['Dragon Pulse','Crunch'], ['Outrage'], {name:'Zweilous', types:['Dark','Dragon'], mult:1.3, evolvesTo:{name:'Hydreigon', types:['Dark','Dragon'], mult:1.4}}),
  // Kalos
  mon('Froakie', ['Water'], 41,56,40,71, ['Water Shuriken','Quick Attack'],['Bubble','Lick'],['Night Slash','Extrasensory'], ['Hydro Cannon','Dark Pulse'], {name:'Frogadier', types:['Water'], mult:1.3, evolvesTo:{name:'Greninja', types:['Water','Dark'], mult:1.4}}),
  mon('Fennekin', ['Fire'], 40,45,40,60, ['Ember','Psybeam'],['Scratch','Fire Spin'],['Mystical Fire','Psyshock'], ['Fire Blast','Future Sight'], {name:'Braixen', types:['Fire'], mult:1.3, evolvesTo:{name:'Delphox', types:['Fire','Psychic'], stats:[78,110,75,104]}}),
  mon('Honedge', ['Steel','Ghost'], 45,80,100,28, ['Fury Cutter','Shadow Sneak'],['Metal Claw','Slash'],['Night Slash','Iron Head'], ['Sacred Sword','Poltergeist'], {name:'Doublade', types:['Steel','Ghost'], mult:1.3, evolvesTo:{name:'Aegislash', types:['Steel','Ghost'], stats:[75,135,140,60]}}),
  // Alola
  mon('Rowlet', ['Grass','Flying'], 68,55,55,42, ['Leafage','Peck'],['Astonish','Pluck'],['Razor Leaf','Spirit Shackle'], ['Brave Bird','Frenzy Plant'], {name:'Dartrix', types:['Grass','Flying'], mult:1.3, evolvesTo:{name:'Decidueye', types:['Grass','Ghost'], mult:1.4}}),
  mon('Litten', ['Fire'], 45,65,40,70, ['Ember','Fury Swipes'],['Lick','Fire Fang'],['Throat Chop','Flamethrower'], ['Darkest Lariat','Flare Blitz'], {name:'Torracat', types:['Fire'], mult:1.3, evolvesTo:{name:'Incineroar', types:['Fire','Dark'], mult:1.4}}),
  mon('Mimikyu', ['Ghost','Fairy'], 55,90,80,96, ['Shadow Sneak','Leech Life'],['Scratch','Shadow Claw'],['Play Rough','Drain Punch'], ['Phantom Force','Wood Hammer'], null),
  mon('Comfey', ['Fairy'], 60,80,90,95, ['Draining Kiss','Magical Leaf'],['Leafage','Fairy Wind'],['Dazzling Gleam','Giga Drain'], ['Petal Blizzard'], null),
  // Galar
  mon('Dreepy', ['Dragon','Ghost'], 30,60,30,82, ['Dragon Breath','Quick Attack'],['Astonish','Sucker Punch'],['Dragon Darts','Hex'], ['Dragon Rush','Phantom Force'], {name:'Drakloak', types:['Dragon','Ghost'], mult:1.35, evolvesTo:{name:'Dragapult', types:['Dragon','Ghost'], stats:[88,120,75,142]}}),
  mon('Rookidee', ['Flying'], 38,47,35,57, ['Peck','Fury Attack'],['Pluck','Steel Wing'],['Drill Peck','Iron Head'], ['Brave Bird','Steel Beam'], {name:'Corvisquire', types:['Flying'], mult:1.25, evolvesTo:{name:'Corviknight', types:['Flying','Steel'], stats:[95,90,100,72]}}),
  mon('Toxel', ['Electric','Poison'], 40,38,35,40, ['Nuzzle','Acid'],['Shock Wave','Poison Tail'],['Overdrive','Venoshock'], ['Boomburst','Sludge Wave'], {name:'Toxtricity', types:['Electric','Poison'], stats:[75,114,70,75]}),
  mon('Snom', ['Ice','Bug'], 30,45,35,20, ['Powder Snow','Struggle Bug'],['Bug Bite','Icy Wind'],['Aurora Beam','Bug Buzz'], ['Blizzard'], {name:'Frosmoth', types:['Ice','Bug'], stats:[70,120,65,70]}),
  mon('Impidimp', ['Dark','Fairy'], 55,65,45,55, ['Assurance','Disarming Voice'],['Sucker Punch','Draining Kiss'],['Throat Chop','Play Rough'], ['Spirit Break'], {name:'Morgrem', types:['Dark','Fairy'], mult:1.3, evolvesTo:{name:'Grimmsnarl', types:['Dark','Fairy'], mult:1.45}}),
  // Paldea
  mon('Sprigatito', ['Grass'], 40,61,54,65, ['Leafage','Bite'],['Scratch','Magical Leaf'],['Flower Trick','Night Slash'], ['Leaf Storm'], {name:'Floragato', types:['Grass'], mult:1.3, evolvesTo:{name:'Meowscarada', types:['Grass','Dark'], mult:1.4}}),
  mon('Tinkatink', ['Fairy','Steel'], 50,45,45,58, ['Fairy Wind','Rock Smash'],['Metal Claw','Draining Kiss'],['Brutal Swing','Play Rough'], ['Gigaton Hammer'], {name:'Tinkatuff', types:['Fairy','Steel'], mult:1.25, evolvesTo:{name:'Tinkaton', types:['Fairy','Steel'], mult:1.4}}),
  mon('Frigibax', ['Dragon','Ice'], 65,75,45,55, ['Dragon Tail','Ice Shard'],['Bite','Ice Fang'],['Icicle Crash','Dragon Breath'], ['Glaive Rush'], {name:'Arctibax', types:['Dragon','Ice'], mult:1.3, evolvesTo:{name:'Baxcalibur', types:['Dragon','Ice'], mult:1.45}}),
];

// Explicit evolution stats. Most lines grow by one flat multiplier per evolution (`mult`), but that
// leaves a weak base weak forever (Magikarp x1.9 was a 29-Attack Gyarados) and can blow one stat out
// of shape (Geodude x1.3 x1.4 was a 182-Defense Golem). So a stage can instead list the stats it grows
// into (`stats: [hp, atk, def, spd]`). Those become per-stat multipliers (`mults`) from the stage
// before, so a gym-trained Pokémon stays trained after it evolves. A stage whose Attack at least
// doubles is a LATE BLOOMER (Magikarp into Gyarados): weak when drafted, a powerhouse if it evolves,
// and the game says so on the pool card, the scouting report and the evolution scene.
function resolveLateBloomers(db) {
  const walk = (stats, e) => {
    if (!e) return;
    for (const pick of (e.branch || [e])) {
      let next;
      if (pick.stats) {
        const [hp, atk, def, spd] = pick.stats;
        next = { hp, atk, def, spd };
        pick.mults = { hp: hp / stats.hp, atk: atk / stats.atk, def: def / stats.def, spd: spd / stats.spd };
        pick.lateBloomer = atk / stats.atk >= 2;
        // For the evolution scene: the overall boost, as one rounded multiplier.
        const m = pick.mults;
        pick.displayMult = Math.round(Math.pow(m.hp * m.atk * m.def * m.spd, 0.25) * 20) / 20;
      } else {
        next = evolvedStats(stats, e, pick);
      }
      walk(next, pick.evolvesTo);
    }
  };
  for (const p of db) walk(p.stats, p.evolvesTo);
}
resolveLateBloomers(POKEMON_DB);

// The stats a Pokémon has after evolving into `picked` (a stage, or one form of a branch): each stat
// times the late bloomer's own multiplier for it, or the line's flat multiplier.
function evolvedStats(stats, evo, picked) {
  const m = picked.mults;
  const grow = k => Math.round(stats[k] * (m ? m[k] : evo.mult));
  return { hp: grow('hp'), atk: grow('atk'), def: grow('def'), spd: grow('spd') };
}

const TYPE_COLORS = {
  Normal:'#9BA090', Fire:'#E2703E', Water:'#4C93C7', Electric:'#E8C93A', Grass:'#5FA65A',
  Ice:'#7FD1C8', Fighting:'#C0503D', Poison:'#9857A8', Ground:'#C9A15E', Flying:'#9FB2E8',
  Psychic:'#E86B98', Bug:'#9CB02A', Rock:'#AE9257', Ghost:'#6F5C96', Dragon:'#5D6FE8',
  Dark:'#5B4D42', Steel:'#8FA0AC', Fairy:'#E89CC6',
};

const BATTLE_STYLES = [
  { name: 'Aggressive', desc: 'Strikes first, strikes hard' },
  { name: 'Tactical', desc: 'Reads the field, waits for openings' },
  { name: 'Wildcard', desc: 'Unpredictable, thrives on chaos' },
];

// ===================== VS COMPUTER: GYM LEADERS & EXCLUSIVE ACES =====================
// The eight Kanto Gym Leaders in the order Ash earned their badges in the original anime, each one
// tougher than the last. The challenger always fields six. Brock, Misty, Lt. Surge and Sabrina field
// three (two drafted plus their ace); Erika, Koga, Blaine and Giovanni field a full six (two drafted,
// three signature Pokémon of their own, and their ace) -- see the VS COMPUTER: DRAFT section.
// The other dials: `skill` (how sharply the leader drafts and battles -- see the AI section),
// `trainedPct` (a flat stat boost on the leader's whole team, ace included, like facing
// higher-level teams) and the strength of the leader's ace. Gym Leaders always draft their own type
// first (see cpuDraftPick), so `loyalty` only matters for typed League opponents.
//
// The dials are set per gym so the OUTCOME climbs steadily, not so each dial climbs: team size and
// type matchups already make some gyms naturally harder (the Bug/Ghost/Dark counters to Sabrina's
// Psychic types are mostly weak Pokémon, while Ground makes short work of Lt. Surge). Tuned with
// simulated challenges against the way people actually play: a player who drafts six for type
// advantage (Water/Grass against Brock, and so on), plays sensibly, and brings their best-matched
// earned ace wins about 78% vs Brock, 68% Misty, 63% Lt. Surge, 57% Sabrina, 49% Erika, 45% Koga,
// 39% Blaine and 32% vs Giovanni. Drafting for stats as well as type pushes all of those higher.
//
// Each ace is a fully evolved Pokémon of its leader's type that NEVER appears in the two-player
// draft -- none of these species is in POKEMON_DB at any evolution stage. Beating a leader with a
// named (non-guest) trainer earns the badge, and the badge unlocks that ace to bring into future
// VS Computer battles. Aces are already fully evolved, so they never evolve mid-battle.
function gymAce(leaderId, p) { return { ...p, aceOf: leaderId }; }
const GYM_ACES = {
  brock:    gymAce('brock',    mon('Rhyperior',  ['Ground','Rock'],    76,90,94,28, ['Rock Blast','Mud Bomb'],['Rock Throw','Horn Attack'],['Megahorn','Scorching Sands'], ['Rock Wrecker','High Horsepower'], null)),
  misty:    gymAce('misty',    mon('Starmie',    ['Water','Psychic'],  54,82,72,98, ['Brine','Psybeam'],['Swift','Ice Beam'],['Surf','Thunderbolt'], ['Hydro Pump','Psyshock'], null)),
  surge:    gymAce('surge',    mon('Electivire', ['Electric'],         64,92,64,86, ['Electro Ball','Drain Punch'],['Low Kick','Ice Punch'],['Discharge','Fire Punch'], ['Thunder','Giga Impact'], null)),
  sabrina:  gymAce('sabrina',  mon('Mr. Mime',   ['Psychic','Fairy'],  58,100,88,94, ['Heart Stamp','Disarming Voice'],['Confusion','Draining Kiss'],['Psychic','Shadow Ball'], ['Dream Eater','Moonblast'], null)),
  erika:    gymAce('erika',    mon('Bellossom',  ['Grass'],            84,92,102,60, ['Giga Drain','Disarming Voice'],['Trailblaze','Draining Kiss'],['Magical Leaf','Moonblast'], ['Petal Dance','Solar Beam'], null)),
  koga:     gymAce('koga',     mon('Crobat',     ['Poison','Flying'],  94,108,92,132, ['Wing Attack','Bite'],['Venoshock','Air Cutter'],['Cross Poison','Fly'], ['Brave Bird','Sludge Bomb'], null)),
  blaine:   gymAce('blaine',   mon('Magmortar',  ['Fire'],             80,122,84,95, ['Lava Plume','Thunder Punch'],['Incinerate','Drain Punch'],['Flamethrower','Thunderbolt'], ['Fire Blast','Focus Blast'], null)),
  giovanni: gymAce('giovanni', mon('Nidoking',   ['Poison','Ground'],  96,116,92,98, ['Poison Jab','Stomping Tantrum'],['Horn Attack','Ice Fang'],['Megahorn','Cross Poison'], ['Earth Power','Fire Blast'], null)),
};

// Signature Pokémon: the rest of a six-Pokémon leader's team, used only by that leader. Like the
// aces, none of these species appears in the two-player draft at any evolution stage, but unlike
// the aces they're never earned. Each shares the leader's type and, where possible, is one the
// leader used in the anime or the games. They don't evolve mid-battle.
function gymSignature(leaderId, p) { return { ...p, signatureOf: leaderId }; }
const GYM_SIGNATURES = {
  erika: [
    gymSignature('erika', mon('Tangela',    ['Grass'],            45,52,77,42, ['Vine Whip','Ancient Power'],['Mega Drain','Slam'],['Giga Drain','Seed Bomb'], ['Power Whip'], null)),
    gymSignature('erika', mon('Exeggutor',  ['Grass','Psychic'],  59,59,53,34, ['Seed Bomb','Psywave'],['Stomp','Psybeam'],['Extrasensory','Magical Leaf'], ['Petal Dance','Psyshock'], null)),
    gymSignature('erika', mon('Roserade',   ['Grass','Poison'],   42,74,49,63, ['Magical Leaf','Venoshock'],['Absorb','Clear Smog'],['Sludge Bomb','Shadow Ball'], ['Solar Beam'], null)),
  ],
  koga: [
    gymSignature('koga',  mon('Venomoth',   ['Bug','Poison'],     58,71,54,75, ['Signal Beam','Psybeam'],['Fell Stinger','Poison Sting'],['Leech Life','Sludge Bomb'], ['Psychic'], null)),
    gymSignature('koga',  mon('Muk',        ['Poison'],           73,69,52,35, ['Sludge','Rock Throw'],['Acid','Knock Off'],['Gunk Shot','Fire Punch'], ['Sludge Bomb'], null)),
    gymSignature('koga',  mon('Tentacruel', ['Water','Poison'],   58,58,51,72, ['Brine','Poison Jab'],['Acid','Chilling Water'],['Muddy Water','Gunk Shot'], ['Hydro Pump','Ice Beam'], null)),
  ],
  blaine: [
    gymSignature('blaine', mon('Rapidash',  ['Fire'],             55,84,59,89, ['Flame Wheel','Stomp'],['Fire Spin','Tackle'],['Incinerate','Take Down'], ['Fire Blast'], null)),
    gymSignature('blaine', mon('Magmar',    ['Fire'],             53,77,53,75, ['Lava Plume','Karate Chop'],['Flame Charge','Drain Punch'],['Heat Wave','Thunder Punch'], ['Fire Blast'], null)),
    gymSignature('blaine', mon('Torkoal',   ['Fire'],             49,60,98,14, ['Ember','Body Slam'],['Flame Wheel','Rock Throw'],['Heat Crash','Rock Slide'], ['Eruption','Earthquake'], null)),
  ],
  giovanni: [
    gymSignature('giovanni', mon('Dugtrio',   ['Ground'],         49,89,53,106, ['Dig','Scratch'],['Mud Slap','Bulldoze'],['Rock Slide','Sucker Punch'], ['Earth Power'], null)),
    gymSignature('giovanni', mon('Nidoqueen', ['Poison','Ground'], 60,61,58,51, ['Poison Jab','Bulldoze'],['Strength','Ice Fang'],['Sludge Bomb','Thunder Punch'], ['Earthquake','Ice Beam'], null)),
    gymSignature('giovanni', mon('Hippowdon', ['Ground'],         59,62,66,29, ['Bulldoze','Crunch'],['Bite','Rock Tomb'],['Scorching Sands','Stone Edge'], ['High Horsepower'], null)),
  ],
};

const GYM_LEADERS = [
  { id: 'brock', name: 'Brock', city: 'Pewter City', badge: 'Boulder Badge', type: 'Rock',
    skill: 0.90, loyalty: 1.6, trainedPct: 0,
    style: { name: 'Gym Leader', desc: 'Rock-solid and patient, built to outlast' },
    taunt: `My Pokémon are as hard as the mountains around Pewter City. Let's see if you can crack them.` },
  { id: 'misty', name: 'Misty', city: 'Cerulean City', badge: 'Cascade Badge', type: 'Water',
    skill: 0.90, loyalty: 1.4, trainedPct: 9,
    style: { name: 'Gym Leader', desc: 'Fiery temper, fluid and relentless in battle' },
    taunt: `Water Pokémon are the most beautiful AND the toughest. Don't you dare go easy on me!` },
  { id: 'surge', name: 'Lt. Surge', city: 'Vermilion City', badge: 'Thunder Badge', type: 'Electric',
    skill: 0.9, loyalty: 1.2, trainedPct: 22,
    style: { name: 'Gym Leader', desc: 'Loud, brash, and lightning-fast' },
    taunt: `Ha! Lightning strikes fast, kid. Blink and you've already lost.` },
  { id: 'sabrina', name: 'Sabrina', city: 'Saffron City', badge: 'Marsh Badge', type: 'Psychic',
    skill: 0.90, loyalty: 1.0, trainedPct: 7,
    style: { name: 'Gym Leader', desc: 'Cold, calm, and always a step ahead' },
    taunt: `I already know how this battle ends. Show me anyway.` },
  { id: 'erika', name: 'Erika', city: 'Celadon City', badge: 'Rainbow Badge', type: 'Grass',
    skill: 0.9, loyalty: 2.0, trainedPct: 7,
    style: { name: 'Gym Leader', desc: 'Graceful and gentle, with roots that run deep' },
    taunt: `Oh my, a challenger. Then let my garden show you how strong gentle things can be.` },
  { id: 'koga', name: 'Koga', city: 'Fuchsia City', badge: 'Soul Badge', type: 'Poison',
    skill: 0.9, loyalty: 0.6, trainedPct: 3,
    style: { name: 'Gym Leader', desc: 'A ninja master who strikes from the shadows' },
    taunt: `A ninja strikes from where you least expect it. Poison works the very same way.` },
  { id: 'blaine', name: 'Blaine', city: 'Cinnabar Island', badge: 'Volcano Badge', type: 'Fire',
    skill: 0.9, loyalty: 0.4, trainedPct: 25,
    style: { name: 'Gym Leader', desc: 'A hot-headed genius who loves a riddle and a blaze' },
    taunt: `Hah! You've got fire in your eyes. Let's see if it survives the volcano!` },
  { id: 'giovanni', name: 'Giovanni', city: 'Viridian City', badge: 'Earth Badge', type: 'Ground',
    skill: 0.9, loyalty: 0.2, trainedPct: 5,
    style: { name: 'Gym Leader', desc: 'Ruthless, calculating, and utterly unshaken' },
    taunt: `Seven badges. Impressive. It ends here.` },
];

// ===================== VS COMPUTER: THE POKÉMON LEAGUE =====================
// After the eight gyms: the Kanto Elite Four (in their classic order), Champion Gary, and a final,
// special battle with Professor Oak. Each stays HIDDEN until it's earned: the Elite Four appear only
// once a named trainer holds all 8 badges (and are faced one at a time), Gary only once all four are
// beaten, and Professor Oak only once Gary is beaten. Every one of them fields a full six (two drafted
// plus four of their own, ace last). Their aces are never earned -- league wins are recorded as
// progress (and titles on the scoreboard) instead. Professor Oak is special: his lab, his ace Mew,
// and he lets a challenger bring up to three earned aces instead of one.
//
// Tuned like the gyms, so difficulty keeps climbing past Giovanni: a type-counter drafter wins about
// 32% vs Lorelei, 31% Bruno, 29% Agatha and 28% Lance. Gary and Oak have no single type to counter,
// so they're tuned against a player who drafts for type and stats: about 31% vs Gary and 25% vs
// Professor Oak (bringing three aces), the hardest battle in the game.
//
// League drafts are dealt fully evolved (getGymPool), so the League's own Pokémon are scaled to hold
// their one-on-one targets against fully evolved draftables. Those pools include the late bloomers
// at full strength (Gyarados, Chandelure...), so the League's training was raised to hold the
// targets above.
//
// Like the gym exclusives, the Elite Four's Pokémon never appear in the two-player draft at any
// evolution stage. Gary and Professor Oak use classic Kanto Pokémon fully evolved (Gary's Blastoise,
// Oak's starters), so a few of theirs are species a drafted Pokémon could evolve into mid-battle.
const LEAGUE = [
  { id: 'lorelei', kind: 'elite', name: 'Lorelei', poss: 'her', mark: 'L', type: 'Ice',
    skill: 0.17, loyalty: 1.0, trainedPct: 13,
    style: { name: 'Elite Four', desc: 'Cool, composed, and merciless as a blizzard' },
    taunt: `Welcome to the Pokémon League. No one leaves my chamber without feeling the cold.` },
  { id: 'bruno', kind: 'elite', name: 'Bruno', poss: 'his', mark: 'B', type: 'Fighting',
    skill: 0.33, loyalty: 1.0, trainedPct: 21,
    style: { name: 'Elite Four', desc: 'Pure strength, honed by endless training' },
    taunt: `My Pokémon and I have trained our whole lives for this. Hoo hah!` },
  { id: 'agatha', kind: 'elite', name: 'Agatha', poss: 'her', mark: 'A', type: 'Ghost',
    skill: 0, loyalty: 1.0, trainedPct: 19,
    style: { name: 'Elite Four', desc: 'A sharp-tongued veteran with tricks from the other side' },
    taunt: `Oak's precious trainers, always so sure of themselves. Let's see how you handle a real battle.` },
  { id: 'lance', kind: 'elite', name: 'Lance', poss: 'his', mark: 'L', type: 'Dragon',
    skill: 0.12, loyalty: 1.0, trainedPct: 24,
    style: { name: 'Elite Four', desc: 'The Dragon Master, proud and fearless' },
    taunt: `Dragons are mythical Pokémon, and they are not easily defeated. Show me your resolve.` },
  { id: 'gary', kind: 'champion', name: 'Gary', poss: 'his', mark: 'G', type: null, color: '#D9B54A',
    skill: 0.03, loyalty: 0, trainedPct: 18,
    style: { name: 'Champion', desc: 'Cocky, brilliant, and always one step ahead of his rival' },
    taunt: `Smell ya later? Not this time. I've been waiting for you at the top, and I'm not giving it up.` },
  { id: 'oak', kind: 'professor', name: 'Professor Oak', poss: 'his', mark: 'O', type: null, color: '#EDE6D6', maxAces: 3,
    skill: 0.41, loyalty: 0, trainedPct: 7,
    style: { name: 'Professor', desc: 'The world-famous Pokémon Professor, once a formidable trainer himself' },
    taunt: `So you've come all this way. Long ago I was a pretty fair trainer myself. Let's see what you've learned!` },
];

// Every opponent's ace and signature Pokémon live in the same two maps as the gym leaders' (keyed by
// opponent id), so the draft and battle code treats all of them alike.
Object.assign(GYM_ACES, {
  lorelei: gymAce('lorelei', mon('Lapras',    ['Water','Ice'],      141,92,103,65, ['Water Pulse','Freeze-Dry'],['Body Slam','Ice Shard'],['Surf','Ice Beam'], ['Blizzard','Hydro Pump'], null)),
  bruno:   gymAce('bruno',   mon('Hariyama',  ['Fighting'],         157,129,65,54, ['Brick Break','Rock Slide'],['Force Palm','Ice Punch'],['Hammer Arm','Thunder Punch'], ['Superpower','Earthquake'], null)),
  agatha:  gymAce('agatha',  mon('Dusknoir',  ['Ghost'],            60,133,180,60, ['Shadow Punch','Ice Punch'],['Shadow Sneak','Fire Punch'],['Hex','Thunder Punch'], ['Poltergeist','Earthquake'], null)),
  lance:   gymAce('lance',   mon('Salamence', ['Dragon','Flying'],  111,157,93,116, ['Dragon Claw','Fire Fang'],['Air Cutter','Crunch'],['Dragon Rush','Aerial Ace'], ['Outrage','Hurricane'], null)),
  gary:    gymAce('gary',    mon('Blastoise', ['Water'],            96,103,128,95, ['Water Pulse','Bite'],['Aqua Tail','Ice Fang'],['Liquidation','Flash Cannon'], ['Hydro Cannon','Blizzard'], null)),
  oak:     gymAce('oak',     mon('Mew',       ['Psychic'],          122,122,122,122, ['Psycho Cut','Shadow Claw'],['Mega Punch','Ice Beam'],['Psychic','Thunderbolt'], ['Psystrike','Focus Blast'], null)),
});
Object.assign(GYM_SIGNATURES, {
  lorelei: [
    gymSignature('lorelei', mon('Dewgong',   ['Water','Ice'],    89,69,94,69, ['Waterfall','Ice Shard'],['Headbutt','Powder Snow'],['Ice Beam','Brine'], ['Blizzard'], null)),
    gymSignature('lorelei', mon('Walrein',   ['Ice','Water'],    92,77,77,55, ['Aurora Beam','Body Slam'],['Aqua Jet','Avalanche'],['Liquidation','Crunch'], ['Blizzard','Hydro Pump'], null)),
    gymSignature('lorelei', mon('Weavile',   ['Dark','Ice'],     71,122,67,126, ['Feint Attack','Frost Breath'],['Fury Swipes','Ice Spinner'],['Throat Chop','Ice Shard'], ['Blizzard','Dark Pulse'], null)),
  ],
  bruno: [
    gymSignature('bruno',   mon('Hitmontop', ['Fighting'],       53,102,118,75, ['Double Kick','Rapid Spin'],['Mach Punch','Rock Tomb'],['Close Combat','Dig'], ['Focus Blast'], null)),
    gymSignature('bruno',   mon('Heracross', ['Bug','Fighting'], 71,111,84,75, ['Pin Missile','Brick Break'],['Horn Attack','Low Kick'],['U-turn','Rock Slide'], ['Megahorn','Close Combat'], null)),
    gymSignature('bruno',   mon('Medicham',  ['Fighting','Psychic'], 66,99,83,89, ['Karate Chop','Zen Headbutt'],['Confusion','Ice Punch'],['Sky Uppercut','Psycho Cut'], ['High Jump Kick','Psyshock'], null)),
  ],
  agatha: [
    gymSignature('agatha',  mon('Mismagius', ['Ghost'],          56,98,98,98, ['Astonish','Psybeam'],['Lick','Seed Bomb'],['Shadow Ball','Thunderbolt'], ['Phantom Force','Psychic'], null)),
    gymSignature('agatha',  mon('Banette',   ['Ghost'],          68,123,70,70, ['Shadow Claw','Sucker Punch'],['Shadow Sneak','Ominous Wind'],['Shadow Ball','Thunder Punch'], ['Phantom Force'], null)),
    gymSignature('agatha',  mon('Sableye',   ['Dark','Ghost'],   62,93,93,62, ['Shadow Sneak','Brutal Swing'],['Ominous Wind','Fury Swipes'],['Shadow Claw','Dark Pulse'], ['Foul Play','Shadow Ball'], null)),
  ],
  lance: [
    gymSignature('lance',   mon('Altaria',   ['Dragon','Flying'], 78,72,109,84, ['Scale Shot','Aerial Ace'],['Peck','Disarming Voice'],['Dragon Pulse','Fly'], ['Draco Meteor'], null)),
    gymSignature('lance',   mon('Flygon',    ['Ground','Dragon'], 77,97,77,97, ['Bulldoze','Dragon Tail'],['Bite','Dragon Claw'],['Stomping Tantrum','Rock Slide'], ['Earth Power','Draco Meteor'], null)),
    gymSignature('lance',   mon('Haxorus',   ['Dragon'],         62,120,73,79, ['Dragon Claw','Scratch'],['Dragon Rage','Brick Break'],['Night Slash','Iron Tail'], ['Outrage'], null)),
  ],
  gary: [
    gymSignature('gary',    mon('Arcanine',  ['Fire'],           83,102,73,88, ['Fire Fang','Crunch'],['Quick Attack','Flame Wheel'],['Heat Wave','Extreme Speed'], ['Flare Blitz'], null)),
    gymSignature('gary',    mon('Alakazam',  ['Psychic'],        52,128,90,113, ['Psycho Cut','Shadow Ball'],['Psywave','Swift'],['Psyshock','Thunder Punch'], ['Future Sight','Focus Blast'], null)),
    gymSignature('gary',    mon('Pidgeot',   ['Normal','Flying'], 93,90,83,113, ['Wing Attack','Quick Attack'],['Gust','Swift'],['Air Slash','Air Cutter'], ['Hurricane','Hyper Beam'], null)),
  ],
  oak: [
    gymSignature('oak',     mon('Venusaur',  ['Grass','Poison'], 77,96,96,77, ['Razor Leaf','Venoshock'],['Vine Whip','Body Slam'],['Seed Bomb','Sludge Bomb'], ['Petal Dance'], null)),
    gymSignature('oak',     mon('Charizard', ['Fire','Flying'],  76,107,83,98, ['Fire Fang','Wing Attack'],['Dragon Claw','Scratch'],['Flamethrower','Air Slash'], ['Blast Burn','Hurricane'], null)),
    gymSignature('oak',     mon('Tauros',    ['Normal'],         71,94,90,104, ['Horn Attack','Zen Headbutt'],['Take Down','Iron Tail'],['Double Edge','Rock Slide'], ['Giga Impact','High Horsepower'], null)),
  ],
});

// ===================== JOHTO, THE SILVER CONFERENCE AND TEAM ROCKET =====================
// The second region. Johto is open from the start: its eight leaders, in the order Ash earned their
// badges in the anime, then the Silver Conference. Like Kanto, the first four field three and the
// last four field six, and each ace and gym exclusive is a species that never appears in the
// two-player draft (a few draft lines were swapped out so the leaders could use their anime aces).
// Aces earned in a region are used in that region. The one carryover each way: beat Professor Oak
// in Kanto and Mew joins your Johto aces; beat him in Johto and Ho-Oh joins your Kanto aces.
// Tuned with the same simulated players as Kanto, so each Johto gym plays like its Kanto counterpart
// (Falkner about as gentle as Brock; Clair a little gentler than Giovanni, since the draft's strong
// Fairy types -- Clefairy, Mawile, Comfey, Impidimp -- give real answers to her dragons), the Silver Conference climbs
// from Harrison to Ash, and Professor Oak with Ho-Oh is the hardest battle in Johto.
const JOHTO_GYM_LEADERS = [
  { id: 'falkner', region: 'johto', name: 'Falkner', city: 'Violet City', badge: 'Zephyr Badge', type: 'Flying',
    skill: 0.49, loyalty: 1.5, trainedPct: 0,
    style: { name: 'Gym Leader', desc: "Proud of his father's birds, sharp as the wind" },
    taunt: `My father taught me that Flying Pokémon rule the sky. I'll prove him right, one gust at a time!` },
  { id: 'bugsy', region: 'johto', name: 'Bugsy', city: 'Azalea Town', badge: 'Hive Badge', type: 'Bug',
    skill: 0.9, loyalty: 1.4, trainedPct: 21,
    style: { name: 'Gym Leader', desc: 'A young bug researcher who knows every weakness' },
    taunt: `I've studied Bug Pokémon my whole life. Let me show you what all that research can do!` },
  { id: 'whitney', region: 'johto', name: 'Whitney', city: 'Goldenrod City', badge: 'Plain Badge', type: 'Normal',
    skill: 0.9, loyalty: 1.2, trainedPct: 5,
    style: { name: 'Gym Leader', desc: 'All smiles, until she starts losing' },
    taunt: `Everybody thinks cute Pokémon are pushovers. Big mistake. Huge! Let's battle!` },
  { id: 'morty', region: 'johto', name: 'Morty', city: 'Ecruteak City', badge: 'Fog Badge', type: 'Ghost',
    skill: 0.9, loyalty: 1.3, trainedPct: 3,
    style: { name: 'Gym Leader', desc: 'A mystic who trains where the fog never lifts' },
    taunt: `I've trained for years to see what others can't. Can you see what's coming?` },
  { id: 'chuck', region: 'johto', name: 'Chuck', city: 'Cianwood City', badge: 'Storm Badge', type: 'Fighting',
    skill: 0.35, loyalty: 1.0, trainedPct: 0,
    style: { name: 'Gym Leader', desc: 'Trains under a raging waterfall every single day' },
    taunt: `WAHAHAH! I trained under a waterfall for this moment! Show me your strength!` },
  { id: 'jasmine', region: 'johto', name: 'Jasmine', city: 'Olivine City', badge: 'Mineral Badge', type: 'Steel',
    skill: 0.18, loyalty: 0.6, trainedPct: 2,
    style: { name: 'Gym Leader', desc: 'Gentle and shy, with a will as hard as steel' },
    taunt: `Um... I don't really like fighting. But my Pokémon are strong. Please don't hold back.` },
  { id: 'pryce', region: 'johto', name: 'Pryce', city: 'Mahogany Town', badge: 'Glacier Badge', type: 'Ice',
    skill: 0.90, loyalty: 0.5, trainedPct: 2,
    style: { name: 'Gym Leader', desc: 'An old master hardened by fifty winters' },
    taunt: `I've weathered more winters than you've had birthdays. Let's see if your fire burns long enough.` },
  { id: 'clair', region: 'johto', name: 'Clair', city: 'Blackthorn City', badge: 'Rising Badge', type: 'Dragon',
    skill: 0.44, loyalty: 0.3, trainedPct: 2,
    style: { name: 'Gym Leader', desc: "Proud dragon tamer, and Lance's own cousin" },
    taunt: `Dragons answer only to the strong. My cousin Lance taught me that, and I don't intend to disappoint him.` },
];

// The Silver Conference: Victory Tournament rounds against Harrison, Gary and Ash, then Professor Oak.
// None of them has a single type to counter, so their color comes from their partner Pokémon.
const SILVER_CONFERENCE = [
  { id: 'harrison', region: 'johto', kind: 'conference', round: 'Quarterfinal', name: 'Harrison', poss: 'his', mark: 'H', type: null, color: '#E2703E',
    skill: 0.2, loyalty: 0, trainedPct: 12,
    style: { name: 'Hoenn Challenger', desc: 'Calm, sharp, and holding something back' },
    taunt: `I came all the way from Hoenn for this tournament. I hope you're as good as everyone says.` },
  { id: 'gary-oak', region: 'johto', kind: 'conference', round: 'Semifinal', name: 'Gary Oak', poss: 'his', mark: 'G', type: null, color: '#8F7FE0',
    skill: 0.1, loyalty: 0, trainedPct: 14,
    style: { name: 'Rival', desc: 'Still cocky, and better than ever' },
    taunt: `So you made the semifinals. Don't think I'll go easy on you just because we go way back.` },
  { id: 'ash', region: 'johto', kind: 'conference', round: 'Final', name: 'Ash Ketchum', poss: 'his', mark: 'A', type: null, color: '#D8443A',
    skill: 0.10, loyalty: 0, trainedPct: 5,
    style: { name: 'Pallet Town Trainer', desc: 'Never gives up, never stops believing in his Pokémon' },
    taunt: `I've battled all over Kanto and Johto with my best buddy. Let's make this the best battle ever!` },
  { id: 'oak-johto', region: 'johto', kind: 'professor', name: 'Professor Oak', poss: 'his', mark: 'O', type: null, color: '#E6C25A', maxAces: 3,
    skill: 0.41, loyalty: 0, trainedPct: 5,
    style: { name: 'Professor', desc: 'Still full of surprises, even after the Hall of Fame' },
    taunt: `Congratulations on your victory! Now, will you humor an old professor? There's someone very special I'd like you to meet.` },
];

// The rest of the Victory Tournament, which plays out around the challenger as they advance. Only
// the challenger's three matches are battled; the others are part of the story.
const SILVER_BRACKET = [
  { label: 'QUARTERS', matches: [['you', 'harrison'], ['gary-oak', 'Macy'], ['ash', 'Jackson'], ['Jon Dickson', 'Salvador']] },
  { label: 'SEMIS', matches: [['you', 'gary-oak'], ['ash', 'Jon Dickson']] },
  { label: 'FINAL', matches: [['you', 'ash']] },
];
// How each opponent reached the challenger, for the gym menu.
const SILVER_PATHS = {
  harrison: 'Beat Darren in the preliminaries',
  'gary-oak': 'Beat Macy in the quarterfinals',
  ash: 'Beat Jackson and Jon Dickson',
};

// Team Rocket: any gym battle, in either region, has a 5% chance of being ambushed by Jessie, James
// and Meowth instead. They swipe two Pokémon from the pool and bring their own. Beat them once in a
// region and every Pokémon on your team gets +5% to every stat there from then on. They're tuned to
// play like one of the easier gyms, since nobody drafts for them on purpose.
const ROCKET_AMBUSH_CHANCE = 0.05;
const ROCKET_BONUS_PCT = 5;
const TEAM_ROCKET = [
  { id: 'rocket-kanto', region: 'kanto', kind: 'rocket', name: 'Team Rocket', poss: 'their', mark: 'R', type: null, color: '#B8304A',
    skill: 0.2, loyalty: 0, trainedPct: 1,
    style: { name: 'Villains', desc: 'Scheming, dramatic, and always one plan from victory' },
    taunt: `Going somewhere, twerp? The Gym can wait. Team Rocket is here to swipe every Pokémon you've got!` },
  { id: 'rocket-johto', region: 'johto', kind: 'rocket', name: 'Team Rocket', poss: 'their', mark: 'R', type: null, color: '#B8304A',
    skill: 0.12, loyalty: 0, trainedPct: 0,
    style: { name: 'Villains', desc: 'Scheming, dramatic, and always one plan from victory' },
    taunt: `We followed you all the way to Johto, twerp! The Gym can wait. Team Rocket is taking those Pokémon!` },
];

Object.assign(GYM_ACES, {
  falkner:  gymAce('falkner',  mon('Pidgeot',    ['Normal','Flying'],  78,88,72,96, ['Dual Wingbeat','Twister'],['Peck','Quick Attack'],['Drill Peck','Steel Wing'], ['Sky Attack','Brave Bird'], null)),
  bugsy:    gymAce('bugsy',    mon('Scizor',     ['Bug','Steel'],      60,88,76,70, ['Bullet Punch','Fury Cutter'],['Metal Claw','Quick Attack'],['X-Scissor','Iron Head'], ['Megahorn','Meteor Mash'], null)),
  whitney:  gymAce('whitney',  mon('Miltank',    ['Normal'],           76,76,82,86, ['Rollout','Stomp'],['Tackle','Headbutt'],['Body Slam','Zen Headbutt'], ['Giga Impact','Earthquake'], null)),
  morty:    gymAce('morty',    mon('Gengar',     ['Ghost','Poison'],   62,104,70,108, ['Lick','Hex'],['Shadow Punch','Sucker Punch'],['Shadow Ball','Sludge Bomb'], ['Poltergeist','Sludge Wave'], null)),
  chuck:    gymAce('chuck',    mon('Poliwrath',  ['Water','Fighting'], 86,92,92,70, ['Water Pulse','Karate Chop'],['Mach Punch','Bubble Beam'],['Dynamic Punch','Waterfall'], ['Close Combat','Wave Crash'], null)),
  jasmine:  gymAce('jasmine',  mon('Steelix',    ['Steel','Ground'],   86,94,140,40, ['Iron Tail','Rock Tomb'],['Smack Down','Metal Claw'],['Iron Head','Dig'], ['Heavy Slam','Earthquake'], null)),
  pryce:    gymAce('pryce',    mon('Mamoswine',  ['Ice','Ground'],     100,116,78,78, ['Ice Shard','Mud Bomb'],['Powder Snow','Bulldoze'],['Icicle Crash','Stomping Tantrum'], ['Earthquake','Blizzard'], null)),
  clair:    gymAce('clair',    mon('Kingdra',    ['Water','Dragon'],   92,114,96,96, ['Dragon Breath','Water Pulse'],['Twister','Aqua Jet'],['Dragon Pulse','Surf'], ['Draco Meteor','Hydro Pump'], null)),
  harrison: gymAce('harrison', mon('Blaziken',   ['Fire','Fighting'],  100,140,90,100, ['Blaze Kick','Double Kick'],['Quick Attack','Fire Punch'],['Sky Uppercut','Flamethrower'], ['Flare Blitz','High Jump Kick'], null)),
  'gary-oak': gymAce('gary-oak', mon('Blastoise', ['Water'],           100,108,130,96, ['Water Gun','Headbutt'],['Rapid Spin','Ice Punch'],['Surf','Ice Beam'], ['Hydro Pump','Skull Bash'], null)),
  // Ash's partner: a Pikachu trained across two regions, stronger than any Pikachu in the draft.
  ash:      gymAce('ash',      mon('Pikachu',    ['Electric'],         110,152,100,165, ['Thunderbolt','Quick Attack'],['Iron Tail','Electro Ball'],['Thunder Punch','Double Edge'], ['Volt Tackle','Thunder'], null)),
  'oak-johto': gymAce('oak-johto', mon('Ho-Oh',  ['Fire','Flying'],    130,138,124,110, ['Extrasensory','Lava Plume'],['Steel Wing','Flame Wheel'],['Air Slash','Fiery Dance'], ['Sacred Fire','Sky Attack'], null)),
  'rocket-kanto': gymAce('rocket-kanto', mon('Meowth', ['Normal'],     70,84,64,104, ['Fury Swipes','Pay Day'],['Scratch','Bite'],['Slash','Night Slash'], ['Foul Play','Hyper Beam'], null)),
  'rocket-johto': gymAce('rocket-johto', mon('Meowth', ['Normal'],     70,84,64,104, ['Fury Swipes','Pay Day'],['Scratch','Bite'],['Slash','Night Slash'], ['Foul Play','Hyper Beam'], null)),
});
Object.assign(GYM_SIGNATURES, {
  chuck: [
    gymSignature('chuck',   mon('Sawk',       ['Fighting'],         52,78,56,64, ['Karate Chop','Rock Smash'],['Low Kick','Bulldoze'],['Brick Break','Rock Slide'], ['Close Combat'], null)),
    gymSignature('chuck',   mon('Throh',      ['Fighting'],         84,62,64,36, ['Force Palm','Body Slam'],['Rock Smash','Bulldoze'],['Drain Punch','Rock Tomb'], ['Superpower'], null)),
    gymSignature('chuck',   mon('Breloom',    ['Grass','Fighting'], 50,84,54,66, ['Mach Punch','Bullet Seed'],['Force Palm','Mega Drain'],['Sky Uppercut','Seed Bomb'], ['Focus Blast'], null)),
  ],
  jasmine: [
    gymSignature('jasmine', mon('Forretress', ['Bug','Steel'],      56,64,90,30, ['Gyro Ball','Bug Bite'],['Rapid Spin','Rollout'],['Iron Head','Signal Beam'], ['Heavy Slam'], null)),
    gymSignature('jasmine', mon('Bronzong',   ['Steel','Psychic'],  60,62,86,32, ['Gyro Ball','Confusion'],['Metal Claw','Psybeam'],['Flash Cannon','Extrasensory'], ['Steel Beam'], null)),
    gymSignature('jasmine', mon('Probopass',  ['Rock','Steel'],     50,56,96,38, ['Magnet Bomb','Rock Throw'],['Spark','Smack Down'],['Power Gem','Flash Cannon'], ['Stone Edge'], null)),
  ],
  pryce: [
    gymSignature('pryce',   mon('Abomasnow',  ['Grass','Ice'],      62,72,62,40, ['Razor Leaf','Ice Shard'],['Icy Wind','Leafage'],['Wood Hammer','Ice Punch'], ['Blizzard'], null)),
    gymSignature('pryce',   mon('Beartic',    ['Ice'],              70,86,58,42, ['Icicle Spear','Slash'],['Powder Snow','Brutal Swing'],['Icicle Crash','Throat Chop'], ['Superpower'], null)),
    gymSignature('pryce',   mon('Avalugg',    ['Ice'],              60,68,110,22, ['Avalanche','Rock Tomb'],['Icy Wind','Body Slam'],['Ice Spinner','Rock Slide'], ['Blizzard'], null)),
  ],
  clair: [
    gymSignature('clair',   mon('Druddigon',  ['Dragon'],           66,84,66,42, ['Dragon Tail','Bite'],['Dual Chop','Rock Smash'],['Dragon Claw','Crunch'], ['Outrage'], null)),
    gymSignature('clair',   mon('Noivern',    ['Flying','Dragon'],  58,76,56,104, ['Air Cutter','Dragon Breath'],['Wing Attack','Bite'],['Dragon Pulse','Air Slash'], ['Hurricane'], null)),
    gymSignature('clair',   mon('Kommo-o',    ['Dragon','Fighting'], 60,80,80,56, ['Dragon Tail','Drain Punch'],['Breaking Swipe','Low Kick'],['Dragon Claw','Close Combat'], ['Draco Meteor'], null)),
  ],
  harrison: [
    gymSignature('harrison', mon('Houndoom',  ['Dark','Fire'],      78,108,66,98, ['Fire Fang','Bite'],['Ember','Feint Attack'],['Inferno','Crunch'], ['Overheat','Dark Pulse'], null)),
    gymSignature('harrison', mon('Hypno',     ['Psychic'],          92,84,88,60, ['Confusion','Headbutt'],['Psybeam','Ice Punch'],['Psychic','Thunder Punch'], ['Dream Eater'], null)),
    gymSignature('harrison', mon('Kecleon',   ['Normal'],           84,90,86,44, ['Fury Swipes','Shadow Sneak'],['Scratch','Thunder Punch'],['Slash','Shadow Claw'], ['Giga Impact'], null)),
  ],
  'gary-oak': [
    gymSignature('gary-oak', mon('Golem',     ['Rock','Ground'],    82,112,130,40, ['Rock Throw','Bulldoze'],['Rollout','Mud Slap'],['Rock Slide','Dig'], ['Earthquake','Head Smash'], null)),
    gymSignature('gary-oak', mon('Nidoqueen', ['Poison','Ground'],  100,92,96,78, ['Poison Jab','Mud Shot'],['Double Kick','Ice Fang'],['Earth Power','Body Slam'], ['Sludge Wave','Superpower'], null)),
    gymSignature('gary-oak', mon('Magmar',    ['Fire'],             78,104,74,96, ['Fire Punch','Smog'],['Ember','Karate Chop'],['Flamethrower','Thunder Punch'], ['Fire Blast'], null)),
  ],
  ash: [
    gymSignature('ash',     mon('Charizard',  ['Fire','Flying'],    88,118,88,104, ['Flamethrower','Dragon Breath'],['Wing Attack','Slash'],['Fly','Heat Wave'], ['Overheat','Dragon Rush'], null)),
    gymSignature('ash',     mon('Snorlax',    ['Normal'],           170,108,82,30, ['Body Slam','Ice Punch'],['Headbutt','Crunch'],['Mega Punch','Fire Punch'], ['Hyper Beam','Giga Impact'], null)),
    gymSignature('ash',     mon('Heracross',  ['Bug','Fighting'],   84,124,86,86, ['Fury Attack','Karate Chop'],['Horn Attack','Bug Bite'],['X-Scissor','Sky Uppercut'], ['Megahorn','Hammer Arm'], null)),
  ],
  'oak-johto': [
    gymSignature('oak-johto', mon('Meganium',   ['Grass'],          84,94,104,74, ['Razor Leaf','Body Slam'],['Vine Whip','Magical Leaf'],['Leaf Blade','Ancient Power'], ['Frenzy Plant','Solar Beam'], null)),
    gymSignature('oak-johto', mon('Typhlosion', ['Fire'],           78,112,82,100, ['Flame Wheel','Swift'],['Ember','Quick Attack'],['Lava Plume','Dig'], ['Eruption','Blast Burn'], null)),
    gymSignature('oak-johto', mon('Feraligatr', ['Water'],          88,108,98,78, ['Aqua Tail','Crunch'],['Water Gun','Ice Fang'],['Liquidation','Slash'], ['Hydro Cannon','Superpower'], null)),
  ],
  'rocket-kanto': [
    gymSignature('rocket-kanto', mon('Arbok',   ['Poison'],         72,88,70,84, ['Poison Fang','Bite'],['Acid','Headbutt'],['Poison Jab','Dig'], ['Sludge Wave'], null)),
    gymSignature('rocket-kanto', mon('Weezing', ['Poison'],         70,80,110,50, ['Smog','Headbutt'],['Sludge','Fire Spin'],['Sludge Bomb','Shadow Ball'], ['Overheat'], null)),
  ],
  'rocket-johto': [
    gymSignature('rocket-johto', mon('Wobbuffet',  ['Psychic'],     150,62,72,34, ['Confusion','Psywave'],['Psybeam','Zen Headbutt'],['Psychic','Extrasensory'], ['Future Sight'], null)),
    gymSignature('rocket-johto', mon('Victreebel', ['Grass','Poison'], 80,100,66,70, ['Vine Whip','Acid'],['Razor Leaf','Sludge'],['Leaf Blade','Sludge Bomb'], ['Power Whip','Leaf Storm'], null)),
  ],
});

// ===================== HOENN: DOUBLES, MAGMA & AQUA, AND THE SKY PILLAR =====================
// The third region. Every Hoenn battle is a 2v2 doubles battle (see the DOUBLES section), and it's
// open from the start like Johto. The eight leaders come in the order Ash earned their badges in the
// anime; the first four field four (two drafted, one gym exclusive, their ace) and the last four a
// full six. After the badges, two paths open in either order -- Team Magma (Admin Tabitha, then
// Maxie and Groudon) and Team Aqua (Admin Shelly, then Archie and Kyogre) -- and beating each boss
// earns their legendary as a Hoenn ace. With both bosses down, Rayquaza waits at the Sky Pillar: no
// trainer, no draft, just six of yours against one Pokémon that acts twice a turn.
const HOENN_GYM_LEADERS = [
  { id: 'roxanne', region: 'hoenn', name: 'Roxanne', city: 'Rustboro City', badge: 'Stone Badge', type: 'Rock',
    skill: 0.21, loyalty: 1.5, trainedPct: 0,
    style: { name: 'Gym Leader', desc: 'A top student turned teacher, precise as a textbook' },
    taunt: `Class is in session. Let's see whether you've done your homework on Rock types.` },
  { id: 'brawly', region: 'hoenn', name: 'Brawly', city: 'Dewford Town', badge: 'Knuckle Badge', type: 'Fighting',
    skill: 0.3, loyalty: 1.2, trainedPct: 0,
    style: { name: 'Gym Leader', desc: 'A surfer who fights like the big waves he rides' },
    taunt: `I ride the biggest waves around, and I battle the same way. Ready to wipe out?` },
  { id: 'wattson', region: 'hoenn', name: 'Wattson', city: 'Mauville City', badge: 'Dynamo Badge', type: 'Electric',
    skill: 0.9, loyalty: 1.2, trainedPct: 18,
    style: { name: 'Gym Leader', desc: 'A cheerful old inventor who lives for a good jolt' },
    taunt: `Hohoho! This whole city runs on electricity, and so does my gym! Let's get charged up!` },
  { id: 'flannery', region: 'hoenn', name: 'Flannery', city: 'Lavaridge Town', badge: 'Heat Badge', type: 'Fire',
    skill: 0.9, loyalty: 1.2, trainedPct: 25,
    style: { name: 'Gym Leader', desc: 'A brand-new leader burning to prove herself' },
    taunt: `I only just took over this gym, and I'm burning to prove I deserve it! Don't you dare hold back!` },
  { id: 'norman', region: 'hoenn', name: 'Norman', city: 'Petalburg City', badge: 'Balance Badge', type: 'Normal',
    skill: 0.15, loyalty: 1.0, trainedPct: 0,
    style: { name: 'Gym Leader', desc: 'A father who believes strength means nothing without heart' },
    taunt: `As a father and a Gym Leader, I've learned one thing: strength without heart means nothing. Show me yours.` },
  { id: 'winona', region: 'hoenn', name: 'Winona', city: 'Fortree City', badge: 'Feather Badge', type: 'Flying',
    skill: 0.52, loyalty: 1.0, trainedPct: 0,
    style: { name: 'Gym Leader', desc: 'Graceful and fearless, at home high in the sky' },
    taunt: `My birds and I have become one with the sky. Let's see if you can keep up with us.` },
  { id: 'tate-liza', region: 'hoenn', name: 'Tate & Liza', city: 'Mossdeep City', badge: 'Mind Badge', type: 'Psychic',
    skill: 0.69, loyalty: 1.0, trainedPct: 0, poss: 'their',
    style: { name: 'Gym Leaders', desc: 'Twins who share one mind, made for double battles' },
    taunt: `We're twins, and we battle as one. Two minds, one plan. Can you keep up with both of us?` },
  { id: 'juan', region: 'hoenn', name: 'Juan', city: 'Sootopolis City', badge: 'Rain Badge', type: 'Water',
    skill: 0.44, loyalty: 1.0, trainedPct: 0,
    style: { name: 'Gym Leader', desc: 'An elegant master who battles like a dancer' },
    taunt: `Ah, a challenger. Allow me to show you the elegance of Water Pokémon, in a battle as graceful as a dance.` },
];

const HOENN_PATH = [
  { id: 'tabitha', region: 'hoenn', kind: 'admin', team: 'magma', name: 'Tabitha', poss: 'his', mark: 'T', type: null, color: '#D0503E',
    title: 'Team Magma Admin', place: 'Mt. Chimney', placeAt: 'on Mt. Chimney', skill: 0.9, loyalty: 0, trainedPct: 13,
    style: { name: 'Team Magma Admin', desc: 'Giggling, loyal, and hotter-headed than his volcano' },
    taunt: `Hehehe! So you're the one getting in Team Magma's way? Time you got burned!` },
  { id: 'maxie', region: 'hoenn', kind: 'boss', team: 'magma', name: 'Maxie', poss: 'his', mark: 'M', type: null, color: '#B3342A',
    title: 'Team Magma Leader', place: 'Magma Hideout', skill: 0.42, loyalty: 0, trainedPct: 0,
    style: { name: 'Team Magma Leader', desc: 'Cold, brilliant, and certain the world needs more land' },
    taunt: `Humanity needs more land to thrive. Groudon will give it to us, and no child is going to stand in the way.` },
  { id: 'shelly', region: 'hoenn', kind: 'admin', team: 'aqua', name: 'Shelly', poss: 'her', mark: 'S', type: null, color: '#3878C8',
    title: 'Team Aqua Admin', place: 'Weather Institute', placeAt: 'at the Weather Institute', skill: 0.9, loyalty: 0, trainedPct: 16,
    style: { name: 'Team Aqua Admin', desc: 'Loud, fearless, and all in on the plan' },
    taunt: `Ahaha! Team Aqua is going to expand the seas, and you're about to get washed away!` },
  { id: 'archie', region: 'hoenn', kind: 'boss', team: 'aqua', name: 'Archie', poss: 'his', mark: 'A', type: null, color: '#24569E',
    title: 'Team Aqua Leader', place: 'Seafloor Cavern', skill: 0.31, loyalty: 0, trainedPct: 0,
    style: { name: 'Team Aqua Leader', desc: 'A booming sea captain who wants the oceans back' },
    taunt: `All life was born in the sea. Kyogre will make the world whole again. You want to stop me? Ha! Go on and try!` },
  { id: 'rayquaza', region: 'hoenn', kind: 'legend', name: 'Rayquaza', poss: 'its', mark: 'R', type: null, color: '#3E9B5A',
    title: 'Legendary Pokémon', place: 'Sky Pillar', skill: 0.9, loyalty: 0, trainedPct: 0, draftPicks: 0, maxAces: 3, solo: true,
    style: { name: 'Legendary Pokémon', desc: 'Lord of the sky, answering to no trainer' },
    taunt: `High above the clouds, the Sky Pillar trembles. Rayquaza has woken, and it answers to no one.` },
];

TEAM_ROCKET.push({ id: 'rocket-hoenn', region: 'hoenn', kind: 'rocket', name: 'Team Rocket', poss: 'their', mark: 'R', type: null, color: '#B8304A',
  skill: 0.09, loyalty: 0, trainedPct: 0,
  style: { name: 'Villains', desc: 'Scheming, dramatic, and always one plan from victory' },
  taunt: `Two on two? Even better, twerp! That's twice as many Pokémon for Team Rocket to swipe!` });

Object.assign(GYM_ACES, {
  roxanne:  gymAce('roxanne',  mon('Probopass',  ['Rock','Steel'],     70,78,120,40, ['Rock Tomb','Magnet Bomb'],['Smack Down','Spark'],['Power Gem','Flash Cannon'], ['Stone Edge','Earth Power'], null)),
  brawly:   gymAce('brawly',   mon('Hariyama',   ['Fighting'],         100,80,55,50, ['Force Palm','Knock Off'],['Mach Punch','Brick Break'],['Close Combat','Heavy Slam'], ['Dynamic Punch','Hammer Arm'], null)),
  wattson:  gymAce('wattson',  mon('Manectric',  ['Electric'],         64,92,62,100, ['Thunder Fang','Quick Attack'],['Spark','Bite'],['Wild Charge','Flamethrower'], ['Thunder','Overheat'], null)),
  flannery: gymAce('flannery', mon('Torkoal',    ['Fire'],             70,85,110,25, ['Flame Wheel','Smog'],['Rapid Spin','Lava Plume'],['Heat Crash','Body Slam'], ['Eruption','Solar Beam'], null)),
  norman:   gymAce('norman',   mon('Slaking',    ['Normal'],           100,110,75,75, ['Slash','Shadow Claw'],['Headbutt','Hammer Arm'],['Giga Impact','Earthquake'], ['Hyper Beam','Play Rough'], null)),
  winona:   gymAce('winona',   mon('Altaria',    ['Dragon','Flying'],  90,85,95,80, ['Dragon Breath','Peck'],['Dragon Pulse','Moonblast'],['Sky Attack','Dragon Claw'], ['Hurricane','Draco Meteor'], null)),
  'tate-liza': gymAce('tate-liza', mon('Solrock', ['Rock','Psychic'],  85,100,90,70, ['Rock Slide','Confusion'],['Zen Headbutt','Rock Tomb'],['Psychic','Stone Edge'], ['Solar Beam','Future Sight'], null)),
  juan:     gymAce('juan',     mon('Milotic',    ['Water'],            100,100,85,85, ['Water Pulse','Twister'],['Aqua Tail','Ice Beam'],['Surf','Dragon Pulse'], ['Hydro Pump','Blizzard'], null)),
  tabitha:  gymAce('tabitha',  mon('Camerupt',   ['Fire','Ground'],    95,110,85,50, ['Lava Plume','Bulldoze'],['Flame Burst','Rock Slide'],['Earth Power','Flamethrower'], ['Eruption','Earthquake'], null)),
  shelly:   gymAce('shelly',   mon('Sharpedo',   ['Water','Dark'],     75,125,55,105, ['Aqua Jet','Bite'],['Crunch','Ice Fang'],['Waterfall','Night Slash'], ['Liquidation','Foul Play'], null)),
  // The two legendaries a challenger can earn in Hoenn.
  maxie:    gymAce('maxie',    mon('Groudon',    ['Ground'],           120,140,130,90, ['Earth Power','Fire Punch'],['Bulldoze','Rock Slide'],['Stone Edge','Dragon Claw'], ['Precipice Blades','Eruption'], null)),
  archie:   gymAce('archie',   mon('Kyogre',     ['Water'],            120,140,120,90, ['Water Pulse','Ice Beam'],['Aqua Tail','Thunder'],['Surf','Ancient Power'], ['Origin Pulse','Blizzard'], null)),
  // Rayquaza alone at the Sky Pillar: enormous HP, and two attacks every time it moves.
  rayquaza: gymAce('rayquaza', mon('Rayquaza',   ['Dragon','Flying'],  580,138,105,100, ['Dragon Pulse','Air Slash'],['Extreme Speed','Crunch'],['Dragon Claw','Fly'], ['Dragon Ascent','Outrage'], null)),
  'rocket-hoenn': gymAce('rocket-hoenn', mon('Meowth', ['Normal'],     70,84,64,104, ['Fury Swipes','Pay Day'],['Scratch','Bite'],['Slash','Night Slash'], ['Foul Play','Hyper Beam'], null)),
});
Object.assign(GYM_SIGNATURES, {
  roxanne:  [gymSignature('roxanne',  mon('Relicanth', ['Water','Rock'],   70,70,90,40, ['Rock Tomb','Water Gun'],['Ancient Power','Aqua Tail'],['Head Smash','Dive'], ['Stone Edge'], null))],
  brawly:   [gymSignature('brawly',   mon('Medicham',  ['Fighting','Psychic'], 50,70,60,70, ['Force Palm','Confusion'],['Drain Punch','Zen Headbutt'],['High Jump Kick','Psycho Cut'], ['Close Combat'], null))],
  wattson:  [gymSignature('wattson',  mon('Plusle',    ['Electric'],       50,60,45,90, ['Spark','Quick Attack'],['Nuzzle','Electro Ball'],['Discharge','Swift'], ['Thunder'], null))],
  flannery: [gymSignature('flannery', mon('Camerupt',  ['Fire','Ground'],  68,80,65,40, ['Ember','Mud Shot'],['Flame Burst','Bulldoze'],['Lava Plume','Earth Power'], ['Eruption'], null))],
  norman: [
    gymSignature('norman',  mon('Vigoroth',   ['Normal'],           60,70,55,80, ['Fury Swipes','Slash'],['Scratch','Brick Break'],['Double Edge','Shadow Claw'], ['Giga Impact'], null)),
    gymSignature('norman',  mon('Linoone',    ['Normal'],           58,62,52,85, ['Quick Attack','Headbutt'],['Pin Missile','Sucker Punch'],['Slash','Shadow Claw'], ['Double Edge'], null)),
    gymSignature('norman',  mon('Spinda',     ['Normal'],           55,55,55,55, ['Double Slap','Psybeam'],['Tackle','Sucker Punch'],['Hyper Voice','Psychic'], ['Giga Impact'], null)),
  ],
  winona: [
    gymSignature('winona',  mon('Swellow',    ['Normal','Flying'],  55,72,50,105, ['Wing Attack','Quick Attack'],['Peck','Pluck'],['Aerial Ace','Double Edge'], ['Brave Bird'], null)),
    gymSignature('winona',  mon('Pelipper',   ['Water','Flying'],   58,68,80,55, ['Water Gun','Wing Attack'],['Air Cutter','Water Pulse'],['Air Slash','Surf'], ['Hurricane'], null)),
    gymSignature('winona',  mon('Tropius',    ['Grass','Flying'],   75,60,65,45, ['Razor Leaf','Gust'],['Magical Leaf','Air Cutter'],['Leaf Blade','Air Slash'], ['Solar Beam'], null)),
  ],
  'tate-liza': [
    gymSignature('tate-liza', mon('Lunatone', ['Rock','Psychic'],   70,85,65,70, ['Rock Throw','Confusion'],['Psybeam','Rock Tomb'],['Psychic','Power Gem'], ['Moonblast'], null)),
    gymSignature('tate-liza', mon('Claydol',  ['Ground','Psychic'], 60,65,85,60, ['Mud Shot','Confusion'],['Bulldoze','Psybeam'],['Earth Power','Extrasensory'], ['Earthquake'], null)),
    gymSignature('tate-liza', mon('Grumpig',  ['Psychic'],          70,72,60,60, ['Psybeam','Headbutt'],['Confusion','Zen Headbutt'],['Psychic','Psyshock'], ['Future Sight'], null)),
  ],
  juan: [
    gymSignature('juan',    mon('Whiscash',   ['Water','Ground'],   75,65,60,50, ['Mud Shot','Water Gun'],['Bulldoze','Aqua Tail'],['Earth Power','Surf'], ['Earthquake'], null)),
    gymSignature('juan',    mon('Crawdaunt',  ['Water','Dark'],     55,80,70,55, ['Bubble Beam','Night Slash'],['Razor Shell','Knock Off'],['Crunch','Aqua Tail'], ['Liquidation'], null)),
    gymSignature('juan',    mon('Sealeo',     ['Ice','Water'],      75,60,60,45, ['Ice Shard','Water Gun'],['Powder Snow','Aqua Tail'],['Ice Beam','Surf'], ['Blizzard'], null)),
  ],
  tabitha: [gymSignature('tabitha', mon('Mightyena', ['Dark'],        80,95,75,80, ['Bite','Sucker Punch'],['Crunch','Ice Fang'],['Night Slash','Play Rough'], ['Foul Play'], null))],
  shelly:  [gymSignature('shelly',  mon('Mightyena', ['Dark'],        80,95,75,80, ['Bite','Sucker Punch'],['Crunch','Thunder Fang'],['Night Slash','Play Rough'], ['Foul Play'], null))],
  maxie: [
    gymSignature('maxie',   mon('Mightyena',  ['Dark'],             75,88,70,80, ['Bite','Fire Fang'],['Crunch','Sucker Punch'],['Night Slash','Play Rough'], ['Foul Play'], null)),
    gymSignature('maxie',   mon('Crobat',     ['Poison','Flying'],  80,90,76,110, ['Wing Attack','Poison Fang'],['Cross Poison','Bite'],['Air Slash','Sludge Bomb'], ['Brave Bird'], null)),
    gymSignature('maxie',   mon('Camerupt',   ['Fire','Ground'],    85,96,76,45, ['Lava Plume','Bulldoze'],['Flame Burst','Rock Slide'],['Earth Power','Flamethrower'], ['Eruption'], null)),
  ],
  archie: [
    gymSignature('archie',  mon('Sharpedo',   ['Water','Dark'],     70,108,50,95, ['Aqua Jet','Bite'],['Crunch','Ice Fang'],['Waterfall','Night Slash'], ['Liquidation'], null)),
    gymSignature('archie',  mon('Crobat',     ['Poison','Flying'],  80,90,76,110, ['Wing Attack','Poison Fang'],['Cross Poison','Bite'],['Air Slash','Sludge Bomb'], ['Brave Bird'], null)),
    gymSignature('archie',  mon('Muk',        ['Poison'],           105,92,72,45, ['Poison Jab','Shadow Sneak'],['Sludge','Ice Punch'],['Gunk Shot','Fire Punch'], ['Sludge Wave'], null)),
  ],
  'rocket-hoenn': [
    gymSignature('rocket-hoenn', mon('Seviper',  ['Poison'],        80,100,70,65, ['Poison Jab','Bite'],['Poison Fang','Crunch'],['Sludge Bomb','Night Slash'], ['Gunk Shot'], null)),
    gymSignature('rocket-hoenn', mon('Cacturne', ['Grass','Dark'],  75,105,70,60, ['Bullet Seed','Sucker Punch'],['Pin Missile','Feint Attack'],['Seed Bomb','Night Slash'], ['Leaf Storm'], null)),
  ],
});

for (const o of [...GYM_LEADERS, ...LEAGUE]) o.region = 'kanto';

// Each region's gyms, its endgame, its Team Rocket, whose wins carry a partner over from the other
// regions (finish a region and its partner joins your aces everywhere else: Mew from Kanto's Hall of
// Fame, Ho-Oh from Johto's, a tamed Rayquaza from the Sky Pillar), and any endgame wins that earn
// an ace in the region itself (Groudon and Kyogre in Hoenn).
const REGIONS = {
  kanto: { id: 'kanto', name: 'Kanto', gyms: GYM_LEADERS, league: LEAGUE, leagueName: 'THE POKÉMON LEAGUE', rocket: 'rocket-kanto', partnersFrom: ['oak-johto', 'rayquaza'] },
  johto: { id: 'johto', name: 'Johto', gyms: JOHTO_GYM_LEADERS, league: SILVER_CONFERENCE, leagueName: 'THE SILVER CONFERENCE', rocket: 'rocket-johto', partnersFrom: ['oak', 'rayquaza'] },
  // Every Hoenn battle is doubles. Beating Maxie and Archie earns Groudon and Kyogre as Hoenn aces.
  hoenn: { id: 'hoenn', name: 'Hoenn', gyms: HOENN_GYM_LEADERS, league: HOENN_PATH, leagueName: 'MAGMA, AQUA & THE SKY PILLAR', rocket: 'rocket-hoenn', partnersFrom: ['oak', 'oak-johto'], doubles: true, leagueAces: ['maxie', 'archie'] },
};
const REGION_IDS = Object.keys(REGIONS);
function regionOf(o) { return REGIONS[(o && o.region) || 'kanto']; }
const ALL_GYMS = [...GYM_LEADERS, ...JOHTO_GYM_LEADERS, ...HOENN_GYM_LEADERS];
const ALL_LEAGUE = [...LEAGUE, ...SILVER_CONFERENCE, ...HOENN_PATH];
const ALL_OPPONENTS = [...ALL_GYMS, ...ALL_LEAGUE, ...TEAM_ROCKET];
function opponentKind(o) { return (o && o.kind) || 'gym'; }
function opponentColor(o) { return o.color || TYPE_COLORS[o.type] || COLORS.ash; }
function opponentMaxAces(o) { return o.maxAces || 1; }
// The endgame opponents: the Kanto League and the Silver Conference (not gyms, not Team Rocket).
function isLeagueKind(o) { const k = opponentKind(o); return k !== 'gym' && k !== 'rocket'; }
function leagueIndex(id) { return ALL_LEAGUE.findIndex(o => o.id === id); }
function sortLeague(ids) { return [...new Set(ids || [])].filter(id => leagueIndex(id) >= 0).sort((a, b) => leagueIndex(a) - leagueIndex(b)); }
const ELITE_FOUR_IDS = LEAGUE.filter(o => o.kind === 'elite').map(o => o.id);

// Hidden until earned (named trainers only -- guests never see either League):
//   Kanto -- Elite Four: all 8 badges. Champion: all four Elite Four beaten. Professor Oak: the Champion beaten.
//   Johto -- the Silver Conference opens with all 8 Johto badges, one round at a time, then Professor Oak.
//   Hoenn -- with all 8 Hoenn badges, both admins; each boss after their admin; Rayquaza after both bosses.
function isLeagueVisible(o, badges, league, isGuest) {
  if (isGuest) return false;
  const b = badges || [], w = league || [];
  const region = regionOf(o);
  if (!region.gyms.every(l => b.includes(l.id))) return false;
  if (region.id === 'johto') {
    const i = SILVER_CONFERENCE.indexOf(o);
    return i === 0 || (i > 0 && w.includes(SILVER_CONFERENCE[i - 1].id));
  }
  if (region.id === 'hoenn') {
    // Either team's path first (admin, then boss); Rayquaza once both bosses are down.
    if (o.kind === 'admin') return true;
    if (o.id === 'maxie') return w.includes('tabitha');
    if (o.id === 'archie') return w.includes('shelly');
    return w.includes('maxie') && w.includes('archie');
  }
  if (o.kind === 'elite') return true;
  if (o.kind === 'champion') return ELITE_FOUR_IDS.every(id => w.includes(id));
  if (o.kind === 'professor') return w.includes('gary');
  return false;
}
// The Elite Four are faced in order; everyone else is open as soon as they're visible.
function isLeagueUnlocked(o, badges, league, isGuest) {
  if (!isLeagueVisible(o, badges, league, isGuest)) return false;
  if (o.kind !== 'elite') return true;
  const i = ELITE_FOUR_IDS.indexOf(o.id);
  return i === 0 || (league || []).includes(ELITE_FOUR_IDS[i - 1]);
}
// The aces a named trainer can bring in a region: each beaten leader's ace from that region, any
// legendary earned in its endgame, plus the partners carried over from other regions whose
// Professor Oak they've beaten.
// Team Rocket remembers which gym they ambushed the challenger on the way to (for the story).
function withAmbush(o, ambushedAtId) {
  return o && ambushedAtId ? { ...o, ambushAt: getLeader(ambushedAtId) } : o;
}
function availableAceIds(region, badges, league) {
  const r = REGIONS[region];
  const ids = r.gyms.filter(l => (badges || []).includes(l.id)).map(l => l.id);
  for (const id of r.leagueAces || []) if ((league || []).includes(id)) ids.push(id);
  for (const id of r.partnersFrom || []) if ((league || []).includes(id)) ids.push(id);
  return ids;
}

// What each opponent says in battle, as a speech bubble in the story: when their ace comes out,
// when they're down to their last Pokémon, and (on the result screen) when they win or lose.
// {ace} is filled with the ace's name. All original lines, written for each character's voice.
const LEADER_LINES = {
  brock:    { ace: `{ace}, show them what rock-solid really means!`, last: `Down to my last one... but stone doesn't crack that easily.`,
              lose: `Your will is harder than my stone. The Boulder Badge is yours. You earned it.`, win: `Solid defense wins battles. Come back when you can crack it.` },
  misty:    { ace: `{ace}, it's your time to shine!`, last: `Don't you dare count me out yet!`,
              lose: `Hmph... fine! You beat me fair and square. Here's the Cascade Badge.`, win: `Told you! Water's the toughest type there is!` },
  surge:    { ace: `Time to bring the lightning! Go, {ace}!`, last: `Ha! Still got one more charge left in me, kid!`,
              lose: `Whoa! You're the real deal, kid. The Thunder Badge is yours!`, win: `Too slow, kid! Lightning doesn't wait for anybody!` },
  sabrina:  { ace: `I foresaw this moment. {ace}, end it.`, last: `...This was not in my vision.`,
              lose: `The future shifted. You have earned the Marsh Badge.`, win: `Just as I foresaw.` },
  erika:    { ace: `{ace}, please bloom for me.`, last: `My garden still stands... for now.`,
              lose: `What a lovely battle. Please accept the Rainbow Badge.`, win: `Gentle things grow strong. Do visit my garden again.` },
  koga:     { ace: `Now you face my true technique! {ace}, strike!`, last: `A ninja fights hardest from the shadows.`,
              lose: `Fwahaha! You have seen through my tricks. Take the Soul Badge.`, win: `You never saw it coming. That is the way of the ninja.` },
  blaine:   { ace: `Hah! Things are heating up! Burn bright, {ace}!`, last: `One ember left... and embers start fires!`,
              lose: `Hah! I've burned out! You've earned the Volcano Badge!`, win: `Hah! Too hot to handle? Cool off and come back!` },
  giovanni: { ace: `Enough games. {ace}, crush them.`, last: `Interesting. You're stronger than I expected.`,
              lose: `...So this is defeat. The Earth Badge is yours. Use it well.`, win: `As expected. Come back when you're worth my time.` },
  lorelei:  { ace: `{ace}, freeze them where they stand.`, last: `Cold, isn't it? Even now, I'm not finished.`,
              lose: `Impressive. Go on. The next of the Elite Four is waiting.`, win: `Your journey ends here, in the cold.` },
  bruno:    { ace: `Hoo hah! {ace}, show them our training!`, last: `My muscles burn, but I will not yield!`,
              lose: `Hah! Your strength is real. Go on ahead!`, win: `Train harder! Then face me again!` },
  agatha:   { ace: `Hehehe... {ace}, give them a fright.`, last: `Don't think you've won yet, youngster.`,
              lose: `You win, you win. Oak chose well. Go on, then.`, win: `Hehehe! Off you go, back to Oak's lab!` },
  lance:    { ace: `Behold the might of dragons! {ace}, go!`, last: `A dragon fights to its final breath!`,
              lose: `You've proven yourself. The Champion awaits.`, win: `Dragons do not fall so easily.` },
  gary:     { ace: `This is it! {ace}, finish this!`, last: `No way... I am NOT losing to you!`,
              lose: `I... lost? To you? ...Fine. You're the Champion now. Don't let it go to your head.`, win: `Smell ya later! The title stays with me!` },
  oak:      { ace: `Now for my oldest friend. {ace}, let's show them!`, last: `My, my! You've grown into a fine trainer!`,
              lose: `Wonderful! Simply wonderful! I'm proud to enter you into the Hall of Fame!`, win: `Ho ho! There's always more to learn. Come back anytime!` },
  falkner:  { ace: `Spread your wings, {ace}! Show them my father's legacy!`, last: `Even with one wing left, a bird can still fly!`,
              lose: `You've clipped my wings. The Zephyr Badge is yours, and you earned it.`, win: `The sky belongs to Flying Pokémon. Come back when you can reach it.` },
  bugsy:    { ace: `My research says this is the perfect moment. Go, {ace}!`, last: `Hmm... I'll need to revise my notes after this.`,
              lose: `Wow, you're good! Okay, the Hive Badge is yours. I learned a lot!`, win: `Bugs are tougher than they look, right? That's today's lesson!` },
  whitney:  { ace: `{ace}, roll right over them!`, last: `No fair, no fair! I'm not done yet!`,
              lose: `Waaah! You're so mean! ...Fine. Here's the Plain Badge. Sniff.`, win: `Told you! Cute AND strong. Better luck next time!` },
  morty:    { ace: `I saw this moment in the fog long ago. {ace}, it's time.`, last: `The fog hasn't lifted yet.`,
              lose: `You saw through the fog. The Fog Badge is yours.`, win: `Some things can only be seen by those who are ready.` },
  chuck:    { ace: `HWAAH! {ace}, show them the power of the waterfall!`, last: `My fists still have one more punch in them!`,
              lose: `WAHAHAH! What a battle! Take the Storm Badge, you've earned it!`, win: `Back to the waterfall with you! Train harder!` },
  jasmine:  { ace: `{ace}... please. Be strong, like you always are.`, last: `I won't give up. Not yet.`,
              lose: `You're very strong... Please, take the Mineral Badge.`, win: `Um... thank you for the battle. Please come back again.` },
  pryce:    { ace: `Fifty winters forged this one. {ace}, freeze them solid.`, last: `An old man doesn't give up so easily.`,
              lose: `Hmph. Your fire outlasted my ice. Take the Glacier Badge.`, win: `Winter always wins in the end, youngster.` },
  clair:    { ace: `Rise, {ace}! Show them a dragon's pride!`, last: `A dragon master never bows!`,
              lose: `...Fine. You win. Take the Rising Badge. But this isn't over!`, win: `As I said. Dragons answer only to the strong.` },
  harrison: { ace: `Time for my secret weapon. {ace}, let's finish this!`, last: `You're as good as I'd heard. But I'm not out yet!`,
              lose: `Great battle! Go win the whole thing, for both of us.`, win: `Good battle. Come find me in Hoenn sometime.` },
  'gary-oak': { ace: `Time for the main event! {ace}, let's go!`, last: `Don't get cocky. I've still got one left!`,
              lose: `Heh... you really have gotten strong. Go take the title. Smell ya later.`, win: `Still not good enough to beat me. Smell ya later!` },
  ash:      { ace: `{ace}, I choose you!`, last: `We never give up! Not now, not ever!`,
              lose: `That was an amazing battle! You're the Silver Conference champion!`, win: `Yeah! We did it, buddy! ...Hey, that was close. Let's battle again sometime!` },
  'oak-johto': { ace: `And now, a partner I met only once in a lifetime. {ace}, rise!`, last: `Ho ho! You've grown even stronger since Kanto!`,
              lose: `Splendid! Truly splendid! You belong in the Johto Hall of Fame!`, win: `Ho ho! The rainbow isn't ready to fade just yet. Come back anytime!` },
  'rocket-kanto': { ace: `It's showtime, {ace}! Fury Swipes, maximum style!`, last: `Jessie! James! We need a new plan, and fast!`,
              lose: `Looks like Team Rocket's flying off agaaain!`, win: `For once, Team Rocket comes out on top! Somebody take a picture!` },
  'rocket-johto': { ace: `It's showtime, {ace}! Fury Swipes, maximum style!`, last: `Jessie! James! We need a new plan, and fast!`,
              lose: `Looks like Team Rocket's flying off agaaain!`, win: `For once, Team Rocket comes out on top! Somebody take a picture!` },
  // Hoenn
  roxanne:  { ace: `Time for the practical exam. {ace}, show them what we've studied!`, last: `This wasn't in the textbook...`,
              lose: `You passed with top marks. The Stone Badge is yours.`, win: `Study a little harder and try again. I'll be here!` },
  brawly:   { ace: `Here comes the big wave! {ace}, let's ride it!`, last: `Whoa, I'm about to wipe out!`,
              lose: `Now that's a gnarly battle! Take the Knuckle Badge, dude.`, win: `You got caught in the undertow! Paddle back out anytime.` },
  wattson:  { ace: `Wahahaha! Time to crank it all the way up! {ace}, max power!`, last: `Hohoho! My circuits are getting a little fried!`,
              lose: `Wahahaha! I'm shocked! Positively shocked! The Dynamo Badge is yours!`, win: `Hohoho! That's what I call a power outage!` },
  flannery: { ace: `This is it! {ace}, show them how hot I really burn!`, last: `I'm not done! I'm still fired up!`,
              lose: `...You were amazing. Take the Heat Badge. I'll be stronger next time!`, win: `I did it! I'm a real Gym Leader! ...Ahem. Better luck next time.` },
  norman:   { ace: `This is the strength I've built over a lifetime. {ace}, go!`, last: `Don't think this is over just yet.`,
              lose: `Strength and heart. You have both. The Balance Badge is yours.`, win: `You're not quite ready. Come back when your heart is as strong as your Pokémon.` },
  winona:   { ace: `Soar with me, {ace}! Show them the grace of the sky!`, last: `The wind is changing... but I'm still flying.`,
              lose: `You flew higher than I ever expected. The Feather Badge is yours.`, win: `The sky will wait for you. Come back when you can reach it.` },
  'tate-liza': { ace: `Our hearts beat as one. {ace}, now!`, last: `We're not finished! Right, Liza? Right, Tate!`,
              lose: `You broke our link! The Mind Badge is yours, fair and square.`, win: `Two minds beat one every time! Hee hee!` },
  juan:     { ace: `And now the finale. {ace}, the most beautiful of all.`, last: `Such passion... but the dance is not over.`,
              lose: `Magnificent! A battle like a work of art. The Rain Badge is yours.`, win: `A lovely performance, but the curtain falls on you today.` },
  tabitha:  { ace: `Hehehe! Here comes the eruption! {ace}, burn them up!`, last: `Hey, hey! This wasn't the plan!`,
              lose: `Ugh! The boss is gonna be so mad at me...`, win: `Hehehe! Team Magma wins! Nobody stops the boss's plan!` },
  maxie:    { ace: `Awaken, {ace}. Show this child the power that shapes the land!`, last: `Impossible... my calculations were flawless.`,
              lose: `...Perhaps I was wrong. Take Groudon. It belongs with someone who sees more clearly than I did.`, win: `As I predicted. The land will rise, and you cannot stop it.` },
  shelly:   { ace: `Ahaha! Time to sink you! {ace}, go get 'em!`, last: `You're really starting to annoy me!`,
              lose: `No way! The boss is NOT gonna like this...`, win: `Ahaha! That's what you get for messing with Team Aqua!` },
  archie:   { ace: `Rise from the deep, {ace}! Let the sea take back the world!`, last: `Hah! You've got guts, I'll give you that!`,
              lose: `Hah... maybe the world's fine the way it is. Kyogre's yours now. Take good care of it.`, win: `Bwahaha! The seas will rise, and nothing will stop them!` },
  rayquaza: { ace: ``, last: `Rayquaza lets out a roar that splits the clouds! It isn't finished yet.`,
              draw: `Rayquaza and the last of the challengers fall together. When the dust clears, it rises slowly and vanishes into the clouds.`,
              lose: `Rayquaza's roar fades into the wind. It bows its great head, and climbs back into the sky.`, win: `Rayquaza's roar echoes across the sky. It is still the lord of the heavens.` },
  'rocket-hoenn': { ace: `It's showtime, {ace}! Fury Swipes, maximum style!`, last: `Jessie! James! We need a new plan, and fast!`,
              lose: `Looks like Team Rocket's flying off agaaain!`, win: `Double trouble pays off! Team Rocket wins!` },
};
function leaderLine(leader, moment, vars = {}) {
  const lines = leader.lines || LEADER_LINES[leader.id] || {};
  let text = lines[moment];
  if (moment === 'loseGuest') text = `Well battled! Come back with a trainer name and the ${leader.badge} is yours.`;
  if (moment === 'draw') text = lines.draw || `A draw? Then we settle this next time.`;
  return fillTemplate(text || '', vars);
}

function getLeader(id) { return ALL_OPPONENTS.find(l => l.id === id) || null; }
function gymIndex(id) { return ALL_GYMS.findIndex(l => l.id === id); }
function sortBadges(badges) { return [...new Set(badges || [])].filter(id => gymIndex(id) >= 0).sort((a, b) => gymIndex(a) - gymIndex(b)); }
// Gyms open one at a time for a named trainer: beat a leader to unlock the next. Guests can't keep
// badges, so every gym is open to them as practice.
function isGymUnlocked(o, badges, isGuest) {
  const gyms = regionOf(o).gyms, index = gyms.indexOf(o);
  if (isGuest || index === 0) return true;
  return (badges || []).includes(gyms[index - 1].id);
}

// ===================== DRAFT HELPERS =====================
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function getMasterList(count = 12) { return shuffle(POKEMON_DB).slice(0, count); }
function getSnakeOrder(numPlayers, rounds) {
  const order = [];
  for (let r = 0; r < rounds; r++) {
    const round = Array.from({length:numPlayers}, (_,i)=>i);
    if (r % 2 === 1) round.reverse();
    order.push(...round);
  }
  return order;
}

// ===================== VS COMPUTER: DRAFT =====================
// In the gym challenge the challenger always fields a full team of six. A leader fields three or six:
// every leader drafts exactly two from the shared pool, their ace is always on the team, and the
// later leaders round out a full six with three signature Pokémon of their own (GYM_SIGNATURES).
// Keeping the leader's draft at two keeps the pool at 15 and the leader's team true to their type.
const GYM_CHALLENGER_TEAM_SIZE = 6;
const GYM_LEADER_DRAFT_PICKS = 2;

function gymSignatures(leaderId) { return GYM_SIGNATURES[leaderId] || []; }
// How many an opponent drafts (Rayquaza drafts none), and how many they field in all.
function leaderDraftPicks(leader) { return leader && typeof leader.draftPicks === 'number' ? leader.draftPicks : GYM_LEADER_DRAFT_PICKS; }
function gymTeamSize(leader) { return leaderDraftPicks(leader) + 1 + gymSignatures(leader.id).length; }
// Hoenn battles are doubles; a "solo" opponent (Rayquaza) fields one Pokémon that acts twice.
function isDoublesOpponent(o) { return !!(o && (o.doubles !== undefined ? o.doubles : regionOf(o).doubles)); }

// A gym's pool always holds a few Pokémon of the leader's specialty type (that's what a Gym Leader
// reaches for), topped up with random picks. Like the two-player draft, it's 15 Pokémon.
// The fully evolved form of a draft-pool entry: its last stage (a random pick where the line splits),
// with the stat growth its mid-battle evolutions would give, and nothing left to evolve into.
function fullyEvolved(p) {
  if (!p.evolvesTo) return p;
  let e = p.evolvesTo, stats = { ...p.stats }, name = p.name, types = p.types;
  while (e) {
    const pick = e.branch ? e.branch[Math.floor(Math.random() * e.branch.length)] : e;
    stats = evolvedStats(stats, e, pick);
    name = pick.name; types = pick.types;
    e = pick.evolvesTo || null;
  }
  return { ...p, name, types: [...types], stats, evolvesTo: null, evolvedFrom: p.name };
}

// The League (Elite Four, Gary, Professor Oak) is the endgame, so its pool is dealt fully evolved,
// minus any species already on that opponent's own team (Gary's Arcanine, Oak's Charizard...).
// Team Rocket's pool leaves out any line that holds one of their own Pokémon (no second Meowth).
function lineNames(p) {
  const names = [p.name];
  const walk = e => { if (!e) return; for (const f of (e.branch || [e])) { names.push(f.name); walk(f.evolvesTo); } };
  walk(p.evolvesTo);
  return names;
}
function getGymPool(leader, count = 15) {
  const theirs = new Set([...gymSignatures(leader.id), GYM_ACES[leader.id]].map(p => p.name));
  const kind = opponentKind(leader);
  const source = kind === 'gym' ? POKEMON_DB
    : kind === 'rocket' ? POKEMON_DB.filter(p => !lineNames(p).some(n => theirs.has(n)))
    : POKEMON_DB.map(fullyEvolved).filter(p => !theirs.has(p.name));
  const shuffled = shuffle(source);
  // Gyms deal four of the leader's type (so they still have a choice if the challenger takes one
  // first); the League deals three.
  const onType = shuffled.filter(p => p.types.includes(leader.type)).slice(0, kind === 'gym' ? 4 : 3);
  const rest = shuffled.filter(p => !onType.includes(p)).slice(0, count - onType.length);
  return shuffle([...onType, ...rest]);
}

// Snake draft between the challenger (side 0, always first) and the leader (side 1): 0,1 then 1,0
// then 0,1..., and once one side is done the other finishes. The challenger drafts 6 minus however
// many earned aces they bring (1, or up to 3 against Professor Oak); the leader drafts 2.
// So: [0,1,1,0,0,0,0,0], or [0,1,1,0,0,0,0] with one ace. (A boolean works too: true = one ace.)
function getGymPickOrder(acesBrought, leaderPicks = GYM_LEADER_DRAFT_PICKS) {
  const left = [GYM_CHALLENGER_TEAM_SIZE - Number(acesBrought || 0), leaderPicks];
  const order = [];
  for (let round = 0; left[0] + left[1] > 0; round++) {
    for (const side of (round % 2 === 0 ? [0, 1] : [1, 0])) {
      if (left[side] > 0) { order.push(side); left[side] -= 1; }
    }
  }
  return order;
}

// The version of an ace a challenger earns, where it differs from the one they fought: Rayquaza
// fights the Sky Pillar with 580 HP, but the partner that flies with a challenger afterwards is in
// line with Ho-Oh and Mew.
const EARNED_ACES = {
  rayquaza: gymAce('rayquaza', mon('Rayquaza', ['Dragon','Flying'], 120,140,105,110, ['Dragon Pulse','Air Slash'],['Extreme Speed','Crunch'],['Dragon Claw','Fly'], ['Dragon Ascent','Outrage'], null)),
};
function earnedAce(id) { return EARNED_ACES[id] || GYM_ACES[id]; }

// Both teams before the draft: the challenger starts with their brought-along aces (an id, a list
// of ids, or none); the opponent starts with their signature Pokémon and their ace.
function buildGymStartRosters(leaderId, aceIds) {
  const ids = Array.isArray(aceIds) ? aceIds : (aceIds ? [aceIds] : []);
  return [
    ids.map(id => ({ ...earnedAce(id), earnedAce: true })),
    [...gymSignatures(leaderId), GYM_ACES[leaderId]],
  ];
}

// How hard a Pokémon hits another with its base kit -- used only for draft-time judgement.
function kitBestDamage(attacker, defender) {
  const moves = [...attacker.moves.attack, ...attacker.moves.counter].filter(m => MOVES[m] && MOVES[m].power > 0);
  if (moves.length === 0) return 0;
  return Math.max(...moves.map(m => MOVES[m].power * attacker.stats.atk / defender.stats.def / 3 * getEffectiveness(MOVES[m].type, defender.types)));
}

// A draft-time strength estimate. In this engine one side out-lasts the other when its
// HP x Attack x Defense is bigger, so the core is the cube root of that product (one number on
// the same scale as a stat). Speed adds dodge odds; an evolution line adds a little for the
// healed, boosted form it may become mid-fight (averaged over a branch's forms). The weights were
// fitted to thousands of simulated 1v1 battles across the whole roster (rank correlation ~0.98
// with actual win rates).
const coreOf = s => Math.cbrt(s.hp * s.atk * s.def);
function draftValue(p) {
  const core = coreOf(p.stats);
  let evo = p.evolvesTo, stats = p.stats;
  let evoBonus = 0, weight = 0.1;
  while (evo) {
    const forms = (evo.branch || [evo]).map(pick => evolvedStats(stats, evo, pick));
    evoBonus += weight * forms.reduce((sum, f) => sum + coreOf(f), 0) / forms.length;
    weight *= 0.25;
    if (evo.branch) break;
    stats = forms[0]; evo = evo.evolvesTo;
  }
  return (core + evoBonus) * (0.9 + 0.2 * p.stats.spd / (p.stats.spd + 40));
}

// Positive when p beats q in a straight exchange: the share of q's HP that p takes per hit,
// minus the reverse.
function matchupEdge(p, q) {
  return kitBestDamage(p, q) / q.stats.hp - kitBestDamage(q, p) / p.stats.hp;
}

// The leader's draft pick. Low skill: loyal to their own type, noisy. High skill: takes the
// strongest Pokémon left and counter-picks what the challenger has drafted.
// Gym Leaders draft their own type first: while any Pokémon of their type is left in the pool they
// choose only among those (the best of them by the usual judgement), and only fall back to the
// whole pool once their type runs out. Everyone else weighs type as one factor among several.
function cpuDraftPick(pool, ownRoster, oppRoster, leader) {
  const skill = leader.skill;
  const ownType = opponentKind(leader) === 'gym' && leader.type ? pool.filter(p => p.types.includes(leader.type)) : [];
  const candidates = ownType.length > 0 ? ownType : pool;
  let best = null, bestScore = -Infinity;
  for (const p of candidates) {
    const value = draftValue(p) / 25;
    const loyal = p.types.includes(leader.type) ? leader.loyalty : 0;
    const matchup = oppRoster.length > 0 ? oppRoster.reduce((s, o) => s + matchupEdge(p, o), 0) / oppRoster.length : 0;
    const noise = (Math.random() - 0.5) * 2.4 * (1 - skill);
    const score = value * (0.4 + 0.6 * skill) + loyal + matchup * 2.5 * skill + noise;
    if (score > bestScore) { bestScore = score; best = p; }
  }
  return best;
}

// Same judgement, used by the balance simulations to stand in for a human player.
function standInDraftPick(pool, ownRoster, oppRoster, skill) {
  return cpuDraftPick(pool, ownRoster, oppRoster, { skill, loyalty: 0, type: null });
}

// Trained Pokémon: an opponent's drafted picks and signature Pokémon get a flat stat boost, shown
// openly on the team screen. A Gym Leader's own ace is trained too (their teams are all one type,
// so training is what keeps them a challenge); the ace a challenger earns is always the untrained one.
// League aces are never trained.
function applyGymTraining(p, pct, tag = 'GYM-TRAINED') {
  if (!pct) return p;
  const m = 1 + pct / 100;
  const s = p.stats;
  return { ...p, gymTrained: pct, trainedTag: tag, stats: { hp: Math.round(s.hp * m), atk: Math.round(s.atk * m), def: Math.round(s.def * m), spd: Math.round(s.spd * m) } };
}

// Once the gym draft is done: the challenger's brought-along ace moves to the back of their team
// (with the Team Rocket bonus on everyone, once it's earned in that region), the opponent's team gets
// its training (a Gym Leader's ace included), and the opponent settles their batting order.
function trainingTag(leader) {
  if (leader.team) return `${leader.team.toUpperCase()}-TRAINED`;
  return { gym: 'GYM-TRAINED', rocket: 'ROCKET-TRAINED' }[opponentKind(leader)] || 'LEAGUE-TRAINED';
}
function finalizeGymRosters(rosters, leader, bonusPct = 0) {
  const human = [...rosters[0].filter(p => !p.aceOf), ...rosters[0].filter(p => p.aceOf)].map(p => applyGymTraining(p, bonusPct, 'ROCKET BONUS'));
  const tag = trainingTag(leader);
  const isGymLeader = opponentKind(leader) === 'gym';
  const cpu = cpuOrderRoster(rosters[1].map(p => (p.aceOf && !isGymLeader ? p : applyGymTraining(p, leader.trainedPct, tag))), human[0], leader);
  return [human, cpu];
}

// Final batting order for the leader: the ace is saved for last, and a sharp leader leads with
// whichever drafted pick fares best into the challenger's lead.
function cpuOrderRoster(roster, humanLead, leader) {
  const ace = roster.filter(p => p.aceOf);
  const others = roster.filter(p => !p.aceOf);
  if (others.length > 1 && humanLead && Math.random() < leader.skill) {
    others.sort((a, b) => matchupEdge(b, humanLead) - matchupEdge(a, humanLead));
  }
  return [...others, ...ace];
}

// ===================== BATTLE ENGINE =====================
function makeBattler(p) {
  return {
    name: p.name, types: [...p.types], stats: { ...p.stats },
    movesByRole: { attack: [...p.moves.attack], counter: [...p.moves.counter], dodge: [...p.moves.dodge] },
    finishingPool: [...p.finishing], learnedFinishing: [],
    evolvesTo: p.evolvesTo,
    maxHp: p.stats.hp, currentHp: p.stats.hp,
    fainted: false, hasEvolved: false, everActive: false,
    battleRecord: { damageDealt: 0, damageTaken: 0, hitsLanded: 0, critsLanded: 0, dodgesSucceeded: 0, koScored: 0, finishingMovesUsed: 0 },
    // Story mode only: the build's perks, its per-battle state, level scaling and identity.
    ...(p.perks ? { perks: p.perks, perkState: freshPerkState() } : {}),
    ...(p.dmgScale ? { dmgScale: p.dmgScale } : {}),
    ...(p.storyUid ? { storyUid: p.storyUid } : {}),
    ...(p.level ? { level: p.level } : {}),
    ...(typeof p.startHp === 'number' ? { currentHp: Math.max(0, Math.min(p.stats.hp, p.startHp)), fainted: p.startHp <= 0 } : {}),
  };
}

// kind is 'attack', 'counter' or 'punish' (a dodge's strike back), for perks that care.
function rollMove(attacker, defender, moveName, powerMult = 1, kind = 'attack') {
  const move = MOVES[moveName];
  if (Math.random() < 0.05) return { move: moveName, missed: true, damage: 0, effectiveness: 1, crit: false };
  const eff = getEffectiveness(move.type, defender.types);
  const crit = Math.random() < 1 / 16 + perkOf(attacker, 'critChance') / 100;
  const variance = 0.85 + Math.random() * 0.15;
  const perkMult = (attacker.perks || defender.perks) ? perkDamageMult(attacker, defender, move, kind, eff) : 1;
  const critMult = crit ? 1.5 + perkOf(attacker, 'critDmg') / 100 : 1;
  let dmg = Math.round((move.power * powerMult * effStat(attacker, 'atk') / effStat(defender, 'def') / 3) * eff * variance * critMult * perkMult * (attacker.dmgScale || 1));
  dmg = eff === 0 ? 0 : Math.max(dmg, 1);
  return { move: moveName, missed: false, damage: dmg, effectiveness: eff, crit };
}

// ===================== PERKS (story mode builds) =====================
// A story Pokémon carries `perks`, the sum of the skill-tree nodes it has learned (aggregatePerks),
// a per-battle `perkState`, and `dmgScale` for its level. Draft, gym and League Pokémon carry none
// of these, so every hook below leaves them exactly as before and the tuned modes are untouched.
function perkOf(b, key, dflt = 0) { return (b && b.perks && b.perks[key]) || dflt; }
function freshPerkState() { return { hits: 0, exch: 0, endureUsed: false, windUsed: false, ramp: 0, vengeance: 0, lastStand: false }; }
// A stat as it stands this moment: permanent boosts, an opening burst for the first exchanges, and
// the last-one-standing surge.
function effStat(b, k) {
  const base = b.stats[k];
  const p = b.perks;
  if (!p) return base;
  const ps = b.perkState || {};
  let pct = 0;   // permanent % boosts (perks.stat) are already baked into a story battler's stats
  if (p.opener && ps.exch < p.opener.n) pct += p.opener[k] || 0;
  if (ps.lastStand && p.lastStand) pct += p.lastStand;
  return base * (1 + pct / 100);
}
// How much a hit is boosted by the attacker's perks (up) and softened by the defender's (down), in %.
function perkDamageMult(attacker, defender, move, kind, eff) {
  let up = 0, down = 0;
  const p = attacker.perks, ps = attacker.perkState || {};
  if (p) {
    up += p.allDmg || 0;
    if (p.typeDmg) up += p.typeDmg[move.type] || 0;
    if (eff > 1) up += p.seDmg || 0;
    for (const g of p.lowHp || []) if (attacker.currentHp / attacker.maxHp < g.below / 100 && (!g.type || g.type === move.type)) up += g.pct;
    if (p.firstHit && !ps.hits) up += p.firstHit;
    if (kind === 'counter') up += p.counterDmg || 0;
    if (kind === 'punish') up += p.punishDmg || 0;
    if (p.ramp) up += Math.min(ps.ramp || 0, p.ramp.max);
    up += ps.vengeance || 0;
    if (ps.lastStand) up += p.lastStandDmg || 0;
  }
  const q = defender.perks;
  if (q) {
    down += q.dmgTaken || 0;
    if (q.typeResist) down += q.typeResist[move.type] || 0;
    if (eff > 1) down += q.seResist || 0;
  }
  return Math.max(0.3, (1 + up / 100) * (1 - Math.min(60, down) / 100));
}
// Before a landed hit takes HP: Endure leaves the target at 1 HP once per battle.
function perkBeforeHit(source, target, roll, queue) {
  if (roll.missed || !target.perks || !target.perks.endure) return;
  const ps = target.perkState;
  if (!ps.endureUsed && roll.damage >= target.currentHp && target.currentHp > 1) {
    ps.endureUsed = true;
    roll.damage = target.currentHp - 1;
    queue.push({ type: 'perk', perk: 'endure', side: target.side, name: target.name });
  }
}
// After a landed hit: drain heals the attacker, thorns hurt it, momentum builds, first hit is spent.
function perkAfterHit(source, target, roll) {
  if (roll.missed) return;
  const p = source.perks;
  if (p) {
    const ps = source.perkState;
    ps.hits += 1;
    if (p.ramp) ps.ramp = Math.min(p.ramp.max, ps.ramp + p.ramp.pct);
    if (p.drain && roll.damage > 0 && source.currentHp > 0) source.currentHp = Math.min(source.maxHp, source.currentHp + Math.max(1, Math.round(roll.damage * p.drain / 100)));
  }
  const q = target.perks;
  if (q && q.thorns && roll.damage > 0 && source.currentHp > 0) source.currentHp = Math.max(0, source.currentHp - Math.max(1, Math.round(roll.damage * q.thorns / 100)));
}
// When a Pokémon faints, its teammates with Vengeance get fired up (up to three times).
function perkOnFaint(team, fallen, queue) {
  for (const m of team) {
    if (m === fallen || m.fainted || !m.perks || !m.perks.vengeance) continue;
    const before = m.perkState.vengeance;
    m.perkState.vengeance = Math.min(m.perks.vengeance * 3, before + m.perks.vengeance);
    if (m.perkState.vengeance > before) queue.push({ type: 'perk', perk: 'vengeance', side: m.side, name: m.name, fallen: fallen.name });
  }
}
// Start of an exchange: who is the last one standing on each side.
function perkStartExchange(teams) {
  for (const team of teams) {
    const alive = team.filter(m => !m.fainted).length;
    for (const m of team) if (m.perkState) m.perkState.lastStand = alive === 1 && team.length > 1;
  }
}
// End of an exchange, for the Pokémon that were in it: Second Wind, and the exchange count that
// opening bursts run on.
function perkEndExchange(battlers, queue) {
  for (const b of battlers) {
    if (!b || !b.perks) continue;
    b.perkState.exch += 1;
    const w = b.perks.secondWind;
    if (w && !b.perkState.windUsed && b.currentHp > 0 && b.currentHp / b.maxHp < w.below / 100) {
      b.perkState.windUsed = true;
      const heal = Math.max(1, Math.round(b.maxHp * w.heal / 100));
      b.currentHp = Math.min(b.maxHp, b.currentHp + heal);
      queue.push({ type: 'perk', perk: 'secondWind', side: b.side, name: b.name, amount: heal });
    }
  }
}
const PERK_TEMPLATES = {
  endure: ['{name} digs in and refuses to fall, hanging on with 1 HP!', '{name} should be down, but it stays on its feet by sheer will!'],
  secondWind: ['{name} catches a second wind and recovers {amount} HP!', 'Something sparks in {name}: a second wind restores {amount} HP!'],
  vengeance: ['Seeing {fallen} fall lights a fire in {name}!', '{name} grits its teeth for {fallen}. Its attacks hit harder now!'],
};

const DODGE_DAMPENING = 0.6;
function getDodgeChance(attacker, defender) {
  const base = DODGE_DAMPENING * (effStat(defender, 'spd') / (effStat(attacker, 'spd') + effStat(defender, 'spd')));
  return defender.perks ? Math.min(0.85, base * (1 + perkOf(defender, 'dodge') / 100)) : base;
}

function dodgeChanceColor(pct) {
  const clamped = Math.max(0, Math.min(1, pct));
  const hue = Math.round(clamped * 120);
  return `hsl(${hue}, 55%, 48%)`;
}

function maybeEvolve(target) {
  // Gate on whether the CURRENT form has a next stage, not on "has it ever evolved" -- that's what
  // makes a second evolution reachable (Larvitar -> Pupitar -> Tyranitar), since after the first
  // evolution this carries the next stage's evolvesTo forward. A 1-evolution Pokemon's evolved form
  // has no evolvesTo of its own, so it still correctly caps at a single evolution.
  if (!target.evolvesTo || target.currentHp <= 0 || perkOf(target, 'noEvolve')) return null;
  const hpPct = target.currentHp / target.maxHp;
  if (hpPct > 0.3 || Math.random() >= 0.5) return null;
  const evo = target.evolvesTo;
  const picked = evo.branch ? evo.branch[Math.floor(Math.random() * evo.branch.length)] : evo;
  const oldName = target.name;
  const oldTypes = [...target.types];
  const oldAtk = target.stats.atk;
  target.name = picked.name;
  target.types = picked.types;
  target.stats = evolvedStats(target.stats, evo, picked);
  target.maxHp = target.stats.hp;
  target.currentHp = target.maxHp;
  target.hasEvolved = true;
  target.evolvesTo = picked.evolvesTo || null;
  // A late bloomer reports its Attack jump (15 -> 150) instead of one flat multiplier.
  const bloom = picked.lateBloomer ? { atkFrom: oldAtk, atkTo: target.stats.atk } : null;
  return { from: oldName, to: picked.name, note: picked.note || null, fromTypes: oldTypes, toTypes: [...picked.types], mult: bloom ? null : (picked.mults ? picked.displayMult : evo.mult), bloom };
}

// Checks whether this actor discovers a New Move RIGHT NOW, before their move resolves.
// If so, the finishing move REPLACES whatever the trainer chose for this action -- a big, instant
// bonus, not a quiet unlock for later. Returns which move actually gets used this turn.
function resolveActingMove(actor, chosenMove) {
  const available = actor.finishingPool.filter(m => !actor.learnedFinishing.includes(m));
  if (available.length > 0 && Math.random() < 0.30 + perkOf(actor, 'newMove') / 100) {
    const newMove = available[Math.floor(Math.random() * available.length)];
    actor.learnedFinishing = [...actor.learnedFinishing, newMove];
    return { move: newMove, learnedFinishing: newMove };
  }
  return { move: chosenMove, learnedFinishing: null };
}

function applyTransform(attacker, target) {
  const oldName = attacker.name;
  attacker.name = target.name;
  attacker.types = [...target.types];
  attacker.stats = { ...attacker.stats, atk: target.stats.atk, def: target.stats.def, spd: target.stats.spd };
  attacker.movesByRole = {
    attack: [...target.movesByRole.attack], counter: [...target.movesByRole.counter], dodge: [...target.movesByRole.dodge],
  };
  attacker.finishingPool = [...target.finishingPool];
  attacker.learnedFinishing = [];
  return { from: oldName, into: target.name };
}

// ===================== LOCAL FLAVOR-TEXT POOLS =====================
// Every mechanical beat gets its story text from these pools, generated locally and instantly --
// no network call, so nothing here can time out or fail. Variety comes from combining a random
// sentence template with a random type-flavored phrase and the specific move name involved, so the
// same move reads differently exchange to exchange without needing a hand-written pool per move.
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

// Tracks recently-used entries per named pool so the SAME line/phrase doesn't repeat within a few
// beats of itself (the raw pool size alone wasn't enough -- a 16-entry pool can still land on the
// same pick twice within a handful of draws by pure chance). Reset once per battle in initBattle().
let recentPicks = {};
function resetVarietyTracking() { recentPicks = {}; }
function pickVaried(poolKey, arr, avoidCount = 3) {
  if (arr.length <= 1) return arr[0];
  const recent = recentPicks[poolKey] || [];
  const cap = Math.min(avoidCount, arr.length - 1);
  const avoidSet = new Set(recent.slice(-cap));
  const candidateIndices = arr.map((_, i) => i).filter(i => !avoidSet.has(i));
  const chosenIndex = candidateIndices.length > 0
    ? candidateIndices[Math.floor(Math.random() * candidateIndices.length)]
    : Math.floor(Math.random() * arr.length);
  recentPicks[poolKey] = [...recent, chosenIndex].slice(-(cap + 2));
  return arr[chosenIndex];
}
function fillTemplate(tpl, vars) {
  return tpl.replace(/\{(\w+)\}/g, (_, key) => (vars[key] !== undefined ? vars[key] : `{${key}}`));
}

const TYPE_FLAVOR = {
  Normal: ['a clean, no-nonsense blow', 'raw, straightforward force', 'a solid, textbook strike', 'plain, honest power', `a full-force, unadorned hit`, `sheer momentum, nothing fancy`, `an uncomplicated wall of impact`, `raw kinetic force, plain and simple`],
  Fire: ['a wash of searing heat', 'a burst of scorching flame', 'a blaze that scorches the air', 'a wave of blistering heat', `a lick of orange flame`, `heat that shimmers the air itself`, `a roaring tongue of fire`, `an ember-bright flash of warmth`],
  Water: ['a crashing wall of water', 'a surge that knocks the wind out', 'a churning rush of force', 'a torrent that sweeps in', `a soaking deluge`, `a wave that swallows everything in its path`, `a relentless flood of force`, `water that hits like a solid wall`],
  Electric: ['a crackle of raw voltage', 'a flash of biting current', 'a jolt that arcs through the air', 'a spark that snaps and hisses', `a blinding flash of static charge`, `a buzz of current that sets hair on end`, `a bolt that splits the air`, `electricity that hums with menace`],
  Grass: ['a whip-crack of green force', 'a sudden lash of vines and leaves', 'a surge from the earth itself', 'a snap like a coiled spring', `a rustle of leaves turned weapon`, `thorny growth erupting on impact`, `a green blur of motion`, `nature itself lashing out`],
  Ice: ['a bite of numbing cold', 'a crystalline burst of frost', 'a chill that stops them cold', 'a freezing wave that bites deep', `a shard of glittering frost`, `cold that steals the breath away`, `a glacial wall of chill`, `frost spreading in an instant`],
  Fighting: ['a bone-jarring strike', 'a blow with real weight behind it', 'raw physical power', 'a strike that lands with a thud', `a punishing, full-body blow`, `a strike that rattles teeth`, `brute force, plain and simple`, `a hit that echoes off the arena floor`],
  Poison: ['a sickly, creeping strike', 'a toxic burst that lingers', 'a venomous hit that stings', 'a corrosive splash that clings', `a noxious cloud that clings to the skin`, `a strike that leaves a queasy sting`, `something foul and biting`, `a toxin that spreads on contact`],
  Ground: ['a shuddering impact', 'a strike that shakes the ground', 'a heavy, grounded blow', 'a tremor that rattles bones', `a strike that kicks up a wall of dust`, `earth itself thrown into the fight`, `a jolt felt through the whole arena`, `a crushing, earthbound blow`],
  Flying: ['a swift strike from above', 'a blur of wind and motion', 'a strike that cuts through the air', 'a gust-driven blow', `a whistling strike from the wind itself`, `a sudden downdraft of force`, `motion too fast to track`, `a strike carried on a rush of air`],
  Psychic: ['a strange, unseen force', 'a ripple of bending energy', 'a strike that seems to warp the air', 'a pulse of eerie pressure', `a wave of pressure with no visible source`, `something unseen pressing in hard`, `a strike that bends the light around it`, `an unsettling ripple through the mind`],
  Bug: ['a swarming flurry', 'a sharp, skittering strike', 'a sudden, buzzing assault', 'a quick, needling hit', `a flurry of quick, precise strikes`, `a skittering blur closing the distance`, `a sharp, chitinous impact`, `something fast and relentless`],
  Rock: ['a crushing, weighty impact', 'a blow like a falling boulder', 'raw, jagged force', 'a grinding, heavy strike', `a strike with the weight of stone behind it`, `a jagged, unforgiving impact`, `force like a rockslide`, `a blow that cracks and echoes`],
  Ghost: ['an eerie, chilling strike', 'a blow that seems to pass through', 'a spectral wave of dread', 'a hit that leaves a cold shiver', `a strike from somewhere just out of sight`, `something cold and unseen making contact`, `a wave of dread that precedes the hit`, `an impact that feels wrong, somehow`],
  Dragon: ['a strike that feels ancient and immense', 'raw, primal force', 'a surge of overwhelming power', 'a blow with the weight of legend behind it', `a strike that seems to shake the very air`, `overwhelming, elemental force`, `power that feels older than the arena itself`, `a hit with real gravity behind it`],
  Dark: ['a strike from the shadows', 'a sudden, merciless blow', 'an attack with real bite to it', 'a cold, calculated hit', `a strike that gives no warning`, `something sharp and without mercy`, `a blow struck without hesitation`, `an attack that feels personal`],
  Steel: ['a clanging, metallic impact', 'a blow like struck iron', 'unyielding, armored force', 'a hit that rings like a struck bell', `a strike hard and unyielding as steel`, `an impact that rings out across the field`, `force with no give to it at all`, `a blow that could dent armor`],
  Fairy: ['a shimmering burst of light', 'a strange, glimmering force', 'an unexpectedly powerful strike', 'a soft glow that hits harder than it looks', `a burst of light that lands harder than expected`, `something delicate-looking with real bite`, `a shimmer that belies its power`, `a glowing strike that catches everyone off guard`],
};

const ROLE_VERBS = {
  attack: ['unleashes', 'lets loose with', 'fires off', 'goes on the offensive with', 'charges in with', `launches`, `opens with`, `commits to`, `throws everything into`, `brings the fight with`],
  counter: ['answers back with', 'fires right back with', 'retaliates using', 'strikes back with', 'refuses to back down, countering with', `meets the attack with`, `snaps back with`, `has an answer ready with`, `doesn't flinch, countering with`, `turns the tables with`],
  dodge_punish: ['capitalizes with', 'seizes the opening with', 'punishes the gap with', 'makes them pay with', 'answers the dodge with', `wastes no time, following up with`, `takes full advantage with`, `closes the gap with`, `makes the opening count with`, `strikes back instantly with`],
};

const HIT_TEMPLATES = {
  neutral: [
    '{attacker} {verb} {move} — {flavor} sends {defender} staggering.',
    '{move}! It connects clean — {flavor} catches {defender} off guard.',
    'With a sharp cry, {attacker} {verb} {move} — {flavor} finds its mark on {defender}.',
    '{defender} takes the hit as {attacker} {verb} {move}, {flavor} landing true.',
    '{attacker} doesn\'t hold back — {move} connects, {flavor} rocking {defender}.',
    'No hesitation from {attacker}: {move} lands, {flavor} striking {defender} hard.',
    '{attacker} {verb} {move}, and {flavor} hits home against {defender}.',
    'A shout rings out as {attacker}\'s {move} connects — {flavor}, right on target.',
    `{move} lands clean — {flavor} catches {defender} off guard.`,
    `No wasted motion: {attacker} {verb} {move}, and {flavor} gets the job done.`,
    `{attacker} times it perfectly — {move} connects with {flavor}, right on {defender}.`,
    `{defender} braces, but {attacker}'s {move} still gets through — {flavor}, plain and simple.`,
    `{move} finds its target — {flavor} leaves {defender} reeling from {attacker}'s assault.`,
    `Direct hit — {attacker}'s {move} lands with {flavor}, right where it counts.`,
    `{attacker} commits fully, and {move} connects — {flavor} against {defender}.`,
    `The gap closes fast: {attacker} {verb} {move}, {flavor} landing square on {defender}.`,
  ],
  superEffective: [
    '{attacker} {verb} {move} — {flavor}, and it\'s devastating! {defender} reels from the blow.',
    'A perfect read! {attacker}\'s {move} connects with {flavor}, and {defender} can\'t shake it off.',
    '{move} tears through {defender}\'s defenses — {flavor}, and it shows immediately.',
    '{attacker} {verb} {move} right where it hurts — {flavor} drops {defender} to one knee.',
    'The crowd gasps as {attacker}\'s {move} lands with {flavor} — {defender} is in real trouble now.',
    'That\'s exactly the matchup {attacker} wanted — {move} connects with {flavor}, and {defender} staggers hard.',
    `{attacker} found the exact right angle — {move} lands with {flavor}, and {defender} feels it in full.`,
    `This is the matchup nightmares are made of for {defender}: {move} connects with {flavor}, devastating.`,
    `{move} couldn't have landed better — {flavor} tears through {defender}'s guard completely.`,
    `{defender} has no answer for this — {attacker}'s {move} connects with {flavor}, and it shows.`,
    `Everyone in the arena feels that one: {move} lands with {flavor}, staggering {defender} badly.`,
    `{attacker} exploits the opening perfectly — {move} hits with {flavor}, overwhelming {defender}.`,
  ],
  notVeryEffective: [
    '{attacker} {verb} {move} — {flavor}, but {defender} shrugs most of it off.',
    '{move} connects, {flavor}, though {defender} barely seems to notice.',
    '{attacker} lands the hit, {flavor}, but it\'s not enough to really trouble {defender}.',
    '{defender} takes {move} in stride — {flavor}, but the damage is minor.',
    'Not the ideal matchup — {attacker}\'s {move} lands with {flavor}, but {defender} takes it well.',
    `{attacker} lands {move} — {flavor}, though {defender} was built to take exactly this kind of hit.`,
    `It connects, {flavor}, but {defender}'s defenses are made for this matchup.`,
    `{move} finds its mark, {flavor}, though the damage is disappointingly small.`,
    `{attacker} gives it everything, but {move} only manages {flavor} against {defender}'s resilience.`,
    `Not the tool for this job — {attacker}'s {move} lands with {flavor}, but barely dents {defender}.`,
  ],
  noEffect: [
    '{attacker} {verb} {move} — {flavor}, but it passes right through {defender}. No effect at all.',
    '{move} connects, but {defender} simply isn\'t affected — {flavor}, wasted entirely.',
    '{attacker}\'s {move} does nothing against {defender} this time — {flavor}, for nothing.',
    'Wrong tool for the job — {defender} shakes off {attacker}\'s {move} completely.',
    `{attacker}'s {move} connects, {flavor} — but {defender} simply shrugs it off entirely, unaffected.`,
    `Wasted effort — {move} lands with {flavor}, yet {defender} isn't affected in the slightest.`,
    `{defender} stands completely unbothered as {attacker}'s {move} does nothing at all, {flavor} or not.`,
    `A total mismatch: {attacker}'s {move} has zero effect on {defender}, despite {flavor}.`,
  ],
  miss: [
    '{attacker} {verb} {move} — but it doesn\'t connect.',
    '{move} goes wide — {attacker} overcommitted, missing {defender} entirely.',
    'Not this time — {attacker}\'s {move} fails to land.',
    '{attacker} {verb} {move}, but the attack comes up short.',
    'Close, but no — {defender} is left untouched as {move} misses.',
    `{attacker} commits to {move} — and whiffs completely.`,
    `{defender} isn't even where {attacker} expected — {move} misses by a mile.`,
    `{move} sails past harmlessly; {attacker} overcommitted.`,
    `A step too slow — {attacker}'s {move} never finds {defender}.`,
    `{attacker} {verb} {move}, but the timing is off, and it misses entirely.`,
  ],
  dodged: [
    '{attacker} {verb} {move} — but {defender} reads it perfectly and slips away untouched!',
    '{move} never stands a chance — {defender} is already gone before it lands.',
    'A flash of movement, and {defender} simply isn\'t there anymore — {attacker}\'s {move} hits nothing but air.',
    '{defender} sees it coming and dodges clean out of the way of {attacker}\'s {move}.',
    'Incredible reflexes — {defender} evades {attacker}\'s {move} with room to spare.',
    `{defender} isn't sticking around for this one — {attacker}'s {move} meets empty air.`,
    `Gone before it lands — {defender} slips {attacker}'s {move} with room to spare.`,
    `{attacker} {verb} {move}, but {defender} was already three steps ahead.`,
    `A blur of motion, and {defender} is simply elsewhere — {move} finds nothing.`,
    `{defender} reads the whole thing coming and steps clean out of {attacker}'s {move}.`,
  ],
};

const CRIT_SUFFIXES = [
  'A critical hit!',
  'Right in the sweet spot — critical hit!',
  'That one lands perfectly — critical hit!',
  'A devastating critical strike!',
  'Textbook form — critical hit!',
  `A flawless critical hit!`,
  `Maximum impact — critical hit!`,
  `That's going to leave a mark — critical hit!`,
  `Picture-perfect critical hit!`,
  `Right on the button — critical hit!`,
];

const NEW_MOVE_TEMPLATES = [
  '{attacker} suddenly glows with newfound power — a New Move! {move} bursts out, catching everyone off guard.',
  'Something shifts in {attacker} — raw instinct takes over, and {move} erupts as a New Move nobody saw coming.',
  '"What was THAT?!" {attacker} has just unleashed {move} — a New Move, discovered in the heat of battle.',
  '{attacker} feels it before anyone else does — a surge of power, and {move} tears out as a brand New Move.',
  'This wasn\'t the plan — but {attacker} discovers {move} mid-battle, unleashing it instantly as a New Move.',
  'A flash of instinct, and {attacker} discovers {move}! The New Move erupts, overriding everything.',
  `Out of nowhere, {attacker} finds {move} — a New Move even its own trainer didn't see coming!`,
  `The air itself seems to shift as {attacker} taps into something new: {move}, unleashed as a New Move!`,
  `{attacker} has been holding this back without even knowing it — {move} bursts free as a New Move!`,
  `A roar from the crowd as {attacker} unveils {move} — a New Move discovered in the heat of the moment!`,
  `Nobody called this: {attacker} suddenly has {move} in its arsenal, a New Move born from pure instinct!`,
  `{attacker}'s eyes flash with new resolve — {move} erupts as a New Move, changing everything!`,
];

const EVOLVE_TEMPLATES = [
  '{from} is suddenly wreathed in blinding light — it\'s evolving! {to} emerges, fully healed and ready.',
  'Something changes deep within {from} — light erupts, and moments later, {to} stands in its place, restored.',
  'The battle itself seems to pause as {from} evolves before everyone\'s eyes, emerging as {to}, fully healed!',
  '{from} can feel it building — and then it happens: evolution! {to} rises, healed and stronger than ever.',
  'A blinding flash, and {from} is gone — in its place stands {to}, fully restored and ready to keep fighting.',
  `{from} glows brighter and brighter — there's no stopping it now. {to} emerges, fully healed.`,
  `The transformation is instant and total: {from} becomes {to}, restored and ready for more.`,
  `A surge of energy, a blinding light, and {from} is gone — {to} stands there instead, fully healed.`,
  `{from} has pushed past its limit and into something new: {to}, fully restored.`,
  `In one dazzling instant, {from} evolves into {to}, healed completely and ready to keep fighting.`,
];
// For late bloomers, whose evolution turns a liability into a powerhouse.
const BLOOM_TEMPLATES = [
  `Everyone wrote {from} off. Then the light hits, and {to} rises in its place, fully healed and nothing like before.`,
  `{from} was never weak. It was waiting. {to} tears out of the light, fully restored, and the whole arena goes quiet.`,
  `The joke is over. {from} evolves, and {to} towers over the field, healed and furious.`,
  `Nobody saw this coming: {from} bursts into {to}, fully healed, its power beyond recognition.`,
  `{from} has been biding its time all along. Now {to} stands there instead, restored, and the odds have flipped.`,
  `A trembling {from} is swallowed by light. What steps out is {to}, fully healed and terrifying.`,
];

// Doubles: two Pokémon on one side using the same move type at once.
const SYNERGY_TEMPLATES = [
  `SYNERGY! {a} and {b} move as one, and their {type} attacks crash down together!`,
  `{a} and {b} lock eyes. Twin {type} attacks, perfectly in sync!`,
  `Perfect timing! {a} and {b} pour their {type} power into one strike!`,
  `The air hums as {a} and {b} unleash matching {type} moves. SYNERGY!`,
  `Two {type} strikes, one rhythm. {a} and {b} hit with SYNERGY!`,
];
const SYNERGY_DEFENSE_TEMPLATES = [
  `SYNERGY! {a} and {b} answer together, and their {type} moves strike back as one!`,
  `{a} and {b} brace side by side. Their {type} response lands in perfect sync!`,
  `No hesitation: {a} and {b} return fire with twin {type} moves. SYNERGY!`,
];
const TANDEM_VERBS = ['slams into', 'tears into', 'crashes into', 'rips into', 'drives into'];

// One hit inside a tandem Synergy strike. `i` is its place in the strike (both land together).
const SPREAD_VERBS = ['is caught in it', 'takes it head-on', 'gets swept up in it', "can't get out of the way", 'is hammered by it'];
function spreadHitText(h) {
  if (h.dodged) return `${h.defender} leaps clear!`;
  if (h.missed) return `It misses ${h.defender}.`;
  const eff = h.effectiveness === 0 ? ' No effect!' : h.effectiveness > 1 ? ' Super effective!' : h.effectiveness < 1 ? ' Not very effective.' : '';
  return `${h.defender} ${pickVaried('spread_verb', SPREAD_VERBS)}!${eff}${h.crit ? ' Critical hit!' : ''}`;
}
function tandemHitText(h, i, hits) {
  const sameTarget = i === 1 && hits[0].defender === h.defender;
  const who = `${h.attacker}'s ${h.move}`;
  const lead = i === 0 ? '' : sameTarget ? 'In the same instant, ' : 'At the same moment, ';
  const target = sameTarget ? 'it too' : h.defender;
  const learned = h.learnedFinishing ? `${h.attacker} finds a New Move, ${h.learnedFinishing}! ` : '';
  if (h.dodged) return `${learned}${sameTarget ? `${h.defender} slips past ${who} as well!` : `${h.defender} slips clear of ${who}!`}`;
  if (h.missed) return `${learned}${lead}${who} goes wide.`;
  const eff = h.effectiveness === 0 ? ' No effect!' : h.effectiveness > 1 ? ' Super effective!' : h.effectiveness < 1 ? ' Not very effective.' : '';
  const body = `${lead}${who} ${pickVaried('tandem_verb', TANDEM_VERBS)} ${target}.`;
  return `${learned}${body.charAt(0).toUpperCase()}${body.slice(1)}${eff}${h.crit ? ' Critical hit!' : ''}`;
}

const FAINT_TEMPLATES = [
  '{name} can\'t continue — it\'s down.',
  '{name} collapses, unable to battle on.',
  'That\'s it for {name} — down and out.',
  '{name} hits the ground, finished for this battle.',
  '{name} has given everything it\'s got, and it\'s not enough. Down it goes.',
  `{name} goes still — it's over for now.`,
  `{name} can't answer the bell. Down for the count.`,
  `{name} slumps, completely spent.`,
  `That's all {name} has got. Down it goes.`,
  `{name} fights to the very end, but it's not enough this time.`,
];

const SWITCH_TEMPLATES = [
  '{name} steps up, ready to fight.',
  '{name} takes the field, eyes sharp.',
  'In comes {name}, ready for battle.',
  '{name} enters the fray with confidence.',
  '{name} strides out, ready to turn things around.',
  `{name} takes its place, ready for whatever comes next.`,
  `Out comes {name}, focused and ready.`,
  `{name} strides forward, ready to make an impact.`,
  `A fresh face enters: {name}, ready to fight.`,
  `{name} steps into the fray, determined.`,
];

const TRANSFORM_TEMPLATES = [
  '{from} ripples and shifts — in an instant, it\'s a perfect copy of {into}!',
  'A strange shimmer, and {from} reshapes itself entirely into {into}!',
  '{from} melts and reforms before anyone can blink — now it\'s {into}!',
  'In the blink of an eye, {from} becomes an exact copy of {into}!',
  `A pulse of light, and {from} is instantly, perfectly {into}!`,
  `{from} doesn't hesitate — in a flash, it's become {into} completely!`,
  `One moment it's {from}; the next, {into} stands in its place!`,
  `{from} shifts shape entirely, emerging as a flawless {into}!`,
];

// narrate() is the single entry point that turns a mechanical event into display text. For every
// event type except the battle-opening 'start', this resolves synchronously and instantly -- no
// loading state needed. 'start' still gets a plain fallback here; its richer AI intro is fetched
// once, separately, by the battle screen.
function narrate(event) {
  switch (event.type) {
    case 'start':
      if (event.gym) return event.gym.line;
      return `${event.t0} and ${event.t1} begin their battle!`;
    case 'transform':
      return fillTemplate(pickVaried('transform', TRANSFORM_TEMPLATES), { from: event.from, into: event.into });
    case 'attack':
    case 'counter':
    case 'dodge_punish': {
      const role = event.type;
      const verb = pickVaried(`verb_${role}`, ROLE_VERBS[role]);
      const vars = { attacker: event.attacker, move: event.move, defender: event.defender, verb };
      let base;
      if (role === 'attack' && event.dodged) {
        base = fillTemplate(pickVaried('hit_dodged', HIT_TEMPLATES.dodged), vars);
      } else if (event.missed) {
        base = fillTemplate(pickVaried('hit_miss', HIT_TEMPLATES.miss), vars);
      } else {
        const moveType = (MOVES[event.move] && MOVES[event.move].type) || 'Normal';
        const flavor = pickVaried(`flavor_${moveType}`, TYPE_FLAVOR[moveType] || TYPE_FLAVOR.Normal);
        const tier = event.effectiveness === 0 ? 'noEffect' : event.effectiveness > 1 ? 'superEffective' : event.effectiveness < 1 ? 'notVeryEffective' : 'neutral';
        base = fillTemplate(pickVaried(`hit_${tier}`, HIT_TEMPLATES[tier]), { ...vars, flavor });
        if (event.crit) base += ' ' + pickVaried('crit', CRIT_SUFFIXES);
      }
      if (event.learnedFinishing) {
        const announce = fillTemplate(pickVaried('newmove', NEW_MOVE_TEMPLATES), { attacker: event.attacker, move: event.learnedFinishing });
        return `${announce} ${base}`;
      }
      return base;
    }
    case 'faint':
      return fillTemplate(pickVaried('faint', FAINT_TEMPLATES), { name: event.name });
    case 'evolve': {
      const base = event.bloom
        ? fillTemplate(pickVaried('bloom', BLOOM_TEMPLATES), { from: event.from, to: event.to })
        : fillTemplate(pickVaried('evolve', EVOLVE_TEMPLATES), { from: event.from, to: event.to });
      return event.note ? `${event.note} ${base}` : base;
    }
    case 'switch':
      return fillTemplate(pickVaried('switch', SWITCH_TEMPLATES), { name: event.name });
    case 'catch':
      return fillTemplate(pickVaried(event.ok ? 'catch_ok' : 'catch_fail', CATCH_TEMPLATES[event.ok ? 'ok' : 'fail']), { name: event.name, shakes: event.shakes >= 2 ? 'twice' : 'once' });
    case 'perk':
      return fillTemplate(pickVaried(`perk_${event.perk}`, PERK_TEMPLATES[event.perk] || ['{name} shows its training!']), { name: event.name, amount: event.amount, fallen: event.fallen });
    case 'spread': {
      const announce = event.learnedFinishing ? `${fillTemplate(pickVaried('newmove', NEW_MOVE_TEMPLATES), { attacker: event.attacker, move: event.learnedFinishing })} ` : `${event.attacker} uses ${event.move}! `;
      return `${announce}${SPREAD_MOVES[event.move] || 'It sweeps across the whole field!'} ${event.hits.map(spreadHitText).join(' ')}`;
    }
    case 'synergy': {
      const intro = fillTemplate(event.defending ? pickVaried('synergy_def', SYNERGY_DEFENSE_TEMPLATES) : pickVaried('synergy', SYNERGY_TEMPLATES),
        { a: event.names[0], b: event.names[1], type: event.moveType });
      return event.hits ? `${intro} ${event.hits.map((h, i) => tandemHitText(h, i, event.hits)).join(' ')}` : intro;
    }
    default:
      return '';
  }
}

function makeSnapshot(teams, active) {
  return [0, 1].map(side => {
    const b = teams[side][active[side]];
    return {
      name: b.name, types: [...b.types], currentHp: b.currentHp, maxHp: b.maxHp, hasEvolved: b.hasEvolved,
      activeIndex: active[side], team: teams[side].map(m => ({ fainted: m.fainted })), ...(b.level ? { level: b.level } : {}),
    };
  });
}

function chooseAttack(state, moveName) {
  if (moveName === 'Transform') return resolveTransform(state);
  return { ...state, pendingAttackMove: moveName };
}

function resolveTransform(state) {
  const teams = state.teams.map(t => t.map(m => ({ ...m, stats: { ...m.stats }, learnedFinishing: [...m.learnedFinishing], movesByRole: { attack: [...m.movesByRole.attack], counter: [...m.movesByRole.counter], dodge: [...m.movesByRole.dodge] }, finishingPool: [...m.finishingPool], battleRecord: { ...m.battleRecord } })));
  const attackerSide = state.initiator;
  const defenderSide = attackerSide === 0 ? 1 : 0;
  const attacker = teams[attackerSide][state.active[attackerSide]];
  const target = teams[defenderSide][state.active[defenderSide]];
  const result = applyTransform(attacker, target);
  const event = { type: 'transform', side: attackerSide, ...result };
  const beat = { id: state.beatCounter, event, mechanicalText: narrate(event), aiText: null, snapshotAfter: makeSnapshot(teams, state.active) };
  const log = [...state.log, beat];
  const nextInitiator = attackerSide === 0 ? 1 : 0;
  return { teams, active: state.active, log, pendingBeats: state.pendingBeats, beatCounter: state.beatCounter + 1, initiator: nextInitiator, pendingAttackMove: null, winner: state.winner, needsSwitch: state.needsSwitch };
}

function chooseDefense(state, defenseMoveName) {
  const teams = cloneTeams(state.teams);
  const active = state.active;
  const attackerSide = state.initiator;
  const defenderSide = attackerSide === 0 ? 1 : 0;
  const attacker = teams[attackerSide][active[attackerSide]];
  const defender = teams[defenderSide][active[defenderSide]];
  const attackMoveName = state.pendingAttackMove;
  const isDodge = defender.movesByRole.dodge.includes(defenseMoveName);

  const beats = [];
  let beatId = state.beatCounter;
  // Perk moments (Endure, Second Wind...) wait in perkQ and are told right after the beat that caused them.
  const perkQ = [];
  const pushBeat = (event) => {
    beats.push({ id: beatId, event, mechanicalText: narrate(event), aiText: null, snapshotAfter: makeSnapshot(teams, active) });
    beatId += 1;
    if (event.type !== 'perk' && perkQ.length) perkQ.splice(0).forEach(pushBeat);
  };
  perkStartExchange(teams);

  // Attributes a landed hit to its source for the end-of-battle stats table: damage dealt/taken,
  // hits landed, crits, and KO credit all get recorded here in one place.
  const applyDamage = (source, target, roll) => {
    if (roll.missed) return;
    perkBeforeHit(source, target, roll, perkQ);
    target.currentHp = Math.max(0, target.currentHp - roll.damage);
    source.battleRecord.damageDealt += roll.damage;
    source.battleRecord.hitsLanded += 1;
    target.battleRecord.damageTaken += roll.damage;
    if (roll.crit) source.battleRecord.critsLanded += 1;
    if (target.currentHp <= 0) source.battleRecord.koScored += 1;
    perkAfterHit(source, target, roll);
  };

  if (isDodge) {
    const dodgeChance = getDodgeChance(attacker, defender);
    const dodgeSuccess = Math.random() < dodgeChance;
    if (dodgeSuccess) {
      defender.battleRecord.dodgesSucceeded += 1;
      pushBeat({ type: 'attack', side: attackerSide, attacker: attacker.name, defender: defender.name, move: attackMoveName, dodged: true });
      const { move: punishMove, learnedFinishing } = resolveActingMove(defender, defenseMoveName);
      const punishRoll = rollMove(defender, attacker, punishMove, 1, 'punish');
      applyDamage(defender, attacker, punishRoll);
      if (learnedFinishing) defender.battleRecord.finishingMovesUsed += 1;
      pushBeat({ type: 'dodge_punish', side: defenderSide, attacker: defender.name, defender: attacker.name, learnedFinishing, ...punishRoll });
    } else {
      const { move: actualAttackMove, learnedFinishing } = resolveActingMove(attacker, attackMoveName);
      const attackRoll = rollMove(attacker, defender, actualAttackMove);
      if (perkOf(defender, 'afterimage') && !attackRoll.missed) attackRoll.damage = Math.max(1, Math.round(attackRoll.damage * (1 - perkOf(defender, 'afterimage') / 100)));
      applyDamage(attacker, defender, attackRoll);
      if (learnedFinishing) attacker.battleRecord.finishingMovesUsed += 1;
      pushBeat({ type: 'attack', side: attackerSide, attacker: attacker.name, defender: defender.name, dodgeFailed: true, learnedFinishing, ...attackRoll });
    }
  } else {
    const { move: actualAttackMove, learnedFinishing: attackerLearned } = resolveActingMove(attacker, attackMoveName);
    const attackRoll = rollMove(attacker, defender, actualAttackMove);
    applyDamage(attacker, defender, attackRoll);
    if (attackerLearned) attacker.battleRecord.finishingMovesUsed += 1;
    pushBeat({ type: 'attack', side: attackerSide, attacker: attacker.name, defender: defender.name, learnedFinishing: attackerLearned, ...attackRoll });

    const { move: actualCounterMove, learnedFinishing: defenderLearned } = resolveActingMove(defender, defenseMoveName);
    const counterRoll = rollMove(defender, attacker, actualCounterMove, 1, 'counter');
    applyDamage(defender, attacker, counterRoll);
    if (defenderLearned) defender.battleRecord.finishingMovesUsed += 1;
    pushBeat({ type: 'counter', side: defenderSide, attacker: defender.name, defender: attacker.name, learnedFinishing: defenderLearned, ...counterRoll });
  }

  perkEndExchange([attacker, defender], perkQ);
  if (defender.currentHp <= 0) { defender.fainted = true; pushBeat({ type: 'faint', side: defenderSide, name: defender.name }); perkOnFaint(teams[defenderSide], defender, perkQ); }
  if (attacker.currentHp <= 0) { attacker.fainted = true; pushBeat({ type: 'faint', side: attackerSide, name: attacker.name }); perkOnFaint(teams[attackerSide], attacker, perkQ); }
  if (perkQ.length) perkQ.splice(0).forEach(pushBeat);

  if (defender.currentHp > 0) { const evo = maybeEvolve(defender); if (evo) pushBeat({ type: 'evolve', side: defenderSide, ...evo }); }
  if (attacker.currentHp > 0) { const evo = maybeEvolve(attacker); if (evo) pushBeat({ type: 'evolve', side: attackerSide, ...evo }); }

  const side0Remaining = teams[0].some(m => !m.fainted);
  const side1Remaining = teams[1].some(m => !m.fainted);
  let winner = null, needsSwitch = [];
  if (!side0Remaining && !side1Remaining) winner = 'draw';
  else if (!side0Remaining) winner = 1;
  else if (!side1Remaining) winner = 0;
  else {
    if (defender.fainted) needsSwitch.push(defenderSide);
    if (attacker.fainted) needsSwitch.push(attackerSide);
  }

  const nextInitiator = attackerSide === 0 ? 1 : 0;
  const [firstBeat, ...restBeats] = beats;
  const log = [...state.log, firstBeat];
  const pendingBeats = [...state.pendingBeats, ...restBeats];

  return { teams, active, log, pendingBeats, beatCounter: beatId, initiator: nextInitiator, pendingAttackMove: null, winner, needsSwitch };
}

function applySwitchIn(state, sideIdx, newIdx) {
  const teams = state.teams.map((t, tIdx) => tIdx === sideIdx ? t.map((m, i) => (i === newIdx ? { ...m, everActive: true } : m)) : t);
  const active = [...state.active];
  active[sideIdx] = newIdx;
  const needsSwitch = state.needsSwitch.filter(s => s !== sideIdx);
  const event = { type: 'switch', side: sideIdx, name: teams[sideIdx][newIdx].name };
  const beat = { id: state.beatCounter, event, mechanicalText: narrate(event), aiText: null, snapshotAfter: makeSnapshot(teams, active) };
  const log = [...state.log, beat];
  return { ...state, teams, active, needsSwitch, log, beatCounter: state.beatCounter + 1 };
}

// Adds an opponent's speech-bubble line to the story: straight into the log when nothing is waiting
// behind CONTINUE, otherwise at the end of the queue so it reads after the beats that caused it.
function appendLeaderBeat(state, speaker, moment, text) {
  const snapshotAfter = state.format === 'doubles' ? makeDoublesSnapshot(state.teams, state.active) : makeSnapshot(state.teams, state.active);
  const beat = { id: state.beatCounter, event: { type: 'leader_line', side: 1, speaker, moment }, mechanicalText: text, aiText: null, snapshotAfter };
  if (state.pendingBeats.length > 0) return { ...state, pendingBeats: [...state.pendingBeats, beat], beatCounter: state.beatCounter + 1 };
  return { ...state, log: [...state.log, beat], beatCounter: state.beatCounter + 1 };
}

function revealNextBeat(state) {
  if (state.pendingBeats.length === 0) return state;
  const [next, ...rest] = state.pendingBeats;
  return { ...state, log: [...state.log, next], pendingBeats: rest };
}

function initBattle(roster0, roster1, trainerNames, gym) {
  resetVarietyTracking();
  const teams = [roster0.map(makeBattler), roster1.map(makeBattler)];
  teams.forEach((t, side) => t.forEach(b => { b.side = side; }));
  teams[0][0].everActive = true;
  teams[1][0].everActive = true;
  const active = [0, 0];
  const initiator = teams[0][0].stats.spd >= teams[1][0].stats.spd ? 0 : 1;
  const names = trainerNames || ['Trainer 1', 'Trainer 2'];
  const startEvent = { type: 'start', t0: names[0], t1: names[1], gym: gym ? { line: opponentStartLine(gym, names[0]) } : null };
  const log = [{ id: 0, event: startEvent, mechanicalText: narrate(startEvent), aiText: null, snapshotAfter: makeSnapshot(teams, active) }];
  return { teams, active, log, pendingBeats: [], beatCounter: 1, initiator, pendingAttackMove: null, winner: null, needsSwitch: [] };
}

// ===================== QUICK BATTLE (auto-resolve helpers) =====================
function isKeyAttackMoment(attacker) {
  return attacker.learnedFinishing.length > 0 || attacker.movesByRole.attack.includes('Transform');
}
function isKeyDefenseMoment(defender) {
  return defender.currentHp / defender.maxHp <= 0.4;
}
function autoPickAttack(attacker, defender) {
  const [a0, a1] = attacker.movesByRole.attack;
  const eff0 = getEffectiveness(MOVES[a0].type, defender.types);
  const eff1 = getEffectiveness(MOVES[a1].type, defender.types);
  return eff1 > eff0 ? a1 : a0;
}
function autoPickDefense(defender) {
  const useCounter = Math.random() < 0.65;
  const pool = useCounter ? defender.movesByRole.counter : defender.movesByRole.dodge;
  return pool[Math.floor(Math.random() * pool.length)];
}

// ===================== VS COMPUTER: BATTLE AI =====================
// Every in-battle decision the computer makes runs through one `skill` number between 0 and 1:
// the chance that, on a given decision, it does the real arithmetic instead of playing loose.
// "The arithmetic" is the same math the engine uses -- expected damage with type matchups, the
// actual dodge odds, and which Pokémon on its bench fares best into yours.

// Average damage a move does, mirroring rollMove(): 95% to hit, ~0.925 average variance, and the
// small expected bump from 1-in-16 crits.
function expectedDamage(attacker, defender, moveName) {
  const move = MOVES[moveName];
  if (!move || move.power === 0) return 0;
  const eff = getEffectiveness(move.type, defender.types);
  return 0.95 * (move.power * attacker.stats.atk / defender.stats.def / 3) * eff * 0.925 * (1 + 0.5 / 16);
}

function bestExpectedDamage(attacker, defender) {
  const moves = [...attacker.movesByRole.attack, ...attacker.learnedFinishing];
  return Math.max(0, ...moves.map(m => expectedDamage(attacker, defender, m)));
}

function cpuPickAttack(attacker, defender, skill) {
  const options = [...attacker.movesByRole.attack, ...attacker.learnedFinishing];
  if (options.includes('Transform')) {
    // Copying a stronger opponent is almost always right; a careless trainer only sometimes thinks of it.
    if (Math.random() < 0.5 + 0.5 * skill) return 'Transform';
    const rest = options.filter(m => m !== 'Transform');
    return rest[Math.floor(Math.random() * rest.length)];
  }
  if (Math.random() >= skill) return options[Math.floor(Math.random() * options.length)];
  let best = options[0], bestDmg = -1;
  for (const m of options) {
    const d = expectedDamage(attacker, defender, m) * (0.97 + Math.random() * 0.06);
    if (d > bestDmg) { bestDmg = d; best = m; }
  }
  return best;
}

// Weighs COUNTER (both sides land their hit) against each DODGE (dodge succeeds at the real odds
// and punishes, or fails and eats the full hit). Damage is scored as a share of each side's
// remaining HP, so a counter that would finish the attacker -- or a hit that would finish this
// Pokémon -- weighs exactly as heavily as it should.
function cpuPickDefense(defender, attacker, attackMoveName, skill) {
  const counters = defender.movesByRole.counter;
  const dodges = defender.movesByRole.dodge;
  if (Math.random() >= skill) {
    const pool = Math.random() < 0.6 ? counters : dodges;
    return pool[Math.floor(Math.random() * pool.length)];
  }
  const incoming = Math.min(expectedDamage(attacker, defender, attackMoveName), defender.currentHp) / Math.max(1, defender.currentHp);
  const dealt = (m) => Math.min(expectedDamage(defender, attacker, m), attacker.currentHp) / Math.max(1, attacker.currentHp);
  const p = getDodgeChance(attacker, defender);
  let best = counters[0], bestScore = -Infinity;
  for (const m of counters) {
    const s = dealt(m) - incoming;
    if (s > bestScore) { bestScore = s; best = m; }
  }
  for (const m of dodges) {
    const s = p * dealt(m) - (1 - p) * incoming;
    if (s > bestScore) { bestScore = s; best = m; }
  }
  return best;
}

// Who to send out after a faint. Careless: the next one in line. Sharp: the best matchup.
function cpuPickSwitch(team, opponent, skill) {
  const alive = team.map((_, i) => i).filter(i => !team[i].fainted);
  if (alive.length <= 1 || Math.random() >= skill) return alive[0];
  let best = alive[0], bestScore = -Infinity;
  for (const i of alive) {
    const m = team[i];
    const s = bestExpectedDamage(m, opponent) / Math.max(1, opponent.currentHp) - bestExpectedDamage(opponent, m) / Math.max(1, m.currentHp);
    if (s > bestScore) { bestScore = s; best = i; }
  }
  return best;
}

// Takes whatever single action `side` owes right now (switch in, attack, or defend) and returns the
// next battle state -- or null when it isn't that side's move. Used for the computer's turns in VS
// Computer and, in the balance simulations, for stand-in players too.
function cpuTakeTurn(state, side, skill) {
  if (state.winner !== null || state.pendingBeats.length > 0) return null;
  const other = side === 0 ? 1 : 0;
  if (state.needsSwitch.length > 0) {
    if (state.needsSwitch[0] !== side) return null;
    const opponent = state.teams[other][state.active[other]];
    return applySwitchIn(state, side, cpuPickSwitch(state.teams[side], opponent, skill));
  }
  const attackerSide = state.initiator;
  const defenderSide = attackerSide === 0 ? 1 : 0;
  const attacker = state.teams[attackerSide][state.active[attackerSide]];
  const defender = state.teams[defenderSide][state.active[defenderSide]];
  if (state.pendingAttackMove === null) {
    if (attackerSide !== side) return null;
    return chooseAttack(state, cpuPickAttack(attacker, defender, skill));
  }
  if (defenderSide !== side) return null;
  return chooseDefense(state, cpuPickDefense(defender, attacker, state.pendingAttackMove, skill));
}

// ===================== DOUBLES (2v2) =====================
// Hoenn's gyms (and the 2v2 option in two-player drafts) put two Pokémon per side on the field at
// once. Turns still alternate attacker and defender, in pairs: the attacking side picks a move and a
// target for each of its two Pokémon, then each targeted defender picks one response -- COUNTER
// (trade blows with every attacker that hit it) or DODGE (a speed check against each attacker; a
// clean dodge punishes). When a side's two Pokémon use moves of the same type in the same exchange,
// that's SYNERGY: both moves hit with x1.5 power. A fainted Pokémon is replaced from the bench; with
// no bench left, the side fights on with one.
//
// A "solo" side (Rayquaza at the Sky Pillar) has a single Pokémon that acts twice on its attack turn
// and answers every attack aimed at it. One Pokémon can't make synergy with itself.
const SYNERGY_MULT = 1.5;

function cloneTeams(teams) {
  return teams.map(t => t.map(m => ({ ...m, stats: { ...m.stats }, learnedFinishing: [...m.learnedFinishing], movesByRole: { attack: [...m.movesByRole.attack], counter: [...m.movesByRole.counter], dodge: [...m.movesByRole.dodge] }, finishingPool: [...m.finishingPool], battleRecord: { ...m.battleRecord }, ...(m.perkState ? { perkState: { ...m.perkState } } : {}) })));
}
function doublesSlotCount(state, side) { return state.solo[side] ? 1 : 2; }
// The battler in a side's slot, or null if that slot is empty (fainted with no one left to send in).
function slotBattler(state, side, slot) {
  const idx = state.active[side][slot];
  return idx === null || idx === undefined ? null : state.teams[side][idx];
}
function liveSlots(state, side) {
  return state.active[side].map((idx, slot) => slot).filter(slot => { const b = slotBattler(state, side, slot); return b && !b.fainted; });
}
// The actions a side takes when it attacks: one per live Pokémon, or two for a solo side.
function attackActions(state, side) {
  const live = liveSlots(state, side);
  return state.solo[side] ? (live.length ? [live[0], live[0]] : []) : live;
}
function benchIndices(state, side) {
  return state.teams[side].map((m, i) => i).filter(i => !state.teams[side][i].fainted && !state.active[side].includes(i));
}

function makeDoublesSnapshot(teams, active) {
  return {
    doubles: true,
    sides: [0, 1].map(side => ({
      slots: active[side].map(idx => {
        if (idx === null || idx === undefined) return null;
        const b = teams[side][idx];
        return { index: idx, name: b.name, types: [...b.types], currentHp: b.currentHp, maxHp: b.maxHp, hasEvolved: b.hasEvolved, fainted: b.fainted };
      }),
      team: teams[side].map(m => ({ fainted: m.fainted })),
    })),
  };
}

function doublesLineupText(teams, active, side) {
  const names = active[side].filter(i => i !== null).map(i => teams[side][i].name);
  return names.length === 2 ? `${names[0]} and ${names[1]}` : names[0];
}

function initDoubles(roster0, roster1, trainerNames, gym, opts = {}) {
  resetVarietyTracking();
  const solo = opts.solo || [false, false];
  const teams = [roster0.map(makeBattler), roster1.map(makeBattler)];
  teams.forEach((t, side) => t.forEach(b => { b.side = side; }));
  const active = [0, 1].map(side => {
    const n = solo[side] ? 1 : 2;
    return Array.from({ length: n }, (_, i) => (i < teams[side].length && !teams[side][i].fainted ? i : null));
  });
  active.forEach((slots, side) => slots.forEach(i => { if (i !== null) teams[side][i].everActive = true; }));
  const fastest = side => Math.max(...active[side].filter(i => i !== null).map(i => teams[side][i].stats.spd));
  const initiator = fastest(0) >= fastest(1) ? 0 : 1;
  const names = trainerNames || ['Trainer 1', 'Trainer 2'];
  const lineup = `${names[0]} sends out ${doublesLineupText(teams, active, 0)}; ${solo[1] ? `${doublesLineupText(teams, active, 1)} looms over them alone` : `${names[1]} answers with ${doublesLineupText(teams, active, 1)}`}!`;
  const startEvent = { type: 'start', t0: names[0], t1: names[1], gym: { line: gym ? `${opponentStartLine(gym, names[0])} ${lineup}` : lineup } };
  const log = [{ id: 0, event: startEvent, mechanicalText: narrate(startEvent), aiText: null, snapshotAfter: makeDoublesSnapshot(teams, active) }];
  return { format: 'doubles', solo, teams, active, log, pendingBeats: [], beatCounter: 1, initiator, plan: null, winner: null, needsSwitch: [] };
}

// The attacking side's choices: [{ slot, move, target }], one per action (see attackActions).
function chooseDoublesAttack(state, plan) {
  const next = { ...state, plan: plan.map(a => ({ ...a })) };
  // Nothing to answer (a lone Transform): resolve right away.
  return targetedSlots(next).length === 0 ? chooseDoublesDefense(next, {}) : next;
}

// Which defender slots the pending attacks aim at.
// A plan whose two attacks come from different Pokémon with the same move type: a Synergy tandem.
function isTandemPlan(plan) {
  if (!plan || plan.length !== 2 || plan[0].slot === plan[1].slot) return false;
  if (plan.some(a => a.move === 'Transform' || !MOVES[a.move])) return false;
  return MOVES[plan[0].move].type === MOVES[plan[1].move].type;
}

// Spread moves: in a double battle, these sweep the whole field and strike both foes at once, each
// taking 75% of a normal hit. Picked from the big New Moves where hitting everyone makes sense:
// a quake, a heat wave, an eruption, a blizzard, a sound blast, a blinding flash, a storm of
// petals, a tide of sludge, a hurricane and a meteor shower. They spread when used to attack
// (counters and dodge-strikes still answer one Pokémon).
const SPREAD_MOVES = {
  'Earthquake': 'The ground splits open under both foes!',
  'Heat Wave': 'A wall of scorching air rolls over the whole field!',
  'Eruption': 'Lava rains down across the whole field!',
  'Blizzard': 'A howling blizzard buries the whole field!',
  'Boomburst': 'A shockwave of sound blasts across the whole field!',
  'Dazzling Gleam': 'A blinding flash floods the whole field!',
  'Petal Blizzard': 'A storm of petals whips across the whole field!',
  'Sludge Wave': 'A tide of sludge floods the whole field!',
  'Hurricane': 'A hurricane tears across the whole field!',
  'Draco Meteor': 'Meteors rain down on both foes!',
};
const SPREAD_MULT = 0.75;
const isSpreadMove = m => Object.prototype.hasOwnProperty.call(SPREAD_MOVES, m);
// Whether a planned attack aims at a defender slot (a spread move aims at every live one).
function planAims(state, a, slot) {
  if (a.move === 'Transform') return false;
  if (!isSpreadMove(a.move)) return a.target === slot;
  return liveSlots(state, state.initiator === 0 ? 1 : 0).includes(slot);
}
function targetedSlots(state) {
  const D = state.initiator === 0 ? 1 : 0;
  const out = [];
  for (const a of state.plan || []) {
    if (a.move === 'Transform') continue;
    for (const slot of isSpreadMove(a.move) ? liveSlots(state, D) : [a.target]) if (!out.includes(slot)) out.push(slot);
  }
  return out;
}

// Resolves the exchange. `defenses` maps each targeted defender slot to its counter or dodge move.
function chooseDoublesDefense(state, defenses) {
  const teams = cloneTeams(state.teams);
  const active = state.active.map(a => [...a]);
  const A = state.initiator, D = A === 0 ? 1 : 0;
  const at = (side, slot) => { const idx = active[side][slot]; return idx === null || idx === undefined ? null : teams[side][idx]; };
  const beats = [];
  let beatId = state.beatCounter;
  const perkQ = [];
  const pushBeat = (event) => {
    beats.push({ id: beatId, event, mechanicalText: narrate(event), aiText: null, snapshotAfter: makeDoublesSnapshot(teams, active) });
    beatId += 1;
    if (event.type !== 'perk' && perkQ.length) perkQ.splice(0).forEach(pushBeat);
  };
  perkStartExchange(teams);
  const applyDamage = (source, target, roll) => {
    if (roll.missed) return;
    perkBeforeHit(source, target, roll, perkQ);
    target.currentHp = Math.max(0, target.currentHp - roll.damage);
    source.battleRecord.damageDealt += roll.damage;
    source.battleRecord.hitsLanded += 1;
    target.battleRecord.damageTaken += roll.damage;
    if (roll.crit) source.battleRecord.critsLanded += 1;
    if (target.currentHp <= 0) source.battleRecord.koScored += 1;
    perkAfterHit(source, target, roll);
  };
  const faintCheck = (side, b) => {
    if (b.currentHp <= 0 && !b.fainted) { b.fainted = true; pushBeat({ type: 'faint', side, name: b.name }); perkOnFaint(teams[side], b, perkQ); }
  };

  // Transform resolves first and deals no damage.
  const plan = state.plan || [];
  for (const a of plan.filter(x => x.move === 'Transform')) {
    const user = at(A, a.slot), target = at(D, a.target);
    if (user && target && !user.fainted && !target.fainted) pushBeat({ type: 'transform', side: A, ...applyTransform(user, target) });
  }
  const attacks = plan.filter(x => x.move !== 'Transform').map(a => {
    const attacker = at(A, a.slot);
    const acting = resolveActingMove(attacker, a.move);
    if (acting.learnedFinishing) attacker.battleRecord.finishingMovesUsed += 1;
    return { ...a, attacker, move: acting.move, learned: acting.learnedFinishing };
  });
  // Each targeted defender commits to one response (a New Move can still surprise here too).
  const responses = {};
  for (const slot of Object.keys(defenses).map(Number)) {
    const d = at(D, slot);
    if (!d || d.fainted) continue;
    const chosen = defenses[slot];
    const isDodge = d.movesByRole.dodge.includes(chosen);
    const acting = resolveActingMove(d, chosen);
    if (acting.learnedFinishing) d.battleRecord.finishingMovesUsed += 1;
    responses[slot] = { defender: d, isDodge, move: acting.move, learned: acting.learnedFinishing, announced: false };
  }

  // Synergy: two different Pokémon on one side using the same move type this exchange. A Synergy
  // attack is one tandem strike: both hits land together in one beat, and each Pokémon it targets
  // answers once (a counter, or one dodge against the whole strike). Defenders get Synergy when
  // both strike back with the same type, and their two strikes land together the same way.
  const typeOf = m => (MOVES[m] ? MOVES[m].type : null);
  const sameType = (x, y) => !!typeOf(x) && typeOf(x) === typeOf(y);
  const tandem = attacks.length === 2 && attacks[0].attacker !== attacks[1].attacker && sameType(attacks[0].move, attacks[1].move);
  const respList = Object.values(responses);
  const defenseMayJoin = respList.length === 2 && sameType(respList[0].move, respList[1].move);
  // Strikes back that wait until every attack has landed (always, after a tandem strike; and when
  // the defenders might answer together).
  const returns = [];
  const deferReturns = tandem || defenseMayJoin;
  const down = b => b.fainted || b.currentHp <= 0;
  // A defender answering two attackers hits back at whichever its move hurts more.
  const pickVictim = (r, attackers) => attackers.reduce((best, x) => (doublesHitValue(r.defender, x, r.move, 1) > doublesHitValue(r.defender, best, r.move, 1) ? x : best));

  attacks.sort((x, y) => (y.attacker.stats.spd - x.attacker.stats.spd) || (Math.random() - 0.5));
  const liveD = liveSlots({ ...state, teams, active }, D);
  const hitsSlot = (a, slot) => (isSpreadMove(a.move) ? liveD.includes(slot) : a.target === slot);
  if (tandem) {
    // One dodge check per targeted defender, against the fastest of the attackers aiming at it.
    const evaded = {};
    for (const [slotKey, r] of Object.entries(responses)) {
      const aimers = attacks.filter(a => hitsSlot(a, Number(slotKey))).map(a => a.attacker);
      if (r.isDodge && aimers.length) evaded[slotKey] = Math.random() < Math.min(...aimers.map(x => getDodgeChance(x, r.defender)));
    }
    const hits = attacks.flatMap(a => (isSpreadMove(a.move) && liveD.length > 1 ? liveD : [a.target]).map((tSlot, k) => {
      const target = at(D, tSlot);
      const note = { attacker: a.attacker.name, defender: target.name, move: a.move, learnedFinishing: k === 0 ? a.learned : null, spread: isSpreadMove(a.move) && liveD.length > 1 };
      if (evaded[tSlot]) return { ...note, dodged: true };
      const roll = rollMove(a.attacker, target, a.move, (SYNERGY_MULT + perkOf(a.attacker, 'synergy') / 100) * (note.spread ? SPREAD_MULT : 1));
      applyDamage(a.attacker, target, roll);
      return { ...note, ...roll, move: a.move };
    }));
    for (const [slotKey, ok] of Object.entries(evaded)) if (ok) responses[slotKey].defender.battleRecord.dodgesSucceeded += 1;
    pushBeat({ type: 'synergy', side: A, names: attacks.map(a => a.attacker.name), moveType: typeOf(attacks[0].move), moves: attacks.map(a => a.move), hits });
    for (const [slotKey, r] of Object.entries(responses)) {
      const aimers = attacks.filter(a => hitsSlot(a, Number(slotKey))).map(a => a.attacker);
      if (!aimers.length || (r.isDodge && !evaded[slotKey])) continue;
      returns.push({ r, victim: pickVictim(r, aimers), kind: r.isDodge ? 'dodge_punish' : 'counter' });
    }
  } else {
    // Separate attacks, faster first. A KO'd attacker loses its action; a KO'd target means the
    // attack switches to the other foe, who takes it without a prepared response.
    for (const a of attacks) {
      const attacker = a.attacker;
      if (down(attacker)) continue;
      const learnedNote = (x) => { const v = x.learned; x.learned = null; return v; };
      const field = liveSlots({ ...state, teams, active }, D).filter(sl => !down(at(D, sl)));
      if (isSpreadMove(a.move) && field.length > 1) {
        // A spread move: one sweep across the field. Each foe dodges or braces on its own, and
        // anyone who prepared a counter or dodged hits back afterwards.
        const hits = [], answers = [];
        for (const sl of field) {
          const target = at(D, sl);
          const r = responses[sl];
          if (r && r.isDodge && Math.random() < getDodgeChance(attacker, target)) {
            target.battleRecord.dodgesSucceeded += 1;
            hits.push({ attacker: attacker.name, defender: target.name, move: a.move, dodged: true });
            answers.push({ r, target, kind: 'dodge_punish' });
          } else {
            const roll = rollMove(attacker, target, a.move, SPREAD_MULT);
            if (r && r.isDodge && perkOf(target, 'afterimage') && !roll.missed) roll.damage = Math.max(1, Math.round(roll.damage * (1 - perkOf(target, 'afterimage') / 100)));
            applyDamage(attacker, target, roll);
            hits.push({ attacker: attacker.name, defender: target.name, dodgeFailed: !!(r && r.isDodge), ...roll, move: a.move });
            if (r && !r.isDodge) answers.push({ r, target, kind: 'counter' });
          }
        }
        pushBeat({ type: 'spread', side: A, attacker: attacker.name, move: a.move, learnedFinishing: learnedNote(a), hits });
        for (const x of answers) {
          if (deferReturns) { if (!x.r.queued) { x.r.queued = true; returns.push({ r: x.r, victim: attacker, kind: x.kind }); } continue; }
          if (down(attacker) || down(x.target)) continue;
          const back = rollMove(x.target, attacker, x.r.move, 1, x.kind === 'counter' ? 'counter' : 'punish');
          applyDamage(x.target, attacker, back);
          pushBeat({ type: x.kind, side: D, attacker: x.target.name, defender: attacker.name, learnedFinishing: x.r.announced ? null : x.r.learned, ...back });
          x.r.announced = true;
        }
        if (!deferReturns) { field.forEach(sl => faintCheck(D, at(D, sl))); faintCheck(A, attacker); }
        continue;
      }
      let tSlot = a.target;
      let target = at(D, tSlot);
      if (!target || down(target)) {
        const other = liveSlots({ ...state, teams, active }, D).find(sl => !down(at(D, sl)));
        if (other === undefined) break;
        tSlot = other; target = at(D, tSlot);
      }
      const r = tSlot === a.target ? responses[tSlot] : null;
      if (r && r.isDodge && Math.random() < getDodgeChance(attacker, target)) {
        target.battleRecord.dodgesSucceeded += 1;
        pushBeat({ type: 'attack', side: A, attacker: attacker.name, defender: target.name, move: a.move, dodged: true, learnedFinishing: learnedNote(a) });
        if (deferReturns) { if (!r.queued) { r.queued = true; returns.push({ r, victim: attacker, kind: 'dodge_punish' }); } }
        else {
          const punish = rollMove(target, attacker, r.move, 1, 'punish');
          applyDamage(target, attacker, punish);
          pushBeat({ type: 'dodge_punish', side: D, attacker: target.name, defender: attacker.name, learnedFinishing: r.announced ? null : r.learned, ...punish });
          r.announced = true;
        }
      } else {
        const roll = rollMove(attacker, target, a.move);
        if (r && r.isDodge && perkOf(target, 'afterimage') && !roll.missed) roll.damage = Math.max(1, Math.round(roll.damage * (1 - perkOf(target, 'afterimage') / 100)));
        applyDamage(attacker, target, roll);
        pushBeat({ type: 'attack', side: A, attacker: attacker.name, defender: target.name, learnedFinishing: learnedNote(a), dodgeFailed: !!(r && r.isDodge), ...roll });
        if (r && !r.isDodge) {
          if (deferReturns) { if (!r.queued) { r.queued = true; returns.push({ r, victim: attacker, kind: 'counter' }); } }
          else {
            const counter = rollMove(target, attacker, r.move, 1, 'counter');
            applyDamage(target, attacker, counter);
            pushBeat({ type: 'counter', side: D, attacker: target.name, defender: attacker.name, learnedFinishing: r.announced ? null : r.learned, ...counter });
            r.announced = true;
          }
        }
      }
      if (!deferReturns) { faintCheck(D, target); faintCheck(A, attacker); }
    }
  }

  // The strikes back: together as one Synergy beat when both defenders answer with the same type,
  // otherwise one at a time.
  if (returns.length === 2 && sameType(returns[0].r.move, returns[1].r.move)) {
    const hits = returns.map(x => {
      const roll = rollMove(x.r.defender, x.victim, x.r.move, SYNERGY_MULT + perkOf(x.r.defender, 'synergy') / 100, x.kind === 'counter' ? 'counter' : 'punish');
      applyDamage(x.r.defender, x.victim, roll);
      return { attacker: x.r.defender.name, defender: x.victim.name, learnedFinishing: x.r.learned, ...roll, move: x.r.move };
    });
    pushBeat({ type: 'synergy', side: D, names: returns.map(x => x.r.defender.name), moveType: typeOf(returns[0].r.move), moves: returns.map(x => x.r.move), hits, defending: true });
  } else {
    for (const x of returns) {
      const roll = rollMove(x.r.defender, x.victim, x.r.move, 1, x.kind === 'counter' ? 'counter' : 'punish');
      applyDamage(x.r.defender, x.victim, roll);
      pushBeat({ type: x.kind, side: D, attacker: x.r.defender.name, defender: x.victim.name, learnedFinishing: x.r.learned, ...roll });
    }
  }
  perkEndExchange([...active[A].map((_, sl) => at(A, sl)), ...active[D].map((_, sl) => at(D, sl))], perkQ);
  // Knockouts are called once everything has landed (separate attacks call them as they go).
  for (const slot of active[D].keys()) { const b = at(D, slot); if (b) faintCheck(D, b); }
  for (const slot of active[A].keys()) { const b = at(A, slot); if (b) faintCheck(A, b); }

  // Evolutions, for everyone still standing on the field.
  for (const side of [D, A]) {
    for (const slot of active[side].keys()) {
      const b = at(side, slot);
      if (b && !b.fainted) { const evo = maybeEvolve(b); if (evo) pushBeat({ type: 'evolve', side, ...evo }); }
    }
  }

  const alive = side => teams[side].some(m => !m.fainted);
  let winner = null;
  if (!alive(0) && !alive(1)) winner = 'draw';
  else if (!alive(0)) winner = 1;
  else if (!alive(1)) winner = 0;
  const needsSwitch = [];
  if (winner === null) {
    for (const side of [A, D]) {
      const bench = benchIndices({ teams, active }, side).length;
      let available = bench;
      active[side].forEach((idx, slot) => {
        if (idx !== null && teams[side][idx].fainted) {
          if (available > 0) { needsSwitch.push({ side, slot }); available -= 1; }
          else active[side][slot] = null;
        }
      });
    }
  }
  const [firstBeat, ...restBeats] = beats.length ? beats : [{ id: beatId++, event: { type: 'noop' }, mechanicalText: 'Nothing lands this time.', aiText: null, snapshotAfter: makeDoublesSnapshot(teams, active) }];
  return {
    ...state, teams, active, log: [...state.log, firstBeat], pendingBeats: [...state.pendingBeats, ...restBeats],
    beatCounter: beatId, initiator: D, plan: null, winner, needsSwitch,
  };
}

function applyDoublesSwitch(state, side, slot, newIdx) {
  const teams = state.teams.map((t, s) => (s === side ? t.map((m, i) => (i === newIdx ? { ...m, everActive: true } : m)) : t));
  const active = state.active.map(a => [...a]);
  active[side][slot] = newIdx;
  const needsSwitch = state.needsSwitch.filter(n => !(n.side === side && n.slot === slot));
  const event = { type: 'switch', side, name: teams[side][newIdx].name };
  const beat = { id: state.beatCounter, event, mechanicalText: narrate(event), aiText: null, snapshotAfter: makeDoublesSnapshot(teams, active) };
  return { ...state, teams, active, needsSwitch, log: [...state.log, beat], beatCounter: state.beatCounter + 1 };
}

// ---- Doubles AI (the same `skill` dial as singles) ----
// Damage as a share of what the target has left, with a bonus for a knockout.
function doublesHitValue(attacker, target, move, mult) {
  const dmg = expectedDamage(attacker, target, move) * mult;
  const share = Math.min(dmg, target.currentHp) / Math.max(1, target.currentHp);
  return share + (dmg >= target.currentHp ? 0.5 : 0);
}

function cpuDoublesAttack(state, side, skill) {
  const other = side === 0 ? 1 : 0;
  const actions = attackActions(state, side);
  const foes = liveSlots(state, other);
  const optionsFor = (slot) => {
    const b = slotBattler(state, side, slot);
    const moves = [...b.movesByRole.attack, ...b.learnedFinishing];
    return moves.flatMap(move => (isSpreadMove(move) && foes.length > 1 ? [{ slot, move, target: foes[0] }] : foes.map(target => ({ slot, move, target }))));
  };
  const lists = actions.map(optionsFor);
  if (Math.random() >= skill) return lists.map(l => l[Math.floor(Math.random() * l.length)]);
  const value = (o, mult) => {
    if (o.move === 'Transform') {
      const user = slotBattler(state, side, o.slot), foe = slotBattler(state, other, o.target);
      return bestExpectedDamage(foe, user) > bestExpectedDamage(user, foe) * 1.2 ? 0.6 : 0.05;
    }
    if (isSpreadMove(o.move) && foes.length > 1) return foes.reduce((t, f) => t + doublesHitValue(slotBattler(state, side, o.slot), slotBattler(state, other, f), o.move, mult * SPREAD_MULT), 0);
    return doublesHitValue(slotBattler(state, side, o.slot), slotBattler(state, other, o.target), o.move, mult);
  };
  if (lists.length === 1) return [lists[0].reduce((best, o) => (value(o, 1) > value(best, 1) ? o : best))];
  const distinct = actions[0] !== actions[1];
  let best = null, bestScore = -Infinity;
  for (const o1 of lists[0]) for (const o2 of lists[1]) {
    const same = distinct && o1.move !== 'Transform' && o2.move !== 'Transform' && MOVES[o1.move].type === MOVES[o2.move].type;
    const mult = same ? SYNERGY_MULT : 1;
    // Two hits on one target can't take more than it has left.
    let score;
    if (o1.target === o2.target && o1.move !== 'Transform' && o2.move !== 'Transform' && !isSpreadMove(o1.move) && !isSpreadMove(o2.move)) {
      const t = slotBattler(state, other, o1.target);
      const dmg = (expectedDamage(slotBattler(state, side, o1.slot), t, o1.move) + expectedDamage(slotBattler(state, side, o2.slot), t, o2.move)) * mult;
      score = Math.min(dmg, t.currentHp) / Math.max(1, t.currentHp) + (dmg >= t.currentHp ? 0.5 : 0);
    } else score = value(o1, mult) + value(o2, mult);
    score *= 0.97 + Math.random() * 0.06;
    if (score > bestScore) { bestScore = score; best = [o1, o2]; }
  }
  return best;
}

function cpuDoublesDefense(state, side, skill) {
  const other = side === 0 ? 1 : 0;
  const slots = targetedSlots(state);
  if (slots.length === 0) return {};
  const incomingFor = (slot) => state.plan.filter(a => planAims(state, a, slot)).map(a => ({ attacker: slotBattler(state, other, a.slot), move: a.move }));
  const tandem = isTandemPlan(state.plan);
  const choicesFor = (slot) => { const d = slotBattler(state, side, slot); return [...d.movesByRole.counter, ...d.movesByRole.dodge]; };
  if (Math.random() >= skill) {
    const out = {};
    for (const slot of slots) {
      const d = slotBattler(state, side, slot);
      const pool = Math.random() < 0.6 ? d.movesByRole.counter : d.movesByRole.dodge;
      out[slot] = pool[Math.floor(Math.random() * pool.length)];
    }
    return out;
  }
  const scoreOne = (slot, move, mult) => {
    const d = slotBattler(state, side, slot);
    const isDodge = d.movesByRole.dodge.includes(move);
    const inc = incomingFor(slot);
    if (tandem && inc.length) {
      // One answer to the whole tandem strike: one dodge check, one strike back at the best target.
      const incoming = Math.min(inc.reduce((t, x) => t + expectedDamage(x.attacker, d, x.move) * SYNERGY_MULT, 0), d.currentHp) / Math.max(1, d.currentHp);
      const dealt = Math.max(...inc.map(x => Math.min(expectedDamage(d, x.attacker, move) * mult, x.attacker.currentHp) / Math.max(1, x.attacker.currentHp)));
      const p = Math.min(...inc.map(x => getDodgeChance(x.attacker, d)));
      return isDodge ? p * dealt - (1 - p) * incoming : dealt - incoming;
    }
    let s = 0;
    for (const { attacker, move: am } of incomingFor(slot)) {
      const incoming = Math.min(expectedDamage(attacker, d, am), d.currentHp) / Math.max(1, d.currentHp);
      const dealt = Math.min(expectedDamage(d, attacker, move) * mult, attacker.currentHp) / Math.max(1, attacker.currentHp);
      const p = getDodgeChance(attacker, d);
      s += isDodge ? p * dealt - (1 - p) * incoming : dealt - incoming;
    }
    return s;
  };
  if (slots.length === 1) {
    const slot = slots[0];
    return { [slot]: choicesFor(slot).reduce((b, m) => (scoreOne(slot, m, 1) > scoreOne(slot, b, 1) ? m : b)) };
  }
  let best = null, bestScore = -Infinity;
  for (const m1 of choicesFor(slots[0])) for (const m2 of choicesFor(slots[1])) {
    const mult = MOVES[m1].type === MOVES[m2].type ? SYNERGY_MULT : 1;
    const s = (scoreOne(slots[0], m1, mult) + scoreOne(slots[1], m2, mult)) * (0.97 + Math.random() * 0.06);
    if (s > bestScore) { bestScore = s; best = { [slots[0]]: m1, [slots[1]]: m2 }; }
  }
  return best;
}

function cpuDoublesSwitch(state, side, skill) {
  const other = side === 0 ? 1 : 0;
  const bench = benchIndices(state, side);
  if (bench.length <= 1 || Math.random() >= skill) return bench[0];
  const foes = liveSlots(state, other).map(s => slotBattler(state, other, s));
  let best = bench[0], bestScore = -Infinity;
  for (const i of bench) {
    const m = state.teams[side][i];
    const s = foes.reduce((acc, f) => acc + bestExpectedDamage(m, f) / Math.max(1, f.currentHp) - bestExpectedDamage(f, m) / Math.max(1, m.currentHp), 0);
    if (s > bestScore) { bestScore = s; best = i; }
  }
  return best;
}

// Whatever single action `side` owes right now in a doubles battle, or null.
function cpuTakeTurnDoubles(state, side, skill) {
  if (state.winner !== null || state.pendingBeats.length > 0) return null;
  if (state.needsSwitch.length > 0) {
    const n = state.needsSwitch[0];
    if (n.side !== side) return null;
    return applyDoublesSwitch(state, side, n.slot, cpuDoublesSwitch(state, side, skill));
  }
  const D = state.initiator === 0 ? 1 : 0;
  if (state.plan === null) {
    if (state.initiator !== side) return null;
    return chooseDoublesAttack(state, cpuDoublesAttack(state, side, skill));
  }
  if (D !== side) return null;
  return chooseDoublesDefense(state, cpuDoublesDefense(state, side, skill));
}

// ===================== BATTLE INTRO (the one remaining live AI call, once per battle) =====================
// Browsers expose whatever text-to-speech voices are installed on the device; the default
// picked automatically is often the most basic/robotic one. This prefers voices that tend to
// sound more natural (Google's voices on Chrome, "Natural"/"Neural"/"Enhanced" voices on newer
// OSes, well-regarded named voices like Samantha) without requiring the user to pick manually.
function pickBestVoice(voices) {
  if (!voices || voices.length === 0) return null;
  const english = voices.filter(v => v.lang && v.lang.toLowerCase().startsWith('en'));
  const pool = english.length > 0 ? english : voices;
  const preferredNamePatterns = [/natural/i, /neural/i, /premium/i, /enhanced/i, /samantha/i, /aria/i, /google/i];
  for (const pattern of preferredNamePatterns) {
    const match = pool.find(v => pattern.test(v.name));
    if (match) return match;
  }
  return pool[0];
}

// `gym` (VS Computer only) is { leader, challengerIsGuest } -- adds the Gym setting to the story.
// The opening narration line for a VS Computer battle (shown before the AI intro arrives, and as
// its fallback).
function opponentStartLine(o, challenger) {
  if (o.startLine) return o.startLine.replace(/\{name\}/g, challenger);
  const johto = regionOf(o).id === 'johto';
  switch (opponentKind(o)) {
    case 'elite': return `Elite Four ${o.name} awaits ${challenger} at the Indigo Plateau. Only the strongest trainers go any further!`;
    case 'champion': return `${challenger} climbs the last stairs of the Indigo Plateau. Champion ${o.name} is waiting, and the title is on the line!`;
    case 'professor': return johto
      ? `At the top of the Bell Tower in Ecruteak City, Professor Oak waits beside a partner wreathed in rainbow light. One final battle for ${challenger}!`
      : `In his lab in Pallet Town, Professor Oak sets down his notes and steps up to face ${challenger} in one final battle.`;
    case 'conference': return o.round === 'Final'
      ? `The stadium roars. It all comes down to this: ${challenger} against ${o.name} in the final of the Silver Conference!`
      : `The ${o.round.toLowerCase()} of the Silver Conference: ${challenger} against ${o.name}, and only one of them moves on!`;
    case 'rocket': return o.ambushAt
      ? `On the road to the ${o.ambushAt.city} Gym, ${challenger} walks straight into a trap. Team Rocket bursts out of the bushes!`
      : `Team Rocket bursts out of nowhere to ambush ${challenger}!`;
    case 'admin': return `${o.placeAt.charAt(0).toUpperCase()}${o.placeAt.slice(1)}, ${o.title} ${o.name} blocks ${challenger}'s path. It's a double battle, two on two!`;
    case 'boss': return `Deep in the ${o.place}, ${o.name} turns to face ${challenger}. Behind ${o.poss === 'her' ? 'her' : 'him'}, something ancient is stirring.`;
    case 'legend': return `At the top of the Sky Pillar, the clouds part. Rayquaza descends to face ${challenger}, with no trainer and no mercy!`;
    default: return `${o.name}, Leader of the ${o.city} Gym, accept${o.id === 'tate-liza' ? '' : 's'} ${challenger}'s challenge. The ${o.badge} is on the line!`;
  }
}

// Display strings for an opponent on the gym menu and team screen.
function opponentHeading(o) {
  switch (opponentKind(o)) {
    case 'elite': return `ELITE FOUR · ${o.name.toUpperCase()}`;
    case 'champion': return `CHAMPION ${o.name.toUpperCase()}`;
    case 'professor': return regionOf(o).id === 'johto' ? 'PROFESSOR OAK · BELL TOWER' : 'PROFESSOR OAK · PALLET TOWN';
    case 'conference': return `${o.round.toUpperCase()} · ${o.name.toUpperCase()}`;
    case 'rocket': return 'TEAM ROCKET · AMBUSH!';
    case 'admin': case 'boss': return `${o.name.toUpperCase()} · ${o.place.toUpperCase()}`;
    case 'legend': return 'RAYQUAZA · SKY PILLAR';
    default: return `${o.name.toUpperCase()} · ${o.city.toUpperCase()} GYM`;
  }
}
function opponentSubheading(o) {
  switch (opponentKind(o)) {
    case 'elite': return `${o.type.toUpperCase()} MASTER · INDIGO PLATEAU`;
    case 'champion': return 'THE CHAMPIONSHIP IS ON THE LINE';
    case 'professor': return 'THE FINAL BATTLE · UP TO THREE ACES ALLOWED';
    case 'conference': return o.round === 'Final' ? 'SILVER CONFERENCE · THE TITLE IS ON THE LINE' : 'SILVER CONFERENCE · VICTORY TOURNAMENT';
    case 'rocket': return o.ambushAt ? `JESSIE, JAMES & MEOWTH · ON THE WAY TO ${o.ambushAt.city.toUpperCase()}` : 'JESSIE, JAMES & MEOWTH';
    case 'admin': return `${o.title.toUpperCase()} · DOUBLE BATTLE`;
    case 'boss': return `${o.title.toUpperCase()} · ${GYM_ACES[o.id].name.toUpperCase()} AWAITS`;
    case 'legend': return 'NO TRAINER · TWO ATTACKS A TURN · UP TO THREE ACES';
    default: return `${o.type.toUpperCase()} SPECIALIST · ${o.badge.toUpperCase()} ON THE LINE`;
  }
}
function challengeLabel(o) {
  if (opponentKind(o) === 'champion') return `CHAMPION ${o.name.toUpperCase()}`;
  return o.name.toUpperCase();
}

// Hoenn battles are double battles: two Pokémon per side on the field at once.
function doublesNote(o) {
  return isDoublesOpponent(o) ? ' It is a double battle: each side has two Pokémon on the field at once, and two Pokémon using the same type of move together get a Synergy power boost.' : '';
}

function gymStoryLine(trainers, gym) {
  if (!gym) return '';
  const l = gym.leader, ace = GYM_ACES[l.id].name, c = trainers[0].name;
  switch (opponentKind(l)) {
    case 'elite':
      return `\nThis is a Pokémon League battle at the Indigo Plateau. ${l.name} of the Elite Four, a ${l.type}-type master, stands between ${c} and the Champion. ${l.name} is saving ${l.poss} ace, ${ace}, for last.\n`;
    case 'champion':
      return `\nThis is the Championship battle at the Indigo Plateau. ${l.name} is the reigning Pokémon League Champion and ${c}'s lifelong rival; ${c} has beaten all eight Gyms and the Elite Four to get here. ${l.name} is saving his ace, ${ace}, for last.\n`;
    case 'professor':
      return regionOf(l).id === 'johto'
        ? `\nThis is a special final battle at the top of the Bell Tower in Ecruteak City. The new Silver Conference champion faces Professor Oak, who is saving his ace, the legendary ${ace}, for last.\n`
        : `\nThis is a special final battle in Professor Oak's lab in Pallet Town, where ${c}'s journey began. The new Champion faces the professor himself, who was a great trainer long before he was a researcher. He is saving his ace, the mythical ${ace}, for last.\n`;
    case 'conference':
      return `\nThis is the ${l.round.toLowerCase()} of the Silver Conference, Johto's Pokémon League tournament. ${l.name} reached it the hard way (${SILVER_PATHS[l.id].charAt(0).toLowerCase()}${SILVER_PATHS[l.id].slice(1)}) and now faces ${c}. ${l.name} is saving ${l.poss} ace, ${ace}, for last.\n`;
    case 'rocket':
      return `\nThis is an ambush, not a Gym battle: Team Rocket (Jessie, James and their talking Meowth) has jumped ${c}${l.ambushAt ? ` on the way to the ${l.ambushAt.city} Gym` : ''}, hoping to steal their Pokémon. Meowth is fighting too, and saving itself for last.${doublesNote(l)}\n`;
    case 'admin':
      return `\nThis is a battle against ${l.title} ${l.name} ${l.placeAt} in the Hoenn region. ${l.team === 'magma' ? 'Team Magma wants to awaken Groudon and expand the land' : 'Team Aqua wants to awaken Kyogre and expand the seas'}, and ${c} is trying to stop them. ${l.name} is saving ${l.poss} ace, ${ace}, for last.${doublesNote(l)}\n`;
    case 'boss':
      return `\nThis is the showdown with ${l.name}, leader of ${l.team === 'magma' ? 'Team Magma' : 'Team Aqua'}, in the ${l.place}. ${l.name} has awakened the legendary ${ace} and is saving it for last. If ${c} wins, ${ace} will choose ${c} as its new partner.${doublesNote(l)}\n`;
    case 'legend':
      return `\nThis is the final battle of the Hoenn region, at the top of the Sky Pillar. With Groudon and Kyogre calmed, the legendary Rayquaza has descended to test ${c}. Rayquaza has no trainer: it fights alone and acts on its own, striking twice every turn against ${c}'s Pokémon, two of them on the field at a time.\n`;
    default:
      return `\nThis is an official Gym battle at the ${l.city} Gym. ${l.name} ${l.id === 'tate-liza' ? 'are the twin Gym Leaders' : 'is the Gym Leader'}, ${l.id === 'tate-liza' ? '' : 'a '}${l.type}-type specialist${l.id === 'tate-liza' ? 's' : ''}, defending the ${l.badge}; ${c} is the challenger. ${l.name} ${l.id === 'tate-liza' ? 'are' : 'is'} saving their ace, ${ace}, for last.${doublesNote(l)}\n`;
  }
}

function buildIntroPrompt(trainers, rosters, gym, doubles = false) {
  const pair = (i) => rosters[i].slice(0, 2).map(p => p.name).join(' and ');
  const teamList = (i) => rosters[i].map(p => p.name).join(', ');
  return `Write a short scene-setting opener for a manga-style Pokémon battle that's about to begin, in PRESENT TENSE, 2-3 sentences. Set the mood and introduce the matchup -- don't describe any specific attacks or moves, just the charged moment right before the battle starts. Plain prose only: no markdown, no quotation marks wrapping the whole thing, nothing else in your reply but the prose itself.

${trainers[0].name} (${trainers[0].style.name} style -- ${trainers[0].style.desc}) has a team of: ${teamList(0)}.
${trainers[1].name} (${trainers[1].style.name} style -- ${trainers[1].style.desc}) has a team of: ${teamList(1)}.
${gymStoryLine(trainers, gym)}
${doubles
    ? `It's a double battle, with two Pokémon per side on the field at once. The opening line-up: ${pair(0)} vs ${pair(1)}.`
    : `Their lead Pokémon are about to face off first: ${rosters[0][0].name} vs ${rosters[1][0].name}.`}`;
}

async function fetchBattleIntro(trainers, rosters, fetchImpl, timeoutMs, gym, doubles = false) {
  const doFetch = fetchImpl || fetch;
  const ms = timeoutMs || 25000;
  const prompt = buildIntroPrompt(trainers, rosters, gym, doubles);
  const fetchPromise = (async () => {
    const response = await doFetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: 'claude-sonnet-4-6', max_tokens: 300, messages: [{ role: 'user', content: prompt }] }),
    });
    if (!response.ok) throw new Error(`intro fetch failed: ${response.status}`);
    const data = await response.json();
    if (!data || !Array.isArray(data.content)) return null;
    const text = data.content.filter(b => b && b.type === 'text').map(b => b.text).join('').trim();
    return text.length > 0 ? text : null;
  })();
  fetchPromise.catch(() => {});
  const timeoutPromise = new Promise(resolve => setTimeout(() => resolve(null), ms));
  return Promise.race([fetchPromise, timeoutPromise]);
}

// ===================== POST-BATTLE: MVP, GRADES, EPILOGUE =====================
// A simple point score per Pokémon from what it actually did in the fight -- rewards damage,
// landed hits, crits, KOs, successful dodges, pulling off a New Move, and evolving.
function computeBattleScore(battler) {
  const r = battler.battleRecord;
  let score = (r.damageDealt / 8) + (r.hitsLanded * 1) + (r.critsLanded * 3) + (r.koScored * 8) + (r.dodgesSucceeded * 3) + (r.finishingMovesUsed * 6);
  if (battler.hasEvolved) score += 5;
  return score;
}

function scoreToGrade(score) {
  if (score >= 35) return 'S';
  if (score >= 22) return 'A';
  if (score >= 12) return 'B';
  if (score >= 5) return 'C';
  return 'D';
}

// MVP is whichever Pokémon scored highest across BOTH teams -- it can land on the losing side
// if that Pokémon was still the standout performer.
function computeMVP(teams, trainers) {
  let best = null, bestScore = -Infinity;
  teams.forEach((team, side) => {
    team.forEach((battler, index) => {
      const score = computeBattleScore(battler);
      if (score > bestScore) { bestScore = score; best = { side, index, name: battler.name, trainerName: trainers[side].name, score }; }
    });
  });
  return best;
}

function buildStatsTable(teams, trainers, mvp) {
  return teams.map((team, side) => ({
    trainerName: trainers[side].name,
    rows: team.map((battler, index) => {
      const played = battler.everActive;
      const grade = played ? scoreToGrade(computeBattleScore(battler)) : 'DNP';
      return {
        name: battler.name, evolved: battler.hasEvolved, played,
        damageDealt: battler.battleRecord.damageDealt, damageTaken: battler.battleRecord.damageTaken,
        koScored: battler.battleRecord.koScored, grade,
        isMVP: side === mvp.side && index === mvp.index,
      };
    }),
  }));
}

// What the Gym result means for the story: badge won (and the ace the leader entrusts to a named
// challenger), or the badge defended.
function gymResultLine(trainers, winnerIdx, gym) {
  if (!gym) return '';
  const l = gym.leader, ace = GYM_ACES[l.id].name, challenger = trainers[0].name;
  const kind = opponentKind(l);
  const johto = regionOf(l).id === 'johto';
  if (kind === 'rocket') {
    if (winnerIdx === 0) return `${challenger} sent Team Rocket flying off into the sky${l.ambushAt ? `, and the road to the ${l.ambushAt.city} Gym is clear again` : ''}.`;
    if (winnerIdx === 1) return `Team Rocket got the better of ${challenger} this time, but ${challenger}'s Pokémon slipped away before they could be stolen.`;
    return `The scuffle with Team Rocket ended in a stalemate, and Team Rocket fled while they still could.`;
  }
  if (kind === 'admin' || kind === 'boss' || kind === 'legend') {
    if (winnerIdx === 0) {
      if (kind === 'admin') return `${challenger} beat ${l.title} ${l.name} ${l.placeAt}, and the trail now leads to ${l.team === 'magma' ? 'Maxie' : 'Archie'} himself.`;
      if (kind === 'boss') return `${challenger} defeated ${l.name} in the ${l.place}. The awakened ${ace} calmed down and chose ${challenger} as its new partner.`;
      return `${challenger} stood firm against Rayquaza at the top of the Sky Pillar, and the lord of the sky acknowledged them as a true Pokémon Master of Hoenn, choosing to fly at their side in other regions.`;
    }
    if (winnerIdx === 1) {
      if (kind === 'legend') return `Rayquaza proved too powerful this time, and ${challenger} retreated down the Sky Pillar to train harder.`;
      return `${l.name} won this round, and ${l.team === 'magma' ? 'Team Magma' : 'Team Aqua'}'s plan rolls on for now.`;
    }
    return kind === 'legend' ? `The battle with Rayquaza ended in a standstill, and it climbed back into the clouds.` : `The battle with ${l.name} ended in a draw, so ${challenger} will have to try again.`;
  }
  if (kind !== 'gym') {
    if (winnerIdx === 0) {
      if (kind === 'elite') return `${challenger} defeated ${l.name} of the Elite Four and moved one step closer to the Champion.`;
      if (kind === 'champion') return `${challenger} defeated ${l.name} and became the new Pokémon League Champion, finally settling their rivalry.`;
      if (kind === 'conference') return l.round === 'Final'
        ? `${challenger} beat ${l.name} in the final and won the Silver Conference.`
        : `${challenger} beat ${l.name} in the ${l.round.toLowerCase()} of the Silver Conference and moved on to the next round.`;
      return johto
        ? `${challenger} defeated Professor Oak and his ${ace} at the top of the Bell Tower, and entered the Johto Hall of Fame.`
        : `${challenger} defeated Professor Oak in the lab where their journey began, and the professor proudly entered them into the Hall of Fame.`;
    }
    if (winnerIdx === 1) {
      if (kind === 'elite') return `${l.name} of the Elite Four held firm; ${challenger} will have to come back stronger.`;
      if (kind === 'champion') return `${l.name} kept his title as Champion; ${challenger} will have to climb the Indigo Plateau again.`;
      if (kind === 'conference') return `${l.name} won the ${l.round.toLowerCase()}, and ${challenger} is out of the Silver Conference for now.`;
      return `Professor Oak won the day, smiling, and told ${challenger} there is always more to learn.`;
    }
    return `The battle with ${l.name} ended in a draw, so ${challenger} will have to try again.`;
  }
  if (winnerIdx === 0) {
    return gym.challengerIsGuest
      ? `${challenger} beat Gym Leader ${l.name} at the ${l.city} Gym.`
      : `${challenger} beat Gym ${l.id === 'tate-liza' ? 'Leaders' : 'Leader'} ${l.name} and earned the ${l.badge}. ${l.name} also entrusted ${challenger} with a ${ace} of their own, a partner for future Gym battles.`;
  }
  if (winnerIdx === 1) return `Gym Leader ${l.name} defended the ${l.badge}; ${challenger} will have to train harder and come back.`;
  return `The Gym battle at the ${l.city} Gym ended in a draw, so the ${l.badge} stays with ${l.name} for now.`;
}

function buildEpiloguePrompt(trainers, winnerIdx, mvp, teams, gym) {
  const isDraw = winnerIdx === 'draw';
  let closeness;
  if (isDraw) {
    closeness = `Both trainers' teams were completely worn down -- a full draw.`;
  } else {
    const winnerFaintedCount = teams[winnerIdx].filter(m => m.fainted).length;
    closeness = winnerFaintedCount === 0
      ? `${trainers[winnerIdx].name}'s team came through completely unscathed -- a dominant win.`
      : `${trainers[winnerIdx].name}'s team also took real losses along the way (${winnerFaintedCount} of ${teams[winnerIdx].length} Pokémon down) -- a close, hard-fought battle.`;
  }
  const matchup = isDraw
    ? `${trainers[0].name} (${trainers[0].style.name} style) and ${trainers[1].name} (${trainers[1].style.name} style) fought to a draw.`
    : `${trainers[winnerIdx].name} (${trainers[winnerIdx].style.name} style) won. ${trainers[winnerIdx === 0 ? 1 : 0].name} (${trainers[winnerIdx === 0 ? 1 : 0].style.name} style) fought hard but came up short.`;

  return `Write a short manga-style epilogue (3-4 sentences), in PAST TENSE now that the battle is over. Focus on the TRAINERS -- their reaction, what this fight meant to them, the bond with their Pokémon -- rather than replaying specific moves or damage numbers. This is the closing beat of the story, the quiet moment right after the dust settles.

${matchup}
${closeness}
${gymResultLine(trainers, winnerIdx, gym)}
The standout performer of the battle was ${mvp.name}, fighting for ${mvp.trainerName}.

Plain prose only: no markdown, no quotation marks wrapping the whole thing, nothing else in your reply but the prose itself.`;
}

function fallbackEpilogue(trainers, winnerIdx, mvp, gym) {
  const gymLine = gym ? ` ${gymResultLine(trainers, winnerIdx, gym)}` : '';
  if (winnerIdx === 'draw') {
    return `${trainers[0].name} and ${trainers[1].name} both gave everything they had, and neither backed down. A hard-fought draw, with ${mvp.name} standing out above the rest.${gymLine}`;
  }
  const winner = trainers[winnerIdx].name;
  const loser = trainers[winnerIdx === 0 ? 1 : 0].name;
  return `${winner} claimed the victory after a hard-fought battle against ${loser}. ${mvp.name} was the standout performer, carrying the fight when it mattered most.${gymLine}`;
}

async function fetchEpilogue(trainers, winnerIdx, mvp, teams, fetchImpl, timeoutMs, gym) {
  const doFetch = fetchImpl || fetch;
  const ms = timeoutMs || 25000;
  const prompt = buildEpiloguePrompt(trainers, winnerIdx, mvp, teams, gym);
  const fetchPromise = (async () => {
    const response = await doFetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: 'claude-sonnet-4-6', max_tokens: 400, messages: [{ role: 'user', content: prompt }] }),
    });
    if (!response.ok) throw new Error(`epilogue fetch failed: ${response.status}`);
    const data = await response.json();
    if (!data || !Array.isArray(data.content)) return null;
    const text = data.content.filter(b => b && b.type === 'text').map(b => b.text).join('').trim();
    return text.length > 0 ? text : null;
  })();
  fetchPromise.catch(() => {});
  const timeoutPromise = new Promise(resolve => setTimeout(() => resolve(null), ms));
  return Promise.race([fetchPromise, timeoutPromise]);
}

// ===================== TRAINER RECORDS (persisted via window.storage) =====================
// Personal (non-shared) storage, keyed by a normalized trainer name -- this is a per-account
// history of whoever has this artifact open, not a global leaderboard across all users.
const ELO_K_FACTOR = 32;
const ELO_STARTING_GRADE = 1000;

// Standard ELO update for one side. score is 1 for a win, 0.5 for a draw, 0 for a loss.
function computeEloUpdate(gradeSelf, gradeOpponent, score) {
  const expected = 1 / (1 + Math.pow(10, (gradeOpponent - gradeSelf) / 400));
  return Math.round(gradeSelf + ELO_K_FACTOR * (score - expected));
}

// ===================== STORY MODE: SKILL TREES =====================
// Every story Pokémon earns Ability Points (AP) as it levels and spends them in its branches:
//   - a TYPE branch for each of its types (Charizard gains a Flying branch when it evolves),
//   - a STYLE slot where the trainer picks one of four fighting styles (Striker, Guardian, Speedster,
//     Tactician); single-type Pokémon that aren't partners get two style slots,
//   - and, for a trainer's partner, a SIGNATURE branch of its own.
// A branch has eight tiers. Each tier offers two options and only one can be learned, so every tier
// is a real either/or. Tier six is the PEAK, reached in Kanto; tier seven (MASTER) opens at level 50,
// in Johto, and tier eight (LEGEND) at level 70, in Hoenn. Up to the peak a branch costs 23 AP and all
// eight tiers 47, so a Pokémon peaks one branch by the Indigo League and masters about two by the end.
const TIER_COST = [1, 2, 3, 4, 5, 8, 10, 14];
const TIER_LEVEL = [1, 8, 14, 20, 27, 34, 50, 70];
const TIER_NAMES = ['TIER 1', 'TIER 2', 'TIER 3', 'TIER 4', 'TIER 5', '★ PEAK', '◆ MASTER', '✦ LEGEND'];

// A node: a name, the perks it grants, and optionally a move ('A:' attack, 'C:' counter, 'D:' dodge).
function nd(name, perk = {}, move = null) {
  const m = move ? { role: { A: 'attack', C: 'counter', D: 'dodge' }[move[0]], name: move.slice(2) } : null;
  return { name, perk, move: m };
}

// ---- Type branches: one skeleton, filled in per type ----
// m1/m2/ult are attack moves, c1 a counter, d1 a dodge-strike. The named perks give each type its feel.
const TYPE_TREE_DATA = {
  Normal:   { m1: 'Headbutt', c1: 'Double Hit', m2: 'Body Slam', d1: 'Extreme Speed', ult: 'Giga Impact',
    t2: nd('Adaptable', { allDmg: 6 }), t4a: nd('Hustle', { stat: { atk: 12 } }), t4b: nd('Resilient', { dmgTaken: 10 }),
    t5: nd('Simple Strength', { stat: { hp: 6, atk: 6, def: 6, spd: 6 } }), cap: nd('Normal Prodigy', { allDmg: 15, stat: { hp: 6, atk: 6, def: 6, spd: 6 } }), leg: 'Boomburst', av: nd('Unbreakable', { stat: { hp: 12, atk: 12, def: 12, spd: 12 } }) },
  Fire:     { m1: 'Flame Wheel', c1: 'Fire Fang', m2: 'Flamethrower', d1: 'Blaze Kick', ult: 'Fire Blast',
    t2: nd('Kindling', { firstHit: 25 }), t4a: nd('Blaze', { lowHp: [{ below: 34, pct: 35, type: 'Fire' }] }), t4b: nd('Flame Body', { thorns: 12 }),
    t5: nd('Heat Haze', { dodge: 12 }), cap: nd('Inferno Soul', { typeDmg: { Fire: 25 }, ramp: { pct: 6, max: 24 } }), leg: 'Sacred Fire', av: nd('Phoenix Rite', { secondWind: { below: 30, heal: 50 }, typeDmg: { Fire: 15 } }) },
  Water:    { m1: 'Water Pulse', c1: 'Brine', m2: 'Surf', d1: 'Liquidation', ult: 'Hydro Pump',
    t2: nd('Flow', { dodge: 10 }), t4a: nd('Torrent', { lowHp: [{ below: 34, pct: 35, type: 'Water' }] }), t4b: nd('Water Veil', { typeResist: { Fire: 25, Ice: 20, Steel: 20 } }),
    t5: nd('Rain Dance', { opener: { spd: 25, atk: 10, n: 3 } }), cap: nd('Tidal Force', { typeDmg: { Water: 20 }, secondWind: { below: 35, heal: 25 } }), leg: 'Hydro Cannon', av: nd('Tidal Wave', { typeDmg: { Water: 20 }, drain: 12, dmgTaken: 8 }) },
  Electric: { m1: 'Electro Ball', c1: 'Thunder Fang', m2: 'Thunderbolt', d1: 'Wild Charge', ult: 'Thunder',
    t2: nd('Static', { thorns: 10 }), t4a: nd('Overcharge', { critChance: 8, critDmg: 30 }), t4b: nd('Motor Drive', { stat: { spd: 12 } }),
    t5: nd('Lightning Rod', { typeResist: { Electric: 40 }, dodge: 8 }), cap: nd('Storm Heart', { typeDmg: { Electric: 20 }, opener: { spd: 30, atk: 15, n: 2 } }), leg: 'Zap Cannon', av: nd('Living Storm', { opener: { spd: 40, atk: 25, n: 3 }, critChance: 12 }) },
  Grass:    { m1: 'Magical Leaf', c1: 'Giga Drain', m2: 'Leaf Blade', d1: 'Seed Bomb', ult: 'Leaf Storm',
    t2: nd('Photosynthesis', { secondWind: { below: 40, heal: 25 } }), t4a: nd('Overgrow', { lowHp: [{ below: 34, pct: 35, type: 'Grass' }] }), t4b: nd('Leech Seed', { drain: 18 }),
    t5: nd('Thick Roots', { stat: { hp: 10 }, typeResist: { Water: 20, Ground: 20, Electric: 20 } }), cap: nd('Forest Guardian', { typeDmg: { Grass: 20 }, drain: 12 }), leg: 'Frenzy Plant', av: nd('World Tree', { drain: 20, secondWind: { below: 40, heal: 35 } }) },
  Ice:      { m1: 'Ice Fang', c1: 'Avalanche', m2: 'Ice Beam', d1: 'Icicle Crash', ult: 'Blizzard',
    t2: nd('Ice Body', { dmgTaken: 8 }), t4a: nd('Frostbite', { critChance: 10 }), t4b: nd('Snow Cloak', { dodge: 15 }),
    t5: nd('Permafrost', { stat: { def: 12 } }), cap: nd('Absolute Zero', { typeDmg: { Ice: 25 }, critDmg: 30 }), leg: null, av: nd('Ice Age', { typeDmg: { Ice: 20 }, seDmg: 20, stat: { def: 10 } }) },
  Fighting: { m1: 'Drain Punch', c1: 'Brick Break', m2: 'Cross Chop', d1: 'Sacred Sword', ult: 'Superpower',
    t2: nd('Guts', { lowHp: [{ below: 50, pct: 20 }] }), t4a: nd('Iron Fist', { counterDmg: 30 }), t4b: nd('Steadfast', { vengeance: 12 }),
    t5: nd('Discipline', { stat: { atk: 10, def: 5 } }), cap: nd('Grandmaster', { typeDmg: { Fighting: 20 }, counterDmg: 25, punishDmg: 25 }), leg: 'High Jump Kick', av: nd('Iron Body', { counterDmg: 35, punishDmg: 35, stat: { atk: 10 } }) },
  Poison:   { m1: 'Poison Jab', c1: 'Venoshock', m2: 'Sludge Bomb', d1: 'Cross Poison', ult: 'Sludge Wave',
    t2: nd('Poison Point', { thorns: 12 }), t4a: nd('Toxic Build-Up', { ramp: { pct: 6, max: 30 } }), t4b: nd('Siphon', { drain: 15 }),
    t5: nd('Stench', { dodge: 10, dmgTaken: 6 }), cap: nd('Venom Lord', { typeDmg: { Poison: 20 }, ramp: { pct: 6, max: 30 } }), leg: null, av: nd('Plague', { thorns: 20, ramp: { pct: 8, max: 32 } }) },
  Ground:   { m1: 'Dig', c1: 'Stomping Tantrum', m2: 'Earth Power', d1: 'Scorching Sands', ult: 'Earthquake',
    t2: nd('Sand Veil', { dodge: 10 }), t4a: nd('Sand Force', { typeDmg: { Ground: 15, Rock: 15 } }), t4b: nd('Bedrock', { stat: { def: 12 } }),
    t5: nd('Tremor', { firstHit: 30 }), cap: nd('Tectonic', { typeDmg: { Ground: 20 }, seDmg: 20 }), leg: 'Precipice Blades', av: nd('Earthshaker', { firstHit: 50, seDmg: 20 }) },
  Flying:   { m1: 'Aerial Ace', c1: 'Dual Wingbeat', m2: 'Air Slash', d1: 'Fly', ult: 'Brave Bird',
    t2: nd('Tailwind', { stat: { spd: 8 } }), t4a: nd('Dive Bomb', { firstHit: 35 }), t4b: nd('Big Pecks', { dodge: 15 }),
    t5: nd('Gale Wings', { opener: { spd: 30, n: 2 }, punishDmg: 15 }), cap: nd('Sky Sovereign', { typeDmg: { Flying: 20 }, dodge: 15 }), leg: 'Sky Attack', av: nd('Eye of the Storm', { dodge: 25, punishDmg: 30 }) },
  Psychic:  { m1: 'Psybeam', c1: 'Psycho Cut', m2: 'Psychic', d1: 'Psyshock', ult: 'Future Sight',
    t2: nd('Foresight', { counterDmg: 15 }), t4a: nd('Mind Over Matter', { critChance: 10 }), t4b: nd('Synchronize', { thorns: 12 }),
    t5: nd('Telepathy', { dodge: 15 }), cap: nd('Psionic Storm', { typeDmg: { Psychic: 20 }, seDmg: 25 }), leg: 'Psystrike', av: nd('Third Eye', { dodge: 15, counterDmg: 30, critChance: 10 }) },
  Bug:      { m1: 'Signal Beam', c1: 'U-turn', m2: 'Bug Buzz', d1: 'X-Scissor', ult: 'Megahorn',
    t2: nd('Swarm', { lowHp: [{ below: 34, pct: 30, type: 'Bug' }] }), t4a: nd('Compound Eyes', { critChance: 10 }), t4b: nd('Shed Skin', { secondWind: { below: 40, heal: 30 } }),
    t5: nd('Hive Mind', { synergy: 30, vengeance: 8 }), cap: nd('Metamorph', { stat: { atk: 10, spd: 10 }, typeDmg: { Bug: 20 } }), leg: null, av: nd('Swarm Queen', { synergy: 40, vengeance: 15, typeDmg: { Bug: 15 } }) },
  Rock:     { m1: 'Ancient Power', c1: 'Rock Blast', m2: 'Rock Slide', d1: 'Power Gem', ult: 'Stone Edge',
    t2: nd('Sturdy', { endure: true }), t4a: nd('Rock Head', { typeDmg: { Rock: 15 }, dmgTaken: 5 }), t4b: nd('Solid Rock', { seResist: 25 }),
    t5: nd('Stone Wall', { stat: { def: 12, hp: 6 } }), cap: nd('Mountain Heart', { typeDmg: { Rock: 20 }, dmgTaken: 12 }), leg: 'Head Smash', av: nd('Living Mountain', { dmgTaken: 18, stat: { def: 12 } }) },
  Ghost:    { m1: 'Shadow Claw', c1: 'Shadow Punch', m2: 'Shadow Ball', d1: 'Phantom Force', ult: 'Poltergeist',
    t2: nd('Phantom', { afterimage: 30 }), t4a: nd('Cursed Body', { thorns: 14 }), t4b: nd('Fade', { dodge: 15 }),
    t5: nd('Haunt', { firstHit: 35 }), cap: nd('Nightmare King', { typeDmg: { Ghost: 20 }, drain: 15 }), leg: null, av: nd('Undead', { endure: true, drain: 18, typeDmg: { Ghost: 15 } }) },
  Dragon:   { m1: 'Dragon Tail', c1: 'Breaking Swipe', m2: 'Dragon Claw', d1: 'Dragon Pulse', ult: 'Outrage',
    t2: nd('Dragon Scales', { seResist: 15 }), t4a: nd("Dragon's Rage", { lowHp: [{ below: 50, pct: 25 }] }), t4b: nd('Multiscale', { dmgTaken: 12 }),
    t5: nd('Dragon Dance', { opener: { atk: 20, spd: 20, n: 2 } }), cap: nd('Dragon Ascendant', { typeDmg: { Dragon: 20 }, stat: { atk: 8, def: 8, spd: 8 } }), leg: 'Draco Meteor', av: nd('Elder Dragon', { stat: { hp: 10, atk: 10, def: 10, spd: 10 }, seResist: 20 }) },
  Dark:     { m1: 'Bite', c1: 'Sucker Punch', m2: 'Dark Pulse', d1: 'Throat Chop', ult: 'Darkest Lariat',
    t2: nd('Ambush', { firstHit: 30 }), t4a: nd('Moxie', { ramp: { pct: 8, max: 24 } }), t4b: nd('Shadow Cloak', { dodge: 12, afterimage: 15 }),
    t5: nd('Unnerve', { punishDmg: 25 }), cap: nd('Night Terror', { typeDmg: { Dark: 20 }, critChance: 10, critDmg: 25 }), leg: null, av: nd('Shadow King', { critChance: 15, critDmg: 40, firstHit: 30 }) },
  Steel:    { m1: 'Smart Strike', c1: 'Gyro Ball', m2: 'Flash Cannon', d1: 'Iron Tail', ult: 'Meteor Mash',
    t2: nd('Plating', { dmgTaken: 8 }), t4a: nd('Heavy Metal', { stat: { def: 12 } }), t4b: nd('Tough Claws', { counterDmg: 25 }),
    t5: nd('Iron Barbs', { thorns: 15 }), cap: nd('Living Fortress', { typeDmg: { Steel: 20 }, seResist: 25 }), leg: 'Gigaton Hammer', av: nd('Adamant', { dmgTaken: 20, thorns: 12 }) },
  Fairy:    { m1: 'Draining Kiss', c1: 'Draining Kiss', m2: 'Dazzling Gleam', d1: 'Play Rough', ult: 'Moonblast',
    t2: nd('Cute Charm', { thorns: 8, dodge: 5 }), t4a: nd('Pixilate', { allDmg: 10 }), t4b: nd('Wish', { secondWind: { below: 45, heal: 30 } }),
    t5: nd('Misty Veil', { seResist: 20, dmgTaken: 5 }), cap: nd('Moonlit Heart', { typeDmg: { Fairy: 25 }, drain: 12 }), leg: 'Spirit Break', av: nd('Fairy Ring', { secondWind: { below: 45, heal: 40 }, drain: 12, seResist: 15 }) },
};

function typeBranch(type) {
  const d = TYPE_TREE_DATA[type];
  const ultBonus = type === 'Fairy' || type === 'Grass' ? 18 : 10;
  return {
    id: `type:${type}`, kind: 'type', type, name: `${type} Path`, color: TYPE_COLORS[type],
    tiers: [
      [nd(d.m1, {}, `A:${d.m1}`), nd(`${type} Focus`, { typeDmg: { [type]: 12 } })],
      [nd(d.c1, { counterDmg: 10 }, `C:${d.c1}`), d.t2],
      [nd(d.m2, {}, `A:${d.m2}`), nd(`${type} Mastery`, { typeDmg: { [type]: 15 }, critChance: 4 })],
      [d.t4a, d.t4b],
      [nd(d.d1, { punishDmg: 15 }, `D:${d.d1}`), d.t5],
      [nd(`${d.ult}`, { typeDmg: { [type]: ultBonus } }, `A:${d.ult}`), d.cap],
      [nd(`${type} Virtuoso`, { typeDmg: { [type]: 15 }, critChance: 5, critDmg: 15 }), nd(`${type} Bulwark`, { typeResist: weaknessResist(type, 25), stat: { hp: 8 } })],
      [d.leg ? nd(d.leg, { typeDmg: { [type]: 10 } }, `A:${d.leg}`) : nd(`${type} Ascendant`, { typeDmg: { [type]: 25 }, seDmg: 15 }), d.av],
    ],
  };
}
// The types that hit `type` super-effectively, each resisted by `pct`.
function weaknessResist(type, pct) {
  const out = {};
  for (const t of Object.keys(TYPE_CHART)) if (getEffectiveness(t, [type]) > 1) out[t] = pct;
  return out;
}

// ---- Fighting styles: any Pokémon can take any style ----
const STYLE_BRANCHES = {
  striker: { id: 'style:striker', kind: 'style', name: 'Striker', color: '#E0533D', blurb: 'Hit first, hit hardest.',
    tiers: [
      [nd('Sharp Claws', { critChance: 5 }), nd('Power Up', { stat: { atk: 6 } })],
      [nd('Grit', { lowHp: [{ below: 50, pct: 20 }] }), nd('First Strike', { firstHit: 25 })],
      [nd('Momentum', { ramp: { pct: 5, max: 20 } }), nd('Brute Force', { allDmg: 10 })],
      [nd('Killer Instinct', { critChance: 5, critDmg: 40 }), nd('Reckless', { allDmg: 18, dmgTaken: -10 })],
      [nd('Vengeful', { vengeance: 12 }), nd('Overpower', { stat: { atk: 12 } })],
      [nd('Apex Predator', { allDmg: 15, critChance: 10 }), nd('Last Stand', { lastStand: 25, lastStandDmg: 25, endure: true })],
      [nd('Execution', { seDmg: 20, critDmg: 20 }), nd('Berserker', { allDmg: 20, dmgTaken: -12 })],
      [nd('Unstoppable Force', { allDmg: 20, ramp: { pct: 6, max: 30 } }), nd('Final Form', { lastStand: 40, lastStandDmg: 40 })],
    ] },
  guardian: { id: 'style:guardian', kind: 'style', name: 'Guardian', color: '#4F8FC0', blurb: 'Outlast anything.',
    tiers: [
      [nd('Tough Hide', { stat: { def: 8 } }), nd('Big Heart', { stat: { hp: 8 } })],
      [nd('Hold On', { endure: true }), nd('Brace', { dmgTaken: 8 })],
      [nd('Second Wind', { secondWind: { below: 35, heal: 25 } }), nd('Spiked Guard', { thorns: 12 })],
      [nd('Bulwark', { seResist: 25 }), nd('Leech', { drain: 15 })],
      [nd('Iron Will', { stat: { def: 12, hp: 6 } }), nd('Counterweight', { counterDmg: 30 })],
      [nd('Fortress', { dmgTaken: 18, stat: { hp: 10 } }), nd('Phoenix Heart', { secondWind: { below: 40, heal: 45 }, drain: 10 })],
      [nd('Aegis', { dmgTaken: 12, seResist: 15 }), nd('Regenerator', { secondWind: { below: 50, heal: 30 }, drain: 10 })],
      [nd('Immovable Object', { dmgTaken: 18, thorns: 15, stat: { hp: 10 } }), nd('Undying', { endure: true, secondWind: { below: 35, heal: 60 } })],
    ] },
  speedster: { id: 'style:speedster', kind: 'style', name: 'Speedster', color: '#E8C93A', blurb: 'Never be where the hit lands.',
    tiers: [
      [nd('Quick Feet', { stat: { spd: 8 } }), nd('Evasive', { dodge: 10 })],
      [nd('Afterimage', { afterimage: 30 }), nd('Hit & Run', { punishDmg: 25 })],
      [nd('Tailwind Start', { opener: { spd: 25, atk: 10, n: 2 } }), nd('Agility', { stat: { spd: 12 } })],
      [nd('Blur', { dodge: 15 }), nd('Pressure Point', { critChance: 8, punishDmg: 15 })],
      [nd('Slipstream', { dodge: 10, afterimage: 20 }), nd('Lightning Reflexes', { counterDmg: 20, punishDmg: 20 })],
      [nd('Phantom Step', { dodge: 25, punishDmg: 30 }), nd('Sonic Boom', { firstHit: 40, opener: { spd: 40, atk: 20, n: 3 } })],
      [nd('Ghost Step', { dodge: 20, afterimage: 25 }), nd('Flash Strike', { firstHit: 40, punishDmg: 25 })],
      [nd('Speed of Sound', { stat: { spd: 20 }, dodge: 15, punishDmg: 25 }), nd('Blitz', { opener: { spd: 50, atk: 30, n: 3 }, critChance: 10 })],
    ] },
  tactician: { id: 'style:tactician', kind: 'style', name: 'Tactician', color: '#9C6BD6', blurb: 'Read the battle, win the battle.',
    tiers: [
      [nd('Quick Study', { newMove: 10 }), nd("Trainer's Pet", { xp: 15 })],
      [nd('Read the Field', { counterDmg: 20 }), nd('Team Player', { synergy: 20 })],
      [nd('Exploit', { seDmg: 20 }), nd('Battle Plan', { opener: { atk: 15, def: 15, n: 2 } })],
      [nd('Adaptive Armor', { seResist: 20 }), nd('Momentum Shift', { vengeance: 10 })],
      [nd('Mastermind', { newMove: 20, critChance: 5 }), nd('Field General', { synergy: 30, allDmg: 5 })],
      [nd('Checkmate', { seDmg: 35, critDmg: 30 }), nd('Perfect Read', { counterDmg: 40, dodge: 15, punishDmg: 25 })],
      [nd('Grand Plan', { seDmg: 25, seResist: 20 }), nd('Synergist', { synergy: 50, newMove: 20 })],
      [nd('Foresight Mastery', { counterDmg: 40, punishDmg: 40, dodge: 10 }), nd('Mind Game', { critChance: 15, critDmg: 40, newMove: 20 })],
    ] },
};
const STYLE_IDS = ['striker', 'guardian', 'speedster', 'tactician'];

// ---- Signature branches: one per partner ----
// [best-fit style, branch name, blurb, six tiers of [option A, option B]]
const SIGNATURE_TREES = {
  Bulbasaur: ['guardian', 'Bulb Garden', 'A stubborn protector that draws strength from the sun.', [
    [nd('Leech Seed', { drain: 12 }), nd('Stubborn Streak', { stat: { def: 8, hp: 6 } })],
    [nd('Seed Barrage', {}, 'C:Seed Bomb'), nd('Peacekeeper', { dmgTaken: 8, thorns: 6 })],
    [nd('Sunny Day', { opener: { atk: 20, n: 3 }, typeDmg: { Grass: 10 } }), nd('Big Brother', { vengeance: 10, synergy: 20 })],
    [nd('Petal Storm', {}, 'A:Petal Blizzard'), nd('Deep Roots', { secondWind: { below: 40, heal: 30 } })],
    [nd('Solar Charge', { typeDmg: { Grass: 15 }, critChance: 6 }), nd('Garden Guardian', { seResist: 20, stat: { def: 8 } })],
    [nd('Solar Beam', { typeDmg: { Grass: 20 }, firstHit: 30 }, 'A:Solar Beam'), nd('Full Bloom', { stat: { hp: 12, atk: 12, def: 12, spd: 12 } })],
    [nd('Frenzy Plant', { typeDmg: { Grass: 10 } }, 'A:Frenzy Plant'), nd('Hidden Village', { synergy: 30, vengeance: 10, stat: { def: 8 } })],
    [nd('Ancient Grove', { typeDmg: { Grass: 25 }, drain: 15 }), nd('Stubborn Heart', { stat: { hp: 10, atk: 10, def: 10, spd: 10 }, endure: true })],
  ]],
  Charmander: ['striker', 'Tail Flame', 'Its tail flame burns brighter the harder the battle gets.', [
    [nd('Tail Flame', { lowHp: [{ below: 50, pct: 20, type: 'Fire' }] }), nd('Scrappy', { firstHit: 20 })],
    [nd('Dragon Breath', {}, 'C:Dragon Breath'), nd('Smokescreen', { dodge: 12 })],
    [nd('Heavy Landing', { punishDmg: 10 }, 'D:Heat Crash'), nd('Unruly Power', { allDmg: 12, dmgTaken: -8 })],
    [nd('Blaze', { lowHp: [{ below: 34, pct: 35, type: 'Fire' }] }), nd('Sky Brawler', { stat: { spd: 10 }, typeDmg: { Flying: 15 } })],
    [nd('Flare Rush', {}, 'A:Flare Blitz'), nd('Raging Spirit', { ramp: { pct: 6, max: 30 } })],
    [nd('Blast Burn', { typeDmg: { Fire: 15 } }, 'A:Blast Burn'), nd("Champion's Flame", { critChance: 10, critDmg: 40, lowHp: [{ below: 50, pct: 15 }] })],
    [nd('Overheat', { typeDmg: { Fire: 10 } }, 'A:Overheat'), nd('Wing Attack Ace', { typeDmg: { Flying: 15 } }, 'A:Air Slash')],
    [nd("Charizard's Pride", { typeDmg: { Fire: 25 }, critChance: 10 }), nd("Champion's Blaze", { lowHp: [{ below: 50, pct: 30, type: 'Fire' }], endure: true, stat: { atk: 10 } })],
  ]],
  Squirtle: ['guardian', 'Squirtle Squad', 'Shades on, shell up, squad ready.', [
    [nd('Withdraw', { dmgTaken: 8 }), nd('Squad Leader', { synergy: 20, firstHit: 15 })],
    [nd('Rapid Spin Guard', { counterDmg: 20 }), nd('Bubble Barrage', {}, 'A:Bubble Beam')],
    [nd('Shell Shock', { thorns: 12 }), nd('Cool Shades', { dodge: 12, critChance: 5 })],
    [nd('Skull Bash', {}, 'A:Skull Bash'), nd('Torrent', { lowHp: [{ below: 34, pct: 35, type: 'Water' }] })],
    [nd('Iron Defense', { stat: { def: 12, hp: 6 } }), nd('Shell Armor', { typeResist: { Grass: 25, Electric: 25 } })],
    [nd('Hydro Cannon', { typeDmg: { Water: 15 } }, 'A:Hydro Cannon'), nd('Fortress Shell', { dmgTaken: 15, counterDmg: 30 })],
    [nd('Hydro Pump', { typeDmg: { Water: 10 } }, 'A:Hydro Pump'), nd('Squad Spirit', { synergy: 30, seResist: 15 })],
    [nd('Rapid Spin Master', { counterDmg: 40, dodge: 10 }), nd('Shell Fortress', { dmgTaken: 20, thorns: 12 })],
  ]],
  Chikorita: ['guardian', 'Leaf Ribbon', 'Affectionate, loyal, and much tougher than it looks.', [
    [nd('Sweet Scent', { drain: 10 }), nd('Leaf Guard', { seResist: 15 })],
    [nd('Big Hug', { counterDmg: 15 }, 'C:Body Slam'), nd('Aromatherapy', { secondWind: { below: 40, heal: 25 } })],
    [nd('Leaf Tornado', {}, 'A:Leaf Tornado'), nd('Devotion', { vengeance: 10, synergy: 15 })],
    [nd('Reflect', { dmgTaken: 12 }), nd('Overgrow', { lowHp: [{ below: 34, pct: 35, type: 'Grass' }] })],
    [nd('Body Slam Rush', { counterDmg: 25, punishDmg: 15 }), nd('Power Gem', { stat: { hp: 5, atk: 5, def: 5, spd: 5 } }, 'D:Power Gem')],
    [nd('Petal Dance', { typeDmg: { Grass: 15 } }, 'A:Petal Dance'), nd('Heart of the Meadow', { secondWind: { below: 50, heal: 40 }, drain: 12 })],
    [nd('Solar Beam', { firstHit: 20 }, 'A:Solar Beam'), nd('Aroma Heal', { secondWind: { below: 50, heal: 40 } })],
    [nd('Meadow Queen', { typeDmg: { Grass: 25 }, drain: 12 }), nd('Devoted Heart', { stat: { hp: 15, def: 10 }, vengeance: 10 })],
  ]],
  Cyndaquil: ['speedster', 'Back Flames', 'Shy at first, until the flames on its back roar to life.', [
    [nd('Smokescreen', { dodge: 12 }), nd('Spark Up', { firstHit: 25, typeDmg: { Fire: 5 } })],
    [nd('Flame Burst', { opener: { spd: 15, n: 2 } }, 'C:Flame Burst'), nd('Shy Spark', { lowHp: [{ below: 60, pct: 15, type: 'Fire' }] })],
    [nd('Flame Wheel', {}, 'A:Flame Wheel'), nd('Quick Draw', { counterDmg: 15, punishDmg: 15 })],
    [nd('Lava Plume', { thorns: 8 }, 'D:Lava Plume'), nd('Blaze', { lowHp: [{ below: 34, pct: 35, type: 'Fire' }] })],
    [nd('Burning Back', { ramp: { pct: 7, max: 28 } }), nd('Heat Shimmer', { afterimage: 30, dodge: 8 })],
    [nd('Eruption', { firstHit: 40 }, 'A:Eruption'), nd('Volcanic Spirit', { typeDmg: { Fire: 25 }, secondWind: { below: 35, heal: 25 } })],
    [nd('Blast Burn', { typeDmg: { Fire: 10 } }, 'A:Blast Burn'), nd('Flame Veil', { afterimage: 30, typeResist: { Water: 25 } })],
    [nd('Volcano Heart', { typeDmg: { Fire: 25 }, ramp: { pct: 8, max: 32 } }), nd('Blazing Wheel', { opener: { spd: 40, atk: 25, n: 3 }, dodge: 10 })],
  ]],
  Totodile: ['striker', 'Happy Jaws', 'Dances into battle and bites anything that moves.', [
    [nd('Scary Face', { dodge: 8, firstHit: 15 }), nd('Happy Dance', { stat: { spd: 8 }, newMove: 10 })],
    [nd('Crunch Time', {}, 'C:Crunch'), nd('Jaw Lock', { drain: 10 })],
    [nd('Aqua Tail', {}, 'A:Aqua Tail'), nd('Sheer Force', { allDmg: 12 })],
    [nd('Torrent', { lowHp: [{ below: 34, pct: 35, type: 'Water' }] }), nd('Dance Fever', { ramp: { pct: 6, max: 24 } })],
    [nd('Icicle Fangs', { seDmg: 15 }, 'D:Icicle Crash'), nd('Thick Hide', { dmgTaken: 10, stat: { hp: 6 } })],
    [nd('Wave Crash', { typeDmg: { Water: 10 } }, 'A:Wave Crash'), nd('Jaws of the Deep', { critChance: 10, critDmg: 35, drain: 8 })],
    [nd('Hydro Cannon', { typeDmg: { Water: 10 } }, 'A:Hydro Cannon'), nd('Chomp Combo', { ramp: { pct: 8, max: 32 } })],
    [nd('Feral Jaws', { critChance: 12, critDmg: 40 }), nd('River King', { typeDmg: { Water: 25 }, dmgTaken: 10 })],
  ]],
  Treecko: ['speedster', 'Twig Blade', 'Cool under pressure, with a twig between its teeth.', [
    [nd('Cool Head', { critChance: 6 }), nd('Agile Climber', { dodge: 12 })],
    [nd('Bullet Barrage', { counterDmg: 10 }, 'C:Seed Bomb'), nd('Unbreakable Focus', { seResist: 15, endure: true })],
    [nd('Leaf Blade', {}, 'A:Leaf Blade'), nd('Pursuit Hunter', { punishDmg: 25, critChance: 5 })],
    [nd('Overgrow', { lowHp: [{ below: 34, pct: 35, type: 'Grass' }] }), nd('Blur Step', { dodge: 15, afterimage: 20 })],
    [nd('Dragon Edge', { punishDmg: 10 }, 'D:Dragon Claw'), nd('Forest Training', { stat: { atk: 8, spd: 8 } })],
    [nd('Leaf Storm', { critChance: 8 }, 'A:Leaf Storm'), nd('Forest Ace', { opener: { atk: 30, spd: 30, n: 2 }, firstHit: 30 })],
    [nd('Frenzy Plant', { typeDmg: { Grass: 10 } }, 'A:Frenzy Plant'), nd('Leaf Dance', { dodge: 20 })],
    [nd('Sceptile Edge', { critChance: 15, punishDmg: 30 }), nd('Forest Lord', { typeDmg: { Grass: 20, Dragon: 15 }, stat: { spd: 10 } })],
  ]],
  Torchic: ['striker', 'Fighting Spirit', 'A blazing heart that never stops kicking.', [
    [nd('Focus Energy', { critChance: 8 }), nd('Speed Boost', { stat: { spd: 10 } })],
    [nd('Drain Punch', { counterDmg: 10 }, 'C:Drain Punch'), nd('Fiery Will', { lowHp: [{ below: 50, pct: 20 }] })],
    [nd('Blaze Kick', {}, 'A:Blaze Kick'), nd('Bulk Up', { stat: { atk: 8, def: 8 } })],
    [nd('Blaze', { lowHp: [{ below: 34, pct: 35, type: 'Fire' }] }), nd('Sky Uppercut', { punishDmg: 15 }, 'A:Sky Uppercut')],
    [nd('Combo Fighter', { ramp: { pct: 7, max: 28 } }), nd('Iron Will', { endure: true, seResist: 10 })],
    [nd('Inferno Kick', { typeDmg: { Fire: 10, Fighting: 10 } }, 'A:High Jump Kick'), nd('Blazing Speed', { opener: { spd: 35, atk: 25, n: 3 }, critChance: 8 })],
    [nd('Brave Bird', {}, 'A:Brave Bird'), nd('Blaze Fist', { counterDmg: 30, typeDmg: { Fighting: 15 } })],
    [nd('Blaziken Blitz', { typeDmg: { Fire: 20, Fighting: 20 }, firstHit: 30 }), nd('Speed Boost Max', { stat: { spd: 20 }, ramp: { pct: 6, max: 30 } })],
  ]],
  Mudkip: ['guardian', 'Fin Radar', 'The fin on its head senses trouble before it arrives.', [
    [nd('Fin Radar', { dodge: 12 }), nd('Mud Bomb', { counterDmg: 10 }, 'C:Mud Bomb')],
    [nd('Sturdy Body', { stat: { hp: 10 } }), nd('Water Pulse', {}, 'A:Water Pulse')],
    [nd('Damp Shield', { typeResist: { Fire: 25, Electric: 30 } }), nd('Muddy Surge', { punishDmg: 10, typeDmg: { Ground: 10 } })],
    [nd('Torrent', { lowHp: [{ below: 34, pct: 35, type: 'Water' }] }), nd('Swamp Stance', { dmgTaken: 12 })],
    [nd('Mud Bomb Volley', { seDmg: 20 }), nd('Brine Tough', { secondWind: { below: 40, heal: 30 } })],
    [nd('Hammer Arm', { allDmg: 10 }, 'A:Hammer Arm'), nd('Tidal Bulwark', { dmgTaken: 15, thorns: 12, stat: { hp: 8 } })],
    [nd('Earthquake', { typeDmg: { Ground: 10 } }, 'A:Earthquake'), nd('Swamp Guard', { typeResist: { Grass: 40 }, dmgTaken: 8 })],
    [nd('Mega Muscle', { stat: { atk: 12, def: 12 }, allDmg: 10 }), nd('Tidal Titan', { typeDmg: { Water: 20, Ground: 20 }, secondWind: { below: 40, heal: 30 } })],
  ]],
  Pikachu: ['speedster', 'Stormchaser', 'Small, stubborn, and charged with lightning.', [
    [nd('Quick Attack Ace', { firstHit: 20, punishDmg: 10 }), nd('Cheek Pouch', { secondWind: { below: 35, heal: 20 } })],
    [nd('Grit', { lowHp: [{ below: 50, pct: 25 }] }), nd('Iron Tail', { punishDmg: 10 }, 'D:Iron Tail')],
    [nd('Agility', { stat: { spd: 12 }, dodge: 6 }), nd('Static', { thorns: 12 })],
    [nd('Electro Ball', { typeDmg: { Electric: 10 } }, 'A:Electro Ball'), nd('Small but Mighty', { endure: true, lowHp: [{ below: 25, pct: 25 }] })],
    [nd('Volt Charge', { opener: { atk: 25, spd: 25, n: 2 } }), nd('Counter Shield', { counterDmg: 25, afterimage: 25 })],
    [nd('Volt Tackle', { allDmg: 10 }, 'A:Volt Tackle'), nd('Thunder Armor', { critChance: 10, dmgTaken: 10, typeDmg: { Electric: 15 } })],
    [nd('Thunder', { typeDmg: { Electric: 10 } }, 'A:Thunder'), nd('Iron Tail Master', { punishDmg: 30, critChance: 8 })],
    [nd('Gigavolt', { typeDmg: { Electric: 30 }, critDmg: 30 }), nd('Partner Power', { stat: { hp: 12, atk: 12, def: 12, spd: 12 }, endure: true })],
  ]],
  Eevee: ['tactician', 'Evolution Path', 'Endless potential, and every path is open.', [
    [nd('Adaptability', { allDmg: 8 }), nd('Run Away', { dodge: 12 })],
    [nd('Take Down', {}, 'C:Take Down'), nd('Helping Hand', { synergy: 25, vengeance: 6 })],
    [nd('Shadow Ball', {}, 'A:Shadow Ball'), nd('Anticipation', { seResist: 20 })],
    [nd('Double-Edge', {}, 'A:Double Edge'), nd('Versatile', { stat: { hp: 6, atk: 6, def: 6, spd: 6 } })],
    [nd('Wish', { secondWind: { below: 45, heal: 30 } }), nd('Trump Card', { critChance: 8, critDmg: 30 })],
    [nd('Last Resort', { typeDmg: { Normal: 15 } }, 'A:Last Resort'), nd('Evolution Mastery', { stat: { hp: 10, atk: 10, def: 10, spd: 10 }, allDmg: 10 })],
    [nd('Adaptive Evolution', { allDmg: 15 }), nd('Eevee Spirit', { secondWind: { below: 45, heal: 35 }, seResist: 15 })],
    [nd('Evolution Apex', { stat: { hp: 12, atk: 12, def: 12, spd: 12 } }), nd('Shining Bond', { critChance: 12, vengeance: 12 })],
  ]],
  Growlithe: ['striker', 'Loyal Guard', 'A brave police partner that never leaves your side.', [
    [nd('Intimidate', { dmgTaken: 8 }), nd('Scent Tracker', { critChance: 6 })],
    [nd('Playful Pounce', {}, 'C:Play Rough'), nd('Loyal', { vengeance: 12 })],
    [nd('Flame Wheel', {}, 'A:Flame Wheel'), nd('Guard Dog', { thorns: 10, stat: { def: 8 } })],
    [nd('Flash Fire', { typeResist: { Fire: 50 }, typeDmg: { Fire: 10 } }), nd('Justified', { counterDmg: 25 })],
    [nd('Wild Charge', { punishDmg: 10 }, 'D:Wild Charge'), nd('Protector', { seResist: 20, stat: { hp: 6 } })],
    [nd('Extreme Speed', { firstHit: 40, opener: { spd: 20, n: 2 } }, 'A:Extreme Speed'), nd('Legendary Hound', { stat: { atk: 10, spd: 10 }, typeDmg: { Fire: 20 } })],
    [nd('Flare Blitz', { typeDmg: { Fire: 10 } }, 'A:Flare Blitz'), nd('Police Training', { counterDmg: 30, firstHit: 20 })],
    [nd('Legendary Pup', { stat: { atk: 12, spd: 12 }, typeDmg: { Fire: 15 } }), nd('Loyal Guardian', { endure: true, vengeance: 15, dmgTaken: 10 })],
  ]],
  Vulpix: ['tactician', 'Six Tails', 'Graceful flames and bewitching illusions.', [
    [nd('Will-O-Wisp', { thorns: 10 }), nd('Confuse Ray', { dodge: 12 })],
    [nd('Extrasensory', {}, 'C:Extrasensory'), nd('Flash Fire', { typeResist: { Fire: 40 } })],
    [nd('Fire Spin Snare', { ramp: { pct: 6, max: 24 } }), nd('Hypnotic Tails', { afterimage: 25 })],
    [nd('Mystical Fire', {}, 'A:Mystical Fire'), nd('Grudge', { vengeance: 12 })],
    [nd('Nasty Plot', { opener: { atk: 30, n: 2 } }), nd('Fox Fire Veil', { seResist: 20, dmgTaken: 5 })],
    [nd('Fiery Dance', { typeDmg: { Fire: 15 }, critChance: 6 }, 'A:Fiery Dance'), nd('Nine Tails', { drain: 12, dodge: 15, typeDmg: { Fire: 10 } })],
    [nd('Heat Wave', { typeDmg: { Fire: 10 } }, 'A:Heat Wave'), nd('Illusion', { dodge: 20, afterimage: 20 })],
    [nd('Thousand-Year Curse', { thorns: 20, drain: 15 }), nd('Ninefold Flame', { typeDmg: { Fire: 25 }, critChance: 10 })],
  ]],
  Abra: ['tactician', "Mind's Eye", 'It sees the attack coming before it is thrown.', [
    [nd('Teleport', { dodge: 15 }), nd('Focus', { critChance: 6 })],
    [nd('Reflect', { dmgTaken: 8 }), nd('Psycho Cut', {}, 'C:Psycho Cut')],
    [nd('Calm Mind', { opener: { atk: 20, def: 15, n: 3 } }), nd('Magic Guard', { seResist: 15, endure: true })],
    [nd('Psyshock', {}, 'A:Psyshock'), nd('Synchronize', { thorns: 12 })],
    [nd('Recover', { secondWind: { below: 40, heal: 35 } }), nd('Mind Reader', { counterDmg: 20, punishDmg: 20 })],
    [nd('Future Sight', { typeDmg: { Psychic: 15 } }, 'A:Future Sight'), nd('Spoon Mastery', { critChance: 12, critDmg: 40 })],
    [nd('Psystrike', {}, 'A:Psystrike'), nd('Barrier', { dmgTaken: 15, seResist: 15 })],
    [nd('Mind Crush', { typeDmg: { Psychic: 25 }, seDmg: 25 }), nd('Precognition', { dodge: 25, counterDmg: 30 })],
  ]],
  Gastly: ['speedster', 'Phantom Prankster', 'A joker in the dark, and a terror when it stops joking.', [
    [nd('Prankster', { firstHit: 25 }), nd('Levitate', { typeResist: { Ground: 50 } })],
    [nd('Shadow Punch', {}, 'C:Shadow Punch'), nd('Curse', { thorns: 12 })],
    [nd('Sludge Bomb', {}, 'A:Sludge Bomb'), nd('Fade Out', { afterimage: 30, dodge: 6 })],
    [nd('Hypnosis', { dodge: 15 }), nd('Destiny Bond', { thorns: 15 })],
    [nd('Mean Look', { counterDmg: 20, punishDmg: 20 }), nd('Cursed Body', { drain: 12 })],
    [nd('Dream Eater', { drain: 15 }, 'A:Dream Eater'), nd("Gengar's Grin", { critChance: 10, firstHit: 40, dodge: 10 })],
    [nd('Poltergeist', {}, 'A:Poltergeist'), nd('Shadow Tag', { punishDmg: 30, dodge: 10 })],
    [nd('Nightmare', { typeDmg: { Ghost: 20, Poison: 15 }, drain: 15 }), nd('Haunting', { firstHit: 50, critChance: 12 })],
  ]],
  Dratini: ['striker', "Dragon's Legend", 'The legend of the Safari Zone, growing into a gentle giant.', [
    [nd('Shed Skin', { secondWind: { below: 40, heal: 20 } }), nd('Dragon Dance', { opener: { atk: 15, spd: 15, n: 2 } })],
    [nd('Dragon Tail', {}, 'C:Dragon Tail'), nd('Marvel Scale', { dmgTaken: 8, stat: { hp: 6 } })],
    [nd('Thunder Wave', { thorns: 10, dodge: 6 }), nd('Safari Legend', { xp: 20, newMove: 10 })],
    [nd('Extreme Speed', {}, 'A:Extreme Speed'), nd('Multiscale', { dmgTaken: 12 })],
    [nd('Hurricane Wings', { punishDmg: 10 }, 'D:Hurricane'), nd('Inner Focus', { seResist: 20, endure: true })],
    [nd('Draco Meteor', { typeDmg: { Dragon: 15 } }, 'A:Draco Meteor'), nd('Gentle Giant', { stat: { hp: 10, atk: 10, def: 10, spd: 10 }, drain: 8 })],
    [nd('Outrage', {}, 'A:Outrage'), nd('Dragon Aura', { seResist: 20, stat: { hp: 10 } })],
    [nd('Dragon Ascension', { typeDmg: { Dragon: 25 }, stat: { atk: 10, spd: 10 } }), nd('Ocean Guardian', { secondWind: { below: 40, heal: 45 }, dmgTaken: 12 })],
  ]],
  Larvitar: ['guardian', 'Mountain Heart', 'Born deep in the mountain, it eats its way to the top.', [
    [nd('Sand Stream', { dodge: 10, thorns: 5 }), nd('Rock Head', { stat: { def: 8 } })],
    [nd('Crunch', {}, 'C:Crunch'), nd('Guts', { lowHp: [{ below: 50, pct: 20 }] })],
    [nd('Rock Slide', {}, 'A:Rock Slide'), nd('Tantrum', { ramp: { pct: 6, max: 30 } })],
    [nd('Unnerve', { firstHit: 25, critChance: 6 }), nd('Sandstorm Shield', { seResist: 20, dmgTaken: 6 })],
    [nd('Dark Pulse', { punishDmg: 10 }, 'D:Dark Pulse'), nd('Bedrock', { stat: { hp: 8, def: 10 } })],
    [nd('Rock Wrecker', { allDmg: 10 }, 'A:Rock Wrecker'), nd("Tyrant's Roar", { stat: { atk: 12, def: 12 }, thorns: 10 })],
    [nd('Stone Edge', {}, 'A:Stone Edge'), nd('Sand Armor', { dmgTaken: 15, thorns: 10 })],
    [nd('Mountain Breaker', { typeDmg: { Rock: 20, Dark: 15 }, seDmg: 20 }), nd('Tyrant', { stat: { hp: 12, atk: 12, def: 12, spd: 12 }, vengeance: 10 })],
  ]],
  Gible: ['striker', 'Land Shark', 'It bites everything, and one day it will fly.', [
    [nd('Bite Everything', { drain: 10 }), nd('Rough Skin', { thorns: 12 })],
    [nd('Sand Veil', { dodge: 12 }), nd('Dig', { counterDmg: 10 }, 'C:Dig')],
    [nd('Dragon Claw', {}, 'A:Dragon Claw'), nd('Sand Force', { typeDmg: { Ground: 12, Rock: 12 } })],
    [nd('Draco Practice', { critChance: 10, critDmg: 25 }), nd('Rough Hide', { dmgTaken: 10 })],
    [nd('Dragon Rush', { punishDmg: 10 }, 'D:Dragon Rush'), nd('Speed Climb', { stat: { spd: 12 }, opener: { spd: 20, n: 2 } })],
    [nd('Draco Meteor', { typeDmg: { Dragon: 15 } }, 'A:Draco Meteor'), nd('Land Shark', { critChance: 10, ramp: { pct: 8, max: 32 }, stat: { atk: 8 } })],
    [nd('Earthquake', {}, 'A:Earthquake'), nd('Rough Scales', { thorns: 18 })],
    [nd('Sand Shark', { critChance: 15, critDmg: 35, dodge: 10 }), nd('Draco Master', { typeDmg: { Dragon: 20, Ground: 20 } })],
  ]],
  Ralts: ['tactician', 'Feeling Horn', 'It feels its trainer’s heart, and fights to protect it.', [
    [nd('Empathy', { vengeance: 10 }), nd('Teleport', { dodge: 12 })],
    [nd('Draining Kiss', { drain: 6 }, 'A:Draining Kiss'), nd('Trace', { newMove: 15, seResist: 10 })],
    [nd('Calm Mind', { opener: { atk: 20, def: 15, n: 3 } }), nd('Magical Leaf', { counterDmg: 15 }, 'C:Magical Leaf')],
    [nd('Moonblast', {}, 'A:Moonblast'), nd("Protector's Vow", { endure: true, dmgTaken: 8 })],
    [nd('Psychic', { punishDmg: 10 }, 'D:Psychic'), nd('Healing Wish', { secondWind: { below: 45, heal: 35 } })],
    [nd('Moonlit Blade', { allDmg: 12, critChance: 8 }, 'A:Sacred Sword'), nd("Guardian's Embrace", { stat: { hp: 12, def: 12 }, drain: 12, thorns: 8 })],
    [nd('Future Sight', {}, 'A:Future Sight'), nd('Protect', { dmgTaken: 15, endure: true })],
    [nd('Moonlight Bond', { typeDmg: { Psychic: 20, Fairy: 20 }, drain: 10 }), nd('Guardian Angel', { secondWind: { below: 50, heal: 50 }, seResist: 20 })],
  ]],
  Riolu: ['speedster', 'Aura Sense', 'It reads the aura of everything around it.', [
    [nd('Aura Sense', { dodge: 10, critChance: 5 }), nd('Inner Focus', { seResist: 15 })],
    [nd('Drain Punch', {}, 'C:Drain Punch'), nd('Steadfast', { lowHp: [{ below: 50, pct: 20 }] })],
    [nd('Bone Club', {}, 'A:Bone Club'), nd('Justified', { counterDmg: 20 })],
    [nd('Steel Aura', {}, 'A:Flash Cannon'), nd('Bulk Up', { stat: { atk: 10, def: 8 } })],
    [nd('Swords Dance', { opener: { atk: 30, n: 2 } }), nd('Aura Shield', { dmgTaken: 10, afterimage: 20 })],
    [nd('Aura Sphere', { typeDmg: { Fighting: 15 }, critChance: 6 }, 'A:Focus Blast'), nd('Aura Mastery', { critChance: 10, counterDmg: 25, punishDmg: 25, dodge: 10 })],
    [nd('Meteor Mash', {}, 'A:Meteor Mash'), nd('Aura Guard', { dmgTaken: 12, counterDmg: 25 })],
    [nd('Aura Storm', { typeDmg: { Fighting: 20, Steel: 20 }, critChance: 10 }), nd('Aura Master', { dodge: 20, punishDmg: 35 })],
  ]],
  Magikarp: ['striker', 'Splash to Glory', 'Laughed at by everyone. Not for long.', [
    [nd('Splash', { dodge: 15 }), nd('Flail', { lowHp: [{ below: 34, pct: 40 }] })],
    [nd('Determination', { endure: true }), nd('Bounce Back', { secondWind: { below: 35, heal: 25 } })],
    [nd('Swift Swim', { stat: { spd: 12 } }), nd('Rattled', { vengeance: 12 })],
    [nd('Dragon Dance', { opener: { atk: 25, spd: 25, n: 2 } }), nd('Intimidate', { dmgTaken: 10 })],
    [nd('Moxie', { ramp: { pct: 8, max: 32 } }), nd('Crunch', { punishDmg: 15 }, 'D:Crunch')],
    [nd('Hyper Beam', { allDmg: 10 }, 'A:Hyper Beam'), nd('Rage of the Sea', { lowHp: [{ below: 50, pct: 25 }], critChance: 10, typeDmg: { Water: 10, Flying: 10 } })],
    [nd('Wave Crash', {}, 'A:Wave Crash'), nd('Atrocious', { critChance: 12, critDmg: 20 })],
    [nd('Red Gyarados', { stat: { atk: 15, spd: 10 }, allDmg: 10 }), nd('Leviathan', { lowHp: [{ below: 50, pct: 30 }], dmgTaken: 12, ramp: { pct: 6, max: 24 } })],
  ]],
};

function signatureBranch(partnerSpecies) {
  const s = SIGNATURE_TREES[partnerSpecies];
  if (!s) return null;
  return { id: `sig:${partnerSpecies}`, kind: 'sig', name: s[1], blurb: s[2], color: BLOOM_COLOR, tiers: s[3] };
}
function branchById(id) {
  const [kind, key] = id.split(':');
  if (kind === 'type') return TYPE_TREE_DATA[key] ? typeBranch(key) : null;
  if (kind === 'style') return STYLE_BRANCHES[key] || null;
  if (kind === 'sig') return signatureBranch(key);
  return null;
}
// Give every node a stable id: "<branch>/<tier><a|b>".
function nodeId(branchId, tier, opt) { return `${branchId}/${tier}${opt ? 'b' : 'a'}`; }
function nodeById(id) {
  const [branchId, pos] = id.split('/');
  const b = branchById(branchId);
  if (!b) return null;
  const tier = +pos[0], opt = pos[1] === 'b' ? 1 : 0;
  return b.tiers[tier] ? { ...b.tiers[tier][opt], id, branchId, tier, opt } : null;
}

// ---- Perks: merging nodes, and describing them in plain words ----
function aggregatePerks(nodes) {
  const out = {};
  const addObj = (key, obj) => { out[key] = out[key] || {}; for (const [k, v] of Object.entries(obj)) out[key][k] = (out[key][k] || 0) + v; };
  for (const n of nodes) {
    for (const [k, v] of Object.entries(n.perk || {})) {
      if (k === 'typeDmg' || k === 'typeResist' || k === 'stat') addObj(k, v);
      else if (k === 'lowHp') out.lowHp = [...(out.lowHp || []), ...v];
      else if (k === 'endure' || k === 'noEvolve') out[k] = true;
      else if (k === 'secondWind') out.secondWind = !out.secondWind ? { ...v } : { below: Math.max(out.secondWind.below, v.below), heal: out.secondWind.heal + Math.round(v.heal / 2) };
      else if (k === 'opener') out.opener = out.opener
        ? { atk: (out.opener.atk || 0) + (v.atk || 0), def: (out.opener.def || 0) + (v.def || 0), spd: (out.opener.spd || 0) + (v.spd || 0), n: Math.max(out.opener.n, v.n) }
        : { atk: 0, def: 0, spd: 0, ...v };
      else if (k === 'ramp') out.ramp = out.ramp ? { pct: out.ramp.pct + v.pct, max: out.ramp.max + v.max } : { ...v };
      else out[k] = (out[k] || 0) + v;
    }
  }
  return out;
}
const STAT_LABEL = { hp: 'HP', atk: 'ATK', def: 'DEF', spd: 'SPD' };
function describePerk(p) {
  const out = [];
  const pct = v => `${v > 0 ? '+' : ''}${v}%`;
  for (const [k, v] of Object.entries(p || {})) {
    switch (k) {
      case 'allDmg': out.push(`${pct(v)} damage`); break;
      case 'typeDmg': for (const [t, n] of Object.entries(v)) out.push(`${pct(n)} ${t} damage`); break;
      case 'seDmg': out.push(`${pct(v)} on super-effective hits`); break;
      case 'lowHp': for (const g of v) out.push(`${pct(g.pct)} ${g.type ? `${g.type} ` : ''}damage below ${g.below}% HP`); break;
      case 'firstHit': out.push(`First hit of the battle ${pct(v)}`); break;
      case 'critChance': out.push(`${pct(v)} crit chance`); break;
      case 'critDmg': out.push(`Crits ${pct(v)} harder`); break;
      case 'counterDmg': out.push(`Counters ${pct(v)}`); break;
      case 'punishDmg': out.push(`Strikes after a dodge ${pct(v)}`); break;
      case 'dodge': out.push(`${pct(v)} dodge chance`); break;
      case 'afterimage': out.push(`Failed dodges take ${v}% less`); break;
      case 'dmgTaken': out.push(v >= 0 ? `Takes ${v}% less damage` : `Takes ${-v}% MORE damage`); break;
      case 'seResist': out.push(`Takes ${v}% less from super-effective hits`); break;
      case 'typeResist': out.push(`Takes less from ${Object.entries(v).map(([t, n]) => `${t} (${n}%)`).join(', ')}`); break;
      case 'endure': out.push('Once per battle, survives a knockout blow with 1 HP'); break;
      case 'secondWind': out.push(`Once below ${v.below}% HP, heals ${v.heal}% of max HP`); break;
      case 'lastStand': out.push(`${pct(v)} all stats when it's the last one standing`); break;
      case 'lastStandDmg': out.push(`${pct(v)} damage when it's the last one standing`); break;
      case 'stat': for (const [s, n] of Object.entries(v)) out.push(`${pct(n)} ${STAT_LABEL[s]}`); break;
      case 'opener': out.push(`First ${v.n} exchanges: ${['atk', 'def', 'spd'].filter(s => v[s]).map(s => `${pct(v[s])} ${STAT_LABEL[s]}`).join(', ')}`); break;
      case 'ramp': out.push(`${pct(v.pct)} damage per hit it lands (up to ${pct(v.max)})`); break;
      case 'vengeance': out.push(`${pct(v)} damage each time a teammate faints`); break;
      case 'drain': out.push(`Heals ${v}% of the damage it deals`); break;
      case 'thorns': out.push(`Attackers take ${v}% of their damage back`); break;
      case 'synergy': out.push(`Synergy strikes ${pct(v)} in double battles`); break;
      case 'newMove': out.push(`${pct(v)} chance to unleash a new move`); break;
      case 'xp': out.push(`${pct(v)} XP`); break;
      default: break;
    }
  }
  return out;
}
function describeNode(n) {
  const lines = [];
  if (n.move) {
    const mv = MOVES[n.move.name];
    const roleWord = { attack: 'an attack', counter: 'a counter', dodge: 'a dodge-strike' }[n.move.role];
    lines.push(`Learns ${n.move.name} (${mv.type} ${mv.power}) as ${roleWord}`);
  }
  return [...lines, ...describePerk(n.perk)];
}

// ===================== STORY MODE: SPECIES, LEVELS AND BUILDS =====================
// Story-only Pokémon: the wild Pokémon of the routes in the show, the Gym Leaders' partners, and
// Gastly (a partner choice). They never enter the draft pool; a trainer's story partner can.
const STORY_SPECIES = [
  mon('Pidgey', ['Normal','Flying'], 40,45,40,56, ['Gust','Quick Attack'],['Wing Attack','Tackle'],['Aerial Ace','Twister'], ['Hurricane'], {name:'Pidgeotto', types:['Normal','Flying'], stats:[63,60,55,71], evolvesTo:{name:'Pidgeot', types:['Normal','Flying'], stats:[83,80,75,101]}}),
  mon('Spearow', ['Normal','Flying'], 40,60,30,70, ['Peck','Fury Attack'],['Pluck','Quick Attack'],['Drill Peck','Aerial Ace'], ['Brave Bird'], {name:'Fearow', types:['Normal','Flying'], stats:[65,90,65,100]}),
  mon('Caterpie', ['Bug'], 45,30,35,45, ['Bug Bite','Tackle'],['Struggle Bug','Tackle'],['Silver Wind','Signal Beam'], ['Bug Buzz','Psybeam'], {name:'Metapod', types:['Bug'], stats:[50,20,55,30], evolvesTo:{name:'Butterfree', types:['Bug','Flying'], stats:[60,85,55,70]}}),
  mon('Weedle', ['Bug','Poison'], 40,35,30,50, ['Poison Sting','Bug Bite'],['Fury Attack','Pin Missile'],['Poison Jab','Fell Stinger'], ['X-Scissor','Gunk Shot'], {name:'Kakuna', types:['Bug','Poison'], stats:[45,25,50,35], evolvesTo:{name:'Beedrill', types:['Bug','Poison'], stats:[65,90,40,75]}}),
  mon('Zubat', ['Poison','Flying'], 40,45,35,55, ['Bite','Wing Attack'],['Astonish','Poison Fang'],['Air Cutter','Leech Life'], ['Cross Poison','Air Slash'], {name:'Golbat', types:['Poison','Flying'], stats:[75,80,70,90], evolvesTo:{name:'Crobat', types:['Poison','Flying'], stats:[85,90,80,130]}}),
  mon('Paras', ['Bug','Grass'], 35,70,55,25, ['Scratch','Absorb'],['Fury Cutter','Mega Drain'],['X-Scissor','Seed Bomb'], ['Leech Life','Giga Drain'], {name:'Parasect', types:['Bug','Grass'], stats:[60,95,80,30]}),
  mon('Diglett', ['Ground'], 20,55,30,95, ['Mud Slap','Scratch'],['Dig','Sucker Punch'],['Bulldoze','Mud Bomb'], ['Earthquake'], {name:'Dugtrio', types:['Ground'], stats:[40,100,55,120]}),
  mon('Venonat', ['Bug','Poison'], 60,55,50,45, ['Confusion','Bug Bite'],['Poison Fang','Struggle Bug'],['Psybeam','Signal Beam'], ['Bug Buzz','Sludge Bomb'], {name:'Venomoth', types:['Bug','Poison'], stats:[70,90,60,90]}),
  mon('Ponyta', ['Fire'], 50,85,55,90, ['Ember','Stomp'],['Flame Charge','Tackle'],['Flame Wheel','Take Down'], ['Flare Blitz'], {name:'Rapidash', types:['Fire'], stats:[65,100,70,105]}),
  mon('Tauros', ['Normal'], 75,100,95,110, ['Horn Attack','Headbutt'],['Take Down','Zen Headbutt'],['Body Slam','Stomping Tantrum'], ['Giga Impact'], null),
  mon('Exeggcute', ['Grass','Psychic'], 60,40,80,40, ['Bullet Seed','Confusion'],['Mega Drain','Psybeam'],['Seed Bomb','Extrasensory'], ['Solar Beam','Psychic'], {name:'Exeggutor', types:['Grass','Psychic'], stats:[95,120,85,55]}),
  mon('Kangaskhan', ['Normal'], 105,95,80,90, ['Mega Punch','Bite'],['Double Hit','Crunch'],['Body Slam','Drain Punch'], ['Giga Impact','Hammer Arm'], null),
  mon('Nidoran', ['Poison'], 46,57,40,50, ['Poison Sting','Horn Attack'],['Double Kick','Peck'],['Poison Jab','Bulldoze'], ['Earth Power','Megahorn'], {name:'Nidorino', types:['Poison'], stats:[61,72,57,65], evolvesTo:{name:'Nidoking', types:['Poison','Ground'], stats:[81,102,77,85]}}),
  mon('Onix', ['Rock','Ground'], 35,45,160,70, ['Rock Throw','Rock Tomb'],['Slam','Smack Down'],['Dig','Rock Slide'], ['Stone Edge','Iron Tail'], {name:'Steelix', types:['Steel','Ground'], stats:[75,85,200,30]}),
  mon('Staryu', ['Water'], 30,45,55,85, ['Water Gun','Swift'],['Rapid Spin','Psywave'],['Bubble Beam','Power Gem'], ['Hydro Pump','Psychic'], {name:'Starmie', types:['Water','Psychic'], stats:[60,90,85,115]}),
  mon('Gastly', ['Ghost','Poison'], 30,65,30,80, ['Lick','Hex'],['Shadow Sneak','Astonish'],['Shadow Ball','Sludge'], ['Dream Eater','Sludge Bomb'], {name:'Haunter', types:['Ghost','Poison'], stats:[45,90,45,95], evolvesTo:{name:'Gengar', types:['Ghost','Poison'], stats:[60,120,60,110]}}),
  mon('Horsea', ['Water'], 30,40,70,60, ['Bubble','Twister'],['Water Gun','Dragon Breath'],['Bubble Beam','Dragon Pulse'], ['Hydro Pump'], {name:'Seadra', types:['Water'], stats:[55,75,95,85], evolvesTo:{name:'Kingdra', types:['Water','Dragon'], stats:[75,100,95,85]}}),
  mon('Scyther', ['Bug','Flying'], 70,110,80,105, ['Fury Cutter','Wing Attack'],['Quick Attack','Slash'],['X-Scissor','Air Slash'], ['Night Slash','Brave Bird'], {name:'Scizor', types:['Bug','Steel'], stats:[70,130,100,65]}),
  mon('Tentacool', ['Water','Poison'], 40,45,35,70, ['Poison Sting','Water Pulse'],['Acid','Bubble Beam'],['Sludge','Surf'], ['Hydro Pump','Sludge Wave'], {name:'Tentacruel', types:['Water','Poison'], stats:[80,75,65,100]}),
  mon('Magmar', ['Fire'], 65,95,57,93, ['Ember','Fire Punch'],['Smog','Flame Burst'],['Flamethrower','Lava Plume'], ['Fire Blast'], null),
  mon('Grimer', ['Poison'], 80,80,50,25, ['Sludge','Pound'],['Poison Fang','Mud Slap'],['Sludge Bomb','Gunk Shot'], ['Sludge Wave'], {name:'Muk', types:['Poison'], stats:[105,105,75,50]}),
  // Johto
  mon('Heracross', ['Bug','Fighting'], 80,125,75,85, ['Horn Attack','Bug Bite'],['Brick Break','Fury Attack'],['Close Combat','Pin Missile'], ['Megahorn'], null),
  mon('Miltank', ['Normal'], 95,80,105,100, ['Stomp','Body Slam'],['Rollout','Zen Headbutt'],['Play Rough','Heavy Slam'], ['Giga Impact'], null),
  mon('Poliwag', ['Water'], 40,50,40,90, ['Bubble','Double Slap'],['Water Gun','Pound'],['Bubble Beam','Mud Shot'], ['Hydro Pump','Dynamic Punch'], {name:'Poliwhirl', types:['Water'], stats:[65,65,65,90], evolvesTo:{name:'Poliwrath', types:['Water','Fighting'], stats:[90,95,95,70]}}),
  mon('Swinub', ['Ice','Ground'], 50,50,40,50, ['Powder Snow','Mud Slap'],['Ice Shard','Take Down'],['Icy Wind','Bulldoze'], ['Earthquake','Blizzard'], {name:'Piloswine', types:['Ice','Ground'], stats:[100,100,80,50], evolvesTo:{name:'Mamoswine', types:['Ice','Ground'], stats:[110,130,80,80]}}),
  mon('Seel', ['Water'], 65,45,55,45, ['Aurora Beam','Headbutt'],['Ice Shard','Water Pulse'],['Aqua Tail','Ice Beam'], ['Blizzard'], {name:'Dewgong', types:['Water','Ice'], stats:[90,75,80,70]}),
  mon('Sneasel', ['Dark','Ice'], 55,95,55,115, ['Ice Shard','Feint Attack'],['Quick Attack','Icy Wind'],['Night Slash','Icicle Crash'], ['Foul Play'], null),
  mon('Aipom', ['Normal'], 55,70,55,85, ['Double Hit','Swift'],['Pound','Fury Swipes'],['Acrobatics','Double Edge'], ['Last Resort'], null),
  mon('Wobbuffet', ['Psychic'], 150,50,70,35, ['Psywave','Confusion'],['Psybeam','Zen Headbutt'],['Psychic','Extrasensory'], ['Future Sight'], null),
  // Hoenn
  mon('Zigzagoon', ['Normal'], 38,30,41,60, ['Tackle','Headbutt'],['Covet','Pin Missile'],['Slash','Take Down'], ['Double Edge'], {name:'Linoone', types:['Normal'], stats:[78,75,61,100]}),
  mon('Wurmple', ['Bug'], 45,45,35,20, ['Tackle','Bug Bite'],['Poison Sting','Struggle Bug'],['Signal Beam','Pin Missile'], ['Bug Buzz'], {name:'Silcoon', types:['Bug'], stats:[50,35,55,15], evolvesTo:{name:'Beautifly', types:['Bug','Flying'], stats:[60,90,50,65]}}),
  mon('Taillow', ['Normal','Flying'], 40,55,30,85, ['Peck','Quick Attack'],['Wing Attack','Double Hit'],['Aerial Ace','Pluck'], ['Brave Bird'], {name:'Swellow', types:['Normal','Flying'], stats:[60,85,60,125]}),
  mon('Wingull', ['Water','Flying'], 40,30,30,85, ['Water Gun','Wing Attack'],['Quick Attack','Air Cutter'],['Water Pulse','Air Slash'], ['Hurricane','Hydro Pump'], {name:'Pelipper', types:['Water','Flying'], stats:[60,85,100,65]}),
  mon('Lotad', ['Water','Grass'], 40,40,50,30, ['Absorb','Water Gun'],['Bubble','Mega Drain'],['Bubble Beam','Giga Drain'], ['Hydro Pump','Petal Blizzard'], {name:'Lombre', types:['Water','Grass'], stats:[60,60,50,50], evolvesTo:{name:'Ludicolo', types:['Water','Grass'], stats:[80,90,70,70]}}),
  mon('Seedot', ['Grass'], 40,40,50,30, ['Bullet Seed','Tackle'],['Absorb','Pound'],['Razor Leaf','Feint Attack'], ['Leaf Storm'], {name:'Nuzleaf', types:['Grass','Dark'], stats:[70,70,40,60], evolvesTo:{name:'Shiftry', types:['Grass','Dark'], stats:[90,100,60,80]}}),
  mon('Shroomish', ['Grass'], 60,40,60,35, ['Absorb','Headbutt'],['Mega Drain','Bullet Seed'],['Seed Bomb','Giga Drain'], ['Solar Beam'], {name:'Breloom', types:['Grass','Fighting'], stats:[60,130,80,70]}),
  mon('Slakoth', ['Normal'], 60,60,60,30, ['Scratch','Headbutt'],['Covet','Slash'],['Body Slam','Take Down'], ['Giga Impact'], {name:'Vigoroth', types:['Normal'], stats:[80,80,80,90], evolvesTo:{name:'Slaking', types:['Normal'], stats:[130,140,95,90]}}),
  mon('Makuhita', ['Fighting'], 72,60,30,25, ['Force Palm','Tackle'],['Brick Break','Smack Down'],['Cross Chop','Rock Slide'], ['Close Combat'], {name:'Hariyama', types:['Fighting'], stats:[130,120,60,50]}),
  mon('Nosepass', ['Rock'], 30,45,135,30, ['Rock Throw','Ancient Power'],['Smack Down','Rock Tomb'],['Power Gem','Rock Slide'], ['Stone Edge'], {name:'Probopass', types:['Rock','Steel'], stats:[60,75,145,40]}),
  mon('Aron', ['Steel','Rock'], 50,70,100,30, ['Metal Claw','Headbutt'],['Rock Tomb','Iron Head'],['Iron Tail','Rock Slide'], ['Heavy Slam','Head Smash'], {name:'Lairon', types:['Steel','Rock'], stats:[60,90,140,40], evolvesTo:{name:'Aggron', types:['Steel','Rock'], stats:[70,110,180,50]}}),
  mon('Electrike', ['Electric'], 40,65,40,65, ['Spark','Quick Attack'],['Thunder Fang','Bite'],['Shock Wave','Discharge'], ['Thunder'], {name:'Manectric', types:['Electric'], stats:[70,105,60,105]}),
  mon('Plusle', ['Electric'], 60,85,50,95, ['Spark','Quick Attack'],['Nuzzle','Electro Ball'],['Discharge','Swift'], ['Thunder'], null),
  mon('Minun', ['Electric'], 60,75,70,95, ['Spark','Quick Attack'],['Nuzzle','Electro Ball'],['Discharge','Swift'], ['Thunder'], null),
  mon('Numel', ['Fire','Ground'], 60,65,40,35, ['Ember','Mud Slap'],['Flame Burst','Bulldoze'],['Lava Plume','Earth Power'], ['Eruption'], {name:'Camerupt', types:['Fire','Ground'], stats:[70,105,70,40]}),
  mon('Torkoal', ['Fire'], 70,85,140,20, ['Ember','Rapid Spin'],['Flame Wheel','Body Slam'],['Lava Plume','Heat Crash'], ['Overheat','Eruption'], null),
  mon('Spoink', ['Psychic'], 60,70,35,60, ['Psywave','Confusion'],['Psybeam','Zen Headbutt'],['Psyshock','Power Gem'], ['Psychic'], {name:'Grumpig', types:['Psychic'], stats:[80,90,65,80]}),
  mon('Trapinch', ['Ground'], 45,100,45,10, ['Bite','Sand Tomb'],['Bulldoze','Crunch'],['Dig','Rock Slide'], ['Earthquake'], {name:'Vibrava', types:['Ground','Dragon'], stats:[50,70,50,70], evolvesTo:{name:'Flygon', types:['Ground','Dragon'], stats:[80,100,80,100]}}),
  mon('Swablu', ['Normal','Flying'], 45,40,60,50, ['Peck','Disarming Voice'],['Fury Attack','Pluck'],['Aerial Ace','Dragon Breath'], ['Sky Attack','Moonblast'], {name:'Altaria', types:['Dragon','Flying'], stats:[75,75,90,80]}),
  mon('Corphish', ['Water'], 43,80,65,35, ['Bubble Beam','Crush Claw'],['Water Gun','Knock Off'],['Crabhammer','Night Slash'], ['Crabhammer'], {name:'Crawdaunt', types:['Water','Dark'], stats:[63,120,85,55]}),
  mon('Baltoy', ['Ground','Psychic'], 40,40,55,55, ['Confusion','Mud Slap'],['Rapid Spin','Psybeam'],['Ancient Power','Earth Power'], ['Psychic'], {name:'Claydol', types:['Ground','Psychic'], stats:[60,75,105,75]}),
  mon('Feebas', ['Water'], 20,15,20,80, ['Tackle','Water Gun'],['Water Pulse','Bubble'],['Aqua Tail','Dragon Breath'], ['Hydro Pump'], {name:'Milotic', types:['Water'], stats:[95,100,80,81]}),
  mon('Kecleon', ['Normal'], 60,90,70,40, ['Feint Attack','Slash'],['Shadow Claw','Sucker Punch'],['Body Slam','Thunder Punch'], ['Last Resort'], null),
  mon('Shuppet', ['Ghost'], 44,75,35,45, ['Astonish','Shadow Sneak'],['Feint Attack','Hex'],['Shadow Claw','Shadow Ball'], ['Phantom Force'], {name:'Banette', types:['Ghost'], stats:[64,115,65,65]}),
  mon('Duskull', ['Ghost'], 20,40,90,25, ['Astonish','Shadow Sneak'],['Ominous Wind','Hex'],['Shadow Punch','Shadow Ball'], ['Poltergeist'], {name:'Dusclops', types:['Ghost'], stats:[40,70,130,25]}),
  mon('Tropius', ['Grass','Flying'], 99,68,83,51, ['Gust','Magical Leaf'],['Razor Leaf','Air Cutter'],['Leaf Blade','Air Slash'], ['Solar Beam'], null),
  mon('Spheal', ['Ice','Water'], 70,40,50,25, ['Powder Snow','Water Gun'],['Rollout','Ice Shard'],['Aurora Beam','Brine'], ['Blizzard'], {name:'Sealeo', types:['Ice','Water'], stats:[90,60,70,45], evolvesTo:{name:'Walrein', types:['Ice','Water'], stats:[110,95,90,65]}}),
  mon('Bagon', ['Dragon'], 45,75,60,50, ['Dragon Breath','Headbutt'],['Bite','Dragon Tail'],['Dragon Claw','Crunch'], ['Outrage'], {name:'Shelgon', types:['Dragon'], stats:[65,95,100,50], evolvesTo:{name:'Salamence', types:['Dragon','Flying'], stats:[95,135,80,100]}}),
  mon('Carvanha', ['Water','Dark'], 45,90,20,65, ['Bite','Aqua Jet'],['Water Pulse','Assurance'],['Crunch','Liquidation'], ['Wave Crash'], {name:'Sharpedo', types:['Water','Dark'], stats:[70,120,40,95]}),
  mon('Wailmer', ['Water'], 130,70,35,60, ['Water Gun','Rollout'],['Brine','Body Slam'],['Water Pulse','Heavy Slam'], ['Hydro Pump'], {name:'Wailord', types:['Water'], stats:[170,90,45,60]}),
  mon('Sableye', ['Dark','Ghost'], 50,75,75,50, ['Shadow Sneak','Feint Attack'],['Knock Off','Astonish'],['Shadow Claw','Power Gem'], ['Foul Play'], null),
  mon('Solrock', ['Rock','Psychic'], 90,95,85,70, ['Confusion','Rock Throw'],['Rock Slide','Zen Headbutt'],['Psychic','Stone Edge'], ['Future Sight'], null),
  mon('Lunatone', ['Rock','Psychic'], 90,95,65,70, ['Confusion','Rock Throw'],['Power Gem','Psybeam'],['Psychic','Moonblast'], ['Future Sight'], null),
  mon('Meditite', ['Fighting','Psychic'], 30,40,55,60, ['Confusion','Force Palm'],['Drain Punch','Psycho Cut'],['High Jump Kick','Zen Headbutt'], ['Focus Blast'], {name:'Medicham', types:['Fighting','Psychic'], stats:[60,85,75,80]}),
  mon('Roselia', ['Grass','Poison'], 50,100,45,65, ['Magical Leaf','Poison Sting'],['Mega Drain','Venoshock'],['Giga Drain','Sludge Bomb'], ['Petal Blizzard'], null),
  mon('Seviper', ['Poison'], 73,100,60,65, ['Poison Fang','Bite'],['Poison Tail','Night Slash'],['Poison Jab','Crunch'], ['Gunk Shot'], null),
  mon('Cacnea', ['Grass'], 50,85,40,35, ['Absorb','Pin Missile'],['Bullet Seed','Feint Attack'],['Seed Bomb','Sucker Punch'], ['Petal Blizzard'], {name:'Cacturne', types:['Grass','Dark'], stats:[70,115,60,55]}),
  // The legend at the top of the Sky Pillar. It never wanders into the tall grass.
  mon('Rayquaza', ['Dragon','Flying'], 300,135,100,100, ['Dragon Pulse','Air Slash'],['Extreme Speed','Crunch'],['Dragon Claw','Fly'], ['Dragon Ascent','Outrage'], null),
];
resolveLateBloomers(STORY_SPECIES);

// Every form a story Pokémon can take: its line, its own base stats and types, and what comes next.
const STORY_FORMS = (() => {
  const map = {};
  const add = (base, name, types, stats, evo, stage) => {
    if (!map[name]) map[name] = { line: base.name, base, name, types, stats, evo, next: evo ? (evo.branch || [evo]) : [], stage };
    for (const pick of (evo ? (evo.branch || [evo]) : [])) add(base, pick.name, pick.types, evolvedStats(stats, evo, pick), pick.evolvesTo || null, stage + 1);
  };
  for (const p of [...POKEMON_DB, ...STORY_SPECIES]) add(p, p.name, p.types, p.stats, p.evolvesTo, 0);
  return map;
})();

// The partners a story can start with: the familiar starters and a few the show made famous.
const STORY_PARTNERS = [
  ['Pikachu', 'Stubborn and electric. It may never want a Poké Ball.'],
  ['Bulbasaur', 'A calm protector with a bulb full of sunshine.'],
  ['Charmander', 'Its tail flame shows its fighting spirit.'],
  ['Squirtle', 'Cool shades, hard shell, big heart.'],
  ['Chikorita', 'Affectionate and far tougher than it looks.'],
  ['Cyndaquil', 'Shy, until the fire on its back ignites.'],
  ['Totodile', 'Dances, chomps, and never stops smiling.'],
  ['Treecko', 'A cool customer with a twig and a plan.'],
  ['Torchic', 'Small, warm, and full of kicks.'],
  ['Mudkip', 'Its fin can sense a storm coming.'],
  ['Eevee', 'Every evolution is a door. Which one will you open?'],
  ['Growlithe', 'A loyal police partner with a brave bark.'],
  ['Vulpix', 'Graceful fox flames and bewitching tricks.'],
  ['Abra', 'Sleeps eighteen hours a day. The other six are terrifying.'],
  ['Gastly', 'A joker made of gas, and a ghost of a chance.'],
  ['Dratini', 'The legend of the Safari Zone, in your hands.'],
  ['Larvitar', 'Born underground, it eats its way to a mountain.'],
  ['Gible', 'It bites everything. One day it will fly.'],
  ['Ralts', 'It feels what its trainer feels.'],
  ['Riolu', 'It sees the aura in everything.'],
  ['Magikarp', 'Everyone laughs. Everyone will stop laughing.'],
];

// When each line evolves in story mode, by stage. Anything not listed: two-stage lines at 25,
// three-stage lines at 18 and 34.
const STORY_EVO_LEVELS = {
  Bulbasaur: [16, 36], Charmander: [16, 36], Squirtle: [16, 36], Chikorita: [16, 36], Cyndaquil: [16, 36], Totodile: [16, 36],
  Treecko: [16, 36], Torchic: [16, 36], Mudkip: [16, 36], Turtwig: [18, 32], Chimchar: [14, 36], Piplup: [16, 36],
  Caterpie: [7, 10], Weedle: [7, 10], Pidgey: [18, 36], Spearow: [20], Rattata: [20], Zubat: [22, 38], Abra: [16, 36],
  Gastly: [25, 40], Dratini: [30, 55], Larvitar: [30, 55], Gible: [24, 48], Riolu: [24], Ralts: [20, 30], Magikarp: [20],
  Eevee: [20], Pikachu: [22], Growlithe: [30], Vulpix: [28], Onix: [40], Nidoran: [16, 36], Venonat: [31], Paras: [24],
  Diglett: [26], Ponyta: [32], Exeggcute: [30], Staryu: [28], Horsea: [32], Tentacool: [30], Grimer: [38], Machop: [28, 40],
  Geodude: [25, 40], Oddish: [21, 36], Bellsprout: [21, 36], Meowth: [28], Psyduck: [33], Mankey: [28, 45], Krabby: [28],
  Voltorb: [30], Cubone: [28], Koffing: [35], Rhyhorn: [42], Goldeen: [33], Shellder: [30], Drowzee: [26], Magnemite: [30, 45],
  Clefairy: [32], Jigglypuff: [30], Doduo: [31], Ekans: [22], Sandshrew: [22], Munchlax: [30], Togepi: [20, 36],
  Horsea: [32, 45], Scyther: [40], Poliwag: [25, 40], Swinub: [33, 55], Seel: [34], Hoothoot: [20], Sentret: [15], Ledyba: [18],
  Spinarak: [22], Mareep: [15, 30], Chinchou: [27], Natu: [25], Wooper: [20], Snubbull: [23], Teddiursa: [30, 55], Houndour: [24],
  Phanpy: [25], Slugma: [38], Remoraid: [25], Gligar: [40], Yanma: [33], Marill: [18], Hoppip: [18, 27], Girafarig: [40],
  Zigzagoon: [20], Wurmple: [7, 10], Taillow: [22], Wingull: [25], Lotad: [14, 36], Seedot: [14, 36], Shroomish: [23],
  Slakoth: [18, 36], Makuhita: [24], Nosepass: [45], Aron: [32, 42], Electrike: [26], Numel: [33], Spoink: [32],
  Trapinch: [35, 45], Swablu: [35], Corphish: [30], Baltoy: [36], Feebas: [30], Shuppet: [37], Duskull: [37], Spheal: [32, 44],
  Bagon: [30, 50], Carvanha: [30], Wailmer: [40], Meditite: [37], Cacnea: [32], Poochyena: [18], Beldum: [20, 45], Snorunt: [42],
};
function storyEvoLevel(form) {
  const f = STORY_FORMS[form];
  if (!f || !f.next.length) return null;
  const set = STORY_EVO_LEVELS[f.line];
  if (set) return set[f.stage] || null;
  const depth = (() => { let d = 1, e = f.base.evolvesTo; while (e) { d += 1; e = (e.branch ? e.branch[0] : e).evolvesTo; } return d; })();
  return depth === 2 ? 25 : [18, 34][f.stage] || null;
}

// ---- Levels, stats and points ----
// A level's scale on base stats: 0.5x at level 5, 1x at level 50. Damage scales the same way, so a
// fight between equals takes as many hits at level 8 as at level 48.
const STORY_MAX_LEVEL = 100;
function levelScale(level) { return 0.45 + 0.55 * level / 50; }
function xpToNext(level) { return Math.round(4 * Math.pow(level, 1.5) + 12); }
// A partner starts at level 5 with nothing to spend yet: its first training comes with its first level.
function storyPointsTotal(level) { return 2 * Math.max(0, level - 5); }
function storyApTotal(m) { return Math.max(0, m.level - 5) + (m.bond || 0); }
// Each stat point buys one unit (two HP). Units in one stat cost more past 16 and again past 32.
function unitCost(unitsAlready) { return unitsAlready < 16 ? 1 : unitsAlready < 32 ? 2 : 3; }
function pointsSpentOn(units) { let s = 0; for (let i = 0; i < units; i++) s += unitCost(i); return s; }
function storyPointsSpent(m) { return ['hp', 'atk', 'def', 'spd'].reduce((a, k) => a + pointsSpentOn((m.alloc || {})[k] || 0), 0); }
function storyPointsLeft(m) { return storyPointsTotal(m.level) - storyPointsSpent(m); }
function storyApSpent(m) { return (m.nodes || []).reduce((a, id) => { const n = nodeById(id); return a + (n ? TIER_COST[n.tier] : 0); }, 0); }
function storyApLeft(m) { return storyApTotal(m) - storyApSpent(m); }

// The branches a story Pokémon can spend in: its types (plus any type branch it has invested in
// before evolving away from that type), its style slots, and its signature branch if it's the partner.
function storyStyleSlots(m) {
  const f = STORY_FORMS[m.form];
  const want = !m.partner && f.types.length === 1 ? 2 : 1;
  return Math.max(want, (m.styles || []).filter(Boolean).length);
}
function storyBranchIds(m) {
  const f = STORY_FORMS[m.form];
  const invested = (m.nodes || []).map(id => id.split('/')[0]);
  const types = [...new Set([...f.types, ...invested.filter(b => b.startsWith('type:')).map(b => b.slice(5))])];
  const ids = types.map(t => `type:${t}`);
  for (let i = 0; i < storyStyleSlots(m); i++) ids.push((m.styles || [])[i] ? `style:${m.styles[i]}` : `slot:${i}`);
  if (m.partner && SIGNATURE_TREES[m.line]) ids.push(`sig:${m.line}`);
  return ids;
}
function storyNodes(m) { return (m.nodes || []).map(nodeById).filter(Boolean); }
// Can this Pokémon learn option `opt` in tier `tier` of a branch? Returns a reason when it can't.
function storyCanLearn(m, branchId, tier, opt) {
  const id = nodeId(branchId, tier, opt), other = nodeId(branchId, tier, 1 - opt);
  const nodes = m.nodes || [];
  if (nodes.includes(id)) return { ok: false, reason: 'Learned' };
  if (nodes.includes(other)) return { ok: false, reason: 'Other path chosen' };
  if (tier > 0 && !nodes.includes(nodeId(branchId, tier - 1, 0)) && !nodes.includes(nodeId(branchId, tier - 1, 1))) return { ok: false, reason: `Needs tier ${tier}` };
  if (m.level < TIER_LEVEL[tier]) return { ok: false, reason: `Lv ${TIER_LEVEL[tier]}` };
  if (storyApLeft(m) < TIER_COST[tier]) return { ok: false, reason: `${TIER_COST[tier]} AP` };
  return { ok: true };
}

// In story mode a Pokémon starts with a toned-down version of its usual moves, so every move it
// learns in its skill branches is an upgrade. For each role (attack, counter, dodge-strike), any
// starting move at least as strong as the weakest move of that role it could ever learn in its type
// branches (and, for a partner, its signature branch) is swapped for the strongest move of the same
// type that is weaker. Draft and gym battles keep the original moves.
const storyBaseCache = {};
function storyBaseMoves(form, partner = false) {
  const key = `${form}|${partner ? 1 : 0}`;
  if (storyBaseCache[key]) return storyBaseCache[key];
  const line = STORY_FORMS[form].line;
  const orig = STORY_FORMS[form].base.moves;
  const types = new Set(Object.values(STORY_FORMS).filter(f => f.line === line).flatMap(f => f.types));
  const ids = [...types].map(t => `type:${t}`).filter(id => branchById(id));
  if (partner && SIGNATURE_TREES[line]) ids.push(`sig:${line}`);
  const floor = { attack: Infinity, counter: Infinity, dodge: Infinity };
  for (const id of ids) for (const row of branchById(id).tiers) for (const n of row) if (n.move) floor[n.move.role] = Math.min(floor[n.move.role], MOVES[n.move.name].power);
  const out = {};
  for (const role of ['attack', 'counter', 'dodge']) {
    out[role] = [];
    for (const mv of orig[role]) {
      if (MOVES[mv].power < floor[role]) { out[role].push(mv); continue; }
      const pick = type => Object.keys(MOVES)
        .filter(k => MOVES[k].type === type && MOVES[k].power >= 30 && MOVES[k].power < floor[role] && !out[role].includes(k) && !orig[role].includes(k))
        .sort((a, b) => MOVES[b].power - MOVES[a].power || a.localeCompare(b))[0];
      out[role].push(pick(MOVES[mv].type) || pick('Normal') || mv);
    }
  }
  storyBaseCache[key] = out;
  return out;
}
// Moves: the starting moves plus everything learned in its branches (newest strongest first), up
// to four attacks, three counters and three dodge-strikes. A move it already knows turns into +10%
// damage of that type instead. `original` uses the Pokémon's usual moves (for the draft).
const STORY_MOVE_CAP = { attack: 4, counter: 3, dodge: 3 };
function storyMovesAndBonus(m, original = false) {
  const base = original ? STORY_FORMS[m.form].base.moves : storyBaseMoves(m.form, m.partner);
  const learned = { attack: [], counter: [], dodge: [] };
  const typeBonus = {};
  for (const n of storyNodes(m)) {
    if (!n.move) continue;
    const { role, name } = n.move;
    if (base[role].includes(name) || learned[role].includes(name)) {
      const t = MOVES[name].type;
      typeBonus[t] = (typeBonus[t] || 0) + 10;
    } else learned[role].push(name);
  }
  const moves = {};
  for (const role of ['attack', 'counter', 'dodge']) {
    const cap = STORY_MOVE_CAP[role];
    const keepLearned = [...learned[role]].sort((a, b) => MOVES[b].power - MOVES[a].power).slice(0, cap);
    const keepBase = [...base[role]].sort((a, b) => MOVES[b].power - MOVES[a].power).slice(0, Math.max(0, cap - keepLearned.length));
    moves[role] = [...base[role].filter(x => keepBase.includes(x)), ...keepLearned];
  }
  return { moves, typeBonus, learned };
}
function storyPerks(m) {
  const perks = aggregatePerks(storyNodes(m));
  const { typeBonus } = storyMovesAndBonus(m);
  for (const [t, v] of Object.entries(typeBonus)) { perks.typeDmg = perks.typeDmg || {}; perks.typeDmg[t] = (perks.typeDmg[t] || 0) + v; }
  return perks;
}
// A story Pokémon's stats right now: (base + points) x level scale x its % boosts. A partner that
// hasn't evolved yet never drops below 45 HP, ATK or DEF: Abra and Magikarp have a trainer who
// believes in them, so they can hold their own until they bloom.
const PARTNER_FLOOR = 45;
function storyStats(m, perks = storyPerks(m)) {
  const f = STORY_FORMS[m.form];
  const scale = levelScale(m.level);
  const floor = m.partner && f.stage === 0;
  const out = {};
  for (const k of ['hp', 'atk', 'def', 'spd']) {
    const units = ((m.alloc || {})[k] || 0) + VIT_UNITS * ((m.vit || {})[k] || 0);
    const pct = ((perks.stat && perks.stat[k]) || 0) + (m.stay ? 10 : 0);
    const base = floor && k !== 'spd' ? Math.max(PARTNER_FLOOR, f.stats[k]) : f.stats[k];
    // Each trained point is worth a whole stat point (two HP) even at low levels, so every tap shows.
    const perUnit = (k === 'hp' ? 2 : 1) * Math.max(1, scale);
    out[k] = Math.max(1, Math.round((base * scale + units * perUnit) * (1 + pct / 100)));
  }
  return out;
}
// Vitamins from side quests: each is worth two trained points in one stat, free, up to three per
// stat for each Pokémon. They stay through Reset Tea.
const STORY_VITAMINS = { hpup: 'hp', protein: 'atk', iron: 'def', carbos: 'spd' };
const VIT_UNITS = 2, VIT_MAX = 3;
function storyUseVitamin(save, uid, item) {
  const k = STORY_VITAMINS[item];
  const m = save.mons[uid];
  if (!k || !m || (save.items[item] || 0) <= 0 || ((m.vit || {})[k] || 0) >= VIT_MAX) return save;
  return storyUpdateMon({ ...save, items: { ...save.items, [item]: save.items[item] - 1 } }, uid, x => ({ ...x, vit: { ...(x.vit || {}), [k]: ((x.vit || {})[k] || 0) + 1 } }));
}
// What a side quest pays, as short lines for its cards.
function storyRewardLines(r, done = false) {
  const out = [];
  for (const [k, n] of Object.entries(r.items || {})) out.push(`${STORY_ITEM_NAMES[k]}${n > 1 ? ` ×${n}` : ''}`);
  if (r.xp) out.push(`${r.xp} XP each`);
  if (r.bond) out.push(`+${r.bond} AP for {partner}`);
  if (r.gift) out.push(`${r.gift[0]} joins you`);
  if (r.rare && !done) out.push('A rare Pokémon');
  return out;
}
function storyQuestReward(save, beat, pace) {
  const r = beat.reward;
  const items = { ...save.items };
  for (const [k, n] of Object.entries(r.items || {})) items[k] = (items[k] || 0) + n;
  let s = { ...save, items, stats: { ...save.stats, quests: (save.stats.quests || 0) + 1 }, quests: { ...(save.quests || {}), [beat.id]: 'done' } };
  if (r.bond) s = storyUpdateMon(s, s.partnerUid, m => ({ ...m, bond: (m.bond || 0) + r.bond }));
  if (r.xp) for (const uid of s.party) s = storyUpdateMon(s, uid, m => storyGainXp(m, r.xp, pace));
  if (r.gift) s = storyGift(s, r.gift[0], r.gift[1]);
  return s;
}
function storyCanEvolve(m) {
  const lv = storyEvoLevel(m.form);
  return lv !== null && m.level >= lv && !m.stay;
}

// A mid-battle New Move never repeats a move the Pokémon already knows (one it learned on a skill
// path, say): that one becomes the next move of the same type, at least as strong, that it doesn't
// know yet (or the strongest it doesn't know, if none is that strong). Legendary signatures stay
// with their owners.
const NEW_MOVE_NO_SUB = new Set(['Transform', 'Dragon Ascent', 'Sacred Fire', 'Origin Pulse', 'Precipice Blades']);
function storyFinishing(finishing, moves) {
  const known = new Set(['attack', 'counter', 'dodge'].flatMap(r => moves[r] || []));
  const out = [];
  for (const mv of finishing) {
    if (!known.has(mv) && !out.includes(mv)) { out.push(mv); continue; }
    const { type, power } = MOVES[mv];
    const pool = Object.keys(MOVES).filter(k => MOVES[k].type === type && MOVES[k].power > 0 && !known.has(k) && !out.includes(k) && !finishing.includes(k) && !NEW_MOVE_NO_SUB.has(k));
    const up = pool.filter(k => MOVES[k].power >= power).sort((a, b) => MOVES[a].power - MOVES[b].power || a.localeCompare(b));
    const down = pool.filter(k => MOVES[k].power < power).sort((a, b) => MOVES[b].power - MOVES[a].power || a.localeCompare(b));
    const pick = up[0] || down[0];
    if (pick) out.push(pick);
  }
  return out;
}
// The roster entry a story Pokémon brings to a battle. It can evolve mid-battle if it's ready, unless
// the trainer told it to wait (or it's the next stage's branching choice, which waits for the scene).
function storyBattlerEntry(m) {
  const f = STORY_FORMS[m.form];
  const perks = storyPerks(m);
  const stats = storyStats(m, perks);
  const { moves } = storyMovesAndBonus(m);
  const evolve = storyCanEvolve(m) && !m.hold && f.next.length === 1 ? { ...f.next[0], evolvesTo: null } : null;
  return {
    name: m.form, types: [...f.types], stats, moves, finishing: storyFinishing(f.base.finishing, moves), evolvesTo: evolve,
    perks, dmgScale: levelScale(m.level), storyUid: m.uid, level: m.level, startHp: m.hp === null || m.hp === undefined ? stats.hp : m.hp,
  };
}

// An opponent's Pokémon at a level. Trainers' Pokémon carry the points a trainer would have spent
// (spread evenly) and their full, original moves; wild ones fewer points and the same starting moves
// your own Pokémon of that species would have, so a catch fights the way it did when you met it.
// `perks` and `bonus` let leaders' partners hit above their level.
function storyFoeEntry(form, level, opts = {}) {
  const f = STORY_FORMS[form];
  if (!f) throw new Error(`Unknown story Pokémon: ${form}`);
  const share = opts.share !== undefined ? opts.share : 0.8;
  const units = Math.floor(storyPointsTotal(level) * share / 4);
  const alloc = { hp: units, atk: units, def: units, spd: units };
  const fake = { form, level, alloc, nodes: [] };
  const stats = storyStats(fake, {});
  if (opts.bonus) for (const k of Object.keys(stats)) stats[k] = Math.round(stats[k] * (1 + opts.bonus / 100));
  return {
    name: form, types: [...f.types], stats, moves: opts.original ? { ...f.base.moves } : storyBaseMoves(form), finishing: storyFinishing(f.base.finishing, opts.original ? f.base.moves : storyBaseMoves(form)),
    evolvesTo: opts.canEvolve && f.next.length === 1 ? { ...f.next[0], evolvesTo: null } : null,
    perks: opts.perks || {}, dmgScale: levelScale(level), level,
    ...(opts.ace ? { aceOf: opts.ace } : {}),
  };
}

// A fresh story Pokémon (the partner, a catch, or a gift).
function newStoryMon(form, level, extra = {}) {
  const f = STORY_FORMS[form];
  return {
    uid: `m${Date.now().toString(36)}${Math.floor(Math.random() * 1e6).toString(36)}`,
    line: f.line, form, level, xp: 0, alloc: { hp: 0, atk: 0, def: 0, spd: 0 }, nodes: [], styles: [],
    hp: null, bond: 0, hold: false, stay: false, partner: false, ...extra,
  };
}
// Spend every unspent point. With no weights, the way the Pokémon's own stats lean; otherwise by the
// weights of a training plan (STAT_PLANS).
const STAT_PLANS = [
  { id: 'balanced', name: 'Balanced', blurb: 'Follow its natural strengths', w: null },
  { id: 'attacker', name: 'Attacker', blurb: 'Hit hard and fast', w: { hp: 1, atk: 3, def: 0.5, spd: 2 } },
  { id: 'tank', name: 'Tank', blurb: 'Take every hit', w: { hp: 3, atk: 1, def: 3, spd: 0.3 } },
  { id: 'speedster', name: 'Speedster', blurb: 'Strike first, dodge more', w: { hp: 1, atk: 2, def: 0.5, spd: 3 } },
];
function storyAutoAllocate(m, weights = null) {
  const f = STORY_FORMS[m.form];
  const alloc = { ...m.alloc };
  const w = weights || { hp: f.stats.hp / 2, atk: f.stats.atk, def: f.stats.def, spd: f.stats.spd };
  let left = storyPointsTotal(m.level) - ['hp', 'atk', 'def', 'spd'].reduce((a, k) => a + pointsSpentOn(alloc[k] || 0), 0);
  let guard = 0;
  while (left > 0 && guard++ < 500) {
    // The stat furthest below its share that this many points can still pay for.
    const k = ['hp', 'atk', 'def', 'spd'].filter(x => w[x] > 0 && unitCost(alloc[x]) <= left).sort((a, b) => (alloc[a] + 1) / w[a] - (alloc[b] + 1) / w[b])[0];
    if (!k) break;
    left -= unitCost(alloc[k]); alloc[k] += 1;
  }
  return { ...m, alloc };
}

// ---- Training: what a Pokémon still has to decide before the story goes on ----
// Stat points and AP must be spent, unless the trainer chose to save them (stat points can be saved
// when a stat costs more than the points left, to buy it later), which holds until the Pokémon earns
// more. Saved points can be spent any time from the team screen.
function storyPointsPending(m) {
  const left = storyPointsLeft(m);
  if (left <= 0 || m.ptsSaved === storyPointsTotal(m.level)) return false;
  return ['hp', 'atk', 'def', 'spd'].some(k => unitCost((m.alloc || {})[k] || 0) <= left);
}
// The stats that cost more than the points left (what saving them is for).
function storyPointsShort(m) {
  const left = storyPointsLeft(m);
  return ['hp', 'atk', 'def', 'spd'].filter(k => unitCost((m.alloc || {})[k] || 0) > left);
}
function storyLearnable(m) {
  const out = [];
  for (const id of storyBranchIds(m)) {
    if (id.startsWith('slot:')) continue;
    const b = branchById(id);
    b.tiers.forEach((row, tier) => row.forEach((n, opt) => { if (storyCanLearn(m, id, tier, opt).ok) out.push({ branchId: id, tier, opt }); }));
  }
  return out;
}
function storyHasOpenSlot(m) { return storyBranchIds(m).some(id => id.startsWith('slot:')); }
function storyApPending(m) {
  if (storyApLeft(m) <= 0 || m.apSaved === storyApTotal(m)) return false;
  return storyLearnable(m).length > 0 || (storyHasOpenSlot(m) && storyApLeft(m) >= TIER_COST[0]);
}
function storyNeedsTraining(m) { return !!m && (storyPointsPending(m) || storyApPending(m)); }
function storyTrainingQueue(save) { return save.party.filter(uid => storyNeedsTraining(save.mons[uid])); }
// The style that suits a Pokémon best (its partner style, or whatever its stats lean toward).
function storyRecommendedStyle(m) {
  if (m.partner && SIGNATURE_TREES[m.line]) return SIGNATURE_TREES[m.line][0];
  const st = STORY_FORMS[m.form].stats;
  const top = ['atk', 'def', 'spd'].sort((a, b) => st[b] - st[a])[0];
  return { atk: 'striker', def: 'guardian', spd: 'speedster' }[top];
}
// Let a Pokémon learn on its own (for a big backlog, like a new catch): keep walking the branch it's
// furthest along (its signature, then its first type, then its style), taking the option with a move
// or the most effects. Whatever AP is left over is saved.
function storyAutoLearn(m) {
  let s = { ...m, nodes: [...(m.nodes || [])], styles: [...(m.styles || [])] };
  for (let guard = 0; guard < 60; guard++) {
    const slot = storyBranchIds(s).find(id => id.startsWith('slot:'));
    if (slot) {
      const taken = s.styles.filter(Boolean);
      const rec = storyRecommendedStyle(s);
      s.styles[+slot.slice(5)] = taken.includes(rec) ? STYLE_IDS.find(k => !taken.includes(k)) : rec;
      continue;
    }
    const options = storyLearnable(s);
    if (!options.length) break;
    const depth = id => s.nodes.filter(x => x.startsWith(`${id}/`)).length;
    const rank = id => (id.startsWith('sig') ? 0 : id.startsWith('type') ? 1 : 2);
    options.sort((a, b) => depth(b.branchId) - depth(a.branchId) || rank(a.branchId) - rank(b.branchId) || a.tier - b.tier);
    const { branchId, tier } = options[0];
    const pair = branchById(branchId).tiers[tier];
    const score = n => (n.move ? 3 : 0) + Object.keys(n.perk || {}).length;
    const opt = score(pair[1]) > score(pair[0]) ? 1 : 0;
    const pickOpt = storyCanLearn(s, branchId, tier, opt).ok ? opt : 1 - opt;
    s.nodes.push(nodeId(branchId, tier, pickOpt));
  }
  return { ...s, apSaved: storyApTotal(s) };
}

// ---- Catching ----
function storyCatchRate(form) {
  const f = STORY_FORMS[form];
  const bst = f.stats.hp + f.stats.atk + f.stats.def + f.stats.spd;
  const rate = bst < 200 ? 0.6 : bst < 260 ? 0.48 : bst < 320 ? 0.36 : bst < 380 ? 0.26 : 0.16;
  return f.stage > 0 ? rate * 0.75 : rate;
}
function storyCatchChance(form, hpPct, bonusPct = 0) {
  return Math.max(0.03, Math.min(0.95, storyCatchRate(form) * (1.3 - hpPct) * 1.25 * (1 + bonusPct / 100)));
}
// Throwing a ball takes the attacker's turn (singles only). A catch ends the battle at once.
function throwBall(state, chance) {
  const teams = cloneTeams(state.teams);
  const target = teams[1][state.active[1]];
  const ok = Math.random() < chance;
  const shakes = ok ? 3 : Math.min(2, Math.floor(Math.random() * 3 * (chance + 0.3)));
  const event = { type: 'catch', side: 0, name: target.name, ok, shakes };
  const beat = { id: state.beatCounter, event, mechanicalText: narrate(event), aiText: null, snapshotAfter: makeSnapshot(teams, state.active) };
  return {
    ...state, teams, log: [...state.log, beat], beatCounter: state.beatCounter + 1, pendingAttackMove: null,
    initiator: ok ? state.initiator : 1, winner: ok ? 0 : state.winner, caught: ok ? state.active[1] : null,
  };
}
const CATCH_TEMPLATES = {
  ok: ['The Poké Ball wobbles once... twice... three times... CLICK! {name} was caught!', 'One shake, two shakes, three... and the ball goes still. Gotcha! {name} is yours!'],
  fail: ['The ball shakes {shakes}, then bursts open! {name} breaks free!', 'Argh! {name} pops right back out of the Poké Ball!', 'So close! {name} breaks out after {shakes}!'],
};

// ---- XP ----
// Experience from one battle: the foes' levels times a factor for the kind of battle, a catch-up
// boost for Pokémon behind the chapter's pace, full shares for those who fought and 60% for the bench.
const STORY_XP_KIND = { wild: 7, trainer: 10, rocket: 11, gym: 15, rival: 14, admin: 12, boss: 15, legend: 22, quest: 11 };
function storyBattleXp(foes, kind) {
  return Math.round(foes.reduce((a, f) => a + f.level, 0) * (STORY_XP_KIND[kind] || 8));
}
function storyGainXp(m, amount, pace) {
  // No catch-up: a Pokémon behind the chapter's pace earns normal XP, so levels come from the
  // battles you choose to fight. Training up to two levels ahead of the pace is full value; past
  // that, XP tapers off, down to 40%.
  const gap = pace - m.level;
  const boost = gap >= -2 ? 1 : Math.max(0.4, 1 + 0.12 * (gap + 2));
  const xpPct = (storyPerks(m).xp || 0);
  let xp = m.xp + Math.round(amount * boost * (1 + xpPct / 100));
  let level = m.level;
  while (level < STORY_MAX_LEVEL && xp >= xpToNext(level)) { xp -= xpToNext(level); level += 1; }
  return { ...m, xp, level };
}

// ===================== STORY MODE: KANTO =====================
// The story is a list of chapters, each a list of beats read in order: manga panels, choices,
// wild encounters, trainer and gym battles, gifts, and Pokémon Centers (heal + checkpoint). It
// follows the route, gym order and recurring characters of the show's first season, told in
// original words. {name} is the trainer, {partner} their partner's current form.
const STORY_CAST = {
  oak: { name: 'Professor Oak', color: '#C9A15E' }, gary: { name: 'Gary', color: '#8E7BE0' },
  misty: { name: 'Misty', color: '#4C93C7' }, brock: { name: 'Brock', color: '#AE9257' },
  jessie: { name: 'Jessie', color: '#C2405A' }, james: { name: 'James', color: '#6C7BD6' }, meowth: { name: 'Meowth', color: '#D9B54A' },
  jenny: { name: 'Officer Jenny', color: '#4F8FC0' }, joy: { name: 'Nurse Joy', color: '#E89CC6' },
  samurai: { name: 'Samurai', color: '#9CB02A' }, flint: { name: 'Flint', color: '#8B7355' }, seymour: { name: 'Seymour', color: '#9FB2E8' },
  melanie: { name: 'Melanie', color: '#5FA65A' }, salesman: { name: 'Salesman', color: '#E0A040' },
  surge: { name: 'Lt. Surge', color: '#E8C93A' }, sabrina: { name: 'Sabrina', color: '#E86B98' }, erika: { name: 'Erika', color: '#5FA65A' },
  koga: { name: 'Koga', color: '#9857A8' }, blaine: { name: 'Blaine', color: '#E2703E' }, giovanni: { name: 'Giovanni', color: '#C9A15E' },
  warden: { name: 'Safari Warden', color: '#7FB069' }, jeanette: { name: 'Jeanette', color: '#9CB02A' }, ritchie: { name: 'Ritchie', color: '#E2703E' },
};

// Beat builders.
const sP = (text, opts = {}) => ({ t: 'panel', text, ...opts });
const sS = (who, text, opts = {}) => ({ t: 'panel', who, text, ...opts });
const sC = (prompt, options, opts = {}) => ({ t: 'choice', prompt, options, ...opts });
const sW = (form, level, opts = {}) => ({ t: 'wild', form, level, ...opts });
const sX = (label, opts = {}) => ({ t: 'explore', label, ...opts });
const sB = (id, opts = {}) => ({ t: 'battle', id, ...opts });
const sH = (place, opts = {}) => ({ t: 'center', place, ...opts });
const sGift = (form, level, text, opts = {}) => ({ t: 'gift', form, level, text, ...opts });
const sItem = (item, n, text, opts = {}) => ({ t: 'item', item, n, text, ...opts });
const sBond = (n, text, opts = {}) => ({ t: 'bond', n, text, ...opts });
// A side quest: an optional run of beats at the end of a town's chapter, between its Gym and the
// road out. An offer card (TAKE THE QUEST, or NOT NOW, which passes it by for good), its steps (each
// tagged so a banner tracks progress), then a QUEST COMPLETE beat that pays out: vitamins, items,
// XP, AP for the partner, or a rare Pokémon (caught in one of the steps, or given as the reward).
function sQuest(id, title, giver, text, steps, reward, opts = {}) {
  const of = steps.length;
  const cond = opts.cond;
  return [
    { t: 'quest', id, title, giver, text, reward, len: of + 1, ...(cond ? { cond } : {}) },
    ...steps.map((b, i) => ({ ...b, q: { id, title, step: i + 1, of }, ...(cond && !b.cond ? { cond } : {}) })),
    { t: 'qdone', id, title, reward, q: { id, title, step: of, of }, ...(cond ? { cond } : {}) },
  ];
}
// A trainer met on a side quest.
const qT = (name, place, color, skill, bonus, team, taunt, lines = {}, opts = {}) => ({ name, kind: 'quest', color, place, skill, bonus, aceBonus: bonus, team: () => team, taunt, lines, ...opts });
const notPartner = line => s => s.partnerLine !== line;
const isPartner = line => s => s.partnerLine === line;

// Gary's partner is always the one that has the edge on yours.
const RIVAL_COUNTER = {
  Fire: ['Squirtle', 'Wartortle', 'Blastoise'], Rock: ['Squirtle', 'Wartortle', 'Blastoise'],
  Water: ['Bulbasaur', 'Ivysaur', 'Venusaur'], Ground: ['Bulbasaur', 'Ivysaur', 'Venusaur'],
  Grass: ['Growlithe', 'Growlithe', 'Arcanine'], Bug: ['Growlithe', 'Growlithe', 'Arcanine'],
  Electric: ['Nidoran', 'Nidorino', 'Nidoking'], Normal: ['Machop', 'Machoke', 'Machamp'],
  Ghost: ['Eevee', 'Eevee', 'Umbreon'], Psychic: ['Eevee', 'Eevee', 'Umbreon'],
  Dragon: ['Shellder', 'Shellder', 'Cloyster'], Fighting: ['Abra', 'Kadabra', 'Alakazam'],
};
function rivalPartnerForms(partnerLine) {
  return RIVAL_COUNTER[STORY_FORMS[partnerLine].types[0]] || RIVAL_COUNTER.Normal;
}

// Every trainer, Team Rocket and Gym battle in Kanto. `team` lists [form, level]; the partner
// (`ace`, an index) is the Pokémon their name is paired with on the versus splash.
const KANTO_TRAINERS = {
  gary1: { name: 'Gary', kind: 'rival', color: STORY_CAST.gary.color, arena: 'gary', place: 'Pallet Town', skill: 0.2,
    taunt: "Took you long enough, {name}! Let's see if you even know which end of a Poké Ball to throw.",
    team: () => [['Pidgey', 4]], lines: { last: 'Huh? Already?', win: "Smell ya later, {name}!", lose: "Beginner's luck. Enjoy it while it lasts!" } },
  rocket1: { name: 'Team Rocket', kind: 'rocket', base: 'rocket-kanto', place: 'Viridian City', skill: 0.15, bonus: -24,
    taunt: "This Pokémon Center's Pokémon are coming with us, twerp!", team: () => [['Ekans', 5], ['Koffing', 6]],
    lines: { last: "Meowth, do something!", win: 'Ha! Team Rocket wins at last!', lose: "We're blasting off agaaain!" } },
  samurai: { name: 'Samurai', kind: 'trainer', color: STORY_CAST.samurai.color, place: 'Viridian Forest', skill: 0.3, bonus: 21, aceBonus: 21, ace: 1,
    taunt: 'A trainer from Pallet Town. At last, a worthy opponent. Draw your Poké Ball!', team: () => [['Kakuna', 9], ['Metapod', 10]],
    lines: { ace: 'Metapod, harden your resolve!', win: 'Your training is not yet complete.', lose: 'I have much to learn. Go, and grow strong.' } },
  brock: { name: 'Brock', kind: 'gym', base: 'brock', place: 'Pewter Gym', skill: 0.65, bonus: -1, aceBonus: 5, ace: 1,
    taunt: "I'm Brock, Leader of the Pewter Gym. My rock-hard willpower shows in my Pokémon, and my partner is the toughest of all.",
    team: () => [['Geodude', 11], ['Onix', 13]], acePerks: { endure: true, dmgTaken: 8 },
    lines: { ace: 'Onix! Show them a wall they can never climb!', last: 'Onix, stand firm!', win: 'Rock-solid. Train harder and come back.', lose: 'You found the crack in my defense. The Boulder Badge is yours.' } },
  rocket2: { name: 'Team Rocket', kind: 'rocket', base: 'rocket-kanto', place: 'Mt. Moon', skill: 0.2, bonus: 4,
    taunt: 'That Moon Stone is going straight to the Boss, and so are those Clefairy!', team: () => [['Ekans', 14], ['Koffing', 14], ['Meowth', 14]],
    lines: { last: "It's all up to you, Meowth!", win: 'The Moon Stone is ours!', lose: "Team Rocket's blasting off agaaain!" } },
  misty: { name: 'Misty', kind: 'gym', base: 'misty', place: 'Cerulean Gym', skill: 0.7, bonus: 27, aceBonus: 33,
    taunt: "My policy is an all-out offensive with Water Pokémon! Today I'm not your travel buddy. I'm the Cerulean Gym Leader.",
    ace: 3, team: () => [['Staryu', 16], ['Goldeen', 16], ['Horsea', 16], ['Starmie', 19]], acePerks: { dodge: 12, typeDmg: { Water: 10 } },
    lines: { ace: 'Starmie, it\'s showtime!', last: "Starmie, don't let me down!", win: "Hmph! Come back when you're ready for the deep end.", lose: 'Fine. The Cascade Badge is yours. But you still owe me a bike!' } },
  surge: { name: 'Lt. Surge', kind: 'gym', base: 'surge', place: 'Vermilion Gym', skill: 0.7, bonus: 54, aceBonus: 62, ace: 3,
    taunt: "A baby trainer with a baby Pokémon! My Raichu is going to shock you all the way back to Pallet Town!",
    team: () => [['Voltorb', 20], ['Magnemite', 21], ['Pikachu', 21], ['Raichu', 24]], acePerks: { critChance: 6, typeDmg: { Electric: 12 } },
    lines: { ace: 'Raichu! Maximum voltage!', last: "Raichu, you're my lightning bolt!", win: 'Ha! Electrifying! Go home, baby.', lose: "Ha! You've got guts, kid. Take the Thunder Badge." } },
  gary2: { name: 'Gary', kind: 'rival', color: STORY_CAST.gary.color, arena: 'gary', place: 'Pokémon Tower', skill: 0.7, bonus: 44, aceBonus: 48, ace: 3,
    taunt: "Well, well. {name}. I've got six badges' worth of training on my team. How many have you got?",
    team: s => {
      const forms = rivalPartnerForms(s.partnerLine);
      const crew = [['Pidgeotto', 25], ['Krabby', 25], ['Raticate', 25], ['Nidorino', 25]].filter(([f]) => STORY_FORMS[f].line !== STORY_FORMS[forms[1]].line).slice(0, 3);
      return [...crew, [forms[1], 28]];
    },
    lines: { ace: "Time to show you who's boss!", last: "Don't get cocky, {name}!", win: "Smell ya later, loser!", lose: "Tch. Whatever. I'll see you at the League." } },
  sabrina: { name: 'Sabrina', kind: 'gym', base: 'sabrina', place: 'Saffron Gym', skill: 0.8, bonus: 60, aceBonus: 68, ace: 3,
    taunt: 'I saw you coming before you ever left Pallet Town. I also saw how this ends.',
    team: () => [['Abra', 25], ['Jynx', 26], ['Hypno', 27], ['Kadabra', 29]], acePerks: { dodge: 15, seDmg: 15 },
    lines: { ace: 'Kadabra. Show them the future.', last: 'Kadabra, focus.', win: 'Exactly as I foresaw.', lose: '...The Marsh Badge. Take it. And thank you.' } },
  rocket3: { name: 'Team Rocket', kind: 'rocket', base: 'rocket-kanto', place: 'Celadon City', skill: 0.25, bonus: 23,
    taunt: "The secret perfume formula is ours! And you're just in time to watch us leave with it!", team: () => [['Arbok', 30], ['Weezing', 30], ['Meowth', 30]],
    lines: { last: "Meowth, scratch 'em!", win: 'Victory smells sweet!', lose: 'Looks like Team Rocket\'s blasting off agaaain!' } },
  erika: { name: 'Erika', kind: 'gym', base: 'erika', place: 'Celadon Gym', skill: 0.75, bonus: 74, aceBonus: 82, ace: 3,
    taunt: 'You saved my Gloom from the fire. Now let me thank you properly, with a battle.',
    team: () => [['Weepinbell', 30], ['Exeggcute', 30], ['Parasect', 30], ['Gloom', 33]], acePerks: { drain: 15, secondWind: { below: 40, heal: 25 } },
    lines: { ace: 'Gloom, dear, it\'s your turn.', last: 'Gloom, bloom for me.', win: 'Such a lovely battle. Do come again.', lose: 'The Rainbow Badge is yours. Please, take this tea as well.' } },
  koga: { name: 'Koga', kind: 'gym', base: 'koga', place: 'Fuchsia Gym', skill: 0.8, bonus: 53, aceBonus: 61, ace: 3,
    taunt: "Ha! A child wanders into the ninja's house. My poison will teach you patience.",
    team: () => [['Golbat', 31], ['Weezing', 31], ['Muk', 31], ['Venomoth', 34]], acePerks: { thorns: 12, ramp: { pct: 6, max: 24 } },
    lines: { ace: 'Venomoth! Strike from the shadows!', last: 'Venomoth, end this.', win: 'Patience, child. Return when you have it.', lose: 'Hmph. Your instincts are sharp. The Soul Badge is yours.' } },
  blaine: { name: 'Blaine', kind: 'gym', base: 'blaine', place: 'Cinnabar Gym', skill: 0.85, bonus: 54, aceBonus: 62, ace: 3,
    taunt: 'Fire burns away everything weak! Show me your answer, not in words, but in battle!',
    team: () => [['Ninetales', 36], ['Rapidash', 36], ['Arcanine', 36], ['Magmar', 39]], acePerks: { typeDmg: { Fire: 15 }, lowHp: [{ below: 34, pct: 30 }] },
    lines: { ace: 'Magmar! Turn up the heat!', last: 'Magmar, erupt!', win: 'Wrong answer! Cool off and try again.', lose: 'Your fire burns hot, kid! The Volcano Badge is yours.' } },
  rocket4: { name: 'Team Rocket', kind: 'rocket', base: 'rocket-kanto', place: 'Viridian Gym', skill: 0.3, bonus: 39,
    taunt: "The Boss is busy, twerp. You'll have to get through us first!", team: () => [['Arbok', 39], ['Weezing', 39], ['Victreebel', 39], ['Meowth', 39]],
    lines: { last: 'Meowth! Fury Swipes, now!', win: 'The Boss will promote us for this!', lose: "We're blasting off agaaain!" } },
  giovanni: { name: 'Giovanni', kind: 'gym', base: 'giovanni', place: 'Viridian Gym', skill: 0.85, bonus: 39, aceBonus: 47, ace: 4,
    taunt: "So you're the child who keeps embarrassing my agents. Let me show you real power.",
    team: () => [['Rhyhorn', 39], ['Dugtrio', 39], ['Nidoking', 39], ['Kangaskhan', 39], ['Persian', 42]], acePerks: { critChance: 8, firstHit: 25, dodge: 10 },
    lines: { ace: 'Persian. Finish this.', last: 'Persian, do not fail me.', win: 'As expected. Go home, child.', lose: '...Take the Earth Badge. We will meet again.' } },
  jeanette: { name: 'Jeanette', kind: 'trainer', color: STORY_CAST.jeanette.color, place: 'Indigo Plateau', skill: 0.6, bonus: 63, aceBonus: 71, ace: 3,
    taunt: 'My Bellsprout beat every trainer at my school. Yours will be no different.',
    team: () => [['Beedrill', 42], ['Scyther', 42], ['Weepinbell', 42], ['Bellsprout', 45]], acePerks: { dodge: 15, counterDmg: 20 },
    lines: { ace: 'Bellsprout, wrap them up!', last: 'Bellsprout, you can do it!', win: 'Just like at school.', lose: 'You and your Pokémon really trust each other.' } },
  ritchie: { name: 'Ritchie', kind: 'trainer', color: STORY_CAST.ritchie.color, place: 'Indigo Plateau', skill: 0.65, bonus: 47, aceBonus: 55, ace: 4,
    taunt: "I'm Ritchie, and this is Sparky! Let's make it a battle we'll both remember!",
    team: () => [['Butterfree', 43], ['Charmeleon', 43], ['Pidgeotto', 43], ['Rhyhorn', 43], ['Pikachu', 46]], acePerks: { stat: { spd: 10 }, typeDmg: { Electric: 12 } },
    lines: { ace: 'Sparky, I choose you!', last: 'Come on, Sparky!', win: 'Great battle! See you in the next round... oh, wait.', lose: "That was amazing! Go win the whole thing, okay?" } },
  gary3: { name: 'Gary', kind: 'rival', color: STORY_CAST.gary.color, arena: 'gary', place: 'Indigo League Final', skill: 0.85, bonus: 29, aceBonus: 35, ace: 4,
    taunt: "The final, {name}. Just like I always said. You versus me, and I'm going to win.",
    team: s => {
      const forms = rivalPartnerForms(s.partnerLine);
      const crew = [['Pidgeot', 43], ['Nidoking', 43], ['Arcanine', 43], ['Kingler', 43], ['Golem', 43]].filter(([f]) => STORY_FORMS[f].line !== STORY_FORMS[forms[2]].line).slice(0, 4);
      return [...crew, [forms[2], 46]];
    }, acePerks: { critChance: 8, lowHp: [{ below: 50, pct: 20 }], dmgTaken: 8 },
    lines: { ace: 'This is it. Everything I have!', last: "No way. Not to you. Not today!", win: "Told you, {name}. I'm the best there is.", lose: '...Okay. You win, {name}. Smell ya later. Champ.' } },
};

const KANTO_CHAPTERS = [
  { id: 'pallet', title: 'Pallet Town', place: 'Route 1', pace: 6, color: '#5FA65A',
    wild: [['Pidgey', 2, 4, 3], ['Rattata', 2, 4, 3], ['Spearow', 3, 5, 2]],
    beats: [
      sP('Pallet Town. The morning you have waited ten years for.'),
      sP('You were supposed to be at Professor Oak\'s lab at eight. The clock says nine-fifteen.'),
      sS('oak', "Ah, {name}! The other new trainers left an hour ago. But one Poké Ball is still on the table, and I have a feeling it was waiting for you."),
      sP('The ball clicks open. {partner} blinks up at you... and decides you will do.'),
      sP('It takes one look at the Poké Ball and turns its back on it. Fine. It can walk beside you.', { cond: isPartner('Pikachu') }),
      sS('gary', "Hey, {name}! Overslept, huh? I've already caught two Pokémon while you were snoring."),
      sC('Gary wants a battle, right here outside the lab.', [
        { label: 'Bring it on!', reply: 'You square up. {partner} squares up too.' },
        { label: 'Not today', reply: 'Gary shrugs. "Scared? Figures. Smell ya later!"', skip: 1 },
      ]),
      sB('gary1'),
      sS('oak', 'Take these five Poké Balls. Remember: weaken a wild Pokémon first. A healthy one will break right out.'),
      sItem('ball', 5, 'You got 5 Poké Balls!'),
      sH('Pallet Town', { label: "Professor Oak's lab" }),
      sP('Route 1. The tall grass sways. Something in it is very interested in {partner}.'),
      sW('Rattata', 3, { text: 'A wild Rattata leaps out, teeth first!' }),
      sX('Explore Route 1'),
      sP('A pebble you kicked bounces off the wrong bird. A Spearow shrieks, and the sky fills with wings.'),
      sW('Spearow', 4, { text: 'The Spearow flock dives!', team: [['Spearow', 4], ['Spearow', 5]] }),
      sP('Rain hammers the road. {partner} stands between you and the flock, soaked, shaking, and refusing to move.'),
      sP('You stand beside it. Together you face the storm, and the flock breaks and scatters into the clouds.'),
      sBond(1, '{partner} trusts you a little more.'),
      sP('Through a gap in the clouds, a rainbow-winged bird sails over the mountains. You will never forget it.'),
      sP('You also borrowed a bike from a girl fishing by the river. Borrowed. It is... a little scorched now.'),
    ] },
  { id: 'viridian', title: 'Viridian City', place: 'Viridian Forest', pace: 9, color: '#7FB069',
    wild: [['Caterpie', 3, 6, 3], ['Weedle', 3, 6, 3], ['Metapod', 6, 8, 1], ['Kakuna', 6, 8, 1], ['Pidgey', 4, 6, 2], ['Pikachu', 5, 7, 1]],
    beats: [
      sS('jenny', "Hold it! You can't ride into Viridian City with a hurt Pokémon on... is that bike on fire?"),
      sP('The Pokémon Center. Nurse Joy whisks {partner} away while you drip on the carpet.'),
      sH('Viridian City'),
      sS('misty', "THERE you are! That was MY bike! I'm following you until you pay me back. Every. Last. Cent."),
      sP('The skylight shatters. Two figures in white drop in on ropes, and a talking Meowth lands on its feet.'),
      sS('jessie', 'Team Rocket is here to collect every Pokémon in this Center, twerps!'),
      sS('meowth', "Dat's right! Hand 'em over!"),
      sB('rocket1'),
      sP('Team Rocket goes flying through the roof. A tiny twinkle in the sky, and they are gone.'),
      sP('Viridian Forest. The trees close in, and every branch seems to wriggle.'),
      sS('misty', 'Bugs. Why did it have to be BUGS?'),
      sW('Caterpie', 4, { text: 'A Caterpie peeks out of a leaf. Misty screams. It looks very hurt by that.' }),
      sX('Explore Viridian Forest'),
      sP('A boy in samurai armor steps out from behind a tree, back straight as a sword.'),
      sB('samurai'),
      sP('A low buzzing. Then a louder one. Then a whole swarm of Beedrill pours out of the trees!'),
      sW('Beedrill', 8, { text: 'The swarm leader blocks the path!', noCatch: false }),
      sP('Past the edge of the forest, Pewter City rises out of the rocks.'),
    ] },
  { id: 'pewter', title: 'Pewter City', place: 'Route 3', pace: 12, color: '#AE9257',
    wild: [['Geodude', 7, 10, 3], ['Sandshrew', 7, 10, 2], ['Spearow', 7, 9, 2], ['Jigglypuff', 8, 10, 1], ['Mankey', 8, 10, 1]],
    beats: [
      sP('Pewter City: gray as stone, and proud of it.'),
      sH('Pewter City'),
      sP('A man in a floppy hat sells "rare stones" outside the gym. He seems to know a lot about its Leader.'),
      sS('flint', "Brock's strong. But a trainer with heart can always find a way around a wall of rock."),
      sC('Flint offers to help you train.', [
        { label: 'Charge up at the old hydro plant', reply: "Sparks fly, and {partner} comes out buzzing with energy.", bond: 1 },
        { label: 'Run drills on the rocky trail', reply: 'Your whole team scrambles over the boulders until sunset.', xp: 60 },
      ]),
      sX('Train on Route 3'),
      sP('The Pewter Gym. Dark inside, until the floodlights slam on over a field of boulders.'),
      sB('brock'),
      sS('brock', "Truth is, I've always wanted to be a Pokémon Breeder. Mind if I travel with you?"),
      sP('Brock joins your journey. Dinner just got a lot better.'),
    ] },
  { id: 'mtmoon', title: 'Mt. Moon', place: 'Mt. Moon', pace: 15, color: '#9FB2E8',
    wild: [['Zubat', 10, 13, 4], ['Geodude', 10, 13, 2], ['Paras', 10, 13, 2], ['Clefairy', 11, 13, 1], ['Sandshrew', 10, 12, 1]],
    beats: [
      sP("Mt. Moon. Somebody has been smashing the cave's lights, and the Zubat are furious about it."),
      sH('Mt. Moon', { label: 'The Pokémon Center at the foot of Mt. Moon' }),
      sS('seymour', 'Please, help me! Thieves are after the Moon Stone. Without it, the Clefairy will have nowhere to dance!'),
      sX('Explore Mt. Moon'),
      sP('Deep inside, a giant stone glows pale and silver. A ring of Clefairy circles it, hand in hand.'),
      sS('jessie', 'That Moon Stone belongs to the Boss now. And so do those pink puffballs!'),
      sB('rocket2'),
      sC('The Clefairy offer you a chip of their Moon Stone.', [
        { label: 'Leave it with them', reply: '{partner} watches the Clefairy dance under the moon until it falls asleep on your lap.', bond: 1 },
        { label: 'Thank them and take it', reply: 'As you leave, one Clefairy hops after you, clutching the chip. It wants to come along!', gift: ['Clefairy', 13] },
      ]),
      sP('You come out the far side of the mountain under a sky full of stars.'),
    ] },
  { id: 'cerulean', title: 'Cerulean City', place: 'Cerulean Cape', pace: 18, color: '#4C93C7',
    wild: [['Oddish', 13, 16, 2], ['Bellsprout', 13, 16, 2], ['Goldeen', 13, 16, 2], ['Psyduck', 14, 16, 2], ['Krabby', 13, 16, 2], ['Horsea', 13, 16, 1]],
    beats: [
      sP('Cerulean City. Misty goes very quiet as the gym\'s blue dome comes into view.'),
      sH('Cerulean City'),
      sP('Inside, three sisters in sparkling costumes rehearse a water ballet. They wave at Misty like she is still twelve.'),
      sS('misty', "...This is my home. My sisters run the gym now. But today, the battle is mine."),
      sX('Explore Cerulean Cape'),
      sP('Misty walks to the far end of the pool. She is not your travel buddy now. She is a Gym Leader.'),
      sB('misty'),
    ] },
  { id: 'runaways', title: 'The Road South', place: 'Route 5', pace: 20, color: '#5FA65A',
    wild: [['Oddish', 15, 18, 2], ['Bellsprout', 15, 18, 2], ['Meowth', 15, 18, 2], ['Mankey', 15, 18, 2], ['Ekans', 15, 18, 2], ['Drowzee', 16, 18, 1]],
    beats: [
      sH('Cerulean City'),
      sP('South of Cerulean, the road splits into three quiet trails. Each one has a story waiting at the end.'),
      sP('In a hidden village, hurt Pokémon are cared for by a girl and one very stubborn Bulbasaur.', { cond: notPartner('Bulbasaur') }),
      sS('melanie', "Bulbasaur protects this village. If you want it to come with you, it'll want to test you first.", { cond: notPartner('Bulbasaur') }),
      sC('Bulbasaur plants itself in the path, vines ready.', [
        { label: 'Accept its challenge', reply: 'Bulbasaur nods once. It respects that.' },
        { label: 'Leave the village in peace', reply: 'Bulbasaur watches you go. {partner} bows to it on the way out.', bond: 1, skip: 1 },
      ], { cond: notPartner('Bulbasaur') }),
      sW('Bulbasaur', 15, { text: 'Bulbasaur wants to see what you are made of!', join: true, cond: notPartner('Bulbasaur') }),
      sP('Under a rock in the pouring rain, a Charmander waits for a trainer who is never coming back.', { cond: notPartner('Charmander') }),
      sC("Its tail flame is getting smaller. Rain hisses on it.", [
        { label: 'Carry it to the Pokémon Center', reply: 'You run all the way. By morning its flame is roaring, and it will not leave your side.', gift: ['Charmander', 15] },
        { label: 'Leave it for its trainer', reply: 'Misty glares at you the whole way down the road.' },
      ], { cond: notPartner('Charmander') }),
      sP('Water guns from every bush! A gang of Squirtle in sunglasses has you surrounded. The Squirtle Squad!', { cond: notPartner('Squirtle') }),
      sW('Squirtle', 16, { text: 'The Squirtle Squad attacks!', team: [['Squirtle', 15], ['Squirtle', 16]], noCatch: true, cond: notPartner('Squirtle') }),
      sC("Smoke! The squad's leader is trapped by a fire, and its friends are panicking.", [
        { label: 'Help put out the fire', reply: 'The leader puts its sunglasses on you. It is coming with you now.', gift: ['Squirtle', 15] },
        { label: 'Let the squad handle it', reply: 'The squad puts out the fire together, then sprays you for good measure.', xp: 120 },
      ], { cond: notPartner('Squirtle') }),
      sX('Explore Route 5'),
      sP('The sea breeze smells like salt and adventure. Vermilion City is just ahead.'),
    ] },
  { id: 'vermilion', title: 'Vermilion City', place: "Diglett's Cave", pace: 22, color: '#E8C93A',
    wild: [['Diglett', 17, 20, 3], ['Voltorb', 17, 20, 2], ['Magnemite', 17, 20, 2], ['Krabby', 17, 20, 1], ['Tentacool', 17, 20, 2], ['Pikachu', 18, 20, 1]],
    beats: [
      sP('Vermilion City. Every Pokémon resting at the Pokémon Center was hurt by the same gym.'),
      sH('Vermilion City'),
      sS('joy', "Lt. Surge's Raichu is ruthless. People say evolving is what makes a Pokémon that strong."),
      sS('joy', 'Have you thought about using a Thunder Stone on your Pikachu?', { cond: isPartner('Pikachu') }),
      sC('The Thunder Stone crackles in your open hand.', [
        { label: 'Let Pikachu decide', reply: 'Pikachu pushes the stone away. It wants to win as itself. You have never been prouder.', stay: true, bond: 1 },
        { label: 'Keep the stone for later', reply: 'You tuck the stone away. Pikachu can evolve whenever it is ready.' },
      ], { cond: isPartner('Pikachu') }),
      sP('Down at the docks, a man in a very loud suit sells "golden" Magikarp out of a bucket.'),
      sC('"Only two Poké Balls! It lays golden eggs! Trust me!"', [
        { label: 'Buy the Magikarp', reply: 'Magikarp flops into your arms. It is not golden. It does not care.', cost: ['ball', 2], gift: ['Magikarp', 15], cond: notPartner('Magikarp') },
        { label: 'Buy the Magikarp', reply: 'The salesman sees your Magikarp and quietly walks away.', cond: isPartner('Magikarp'), bond: 1 },
        { label: 'No thanks', reply: 'Somewhere behind you, a man with lavender hair buys it instead.' },
      ]),
      sX("Explore Diglett's Cave"),
      sB('surge'),
    ] },
  { id: 'saffron', title: 'Lavender & Saffron', place: 'Pokémon Tower', pace: 26, color: '#6F5C96',
    wild: [['Gastly', 20, 24, 4], ['Cubone', 20, 24, 2], ['Drowzee', 20, 24, 2], ['Abra', 20, 23, 1], ['Haunter', 23, 25, 1]],
    beats: [
      sP('Saffron City\'s gym belongs to Sabrina, a psychic who turns challengers into dolls. Literally.'),
      sS('brock', 'They say you need a Ghost-type to stand a chance against her. And the ghosts are in Lavender Town.'),
      sP('Lavender Town. The old Pokémon Tower creaks in the wind. Something giggles on the top floor.'),
      sH('Lavender Town'),
      sX('Explore Pokémon Tower'),
      sS('gary', "Well, well. {name}. Still lagging behind? Come on, let's see what you've got."),
      sB('gary2'),
      sP('On the top floor, a Haunter tells you a joke. A bad one. It laughs at its own punchline, then decides to follow you.', { cond: notPartner('Gastly') }),
      sGift('Haunter', 25, 'Haunter floats down onto your shoulder, still giggling. It has made up its mind: it is coming with you.', { cond: notPartner('Gastly') }),
      sP('On the top floor, {partner} meets an old Haunter. They play tricks on each other until dawn.', { cond: isPartner('Gastly') }),
      sBond(2, '{partner} learned a few new tricks.', { cond: isPartner('Gastly') }),
      sH('Saffron City'),
      sS('sabrina', 'I saw you coming before you ever left Pallet Town.'),
      sB('sabrina'),
      sP('Then Haunter starts its routine. Sabrina tries to keep a straight face. She fails. She laughs for the first time in years.', { cond: notPartner('Gastly') }),
    ] },
  { id: 'celadon', title: 'Celadon City', place: 'Route 7', pace: 29, color: '#5FA65A',
    wild: [['Oddish', 24, 27, 2], ['Gloom', 26, 28, 1], ['Bellsprout', 24, 27, 2], ['Weepinbell', 26, 28, 1], ['Meowth', 24, 27, 2], ['Grimer', 24, 27, 2]],
    beats: [
      sP('Celadon City smells like perfume. Celadon City smells like a LOT of perfume.'),
      sS('misty', "Ooh, a perfume shop! ...What do you mean it smells terrible? Your loss."),
      sP('A sign on the gym door: NO ONE WHO HATES PERFUME. You may have said that a little too loudly.'),
      sC('How do you get in?', [
        { label: 'Sneak in disguised', reply: 'Misty lends you a wig and a ribbon. It is a very convincing disguise. Nobody asks questions.' },
        { label: 'Knock politely and apologize', reply: 'Erika herself opens the door. "Manners! How refreshing. Do come in."', bond: 1 },
      ]),
      sH('Celadon City'),
      sX('Explore Route 7'),
      sP('Smoke! Team Rocket has set the perfume factory on fire to steal the secret formula!'),
      sB('rocket3'),
      sP("You carry Erika's Gloom out of the smoke. Its stinky perfume wakes everyone up. Literally saved by the smell."),
      sH('Celadon City'),
      sS('erika', 'You saved my Gloom from the fire. Rest up. Then, a proper thank-you: a Gym battle.'),
      sB('erika'),
      sItem('tea', 1, 'Erika gave you a Reset Tea! A Pokémon that drinks it can forget everything it learned and start its training over.'),
    ] },
  { id: 'fuchsia', title: 'Fuchsia City', place: 'Safari Zone', pace: 32, color: '#9857A8',
    wild: [['Tauros', 27, 30, 2], ['Rhyhorn', 27, 30, 2], ['Exeggcute', 27, 30, 2], ['Kangaskhan', 28, 30, 1], ['Nidoran', 27, 30, 2], ['Doduo', 27, 30, 2], ['Venonat', 27, 30, 2], ['Scyther', 28, 30, 1], ['Paras', 27, 30, 1]],
    beats: [
      sP('Fuchsia City. The Safari Zone is right outside town, and it is packed with Pokémon you have never seen.'),
      sH('Fuchsia City'),
      sS('warden', 'Pokémon in the Safari Zone are a little easier to catch. Just a little. Good luck!'),
      sX('Explore the Safari Zone', { catchBonus: 25 }),
      sS('warden', 'They say a Dratini lives in the dragon pond. Nobody has seen it in years.', { cond: notPartner('Dratini') }),
      sC('Wait by the dragon pond until dusk?', [
        { label: 'Wait', reply: 'The water ripples. Something long and blue rises into the last light.' },
        { label: 'Move on', reply: 'You leave the legend in peace. {partner} looks back once.', bond: 1, skip: 1 },
      ], { cond: notPartner('Dratini') }),
      sW('Dratini', 29, { text: 'The legendary Dratini of the Safari Zone!', cond: notPartner('Dratini') }),
      sP('Your {partner} stares into the dragon pond. Something deep in the water calls back to it.', { cond: isPartner('Dratini') }),
      sBond(2, '{partner} feels the call of its kin.', { cond: isPartner('Dratini') }),
      sH('Fuchsia City'),
      sP('The Fuchsia Gym looks empty. Then the walls start to move. Ninja!'),
      sB('koga'),
    ] },
  { id: 'cinnabar', title: 'Cinnabar Island', place: 'Cinnabar Volcano', pace: 35, color: '#E2703E',
    wild: [['Growlithe', 30, 33, 2], ['Ponyta', 30, 33, 2], ['Vulpix', 30, 33, 2], ['Magmar', 32, 34, 1], ['Koffing', 30, 33, 2], ['Tentacool', 30, 33, 1], ['Grimer', 30, 33, 1]],
    beats: [
      sP('Cinnabar Island. The gym is locked tight, and a strange old man at the Pokémon Center keeps asking riddles.'),
      sH('Cinnabar Island'),
      sC('"Riddle me this! I burn on the tip of a tail, and if I ever go out, so does my owner. What Pokémon am I?"', [
        { label: 'Charmander', reply: '"Correct!" The old man cackles.', bond: 1 },
        { label: 'Ponyta', reply: '"Wrong! Its whole mane is fire, not just a tail!"' },
        { label: 'Vulpix', reply: '"Wrong! Lovely tails, but none of them is lit!"' },
      ]),
      sC('"Riddle two! What gets wetter and wetter the more it dries?"', [
        { label: 'A Water Gun', reply: '"Wrong! Think smaller. Fluffier."' },
        { label: 'A towel', reply: '"Correct! Hah! You might just be worthy!"', bond: 1 },
        { label: 'A Squirtle', reply: '"A Squirtle?! No!"' },
      ]),
      sP('The old man rips off his disguise. It is Blaine, the Gym Leader, and his gym is inside the volcano!'),
      sX('Explore Cinnabar Volcano'),
      sB('blaine'),
    ] },
  { id: 'earth', title: 'Viridian Gym', place: 'Route 22', pace: 38, color: '#C9A15E',
    wild: [['Nidorino', 33, 36, 2], ['Rhyhorn', 33, 36, 2], ['Machoke', 34, 36, 1], ['Graveler', 34, 36, 1], ['Sandslash', 33, 36, 2], ['Fearow', 33, 36, 2]],
    beats: [
      sP('One badge left. The Viridian Gym, the one that was locked on the very first day of your journey.'),
      sP('Its doors are open now. Painted on the floor inside is a giant red R.'),
      sS('misty', 'Wait. The Leader of the Viridian Gym is the BOSS of Team Rocket?!'),
      sH('Viridian City'),
      sX('Explore Route 22'),
      sS('jessie', 'Not so fast, twerp! The Boss is busy, and you are not getting past us!'),
      sB('rocket4'),
      sP('Team Rocket goes sailing over Viridian Forest. The gym goes quiet. Somewhere inside, a cat purrs.'),
      sH('Viridian City'),
      sS('giovanni', 'Welcome to the Viridian Gym. I have been expecting you for some time.'),
      sB('giovanni'),
    ] },
  { id: 'indigo', title: 'Indigo League', place: 'Victory Road', pace: 42, color: '#D9B54A',
    wild: [['Machoke', 36, 40, 2], ['Graveler', 36, 40, 2], ['Golbat', 36, 40, 2], ['Onix', 36, 40, 1], ['Marowak', 36, 40, 1], ['Primeape', 36, 40, 1]],
    beats: [
      sP('Eight badges. The Indigo Plateau. A runner carries the League flame into the stadium, and the crowd roars.'),
      sH('Indigo Plateau'),
      sX('Train on Victory Road'),
      sP('Round one. Your opponent walks out with a smile and a Bellsprout.'),
      sB('jeanette'),
      sH('Indigo Plateau'),
      sP('The next round. A boy with a cap a lot like yours waves from across the field.'),
      sB('ritchie'),
      sH('Indigo Plateau'),
      sS('gary', "Of course it's you. The final. Me versus you, {name}. Just like I always said."),
      sB('gary3'),
      sP('The crowd is on its feet. Gary stares at his last empty Poké Ball for a long time. Then he smiles.'),
      sP('You stand in the middle of the stadium with {partner} beside you. Kanto is behind you now.'),
      sP('Somewhere over the mountains, a rainbow-winged bird circles once, then flies west, toward Johto.'),
    ] },
];
const STORY_REGIONS = { kanto: { id: 'kanto', name: 'Kanto', chapters: KANTO_CHAPTERS, trainers: KANTO_TRAINERS, start: 5, startPlace: 'Pallet Town', xpMult: 1, xpLate: [26, 0.8] } };

// ===================== STORY MODE: JOHTO =====================
// The Kanto team sails on to Johto: New Bark Town, eight gyms in the order of the show, Team
// Rocket, the Lake of Rage, the legends of Ecruteak and the Whirl Islands, and the Silver Conference.
Object.assign(STORY_CAST, {
  elm: { name: 'Professor Elm', color: '#7FB069' }, kurt: { name: 'Kurt', color: '#C9A15E' }, kimono: { name: 'Kimono Girl', color: '#E89CC6' },
  falkner: { name: 'Falkner', color: '#9FB2E8' }, bugsy: { name: 'Bugsy', color: '#9CB02A' }, whitney: { name: 'Whitney', color: '#E89CC6' },
  morty: { name: 'Morty', color: '#6F5C96' }, chuck: { name: 'Chuck', color: '#C0503D' }, jasmine: { name: 'Jasmine', color: '#8FA0AC' },
  pryce: { name: 'Pryce', color: '#7FD1C8' }, clair: { name: 'Clair', color: '#5D6FE8' }, lance: { name: 'Lance', color: '#C2405A' },
  elder: { name: 'Dragon Clan Elder', color: '#5D6FE8' }, jackson: { name: 'Jackson', color: '#5FA65A' }, harrison: { name: 'Harrison', color: '#E2703E' },
  butch: { name: 'Butch', color: '#6C7BD6' }, cassidy: { name: 'Cassidy', color: '#C2405A' },
});

function rivalCrew(partnerForm, level, pool, n) {
  return pool.filter(f => STORY_FORMS[f].line !== STORY_FORMS[partnerForm].line).slice(0, n).map(f => [f, level]);
}

const JOHTO_TRAINERS = {
  gary4: { name: 'Gary', kind: 'rival', color: STORY_CAST.gary.color, arena: 'gary', place: 'New Bark Town', skill: 0.8, ace: 2, bonus: 54, aceBonus: 59,
    taunt: "{name}! Figured you'd follow me to Johto. I've been training nonstop since the League. Let's see if you have too.",
    team: s => { const f = rivalPartnerForms(s.partnerLine)[2]; return [...rivalCrew(f, 43, ['Scizor', 'Arcanine', 'Golem'], 2), [f, 46]]; },
    acePerks: { critChance: 6, dmgTaken: 6 },
    lines: { ace: 'Show them how we trained!', last: "Not yet, {name}!", win: 'Still a step behind me. Smell ya later!', lose: "Huh. You really did get stronger. See you at the Silver Conference." } },
  rocketJ1: { name: 'Team Rocket', kind: 'rocket', base: 'rocket-johto', place: 'Violet City', skill: 0.3, bonus: 53,
    taunt: "We followed you across the sea, twerp! Every Pokémon in Johto is ours for the taking!", team: () => [['Arbok', 45], ['Weezing', 45], ['Victreebel', 45], ['Meowth', 44]],
    lines: { last: "Meowth! Do something heroic!", win: 'Johto is ours!', lose: "We're blasting off agaaain!" } },
  falkner: { name: 'Falkner', kind: 'gym', base: 'falkner', place: 'Violet Gym', skill: 0.8, ace: 3, bonus: 66, aceBonus: 74,
    taunt: 'My father taught me that Flying Pokémon are the most elegant of all. Let me show you their true power.',
    team: () => [['Noctowl', 46], ['Dodrio', 46], ['Fearow', 46], ['Pidgeot', 49]], acePerks: { dodge: 12, firstHit: 25 },
    lines: { ace: 'Pidgeot! Take to the skies!', last: 'Pidgeot, one more dive!', win: 'Grounded. Try again when you can fly.', lose: 'You clipped our wings. The Zephyr Badge is yours.' } },
  rocketJ2: { name: 'Butch & Cassidy', kind: 'rocket', base: 'rocket-johto', place: 'Slowpoke Well', skill: 0.35, bonus: 44, color: '#6C7BD6',
    taunt: "It's Butch! ...and it's never Botch. Slowpoke tails sell for a fortune, kid. Beat it.", team: () => [['Raticate', 47], ['Houndoom', 47], ['Weezing', 46], ['Golbat', 46]],
    lines: { last: 'Cassidy, I thought you said this would be easy!', win: 'The tails are ours!', lose: "This isn't over! We're blasting off!" } },
  bugsy: { name: 'Bugsy', kind: 'gym', base: 'bugsy', place: 'Azalea Gym', skill: 0.8, ace: 3, bonus: 92, aceBonus: 100,
    taunt: "I've studied Bug Pokémon my whole life. I know every one of their strengths. Let me show you!",
    team: () => [['Ariados', 48], ['Butterfree', 48], ['Ledian', 48], ['Scyther', 51]], acePerks: { critChance: 8, stat: { spd: 10 } },
    lines: { ace: 'Scyther, show them your blades!', last: 'Scyther, faster!', win: 'Bugs are amazing, right?', lose: 'Wow, you studied too! The Hive Badge is yours.' } },
  whitney: { name: 'Whitney', kind: 'gym', base: 'whitney', place: 'Goldenrod Gym', skill: 0.85, ace: 3, bonus: 43, aceBonus: 51,
    taunt: "Heehee! You're cute! My Miltank's gonna roll right over you, though!",
    team: () => [['Clefable', 50], ['Granbull', 50], ['Wigglytuff', 50], ['Miltank', 53]], acePerks: { ramp: { pct: 8, max: 32 }, secondWind: { below: 40, heal: 30 } },
    lines: { ace: 'Miltank, Rollout! Rollout! ROLLOUT!', last: "Miltank, don't you dare lose!", win: 'Yay! Miltank wins!', lose: 'Waaah! ...Okay. Fine. The Plain Badge is yours. Sniff.' } },
  morty: { name: 'Morty', kind: 'gym', base: 'morty', place: 'Ecruteak Gym', skill: 0.85, ace: 3, bonus: 77, aceBonus: 85,
    taunt: "I've trained all my life to meet the legendary Pokémon. Let me see if you have what it takes to stand beside me.",
    team: () => [['Haunter', 52], ['Haunter', 52], ['Noctowl', 52], ['Gengar', 55]], acePerks: { dodge: 15, drain: 12 },
    lines: { ace: 'Gengar, rise from the shadows.', last: 'Gengar... show them the fog.', win: 'The fog swallows another challenger.', lose: 'You cut through the fog. The Fog Badge is yours.' } },
  chuck: { name: 'Chuck', kind: 'gym', base: 'chuck', place: 'Cianwood Gym', skill: 0.85, ace: 3, bonus: 60, aceBonus: 68,
    taunt: 'WAHAHAH! You came all the way across the sea? Then show me your fighting spirit!',
    team: () => [['Primeape', 54], ['Machoke', 54], ['Hitmonlee', 54], ['Poliwrath', 57]], acePerks: { counterDmg: 25, lowHp: [{ below: 50, pct: 20 }] },
    lines: { ace: 'Poliwrath! Show them our training!', last: 'Poliwrath! Never give up!', win: 'WAHAHAH! Back to the waterfall with you!', lose: 'WAHAHAH! What spirit! The Storm Badge is yours!' } },
  jasmine: { name: 'Jasmine', kind: 'gym', base: 'jasmine', place: 'Olivine Gym', skill: 0.85, ace: 3, bonus: 21, aceBonus: 29,
    taunt: "Thank you for saving Amphy. Now... I'll battle you with everything I have. Steel never bends.",
    team: () => [['Magneton', 56], ['Skarmory', 56], ['Scizor', 56], ['Steelix', 59]], acePerks: { dmgTaken: 12, thorns: 10 },
    lines: { ace: 'Steelix... please, protect us.', last: 'Steelix, hold on!', win: 'Steel does not break.', lose: 'You were so strong. The Mineral Badge is yours.' } },
  rocketJ3: { name: 'Team Rocket', kind: 'rocket', base: 'rocket-johto', place: 'Mahogany Town', skill: 0.35, bonus: 59,
    taunt: "Our secret signal is making Pokémon evolve all over the lake! And you're too late to stop it, twerp!", team: () => [['Wobbuffet', 57], ['Victreebel', 57], ['Arbok', 56], ['Meowth', 56]],
    lines: { last: "Wobbuffet, don't just stand there!", win: "The signal stays on!", lose: "Team Rocket's blasting off agaaain!" } },
  pryce: { name: 'Pryce', kind: 'gym', base: 'pryce', place: 'Mahogany Gym', skill: 0.85, ace: 3, bonus: 59, aceBonus: 67,
    taunt: "Hmph. Fifty years I've trained with Ice-type Pokémon. Show me that your warmth can survive the cold.",
    team: () => [['Dewgong', 58], ['Sneasel', 58], ['Jynx', 58], ['Piloswine', 61]], acePerks: { dmgTaken: 10, seDmg: 15 },
    lines: { ace: 'Piloswine. As we practiced.', last: 'Piloswine, endure the storm.', win: 'Too warm-blooded. Come back when you have learned patience.', lose: 'Hmph. You thawed an old man. Take the Glacier Badge.' } },
  clair: { name: 'Clair', kind: 'gym', base: 'clair', place: 'Blackthorn Gym', skill: 0.85, ace: 3, bonus: 41, aceBonus: 49,
    taunt: "I am Clair, the world's best dragon master. You'd better not forget it!",
    team: () => [['Gyarados', 60], ['Dragonair', 60], ['Ampharos', 60], ['Kingdra', 63]], acePerks: { critChance: 8, seResist: 20 },
    lines: { ace: 'Kingdra! Show them a true dragon!', last: 'Kingdra, I will not lose!', win: 'Dragons bow to no one.', lose: "...Fine. You're strong. The Rising Badge is yours. Don't let it go to your head." } },
  jackson: { name: 'Jackson', kind: 'trainer', color: STORY_CAST.jackson.color, place: 'Silver Conference', skill: 0.7, ace: 3, bonus: 39, aceBonus: 45,
    taunt: "My Meganium and I have been waiting all season for this match. Let's go!",
    team: () => [['Sneasel', 61], ['Ursaring', 61], ['Azumarill', 61], ['Meganium', 64]], acePerks: { secondWind: { below: 40, heal: 30 }, drain: 10 },
    lines: { ace: 'Meganium, it\'s your time!', last: 'Meganium, keep going!', win: 'What a battle!', lose: "You were incredible. Win the whole thing for me, okay?" } },
  gary5: { name: 'Gary', kind: 'rival', base: 'gary-oak', place: 'Silver Conference', skill: 0.85, ace: 5, bonus: 25, aceBonus: 31,
    taunt: "Remember Pallet Town, {name}? It's been a long road. Six on six. No holding back this time.",
    team: s => { const f = rivalPartnerForms(s.partnerLine)[2]; return [...rivalCrew(f, 62, ['Umbreon', 'Scizor', 'Arcanine', 'Nidoking', 'Golem', 'Kingler'], 5), [f, 65]]; },
    acePerks: { critChance: 8, lowHp: [{ below: 50, pct: 20 }], dmgTaken: 8 },
    lines: { ace: 'This is it. Everything we have!', last: "Not to you. Not again!", win: "Told you I'd get you back, {name}.", lose: "...You win. You're the real deal, {name}. Go win this thing." } },
  harrison: { name: 'Harrison', kind: 'trainer', base: 'harrison', place: 'Silver Conference Final', skill: 0.85, ace: 5, bonus: 42, aceBonus: 48,
    taunt: "I'm Harrison, from Littleroot Town in Hoenn. My Blaziken has never lost a final.",
    team: () => [['Hypno', 63], ['Houndoom', 63], ['Steelix', 63], ['Sneasel', 63], ['Kecleon', 63], ['Blaziken', 66]], acePerks: { typeDmg: { Fire: 12, Fighting: 12 }, lowHp: [{ below: 34, pct: 30 }] },
    lines: { ace: 'Blaziken! This is our final!', last: 'Blaziken, Blaze Kick!', win: 'Good battle. You should come to Hoenn sometime.', lose: "You beat Blaziken. ...You should see Hoenn. You'd love it." } },
};

const JOHTO_CHAPTERS = [
  { id: 'newbark', title: 'New Bark Town', place: 'Route 29', pace: 44, color: '#7FB069',
    wild: [['Furret', 41, 44, 3], ['Noctowl', 41, 44, 2], ['Ledian', 41, 44, 2], ['Ariados', 41, 44, 2], ['Pidgeotto', 41, 44, 2], ['Sentret', 42, 44, 1]],
    beats: [
      sP('The ferry from Kanto docks at New Bark Town. The wind smells different here: pine trees, salt, and something new.'),
      sS('elm', "You must be {name}! Professor Oak called ahead. He says you and {partner} conquered Kanto. Welcome to Johto!"),
      sC('"Three young Pokémon here are hoping for a trainer. Would you take one of them with you?"', [
        { label: 'Bayleef, the leaf Pokémon', reply: 'Bayleef nuzzles you so hard you nearly fall over.', gift: ['Bayleef', 40], cond: notPartner('Chikorita') },
        { label: 'Quilava, the volcano Pokémon', reply: 'The flames on Quilava\'s back flare up, just for a second.', gift: ['Quilava', 40], cond: notPartner('Cyndaquil') },
        { label: 'Croconaw, the big jaw Pokémon', reply: 'Croconaw dances a little victory dance. Then it bites your bag.', gift: ['Croconaw', 40], cond: notPartner('Totodile') },
        { label: 'Your team is enough', reply: 'Professor Elm smiles. "Then {partner} must be something special."', bond: 1 },
      ]),
      sH('New Bark Town', { label: "Professor Elm's lab" }),
      sP('Outside the lab, a familiar spiky-haired trainer is leaning on the fence.'),
      sB('gary4'),
      sX('Explore Route 29'),
      sP('Somewhere above the clouds, a rainbow-winged bird circles once over Johto. It feels like it is watching you.'),
    ] },
  { id: 'violet', title: 'Violet City', place: 'Sprout Tower', pace: 46, color: '#9FB2E8',
    wild: [['Weepinbell', 43, 46, 2], ['Haunter', 43, 46, 2], ['Raticate', 43, 46, 2], ['Noctowl', 43, 46, 2], ['Flaaffy', 43, 46, 2], ['Graveler', 43, 46, 2], ['Aipom', 44, 46, 1]],
    beats: [
      sP('Violet City. A tall wooden tower sways in the wind. It is supposed to. That is Sprout Tower.'),
      sP('Monks battle with Bellsprout on every floor, swaying exactly like the tower.'),
      sH('Violet City'),
      sX('Explore Sprout Tower'),
      sS('jessie', 'Surprise, twerp! Team Rocket followed you all the way across the sea!'),
      sS('meowth', "And dis time, we got a whole new region to swipe from!"),
      sB('rocketJ1'),
      sP('Team Rocket sails off over the rooftops of Violet City. A tiny twinkle, and they are gone.'),
      sH('Violet City', { label: 'Back at the Violet City Pokémon Center' }),
      sS('falkner', 'I am Falkner. My father taught me that Flying Pokémon are the most elegant of all.'),
      sB('falkner'),
    ] },
  { id: 'azalea', title: 'Azalea Town', place: 'Ilex Forest', pace: 48, color: '#9CB02A',
    wild: [['Heracross', 45, 48, 1], ['Parasect', 45, 48, 2], ['Butterfree', 45, 48, 2], ['Beedrill', 45, 48, 2], ['Gloom', 45, 48, 2], ['Slowpoke', 45, 48, 2]],
    beats: [
      sP('Azalea Town. The Slowpoke here are sacred, and somebody has been stealing their tails.'),
      sH('Azalea Town'),
      sS('kurt', "Team Rocket's down in the Slowpoke Well! Go on, kid. I'll make you something special while you're down there."),
      sP('The Well is dark and damp. Two figures in white wait at the bottom, next to a pile of very upset Slowpoke.'),
      sB('rocketJ2'),
      sItem('ball', 5, 'Kurt hands you five handmade Apricorn Poké Balls, still warm from his workshop.'),
      sP('Ilex Forest. At an old shrine among the trees, a tiny green Pokémon flickers in the air for one second. Then it is gone.'),
      sP('A Heracross is drinking sap from a tree trunk. It sees you, and it is not sharing.'),
      sW('Heracross', 47, { text: 'Heracross charges, horn first!' }),
      sX('Explore Ilex Forest'),
      sH('Azalea Town', { label: 'Back at the Azalea Town Pokémon Center' }),
      sS('bugsy', "I'm Bugsy! I never lose when it comes to Bug Pokémon."),
      sB('bugsy'),
    ] },
  { id: 'goldenrod', title: 'Goldenrod City', place: 'National Park', pace: 50, color: '#E89CC6',
    wild: [['Furret', 47, 50, 2], ['Granbull', 47, 50, 2], ['Raticate', 47, 50, 2], ['Jigglypuff', 47, 50, 1], ['Abra', 47, 50, 1], ['Miltank', 48, 50, 1], ['Yanma', 47, 50, 1]],
    beats: [
      sP('Goldenrod City: the biggest city in Johto, with a department store, a radio tower, and a gym that has beaten a lot of very good trainers.'),
      sH('Goldenrod City'),
      sC('Today is the Bug-Catching Contest at the National Park! Enter?', [
        { label: 'Enter the contest', reply: 'You get a special Park Ball and twenty minutes on the clock. Go, go, go!' },
        { label: 'Skip it', reply: 'You head straight for the gym.', skip: 2 },
      ]),
      sX('Hunt in the Bug-Catching Contest', { wild: [['Scyther', 48, 50, 2], ['Heracross', 48, 50, 2], ['Venomoth', 47, 50, 2], ['Butterfree', 47, 50, 2], ['Beedrill', 47, 50, 2], ['Yanma', 47, 50, 2], ['Ledian', 47, 50, 1]], catchBonus: 30 }),
      sItem('tea', 1, 'The judges love your catch! The prize is a Reset Tea.'),
      sH('Goldenrod City', { label: 'Back at the Goldenrod City Pokémon Center' }),
      sX('Explore Route 34'),
      sP('The Goldenrod Gym is pink. Very pink. Its Leader is giggling.'),
      sB('whitney'),
    ] },
  { id: 'ecruteak', title: 'Ecruteak City', place: 'Burned Tower', pace: 52, color: '#6F5C96',
    wild: [['Haunter', 49, 52, 3], ['Weezing', 49, 52, 2], ['Raticate', 49, 52, 2], ['Arcanine', 50, 52, 1], ['Ninetales', 50, 52, 1], ['Eevee', 49, 51, 1]],
    beats: [
      sP('Ecruteak City has two towers. One burned to the ground long ago. The other still stands tall over the rooftops.'),
      sH('Ecruteak City'),
      sP('In the ashes of the Burned Tower, three Pokémon of lightning, fire and water bolt past you, close enough to feel the wind. Then they vanish.'),
      sP('At the dance theater, five sisters in kimonos dance with five Eevee evolutions. It is beautiful.'),
      sS('kimono', "One more Eevee is waiting for a partner. Would you like to give it a home?", { cond: notPartner('Eevee') }),
      sC('Eevee looks up at you hopefully.', [
        { label: 'Welcome Eevee to the team', reply: 'Eevee hops into your arms. Someday soon it will choose what it wants to become.', gift: ['Eevee', 50] },
        { label: 'Let it stay and dance', reply: 'Eevee twirls back onto the stage. {partner} applauds.', bond: 1 },
      ], { cond: notPartner('Eevee') }),
      sP('The kimono sisters dance in a ring around your {partner}, and it joins in.', { cond: isPartner('Eevee') }),
      sBond(2, '{partner} learned something about who it wants to become.', { cond: isPartner('Eevee') }),
      sX('Explore the Burned Tower'),
      sS('morty', 'They say a rainbow Pokémon will appear before a truly powerful trainer. Is that you?'),
      sB('morty'),
    ] },
  { id: 'cianwood', title: 'Cianwood City', place: 'The Whirl Islands', pace: 54, color: '#C0503D',
    wild: [['Tentacruel', 51, 54, 3], ['Kingler', 51, 54, 2], ['Cloyster', 51, 54, 1], ['Primeape', 51, 54, 2], ['Poliwhirl', 51, 54, 2], ['Pelipper', 51, 54, 1]],
    beats: [
      sP('Olivine City. At the top of the lighthouse, the Ampharos whose light guides the ships home has fallen sick.'),
      sH('Olivine City'),
      sS('jasmine', "I can't leave Amphy... The only medicine that can help is in Cianwood City, across the sea."),
      sP('The crossing. Whirlpools churn around the Whirl Islands, and deep under the waves, something huge and silver is singing.'),
      sX('Explore the sea routes'),
      sP('Cianwood City. The Gym Leader is training under a freezing waterfall. In the middle of winter. On purpose.'),
      sH('Cianwood City'),
      sB('chuck'),
      sItem('potion', 3, "Chuck's wife hands you the medicine for Amphy, plus three Potions for your own team."),
    ] },
  { id: 'olivine', title: 'Olivine City', place: 'Route 39', pace: 56, color: '#8FA0AC',
    wild: [['Magneton', 53, 56, 2], ['Flaaffy', 53, 56, 2], ['Miltank', 53, 56, 2], ['Kingler', 53, 56, 2], ['Skarmory', 54, 56, 1], ['Steelix', 54, 56, 1]],
    beats: [
      sP('Back at the lighthouse, Amphy drinks the medicine. A moment later its tail lights up the whole bay.'),
      sH('Olivine City'),
      sS('jasmine', 'Thank you. Truly. Now I can be a Gym Leader again.'),
      sX('Explore Route 39'),
      sB('jasmine'),
    ] },
  { id: 'mahogany', title: 'Lake of Rage', place: 'Lake of Rage', pace: 58, color: '#C2405A',
    wild: [['Gyarados', 55, 58, 2], ['Piloswine', 55, 58, 2], ['Sneasel', 55, 58, 2], ['Delibird', 55, 58, 1], ['Dewgong', 55, 58, 2], ['Golduck', 55, 58, 2], ['Swinub', 55, 57, 1]],
    beats: [
      sH('Mahogany Town', { label: 'The Pokémon Center in Mahogany Town, on the way to the lake' }),
      sP('The Lake of Rage. The water churns and boils, and a Gyarados rises out of it. A RED one, roaring with rage.'),
      sS('lance', "Someone is forcing the Pokémon here to evolve with a strange signal. Help me calm this one before it hurts anyone!"),
      sW('Gyarados', 58, { text: 'The red Gyarados rampages!', noCatch: true, title: 'The Red Gyarados', color: '#C2405A', bonus: 25 }),
      sP('The red Gyarados sinks back into the lake, calm at last. The caped trainer nods at you. He is Lance, the dragon master.'),
      sP('The signal is coming from a souvenir shop in Mahogany Town. A souvenir shop with a secret staircase.'),
      sB('rocketJ3'),
      sH('Mahogany Town', { label: 'Back at the Mahogany Town Pokémon Center' }),
      sX('Explore Route 43'),
      sB('pryce'),
    ] },
  { id: 'blackthorn', title: 'Blackthorn City', place: 'Ice Path', pace: 60, color: '#5D6FE8',
    wild: [['Piloswine', 57, 60, 2], ['Sneasel', 57, 60, 2], ['Jynx', 57, 60, 2], ['Delibird', 57, 60, 1], ['Dragonair', 57, 60, 1], ['Golbat', 57, 60, 2], ['Graveler', 57, 60, 2]],
    beats: [
      sH('Mahogany Town', { label: 'The last Pokémon Center before the Ice Path' }),
      sP('The Ice Path. Frozen tunnels, floors like glass, and at the far end, Blackthorn City.'),
      sX('Explore the Ice Path'),
      sP('Blackthorn City sits in the shadow of the mountains, home of the oldest dragon clan in Johto.'),
      sS('elder', 'Before you face Clair, answer me one question, young trainer.'),
      sC('"What are Pokémon to you?"', [
        { label: 'Friends', reply: '"A good answer," says the elder. "Dragons remember their friends."', bond: 1 },
        { label: 'Partners', reply: '"A good answer. A partner shares the fight and the glory."', bond: 1 },
        { label: 'Weapons', reply: 'The elder frowns. "Then you have much to learn."' },
      ]),
      sH('Blackthorn City'),
      sB('clair'),
    ] },
  { id: 'silver', title: 'Silver Conference', place: 'Mt. Silver', pace: 63, color: '#9FB2E8',
    wild: [['Ursaring', 59, 63, 2], ['Donphan', 59, 63, 2], ['Golbat', 59, 63, 2], ['Sneasel', 59, 63, 2], ['Houndoom', 59, 63, 2], ['Skarmory', 59, 63, 1], ['Pupitar', 60, 63, 1]],
    beats: [
      sP('Eight Johto badges. Mt. Silver rises behind the Silver Conference stadium, and the torch is lit.'),
      sH('Silver Conference'),
      sX('Train on Mt. Silver'),
      sP('The Victory Tournament. Your first opponent bows across the field.'),
      sB('jackson'),
      sH('Silver Conference'),
      sS('gary', "Of course it's you. Remember Pallet Town, {name}? Let's finish what we started."),
      sB('gary5'),
      sH('Silver Conference'),
      sP('The final. Your opponent has a calm face and a Poké Ball with flames painted on it.'),
      sB('harrison'),
      sP('The crowd roars. Harrison shakes your hand. "You should see Hoenn," he says. "You would love it."'),
      sP('High above the stadium, the rainbow-winged bird circles once, then flies south, toward Hoenn.'),
    ] },
];

// ===================== STORY MODE: HOENN =====================
// Hoenn battles two at a time. Every trainer, Gym and villain battle here is a double battle (your
// first two Pokémon lead together); wild Pokémon still come one at a time, so you can catch them.
Object.assign(STORY_CAST, {
  birch: { name: 'Professor Birch', color: '#7FB069' }, may: { name: 'May', color: '#D8443A' }, max: { name: 'Max', color: '#5FA65A' },
  roxanne: { name: 'Roxanne', color: '#AE9257' }, brawly: { name: 'Brawly', color: '#4F8FC0' }, wattson: { name: 'Wattson', color: '#E8C93A' },
  flannery: { name: 'Flannery', color: '#E2703E' }, norman: { name: 'Norman', color: '#9BA090' }, winona: { name: 'Winona', color: '#9FB2E8' },
  tateliza: { name: 'Tate & Liza', color: '#E86B98' }, juan: { name: 'Juan', color: '#4C93C7' }, maxie: { name: 'Maxie', color: '#B3342A' },
  archie: { name: 'Archie', color: '#24569E' }, shelly: { name: 'Shelly', color: '#3878C8' }, tabitha: { name: 'Tabitha', color: '#D0503E' },
  steven: { name: 'Steven', color: '#8FA0AC' }, fisherman: { name: 'Old Fisherman', color: '#9C9184' },
  morrison: { name: 'Morrison', color: '#E0A040' }, tyson: { name: 'Tyson', color: '#9C6BD6' },
});

const HOENN_TRAINERS = {
  rocketH1: { name: 'Team Rocket', kind: 'rocket', base: 'rocket-hoenn', place: 'Rustboro City', skill: 0.35, bonus: 70,
    taunt: "Hoenn has new Pokémon, and new Pokémon means new things to steal! And this time, it's a double battle, twerp!", team: () => [['Seviper', 65], ['Cacturne', 65], ['Wobbuffet', 64], ['Meowth', 64]],
    lines: { last: 'Wobbuffet, you have to win this!', win: 'Hoenn is ours!', lose: "Looks like Team Rocket's blasting off agaaain!" } },
  roxanne: { name: 'Roxanne', kind: 'gym', base: 'roxanne', place: 'Rustboro Gym', skill: 0.8, ace: 3, bonus: 65, aceBonus: 73,
    taunt: "Class is in session! Today's lesson: the strength of stone. Please take notes.",
    team: () => [['Graveler', 66], ['Golem', 66], ['Lairon', 66], ['Nosepass', 69]], acePerks: { endure: true, dmgTaken: 10 },
    lines: { ace: 'Nosepass, the final exam!', last: 'Nosepass, hold your ground!', win: 'Study harder and come back.', lose: 'Top marks! The Stone Badge is yours.' } },
  brawly: { name: 'Brawly', kind: 'gym', base: 'brawly', place: 'Dewford Gym', skill: 0.85, ace: 3, bonus: 63, aceBonus: 71,
    taunt: 'A big wave of battle is coming. Can you ride it?',
    team: () => [['Machoke', 68], ['Medicham', 68], ['Breloom', 68], ['Hariyama', 71]], acePerks: { counterDmg: 25, secondWind: { below: 35, heal: 30 } },
    lines: { ace: 'Hariyama! Ride the big wave!', last: 'Hariyama, one more push!', win: 'Wiped out! Better luck next tide.', lose: 'Whoa, you rode it all the way in! The Knuckle Badge is yours.' } },
  shelly: { name: 'Shelly', kind: 'admin', base: 'shelly', place: 'Seafloor Cavern', skill: 0.65, ace: 3, bonus: 45, aceBonus: 51,
    taunt: "Team Aqua is going to give the world back to the sea. And you are in our way, kid.",
    team: () => [['Mightyena', 78], ['Crawdaunt', 78], ['Tentacruel', 78], ['Wailord', 80]], acePerks: { dmgTaken: 10 },
    lines: { ace: 'Wailord, flatten them!', last: 'Wailord, crush them!', win: 'Back to shore with you.', lose: "Ugh! Archie won't be happy about this." } },
  wattson: { name: 'Wattson', kind: 'gym', base: 'wattson', place: 'Mauville Gym', skill: 0.85, ace: 3, bonus: 67, aceBonus: 75,
    taunt: 'Wahahahah! A challenger! Fine, I\'ll give you everything I\'ve got!',
    team: () => [['Electrode', 70], ['Manectric', 70], ['Ampharos', 70], ['Magneton', 73]], acePerks: { thorns: 12, typeDmg: { Electric: 12 } },
    lines: { ace: 'Magneton! Full power!', last: "Wahahah! Don't give up, Magneton!", win: 'Wahahahah! Shocking, isn\'t it?', lose: 'Wahahahah! Marvelous! The Dynamo Badge is yours!' } },
  maxie: { name: 'Maxie', kind: 'boss', base: 'maxie', place: 'Mt. Chimney', skill: 0.85, ace: 3, bonus: 80, aceBonus: 86,
    taunt: 'The volcano\'s energy will reshape Hoenn into a world of land. Stand aside, child.',
    team: () => [['Mightyena', 72], ['Crobat', 72], ['Weezing', 72], ['Camerupt', 75]], acePerks: { typeDmg: { Fire: 12, Ground: 12 }, dmgTaken: 8 },
    lines: { ace: 'Camerupt. Erupt.', last: 'Camerupt, do not fail me.', win: 'The land will rise.', lose: '...This is not over, child.' } },
  flannery: { name: 'Flannery', kind: 'gym', base: 'flannery', place: 'Lavaridge Gym', skill: 0.85, ace: 3, bonus: 88, aceBonus: 96,
    taunt: "I-I'm the new Gym Leader here! And I'm going to scorch you! ...Right? Right!",
    team: () => [['Magcargo', 72], ['Camerupt', 72], ['Ninetales', 72], ['Torkoal', 75]], acePerks: { typeDmg: { Fire: 15 }, dmgTaken: 10 },
    lines: { ace: 'Torkoal, turn up the heat!', last: 'Torkoal, we can do this!', win: 'I did it! I really did it!', lose: "Whew! You're hot stuff. The Heat Badge is yours." } },
  norman: { name: 'Norman', kind: 'gym', base: 'norman', place: 'Petalburg Gym', skill: 0.85, ace: 3, bonus: 64, aceBonus: 72,
    taunt: 'My daughter tells me you are strong. A father has to see that for himself.',
    team: () => [['Vigoroth', 74], ['Linoone', 74], ['Kecleon', 74], ['Slaking', 77]], acePerks: { stat: { atk: 10 }, firstHit: 30 },
    lines: { ace: 'Slaking. It\'s time to get up.', last: 'Slaking, show them our strength.', win: 'Come back when you are ready.', lose: 'May was right about you. The Balance Badge is yours.' } },
  winona: { name: 'Winona', kind: 'gym', base: 'winona', place: 'Fortree Gym', skill: 0.85, ace: 3, bonus: 64, aceBonus: 72,
    taunt: 'Let us soar through the sky together: you, and I, and our Pokémon.',
    team: () => [['Swellow', 76], ['Pelipper', 76], ['Skarmory', 76], ['Altaria', 79]], acePerks: { dodge: 15, secondWind: { below: 40, heal: 30 } },
    lines: { ace: 'Altaria, sing for us.', last: 'Altaria, one more flight.', win: 'You will fly someday.', lose: 'You soared higher than me. The Feather Badge is yours.' } },
  tateliza: { name: 'Tate & Liza', kind: 'gym', base: 'tate-liza', place: 'Mossdeep Gym', skill: 0.85, ace: 2, bonus: 65, aceBonus: 71, duo: 'Solrock & Lunatone',
    taunt: "We battle as one! Two minds, one heart! Can you keep up with both of us?",
    team: () => [['Claydol', 78], ['Xatu', 78], ['Solrock', 81], ['Lunatone', 81]], acePerks: { synergy: 30, seDmg: 15 },
    lines: { ace: 'Solrock! Lunatone! Together!', last: "We won't lose! ...Will we?", win: 'Two heads are better than one!', lose: 'You read both our minds! The Mind Badge is yours.' } },
  archie: { name: 'Archie', kind: 'boss', base: 'archie', place: 'Seafloor Cavern', skill: 0.85, ace: 3, bonus: 79, aceBonus: 85,
    taunt: 'All life came from the sea! I will wake the ancient one and give the world back to it!',
    team: () => [['Crawdaunt', 80], ['Muk', 80], ['Wailord', 80], ['Sharpedo', 83]], acePerks: { critChance: 10, firstHit: 30 },
    lines: { ace: 'Sharpedo! Tear through them!', last: 'Sharpedo! Finish it!', win: 'The sea will rise!', lose: "Bwahaha... Too late, kid. It's already awake." } },
  rayquaza: { name: 'Rayquaza', kind: 'legend', base: 'rayquaza', place: 'Sky Pillar', skill: 0.85, bonus: 71,
    taunt: 'A roar shakes the Sky Pillar. Rayquaza will not listen to anyone who cannot prove their strength.',
    team: () => [['Rayquaza', 85]] },
  juan: { name: 'Juan', kind: 'gym', base: 'juan', place: 'Sootopolis Gym', skill: 0.85, ace: 3, bonus: 56, aceBonus: 64,
    taunt: 'Ah, a trainer with true elegance. Let our battle be a work of art.',
    team: () => [['Kingdra', 83], ['Walrein', 83], ['Crawdaunt', 83], ['Milotic', 86]], acePerks: { secondWind: { below: 40, heal: 35 }, dodge: 12 },
    lines: { ace: 'Milotic, the masterpiece.', last: 'Milotic, dance for me.', win: 'A beautiful battle, but mine is the finer art.', lose: 'Magnificent. The Rain Badge is yours.' } },
  morrison: { name: 'Morrison', kind: 'trainer', color: STORY_CAST.morrison.color, place: 'Ever Grande Conference', skill: 0.75, ace: 4, bonus: 23, aceBonus: 29,
    taunt: "Hey! I'm Morrison, and I'm gonna be the best there ever was! You're going down!",
    team: () => [['Arcanine', 85], ['Farigiraf', 85], ['Swellow', 85], ['Steelix', 85], ['Gliscor', 88]], acePerks: { dodge: 15, counterDmg: 20 },
    lines: { ace: 'Gliscor, glide in!', last: "Come on, come on, come on!", win: 'Wahoo! I knew it!', lose: "Aw, man! ...That was the best battle ever. Go win it!" } },
  tyson: { name: 'Tyson', kind: 'trainer', color: STORY_CAST.tyson.color, place: 'Ever Grande Final', skill: 0.85, ace: 5, bonus: 53, aceBonus: 76,
    taunt: "I'm Tyson. And this is my Meowth. Go ahead and laugh. Nobody laughs twice.",
    team: () => [['Metagross', 86], ['Shiftry', 86], ['Donphan', 86], ['Hariyama', 86], ['Sceptile', 86], ['Meowth', 90]], acePerks: { dodge: 20, critChance: 15, critDmg: 30, endure: true },
    lines: { ace: 'Meowth. Boots on.', last: 'Meowth, Iron Tail!', win: 'Told you. Nobody laughs twice.', lose: 'You and your partner... you were incredible. Hoenn is yours.' } },
};

const HOENN_CHAPTERS = [
  { id: 'littleroot', title: 'Littleroot Town', place: 'Route 101', pace: 64, color: '#7FB069',
    wild: [['Linoone', 61, 64, 2], ['Beautifly', 61, 64, 2], ['Mightyena', 61, 64, 2], ['Swellow', 61, 64, 2], ['Pelipper', 61, 64, 2], ['Lombre', 61, 64, 1], ['Nuzleaf', 61, 64, 1]],
    beats: [
      sP('Hoenn. Warm wind, palm trees, and a professor being chased up a tree by a pack of very big dogs.'),
      sS('birch', "Don't just stand there! Help me!"),
      sW('Mightyena', 63, { text: 'The Mightyena pack circles the tree!', team: [['Mightyena', 62], ['Mightyena', 63]], noCatch: true }),
      sS('birch', "You saved me! I'm Professor Birch. Let me thank you properly: one of my Pokémon would love to travel with you."),
      sC('Which one will you take?', [
        { label: 'Grovyle, the wood gecko', reply: 'Grovyle flicks the twig in its mouth. It is coming with you, apparently.', gift: ['Grovyle', 60], cond: notPartner('Treecko') },
        { label: 'Combusken, the young fowl', reply: 'Combusken kicks the air twice and nods. Ready.', gift: ['Combusken', 60], cond: notPartner('Torchic') },
        { label: 'Marshtomp, the mud fish', reply: "Marshtomp's fin twitches. It already likes you.", gift: ['Marshtomp', 60], cond: notPartner('Mudkip') },
        { label: 'Your team is enough', reply: 'Professor Birch laughs. "Then {partner} must be one of a kind."', bond: 1 },
      ]),
      sH('Littleroot Town', { label: "Professor Birch's lab" }),
      sS('may', "Hi! I'm May, the professor's daughter. This is my little brother, Max. Can we travel with you? Please?"),
      sS('max', "In Hoenn, Gym battles are DOUBLE battles. Two Pokémon at a time! Your first two always lead together. I read it in a book."),
      sP('A flock of Swellow swoops low over the road. The biggest one wants a fight with {partner}.'),
      sW('Swellow', 64, { text: 'The lead Swellow dives!' }),
      sX('Explore Route 101'),
    ] },
  { id: 'rustboro', title: 'Rustboro City', place: 'Petalburg Woods', pace: 66, color: '#AE9257',
    wild: [['Breloom', 63, 66, 2], ['Nosepass', 63, 66, 2], ['Graveler', 63, 66, 2], ['Hariyama', 63, 66, 1], ['Shiftry', 63, 66, 1], ['Beautifly', 63, 66, 2]],
    beats: [
      sP('Rustboro City. A gym built of polished stone, and a Leader who used to be a teacher at the trainer school next door.'),
      sH('Rustboro City'),
      sS('jessie', "Surprise, twerp! Team Rocket came to Hoenn too!"),
      sS('james', 'And in Hoenn, we fight two at a time! Double the trouble!'),
      sB('rocketH1'),
      sP('Team Rocket goes flying over the rooftops of Rustboro. Max cheers.'),
      sH('Rustboro City', { label: 'Back at the Rustboro City Pokémon Center' }),
      sX('Explore Petalburg Woods'),
      sB('roxanne'),
    ] },
  { id: 'dewford', title: 'Dewford Town', place: 'Granite Cave', pace: 68, color: '#4F8FC0',
    wild: [['Hariyama', 65, 68, 2], ['Lairon', 65, 68, 2], ['Sableye', 65, 68, 2], ['Golbat', 65, 68, 2], ['Pelipper', 65, 68, 1], ['Tentacruel', 65, 68, 1], ['Crawdaunt', 65, 68, 2]],
    beats: [
      sP('A boat ride to Dewford Town. The Gym Leader is not in. He is out surfing. Literally.'),
      sH('Dewford Town'),
      sP('Granite Cave. In the dark, a pair of glittering gem eyes stare back at you. Sableye!'),
      sX('Explore Granite Cave'),
      sP('A Corphish snaps at {partner} from a tide pool, all claws and attitude.'),
      sW('Corphish', 66, { text: 'Corphish wants to fight!' }),
      sH('Dewford Town', { label: 'Back at the Dewford Town Pokémon Center' }),
      sB('brawly'),
    ] },
  { id: 'mauville', title: 'Mauville City', place: 'Route 110', pace: 70, color: '#E8C93A',
    wild: [['Manectric', 67, 70, 2], ['Plusle', 67, 70, 2], ['Minun', 67, 70, 2], ['Magneton', 67, 70, 2], ['Electrode', 67, 70, 2], ['Gloom', 67, 70, 1]],
    beats: [
      sH('Slateport City'),
      sP("Slateport City's museum. Two gangs, one in red and one in blue, are arguing loudly over a display of ancient orbs."),
      sS('tabitha', 'Team Magma will expand the land, for everyone!'),
      sS('shelly', 'Team Aqua will expand the sea! Get your hands off that display!'),
      sP('Both gangs storm out in opposite directions. May looks at you. "That can\'t be good."'),
      sP('Mauville City: a whole city under one big roof, and a Gym Leader who laughs louder than his Pokémon\'s thunder.'),
      sH('Mauville City'),
      sX('Explore Route 110'),
      sB('wattson'),
    ] },
  { id: 'lavaridge', title: 'Mt. Chimney', place: 'Jagged Pass', pace: 72, color: '#E2703E',
    wild: [['Camerupt', 69, 72, 2], ['Magcargo', 69, 72, 2], ['Torkoal', 69, 72, 2], ['Grumpig', 69, 72, 2], ['Vibrava', 69, 72, 1], ['Altaria', 70, 72, 1]],
    beats: [
      sH('Mt. Chimney', { label: 'The rest stop at the cable car station' }),
      sP('Mt. Chimney. Smoke pours from the crater, and Team Magma has dragged a strange machine right up to the edge.'),
      sS('maxie', 'The volcano\'s energy will reshape Hoenn. Stand aside, child.'),
      sB('maxie'),
      sP("The machine sputters out. Maxie disappears into the smoke. \"This isn't over,\" he says."),
      sP('Lavaridge Town: hot springs, hot sand, and a brand-new Gym Leader who is very nervous and very, very fiery.'),
      sH('Lavaridge Town', { label: 'The hot springs at the Lavaridge Town Pokémon Center' }),
      sX('Explore the Jagged Pass'),
      sB('flannery'),
    ] },
  { id: 'petalburg', title: 'Petalburg City', place: 'Route 102', pace: 74, color: '#9BA090',
    wild: [['Linoone', 71, 74, 2], ['Vigoroth', 71, 74, 2], ['Kecleon', 71, 74, 1], ['Roselia', 71, 74, 2], ['Breloom', 71, 74, 2], ['Slakoth', 71, 73, 1]],
    beats: [
      sP('Petalburg City. May goes quiet. The Gym Leader here is her dad.'),
      sS('may', "Dad's tough. Really tough. Don't you dare hold back, okay?"),
      sH('Petalburg City'),
      sX('Explore Route 102'),
      sB('norman'),
      sP('Norman shakes your hand, then ruffles Max\'s hair. May beams like she won the badge herself.'),
    ] },
  { id: 'fortree', title: 'Fortree City', place: 'Route 119', pace: 76, color: '#9FB2E8',
    wild: [['Tropius', 73, 76, 2], ['Kecleon', 73, 76, 2], ['Altaria', 73, 76, 1], ['Swellow', 73, 76, 2], ['Banette', 73, 76, 2], ['Dusclops', 73, 76, 2], ['Swablu', 73, 75, 1]],
    beats: [
      sP('Fortree City lives up in the treetops. Rope bridges sway in the wind between the houses.'),
      sH('Fortree City'),
      sP('Something invisible keeps blocking the bridge to the gym. You bump into it. It bumps back. Kecleon!'),
      sW('Kecleon', 75, { text: 'Kecleon shimmers into view, annoyed!' }),
      sX('Explore Route 119'),
      sB('winona'),
    ] },
  { id: 'mossdeep', title: 'Mossdeep City', place: 'Shoal Cave', pace: 78, color: '#E86B98',
    wild: [['Sealeo', 75, 78, 2], ['Wailmer', 75, 78, 2], ['Pelipper', 75, 78, 2], ['Snorunt', 75, 78, 2], ['Lunatone', 76, 78, 1], ['Solrock', 76, 78, 1]],
    beats: [
      sP('Mossdeep City, home of the space center, and of twins who can read each other\'s minds.'),
      sH('Mossdeep City'),
      sP('In the icy Shoal Cave, a Snorunt tries to steal your lunch. Then it tries to steal Max\'s.'),
      sX('Explore Shoal Cave'),
      sB('tateliza'),
    ] },
  { id: 'seafloor', title: 'Seafloor Cavern', place: 'The deep sea', pace: 80, color: '#24569E',
    wild: [['Sharpedo', 77, 80, 2], ['Wailord', 77, 80, 1], ['Tentacruel', 77, 80, 2], ['Lanturn', 77, 80, 2], ['Corsola', 77, 80, 2], ['Walrein', 77, 80, 1]],
    beats: [
      sP('The sky over Hoenn goes dark. Team Aqua has stolen a submarine and dived to the Seafloor Cavern.'),
      sH('Lilycove City'),
      sX('Search the deep sea'),
      sS('shelly', 'You again? The Boss is busy. Run along!'),
      sB('shelly'),
      sH('Seafloor Cavern', { label: 'A quiet air pocket deep in the cavern' }),
      sB('archie'),
      sP('Too late. Far below, an ancient sea Pokémon opens its eyes: Kyogre. And far away on land, Groudon answers its call.'),
    ] },
  { id: 'skypillar', title: 'Sky Pillar', place: 'Sky Pillar', pace: 82, color: '#3E9B5A',
    wild: [['Altaria', 79, 82, 2], ['Banette', 79, 82, 2], ['Dusclops', 79, 82, 2], ['Claydol', 79, 82, 2], ['Crobat', 79, 82, 2], ['Flygon', 80, 82, 1]],
    beats: [
      sP('Rain floods the coast while the sun scorches the land. Groudon and Kyogre are fighting, and Hoenn is caught in the middle.'),
      sS('steven', "There's only one Pokémon that can stop them: Rayquaza, asleep at the top of the Sky Pillar. It won't listen to anyone who can't prove their strength."),
      sH('Sky Pillar', { label: 'The foot of the Sky Pillar' }),
      sX('Climb the Sky Pillar'),
      sP('At the very top, in the eye of the storm, a great green dragon uncoils and looks straight at you.'),
      sB('rayquaza'),
      sP('Rayquaza lets out a roar that splits the clouds, and streaks away toward Sootopolis.'),
      sP('Groudon and Kyogre go silent. The rain stops. The sun softens. Both ancient Pokémon sink back into their long sleep.'),
    ] },
  { id: 'sootopolis', title: 'Sootopolis City', place: 'The crater lake', pace: 83, color: '#4C93C7',
    wild: [['Gyarados', 80, 83, 2], ['Wailord', 80, 83, 1], ['Crawdaunt', 80, 83, 2], ['Lanturn', 80, 83, 2], ['Walrein', 80, 83, 1], ['Kingdra', 81, 83, 1]],
    beats: [
      sP('Sootopolis City, built inside a crater full of water. The sunlight is back, and so is its Gym Leader.'),
      sH('Sootopolis City'),
      sS('fisherman', 'They say an ugly little Feebas lives in one quiet spot of this lake. Nobody ever bothers to catch it.'),
      sC('Fish for the Feebas?', [
        { label: 'Fish for it', reply: 'Hours later, something tugs the line. A small, scruffy Feebas. It looks up at you.' },
        { label: 'Leave it be', reply: '{partner} watches the water for a while, then follows you on.', bond: 1, skip: 1 },
      ], { cond: s => !Object.values(s.mons).some(m => m.line === 'Feebas') }),
      sW('Feebas', 81, { text: 'Feebas flops out of the water!', cond: s => !Object.values(s.mons).some(m => m.line === 'Feebas') }),
      sX('Explore the crater lake'),
      sB('juan'),
    ] },
  { id: 'evergrande', title: 'Ever Grande Conference', place: 'Victory Road', pace: 86, color: '#D9B54A',
    wild: [['Hariyama', 82, 86, 2], ['Medicham', 82, 86, 2], ['Aggron', 82, 86, 1], ['Crobat', 82, 86, 2], ['Claydol', 82, 86, 2], ['Shelgon', 82, 85, 1], ['Salamence', 84, 86, 1]],
    beats: [
      sP('The Ever Grande Conference. Victory Road, then the biggest stadium in Hoenn, packed to the roof.'),
      sH('Ever Grande City'),
      sX('Train on Victory Road'),
      sB('morrison'),
      sH('Ever Grande City'),
      sP('The final. Your opponent is calm and quiet. His partner wears a hat and very small boots.'),
      sB('tyson'),
      sP("Tyson's Meowth tips its hat to {partner}. Then the whole stadium starts chanting your name."),
      sP('Three regions. Twenty-four badges. And one partner who never left your side.'),
    ] },
];
Object.assign(STORY_REGIONS, {
  johto: { id: 'johto', name: 'Johto', chapters: JOHTO_CHAPTERS, trainers: JOHTO_TRAINERS, startPlace: 'New Bark Town', xpMult: 0.55 },
  hoenn: { id: 'hoenn', name: 'Hoenn', chapters: HOENN_CHAPTERS, trainers: HOENN_TRAINERS, startPlace: 'Littleroot Town', xpMult: 0.65, doubles: true },
});
STORY_REGIONS.kanto.next = 'johto';
STORY_REGIONS.johto.next = 'hoenn';

// ===================== STORY MODE: SIDE QUESTS =====================
// One optional side quest per town, offered after its Gym (or its big event) and before the road
// out. Quests pay in vitamins, items, XP, AP and rare Pokémon you won't meet in the tall grass.
// Quest trainers are tuned like route trainers: a fair fight for a team at the chapter's level.
Object.assign(KANTO_TRAINERS, {
  q_bugdex: qT('Bug Catcher Dex', 'Viridian Forest', '#9CB02A', 0.3, 3, [['Caterpie', 8], ['Weedle', 8], ['Kakuna', 9]],
    `Finders keepers! If you want the Weedle back, you have to beat my bugs first.`,
    { win: `Bugs rule! Come back when you've grown some antennae.`, lose: `Okay, okay! Take your dumb Weedle. ...It liked you better anyway.` }),
  q_gil: qT('Rock Thief Gil', 'Route 3', '#8C7A5B', 0.35, -13, [['Sandshrew', 11], ['Geodude', 12]],
    `That rock in the museum? Finders keepers. You want it? Come and take it.`,
    { win: `Heh. Rocks don't roll for babies.`, lose: `Fine! It was heavy anyway!` }),
  q_corwin: qT('Fossil Maniac Corwin', 'Mt. Moon', '#B08D57', 0.35, 28, [['Zubat', 14], ['Geodude', 14], ['Paras', 15]],
    `Two fossils, and I saw them first. Well, second. But I want them more!`,
    { win: `Science waits for no one! Especially not you.`, lose: `Fine, you pick first. I'll take whichever is left. Fossils are fossils!` }),
  q_kiyo: qT('Karate Master Kiyo', 'Saffron Dojo', '#C0392B', 0.5, 48, [['Mankey', 25], ['Machop', 25], ['Primeape', 27]],
    `Hyaah! The Gym next door gets all the challengers. The dojo gets all the respect. Show me yours!`,
    { ace: `Primeape! Fury of a hundred fists!`, win: `Your stance is weak. Train your legs and return.`, lose: `Ossu! You have earned the dojo's prize. Choose wisely.` }, { ace: 2, stake: `the dojo's prize` }),
  q_lou: qT('Gambler Lou', 'Celadon Game Corner', '#A0522D', 0.45, 64, [['Meowth', 28], ['Grimer', 28], ['Weepinbell', 29]],
    `The kid's allowance? He lost it fair and square. Mostly fair. Want to bet your Pokémon on it?`,
    { win: `The house always wins, kid.`, lose: `Alright, alright. Give the brat his money. And stop staring at my sleeves.` }, { stake: `the kid's allowance` }),
  q_rory: qT('Burglar Rory', 'Pokémon Mansion', '#6D4C41', 0.5, 65, [['Koffing', 34], ['Growlithe', 34], ['Magmar', 35]],
    `This mansion's loot is mine. Old journals, old amber, old everything. Scram!`,
    { win: `Burned you!`, lose: `Take the stupid amber. It's just a rock with a bug in it.` }),
  q_sela: qT('Ace Trainer Sela', 'Victory Road', '#3E7CB1', 0.6, 25, [['Machoke', 37], ['Graveler', 37], ['Golbat', 38], ['Rhyhorn', 38]],
    `Nobody walks Victory Road without proving they belong there. I've turned back forty trainers this month.`,
    { ace: `Rhyhorn, show them the road is closed!`, win: `Forty-one. Train harder.`, lose: `Forty-one... is you. Go on. The League is waiting.` }, { ace: 3 }),
});
Object.assign(JOHTO_TRAINERS, {
  q_toby: qT('Youngster Toby', 'Route 30', '#4FA3D9', 0.45, 81, [['Raticate', 43], ['Noctowl', 44]],
    `My Raticate is in the top percentage of Raticate! Battle me!`,
    { win: `Top percentage! Told you!`, lose: `It's still in the top percentage. Of... something.` }),
  q_wes: qT('Bug Maniac Wes', 'Ilex Forest', '#7CB342', 0.5, 89, [['Beedrill', 47], ['Butterfree', 47], ['Heracross', 48]],
    `These Apricorn trees are crawling with the best bugs in Johto. They're mine. The trees too.`,
    { ace: `Heracross! Horn of glory!`, win: `Squished!`, lose: `Fine, fine. The old man can have his Apricorns. Bugs don't even like them.` }, { ace: 2 }),
  q_hana: qT('Medium Hana', 'Burned Tower', '#7E57C2', 0.55, 65, [['Haunter', 51], ['Weezing', 51], ['Ninetales', 52]],
    `The spirits of the tower say you don't belong here. I agree with the spirits.`,
    { win: `The spirits are pleased.`, lose: `The spirits say... take the little Eevee and go. Quietly.` }),
  q_grunt: qT('Rocket Grunt', 'Cianwood City', '#2B2B2B', 0.55, 67, [['Weezing', 53], ['Raticate', 53], ['Golbat', 54]],
    `That old man's Shuckle makes the best juice in Johto. Team Rocket wants the recipe. And the Shuckle.`,
    { win: `Team Rocket squeezes everyone eventually.`, lose: `This juice isn't worth it! Retreat!` }),
  q_brannigan: qT('Sailor Brannigan', 'Olivine Café', '#2E86AB', 0.55, 51, [['Poliwhirl', 55], ['Kingler', 55], ['Tentacruel', 56]],
    `Arr, nobody beats old Brannigan at his own café. Win, and lunch is on me. Lose, and you wash dishes.`,
    { win: `Dishes are by the sink, matey.`, lose: `Har! Lunch is on me. And so's a little something from my sea chest.` }),
  q_ryu: qT('Dragon Tamer Ryu', `Dragon's Den`, '#5C6BC0', 0.6, 36, [['Dragonair', 59], ['Kingdra', 60], ['Gyarados', 60]],
    `The Elder sends every challenger to me. Most of them leave wet.`,
    { ace: `Kingdra! Show them the eye of the storm!`, win: `Back to the shallows with you.`, lose: `The dragons accept you. So do I.` }, { ace: 1 }),
});
Object.assign(HOENN_TRAINERS, {
  q_kel: qT('Thief Kel', 'Rusturf Tunnel', '#455A64', 0.55, 64, [['Mightyena', 65], ['Golbat', 65], ['Crawdaunt', 66]],
    `Devon's prototype? Never heard of it. ...Okay, it's in my bag. You'll have to take it.`,
    { win: `Easy pickings.`, lose: `Take it, take it! It doesn't even do anything!` }),
  q_dirk: qT('Ruin Maniac Dirk', 'Route 111 Desert', '#C49A6C', 0.55, 72, [['Sandslash', 69], ['Vibrava', 69], ['Claydol', 70]],
    `Every ruin in this desert is mine to dig up. Including the one you're standing on.`,
    { win: `Buried!`, lose: `Fine. The desert is big enough for two diggers. Barely.` }),
  q_trick: qT('The Trick Master', 'Trick House', '#AB47BC', 0.6, 75, [['Kecleon', 73], ['Banette', 73], ['Grumpig', 74]],
    `You found me! Nobody finds me. Well, everybody finds me. But nobody beats me!`,
    { win: `Tricked you!`, lose: `Outwitted! Take the prize. And come back for my next puzzle. It has more doors.` }),
  q_ines: qT('Stone Collector Ines', 'Mossdeep City', '#78909C', 0.6, 42, [['Lairon', 77], ['Claydol', 77], ['Solrock', 78], ['Lunatone', 78]],
    `My stones, my Pokémon and my patience are all very hard. Let's see if yours are.`,
    { win: `Solid. Just not you.`, lose: `Hard as diamonds. Here: someone with your grit should raise this one.` }),
  q_celeste: qT('Ace Trainer Celeste', 'Victory Road', '#26A69A', 0.65, 34, [['Crobat', 82], ['Claydol', 82], ['Aggron', 83], ['Salamence', 84]],
    `Everyone wants to meet the Champion. I want to meet whoever beats me first. Is that you?`,
    { ace: `Salamence! Sky-splitter!`, win: `Not you. Not yet.`, lose: `It's you. Go win the whole thing.` }, { ace: 3 }),
});

const KANTO_QUESTS = {
  pallet: sQuest('k_crate', 'The Spilled Crate', `Professor Oak's aide`,
    `Oak's aide runs up, out of breath: a crate of Poké Balls fell off the delivery cart on Route 1, and a flock of Pidgey is pecking it to pieces.`,
    [
      sC('The Pidgey are tearing at the crate. How do you get close?', [
        { label: 'Charge in with {partner}', reply: `{partner} charges, feathers fly, and the flock wheels around to fight back!` },
        { label: 'Scatter some snacks first', reply: `Half the flock goes for the snacks. The other half goes for you!`, xp: 10 },
      ]),
      sW('Pidgey', 5, { team: [['Pidgey', 5], ['Pidgey', 6]], noCatch: true, title: 'Pidgey flock', text: `A flock of angry Pidgey dives at you from the crate!` }),
      sP(`The Pidgey give up and flap away. Most of the Poké Balls are still in one piece.`),
    ],
    { items: { ball: 5, hpup: 1 }, xp: 20, text: `The aide lets you keep five Poké Balls for the trouble, plus a bottle of HP Up "for that partner of yours."` }),
  viridian: sQuest('k_weedle', 'The Weedle Who Wandered Off', 'a boy named Timo',
    `At the edge of the forest, a little boy named Timo is crying. His Weedle crawled off into the trees, and an older Bug Catcher says he "found" it.`,
    [
      sP(`You follow the sound of bragging to a clearing. A Bug Catcher holds Timo's Weedle up like a trophy.`),
      sB('q_bugdex'),
      sP(`Weedle wriggles straight back into Timo's arms. He stops crying long enough to hand you something from his backpack.`),
    ],
    { items: { protein: 1 }, xp: 30, text: `"It's my big brother's Protein. He says it makes Pokémon super strong. You should have it."` }),
  pewter: sQuest('k_museum', 'The Museum Break-In', 'the museum curator',
    `Before you leave Pewter, the museum curator waves you down. Someone broke in last night and stole a meteorite from the space exhibit. The footprints lead up Route 3.`,
    [
      sC('The footprints split at the cliffs. Which way?', [
        { label: 'Follow the heavy boots', reply: `The boots lead to a shallow cave, and a man with a sack that clinks.` },
        { label: 'Ask Brock to read the trail', reply: `Brock kneels, sniffs the dirt like a pro, and points: "Cave. Ten minutes ago." Show-off.`, bond: 1 },
      ]),
      sB('q_gil'),
      sP(`The meteorite is safe, a little dusty but whole. The curator nearly cries when you carry it back in.`),
    ],
    { items: { iron: 1 }, xp: 40, text: `The curator gives you an Iron from the museum's gift shop. "On the house. Literally, it's from the house."` }),
  mtmoon: sQuest('k_fossil', 'Fossils of Mt. Moon', 'a fossil hunter',
    `Just outside Mt. Moon, a fossil hunter has dug up two ancient fossils, a Dome and a Helix. Another collector is shouting that they're his.`,
    [
      sP(`The other collector clutches both fossils to his chest. "Battle me for first pick! Science demands it!"`),
      sB('q_corwin'),
      sC('The fossil hunter lets you choose first. A lab in Cerulean can bring one back to life on the spot.', [
        { label: 'Take the Dome Fossil', reply: `The lab's machine hums, hisses and pops open. A Kabuto blinks up at you, ancient and brand new at once.`, gift: ['Kabuto', 15] },
        { label: 'Take the Helix Fossil', reply: `The lab's machine hums, hisses and pops open. An Omanyte swirls in its tank, then reaches for you.`, gift: ['Omanyte', 15] },
      ]),
    ],
    { rare: true, xp: 40, text: `"Take good care of it," says the fossil hunter. "It waited a hundred million years for you."` }),
  cerulean: sQuest('k_staryu', 'The Stranded Star', 'a researcher at the cape',
    `A researcher at Cerulean Cape is worried. A Staryu washed into a tide pool at low tide, and a gang of Krabby won't let it back into the sea.`,
    [
      sP(`In the tide pool, a Staryu's red gem flickers weakly. Three Krabby snap their claws around it.`),
      sW('Krabby', 17, { team: [['Krabby', 17], ['Krabby', 17], ['Krabby', 18]], noCatch: true, title: 'Krabby gang', text: `The Krabby gang turns on you, claws clacking!` }),
      sC(`The Staryu's gem glows bright again. It spins toward the sea, then stops, and spins back toward you.`, [
        { label: 'Carry it back to the sea', reply: `You set it in the waves. It flashes its gem three times, and {partner} waves back until it's gone.`, bond: 1 },
        { label: 'Let it decide', reply: `It hops into your arms and doesn't let go. Looks like Staryu has decided!`, gift: ['Staryu', 18] },
      ]),
    ],
    { items: { carbos: 1 }, xp: 50, text: `The researcher hands you a Carbos. "Staryu are fast. Your team could stand to be faster."` }),
  runaways: sQuest('k_ditto', 'The Copycat of Route 6', 'a girl with a Meowth',
    `On the road south, a girl is baffled: every time she sends out her Meowth, a second Meowth pops out of the grass. A slightly droopy one.`,
    [
      sP(`You wait in the grass. Sure enough, a second Meowth wobbles out. Its whiskers are drawn on wrong.`),
      sW('Ditto', 20, { catchBonus: 25, text: `The "Meowth" melts into a pink blob and grins at you. A wild Ditto!` }),
      sP(`With the copycat solved, the girl's Meowth finally gets to be the only Meowth on Route 6.`),
    ],
    { items: { carbos: 1 }, xp: 50, rare: true, text: `She gives you a Carbos she won at a contest. "My Meowth is fast enough. Two of them was too much."` }),
  vermilion: sQuest('k_snorlax', 'The Snoring Roadblock', 'the road crew chief',
    `The road crew chief is at his wits' end: an enormous Pokémon has been asleep across Route 12 for three days, and nothing will wake it.`,
    [
      sP(`It's a Snorlax. It's very big. It's very asleep. Its snores rattle the fences.`),
      sC('How do you wake a mountain?', [
        { label: 'Play it a loud song', reply: `{partner} hollers along at the top of its lungs. One eye opens. It is not a happy eye.` },
        { label: 'Wave lunch under its nose', reply: `The Snorlax sniffs, sits up, eats your lunch, and then decides you're dessert.`, xp: 20 },
      ]),
      sW('Snorlax', 24, { catchBonus: 15, text: `Snorlax wakes up hungry and very grumpy!` }),
    ],
    { items: { hpup: 1 }, xp: 60, rare: true, text: `The road is clear at last. The chief presses an HP Up into your hand: "For the strongest arms on Route 12."` }),
  saffron: sQuest('k_dojo', 'The Fighting Dojo', `the dojo's students`,
    `Next door to the Saffron Gym is the Fighting Dojo, and its students are furious that every challenger walks past them. "Face our Master! Win, and take the dojo's prize!"`,
    [
      sP(`Inside, a row of students bows. At the far end, the Master cracks his knuckles.`),
      sB('q_kiyo'),
      sC(`On the shrine sit two Poké Balls: the dojo's prize fighters. You may take one.`, [
        { label: 'The kicking master', reply: `Hitmonlee springs out, kicks the air three times, and bows to you.`, gift: ['Hitmonlee', 26] },
        { label: 'The punching master', reply: `Hitmonchan bursts out, throws a flurry of jabs, and bows to you.`, gift: ['Hitmonchan', 26] },
      ]),
    ],
    { rare: true, xp: 70, text: `"A true warrior is never done training," says the Master. "Come back when you are stronger. I will be stronger too."` }),
  celadon: sQuest('k_corner', 'The Game Corner Debt', 'a boy outside the Game Corner',
    `A boy sits outside the Celadon Game Corner with empty pockets. A man in there "helped" him play the slots and walked off with his whole allowance.`,
    [
      sP(`Inside, the slot machines jangle. At the back, a man in a shiny jacket counts a stack of coins that is suspiciously boy-sized.`),
      sB('q_lou'),
      sP(`The boy gets every coin back. He swears he's never going in there again. You believe him about halfway.`),
    ],
    { items: { protein: 1, iron: 1 }, xp: 60, text: `His big sister works at the department store. She sends a Protein and an Iron "for whoever saved my brother from himself."` }),
  fuchsia: sQuest('k_teeth', `The Warden's Teeth`, 'the Safari Warden',
    `The Safari Warden is mumbling something urgent, but you can't understand a word. Eventually you work it out: he lost his gold teeth somewhere in the Safari Zone.`,
    [
      sC(`The Safari Zone is huge. Where would a set of gold teeth end up?`, [
        { label: 'By the river', reply: `Nothing in the river but a very startled Psyduck. On the bank, though: hoofprints. Lots of hoofprints.` },
        { label: 'Wherever something shiny caught an eye', reply: `A Doduo is wearing something gold. It runs. Its friends are big.`, xp: 30 },
      ]),
      sW('Tauros', 31, { team: [['Tauros', 31], ['Tauros', 32]], noCatch: true, title: 'Tauros stampede', text: `A herd of Tauros thunders straight at you!` }),
      sP(`When the dust settles, the gold teeth are lying in a hoofprint, grinning up at you.`),
    ],
    { items: { hpup: 1, carbos: 1 }, xp: 70, text: `"Thank you, thank you!" the Warden says, clearly this time. He gives you an HP Up and a Carbos from his secret stash.` }),
  cinnabar: sQuest('k_amber', 'The Old Amber', 'a scientist at the Pokémon Lab',
    `The Cinnabar Pokémon Lab can bring back Pokémon from ancient amber, but their last piece was lost in the burned-out mansion. A scientist begs you to go look.`,
    [
      sP(`The Pokémon Mansion creaks in the wind. Somebody is already inside, filling a sack.`),
      sB('q_rory'),
      sP(`Among the burglar's loot: a lump of golden amber with a dark shape frozen inside it.`),
      sGift('Aerodactyl', 35, `At the lab, the machine hisses open. Out of the mist, an Aerodactyl shrieks once, then lands on your shoulder like it's always lived there.`),
    ],
    { rare: true, xp: 80, text: `The scientist can't stop grinning. "A living fossil, flying around Cinnabar! I'll be writing papers for years."` }),
  earth: sQuest('k_victory', 'The Gatekeeper of Victory Road', 'the Victory Road guard',
    `The guard at Victory Road won't let you through to the Indigo Plateau. "There's an Ace Trainer in there sending everyone home. Beat her and the road is yours."`,
    [
      sP(`Victory Road is a maze of boulders and ladders. Halfway up, someone is waiting with her arms crossed.`),
      sB('q_sela'),
      sP(`Sela shakes your hand and points up the last ladder. The Indigo Plateau's lights glow above the clouds.`),
    ],
    { items: { protein: 1, iron: 1 }, xp: 100, text: `"You'll want these more than me," says Sela, tossing you a Protein and an Iron. "Win it all."` }),
};

const JOHTO_QUESTS = {
  newbark: sQuest('j_egg', `Mr. Pokémon's Egg`, `Professor Elm's assistant`,
    `Professor Elm's assistant asks a favor: an old friend called Mr. Pokémon found an Egg nobody can identify. Could you fetch it before it hatches on his kitchen table?`,
    [
      sP(`Route 30. A Youngster leaps out of the grass, waving his Poké Ball at you.`),
      sB('q_toby'),
      sP(`Mr. Pokémon's house is full of strange souvenirs. On the table, wrapped in a towel, the Egg wobbles.`),
      sGift('Togepi', 40, `On the walk back, the Egg cracks open in your arms. Out pops a Togepi, which promptly falls asleep.`),
    ],
    { rare: true, xp: 80, text: `Professor Elm is thrilled. "A Togepi! They say it brings happiness to people who are kind to it."` }),
  violet: sQuest('j_tree', 'The Tree That Moved', 'the Goldenrod flower shop owner',
    `The flower shop owner has a problem: a strange tree is blocking Route 36. "It moves when nobody's looking. Trees don't do that. Could you water it for me?"`,
    [
      sP(`The tree stands right in the middle of the road. It is definitely not a tree. It is definitely holding its breath.`),
      sC(`You have the watering can. How do you water it?`, [
        { label: 'Give it a gentle sprinkle', reply: `The "tree" shivers... then shrieks and leaps into the air!` },
        { label: 'Dump the whole can on it', reply: `SPLOOSH. The tree leaps a meter into the air and comes down swinging!`, xp: 20 },
      ]),
      sW('Sudowoodo', 46, { catchBonus: 20, text: `The tree is a Pokémon: a wild Sudowoodo, and it really hates water!` }),
    ],
    { items: { iron: 1 }, xp: 80, rare: true, text: `With Route 36 clear, the flower shop owner gives you an Iron. "Strong as a tree. A real one."` }),
  azalea: sQuest('j_apricorn', 'The Apricorn Trees', 'the ball-maker of Azalea',
    `Azalea's old ball-maker crafts Poké Balls from Apricorns. But a Bug Maniac has taken over the Apricorn trees in Ilex Forest, and he won't share.`,
    [
      sP(`Ilex Forest is dark at noon. Under the Apricorn trees, a man in a net hat is crouching very possessively.`),
      sB('q_wes'),
      sP(`You bring back a basket of Apricorns. The ball-maker's hands are already busy.`),
    ],
    { items: { ball: 5, carbos: 1 }, xp: 80, text: `By evening, he has made you five brand-new Poké Balls. His granddaughter slips you a Carbos too.` }),
  goldenrod: sQuest('j_radio', `The Radio Tower's Mystery Guest`, 'a radio DJ',
    `A Goldenrod radio DJ is desperate: tonight's mystery guest canceled. "Find me a Pokémon that can say its own name on air, and you'll be famous!"`,
    [
      sP(`Down in the Underground, a blue Pokémon is blocking a tunnel. It just keeps saluting. And saying its name. Loudly.`),
      sW('Wobbuffet', 50, { catchBonus: 25, text: `A wild Wobbuffet! It salutes. It will not move.` }),
      sP(`That night, the whole city hears "WOBBUFFET!" on the radio. The phone lines light up.`),
    ],
    { items: { hpup: 1 }, xp: 90, rare: true, text: `The DJ hands you an HP Up from the prize closet. "Best ratings of the year, kid!"` }),
  ecruteak: sQuest('j_eevee', 'The Dancer in the Ashes', `a Kimono Dancer's student`,
    `One of the Kimono Dancers' young students is in tears. Her Eevee chased a flicker of light into the Burned Tower and hasn't come out.`,
    [
      sP(`The Burned Tower smells of old smoke. Something is giggling in the rafters, and a woman in purple robes blocks the stairs.`),
      sB('q_hana'),
      sP(`Behind her, curled up in a patch of sunlight, the little Eevee is fast asleep.`),
    ],
    { items: { protein: 1, iron: 1 }, xp: 90, text: `The dancers bow to you, all at once. Their teacher gives you a Protein and an Iron, wrapped in silk.` }),
  cianwood: sQuest('j_shuckle', 'The Shuckle Keeper', 'an old man in Cianwood',
    `An old man in Cianwood has a Shuckle that makes the sweetest berry juice in Johto. Team Rocket wants it, and he's scared to keep it at home.`,
    [
      sP(`You barely get to his door before a Rocket Grunt kicks it open.`),
      sB('q_grunt'),
      sC(`The old man looks at you, then at his Shuckle. "Would you keep it safe for me? For a while?"`, [
        { label: 'Take good care of it', reply: `The Shuckle climbs into your bag and offers you a sip of juice. It's incredible.`, gift: ['Shuckle', 52] },
        { label: 'It belongs here with you', reply: `He smiles and pours you a glass of juice. {partner} gets one too.`, bond: 1 },
      ]),
    ],
    { items: { iron: 1 }, xp: 90, text: `"Shuckle's juice keeps you healthy," he says, pressing an Iron into your hand. "And this keeps you tough."` }),
  olivine: sQuest('j_cafe', 'Lunch at the Olivine Café', 'the café cook',
    `The cook at the Olivine Café sighs: an old sailor sits at the corner table every day, challenges every customer, and makes the losers wash the dishes.`,
    [
      sP(`The sailor slams his mug down. "Another young pup! Battle me, or get out of my café!"`),
      sB('q_brannigan'),
      sP(`He laughs so hard he spills his drink, and orders you the biggest lunch on the menu.`),
    ],
    { items: { hpup: 1, carbos: 1 }, xp: 90, text: `From his old sea chest, Brannigan pulls an HP Up and a Carbos. "Souvenirs from the far seas. Use 'em well."` }),
  mahogany: sQuest('j_guru', 'The Fishing Gurus', 'two fishing gurus',
    `Two old fishing gurus at the Lake of Rage are arguing about the biggest catch ever made here. "Settle it!" they shout. "Catch the monster that lives off the north shore!"`,
    [
      sP(`On the north shore, the water bubbles. Something is spitting jets of water at passing Magikarp.`),
      sW('Octillery', 58, { catchBonus: 20, text: `A wild Octillery bursts from the lake, ink flying everywhere!` }),
      sP(`Both gurus agree it's the biggest one they've ever seen. Then they argue about who saw it first.`),
    ],
    { items: { carbos: 1 }, xp: 100, rare: true, text: `They split the prize: a Carbos, which they hand you together, still bickering.` }),
  blackthorn: sQuest('j_den', `The Dragon's Den Trial`, 'the Dragon Elder',
    `The Dragon Elder of Blackthorn tests every trainer who earns a badge here. "Answer me honestly. Then face my student in the Den."`,
    [
      sC(`"What matters most to a trainer?"`, [
        { label: 'Strong Pokémon', reply: `"Strength fades," says the Elder. "But you will learn that. Go."` },
        { label: 'Trusting your partner', reply: `The Elder smiles. "Good. The dragons will see that in you." {partner} stands a little taller.`, bond: 1 },
      ]),
      sB('q_ryu'),
      sW('Garchomp', 60, { catchBonus: 15, cond: notPartner('Gible'), text: `Deep in the Den, the water churns. A wild Garchomp rises out of the dark, fins slicing the air!` }),
    ],
    { items: { protein: 1, iron: 1 }, xp: 110, text: `The Elder gives you a Protein and an Iron from the clan's stores. "Dragons respect strength that is shared."` }),
};

const HOENN_QUESTS = {
  littleroot: sQuest('h_birch', 'Field Research', 'Professor Birch',
    `Professor Birch needs help with his field notes. A shy Pokémon that senses people's feelings has been seen at dawn on Route 102. "Nobody's gotten close. Maybe you can?"`,
    [
      sP(`Before sunrise, the mist is thick on Route 102. Something graceful watches you from inside it.`),
      sW('Gardevoir', 64, { catchBonus: 15, text: `A wild Gardevoir steps out of the mist, eyes glowing softly!` }),
      sP(`You bring Birch a full page of notes. He reads it twice and whoops.`),
    ],
    { items: { hpup: 1 }, xp: 100, rare: true, text: `"Incredible field work!" Birch says, and hands you an HP Up from his lab.` }),
  rustboro: sQuest('h_devon', `Devon's Prototype`, 'a Devon researcher',
    `A Devon Corporation researcher is in a panic: a thief grabbed a prototype part right out of his hands and ran into Rusturf Tunnel.`,
    [
      sP(`Rusturf Tunnel is half-dug and pitch black. Somewhere ahead, someone is whistling.`),
      sB('q_kel'),
      sP(`The prototype is a little scratched, but it still hums when the researcher switches it on. He looks ready to faint with relief.`),
    ],
    { items: { iron: 1, carbos: 1 }, xp: 100, text: `Devon's president sends a thank-you: an Iron and a Carbos, in a box with the company logo.` }),
  dewford: sQuest('h_granite', `The Glint in Granite Cave`, 'a cave guide',
    `A Dewford cave guide says something deep in Granite Cave keeps stealing the miners' lunches. "All we ever see is a big set of jaws."`,
    [
      sP(`Deep in Granite Cave, a lunchbox lies open and empty. Behind it, something with a huge jaw on the back of its head is grinning.`),
      sW('Mawile', 68, { catchBonus: 20, text: `A wild Mawile! It bats its eyes at you, and its huge jaws snap behind it.` }),
      sP(`The miners eat lunch in peace for the first time in weeks.`),
    ],
    { items: { protein: 1 }, xp: 100, rare: true, text: `The guide gives you a Protein. "From the miners. They say thanks with their mouths full."` }),
  mauville: sQuest('h_desert', 'The Sandstorm Ruins', 'a desert researcher',
    `A researcher in Mauville wants a sketch of the ruins in the Route 111 desert. "There's a rival digger out there, and the cacti are... lively."`,
    [
      sP(`The sandstorm stings your eyes. A cactus shuffles past. Then it turns around.`),
      sW('Cacturne', 70, { catchBonus: 15, text: `A wild Cacturne lunges out of the sandstorm, needles bristling!` }),
      sB('q_dirk'),
    ],
    { items: { carbos: 1 }, xp: 110, rare: true, text: `Your sketch of the ruins is a little sandy. The researcher loves it, and gives you a Carbos.` }),
  lavaridge: sQuest('h_egg', 'The Hot Spring Egg', 'a hot spring granny',
    `An old woman at the Lavaridge hot springs buries Eggs in the warm sand to hatch them. This morning, something slithered off with one.`,
    [
      sP(`On the path up to Mt. Chimney, a long trail in the ash leads to a rock with an Egg beneath it.`),
      sW('Seviper', 72, { catchBonus: 15, text: `A wild Seviper coils around the Egg and hisses at you!` }),
      sP(`The Egg goes back into the hot sand. The old woman pats it like a grandchild.`),
    ],
    { items: { hpup: 1, iron: 1 }, xp: 110, rare: true, text: `"Hot springs make you healthy," she says, handing you an HP Up and an Iron. "So do these."` }),
  petalburg: sQuest('h_trick', 'The Trick House', 'the Trick Master',
    `On Route 110, there's a house full of puzzles, and its owner is hiding somewhere inside, waiting for someone clever enough to find him.`,
    [
      sC(`Three doors. One says "NOT THIS ONE." One says "THIS ONE." One has no sign.`, [
        { label: '"NOT THIS ONE"', reply: `Behind it: a closet, and a man in a cape who shrieks "You found me!"` },
        { label: 'The one with no sign', reply: `Behind it: a long hallway, a trapdoor, and a man in a cape who shrieks "You found me!"`, xp: 30 },
      ]),
      sB('q_trick'),
      sP(`The Trick Master flings his cape dramatically and opens a chest full of prizes.`),
    ],
    { items: { protein: 1, carbos: 1 }, xp: 110, text: `Inside the chest: a Protein and a Carbos. "My next puzzle has a moat," he warns. "Bring a towel."` }),
  fortree: sQuest('h_absol', 'The Disaster Pokémon', 'an old woman on Route 120',
    `The people of Fortree want to chase away an Absol living on Route 120. "Disaster follows it!" An old woman thinks otherwise: "It comes to warn us. Someone should listen."`,
    [
      sC(`On the cliff, the Absol stares at the mountains, fur bristling. What do you do?`, [
        { label: 'Hear it out', reply: `You follow its gaze. A landslide is starting above the village path! You shout the warning just in time.`, bond: 1 },
        { label: 'Drive it away', reply: `It doesn't run. It just turns to face you, as if to say: listen first.` },
      ]),
      sW('Absol', 76, { catchBonus: 15, text: `The Absol leaps down from the cliff to test you!` }),
      sP(`The villagers bring flowers to the cliff that evening. The warning saved the whole path.`),
    ],
    { items: { iron: 1 }, xp: 120, rare: true, text: `The old woman gives you an Iron and a nod. "You listened. That's rarer than any Pokémon."` }),
  mossdeep: sQuest('h_stone', `The Stone Collector's Test`, 'a stone collector',
    `A stone collector on Mossdeep's beach is looking for a trainer "with grit." The prize is a Pokémon she has raised from a single steel-blue Beldum.`,
    [
      sP(`She lines up four Pokémon on the sand, each as hard as the rocks she collects.`),
      sB('q_ines'),
      sGift('Metagross', 76, `She hands you a Poké Ball, warm from her pocket. Inside: a Metagross, the Beldum she raised, all grown up and ready for a new trainer.`),
    ],
    { rare: true, xp: 120, text: `"Take it far," she says. "It's been waiting for someone like you."` }),
  skypillar: sQuest('h_rain', 'After the Storm', 'a Pokémon Ranger',
    `The storms are over, but a Pokémon Ranger says the downpour flooded the marshes near Pacifidlog. "Strange things came out of the rain. Could you check on them?"`,
    [
      sP(`The marsh is all puddles and rainbows. In the biggest puddle, something slimy and very happy is splashing.`),
      sW('Goodra', 81, { catchBonus: 15, text: `A wild Goodra! It loved the rain, and it does not want it to end.` }),
      sP(`The Ranger logs everything you saw. The marsh is already drying out.`),
    ],
    { items: { hpup: 1, protein: 1 }, xp: 130, rare: true, text: `The Ranger gives you an HP Up and a Protein. "For the road. It's the last one."` }),
  sootopolis: sQuest('h_victory', `The Last Gate`, 'the Victory Road guard',
    `At the foot of Victory Road, the guard says one Ace Trainer has beaten every challenger heading for the Ever Grande Conference. "She's waiting at the top."`,
    [
      sP(`Victory Road. Waterfalls, ladders, and at the very top, a trainer sitting cross-legged on a boulder.`),
      sB('q_celeste'),
      sP(`Celeste stands, bows, and steps aside. The Ever Grande gates glitter in the sun below.`),
    ],
    { items: { protein: 1, iron: 1, carbos: 1 }, xp: 150, text: `"You'll need these more than I do," Celeste says: a Protein, an Iron and a Carbos. "Win it all."` }),
};
for (const [chapters, quests] of [[KANTO_CHAPTERS, KANTO_QUESTS], [JOHTO_CHAPTERS, JOHTO_QUESTS], [HOENN_CHAPTERS, HOENN_QUESTS]]) {
  for (const c of chapters) if (quests[c.id]) c.beats.push(...quests[c.id]);
}


// ===================== STORY MODE: RUNNING A STORY =====================
// Saves live under "story:<name>", one per trainer name, so any number of stories can run side by
// side. Everything here is plain data in, plain data out; the story screens and the balance
// simulations share it.
function storyCleanName(name) { return (name || '').trim().replace(/\s+/g, ' ').slice(0, 16); }
function storyKey(name) { return `story:${storyCleanName(name).toLowerCase().replace(/[\s/\\'"]+/g, '-')}`; }
let sessionStories = {};
async function listStorySaves() {
  const out = {};
  try {
    const res = await window.storage.list('story:');
    const keys = ((res && res.keys) || []).map(k => (typeof k === 'string' ? k : k && k.key)).filter(Boolean);
    const got = await Promise.all(keys.map(k => window.storage.get(k).catch(() => null)));
    got.forEach(r => { if (r && r.value) { try { const s = JSON.parse(r.value); if (s && s.name) out[storyKey(s.name)] = s; } catch (e) { /* skip a broken save */ } } });
  } catch (e) { /* storage unavailable: session saves only */ }
  for (const [k, s] of Object.entries(sessionStories)) if (!out[k] || (out[k].updated || 0) < (s.updated || 0)) out[k] = s;
  return Object.values(out).filter(s => !s.deleted).sort((a, b) => (b.updated || 0) - (a.updated || 0));
}
async function loadStory(name) {
  const key = storyKey(name);
  try {
    const r = await window.storage.get(key);
    if (r && r.value) { const s = JSON.parse(r.value); if (s && !s.deleted) return s; }
  } catch (e) { /* fall through */ }
  return sessionStories[key] && !sessionStories[key].deleted ? sessionStories[key] : null;
}
async function saveStory(save) {
  const s = { ...save, updated: Date.now() };
  sessionStories[storyKey(s.name)] = s;
  try { await window.storage.set(storyKey(s.name), JSON.stringify(s)); return true; } catch (e) { return false; }
}
async function deleteStory(name) {
  const key = storyKey(name);
  sessionStories[key] = { name, deleted: true, updated: Date.now() };
  try {
    if (window.storage.delete) await window.storage.delete(key);
    else await window.storage.set(key, JSON.stringify({ name, deleted: true }));
  } catch (e) { /* the session marker still hides it */ }
}

function newStorySave(name, partnerForm) {
  const p = newStoryMon(partnerForm, STORY_REGIONS.kanto.start, { partner: true });
  return {
    v: 1, name: storyCleanName(name), region: 'kanto', chapter: 0, beat: 0,
    checkpoint: { chapter: 0, beat: 0, place: 'Pallet Town' },
    partnerUid: p.uid, partnerLine: p.line, party: [p.uid], box: [], mons: { [p.uid]: p },
    items: { ball: 0, potion: 2, tea: 0 }, badges: [], flags: {}, done: {},
    stats: { battles: 0, wins: 0, caught: 0, blackouts: 0 }, created: Date.now(), updated: Date.now(),
  };
}
const storyRegionOf = save => STORY_REGIONS[save.region];
const storyChapter = save => storyRegionOf(save).chapters[save.chapter] || null;
function storyPartner(save) { return save.mons[save.partnerUid]; }
function storyFill(save, text) {
  const p = storyPartner(save);
  return (text || '').replace(/\{name\}/g, save.name).replace(/\{partner\}/g, p ? p.form : 'your partner');
}
// The beat the story is on, skipping any whose condition doesn't hold for this trainer.
function storyCurrentBeat(save) {
  let s = save;
  for (let guard = 0; guard < 400; guard++) {
    const ch = storyChapter(s);
    if (!ch) return { save: s, beat: null, chapter: null };
    const beat = ch.beats[s.beat];
    if (!beat) { s = { ...s, chapter: s.chapter + 1, beat: 0 }; continue; }
    if (beat.cond && !beat.cond(s)) { s = { ...s, beat: s.beat + 1 }; continue; }
    // After a blackout the story replays from the last Pokémon Center, but choices, gifts, items and
    // battles already won stay done (a choice keeps the path it took).
    const once = s.once || {};
    const done = once[`${s.region}:${s.chapter}:${s.beat}`] || (s.region === 'kanto' && once[`${s.chapter}:${s.beat}`]);
    if (done) { s = { ...s, beat: s.beat + 1 + (done.skip || 0) }; continue; }
    return { save: s, beat, chapter: ch };
  }
  return { save: s, beat: null, chapter: null };
}
function storyAdvance(save, skip = 0, once = false) {
  const marked = once ? { ...save, once: { ...(save.once || {}), [`${save.region}:${save.chapter}:${save.beat}`]: { skip } } } : save;
  const s = { ...marked, beat: save.beat + 1 + skip };
  const ch = storyChapter(s);
  if (ch && s.beat >= ch.beats.length) {
    const next = { ...s, chapter: s.chapter + 1, beat: 0 };
    if (!storyChapter(next)) return { ...next, done: { ...(s.done || {}), [s.region]: true } };
    return next;
  }
  return s;
}
function storyMonsIn(save, list) { return list.map(uid => save.mons[uid]).filter(Boolean); }
function storyUpdateMon(save, uid, fn) { return { ...save, mons: { ...save.mons, [uid]: fn(save.mons[uid]) } }; }
function storyMaxHp(m) { return storyStats(m).hp; }
function storyHp(m) { const max = storyMaxHp(m); return m.hp === null || m.hp === undefined ? max : Math.min(max, m.hp); }
function storyHealAll(save) {
  const mons = {};
  for (const [uid, m] of Object.entries(save.mons)) mons[uid] = { ...m, hp: null };
  return { ...save, mons };
}
function storyAlive(save) { return storyMonsIn(save, save.party).filter(m => storyHp(m) > 0); }
// A new Pokémon joins the party, or the PC box if the party is full. A boxed newcomer is remembered
// as an "arrival" so the trainer is asked whether it should join the party.
function storyAddMon(save, m) {
  const toParty = save.party.length < 6;
  return {
    ...save, mons: { ...save.mons, [m.uid]: m }, party: toParty ? [...save.party, m.uid] : save.party, box: toParty ? save.box : [...save.box, m.uid],
    arrivals: toParty ? (save.arrivals || []) : [...(save.arrivals || []), m.uid],
  };
}
// Swap a boxed Pokémon into the party, in the place of a party Pokémon that goes to the box.
function storySwap(save, boxUid, partyUid) {
  return {
    ...save, party: save.party.map(u => (u === partyUid ? boxUid : u)), box: [...save.box.filter(u => u !== boxUid), partyUid],
    arrivals: (save.arrivals || []).filter(u => u !== boxUid),
  };
}
function storyMoveToParty(save, boxUid) {
  if (save.party.length >= 6) return save;
  return { ...save, party: [...save.party, boxUid], box: save.box.filter(u => u !== boxUid), arrivals: (save.arrivals || []).filter(u => u !== boxUid) };
}
function storyPendingArrival(save) { return (save.arrivals || []).find(u => save.box.includes(u)) || null; }
function storyKeepInBox(save, uid) { return { ...save, arrivals: (save.arrivals || []).filter(u => u !== uid) }; }
function storyGift(save, form, level) {
  const lv = Math.max(level, 1);
  return storyAddMon(save, newStoryMon(form, lv));
}

// Who you're up against at a battle beat (or a random wild Pokémon when exploring).
function storyPickWild(table) {
  const total = table.reduce((a, w) => a + w[3], 0);
  let r = Math.random() * total;
  for (const w of table) { r -= w[3]; if (r <= 0) return [w[0], w[1] + Math.floor(Math.random() * (w[2] - w[1] + 1))]; }
  const w = table[0];
  return [w[0], w[1]];
}
function storyEncounter(save, beat, chapter) {
  const region = storyRegionOf(save);
  if (beat.t === 'battle') {
    const T = region.trainers[beat.id];
    const team = T.team(save);
    const aceIdx = T.ace === undefined ? team.length - 1 : T.ace;
    const roster = team.map(([f, l], i) => storyFoeEntry(f, l, i === aceIdx && T.ace !== undefined
      ? { bonus: T.aceBonus || 0, perks: T.acePerks || {}, ace: T.base || `story-${beat.id}`, original: true }
      : { bonus: T.bonus || 0, original: true }));
    return { kind: T.kind, trainerId: beat.id, trainer: T, roster, catchable: false, canRun: false };
  }
  const team = beat.t === 'explore' || !beat.form ? [storyPickWild(beat.wild || chapter.wild)] : (beat.team || [[beat.form, beat.level]]);
  const roster = team.map(([f, l]) => storyFoeEntry(f, l, { share: 0.4, bonus: beat.bonus || 0 }));
  return { kind: 'wild', roster, catchable: !beat.noCatch && !beat.join, canRun: beat.t === 'explore', join: !!beat.join, catchBonus: beat.catchBonus || 0, title: beat.title, color: beat.color };
}
// What a story battle is fought for.
function storyStake(T) {
  const base = T.base ? getLeader(T.base) : null;
  return T.stake ? T.stake : T.kind === 'gym' && base ? `the ${base.badge}` : T.kind === 'legend' ? "Hoenn's future" : ['rocket', 'admin', 'boss'].includes(T.kind) ? 'your Pokémon'
    : /Indigo/.test(T.place) ? 'the Indigo League' : /Silver/.test(T.place) ? 'the Silver Conference' : /Ever Grande/.test(T.place) ? 'the Ever Grande Conference' : 'bragging rights';
}
// Important story battles (Gyms, rivals, villain bosses and admins, legends, League matches) open
// with a SHOWDOWN card instead of a one-line panel: what kind of battle and where, the opponent's name
// in huge lettering over speed lines in their color, their taunt, what's on the line, how many
// Pokémon they carry and of which types, and a threat rating from their strongest Pokémon's level
// against your best. Opponents are never drawn: only lettering, color, the badge and the lines.
const SHOWDOWN_KINDS = { gym: 'GYM BATTLE', rival: 'RIVAL SHOWDOWN', boss: 'BOSS BATTLE', admin: 'ADMIN BATTLE', legend: 'LEGENDARY ENCOUNTER' };
const THREAT_WORDS = ['', 'MANAGEABLE', 'TOUGH', 'DANGEROUS', 'BRUTAL', 'OVERWHELMING'];
function storyIsShowdown(T) {
  return !!T && (!!SHOWDOWN_KINDS[T.kind] || (T.kind === 'trainer' && /League|Conference|Plateau/i.test(T.place || '')));
}
// Threat reads your best level against the level the battle is tuned for (the chapter's pace): within
// a level of it, it's DANGEROUS (you'll win about two times in three); every two levels further either
// way moves it one step.
function storyShowdown(save, T, pace) {
  const team = T.team(save);
  const topLv = Math.max(...team.map(t => t[1]));
  const alive = storyMonsIn(save, save.party).filter(m => storyHp(m) > 0);
  const best = Math.max(0, ...alive.map(m => m.level));
  const threat = Math.max(1, Math.min(5, 3 + Math.trunc((pace - best) / 2)));
  const base = T.base ? getLeader(T.base) : null;
  const label = SHOWDOWN_KINDS[T.kind] || 'LEAGUE MATCH';
  const gang = base && base.team ? `TEAM ${base.team.toUpperCase()} ` : '';
  return {
    label: T.kind === 'boss' || T.kind === 'admin' ? `${gang}${label}` : label,
    name: T.name, place: T.place, color: T.color || (base && opponentColor(base)) || COLORS.jade,
    taunt: storyFill(save, T.taunt || ''), stake: storyStake(T), badge: T.kind === 'gym' && base ? base.id : null,
    count: team.length, types: [...new Set(team.flatMap(([f]) => (STORY_FORMS[f] ? STORY_FORMS[f].types : [])))].slice(0, 6),
    topLv, best, threat, pace, you: save.name,
  };
}
const showdownHeard = new Set();
function ShowdownCard({ sd, grit, playKey }) {
  const c = sd.color;
  const glow = glowColor(c);
  useEffect(() => {
    if (showdownHeard.has(playKey)) return undefined;
    showdownHeard.add(playKey);
    const t = setTimeout(() => { try { BattleMusic.sfx('stamp'); BattleMusic.jingle('showdown'); if (navigator.vibrate) navigator.vibrate([20, 30, 60]); } catch (e) { /* sound is optional */ } }, 120);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const name = sd.name.toUpperCase();
  return (
    <div className="showdown" role="group" aria-label={`${sd.label}: ${sd.name}`} style={{ position: 'relative', flex: 1, minHeight: 330, overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '14px 14px 12px', borderStyle: 'solid', borderWidth: 6, borderImage: `url("${BRUSH_FRAME}") 20 stretch`, background: `radial-gradient(circle at 50% 38%, ${hexA(c, 0.5)}, ${hexA(c, 0.12)} 60%, #0E0C0A 100%)`, backgroundClip: 'padding-box' }}>
      <div aria-hidden="true" className="showdown-lines" style={{ position: 'absolute', left: '50%', top: '38%', width: '200vmax', height: '200vmax', marginLeft: '-100vmax', marginTop: '-100vmax', background: `repeating-conic-gradient(from 0deg, ${hexA(glow, 0.2)} 0deg 2deg, transparent 2deg 9deg)` }} />
      <Screentone fade="to top" reach={70} alpha={0.16} />
      <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
        <span className="showdown-label" style={{ fontFamily: FONT_MONO, fontSize: 10.5, fontWeight: 700, letterSpacing: '0.2em', color: COLORS.ink, background: glow, padding: '3px 8px', borderRadius: 3 }}>&#9733; {sd.label}</span>
        <span style={{ fontFamily: FONT_MONO, fontSize: 9.5, letterSpacing: '0.12em', color: COLORS.paper, textAlign: 'right' }}>{(sd.place || '').toUpperCase()}</span>
      </div>
      <div style={{ position: 'relative', textAlign: 'center', marginTop: 14 }}>
        <div className="showdown-vs" style={{ fontFamily: FONT_MONO, fontSize: 11, letterSpacing: '0.3em', color: COLORS.paper }}>{sd.you.toUpperCase()} <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontStyle: 'italic', fontSize: 22, letterSpacing: 0, color: BLOOM_COLOR, WebkitTextStroke: `1px ${FX_INK}`, margin: '0 6px' }}>VS</span></div>
        <div className="showdown-name" style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontStyle: 'italic', fontSize: Math.min(62, Math.floor(340 / (name.length * 0.66))), lineHeight: 1, marginTop: 2, whiteSpace: 'nowrap', color: COLORS.paper, WebkitTextStroke: `2px ${FX_INK}`, textShadow: `4px 4px 0 ${FX_INK}, 0 0 28px ${hexA(glow, 0.85)}` }}>{name}</div>
      </div>
      {sd.taunt && (
        <div className="showdown-taunt" style={{ position: 'relative', alignSelf: 'center', maxWidth: '92%', marginTop: 12, background: COLORS.paper, color: COLORS.ink, borderRadius: 14, padding: '8px 12px', fontFamily: FONT_BODY, fontWeight: 600, fontSize: 14, lineHeight: 1.35, textAlign: 'center', boxShadow: `3px 3px 0 ${FX_INK}` }}>
          &ldquo;{sd.taunt}&rdquo;
          <span aria-hidden="true" style={{ position: 'absolute', left: '50%', top: -8, marginLeft: -8, borderLeft: '8px solid transparent', borderRight: '8px solid transparent', borderBottom: `9px solid ${COLORS.paper}` }} />
        </div>
      )}
      <div className="showdown-info" style={{ position: 'relative', marginTop: 14, background: 'rgba(14,12,10,0.78)', border: `1px solid ${hexA(glow, 0.55)}`, borderRadius: 8, padding: '9px 11px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {sd.badge && <BadgeIcon id={sd.badge} size={34} label={sd.stake} />}
          <div style={{ minWidth: 0 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 9, letterSpacing: '0.16em', color: COLORS.ash }}>ON THE LINE</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 17, color: COLORS.paper, textTransform: 'uppercase' }}>{sd.stake}</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span style={{ fontFamily: FONT_MONO, fontSize: 9, letterSpacing: '0.16em', color: COLORS.ash }}>THEIR TEAM</span>
          <span aria-label={`${sd.count} Pokémon`} style={{ display: 'flex', gap: 3 }}>{Array.from({ length: sd.count }, (_, i) => <span key={i} style={{ width: 11, height: 11, borderRadius: '50%', background: `linear-gradient(${glow} 0 45%, ${FX_INK} 45% 55%, ${COLORS.paper} 55%)`, border: `1.5px solid ${FX_INK}`, boxShadow: `0 0 0 1px ${hexA(COLORS.paper, 0.5)}` }} />)}</span>
          <TypeStamps types={sd.types} size={18} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span style={{ fontFamily: FONT_MONO, fontSize: 9, letterSpacing: '0.16em', color: COLORS.ash }}>THREAT</span>
          <span aria-label={`threat ${sd.threat} of 5`} style={{ display: 'flex', gap: 3 }}>{[1, 2, 3, 4, 5].map(i => <span key={i} className={i <= sd.threat ? 'showdown-pip' : undefined} style={{ width: 14, height: 8, borderRadius: 2, background: i <= sd.threat ? (sd.threat >= 4 ? COLORS.hpLow : BLOOM_COLOR) : COLORS.hairline, animationDelay: `${0.3 + i * 0.08}s` }} />)}</span>
          <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 14, color: sd.threat >= 4 ? COLORS.hpLow : BLOOM_COLOR }}>{THREAT_WORDS[sd.threat]}</span>
        </div>
        <div style={{ fontFamily: FONT_MONO, fontSize: 9.5, letterSpacing: '0.06em', color: COLORS.ash, marginTop: -3 }}>THEIR STRONGEST LV {sd.topLv} · READY AT LV {sd.pace} · YOUR BEST LV {sd.best}</div>
        {grit > 0 && <div style={{ fontFamily: FONT_MONO, fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', color: BLOOM_COLOR }}>REMATCH · YOUR TEAM HAS GRIT +{grit}%</div>}
      </div>
    </div>
  );
}
// The opponent as the battle screen sees it: an original-style card for a trainer, a Gym Leader's own
// colors, badge and arena for a gym, Team Rocket's for Team Rocket.
function storyLeader(save, enc, chapter) {
  const region = storyRegionOf(save);
  const songs = { rival: 'rival', trainer: save.region === 'johto' ? 'silver' : 'league', wild: 'gym', quest: 'rival' };
  if (enc.kind === 'wild') {
    const f = enc.roster[0];
    const flock = enc.roster.length > 1;
    return {
      id: 'story-wild', story: true, kind: 'story', name: enc.title || (flock ? `Wild ${f.name} pack` : `Wild ${f.name}`), color: enc.color || TYPE_COLORS[f.types[0]],
      skill: 0, region: save.region, doubles: false, song: songs.wild, taunt: flock ? `A whole pack of ${f.name} closes in!` : `A wild ${f.name} blocks the way!`,
      startLine: `${enc.title ? `${enc.title} appears` : `A wild ${f.name} appears`}! {name} gets ready to battle.`,
      splash: { title: 'WILD POKÉMON', venue: chapter ? chapter.place : '', duo: null, stake: `Lv ${f.level}` }, lines: {},
    };
  }
  const T = enc.trainer;
  const base = T.base ? getLeader(T.base) : null;
  const team = T.team(save);
  const ace = team[T.ace === undefined ? team.length - 1 : T.ace];
  const lines = {};
  for (const [k, v] of Object.entries(T.lines || {})) lines[k] = storyFill(save, v);
  const gang = base && base.team ? `TEAM ${base.team.toUpperCase()}` : '';
  const stake = storyStake(T);
  return {
    ...(base || {}), id: T.base || T.arena || `story-${enc.trainerId}`, story: true, kind: base ? opponentKind(base) : 'story',
    name: T.name, color: T.color || (base && opponentColor(base)) || COLORS.jade, skill: T.skill, region: save.region, doubles: !!region.doubles,
    song: base ? undefined : songs[T.kind], taunt: storyFill(save, T.taunt), ...(T.lines ? { lines } : {}),
    startLine: T.kind === 'legend' ? `${T.name} looms over {name} at the top of the ${T.place}!` : `${T.name} ${['rocket', 'admin', 'boss'].includes(T.kind) ? 'strikes' : 'challenges {name}'} at ${T.place}!`,
    splash: {
      title: { gym: 'GYM LEADER', rival: 'YOUR RIVAL', rocket: 'TEAM ROCKET', trainer: 'TRAINER', quest: 'SIDE QUEST', admin: `${gang} ADMIN`, boss: `${gang} LEADER`, legend: 'LEGENDARY POKÉMON' }[T.kind], venue: T.place,
      stake, duo: ['rocket', 'legend'].includes(T.kind) ? null : (T.duo || ace[0]),
    },
  };
}
// Grit: every loss to the same trainer fires your team up for the rematch, +5% Attack, Defense and
// Speed per loss (up to +20%), until you win. First tries stay hard; nobody hits a wall.
const GRIT_STEP = 5, GRIT_MAX = 20;
const storyGritKey = (save, enc) => `${save.region}:${enc.trainerId}`;
function storyGrit(save, enc) {
  if (!enc || enc.kind === 'wild' || !enc.trainerId) return 0;
  return Math.min(GRIT_MAX, GRIT_STEP * ((save.grit || {})[storyGritKey(save, enc)] || 0));
}
// Your side of a battle: the Pokémon you chose to send out first, then the rest of the party in
// order, anyone fainted at the back.
function storyRoster(save, leads = [], grit = 0) {
  const mons = storyMonsIn(save, save.party);
  const alive = mons.filter(m => storyHp(m) > 0), down = mons.filter(m => storyHp(m) <= 0);
  const first = leads.map(uid => alive.find(m => m.uid === uid)).filter(Boolean);
  const rest = alive.filter(m => !first.includes(m));
  const fire = st => (grit ? { ...st, atk: Math.round(st.atk * (1 + grit / 100)), def: Math.round(st.def * (1 + grit / 100)), spd: Math.round(st.spd * (1 + grit / 100)) } : st);
  return [...first, ...rest, ...down].map(m => { const e = storyBattlerEntry(m); return { ...e, stats: fire(e.stats), startHp: storyHp(m) }; });
}
// How a party Pokémon matches up with the foe(s) it would face first: its best attack against them,
// and their best attack against it.
function storyMatchup(m, foes) {
  const f = STORY_FORMS[m.form];
  const { moves } = storyMovesAndBonus(m);
  const offense = Math.max(1e-9, ...foes.flatMap(foe => moves.attack.map(mv => getEffectiveness(MOVES[mv].type, foe.types))));
  const defense = Math.max(0, ...foes.flatMap(foe => (foe.moves.attack || []).map(mv => getEffectiveness(MOVES[mv].type, f.types))));
  return { offense, defense };
}

// After a battle: HP and mid-battle evolutions carry over, a catch joins the team, and everyone
// earns XP (the ones who fought in full, the bench 60%). A Gym win adds the badge and a bond AP.
function storyApplyBattle(save, battle, enc, pace) {
  let s = { ...save, stats: { ...save.stats, battles: save.stats.battles + 1 } };
  const report = { won: battle.winner === 0, caught: null, levels: [], evolved: [], bond: 0, badge: null };
  for (const b of battle.teams[0]) {
    if (!b.storyUid || !s.mons[b.storyUid]) continue;
    s = storyUpdateMon(s, b.storyUid, m => {
      const next = { ...m, hp: b.fainted ? 0 : b.currentHp };
      if (b.hasEvolved && b.name !== m.form && STORY_FORMS[b.name]) { report.evolved.push({ uid: m.uid, from: m.form, to: b.name }); next.form = b.name; }
      return next;
    });
  }
  if (battle.caught !== null && battle.caught !== undefined) {
    const foe = battle.teams[1][battle.caught];
    const m = { ...newStoryMon(foe.name, foe.level), hp: foe.currentHp };
    s = storyAddMon(s, m);
    s = { ...s, stats: { ...s.stats, caught: s.stats.caught + 1 } };
    report.caught = { uid: m.uid, form: m.form, level: m.level, boxed: !s.party.includes(m.uid) };
  }
  const lost = battle.winner === 1 || battle.winner === 'draw';
  if (battle.winner === 0 || report.caught || lost) {
    if (!lost) s = { ...s, stats: { ...s.stats, wins: s.stats.wins + (battle.winner === 0 ? 1 : 0) } };
    const xpKind = enc.kind === 'gym' ? 'gym' : enc.kind;
    // Even a loss teaches something: half the XP, so a team stuck on a hard battle still grows.
    const R = storyRegionOf(s);
    const xpMult = (R.xpMult || 1) * (R.xpLate && pace >= R.xpLate[0] ? R.xpLate[1] : 1);
    const total = storyBattleXp(enc.roster, xpKind) * (report.caught ? 0.7 : lost ? 0.5 : 1) * xpMult;
    for (const uid of s.party) {
      if (report.caught && uid === report.caught.uid) continue;
      const fought = battle.teams[0].find(b => b.storyUid === uid);
      const share = fought && fought.everActive ? (fought.fainted ? 0.6 : 1) : 0.6;
      const before = s.mons[uid];
      let after = storyGainXp(before, total * share, pace);
      if (after.level > before.level && after.hp !== null && after.hp !== undefined && after.hp > 0) after = { ...after, hp: after.hp + storyMaxHp(after) - storyMaxHp(before) };
      s = storyUpdateMon(s, uid, () => after);
      report.levels.push({ uid, form: after.form, from: before.level, to: after.level, xp: Math.round(total * share) });
    }
    if (enc.trainerId) {
      const key = storyGritKey(s, enc);
      const grit = { ...(s.grit || {}) };
      if (lost) { grit[key] = (grit[key] || 0) + 1; report.grit = Math.min(GRIT_MAX, GRIT_STEP * grit[key]); } else delete grit[key];
      s = { ...s, grit };
    }
    if (!lost && enc.kind === 'gym' && enc.trainer && enc.trainer.base && !s.badges.includes(enc.trainer.base)) {
      s = { ...s, badges: [...s.badges, enc.trainer.base] };
      s = storyUpdateMon(s, s.partnerUid, m => ({ ...m, bond: (m.bond || 0) + 1 }));
      report.badge = enc.trainer.base; report.bond = 1;
    }
  }
  return { save: s, report };
}
// On to the next region with the whole team, healed and restocked.
function storyEnterRegion(save, regionId) {
  const r = STORY_REGIONS[regionId];
  return {
    ...storyHealAll(save), region: regionId, chapter: 0, beat: 0, checkpoint: { chapter: 0, beat: 0, place: r.startPlace },
    items: { ...save.items, ball: Math.max(save.items.ball, 5), potion: Math.max(save.items.potion, 2) },
  };
}
function storyRegionBadges(save, regionId = save.region) {
  return REGIONS[regionId].gyms.filter(l => (save.badges || []).includes(l.id)).length;
}
function storyBlackout(save) {
  const cp = save.checkpoint;
  return { ...storyHealAll(save), chapter: cp.chapter, beat: cp.beat, stats: { ...save.stats, blackouts: save.stats.blackouts + 1 } };
}
function storyPendingEvolutions(save) {
  return save.party.map(uid => save.mons[uid]).filter(m => m && storyCanEvolve(m) && !m.hold);
}
function storyEvolve(save, uid, toForm) {
  return storyUpdateMon(save, uid, m => ({ ...m, form: toForm, hp: null, hold: false }));
}
// A choice's effects: items, bond AP, XP for the whole party, gifts and the Pikachu "stay as you are".
function storyApplyChoice(save, opt, pace) {
  let s = save;
  if (opt.cost) s = { ...s, items: { ...s.items, [opt.cost[0]]: Math.max(0, (s.items[opt.cost[0]] || 0) - opt.cost[1]) } };
  if (opt.bond) s = storyUpdateMon(s, s.partnerUid, m => ({ ...m, bond: (m.bond || 0) + opt.bond }));
  if (opt.stay) s = storyUpdateMon(s, s.partnerUid, m => ({ ...m, stay: true }));
  if (opt.xp) for (const uid of s.party) s = storyUpdateMon(s, uid, m => storyGainXp(m, opt.xp, pace));
  if (opt.gift) s = storyGift(s, opt.gift[0], opt.gift[1]);
  if (opt.flag) s = { ...s, flags: { ...s.flags, [opt.flag]: true } };
  return s;
}
// A story partner in a VS Computer or two-player draft: when a trainer's name matches a story,
// there's a chance their partner shows up in the pool. Only that trainer can draft it. It uses its
// form's normal draft stats, plus its story perks and moves, and a small, capped bonus from the
// stat points it was trained with.
const STORY_PARTNER_DRAFT_CHANCE = 0.2;
function storyDraftPartner(save, ownerIdx) {
  const m = save.mons[save.partnerUid];
  const f = STORY_FORMS[m.form];
  const perks = storyPerks(m);
  const { moves } = storyMovesAndBonus(m, true);
  const stats = {};
  for (const k of ['hp', 'atk', 'def', 'spd']) {
    const units = ((m.alloc || {})[k] || 0) + VIT_UNITS * ((m.vit || {})[k] || 0);
    stats[k] = Math.round(f.stats[k] * (1 + Math.min(0.15, units / 100)) * (1 + ((perks.stat && perks.stat[k]) || 0) / 100) * (m.stay ? 1.1 : 1));
  }
  return {
    name: m.form, types: [...f.types], stats, moves, finishing: storyFinishing(f.base.finishing, moves),
    evolvesTo: !m.stay && f.next.length === 1 ? f.next[0] : null, perks,
    partnerOf: ownerIdx, partnerOwner: save.name, partnerLevel: m.level, partnerSkills: storyNodes(m).map(n => n.name),
  };
}
function withStoryPartner(pool, entry) {
  if (pool.some(p => p.partnerOf !== undefined)) return pool;
  const same = pool.findIndex(p => p.name === entry.name);
  const open = pool.map((p, i) => i).filter(i => !pool[i].aceOf && !pool[i].signatureOf);
  const at = same >= 0 ? same : open[Math.floor(Math.random() * open.length)];
  return pool.map((p, i) => (i === at ? entry : p));
}
function storyResetTraining(save, uid) {
  return storyUpdateMon({ ...save, items: { ...save.items, tea: save.items.tea - 1 } }, uid, m => ({ ...m, nodes: [], styles: [], alloc: { hp: 0, atk: 0, def: 0, spd: 0 }, apSaved: null, ptsSaved: null }));
}

function trainerKey(name) {
  // Storage keys can't contain whitespace, slashes, or quotes -- a totally normal name like
  // "Ash Ketchum" would otherwise produce an invalid key and silently fail to save.
  const cleaned = name.trim().toLowerCase().replace(/[\s/\\'"]+/g, '-');
  return `trainer:${cleaned}`;
}

// window.storage has proven consistently unavailable in testing -- reads, writes, and lists all
// fail the same way, including on the very first load before any battle, which rules out anything
// specific to a particular call shape or concurrent writes. That points to a platform-level issue
// rather than something fixable from here. This in-memory cache is a graceful fallback: it keeps
// the scoreboard working for the CURRENT session even when persistent storage isn't, rather than
// the feature being entirely non-functional. It does not survive a reload or a new conversation.
let sessionTrainerRecords = {};

async function getTrainerRecord(name) {
  const key = trainerKey(name);
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const result = await window.storage.get(key);
      if (result && result.value) return JSON.parse(result.value);
      break; // resolved but empty -- genuinely no record yet, not a transient error worth retrying
    } catch (e) {
      if (attempt < 2) await new Promise(r => setTimeout(r, 250));
      // otherwise fall through below
    }
  }
  if (sessionTrainerRecords[key]) return { ...sessionTrainerRecords[key] };
  return { displayName: name.trim(), wins: 0, losses: 0, draws: 0, grade: ELO_STARTING_GRADE };
}

async function saveTrainerRecord(name, record) {
  const key = trainerKey(name);
  sessionTrainerRecords[key] = { ...record }; // always keep the session copy current
  const maxAttempts = 3;
  let lastReason = 'unknown error';
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const result = await window.storage.set(key, JSON.stringify(record));
      if (result) return { ok: true, persisted: true };
      lastReason = 'storage returned no confirmation';
    } catch (e) {
      lastReason = (e && e.message) ? e.message : String(e);
    }
    if (attempt < maxAttempts) await new Promise(r => setTimeout(r, 300 * attempt));
  }
  // Persistent storage failed, but the session copy above still means this battle's result is
  // tracked for as long as the session lasts -- so this is a degraded success, not a hard failure.
  return { ok: true, persisted: false, reason: `${lastReason} (after ${maxAttempts} attempts)` };
}

// Call once per completed battle. Reads both trainers' current records, applies the ELO update
// and win/loss/draw tally using their PRE-battle grades for both sides (standard ELO practice),
// then writes both back.
async function recordBattleResult(trainers, winnerIdx) {
  try {
    const isDraw = winnerIdx === 'draw';
    const [recordA, recordB] = await Promise.all([
      getTrainerRecord(trainers[0].name),
      getTrainerRecord(trainers[1].name),
    ]);
    const beforeA = recordA.grade, beforeB = recordB.grade;
    const scoreA = isDraw ? 0.5 : (winnerIdx === 0 ? 1 : 0);
    const scoreB = isDraw ? 0.5 : (winnerIdx === 1 ? 1 : 0);
    recordA.grade = computeEloUpdate(beforeA, beforeB, scoreA);
    recordB.grade = computeEloUpdate(beforeB, beforeA, scoreB);
    if (isDraw) { recordA.draws += 1; recordB.draws += 1; }
    else if (winnerIdx === 0) { recordA.wins += 1; recordB.losses += 1; }
    else { recordA.losses += 1; recordB.wins += 1; }
    recordA.displayName = trainers[0].name.trim();
    recordB.displayName = trainers[1].name.trim();
    const resultA = await saveTrainerRecord(trainers[0].name, recordA);
    const resultB = await saveTrainerRecord(trainers[1].name, recordB);
    const detail = `${recordA.displayName}: ${beforeA}\u2192${recordA.grade} (${recordA.wins}W-${recordA.losses}L-${recordA.draws}D)  |  ${recordB.displayName}: ${beforeB}\u2192${recordB.grade} (${recordB.wins}W-${recordB.losses}L-${recordB.draws}D)`;
    const bothPersisted = resultA.persisted && resultB.persisted;
    return { ok: true, persisted: bothPersisted, reason: bothPersisted ? null : (resultA.reason || resultB.reason), detail };
  } catch (e) {
    return { ok: true, persisted: false, reason: (e && e.message) ? e.message : String(e) };
  }
}

// VS Computer results never touch W-L-D or the ELO grade -- those stay a measure of play against
// other people. A gym win only adds that leader's badge (once) to the named trainer's record,
// alongside everything else already stored there. Losses aren't recorded at all.
async function recordGymBadge(trainerName, leaderId) {
  try {
    const record = await getTrainerRecord(trainerName);
    const badges = Array.isArray(record.badges) ? record.badges : [];
    if (badges.includes(leaderId)) return { ok: true, persisted: true, newBadge: false, badges: sortBadges(badges) };
    record.badges = sortBadges([...badges, leaderId]);
    record.displayName = trainerName.trim();
    const result = await saveTrainerRecord(trainerName, record);
    return { ...result, newBadge: true, badges: record.badges };
  } catch (e) {
    return { ok: false, persisted: false, newBadge: false, reason: (e && e.message) ? e.message : String(e) };
  }
}

// League wins (Elite Four, Champion, Professor Oak) are progress, not badges: they unlock the next
// opponent and earn scoreboard titles. Like badges, they never touch W-L-D or the ELO grade.
async function recordLeagueWin(trainerName, opponentId) {
  try {
    const record = await getTrainerRecord(trainerName);
    const league = Array.isArray(record.league) ? record.league : [];
    if (league.includes(opponentId)) return { ok: true, persisted: true, newWin: false, league: sortLeague(league) };
    record.league = sortLeague([...league, opponentId]);
    record.displayName = trainerName.trim();
    const result = await saveTrainerRecord(trainerName, record);
    return { ...result, newWin: true, league: record.league };
  } catch (e) {
    return { ok: false, persisted: false, newWin: false, reason: (e && e.message) ? e.message : String(e) };
  }
}

// Team Rocket wins are per region (the reward is a team bonus in that region). Like badges, they
// never touch W-L-D or the ELO grade.
async function recordRocketWin(trainerName, region) {
  try {
    const record = await getTrainerRecord(trainerName);
    const rocket = Array.isArray(record.rocket) ? record.rocket : [];
    if (rocket.includes(region)) return { ok: true, persisted: true, newWin: false, rocket };
    record.rocket = REGION_IDS.filter(r => r === region || rocket.includes(r));
    record.displayName = trainerName.trim();
    const result = await saveTrainerRecord(trainerName, record);
    return { ...result, newWin: true, rocket: record.rocket };
  } catch (e) {
    return { ok: false, persisted: false, newWin: false, reason: (e && e.message) ? e.message : String(e) };
  }
}

// The region's title a record has earned, for the gym menu header (same as the scoreboard).
function leagueTitle(record, regionId) {
  const t = regionTitle(record, regionId);
  return t ? `${t.complete ? '★ ' : ''}${t.name}` : null;
}

async function fetchLeaderboard() {
  const maxAttempts = 3;
  let lastReason = 'unknown error';
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const listResult = await window.storage.list('trainer:');
      if (!listResult || !Array.isArray(listResult.keys)) throw new Error('malformed list response');
      const records = await Promise.all(listResult.keys.map(async (key) => {
        try {
          const r = await window.storage.get(key);
          return r && r.value ? JSON.parse(r.value) : null;
        } catch (e) {
          return null;
        }
      }));
      return { ok: true, persisted: true, records: records.filter(Boolean).sort((a, b) => b.grade - a.grade) };
    } catch (e) {
      lastReason = (e && e.message) ? e.message : String(e);
      if (attempt < maxAttempts) await new Promise(r => setTimeout(r, 300 * attempt));
    }
  }
  const records = Object.values(sessionTrainerRecords).sort((a, b) => b.grade - a.grade);
  return { ok: true, persisted: false, reason: `${lastReason} (after ${maxAttempts} attempts)`, records };
}

// ===================== UI PIECES =====================
function StampBadge({ type, size = 30 }) {
  const color = glowColor(TYPE_COLORS[type] || '#888');
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%', flexShrink: 0,
      border: `2px solid ${color}`, color,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: FONT_MONO, fontWeight: 600, fontSize: size * 0.3, letterSpacing: '0.02em',
    }}>
      {type.slice(0, 3).toUpperCase()}
    </div>
  );
}

function PokemonCard({ pokemon, onClick, interactive = true, selected = false }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onClick={interactive ? onClick : undefined}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      onKeyDown={interactive ? (e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(); } }) : undefined}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: selected ? '#33413C' : COLORS.panel,
        border: `${selected ? 2 : 1}px solid ${selected ? COLORS.jadeBright : (hover && interactive ? COLORS.jadeBright : COLORS.hairline)}`,
        borderRadius: 4, padding: selected ? 11 : 12, cursor: interactive ? 'pointer' : 'default',
        display: 'flex', flexDirection: 'column', gap: 8, boxSizing: 'border-box',
        transition: 'border-color 0.15s ease, background 0.15s ease',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 6 }}>
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 19, color: COLORS.paper, lineHeight: 1.05 }}>
          {pokemon.name}
        </div>
        {selected ? (
          <span style={{ fontSize: 15, color: COLORS.jadeBright, flexShrink: 0 }}>&#10003;</span>
        ) : pokemon.evolvesTo && (
          <span title="Can evolve mid-battle" style={{ fontSize: 15, color: COLORS.jadeBright, flexShrink: 0 }}>&#10022;</span>
        )}
      </div>
      <div style={{ display: 'flex', gap: 6 }}>
        {pokemon.types.map(t => <StampBadge key={t} type={t} size={26} />)}
      </div>
      {(pokemon.aceOf || pokemon.signatureOf || pokemon.gymTrained > 0) && (
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {pokemon.signatureOf && (
            <span style={{ fontFamily: FONT_MONO, fontSize: 9, fontWeight: 600, letterSpacing: '0.08em', color: opponentColor(getLeader(pokemon.signatureOf)), border: `1px solid ${opponentColor(getLeader(pokemon.signatureOf))}`, borderRadius: 10, padding: '1px 7px' }}>
              {['champion', 'professor', 'conference', 'rocket', 'admin', 'boss'].includes(opponentKind(getLeader(pokemon.signatureOf)))
                ? `${getLeader(pokemon.signatureOf).name.toUpperCase()}'S TEAM`
                : `${getLeader(pokemon.signatureOf).name.toUpperCase()} EXCLUSIVE`}
            </span>
          )}
          {pokemon.aceOf && (
            <span style={{ fontFamily: FONT_MONO, fontSize: 9, fontWeight: 600, letterSpacing: '0.08em', color: COLORS.ink, background: opponentColor(getLeader(pokemon.aceOf)), borderRadius: 10, padding: '2px 8px' }}>
              ★ {pokemon.earnedAce
                ? (getLeader(pokemon.aceOf).badge ? `${getLeader(pokemon.aceOf).badge.toUpperCase()} ACE`
                  : opponentKind(getLeader(pokemon.aceOf)) === 'boss' ? `LEGENDARY PARTNER · FROM ${getLeader(pokemon.aceOf).name.toUpperCase()}`
                  : opponentKind(getLeader(pokemon.aceOf)) === 'legend' ? 'SKY PILLAR PARTNER'
                  : `${regionOf(getLeader(pokemon.aceOf)).name.toUpperCase()} HALL OF FAME PARTNER`)
                : opponentKind(getLeader(pokemon.aceOf)) === 'legend' ? 'LEGENDARY · NO TRAINER' : `${getLeader(pokemon.aceOf).name.toUpperCase()}'S ACE`}
            </span>
          )}
          {pokemon.gymTrained > 0 && (
            <span style={{ fontFamily: FONT_MONO, fontSize: 9, letterSpacing: '0.08em', color: COLORS.hpMid, border: `1px solid ${COLORS.hpMid}`, borderRadius: 10, padding: '1px 7px' }}>
              {pokemon.trainedTag || 'GYM-TRAINED'} +{pokemon.gymTrained}%
            </span>
          )}
        </div>
      )}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4, fontFamily: FONT_MONO, fontSize: 10, color: COLORS.ash }}>
        <div>HP{pokemon.stats.hp}</div>
        <div>AT{pokemon.stats.atk}</div>
        <div>DF{pokemon.stats.def}</div>
        <div>SP{pokemon.stats.spd}</div>
      </div>
    </div>
  );
}

// A denser card just for the draft pool grid: iPhone 17 Pro's viewport is 402x874 CSS px, and
// fitting all 12 pool cards without scrolling means 3 columns instead of 2, and each card giving up
// some of its padding/font size and collapsing the 4-cell stat grid into one compact line. Grid cells
// use gridAutoRows: '1fr' (set where this is rendered) so the card stretches to fill whatever space
// is actually available rather than assuming a fixed pixel height.
// ===================== DRAFT SCREEN PIECES =====================
// Stat bars share one fixed scale so cards compare at a glance (a few outliers, like Shuckle's
// Defense, simply fill the bar). The number always sits on top of its bar.
const STAT_BAR_MAX = 120;
const STAT_KEYS = ['hp', 'atk', 'def', 'spd'];
const STAT_LABELS = { hp: ['H', 'HP'], atk: ['A', 'ATK'], def: ['D', 'DEF'], spd: ['S', 'SPD'] };

function StatBar({ label, value, color, height = 10, fontSize = 8.5, labelWidth = 7 }) {
  const pct = Math.max(6, Math.min(100, (value / STAT_BAR_MAX) * 100));
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 3, minWidth: 0 }}>
      <span style={{ width: labelWidth, flexShrink: 0, fontFamily: FONT_MONO, fontSize: fontSize - 1, color: COLORS.ash }}>{label}</span>
      <div style={{ position: 'relative', flex: 1, minWidth: 0, height, borderRadius: 2, overflow: 'hidden', background: 'rgba(237,230,214,0.08)' }}>
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${pct}%`, background: `linear-gradient(90deg, ${hexA(color, 0.3)}, ${hexA(color, 0.7)})`, boxShadow: `inset -2px 0 0 ${color}` }} />
        <span style={{ position: 'relative', display: 'block', paddingLeft: 3, fontFamily: FONT_MONO, fontSize, fontWeight: 600, lineHeight: `${height}px`, color: COLORS.paper, textShadow: '0 1px 1px rgba(0,0,0,0.85), 0 0 2px rgba(0,0,0,0.6)' }}>{value}</span>
      </div>
    </div>
  );
}

function typeColorPair(p) {
  const c1 = glowColor(TYPE_COLORS[p.types[0]] || COLORS.ash);
  return [c1, p.types[1] ? glowColor(TYPE_COLORS[p.types[1]] || COLORS.ash) : c1];
}

// A type name in its own color, for the pool cards.
function TypePill({ type }) {
  const c = glowColor(TYPE_COLORS[type] || COLORS.ash);
  return (
    <span style={{ display: 'inline-block', height: 12, lineHeight: '10px', boxSizing: 'border-box', padding: '0 4px', borderRadius: 6, border: `1px solid ${hexA(c, 0.8)}`, color: c, fontFamily: FONT_MONO, fontWeight: 600, fontSize: 7.5, letterSpacing: '0.04em', whiteSpace: 'nowrap' }}>
      {type.toUpperCase()}
    </span>
  );
}

// How many times a Pokémon can evolve (an Eevee-style branch counts once).
function evolutionCount(p) {
  let n = 0, e = p.evolvesTo;
  while (e) { n += 1; if (e.branch) break; e = e.evolvesTo; }
  return n;
}

// One stat on a pool card: the number up front, a thin bar underneath on the shared scale.
function StatTile({ label, value, color }) {
  const pct = Math.max(4, Math.min(100, (value / STAT_BAR_MAX) * 100));
  return (
    <div style={{ minWidth: 0 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 3 }}>
        <span style={{ width: 17, flexShrink: 0, fontFamily: FONT_MONO, fontSize: 7.5, color: COLORS.ash }}>{label}</span>
        <span className="pool-num" style={{ fontFamily: FONT_MONO, fontWeight: 600, lineHeight: 1, color: COLORS.paper }}>{value}</span>
      </div>
      <div style={{ height: 3, marginTop: 2, borderRadius: 2, overflow: 'hidden', background: 'rgba(237,230,214,0.1)' }}>
        <div style={{ width: `${pct}%`, height: '100%', background: color }} />
      </div>
    </div>
  );
}

// A pool card: washed in its type color(s), with a split edge for dual types, the type names, and
// the four stats as big numbers over thin bars. Nearly everything in the roster evolves, so only
// Pokémon that evolve twice get a mark (EVO ×2), and late bloomers a gold BLOOM in its place; the
// scouting report has the full line. On short
// screens the type names shrink to colored dots beside the name (a CSS container query on
// .pool-card in the App's style block, so it follows the card's real size).
function PoolCard({ pokemon, selected, dimmed, accent, onClick }) {
  const [c1, c2] = typeColorPair(pokemon);
  const twice = evolutionCount(pokemon) >= 2;
  const bloomer = lateBloom(pokemon) !== null;
  const partner = pokemon.partnerOf !== undefined;
  return (
    <div
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(); } }}
      className="pool-card"
      style={{
        position: 'relative', overflow: 'hidden', minHeight: 0, boxSizing: 'border-box', cursor: 'pointer',
        borderRadius: 6, padding: '5px 7px 5px 10px',
        display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 3,
        backgroundColor: COLORS.panel,
        backgroundImage: `linear-gradient(155deg, ${hexA(c1, 0.3)}, ${hexA(c2, 0.1)} 55%, transparent 92%)`,
        border: `1px solid ${selected ? accent : partner ? BLOOM_COLOR : COLORS.hairline}`,
        boxShadow: selected ? `inset 0 0 0 1px ${accent}` : partner ? `inset 0 0 0 1px ${hexA(BLOOM_COLOR, 0.6)}` : 'none',
        opacity: dimmed ? 0.5 : 1, transition: 'opacity 0.15s ease, border-color 0.15s ease',
      }}
    >
      <span aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 3, background: `linear-gradient(${c1} 50%, ${c2} 50%)` }} />
      {partner && <div style={{ fontFamily: FONT_MONO, fontSize: 7.5, fontWeight: 700, letterSpacing: '0.04em', color: BLOOM_COLOR, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', lineHeight: 1 }}>★ {pokemon.partnerOwner.toUpperCase()} · LV {pokemon.partnerLevel}</div>}
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <div style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 15, color: COLORS.paper, lineHeight: 1 }}>
          {pokemon.name}
        </div>
        <div className="pool-types-inline" aria-hidden="true" style={{ gap: 2 }}>
          {[c1, c2].slice(0, pokemon.types.length).map((c, i) => <span key={i} style={{ width: 7, height: 7, borderRadius: '50%', background: c }} />)}
        </div>
        {bloomer
          ? <span title="Late bloomer: weak now, a powerhouse if it evolves" style={{ flexShrink: 0, fontFamily: FONT_MONO, fontSize: 8, fontWeight: 600, letterSpacing: '0.04em', color: BLOOM_COLOR }}>BLOOM</span>
          : twice && <span title="Evolves twice" style={{ flexShrink: 0, fontFamily: FONT_MONO, fontSize: 8, fontWeight: 600, letterSpacing: '0.04em', color: COLORS.jadeBright }}><span className="pool-evo-word">EVO </span>×2</span>}
        {selected && <span style={{ flexShrink: 0, fontSize: 11, color: accent }}>&#10003;</span>}
      </div>
      <div className="pool-types" style={{ gap: 3, overflow: 'hidden' }}>{pokemon.types.map(t => <TypePill key={t} type={t} />)}</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '3px 8px', marginTop: 1 }}>
        {STAT_KEYS.map(k => <StatTile key={k} label={STAT_LABELS[k][1]} value={pokemon.stats[k]} color={c1} />)}
      </div>
    </div>
  );
}

// A team's slots: filled ones wear the Pokémon's type colors, empty ones are dashed, and the slot the
// current pick will land in glows in the picker's color. The strip underneath is the team's type mix.
function TeamTray({ roster, slots, accent, nextSlot }) {
  const mix = [];
  for (const p of roster) for (const t of p.types) {
    const share = 1 / Math.max(slots, 1) / p.types.length;
    const found = mix.find(m => m.type === t);
    if (found) found.share += share; else mix.push({ type: t, share });
  }
  mix.sort((a, b) => b.share - a.share);
  return (
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 3 }}>
        {Array.from({ length: slots }, (_, i) => {
          const p = roster[i];
          if (!p) {
            const next = i === nextSlot;
            return <div key={`empty-${i}`} data-slot={next ? 'next' : 'empty'} className={next ? 'loading-pulse' : undefined} style={{ height: 20, borderRadius: 3, boxSizing: 'border-box', border: `1px dashed ${next ? accent : COLORS.hairline}` }} />;
          }
          const [c1, c2] = typeColorPair(p);
          return (
            <div key={p.name} title={p.name} data-slot="filled" style={{ position: 'relative', height: 20, borderRadius: 3, overflow: 'hidden', boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '0 3px 0 6px', background: `linear-gradient(90deg, ${hexA(c1, 0.4)}, ${hexA(c2, 0.2)})` }}>
              <span aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 3, background: `linear-gradient(${c1} 50%, ${c2} 50%)` }} />
              <span style={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 11, color: COLORS.paper }}>
                {p.aceOf ? '★ ' : ''}{p.name}
              </span>
            </div>
          );
        })}
      </div>
      <div aria-hidden="true" style={{ display: 'flex', height: 4, marginTop: 4, borderRadius: 2, overflow: 'hidden', background: COLORS.hairline }}>
        {mix.map(m => <span key={m.type} style={{ width: `${m.share * 100}%`, background: glowColor(TYPE_COLORS[m.type] || COLORS.ash), boxShadow: `inset -1px 0 0 ${COLORS.ink}` }} />)}
      </div>
    </div>
  );
}

// Draft colors: red and blue for two players. Against the computer the opponent wears their own color
// and the challenger stays red, unless the opponent's color is itself close to red (Sabrina, Blaine,
// Bruno), in which case the challenger turns blue.
const TRAINER_RED = '#E2584A';
const TRAINER_BLUE = '#4C93C7';
function hueSat(hex) {
  const h = (hex || '#888888').replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map(x => x + x).join('') : h, 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(v => v / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  if (d === 0) return { hue: 0, sat: 0 };
  const hue = max === r ? 60 * (((g - b) / d) % 6) : max === g ? 60 * ((b - r) / d + 2) : 60 * ((r - g) / d + 4);
  return { hue: (hue + 360) % 360, sat: d / (1 - Math.abs(max + min - 1)) };
}
function draftColors(leader) {
  if (!leader) return [TRAINER_RED, TRAINER_BLUE];
  const theirs = glowColor(opponentColor(leader));
  const { hue, sat } = hueSat(theirs);
  const red = hueSat(TRAINER_RED).hue;
  const nearRed = sat > 0.25 && Math.min(Math.abs(hue - red), 360 - Math.abs(hue - red)) < 30;
  return [nearRed ? TRAINER_BLUE : TRAINER_RED, theirs];
}

// A late bloomer's payoff, for the scouting report: the Attack of its last stage (the best of a
// branch's forms) and which form(s) reach it. Null for a line that grows by the usual multiplier.
function lateBloom(p) {
  let e = p.evolvesTo, stats = p.stats, bloom = false, last = null;
  while (e) {
    const forms = (e.branch || [e]).map(pick => ({ pick, s: evolvedStats(stats, e, pick) }));
    if (forms.some(f => f.pick.lateBloomer)) bloom = true;
    const top = Math.max(...forms.map(f => f.s.atk));
    last = { atk: top, names: forms.filter(f => f.s.atk === top).map(f => f.pick.name) };
    if (e.branch) break;
    stats = forms[0].s; e = e.evolvesTo;
  }
  return bloom ? last : null;
}

function evolutionStages(p) {
  const stages = [];
  let e = p.evolvesTo;
  while (e) {
    if (e.branch) { stages.push({ branch: e.branch.length, names: e.branch.map(b => b.name) }); break; }
    stages.push({ name: e.name });
    e = e.evolvesTo;
  }
  return stages;
}
// "Hits hard" = has a damaging move in its kit that's super effective against the other Pokémon.
function hitsHard(p, q) {
  return [...p.moves.attack, ...p.moves.counter, ...p.moves.dodge]
    .some(m => MOVES[m] && MOVES[m].power > 0 && getEffectiveness(MOVES[m].type, q.types) >= 2);
}
function possessive(name) { return /s$/i.test(name) ? `${name}'` : `${name}'s`; }

function MoveChip({ move, isNew }) {
  const data = MOVES[move] || { type: 'Normal', power: 0 };
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, whiteSpace: 'nowrap', borderRadius: 11, padding: '2px 8px 2px 5px', border: `1px solid ${isNew ? COLORS.jadeBright : COLORS.hairline}`, fontFamily: FONT_BODY, fontSize: 11, color: COLORS.paper }}>
      <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: '50%', flexShrink: 0, background: glowColor(TYPE_COLORS[data.type] || COLORS.ash) }} />
      {isNew ? `★ ${move}` : move}
      {data.power > 0 && <span style={{ fontFamily: FONT_MONO, fontSize: 9, color: COLORS.ash }}>{data.power}</span>}
    </span>
  );
}

// Tapping a pool card opens its scouting report in place of a plain confirm bar.
function ScoutingSheet({ pokemon, accent, pickerName, opponentName, opponentRoster, onCancel, onDraft }) {
  const [c1] = typeColorPair(pokemon);
  const stages = evolutionStages(pokemon);
  const bloom = lateBloom(pokemon);
  const strong = opponentRoster.filter(q => hitsHard(pokemon, q)).map(q => q.name);
  const threats = opponentRoster.filter(q => hitsHard(q, pokemon)).map(q => q.name);
  const label = { fontFamily: FONT_MONO, fontSize: 9, letterSpacing: '0.12em', color: COLORS.ash };
  const line = { fontFamily: FONT_BODY, fontSize: 12, color: COLORS.paper, lineHeight: 1.5 };
  const tag = { fontFamily: FONT_MONO, fontSize: 9.5, fontWeight: 600, letterSpacing: '0.06em', marginRight: 6 };
  const roles = [['ATTACK', pokemon.moves.attack], ['COUNTER', pokemon.moves.counter], ['DODGE', pokemon.moves.dodge], ['NEW MOVE', pokemon.finishing]]
    .filter(([, moves]) => moves && moves.length);
  return (
    <div role="region" aria-label={`Scouting report: ${pokemon.name}`} className="sheet-rise" style={{
      position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 10, maxHeight: '84%', overflowY: 'auto', boxSizing: 'border-box',
      background: '#191613', borderTop: `2px solid ${accent}`, boxShadow: '0 -10px 30px rgba(0,0,0,0.55)',
      padding: '12px 16px', paddingBottom: 'max(14px, env(safe-area-inset-bottom))',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
        <div style={{ minWidth: 0 }}>
          <div style={label}>SCOUTING REPORT · {pickerName.toUpperCase()}'S PICK</div>
          <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 30, lineHeight: 1, color: COLORS.paper, marginTop: 4, overflowWrap: 'anywhere' }}>{pokemon.name.toUpperCase()}</div>
        </div>
        <div style={{ display: 'flex', gap: 5, flexShrink: 0, marginTop: 4 }}>{pokemon.types.map(t => <StampBadge key={t} type={t} size={30} />)}</div>
      </div>
      {pokemon.evolvedFrom && (
        <div style={{ marginTop: 6, fontFamily: FONT_MONO, fontSize: 10, color: COLORS.jadeBright }}>&#10022; FULLY EVOLVED FROM {pokemon.evolvedFrom.toUpperCase()}</div>
      )}
      {pokemon.partnerOf !== undefined && (
        <div style={{ marginTop: 6, fontFamily: FONT_MONO, fontSize: 10, color: BLOOM_COLOR, lineHeight: 1.5 }}>
          ★ {pokemon.partnerOwner.toUpperCase()}'S STORY PARTNER · LV {pokemon.partnerLevel}{pokemon.partnerSkills.length ? ` · ${pokemon.partnerSkills.join(', ').toUpperCase()}` : ' · NO SKILLS YET'}
        </div>
      )}
      {stages.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2px 6px', marginTop: 6, fontFamily: FONT_MONO, fontSize: 10, color: COLORS.jadeBright }}>
          <span>&#10022; EVOLVES MID-BATTLE</span>
          {stages.map((s, i) => <span key={i}>&#9656; {s.branch ? (s.branch <= 3 ? s.names.join(' / ').toUpperCase() : `1 OF ${s.branch} FORMS`) : s.name.toUpperCase()}</span>)}
        </div>
      )}
      {bloom && (
        <div style={{ marginTop: 4, fontFamily: FONT_MONO, fontSize: 10, fontWeight: 600, color: BLOOM_COLOR }}>
          &#10022; LATE BLOOMER: ATK {pokemon.stats.atk} &#8594; {bloom.atk} AS {bloom.names.join(' / ').toUpperCase()}
        </div>
      )}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '5px 12px', marginTop: 10 }}>
        {STAT_KEYS.map(k => <StatBar key={k} label={STAT_LABELS[k][1]} value={pokemon.stats[k]} color={c1} height={15} fontSize={11} labelWidth={22} />)}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'auto minmax(0, 1fr)', gap: '5px 10px', alignItems: 'center', marginTop: 12 }}>
        {roles.map(([role, moves]) => (
          <React.Fragment key={role}>
            <span style={label}>{role}</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>{moves.map(m => <MoveChip key={m} move={m} isNew={role === 'NEW MOVE'} />)}</div>
          </React.Fragment>
        ))}
      </div>
      <div style={{ marginTop: 12 }}>
        <div style={{ ...label, marginBottom: 3 }}>VS {possessive(opponentName).toUpperCase()} TEAM</div>
        {opponentRoster.length === 0 ? (
          <div style={{ ...line, color: COLORS.ash }}>{opponentName} hasn't picked yet.</div>
        ) : (
          <>
            <div style={line}><span style={{ ...tag, color: COLORS.jadeBright }}>&#9650; HITS HARD</span>{strong.length ? strong.join(', ') : <span style={{ color: COLORS.ash }}>none</span>}</div>
            <div style={line}><span style={{ ...tag, color: '#E3705F' }}>&#9660; WATCH OUT</span>{threats.length ? threats.join(', ') : <span style={{ color: COLORS.ash }}>none</span>}</div>
          </>
        )}
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
        <button onClick={onCancel} style={{ flex: 1, background: 'none', border: `1px solid ${COLORS.hairline}`, color: COLORS.ash, borderRadius: 4, padding: '12px', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>
          CANCEL
        </button>
        <button onClick={onDraft} style={{ flex: 2, background: accent, border: 'none', color: readableOn(accent), borderRadius: 4, padding: '12px', fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 14, letterSpacing: '0.03em', cursor: 'pointer', minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          DRAFT {pokemon.name.toUpperCase()}
        </button>
      </div>
    </div>
  );
}

function TrainerInput({ label, value, onChange }) {
  return (
    <div style={{ position: 'relative' }}>
      <label style={{
        position: 'absolute', top: -8, left: 12, background: COLORS.ink, padding: '0 6px',
        fontFamily: FONT_MONO, fontSize: 10, color: COLORS.ash, letterSpacing: '0.1em',
      }}>{label.toUpperCase()}</label>
      <input
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={label}
        maxLength={16}
        style={{
          width: '100%', background: COLORS.panel, border: `1px solid ${COLORS.hairline}`,
          borderRadius: 4, padding: '14px 16px', color: COLORS.paper, fontFamily: FONT_BODY,
          fontSize: 16, boxSizing: 'border-box',
        }}
      />
    </div>
  );
}

function HPBar({ current, max }) {
  const pct = Math.max(0, Math.min(100, (current / max) * 100));
  const color = pct > 60 ? COLORS.hpGood : pct > 30 ? COLORS.hpMid : COLORS.hpLow;
  return (
    <div style={{ width: '100%', height: 6, background: COLORS.hairline, borderRadius: 3, overflow: 'hidden' }}>
      <div style={{ width: `${pct}%`, height: '100%', background: color, transition: 'width 0.3s ease' }} />
    </div>
  );
}

function BattlerPanel({ battler, align, aceIndices = [], fx = null }) {
  const isAce = aceIndices.includes(battler.activeIndex);
  return (
    <div style={{ flex: 1, minWidth: 0, position: 'relative' }}>
      {fx && <HitFx key={fx.key} fx={fx} />}
      <div style={{ display: 'flex', gap: 5, marginBottom: 3, justifyContent: align === 'right' ? 'flex-end' : 'flex-start' }}>
        {battler.types.map(t => <StampBadge key={t} type={t} size={18} />)}
      </div>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 17, lineHeight: 1.1, color: COLORS.paper, textAlign: align, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {isAce && <span title="Ace" style={{ color: '#D9B54A' }}>★ </span>}{battler.name}{battler.hasEvolved && <span style={{ color: COLORS.jadeBright }}> &#10022;</span>}
      </div>
      <div style={{ fontFamily: FONT_MONO, fontSize: 10, color: COLORS.ash, margin: '2px 0 4px', textAlign: align }}>
        {battler.level ? `LV ${battler.level} · ` : ''}{battler.currentHp}/{battler.maxHp} HP
      </div>
      <HPBar current={battler.currentHp} max={battler.maxHp} />
      <TeamPips snapshot={battler} align={align} aceIndices={aceIndices} />
    </div>
  );
}

// `only` limits the choices to those roster indices (the bench, in a doubles battle).
function SwitchPicker({ trainer, roster, onPick, title = null, only = null }) {
  return (
    <div>
      <div style={{ fontFamily: FONT_MONO, fontSize: 10, color: COLORS.jadeBright, letterSpacing: '0.1em', marginBottom: 6, textAlign: 'center' }}>
        {title || `${trainer.name.toUpperCase()}, SEND OUT YOUR NEXT POKÉMON`}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {roster.map((m, i) => !m.fainted && (!only || only.includes(i)) && (
          <button key={i} onClick={() => onPick(i)} style={{
            background: COLORS.panel, border: `1px solid ${COLORS.hairline}`, borderRadius: 4, padding: '10px 12px',
            color: COLORS.paper, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 15, cursor: 'pointer', textAlign: 'left',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          }}>
            <span>{m.name}{m.level ? <span style={{ fontFamily: FONT_MONO, fontSize: 10, color: COLORS.ash }}> LV {m.level}</span> : null}</span>
            <span style={{ fontFamily: FONT_MONO, fontSize: 10, color: COLORS.ash }}>{m.currentHp}/{m.maxHp} HP</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function MoveButton({ move, onClick, finishing, synergy = false, spread = false }) {
  const data = MOVES[move];
  const isTransform = move === 'Transform';
  return (
    <button onClick={onClick} style={{
      background: finishing ? COLORS.jade : COLORS.panel,
      border: `1px solid ${synergy ? glowColor(TYPE_COLORS[data.type]) : finishing ? COLORS.jadeBright : COLORS.hairline}`,
      boxShadow: synergy ? `0 0 10px ${hexA(glowColor(TYPE_COLORS[data.type]), 0.45)}` : 'none',
      borderRadius: 4, padding: '10px 8px', color: COLORS.paper, fontFamily: FONT_BODY,
      fontWeight: 600, fontSize: 13, cursor: 'pointer', textAlign: 'left',
    }}>
      {(finishing || spread) && <div style={{ fontFamily: FONT_MONO, fontSize: 8, letterSpacing: '0.1em', marginBottom: 3 }}>{finishing ? '★ NEW MOVE' : ''}{finishing && spread ? ' · ' : ''}{spread ? '◎ HITS BOTH' : ''}</div>}
      <div>{move}</div>
      <div style={{ fontFamily: FONT_MONO, fontSize: 9, color: finishing ? COLORS.paper : glowColor(TYPE_COLORS[data.type]), marginTop: 3 }}>
        {isTransform ? 'Copies your opponent!' : `${data.type.toUpperCase()} · ${data.power}`}{synergy && <SynergyTag type={data.type} />}
      </div>
    </button>
  );
}

function DefenseButton({ role, move, onClick, chance, synergy = false }) {
  const data = MOVES[move];
  const showChance = typeof chance === 'number';
  const chanceColor = showChance ? dodgeChanceColor(chance) : null;
  return (
    <button onClick={onClick} style={{
      background: COLORS.panel, border: `1px solid ${synergy ? glowColor(TYPE_COLORS[data.type]) : COLORS.hairline}`, borderRadius: 4, padding: '9px 8px',
      boxShadow: synergy ? `0 0 10px ${hexA(glowColor(TYPE_COLORS[data.type]), 0.45)}` : 'none',
      color: COLORS.paper, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 13, cursor: 'pointer', textAlign: 'left',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 9, letterSpacing: '0.1em', color: role === 'DODGE' ? COLORS.hpMid : COLORS.jadeBright }}>{role}</div>
        {showChance && (
          <div style={{
            fontFamily: FONT_MONO, fontSize: 10, fontWeight: 700, color: COLORS.ink,
            background: chanceColor, borderRadius: 10, padding: '1px 6px', flexShrink: 0,
          }}>
            {Math.round(chance * 100)}%
          </div>
        )}
      </div>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 15, marginTop: 2 }}>{move}</div>
      <div style={{ fontFamily: FONT_MONO, fontSize: 9, color: glowColor(TYPE_COLORS[data.type]), marginTop: 2 }}>{data.type.toUpperCase()} · {data.power}{synergy && <SynergyTag type={data.type} />}</div>
      {showChance && (
        <div style={{ width: '100%', height: 4, background: COLORS.hairline, borderRadius: 2, marginTop: 5, overflow: 'hidden' }}>
          <div style={{ width: `${Math.round(chance * 100)}%`, height: '100%', background: chanceColor }} />
        </div>
      )}
    </button>
  );
}

function ToggleOption({ label, desc, checked, onChange }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      style={{
        display: 'flex', alignItems: 'center', gap: 12, width: '100%', textAlign: 'left',
        background: COLORS.panel, border: `1px solid ${checked ? COLORS.jadeBright : COLORS.hairline}`,
        borderRadius: 4, padding: '12px 14px', cursor: 'pointer',
      }}
    >
      <div style={{
        width: 20, height: 20, borderRadius: 4, border: `2px solid ${checked ? COLORS.jadeBright : COLORS.ash}`,
        background: checked ? COLORS.jadeBright : 'transparent', flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center', color: COLORS.ink, fontSize: 13, fontWeight: 900,
      }}>
        {checked ? '✓' : ''}
      </div>
      <div>
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 14, color: COLORS.paper }}>{label}</div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 11, color: COLORS.ash }}>{desc}</div>
      </div>
    </button>
  );
}

function GradeBadge({ grade }) {
  const isDNP = grade === 'DNP';
  const gradeColors = { S: '#D9B54A', A: COLORS.jadeBright, B: '#8FA0AC', C: COLORS.ash, D: COLORS.hpLow };
  return (
    <span style={{
      display: 'inline-block', minWidth: isDNP ? 32 : 22, textAlign: 'center',
      fontFamily: isDNP ? FONT_MONO : FONT_DISPLAY, fontWeight: isDNP ? 600 : 900, fontSize: isDNP ? 9 : 15,
      color: isDNP ? COLORS.ash : COLORS.ink, background: isDNP ? 'transparent' : (gradeColors[grade] || COLORS.ash),
      border: isDNP ? `1px solid ${COLORS.hairline}` : 'none',
      borderRadius: 4, padding: isDNP ? '3px 4px' : '1px 6px',
    }}>
      {grade}
    </span>
  );
}

function BattleStatsTable({ statsByTeam }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {statsByTeam.map((team, side) => (
        <div key={side}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 10, color: COLORS.jadeBright, letterSpacing: '0.1em', marginBottom: 8 }}>
            {team.trainerName.toUpperCase()}'S TEAM
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1.7fr 0.8fr 0.8fr 0.5fr 0.6fr', gap: 6, fontFamily: FONT_MONO, fontSize: 9, color: COLORS.ash, letterSpacing: '0.04em', padding: '0 8px', marginBottom: 4 }}>
            <div>POKÉMON</div><div>DEALT</div><div>TAKEN</div><div>KOs</div><div>GRD</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {team.rows.map((row, i) => (
              <div key={i} style={{
                display: 'grid', gridTemplateColumns: '1.7fr 0.8fr 0.8fr 0.5fr 0.6fr', gap: 6, alignItems: 'center',
                background: COLORS.panel, border: `1px solid ${row.isMVP ? COLORS.jadeBright : COLORS.hairline}`,
                borderRadius: 4, padding: '8px', fontFamily: FONT_BODY, fontSize: 12, color: COLORS.paper,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 3, fontWeight: 700, overflow: 'hidden' }}>
                  {row.isMVP && <span style={{ color: COLORS.jadeBright, flexShrink: 0 }}>★</span>}
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{row.name}{row.evolved && '✦'}</span>
                </div>
                <div style={{ fontFamily: FONT_MONO }}>{row.played ? row.damageDealt : '—'}</div>
                <div style={{ fontFamily: FONT_MONO }}>{row.played ? row.damageTaken : '—'}</div>
                <div style={{ fontFamily: FONT_MONO }}>{row.played ? row.koScored : '—'}</div>
                <div><GradeBadge grade={row.grade} /></div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function renderStoryText(text) {
  const paragraphs = text.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
  if (paragraphs.length <= 1) return text;
  return paragraphs.map((p, i) => <div key={i} style={{ marginTop: i === 0 ? 0 : 8 }}>{p}</div>);
}

// ===================== BADGE ART =====================
// An original set of badge designs (inline SVG, 100x100 viewBox): a distinct silhouette and emblem
// per badge, themed to the gym's type, with a metallic gradient, a sheen and an inner bevel. The
// League gets matching emblems: an Elite Four crest per member, a crown for the Champion, and a
// Hall of Fame wreath for Professor Oak.
function scallopPath(n, r1, r2) {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2, am = (a0 + a1) / 2;
    const f = v => v.toFixed(1);
    if (i === 0) d += `M${f(50 + r1 * Math.cos(a0))} ${f(50 + r1 * Math.sin(a0))} `;
    d += `Q${f(50 + r2 * Math.cos(am))} ${f(50 + r2 * Math.sin(am))} ${f(50 + r1 * Math.cos(a1))} ${f(50 + r1 * Math.sin(a1))} `;
  }
  return d + 'Z';
}
function starPath(cx, cy, points, rOuter, rInner, rotation = -Math.PI / 2) {
  let d = '';
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? rOuter : rInner;
    const a = rotation + (i * Math.PI) / points;
    d += `${i === 0 ? 'M' : 'L'}${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)} `;
  }
  return d + 'Z';
}
const CIRCLE_BODY = 'M50 5 A45 45 0 1 1 49.99 5 Z';
const CREST_BODY = 'M50 4 L93 33 L78 93 L22 93 L7 33 Z';
const CONFERENCE_BODY = 'M50 4 L92 16 V50 C92 74 74 90 50 97 C26 90 8 74 8 50 V16 Z';
// One cell of a flat-topped honeycomb.
function hexCellPath(cx, cy, r) {
  const pts = Array.from({ length: 6 }, (_, i) => { const a = (Math.PI / 3) * i; return `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`; });
  return `M${pts.join(' L')} Z`;
}
const ROCKET_ART = {
  light: '#FBD5DC', mid: '#B8304A', dark: '#5E1222', edge: '#3A0A14',
  body: CIRCLE_BODY,
  emblem: () => (<>
    <circle cx="48" cy="54" r="21" fill="#F2C14E" stroke="#8A6A12" strokeWidth="3" />
    <circle cx="48" cy="54" r="13" fill="none" stroke="#8A6A12" strokeWidth="2" />
    <path d={starPath(77, 22, 4, 11, 3, 0)} fill="#FFFFFF" />
    <path d={starPath(22, 26, 4, 6, 2, 0)} fill="#FFFFFF" opacity="0.8" />
  </>),
};

const BADGE_ART = {
  // Boulder: a shield with a mountain range
  brock: {
    light: '#EFE2BF', mid: '#B39869', dark: '#5E4C30', edge: '#3A2E1C',
    body: 'M50 5 L88 18 L85 58 C82 78 68 89 50 96 C32 89 18 78 15 58 L12 18 Z',
    emblem: c => (<>
      <path d="M14 76 L37 42 L47 55 L61 30 L86 76 Z" fill={c.dark} />
      <path d="M61 30 L68 43 L63 41 L59 46 L55 41 Z" fill={c.light} />
      <path d="M37 42 L42 50 L38 49 L35 52 L33 49 Z" fill={c.light} />
    </>),
  },
  // Cascade: a round medallion with rolling waves
  misty: {
    light: '#D2EDFC', mid: '#4C93C7', dark: '#1F4F7A', edge: '#13324F',
    body: CIRCLE_BODY,
    emblem: c => (<g fill="none" stroke={c.light} strokeWidth="6" strokeLinecap="round">
      <path d="M16 38 Q27 29 38 38 T60 38 T84 38" />
      <path d="M16 54 Q27 45 38 54 T60 54 T84 54" />
      <path d="M16 70 Q27 61 38 70 T60 70 T84 70" opacity="0.75" />
    </g>),
  },
  // Thunder: a diamond with a lightning bolt
  surge: {
    light: '#FFF4B8', mid: '#E8C93A', dark: '#9C7A12', edge: '#5E4808',
    body: 'M50 3 L96 50 L50 97 L4 50 Z',
    emblem: c => <path d="M57 15 L31 54 L47 54 L40 85 L70 43 L54 43 L61 15 Z" fill={c.light} stroke={c.dark} strokeWidth="2.5" strokeLinejoin="round" />,
  },
  // Marsh: a hexagon with an all-seeing eye
  sabrina: {
    light: '#FCE0EB', mid: '#E86B98', dark: '#8E2F57', edge: '#561A34',
    body: 'M50 4 L90 27 L90 73 L50 96 L10 73 L10 27 Z',
    emblem: c => (<>
      <path d="M18 50 Q50 20 82 50 Q50 80 18 50 Z" fill={c.light} />
      <circle cx="50" cy="50" r="14" fill={c.mid} stroke={c.dark} strokeWidth="2.5" />
      <circle cx="50" cy="50" r="6" fill={c.dark} />
      <circle cx="45" cy="45" r="3" fill="#FFFFFF" />
    </>),
  },
  // Rainbow: an arch with rainbow bands and a sprout
  erika: {
    light: '#D8F4CF', mid: '#5FA65A', dark: '#2A6427', edge: '#1A4218',
    body: 'M8 94 L8 50 A42 42 0 0 1 92 50 L92 94 Z',
    emblem: c => (<>
      <g fill="none" strokeWidth="5" strokeLinecap="round">
        <path d="M20 94 V52 A30 30 0 0 1 80 52 V94" stroke="#F08A7E" />
        <path d="M27 94 V52 A23 23 0 0 1 73 52 V94" stroke="#F5D46A" />
        <path d="M34 94 V52 A16 16 0 0 1 66 52 V94" stroke="#7FC3EA" />
      </g>
      <path d="M50 92 V66" stroke={c.dark} strokeWidth="4" strokeLinecap="round" />
      <path d="M50 76 Q37 74 34 62 Q47 62 50 76 Z" fill={c.light} stroke={c.dark} strokeWidth="1.5" />
      <path d="M50 70 Q63 68 66 56 Q53 56 50 70 Z" fill={c.light} stroke={c.dark} strokeWidth="1.5" />
    </>),
  },
  // Soul: a four-point shuriken
  koga: {
    light: '#EBD3F3', mid: '#9857A8', dark: '#4E2459', edge: '#2E1236',
    body: 'M50 2 L61 39 L98 50 L61 61 L50 98 L39 61 L2 50 L39 39 Z',
    emblem: c => (<>
      <path d="M50 14 L56 44 L86 50 L56 56 L50 86 L44 56 L14 50 L44 44 Z" fill={c.light} opacity="0.35" />
      <circle cx="50" cy="50" r="9" fill={c.edge} stroke={c.light} strokeWidth="2" />
    </>),
  },
  // Volcano: a rounded square with an erupting volcano
  blaine: {
    light: '#FFDDBE', mid: '#E2703E', dark: '#7E2C10', edge: '#4E1A08',
    body: 'M22 6 H78 Q94 6 94 22 V78 Q94 94 78 94 H22 Q6 94 6 78 V22 Q6 6 22 6 Z',
    emblem: c => (<>
      <path d="M12 86 L38 46 L62 46 L88 86 Z" fill={c.dark} />
      <ellipse cx="50" cy="46" rx="12" ry="4" fill="#FFD27A" />
      <path d="M46 47 L42 64 L49 59 L46 76 L56 54 L50 57 L54 47 Z" fill="#FF9B45" />
      <circle cx="40" cy="30" r="4" fill="#FFD27A" />
      <circle cx="58" cy="24" r="3.5" fill="#FFB25A" />
      <circle cx="49" cy="15" r="2.5" fill="#FFD27A" />
    </>),
  },
  // Earth: a scalloped seal with layered strata
  giovanni: {
    light: '#EFE1BD', mid: '#B88F4E', dark: '#5C4322', edge: '#352611',
    body: scallopPath(12, 41, 50),
    emblem: c => (<>
      <path d="M0 52 Q25 45 50 52 T100 52 V100 H0 Z" fill={c.mid} />
      <path d="M0 64 Q25 57 50 64 T100 64 V100 H0 Z" fill="#8A6634" />
      <path d="M0 76 Q25 69 50 76 T100 76 V100 H0 Z" fill={c.dark} />
      <path d="M50 18 L62 32 L50 44 L38 32 Z" fill={c.light} stroke={c.dark} strokeWidth="2" />
    </>),
  },

  // ---- the Pokémon League ----
  // Elite Four: a shared crest shape, each with their own emblem
  lorelei: {
    light: '#EEFDFB', mid: '#7FD1C8', dark: '#2E7F78', edge: '#1A4D49',
    body: CREST_BODY,
    emblem: c => (<g stroke={c.light} strokeWidth="5" strokeLinecap="round" fill="none">
      {[0, 60, 120].map(a => <path key={a} d="M50 26 V82" transform={`rotate(${a} 50 54)`} />)}
      {[0, 60, 120, 180, 240, 300].map(a => <path key={`b${a}`} d="M42 32 L50 40 L58 32" transform={`rotate(${a} 50 54)`} strokeWidth="3.5" />)}
    </g>),
  },
  bruno: {
    light: '#F7D3CB', mid: '#C0503D', dark: '#6E2418', edge: '#43150D',
    body: CREST_BODY,
    emblem: c => (<>
      <path d={starPath(50, 55, 8, 30, 13)} fill={c.light} />
      <circle cx="50" cy="55" r="9" fill={c.dark} />
    </>),
  },
  agatha: {
    light: '#E4DBF6', mid: '#6F5C96', dark: '#33274D', edge: '#1E1630',
    body: CREST_BODY,
    emblem: c => (<>
      <path d="M50 26 C66 26 72 39 72 51 L72 78 L64 71 L57 79 L50 71 L43 79 L36 71 L28 78 L28 51 C28 39 34 26 50 26 Z" fill={c.light} />
      <ellipse cx="42" cy="50" rx="4" ry="6" fill={c.dark} />
      <ellipse cx="58" cy="50" rx="4" ry="6" fill={c.dark} />
    </>),
  },
  lance: {
    light: '#D8DDFC', mid: '#5D6FE8', dark: '#263283', edge: '#141B4F',
    body: CREST_BODY,
    emblem: c => (<g fill="none" stroke={c.light} strokeWidth="7" strokeLinecap="round">
      <path d="M32 28 Q46 52 34 82" />
      <path d="M50 24 Q64 50 52 84" />
      <path d="M68 28 Q80 52 70 80" />
    </g>),
  },
  // Champion: a gold medal with a crown
  gary: {
    light: '#FFF4C4', mid: '#D9B54A', dark: '#8A6A12', edge: '#55400A',
    body: CIRCLE_BODY,
    emblem: c => (<>
      <path d="M24 66 L22 34 L37 48 L50 26 L63 48 L78 34 L76 66 Z" fill={c.light} stroke={c.dark} strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="24" y="66" width="52" height="9" rx="2" fill={c.dark} />
      <circle cx="50" cy="56" r="4.5" fill="#E86B6B" />
      <circle cx="36" cy="58" r="3" fill="#7FC3EA" />
      <circle cx="64" cy="58" r="3" fill="#7FC3EA" />
    </>),
  },
  // Professor Oak: the Hall of Fame wreath
  oak: {
    light: '#FFFFFF', mid: '#E6DCC2', dark: '#9C8D6A', edge: '#5A503C',
    body: CIRCLE_BODY,
    emblem: () => (<>
      <path d="M30 80 Q16 60 24 34 M70 80 Q84 60 76 34" fill="none" stroke="#2F7466" strokeWidth="2.5" strokeLinecap="round" />
      {Array.from({ length: 6 }, (_, i) => {
        const t = 125 + i * 18;
        const rad = (t * Math.PI) / 180;
        const x = 50 + 32 * Math.cos(rad), y = 53 + 32 * Math.sin(rad);
        const rot = t + 90 + 40;
        return (<g key={i}>
          <ellipse cx={x.toFixed(1)} cy={y.toFixed(1)} rx="6.5" ry="3" fill="#4FA393" stroke="#2F7466" strokeWidth="1" transform={`rotate(${rot.toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})`} />
          <ellipse cx={(100 - x).toFixed(1)} cy={y.toFixed(1)} rx="6.5" ry="3" fill="#4FA393" stroke="#2F7466" strokeWidth="1" transform={`rotate(${(-rot).toFixed(0)} ${(100 - x).toFixed(1)} ${y.toFixed(1)})`} />
        </g>);
      })}
      <path d={starPath(50, 50, 5, 17, 7.5)} fill="#D9B54A" stroke="#8A6A12" strokeWidth="2" strokeLinejoin="round" />
    </>),
  },
  // ---- Johto (original designs, like the Kanto set) ----
  // Zephyr: a teardrop with a feather riding the wind
  falkner: {
    light: '#E8EEFF', mid: '#8FA8E8', dark: '#3D52A0', edge: '#232F63',
    body: 'M50 4 C68 28 90 40 90 62 A40 34 0 0 1 10 62 C10 40 32 28 50 4 Z',
    emblem: c => (<>
      <g fill="none" stroke={c.light} strokeWidth="4.5" strokeLinecap="round" opacity="0.85">
        <path d="M16 66 Q32 56 48 63 T84 60" />
        <path d="M22 79 Q38 70 54 77 T82 74" />
      </g>
      <path d="M50 20 C62 31 64 45 55 57 L50 64 L45 57 C36 45 38 31 50 20 Z" fill={c.light} stroke={c.dark} strokeWidth="2" strokeLinejoin="round" />
      <path d="M50 26 V66" stroke={c.dark} strokeWidth="2" strokeLinecap="round" />
    </>),
  },
  // Hive: a flat hexagon with a honeycomb and one cell of honey
  bugsy: {
    light: '#F2F7C8', mid: '#A3B83A', dark: '#4F5E12', edge: '#2F380A',
    body: 'M28 8 H72 L94 50 L72 92 H28 L6 50 Z',
    emblem: c => (<>
      {[[50, 50], [50, 32.7], [50, 67.3], [65, 41.3], [65, 58.7], [35, 41.3], [35, 58.7]].map(([x, y], i) => (
        <path key={i} d={hexCellPath(x, y, 9.4)} fill={i === 0 ? '#F5C542' : c.light} stroke={c.dark} strokeWidth="2" strokeLinejoin="round" />
      ))}
    </>),
  },
  // Plain: a heart with a four-point sparkle
  whitney: {
    light: '#FFE3EE', mid: '#F08DB4', dark: '#A0406B', edge: '#62203F',
    body: 'M50 92 C20 70 6 54 6 35 C6 18 18 8 31 8 C40 8 46 13 50 21 C54 13 60 8 69 8 C82 8 94 18 94 35 C94 54 80 70 50 92 Z',
    emblem: c => (<>
      <path d={starPath(50, 44, 4, 21, 6.5, 0)} fill={c.light} stroke={c.dark} strokeWidth="2" strokeLinejoin="round" />
      <circle cx="28" cy="30" r="3.5" fill={c.light} />
      <circle cx="72" cy="60" r="3" fill={c.light} />
    </>),
  },
  // Fog: a medallion with a crescent moon above drifting fog
  morty: {
    light: '#E5DDF5', mid: '#8A78B8', dark: '#3D3166', edge: '#241C40',
    body: CIRCLE_BODY,
    emblem: c => (<>
      <path d="M60 14 A25 25 0 1 0 60 64 A19 19 0 1 1 60 14 Z" fill={c.light} />
      <g fill="none" stroke={c.light} strokeWidth="4.5" strokeLinecap="round" opacity="0.7">
        <path d="M14 70 Q30 62 46 70 T80 68" />
        <path d="M22 82 Q38 75 54 82 T88 80" />
      </g>
    </>),
  },
  // Storm: an octagon with a lightning bolt over a breaking wave
  chuck: {
    light: '#FCE1D4', mid: '#C8683E', dark: '#6E2D14', edge: '#43190A',
    body: 'M32 5 H68 L95 32 V68 L68 95 H32 L5 68 V32 Z',
    emblem: c => (<>
      <path d="M0 74 Q18 60 32 70 T62 68 T100 64 V100 H0 Z" fill={c.dark} />
      <path d="M57 12 L35 48 L49 48 L41 78 L67 38 L53 38 L61 12 Z" fill={c.light} stroke={c.dark} strokeWidth="2.5" strokeLinejoin="round" />
    </>),
  },
  // Mineral: a cut gem with a lighthouse sweeping its beam
  jasmine: {
    light: '#F2F5F7', mid: '#A9B7C2', dark: '#4E5D69', edge: '#2C353D',
    body: 'M50 3 L82 20 L95 50 L82 80 L50 97 L18 80 L5 50 L18 20 Z',
    emblem: c => (<>
      <path d="M47 33 L12 22 L12 44 Z" fill="#FFE9A0" opacity="0.75" />
      <path d="M53 33 L88 22 L88 44 Z" fill="#FFE9A0" opacity="0.75" />
      <path d="M41 86 L45 40 H55 L59 86 Z" fill={c.dark} />
      <path d="M43.6 56 H56.4 M42.5 70 H57.5" stroke={c.light} strokeWidth="3" />
      <rect x="44" y="29" width="12" height="11" fill="#FFD966" stroke={c.dark} strokeWidth="2" />
      <path d="M41 29 L50 20 L59 29 Z" fill={c.dark} />
    </>),
  },
  // Glacier: a frosted, many-pointed seal with ice peaks
  pryce: {
    light: '#EAFBFF', mid: '#8ED3E6', dark: '#2F7C93', edge: '#1A4A59',
    body: starPath(50, 50, 16, 48, 42),
    emblem: c => (<>
      <path d="M12 80 L32 40 L43 55 L58 24 L88 80 Z" fill={c.light} stroke={c.dark} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M58 24 L54 50 L62 62 M32 40 L34 60" fill="none" stroke={c.mid} strokeWidth="2.5" strokeLinecap="round" />
    </>),
  },
  // Rising: a flame-shaped crest with three climbing chevrons
  clair: {
    light: '#DCE2FF', mid: '#6476E0', dark: '#26307E', edge: '#151B4D',
    body: 'M50 3 C64 20 86 30 86 58 C86 80 70 96 50 96 C30 96 14 80 14 58 C14 30 36 20 50 3 Z',
    emblem: c => (<g fill="none" stroke={c.light} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M28 80 L50 62 L72 80" />
      <path d="M28 62 L50 44 L72 62" opacity="0.85" />
      <path d="M33 43 L50 29 L67 43" opacity="0.7" />
    </g>),
  },

  // ---- the Silver Conference: a shared pennant-shield, each with their own emblem ----
  harrison: {
    light: '#FFE6D2', mid: '#E8823F', dark: '#8A3A12', edge: '#55220A',
    body: CONFERENCE_BODY,
    emblem: c => <path d="M50 16 C60 32 72 40 68 60 C66 74 58 82 50 82 C42 82 32 74 32 62 C32 50 40 46 42 36 C46 44 48 48 52 50 C54 40 53 28 50 16 Z" fill={c.light} stroke={c.dark} strokeWidth="2.5" strokeLinejoin="round" />,
  },
  'gary-oak': {
    light: '#EEE9FF', mid: '#8F7FE0', dark: '#3F3290', edge: '#251C5C',
    body: CONFERENCE_BODY,
    emblem: c => (<>
      <g stroke={c.light} strokeWidth="4" strokeLinecap="round" opacity="0.7">
        <path d="M22 78 L46 54" /><path d="M30 84 L50 64" /><path d="M16 68 L40 46" />
      </g>
      <path d={starPath(60, 40, 5, 19, 8)} fill={c.light} stroke={c.dark} strokeWidth="2" strokeLinejoin="round" />
    </>),
  },
  ash: {
    light: '#FFE0DA', mid: '#D8443A', dark: '#7A1A14', edge: '#4A0F0B',
    body: CONFERENCE_BODY,
    emblem: c => (<>
      <circle cx="50" cy="50" r="27" fill="none" stroke={c.light} strokeWidth="4" opacity="0.6" />
      <path d="M56 18 L34 54 L48 54 L42 82 L66 44 L52 44 L60 18 Z" fill="#FFD84A" stroke={c.dark} strokeWidth="2.5" strokeLinejoin="round" />
    </>),
  },
  // Professor Oak at the Bell Tower: rainbow arcs and a rainbow feather
  'oak-johto': {
    light: '#FFF6D6', mid: '#E6C25A', dark: '#8A6A12', edge: '#55400A',
    body: CIRCLE_BODY,
    emblem: () => (<>
      <g fill="none" strokeWidth="5" strokeLinecap="round">
        <path d="M18 70 A32 32 0 0 1 82 70" stroke="#E8604A" />
        <path d="M25 70 A25 25 0 0 1 75 70" stroke="#F5C542" />
        <path d="M32 70 A18 18 0 0 1 68 70" stroke="#5FB86A" />
      </g>
      <path d="M50 30 C59 40 60 54 53 66 L50 74 L47 66 C40 54 41 40 50 30 Z" fill="#FFF6D6" stroke="#8A6A12" strokeWidth="2" strokeLinejoin="round" />
      <path d="M50 36 V74" stroke="#E8604A" strokeWidth="2" strokeLinecap="round" />
    </>),
  },
  // Team Rocket: a crimson seal with Meowth's lucky coin and the twinkle they leave behind
  'rocket-kanto': ROCKET_ART,
  'rocket-johto': ROCKET_ART,
  'rocket-hoenn': ROCKET_ART,

  // ---- Hoenn (original designs) ----
  // Stone: a cut gem with stacked strata
  roxanne: {
    light: '#F1E6D6', mid: '#B89A72', dark: '#5E4528', edge: '#3A2A16',
    body: 'M30 6 H70 L94 34 L50 94 L6 34 Z',
    emblem: c => (<>
      <path d="M6 34 H94 M30 6 L38 34 L50 94 L62 34 L70 6" fill="none" stroke={c.light} strokeWidth="3" strokeLinejoin="round" opacity="0.75" />
      <path d="M38 34 H62 L50 70 Z" fill={c.light} stroke={c.dark} strokeWidth="2" strokeLinejoin="round" />
    </>),
  },
  // Knuckle: a rounded square with a breaking wave over a fist-knuckle ridge
  brawly: {
    light: '#FFE2D2', mid: '#D8724A', dark: '#7A3014', edge: '#4A1A08',
    body: 'M22 8 H78 Q92 8 92 22 V78 Q92 92 78 92 H22 Q8 92 8 78 V22 Q8 8 22 8 Z',
    emblem: c => (<>
      <path d="M14 62 C24 40 46 30 62 40 C52 38 46 46 52 54 C60 64 78 58 86 48 C84 70 62 84 40 80 C28 78 18 72 14 62 Z" fill={c.light} stroke={c.dark} strokeWidth="2" strokeLinejoin="round" />
      {[24, 40, 56, 72].map(x => <rect key={x} x={x - 6} y="18" width="12" height="14" rx="5" fill={c.light} stroke={c.dark} strokeWidth="2" />)}
    </>),
  },
  // Dynamo: a gear with a coil spark in the middle
  wattson: {
    light: '#FFF6C8', mid: '#E8C43A', dark: '#7A5E0A', edge: '#4A3806',
    body: starPath(50, 50, 10, 46, 38, 0),
    emblem: c => (<>
      <circle cx="50" cy="50" r="22" fill="none" stroke={c.light} strokeWidth="5" />
      <path d="M54 30 L40 52 L50 52 L44 72 L62 46 L52 46 L58 30 Z" fill={c.light} stroke={c.dark} strokeWidth="2" strokeLinejoin="round" />
    </>),
  },
  // Heat: a shield of lava with a rising plume
  flannery: {
    light: '#FFDCC8', mid: '#E8603A', dark: '#8A2410', edge: '#551408',
    body: 'M50 4 L90 18 V50 C90 72 72 88 50 96 C28 88 10 72 10 50 V18 Z',
    emblem: c => (<>
      <path d="M10 72 C26 64 38 74 50 66 C62 58 74 70 90 62 V100 H10 Z" fill={c.dark} opacity="0.55" />
      <path d="M50 16 C62 30 70 40 64 56 C62 64 56 68 50 68 C44 68 36 64 36 54 C36 46 42 42 44 34 C47 40 49 43 52 44 C54 36 53 26 50 16 Z" fill={c.light} stroke={c.dark} strokeWidth="2" strokeLinejoin="round" />
    </>),
  },
  // Balance: twin squares in perfect balance on a beam
  norman: {
    light: '#F4F0E6', mid: '#B0A890', dark: '#56503C', edge: '#363224',
    body: 'M50 4 L96 50 L50 96 L4 50 Z',
    emblem: c => (<>
      <path d="M50 22 V70 M24 40 H76" stroke={c.light} strokeWidth="4.5" strokeLinecap="round" />
      <rect x="16" y="44" width="16" height="16" rx="2" fill={c.light} stroke={c.dark} strokeWidth="2" />
      <rect x="68" y="44" width="16" height="16" rx="2" fill={c.light} stroke={c.dark} strokeWidth="2" />
      <path d="M40 76 H60 L50 64 Z" fill={c.light} stroke={c.dark} strokeWidth="2" strokeLinejoin="round" />
    </>),
  },
  // Feather: a pair of swept wings
  winona: {
    light: '#E2F2FF', mid: '#6FB0E8', dark: '#22527A', edge: '#14344F',
    body: 'M50 10 C66 10 96 20 96 44 C96 66 72 90 50 90 C28 90 4 66 4 44 C4 20 34 10 50 10 Z',
    emblem: c => (<>
      <path d="M50 62 C40 46 26 34 10 30 C18 44 22 56 34 64 C40 68 46 66 50 62 Z" fill={c.light} stroke={c.dark} strokeWidth="2" strokeLinejoin="round" />
      <path d="M50 62 C60 46 74 34 90 30 C82 44 78 56 66 64 C60 68 54 66 50 62 Z" fill={c.light} stroke={c.dark} strokeWidth="2" strokeLinejoin="round" />
      <circle cx="50" cy="70" r="5" fill={c.light} stroke={c.dark} strokeWidth="2" />
    </>),
  },
  // Mind: a sun and a moon sharing one circle
  'tate-liza': {
    light: '#FCE8FF', mid: '#C27ADB', dark: '#5E2A78', edge: '#3A1A4C',
    body: CIRCLE_BODY,
    emblem: c => (<>
      <path d="M50 14 A36 36 0 0 1 50 86 Z" fill={c.dark} opacity="0.55" />
      <circle cx="34" cy="50" r="12" fill="#F5C542" stroke={c.dark} strokeWidth="2" />
      <path d="M72 36 A14 14 0 1 0 72 64 A10 10 0 1 1 72 36 Z" fill={c.light} stroke={c.dark} strokeWidth="2" strokeLinejoin="round" />
    </>),
  },
  // Rain: a raindrop crowned with falling drops
  juan: {
    light: '#DDF6FF', mid: '#4FA8D8', dark: '#145078', edge: '#0A3250',
    body: 'M50 4 C66 28 88 46 88 64 A38 32 0 0 1 12 64 C12 46 34 28 50 4 Z',
    emblem: c => (<>
      <path d="M50 30 C58 42 64 50 64 60 A14 14 0 0 1 36 60 C36 50 42 42 50 30 Z" fill={c.light} stroke={c.dark} strokeWidth="2" strokeLinejoin="round" />
      {[[28, 50], [72, 50], [40, 82], [60, 82]].map(([x, y], i) => <path key={i} d={`M${x} ${y - 7} C${x + 4} ${y - 1} ${x + 5} ${y + 2} ${x} ${y + 5} C${x - 5} ${y + 2} ${x - 4} ${y - 1} ${x} ${y - 7} Z`} fill={c.light} opacity="0.75" />)}
    </>),
  },
  // Team Magma's admin and boss: a volcano; Team Aqua's: a wave; both in their team's color
  tabitha: { light: '#FFD9D2', mid: '#D0503E', dark: '#6E1A10', edge: '#45100A', body: CIRCLE_BODY,
    emblem: c => <path d="M16 78 L40 34 H60 L84 78 Z M44 34 L50 20 L56 34" fill={c.light} stroke={c.dark} strokeWidth="2.5" strokeLinejoin="round" /> },
  maxie: { light: '#FFD2C8', mid: '#B3342A', dark: '#5E120A', edge: '#3A0A06', body: CREST_BODY,
    emblem: c => (<>
      <path d="M14 80 L40 36 H60 L86 80 Z" fill={c.light} stroke={c.dark} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M44 36 C40 24 46 18 50 12 C54 18 60 24 56 36 Z" fill="#F5C542" stroke={c.dark} strokeWidth="2" strokeLinejoin="round" />
    </>) },
  shelly: { light: '#D8E8FF', mid: '#3878C8', dark: '#123E78', edge: '#0A264A', body: CIRCLE_BODY,
    emblem: c => <path d="M12 64 C26 40 50 36 62 50 C50 46 44 56 52 62 C62 70 80 62 88 52 C84 74 62 84 40 80 C26 78 16 72 12 64 Z" fill={c.light} stroke={c.dark} strokeWidth="2.5" strokeLinejoin="round" /> },
  archie: { light: '#D2E2FF', mid: '#24569E', dark: '#0A2A5A', edge: '#061A3A', body: CREST_BODY,
    emblem: c => (<>
      <path d="M12 70 C26 46 50 42 62 56 C50 52 44 62 52 68 C62 76 80 68 88 58 C84 80 62 88 40 86 C26 84 16 78 12 70 Z" fill={c.light} stroke={c.dark} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M50 18 L50 46 M38 28 L50 18 L62 28" fill="none" stroke="#F5C542" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </>) },
  // Rayquaza at the Sky Pillar: a green crest with a coiling ribbon and a star
  rayquaza: { light: '#DDF5E2', mid: '#3E9B5A', dark: '#12482A', edge: '#0A2E1A', body: CREST_BODY,
    emblem: c => (<>
      <path d="M22 76 C34 60 66 70 70 54 C74 40 44 44 40 32 C37 22 52 16 66 20" fill="none" stroke={c.light} strokeWidth="7" strokeLinecap="round" />
      <path d="M22 76 C34 60 66 70 70 54 C74 40 44 44 40 32 C37 22 52 16 66 20" fill="none" stroke="#F5C542" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 8" />
      <path d={starPath(70, 20, 4, 9, 3, 0)} fill="#FFFFFF" />
    </>) },
};

// Stable per-instance id for SVG gradients (several badges share a page, so ids must not collide).
function useSvgId() {
  const ref = useRef(null);
  if (ref.current === null) ref.current = 'b' + Math.random().toString(36).slice(2, 9);
  return ref.current;
}

function BadgeIcon({ id, earned = true, size = 32, label }) {
  const art = BADGE_ART[id];
  const uid = useSvgId();
  if (!art) return null;
  if (!earned) {
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={label ? `${label} (not earned yet)` : undefined} style={{ flexShrink: 0, display: 'block' }}>
        <path d={art.body} fill="rgba(156,145,132,0.08)" stroke={COLORS.ash} strokeWidth="3" strokeDasharray="8 6" strokeLinejoin="round" opacity="0.7" />
      </svg>
    );
  }
  const fillId = `${uid}f`, sheenId = `${uid}s`, clipId = `${uid}c`;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={label} style={{ flexShrink: 0, display: 'block', overflow: 'visible' }}>
      <defs>
        <linearGradient id={fillId} x1="0.15" y1="0" x2="0.6" y2="1">
          <stop offset="0" stopColor={art.light} />
          <stop offset="0.5" stopColor={art.mid} />
          <stop offset="1" stopColor={art.dark} />
        </linearGradient>
        <linearGradient id={sheenId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.5" />
          <stop offset="0.42" stopColor="#FFFFFF" stopOpacity="0.08" />
          <stop offset="0.43" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <clipPath id={clipId}><path d={art.body} /></clipPath>
      </defs>
      <path d={art.body} fill={`url(#${fillId})`} />
      <g clipPath={`url(#${clipId})`}>
        {art.emblem(art)}
        <path d={art.body} fill={`url(#${sheenId})`} />
      </g>
      <path d={art.body} fill="none" stroke={art.light} strokeOpacity="0.55" strokeWidth="2" strokeLinejoin="round" transform="translate(50 50) scale(0.86) translate(-50 -50)" />
      <path d={art.body} fill="none" stroke={art.edge} strokeWidth="4" strokeLinejoin="round" />
    </svg>
  );
}

// A badge (or League emblem) in the badge case, team screen, and win screen. Not yet earned: just a
// dashed outline of its shape.
function BadgeMedallion({ leader, earned, size = 30, pop = false }) {
  return (
    <div title={leader.badge || leader.name} className={pop ? 'badge-pop' : undefined} style={{ flexShrink: 0, lineHeight: 0 }}>
      <BadgeIcon id={leader.id} earned={earned} size={size} label={leader.badge || leader.name} />
    </div>
  );
}

// ---- Scoreboard achievements ----
// Each region's journey as one emblem. The ring has a segment per gym that fills in as badges are
// won; the center climbs through the endgame: bronze for all eight badges, silver for the
// second-to-last step (Elite Four cleared in Kanto, Silver Conference finalist in Johto, one boss
// down in Hoenn), gold for Champion (both bosses in Hoenn), and gold with a star for the Hall of
// Fame (Rayquaza in Hoenn). Every region's top step together folds into one Pokémon Master crest.
const TIER_COLORS = [null, COLORS.jadeBright, '#C08A57', '#C9D1D9', '#D9B54A', '#D9B54A'];
const TIER_LABELS = {
  kanto: [null, null, 'ALL 8 BADGES', 'ELITE FOUR', 'CHAMPION', 'HALL OF FAME'],
  johto: [null, null, 'ALL 8 BADGES', 'FINALIST', 'CHAMPION', 'HALL OF FAME'],
  hoenn: [null, null, 'ALL 8 BADGES', 'ONE BOSS DOWN', 'HOENN HERO', 'SKY PILLAR'],
};
const TIER_DETAILS = {
  kanto: [null, null, 'all 8 badges', 'Elite Four cleared', 'Pokémon League Champion', 'Hall of Fame'],
  johto: [null, null, 'all 8 badges', 'Silver Conference finalist', 'Silver Conference champion', 'Johto Hall of Fame'],
  hoenn: [null, null, 'all 8 badges', 'beat Maxie or Archie', 'beat both Maxie and Archie', 'conquered the Sky Pillar'],
};
function regionProgress(record, regionId) {
  const R = REGIONS[regionId];
  const owned = Array.isArray(record.badges) ? record.badges : [];
  const w = Array.isArray(record.league) ? record.league : [];
  const earned = R.gyms.map(g => owned.includes(g.id));
  const n = earned.filter(Boolean).length;
  let tier = n === 0 ? 0 : n < 8 ? 1 : 2;
  const steps = regionId === 'kanto'
    ? [ELITE_FOUR_IDS.every(id => w.includes(id)), w.includes('gary'), w.includes('oak')]
    : regionId === 'johto'
      ? [w.includes('gary-oak'), w.includes('ash'), w.includes('oak-johto')]
      : [w.includes('maxie') || w.includes('archie'), w.includes('maxie') && w.includes('archie'), w.includes('rayquaza')];
  steps.forEach((done, i) => { if (done && n === 8) tier = Math.max(tier, 3 + i); });
  const label = tier === 1 ? `${n}/8 BADGES` : TIER_LABELS[regionId][tier];
  const detail = tier === 0 ? 'no badges yet' : tier === 1 ? `${n} of 8 badges` : TIER_DETAILS[regionId][tier];
  return { region: regionId, tier, earned, badges: n, label, detail };
}

function ringSegment(i, r) {
  const a0 = ((-90 + i * 45 + 3.5) * Math.PI) / 180, a1 = ((-90 + (i + 1) * 45 - 3.5) * Math.PI) / 180;
  const p = a => `${(20 + r * Math.cos(a)).toFixed(2)} ${(20 + r * Math.sin(a)).toFixed(2)}`;
  return `M${p(a0)} A${r} ${r} 0 0 1 ${p(a1)}`;
}
function RegionEmblem({ progress, size = 22 }) {
  const { tier, earned, region } = progress;
  const color = TIER_COLORS[tier];
  const solid = tier >= 2;
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" style={{ flexShrink: 0, display: 'block' }}>
      {earned.map((on, i) => (
        <path key={i} d={ringSegment(i, 16.5)} fill="none" strokeWidth="4.5" strokeLinecap="butt" stroke={on ? color : COLORS.hairline} />
      ))}
      <circle cx="20" cy="20" r="10.5" fill={solid ? color : COLORS.panel} stroke={solid ? 'none' : COLORS.hairline} strokeWidth="1.5" />
      {tier === 5
        ? <path d={starPath(20, 20.5, 5, 7.5, 3.2)} fill={COLORS.ink} />
        : <text x="20" y="24.2" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="11.5" fill={solid ? COLORS.ink : COLORS.paper}>{REGIONS[region].name[0]}</text>}
    </svg>
  );
}
function MasterEmblem({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" style={{ flexShrink: 0, display: 'block' }}>
      <path d={CREST_BODY} fill="#D9B54A" stroke="#8A6A12" strokeWidth="6" strokeLinejoin="round" />
      <path d={starPath(50, 54, 5, 24, 10)} fill={COLORS.ink} />
    </svg>
  );
}

// Each region's title, earned by winning its championship: Champion Gary in Kanto, the Silver
// Conference final in Johto, Rayquaza in Hoenn. A star marks a region finished all the way (its
// Hall of Fame; in Hoenn, Rayquaza is both). Winning all three makes a Pokémon Master.
const REGION_TITLES = {
  kanto: { name: 'INDIGO CHAMP', champ: 'gary', complete: 'oak', won: 'beat Champion Gary', finished: 'entered the Kanto Hall of Fame' },
  johto: { name: 'SILVER CHAMP', champ: 'ash', complete: 'oak-johto', won: 'won the Silver Conference', finished: 'entered the Johto Hall of Fame' },
  hoenn: { name: 'SKY CHAMP', champ: 'rayquaza', complete: 'rayquaza', won: 'calmed Rayquaza at the Sky Pillar', finished: 'calmed Rayquaza at the Sky Pillar' },
};
function regionTitle(record, regionId) {
  const w = (record && Array.isArray(record.league)) ? record.league : [];
  const t = REGION_TITLES[regionId];
  const complete = w.includes(t.complete);
  if (!complete && !w.includes(t.champ)) return null;
  return { region: regionId, name: t.name, complete, detail: `${REGIONS[regionId].name}: ${complete ? t.finished : t.won}` };
}
function isPokemonMaster(record) {
  return REGION_IDS.every(id => { const t = regionTitle(record, id); return t && t.complete; });
}
function badgeTotal(record) {
  const owned = Array.isArray(record.badges) ? record.badges : [];
  return ALL_GYMS.filter(g => owned.includes(g.id)).length;
}

// One player's achievements for the scoreboard, on one tidy line: a title for each region won
// (silver, or gold with a star once finished), or the single Pokémon Master crest for all three,
// plus their badge total.
function AchievementChips({ record }) {
  const titles = REGION_IDS.map(id => regionTitle(record, id)).filter(Boolean);
  const badges = badgeTotal(record);
  const master = isPokemonMaster(record);
  if (!titles.length && !badges) return null;
  const pill = (key, content, color, filled, title) => (
    <span key={key} title={title} style={{
      display: 'inline-flex', alignItems: 'center', gap: 4, padding: '2px 8px', borderRadius: 10, whiteSpace: 'nowrap',
      fontFamily: FONT_MONO, fontSize: 9, fontWeight: 700, letterSpacing: '0.07em',
      color: filled ? COLORS.ink : color, background: filled ? color : 'transparent', border: `1px solid ${color}`,
    }}>{content}</span>
  );
  const summary = master ? 'Pokémon Master: won Kanto, Johto and Hoenn'
    : [...titles.map(t => `${t.name.toLowerCase()} (${t.detail})`), badges ? `${badges} badges` : null].filter(Boolean).join('; ');
  return (
    <div role="img" aria-label={summary} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
      {master
        ? pill('master', <><MasterEmblem size={13} /> POKÉMON MASTER</>, '#D9B54A', true, summary)
        : titles.map(t => pill(t.region, <>{t.complete ? '★ ' : ''}{t.name}</>, t.complete ? '#D9B54A' : '#C9D1D9', false, t.detail))}
      {!master && badges > 0 && titles.length < 3 && (
        <span style={{ fontFamily: FONT_MONO, fontSize: 9, letterSpacing: '0.08em', color: COLORS.ash }}>{badges} {badges === 1 ? 'BADGE' : 'BADGES'}</span>
      )}
    </div>
  );
}

// ===================== BATTLE VISUALS: ARENAS, VERSUS SPLASH, ACE ENTRANCE, TEAM PIPS =====================
function hexA(hex, alpha) {
  const h = (hex || '#888888').replace('#', '');
  const full = h.length === 3 ? h.split('').map(x => x + x).join('') : h;
  const n = parseInt(full, 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}
// Ink or paper, whichever reads better on a given background color.
function readableOn(hex) {
  const h = (hex || '#888888').replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map(x => x + x).join('') : h, 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(v => { const c = v / 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.3 ? COLORS.ink : COLORS.paper;
}
// Dark type colors (Dark, Ghost, Poison...) get lifted toward white so they still glow on a dark screen.
function glowColor(hex) {
  if (readableOn(hex) !== COLORS.paper) return hex;
  const h = (hex || '#888888').replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map(x => x + x).join('') : h, 16);
  const mix = v => Math.round(v + (255 - v) * 0.45).toString(16).padStart(2, '0');
  return `#${mix((n >> 16) & 255)}${mix((n >> 8) & 255)}${mix(n & 255)}`;
}
function svgTile(w, h, body) {
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'>${body}</svg>`)}")`;
}

// Faint, slow background patterns for each arena -- color and line only, kept well behind the text.
const ARENA_PATTERNS = {
  cracks: c => ({ image: svgTile(160, 160, `<g fill='none' stroke='${c}' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'><path d='M0 42 L28 52 L44 38 L78 60 L118 47 L160 66'/><path d='M78 60 L84 92 L72 118 L80 160'/><path d='M8 118 L38 104 L56 122 L72 118'/><path d='M118 47 L126 20 L148 8'/></g>`), size: '160px 160px' }),
  waves: c => ({ image: svgTile(120, 44, `<path d='M0 22 Q15 8 30 22 T60 22 T90 22 T120 22' fill='none' stroke='${c}' stroke-width='2.5'/>`), size: '120px 44px', anim: 'arenaWaves 9s linear infinite' }),
  hazard: c => ({ image: `repeating-linear-gradient(135deg, ${c} 0 12px, transparent 12px 34px)`, size: 'auto', anim: 'arenaFlicker 4s linear infinite' }),
  ripples: c => ({ image: `repeating-radial-gradient(circle at 50% 30%, ${c} 0 2px, transparent 2px 34px)`, size: 'auto', anim: 'arenaPulse 4s ease-in-out infinite' }),
  petals: c => ({ image: svgTile(140, 140, `<g fill='${c}'><ellipse cx='20' cy='30' rx='7' ry='3.5' transform='rotate(30 20 30)'/><ellipse cx='90' cy='18' rx='6' ry='3' transform='rotate(-20 90 18)'/><ellipse cx='60' cy='80' rx='7' ry='3.5' transform='rotate(60 60 80)'/><ellipse cx='118' cy='106' rx='6' ry='3' transform='rotate(10 118 106)'/><ellipse cx='28' cy='120' rx='5' ry='2.5' transform='rotate(-40 28 120)'/></g>`), size: '140px 140px', anim: 'arenaPetals 16s linear infinite' }),
  haze: c => ({ image: `radial-gradient(ellipse 60% 40% at 30% 40%, ${c}, transparent 70%), radial-gradient(ellipse 50% 35% at 75% 70%, ${c}, transparent 70%)`, size: '200% 200%', anim: 'arenaHaze 18s ease-in-out infinite alternate' }),
  embers: c => ({ image: svgTile(120, 120, `<g fill='${c}'><circle cx='18' cy='100' r='2.5'/><circle cx='64' cy='60' r='2'/><circle cx='100' cy='20' r='3'/><circle cx='40' cy='16' r='1.5'/><circle cx='88' cy='96' r='1.8'/></g>`), size: '120px 120px', anim: 'arenaRise 7s linear infinite' }),
  strata: c => ({ image: svgTile(200, 60, `<g fill='none' stroke='${c}' stroke-width='3'><path d='M0 15 Q50 5 100 15 T200 15'/><path d='M0 42 Q50 32 100 42 T200 42' stroke-width='2'/></g>`), size: '200px 60px' }),
  snow: c => ({ image: svgTile(120, 120, `<g fill='${c}'><circle cx='14' cy='20' r='2'/><circle cx='70' cy='8' r='1.5'/><circle cx='104' cy='52' r='2.4'/><circle cx='40' cy='76' r='1.8'/><circle cx='86' cy='104' r='2'/></g>`), size: '120px 120px', anim: 'arenaFall 10s linear infinite' }),
  speedlines: c => ({ image: `repeating-conic-gradient(from 0deg at 50% 35%, ${c} 0deg 1.5deg, transparent 1.5deg 9deg)`, size: 'auto', anim: 'arenaPulse 2.4s ease-in-out infinite' }),
  scales: c => ({ image: svgTile(40, 24, `<path d='M0 24 A20 20 0 0 1 40 24 M-20 12 A20 20 0 0 1 20 12 M20 12 A20 20 0 0 1 60 12' fill='none' stroke='${c}' stroke-width='1.5'/>`), size: '40px 24px' }),
  sparkle: c => ({ image: svgTile(120, 120, `<g fill='${c}'><path d='M20 10 L23 20 L33 23 L23 26 L20 36 L17 26 L7 23 L17 20 Z'/><path d='M88 70 L90 77 L97 79 L90 81 L88 88 L86 81 L79 79 L86 77 Z'/><path d='M60 30 L61 34 L65 35 L61 36 L60 40 L59 36 L55 35 L59 34 Z'/></g>`), size: '120px 120px', anim: 'arenaTwinkle 3s ease-in-out infinite' }),
  grid: c => ({ image: `linear-gradient(${c} 1px, transparent 1px), linear-gradient(90deg, ${c} 1px, transparent 1px)`, size: '24px 24px' }),
  wind: c => ({ image: svgTile(160, 80, `<g fill='none' stroke='${c}' stroke-width='2' stroke-linecap='round'><path d='M8 20 Q48 6 88 20 T150 16'/><path d='M30 52 Q70 38 110 52'/><path d='M104 70 Q130 60 156 68'/></g>`), size: '160px 80px', anim: 'arenaWind 8s linear infinite' }),
  honeycomb: c => ({ image: svgTile(36, 20.78, `<path d='M0 10.39 H6 L12 0 H24 L30 10.39 H36 M6 10.39 L12 20.78 H24 L30 10.39' fill='none' stroke='${c}' stroke-width='1.5'/>`), size: '36px 20.78px' }),
  dots: c => ({ image: `radial-gradient(${c} 2.5px, transparent 3px)`, size: '22px 22px', anim: 'arenaPulse 3s ease-in-out infinite' }),
  plates: c => ({ image: svgTile(48, 48, `<rect x='1' y='1' width='46' height='46' fill='none' stroke='${c}' stroke-width='1.5'/><g fill='${c}'><circle cx='6' cy='6' r='1.6'/><circle cx='42' cy='6' r='1.6'/><circle cx='6' cy='42' r='1.6'/><circle cx='42' cy='42' r='1.6'/></g>`), size: '48px 48px' }),
  rays: c => ({ image: `repeating-conic-gradient(from 0deg at 50% 18%, ${c} 0deg 4deg, transparent 4deg 16deg)`, size: 'auto', anim: 'arenaPulse 3.2s ease-in-out infinite' }),
};
// Each opponent's arena: a pattern in their color, over a base tint (the League has its own).
const ARENA_THEMES = {
  brock: { pattern: 'cracks' }, misty: { pattern: 'waves' }, surge: { pattern: 'hazard', strength: 0.07 }, sabrina: { pattern: 'ripples' },
  erika: { pattern: 'petals' }, koga: { pattern: 'haze', strength: 0.16 }, blaine: { pattern: 'embers', strength: 0.3 }, giovanni: { pattern: 'strata' },
  lorelei: { pattern: 'snow', base: '#1B2036', strength: 0.35 }, bruno: { pattern: 'speedlines', base: '#1B2036', strength: 0.08 },
  agatha: { pattern: 'haze', base: '#1B2036', strength: 0.2 }, lance: { pattern: 'scales', base: '#1B2036' },
  gary: { pattern: 'sparkle', base: '#262012', strength: 0.16 }, oak: { pattern: 'grid', base: '#26241F', strength: 0.06 },
  falkner: { pattern: 'wind', strength: 0.16 }, bugsy: { pattern: 'honeycomb', strength: 0.14 }, whitney: { pattern: 'dots', strength: 0.14 },
  morty: { pattern: 'haze', base: '#1E1A26', strength: 0.2 }, chuck: { pattern: 'speedlines', strength: 0.08 }, jasmine: { pattern: 'plates', strength: 0.14 },
  pryce: { pattern: 'snow', strength: 0.32 }, clair: { pattern: 'scales' },
  harrison: { pattern: 'embers', base: '#24170F', strength: 0.3 }, 'gary-oak': { pattern: 'sparkle', base: '#1C1A2A', strength: 0.16 },
  ash: { pattern: 'speedlines', base: '#24120F', strength: 0.08 }, 'oak-johto': { pattern: 'rays', base: '#26221A', strength: 0.08 },
  'rocket-kanto': { pattern: 'sparkle', base: '#1E1014', strength: 0.2 }, 'rocket-johto': { pattern: 'sparkle', base: '#1E1014', strength: 0.2 },
  roxanne: { pattern: 'strata', strength: 0.14 }, brawly: { pattern: 'waves', strength: 0.16 }, wattson: { pattern: 'hazard', strength: 0.07 },
  flannery: { pattern: 'embers', strength: 0.3 }, norman: { pattern: 'grid', strength: 0.08 }, winona: { pattern: 'wind', strength: 0.16 },
  'tate-liza': { pattern: 'ripples', base: '#1E1A26' }, juan: { pattern: 'waves', base: '#0F1C26', strength: 0.2 },
  tabitha: { pattern: 'embers', base: '#26120F', strength: 0.26 }, maxie: { pattern: 'embers', base: '#2A0F0B', strength: 0.36 },
  shelly: { pattern: 'waves', base: '#0F1626', strength: 0.18 }, archie: { pattern: 'waves', base: '#0B1530', strength: 0.26 },
  rayquaza: { pattern: 'rays', base: '#0B1713', strength: 0.1, storm: true }, 'rocket-hoenn': { pattern: 'sparkle', base: '#1E1014', strength: 0.2 },
};
function arenaLayers(leader, boost = 1) {
  const theme = ARENA_THEMES[leader.id] || { pattern: 'grid' };
  const color = opponentColor(leader);
  const p = ARENA_PATTERNS[theme.pattern](hexA(color, Math.min(0.6, (theme.strength || 0.12) * boost)));
  return { theme, color, p };
}

// The arena backdrop behind a gym or League battle: fixed to the screen, purely decorative.
// `intense` (the opponent's last Pokémon) doubles the pattern and adds a pulsing glow; a storm
// arena (Rayquaza) adds driving rain and lightning.
const RAIN_TILE = svgTile(60, 60, `<g stroke='rgba(200,230,255,0.17)' stroke-width='1.2' stroke-linecap='round'><path d='M12 2 L7 18'/><path d='M42 24 L37 40'/><path d='M24 40 L19 56'/><path d='M54 4 L49 20'/></g>`);
function ArenaBackdrop({ leader, intense = false }) {
  const { theme, color, p } = arenaLayers(leader, intense ? 2 : 1);
  return (
    <div aria-hidden="true" data-arena="backdrop" data-intense={intense ? '' : undefined} style={{
      position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
      background: `linear-gradient(180deg, ${hexA(color, intense ? 0.32 : 0.2)} 0%, ${hexA(color, intense ? 0.1 : 0.05)} 38%, transparent 70%), ${theme.base || COLORS.ink}`,
    }}>
      <div className="arena-layer" style={{ position: 'absolute', inset: 0, backgroundImage: p.image, backgroundSize: p.size, animation: p.anim }} />
      {intense && <div className="arena-surge" style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse 95% 60% at 50% 0%, ${hexA(color, 0.3)}, transparent 72%)` }} />}
      {theme.storm && (<>
        <div className="arena-layer" style={{ position: 'absolute', inset: 0, backgroundImage: RAIN_TILE, backgroundSize: '60px 60px', animation: 'arenaRainKf 0.5s linear infinite' }} />
        <div className="storm-flash" style={{ position: 'absolute', inset: 0, background: 'rgba(225,240,255,0.5)' }} />
        <svg className="storm-flash" viewBox="0 0 100 220" style={{ position: 'absolute', right: '10%', top: 0, width: 64, height: 150 }}>
          <path d="M62 0 L34 92 L56 92 L22 220 L80 100 L56 100 L84 0 Z" fill="rgba(240,248,255,0.92)" />
        </svg>
      </>)}
    </div>
  );
}

// A plain ink ball glyph for the THROW BALL button and the bag.
function PokeBallIcon({ size = 18, dim = false }) {
  const c = dim ? COLORS.ash : FX_INK;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}>
      <circle cx="12" cy="12" r="10" fill="none" stroke={c} strokeWidth="2.4" />
      <path d="M2.5 12 H8.6 M15.4 12 H21.5" stroke={c} strokeWidth="2.4" />
      <circle cx="12" cy="12" r="3.2" fill="none" stroke={c} strokeWidth="2.4" />
    </svg>
  );
}

// "& ONIX": the trainer's partner, stamped under their name on a story battle's versus splash.
function DuoPartner({ name, fg }) {
  const f = STORY_FORMS[name];
  const c = f ? TYPE_COLORS[f.types[0]] : COLORS.paper;
  return (
    <div className="vs-pop" style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 2 }}>
      <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontStyle: 'italic', fontSize: 30, lineHeight: 1, color: fg }}>&amp;</span>
      <span style={{ display: 'inline-block', transform: 'skewX(-8deg)', fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 38, lineHeight: 1, color: COLORS.paper, background: FX_INK, padding: '2px 10px 4px', boxShadow: `4px 4px 0 ${c}`, letterSpacing: '0.01em' }}>{name.toUpperCase()}</span>
    </div>
  );
}

// A manga-style split panel before a gym or League battle: the opponent above in their color with
// their badge and taunt, the challenger below, and a big VS between them.
function VersusSplash({ leader, trainers, rosters, onBegin }) {
  const color = opponentColor(leader);
  const fg = readableOn(color);
  const { p } = arenaLayers(leader);
  const kind = opponentKind(leader);
  const johto = regionOf(leader).id === 'johto';
  const doubles = isDoublesOpponent(leader);
  // Story battles bring their own splash text, and pair the trainer with their partner ("BROCK & ONIX").
  const sp = leader.splash || null;
  const title = sp ? sp.title : { gym: leader.id === 'tate-liza' ? 'GYM LEADERS' : 'GYM LEADER', elite: 'ELITE FOUR', champion: 'CHAMPION', professor: 'POKÉMON PROFESSOR', rocket: 'AMBUSH!',
    admin: leader.title && leader.title.toUpperCase(), boss: leader.title && leader.title.toUpperCase(), legend: 'LEGENDARY' }[kind]
    || (kind === 'conference' ? leader.round.toUpperCase() : '');
  const venue = sp ? sp.venue : kind === 'gym' ? `${leader.city} Gym` : kind === 'professor' ? (johto ? 'Bell Tower' : 'Pallet Town')
    : kind === 'conference' ? 'Silver Conference' : kind === 'rocket' ? (leader.ambushAt ? `Road to ${leader.ambushAt.city}` : 'Out of nowhere')
    : leader.place || 'Indigo Plateau';
  const stake = sp ? sp.stake : kind === 'gym' ? `the ${leader.badge}` : kind === 'elite' ? 'the road to the Champion' : kind === 'champion' ? 'the Championship'
    : kind === 'conference' ? (leader.round === 'Final' ? 'the Silver Conference title' : `the ${leader.round.toLowerCase()}`)
    : kind === 'rocket' ? 'your Pokémon' : kind === 'admin' ? `the trail to ${leader.team === 'magma' ? 'Maxie' : 'Archie'}`
    : kind === 'boss' ? GYM_ACES[leader.id].name : kind === 'legend' ? 'the sky' : 'the final battle';
  const leads = doubles ? rosters[1].slice(0, leader.solo ? 1 : 2).map(p => p.name.toUpperCase()).join(' & ') : rosters[1][0].name.toUpperCase();
  const myLeads = doubles ? 2 : 1;
  return (
    <div role="dialog" aria-label={`${leader.name} versus ${trainers[0].name}`} style={{ position: 'fixed', inset: 0, zIndex: 60, background: COLORS.ink, overflowY: 'auto' }}>
      <div style={{ minHeight: '100%', maxWidth: 560, margin: '0 auto', display: 'flex', flexDirection: 'column' }}>
        <div className="vs-slide-r" style={{ position: 'relative', padding: '30px 20px 70px', background: `linear-gradient(160deg, ${color}, ${hexA(color, 0.55)})`, clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 84%)' }}>
          <div aria-hidden="true" style={{ position: 'absolute', inset: 0, backgroundImage: p.image, backgroundSize: p.size, opacity: 0.9 }} />
          <Screentone color={FX_INK} alpha={0.3} fade="to top left" reach={80} />
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 14 }}>
            <BadgeIcon id={leader.id} size={68} label={leader.badge || leader.name} />
            <div style={{ minWidth: 0 }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: 10, fontWeight: 600, letterSpacing: '0.14em', color: fg, opacity: 0.85 }}>{title} · {venue.toUpperCase()}</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 44, lineHeight: 0.95, color: fg, overflowWrap: 'anywhere' }}>{leader.name.toUpperCase()}</div>
              {sp && sp.duo && <DuoPartner name={sp.duo} fg={fg} />}
              <BrushUnderline width={180} opacity={fg === COLORS.ink ? 0.5 : 0.85} />
            </div>
          </div>
          <div style={{ position: 'relative', marginTop: 18, background: COLORS.paper, color: COLORS.ink, borderRadius: 14, padding: '12px 14px', fontFamily: FONT_BODY, fontSize: 15, fontStyle: 'italic', lineHeight: 1.45, boxShadow: '0 4px 0 rgba(0,0,0,0.25)' }}>
            <span aria-hidden="true" style={{ position: 'absolute', top: -7, left: 30, width: 14, height: 14, background: COLORS.paper, transform: 'rotate(45deg)' }} />
            “{leader.taunt}”
          </div>
          <div style={{ position: 'relative', marginTop: 12, fontFamily: FONT_MONO, fontSize: 10, letterSpacing: '0.1em', color: fg, opacity: 0.85 }}>
            {leader.solo ? `ALONE · TWO ATTACKS A TURN` : sp && !sp.duo && rosters[1].length === 1 ? `${leads} · LV ${rosters[1][0].level}` : `LEADS WITH ${leads}`}{doubles ? ' · DOUBLE BATTLE' : ''}
          </div>
        </div>

        <div className="vs-pop" style={{ position: 'relative', zIndex: 2, textAlign: 'center', margin: '-40px 0 -40px' }}>
          <span style={{ display: 'inline-block', transform: 'skewX(-10deg)', fontFamily: FONT_DISPLAY, fontWeight: 900, fontStyle: 'italic', fontSize: 88, lineHeight: 1, color: COLORS.paper, WebkitTextStroke: `3px ${COLORS.ink}`, textShadow: `5px 5px 0 ${color}` }}>VS</span>
        </div>

        <div className="vs-slide-l" style={{ flex: 1, padding: '84px 20px 28px', background: `linear-gradient(200deg, ${hexA(COLORS.jade, 0.45)}, ${COLORS.panel} 70%)`, clipPath: 'polygon(0 12%, 100% 0, 100% 100%, 0 100%)', display: 'flex', flexDirection: 'column', gap: 6 }}>
          <Screentone fade="to bottom right" reach={60} alpha={0.12} z={-1} />
          <div style={{ position: 'relative', fontFamily: FONT_MONO, fontSize: 10, letterSpacing: '0.14em', color: COLORS.jadeBright }}>CHALLENGER · FOR {stake.toUpperCase()}</div>
          <div style={{ position: 'relative', fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 44, lineHeight: 0.95, color: COLORS.paper, overflowWrap: 'anywhere' }}>{trainers[0].name.toUpperCase()}</div>
          <BrushUnderline width={180} opacity={0.7} />
          <div style={{ fontFamily: FONT_MONO, fontSize: 10, letterSpacing: '0.1em', color: COLORS.ash, marginTop: 10 }}>YOUR TEAM</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {rosters[0].map((p, i) => (
              <span key={`${p.name}${i}`} style={{
                fontFamily: FONT_MONO, fontSize: 11, padding: '4px 10px', borderRadius: 20,
                color: COLORS.paper, background: i < myLeads ? hexA(COLORS.jade, 0.55) : 'rgba(255,255,255,0.04)',
                border: `1px solid ${p.earnedAce ? '#D9B54A' : i < myLeads ? COLORS.jadeBright : COLORS.hairline}`,
              }}>
                {p.earnedAce ? '★ ' : ''}{p.name}{p.level ? ` ${p.level}` : ''}{i < myLeads ? ' · LEAD' : ''}
              </span>
            ))}
          </div>
          <button onClick={onBegin} style={{
            marginTop: 'auto', background: COLORS.jade, color: COLORS.paper, border: 'none', borderRadius: 4, padding: '14px',
            fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 20, letterSpacing: '0.06em', cursor: 'pointer',
          }}>
            LET'S BATTLE!
          </button>
        </div>
      </div>
    </div>
  );
}

// The ace's entrance: a skewed banner sweeps across the screen, then clears itself (tap to skip).
function AceBanner({ leader, aceName, onDone }) {
  const skip = useSkipAfter(onDone, 500);
  useEffect(() => {
    const t = setTimeout(onDone, 2000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const color = opponentColor(leader);
  const fg = readableOn(color);
  const lines = ARENA_PATTERNS.speedlines(hexA(fg === COLORS.ink ? '#FFFFFF' : '#000000', 0.25));
  return (
    <div role="status" aria-label={`${leader.name}'s ace, ${aceName}`} onClick={skip} className="ace-fade" style={{ position: 'fixed', inset: 0, zIndex: 55, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', cursor: 'pointer' }}>
      <div className="ace-sweep" style={{ width: '150%', padding: '24px 0', position: 'relative', background: `linear-gradient(90deg, transparent, ${color} 20%, ${color} 80%, transparent)` }}>
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, backgroundImage: lines.image }} />
        <div style={{ position: 'relative', transform: 'skewY(7deg)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
          <BadgeIcon id={leader.id} size={58} label={leader.badge || leader.name} />
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', color: fg }}>{leader.solo ? 'THE LEGENDARY POKÉMON' : `${leader.name.toUpperCase()}'S ${leader.story ? 'PARTNER' : 'ACE'}`}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontStyle: 'italic', fontSize: 46, lineHeight: 1, color: fg }}>{aceName.toUpperCase()}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// One pip per Pokémon on a team: the active one larger and jade, the rest paper, fainted ones an
// empty ring; aces get a gold rim. Driven by the latest revealed beat, so it never spoils a faint.
function TeamPips({ snapshot, align, aceIndices = [] }) {
  if (!snapshot || !snapshot.team) return null;
  const left = snapshot.team.filter(m => !m.fainted).length;
  const count = (
    <span style={{ fontFamily: FONT_MONO, fontSize: 9, color: COLORS.ash, letterSpacing: '0.04em' }}>{left}/{snapshot.team.length}</span>
  );
  return (
    <div aria-label={`${left} of ${snapshot.team.length} Pokémon left`} style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 6, justifyContent: align === 'right' ? 'flex-end' : 'flex-start' }}>
      {align === 'right' && count}
      {snapshot.team.map((m, i) => {
        const active = (snapshot.activeIndices ? snapshot.activeIndices.includes(i) : i === snapshot.activeIndex) && !m.fainted;
        const ace = aceIndices.includes(i);
        const d = active ? 11 : 8;
        return (
          <span key={i} style={{
            width: d, height: d, borderRadius: '50%', boxSizing: 'border-box', display: 'inline-block', flexShrink: 0,
            background: m.fainted ? 'transparent' : active ? COLORS.jadeBright : COLORS.paper,
            border: m.fainted ? `1px solid ${COLORS.ash}` : ace ? '2px solid #D9B54A' : 'none',
            opacity: m.fainted ? 0.5 : active ? 1 : 0.7,
          }} />
        );
      })}
      {align !== 'right' && count}
    </div>
  );
}

// The evolution sequence (about 3.5s, tap to skip): the old name glows in its type color, light rays
// turn and an orb pulses, the old and new names flicker back and forth faster and faster, a white
// flash, then the new name lands with its types, "fully healed" and its actual stat boost. All the
// timing lives in the evo-* CSS keyframes; each element's resting style is its FINAL state, so with
// reduced motion (animations off) it simply shows the result.
// Overlays that appear right after a tap ignore taps for a moment, so a quick double tap on
// CONTINUE doesn't skip them by accident.
function useSkipAfter(onDone, graceMs) {
  const shownAt = useRef(Date.now());
  return () => { if (Date.now() - shownAt.current >= graceMs) onDone(); };
}

function EvolutionOverlay({ evo, onDone }) {
  const skip = useSkipAfter(onDone, 700);
  useEffect(() => {
    const t = setTimeout(onDone, 3600);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const c1 = glowColor(TYPE_COLORS[(evo.fromTypes || [])[0]] || COLORS.jadeBright);
  const c2 = glowColor(TYPE_COLORS[(evo.toTypes || [])[0]] || COLORS.jadeBright);
  const longest = Math.max(evo.from.length, evo.to.length);
  const nameStyle = {
    position: 'absolute', left: 0, right: 0, top: 0, fontFamily: FONT_DISPLAY, fontWeight: 900,
    fontSize: longest > 9 ? 40 : 50, lineHeight: 1.05, letterSpacing: '0.02em', overflowWrap: 'anywhere',
  };
  const sparks = [[-120, -70, 0], [118, -86, 0.08], [-96, 64, 0.16], [104, 58, 0.04], [0, -118, 0.12], [-150, 6, 0.2], [150, -6, 0.1]];
  return (
    <div role="status" aria-label={`${evo.from} evolved into ${evo.to}`} onClick={skip} className="evo-root" style={{
      position: 'fixed', inset: 0, zIndex: 58, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', cursor: 'pointer',
      background: `radial-gradient(circle at 50% 38%, ${hexA(c2, 0.3)}, transparent 62%), #0E0C0A`,
    }}>
      <div aria-hidden="true" className="evo-rays" style={{ position: 'absolute', left: '50%', top: '38%', width: '220vmax', height: '220vmax', marginLeft: '-110vmax', marginTop: '-110vmax', background: `repeating-conic-gradient(from 0deg, ${hexA(c2, 0.22)} 0deg 6deg, transparent 6deg 18deg)` }} />
      <div aria-hidden="true" className="evo-orb" style={{ position: 'absolute', left: '50%', top: '38%', width: 240, height: 240, marginLeft: -120, marginTop: -120, borderRadius: '50%', background: `radial-gradient(circle, #FFFFFF 0%, ${hexA(c2, 0.8)} 30%, ${hexA(c1, 0)} 68%)` }} />
      {sparks.map(([x, y, d], i) => (
        <span key={i} aria-hidden="true" className="evo-spark" style={{ position: 'absolute', left: '50%', top: '38%', width: 18, height: 18, marginLeft: x - 9, marginTop: y - 9, animationDelay: `${d}s`, background: COLORS.paper, clipPath: 'polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%)' }} />
      ))}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 'calc(38% - 118px)', margin: '0 auto', width: '100%', maxWidth: 440, textAlign: 'center', padding: '0 20px', boxSizing: 'border-box' }}>
        <div className="evo-label" style={{ fontFamily: FONT_MONO, fontSize: 11, fontWeight: 600, letterSpacing: '0.3em', color: COLORS.paper }}>✦ EVOLUTION ✦</div>
        {evo.note && <div className="evo-label" style={{ fontFamily: FONT_BODY, fontStyle: 'italic', fontSize: 14, color: COLORS.paper, opacity: 0.85, marginTop: 8 }}>{evo.note}</div>}
        <div style={{ position: 'relative', height: 112, marginTop: 14 }}>
          <div aria-hidden="true" className="evo-old" style={{ ...nameStyle, color: c1, textShadow: '0 0 14px rgba(255,255,255,0.35)' }}>{evo.from.toUpperCase()}</div>
          <div className="evo-new" style={{ ...nameStyle }}>
            <span className="evo-new-pop" style={{ display: 'inline-block', color: COLORS.paper, textShadow: `0 0 22px ${c2}, 0 0 6px #FFFFFF` }}>{evo.to.toUpperCase()}</span>
          </div>
        </div>
        <div className="evo-reveal" style={{ marginTop: 92 }}>
          <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 10, background: 'rgba(14,12,10,0.82)', border: `1px solid ${hexA(c2, 0.6)}`, borderRadius: 14, padding: '12px 18px' }}>
            <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
              {(evo.toTypes || []).map(t => <StampBadge key={t} type={t} size={30} />)}
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 11, fontWeight: 600, letterSpacing: '0.14em', color: COLORS.paper }}>
              FULLY HEALED{evo.mult ? ` · STATS ×${evo.mult}` : ''}
            </div>
            {evo.bloom && (
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: FONT_MONO, fontSize: 9.5, fontWeight: 600, letterSpacing: '0.22em', color: BLOOM_COLOR }}>LATE BLOOMER</div>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 30, lineHeight: 1.05, color: COLORS.paper, marginTop: 2 }}>
                  ATK {evo.bloom.atkFrom} <span style={{ color: BLOOM_COLOR }}>→</span> {evo.bloom.atkTo}
                </div>
              </div>
            )}
          </div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 9, letterSpacing: '0.1em', color: COLORS.ash, marginTop: 16 }}>TAP TO CONTINUE</div>
        </div>
      </div>
      <div aria-hidden="true" className="evo-flash" style={{ position: 'absolute', inset: 0, background: '#FFFFFF', pointerEvents: 'none' }} />
    </div>
  );
}

function AceChip({ label, color, active, disabled, onClick }) {
  const accent = color || COLORS.jadeBright;
  return (
    <button onClick={disabled ? undefined : onClick} disabled={disabled} style={{
      background: active ? accent : 'transparent', color: active ? COLORS.ink : COLORS.paper,
      border: `1px solid ${active ? accent : (color || COLORS.hairline)}`, borderRadius: 20, padding: '6px 12px',
      fontFamily: FONT_MONO, fontSize: 11, fontWeight: 600, cursor: disabled ? 'default' : 'pointer', opacity: disabled ? 0.4 : 1,
    }}>
      {label}
    </button>
  );
}

function CpuThinking({ text }) {
  return (
    <div className="loading-pulse" style={{ fontFamily: FONT_MONO, fontSize: 11, color: COLORS.ash, letterSpacing: '0.1em', textAlign: 'center', padding: '14px 0' }}>
      {text}
    </div>
  );
}

function Leaderboard({ data, onRefresh }) {
  const header = (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 10, marginBottom: 10 }}>
      <div style={{ fontFamily: FONT_MONO, fontSize: 10, color: COLORS.jadeBright, letterSpacing: '0.15em' }}>★ SCOREBOARD ★</div>
      <button onClick={onRefresh} style={{ background: 'none', border: 'none', color: COLORS.ash, fontFamily: FONT_MONO, fontSize: 9, letterSpacing: '0.05em', cursor: 'pointer', textDecoration: 'underline', padding: 0 }}>
        refresh
      </button>
    </div>
  );

  if (data === null) {
    return (
      <div className="loading-pulse" style={{ fontFamily: FONT_MONO, fontSize: 11, color: COLORS.ash, letterSpacing: '0.1em', textAlign: 'center', marginTop: 24 }}>
        LOADING RECORDS
      </div>
    );
  }
  if (!data.persisted && data.records.length === 0) {
    return (
      <div style={{ width: '100%', maxWidth: 400, marginTop: 24, textAlign: 'center' }}>
        {header}
        <div style={{ fontFamily: FONT_BODY, fontSize: 12, color: COLORS.ash }}>
          No battles recorded yet. Play your first match to start the scoreboard.
        </div>
        <div style={{ fontFamily: FONT_MONO, fontSize: 9, color: COLORS.hpMid, marginTop: 8 }}>
          Persistent storage isn't available right now, so records will only last this session.
        </div>
      </div>
    );
  }
  if (data.records.length === 0) {
    return (
      <div style={{ width: '100%', maxWidth: 400, marginTop: 24, textAlign: 'center' }}>
        {header}
        <div style={{ fontFamily: FONT_BODY, fontSize: 12, color: COLORS.ash }}>
          No battles recorded yet. Play your first match to start the scoreboard.
        </div>
      </div>
    );
  }
  return (
    <div style={{ width: '100%', maxWidth: 400, marginTop: 32 }}>
      {header}
      {!data.persisted && (
        <div style={{ fontFamily: FONT_MONO, fontSize: 9, color: COLORS.hpMid, textAlign: 'center', marginBottom: 10 }}>
          Session only \u2014 persistent storage is unavailable, so this won't carry over to a new conversation
        </div>
      )}
      <div style={{ display: 'grid', gridTemplateColumns: '0.3fr 1.5fr 0.9fr 0.6fr 0.7fr', gap: 6, fontFamily: FONT_MONO, fontSize: 9, color: COLORS.ash, padding: '0 8px', marginBottom: 4 }}>
        <div>#</div><div>TRAINER</div><div>W-L-D</div><div>WIN%</div><div>GRADE</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {data.records.slice(0, 20).map((r, i) => {
          const total = r.wins + r.losses + r.draws;
          const winPct = total > 0 ? Math.round((r.wins / total) * 100) : 0;
          const achieved = REGION_IDS.some(id => regionProgress(r, id).tier > 0);
          return (
            <div key={r.displayName + i} style={{
              display: 'grid', gridTemplateColumns: '0.3fr 1.5fr 0.9fr 0.6fr 0.7fr', gap: 6, alignItems: 'center',
              background: COLORS.panel, border: `1px solid ${COLORS.hairline}`, borderRadius: 4, padding: '8px',
              fontFamily: FONT_BODY, fontSize: 12, color: COLORS.paper,
            }}>
              <div style={{ fontFamily: FONT_MONO, color: COLORS.ash, fontSize: 11 }}>{i + 1}</div>
              <div style={{ minWidth: 0, fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.displayName}</div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 11, color: COLORS.ash }}>{r.wins}-{r.losses}-{r.draws}</div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 11, color: COLORS.ash }}>{winPct}%</div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 12, fontWeight: 700, color: COLORS.jadeBright }}>{r.grade}</div>
              {achieved && (
                <div style={{ gridColumn: '2 / -1', marginTop: 2 }}>
                  <AchievementChips record={r} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ===================== SCREENS =====================
function TitleScreen({ onStart, onStartCpu, onStartStory }) {
  const [leaderboard, setLeaderboard] = useState(null);

  const loadLeaderboard = () => {
    setLeaderboard(null);
    fetchLeaderboard()
      .then(result => setLeaderboard(result))
      .catch(e => setLeaderboard({ ok: false, reason: (e && e.message) ? e.message : String(e), records: [] }));
  };

  useEffect(() => {
    let cancelled = false;
    fetchLeaderboard()
      .then(result => { if (!cancelled) setLeaderboard(result); })
      .catch(e => { if (!cancelled) setLeaderboard({ ok: false, reason: (e && e.message) ? e.message : String(e), records: [] }); });
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="min-screen" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '48px 24px 40px' }}>
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 48, color: COLORS.paper, lineHeight: 0.95 }}>
          THE DRAFT
        </div>
        <div style={{ fontFamily: FONT_MONO, fontSize: 11, color: COLORS.jadeBright, marginTop: 10, letterSpacing: '0.15em' }}>
          A NEW POKÉMON ROSTER, EVERY GAME
        </div>
      </div>

      <div style={{ width: '100%', maxWidth: 300, display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 32 }}>
        <button
          onClick={onStart}
          style={{
            background: COLORS.jade, color: COLORS.paper, border: 'none', borderRadius: 4,
            padding: '14px 24px', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 20, letterSpacing: '0.05em', cursor: 'pointer',
          }}
        >
          2-PLAYER DRAFT
        </button>
        <button
          onClick={onStartCpu}
          style={{
            background: COLORS.panel, color: COLORS.paper, border: `1px solid ${COLORS.jadeBright}`, borderRadius: 4,
            padding: '12px 24px', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
          }}
        >
          <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 20, letterSpacing: '0.05em' }}>VS COMPUTER</span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 9, color: COLORS.jadeBright, letterSpacing: '0.12em' }}>GYM CHALLENGE · KANTO, JOHTO &amp; HOENN</span>
        </button>
        <button
          onClick={onStartStory}
          style={{
            background: COLORS.panel, color: COLORS.paper, border: `1px solid ${BLOOM_COLOR}`, borderRadius: 4,
            padding: '12px 24px', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
          }}
        >
          <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 20, letterSpacing: '0.05em' }}>STORY MODE</span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 9, color: BLOOM_COLOR, letterSpacing: '0.12em' }}>YOUR PARTNER · KANTO, JOHTO &amp; HOENN</span>
        </button>
      </div>

      <Leaderboard data={leaderboard} onRefresh={loadLeaderboard} />
    </div>
  );
}

function SetupScreen({ onStart, onBack }) {
  const [name1, setName1] = useState('');
  const [name2, setName2] = useState('');
  const [doubles, setDoubles] = useState(false);

  return (
    <div className="min-screen" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24, position: 'relative' }}>
      <button onClick={onBack} style={{ position: 'absolute', top: 24, left: 24, background: 'none', border: 'none', color: COLORS.ash, fontFamily: FONT_MONO, fontSize: 10, letterSpacing: '0.1em', cursor: 'pointer', padding: 0 }}>
        &larr; BACK
      </button>
      <div style={{ textAlign: 'center', marginBottom: 40 }}>
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 32, color: COLORS.paper, lineHeight: 0.95 }}>
          WHO'S PLAYING?
        </div>
      </div>
      <div style={{ width: '100%', maxWidth: 340, display: 'flex', flexDirection: 'column', gap: 20 }}>
        <TrainerInput label="Trainer 1" value={name1} onChange={setName1} />
        <TrainerInput label="Trainer 2" value={name2} onChange={setName2} />
        <ToggleOption label="2v2 doubles" desc={`Draft four each and battle two at a time. Same-type moves together make Synergy (×${SYNERGY_MULT})`} checked={doubles} onChange={setDoubles} />
        <button
          onClick={() => onStart([name1, name2], doubles)}
          style={{
            marginTop: 8, background: COLORS.jade, color: COLORS.paper, border: 'none', borderRadius: 4,
            padding: '14px', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 18, letterSpacing: '0.05em', cursor: 'pointer',
          }}
        >
          START DRAFT
        </button>
      </div>
    </div>
  );
}

function VsSetupScreen({ onContinue, onBack }) {
  const [name, setName] = useState('');
  return (
    <div className="min-screen" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24, position: 'relative' }}>
      <button onClick={onBack} style={{ position: 'absolute', top: 24, left: 24, background: 'none', border: 'none', color: COLORS.ash, fontFamily: FONT_MONO, fontSize: 10, letterSpacing: '0.1em', cursor: 'pointer', padding: 0 }}>
        &larr; BACK
      </button>
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 32, color: COLORS.paper, lineHeight: 0.95 }}>
          GYM CHALLENGE
        </div>
        <div style={{ fontFamily: FONT_MONO, fontSize: 10, color: COLORS.jadeBright, marginTop: 10, letterSpacing: '0.12em' }}>
          KANTO, JOHTO &amp; HOENN · 24 BADGES
        </div>
      </div>
      <div style={{ width: '100%', maxWidth: 340, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <TrainerInput label="Your name" value={name} onChange={setName} />
        <div style={{ fontFamily: FONT_BODY, fontSize: 12, color: COLORS.ash, lineHeight: 1.5 }}>
          Use the same name every time to keep your badges. Leave it blank to practice as a guest: every gym is open, but nothing is saved.
        </div>
        <button
          onClick={() => onContinue(name)}
          style={{
            marginTop: 6, background: COLORS.jade, color: COLORS.paper, border: 'none', borderRadius: 4,
            padding: '14px', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 18, letterSpacing: '0.05em', cursor: 'pointer',
          }}
        >
          TO THE GYMS
        </button>
      </div>
    </div>
  );
}

// What the opponent brings, for the team screen: how many, from where, and the battle format.
function opponentTeamText(o) {
  const kind = opponentKind(o), n = gymTeamSize(o), sigs = gymSignatures(o.id).length;
  const doublesNote = isDoublesOpponent(o) ? ' Double battle: two on the field per side.' : '';
  if (kind === 'rocket') return `Team Rocket fields five against your six: two they swiped from the pool, Jessie's and James's own Pokémon, and Meowth.${doublesNote}`;
  if (kind === 'legend') return `Rayquaza fights alone: one Pokémon with ${GYM_ACES[o.id].stats.hp} HP against your six, and it attacks twice every turn. Two of yours are on the field at a time. Everyone drafts fully evolved Pokémon here.`;
  const words = ['no', 'one', 'two', 'three', 'four', 'five', 'six'];
  const poss = kind === 'gym' ? 'their' : o.poss;
  const own = kind === 'gym' ? (sigs === 1 ? 'gym exclusive' : 'gym exclusives') : `of ${o.poss} own`;
  const body = sigs === 0 ? `two drafted, plus ${poss} ace` : `two drafted, ${words[sigs]} ${own}, and ${poss} ace`;
  const verb = o.id === 'tate-liza' ? 'field' : 'fields';
  return `${o.name} ${verb} ${n === 6 ? 'a full six' : `${words[n]} Pokémon`} against your six: ${body}.${kind === 'gym' ? '' : ' Everyone drafts fully evolved Pokémon here.'}${doublesNote}`;
}

// The gym menu: badge case, the eight gyms (opening one at a time for a named trainer), then the
// Pokémon League -- each part of which stays hidden until it's earned -- the selected opponent's
// details, and which earned aces (one, or up to three against Professor Oak) to bring along.
function OpponentRow({ o, label, sub, tag, open, beaten, selected, disabled, onSelect }) {
  return (
    <button disabled={disabled} onClick={onSelect} style={{
      display: 'grid', gridTemplateColumns: '22px 1fr auto', alignItems: 'center', gap: 8, textAlign: 'left',
      background: selected ? '#33413C' : COLORS.panel, color: COLORS.paper,
      border: `${selected ? 2 : 1}px solid ${selected ? COLORS.jadeBright : COLORS.hairline}`,
      borderRadius: 4, padding: selected ? '6px 9px' : '7px 10px', cursor: disabled ? 'default' : 'pointer', opacity: open ? 1 : 0.45,
    }}>
      <div style={{ fontFamily: FONT_MONO, fontSize: 10, color: COLORS.ash }}>{label}</div>
      <div style={{ minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 16 }}>{o.name}</span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 9, color: opponentColor(o), letterSpacing: '0.06em' }}>{tag}</span>
        </div>
        <div style={{ fontFamily: FONT_MONO, fontSize: 9, color: COLORS.ash, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{sub}</div>
      </div>
      <div style={{ fontFamily: FONT_MONO, fontSize: 9, letterSpacing: '0.08em', color: beaten ? COLORS.jadeBright : open ? COLORS.paper : COLORS.ash }}>
        {beaten ? '✓ WON' : open ? 'OPEN' : 'LOCKED'}
      </div>
    </button>
  );
}

// The Silver Conference's Victory Tournament, drawn as a three-round bracket. A round's matchups appear
// once the challenger reaches it, and the other results in that round appear once they've won theirs.
function bracketName(slot, challengerName) {
  if (slot === 'you') return challengerName;
  const o = getLeader(slot);
  return o ? o.name : slot;
}
function SilverBracket({ challengerName, league }) {
  const reached = SILVER_CONFERENCE.filter(o => o.kind === 'conference' && league.includes(o.id)).length;
  const youColor = COLORS.jadeBright;
  const box = (m, r, k) => {
    const shown = r <= reached;
    const done = r < reached;
    const isYours = m[0] === 'you';
    const winner = isYours ? (done ? 'you' : null) : (done ? m[2] || m[0] : null);
    const next = isYours && r === reached;
    return (
      <div key={k} style={{
        boxSizing: 'border-box', borderRadius: 4, padding: '3px 6px', minWidth: 0,
        background: next ? hexA(COLORS.jade, 0.25) : COLORS.panel,
        border: `1px solid ${next ? youColor : COLORS.hairline}`,
      }}>
        {m.slice(0, 2).map((slot, i) => {
          const name = shown ? bracketName(slot, challengerName) : '?';
          const won = winner === slot, lost = winner && !won;
          return (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 3, fontFamily: FONT_BODY, fontSize: 10.5, lineHeight: '16px',
              color: slot === 'you' && shown ? youColor : lost ? COLORS.ash : COLORS.paper, fontWeight: won || (slot === 'you' && shown) ? 600 : 400,
              textDecoration: lost ? 'line-through' : 'none', opacity: lost ? 0.6 : 1,
            }}>
              <span style={{ minWidth: 0, flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{name}</span>
              {won && <span style={{ fontFamily: FONT_MONO, fontSize: 8, color: youColor }}>✓</span>}
            </div>
          );
        })}
      </div>
    );
  };
  return (
    <div style={{ background: COLORS.panel, border: `1px solid ${COLORS.hairline}`, borderRadius: 4, padding: '10px 8px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 6 }}>
        {SILVER_BRACKET.map((round, r) => (
          <div key={round.label} style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 8, letterSpacing: '0.12em', color: COLORS.ash, textAlign: 'center', marginBottom: 5 }}>{round.label}</div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-around', gap: 5 }}>
              {round.matches.map((m, k) => box(m, r, k))}
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 8, textAlign: 'center', fontFamily: FONT_MONO, fontSize: 9, letterSpacing: '0.1em', color: reached >= 3 ? '#D9B54A' : COLORS.ash }}>
        {reached >= 3 ? `★ CHAMPION: ${challengerName.toUpperCase()} ★` : 'CHAMPION: ?'}
      </div>
    </div>
  );
}

// Hoenn's endgame as a map: Team Magma's track and Team Aqua's track side by side, each admin then
// boss, converging on the Sky Pillar. Steps you've beaten are ticked; the next ones glow.
function HoennPath({ league }) {
  const step = (o, open) => {
    const done = league.includes(o.id);
    return (
      <div key={o.id} style={{
        boxSizing: 'border-box', borderRadius: 4, padding: '4px 6px', minWidth: 0, textAlign: 'center',
        background: !done && open ? hexA(o.color, 0.22) : COLORS.panel,
        border: `1px solid ${done || open ? o.color : COLORS.hairline}`, opacity: done || open ? 1 : 0.55,
      }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 11, fontWeight: 600, color: COLORS.paper, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {o.name}{done && <span style={{ fontFamily: FONT_MONO, fontSize: 8, color: COLORS.jadeBright }}> ✓</span>}
        </div>
        <div style={{ fontFamily: FONT_MONO, fontSize: 7.5, letterSpacing: '0.08em', color: COLORS.ash }}>
          {o.kind === 'boss' ? GYM_ACES[o.id].name.toUpperCase() : o.kind === 'admin' ? 'ADMIN' : 'NO TRAINER'}
        </div>
      </div>
    );
  };
  const track = (team, label, color) => {
    const [admin, boss] = HOENN_PATH.filter(o => o.team === team);
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 8, letterSpacing: '0.12em', color, textAlign: 'center' }}>{label}</div>
        {step(admin, true)}
        <div style={{ textAlign: 'center', fontSize: 9, color: COLORS.ash, lineHeight: 1 }}>↓</div>
        {step(boss, league.includes(admin.id))}
      </div>
    );
  };
  const ray = HOENN_PATH.find(o => o.kind === 'legend');
  const bothBosses = league.includes('maxie') && league.includes('archie');
  return (
    <div style={{ background: COLORS.panel, border: `1px solid ${COLORS.hairline}`, borderRadius: 4, padding: '10px 8px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
        {track('magma', 'TEAM MAGMA', '#E2705E')}
        {track('aqua', 'TEAM AQUA', '#6FA3E6')}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', margin: '2px 0', color: COLORS.ash, fontSize: 9, lineHeight: 1, textAlign: 'center' }}>
        <span>↘</span><span>↙</span>
      </div>
      <div style={{ width: '55%', margin: '0 auto' }}>{step(ray, bothBosses)}</div>
      <div style={{ marginTop: 8, textAlign: 'center', fontFamily: FONT_MONO, fontSize: 9, letterSpacing: '0.1em', color: league.includes('rayquaza') ? '#D9B54A' : COLORS.ash }}>
        {league.includes('rayquaza') ? '★ THE SKY IS CALM ★' : 'SKY PILLAR · BEAT BOTH BOSSES TO CLIMB IT'}
      </div>
    </div>
  );
}

function RegionTabs({ region, onRegion, counts, progress }) {
  return (
    <div role="tablist" aria-label="Region" style={{ display: 'grid', gridTemplateColumns: `repeat(${REGION_IDS.length}, minmax(0, 1fr))`, gap: 6, marginTop: 14 }}>
      {REGION_IDS.map(id => {
        const active = id === region;
        return (
          <button key={id} role="tab" aria-selected={active} onClick={() => onRegion(id)} style={{
            background: active ? '#33413C' : COLORS.panel, color: active ? COLORS.paper : COLORS.ash,
            border: `${active ? 2 : 1}px solid ${active ? COLORS.jadeBright : COLORS.hairline}`, borderRadius: 4,
            padding: active ? '7px 4px' : '8px 5px', cursor: 'pointer', display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 5, minWidth: 0,
          }}>
            {progress && <span style={{ alignSelf: 'center' }}><RegionEmblem progress={progress[id]} size={18} /></span>}
            <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 16, letterSpacing: '0.03em' }}>{REGIONS[id].name.toUpperCase()}</span>
            {counts && <span style={{ fontFamily: FONT_MONO, fontSize: 9, color: active ? COLORS.jadeBright : COLORS.ash }}>{counts[id]}/8</span>}
          </button>
        );
      })}
    </div>
  );
}

function GymHubScreen({ challenger, region, onRegion, onChallenge, onBack }) {
  const isGuest = challenger.isGuest;
  const [progress, setProgress] = useState(isGuest ? { badges: [], league: [], rocket: [] } : null);
  const [selectedId, setSelectedId] = useState(null);
  const [aceIds, setAceIds] = useState([]);

  useEffect(() => {
    if (isGuest) return undefined;
    let cancelled = false;
    const merge = (r) => ({
      badges: sortBadges([...(Array.isArray(r.badges) ? r.badges : []), ...(challenger.badges || [])]),
      league: sortLeague([...(Array.isArray(r.league) ? r.league : []), ...(challenger.league || [])]),
      rocket: REGION_IDS.filter(id => [...(Array.isArray(r.rocket) ? r.rocket : []), ...(challenger.rocket || [])].includes(id)),
    });
    getTrainerRecord(challenger.name)
      .then(r => { if (!cancelled) setProgress(merge(r)); })
      .catch(() => { if (!cancelled) setProgress(merge({})); });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const R = REGIONS[region];
  const ready = progress !== null;
  const earned = ready ? progress.badges : [];
  const league = ready ? progress.league : [];
  const rocketWon = ready && progress.rocket.includes(region);
  const leagueShown = R.league.filter(o => isLeagueVisible(o, earned, league, isGuest));
  const isGym = (o) => opponentKind(o) === 'gym';
  const isOpen = (o) => (isGym(o) ? isGymUnlocked(o, earned, isGuest) : isLeagueUnlocked(o, earned, league, isGuest));
  const isBeaten = (o) => (isGym(o) ? earned.includes(o.id) : league.includes(o.id));
  const shown = [...R.gyms, ...leagueShown];
  const next = shown.find(o => isOpen(o) && !isBeaten(o));
  const activeId = selectedId && shown.some(o => o.id === selectedId) ? selectedId : (next || shown[shown.length - 1]).id;
  const leader = getLeader(activeId);
  const unlocked = isOpen(leader);
  const maxAces = opponentMaxAces(leader);
  const aceChoices = isGuest ? [] : availableAceIds(region, earned, league);
  const chosen = aceIds.filter(id => id !== activeId && aceChoices.includes(id)).slice(0, maxAces);
  const toggleAce = (id) => {
    if (chosen.includes(id)) setAceIds(chosen.filter(x => x !== id));
    else if (maxAces === 1) setAceIds([id]);
    else if (chosen.length < maxAces) setAceIds([...chosen, id]);
  };
  const counts = Object.fromEntries(REGION_IDS.map(id => [id, REGIONS[id].gyms.filter(l => earned.includes(l.id)).length]));
  const title = leagueTitle({ league }, region);
  const leagueRowInfo = (o) => {
    if (o.kind === 'elite') return { label: `E${ELITE_FOUR_IDS.indexOf(o.id) + 1}`, tag: o.type.toUpperCase(), sub: 'Elite Four · Indigo Plateau' };
    if (o.kind === 'champion') return { label: '★', tag: 'CHAMPION', sub: 'Pokémon League Champion · Indigo Plateau' };
    if (o.kind === 'conference') return { label: { Quarterfinal: 'QF', Semifinal: 'SF', Final: 'F' }[o.round], tag: o.round.toUpperCase(), sub: SILVER_PATHS[o.id] };
    if (o.kind === 'admin') return { label: o.team === 'magma' ? 'M1' : 'A1', tag: o.team === 'magma' ? 'MAGMA ADMIN' : 'AQUA ADMIN', sub: `${o.title} · ${o.place}` };
    if (o.kind === 'boss') return { label: o.team === 'magma' ? 'M2' : 'A2', tag: `${GYM_ACES[o.id].name.toUpperCase()}`, sub: `${o.title} · ${o.place}` };
    if (o.kind === 'legend') return { label: '✦', tag: 'FINAL BATTLE', sub: 'Six against one · Sky Pillar' };
    if (region === 'johto') return { label: '✦', tag: 'FINAL BATTLE', sub: 'Bell Tower · Ecruteak City' };
    return { label: '✦', tag: 'FINAL BATTLE', sub: 'Professor Oak’s Lab · Pallet Town' };
  };
  // Partners carried over from other regions' Halls of Fame (Mew from Kanto, Ho-Oh from Johto).
  const partnerIds = R.partnersFrom || [];
  const partnerFromText = (id) => `${GYM_ACES[id].name} from ${regionOf(getLeader(id)).name}`;
  const partnerSource = (id) => (opponentKind(getLeader(id)) === 'legend' ? 'the Sky Pillar' : `${regionOf(getLeader(id)).name}'s Hall of Fame`);
  const special = (id) => partnerIds.includes(id) || (R.leagueAces || []).includes(id);
  const aceLabel = (id) => (special(id) ? `${GYM_ACES[id].name} ✦` : GYM_ACES[id].name);
  const aceNote = chosen.length > 0
    ? `${chosen.map(id => GYM_ACES[id].name).join(', ')} ${chosen.length === 1 ? 'takes one' : `take ${chosen.length}`} of your six slots, so you'll draft ${GYM_CHALLENGER_TEAM_SIZE - chosen.length}.`
    : maxAces > 1 ? `${opponentKind(leader) === 'legend' ? 'At the Sky Pillar you' : 'Professor Oak lets you'} bring up to three of your aces. Each one takes one of your six slots.`
    : (isGym(leader) && earned.includes(activeId)) ? `${leader.name}'s own ace can't be brought to ${leader.name}'s gym.`
    : 'Bringing an ace means drafting five instead of six.';

  return (
    <div className="min-screen" style={{ maxWidth: 460, margin: '0 auto', padding: '20px 16px 0', display: 'flex', flexDirection: 'column', boxSizing: 'border-box' }}>
      <button onClick={onBack} style={{ alignSelf: 'flex-start', background: 'none', border: 'none', color: COLORS.ash, fontFamily: FONT_MONO, fontSize: 10, letterSpacing: '0.1em', cursor: 'pointer', padding: 0, marginBottom: 14 }}>
        &larr; HOME
      </button>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 30, color: COLORS.paper, lineHeight: 1 }}>GYM CHALLENGE</div>
      <div style={{ fontFamily: FONT_MONO, fontSize: 10, color: isGuest ? COLORS.hpMid : COLORS.jadeBright, letterSpacing: '0.1em', marginTop: 6 }}>
        {isGuest ? 'GUEST · PRACTICE MODE · NOTHING IS SAVED' : `${challenger.name.toUpperCase()} · ${ready ? counts[region] : '–'}/8 ${R.name.toUpperCase()} BADGES${title ? ` · ${title}` : ''}`}
      </div>
      <RegionTabs region={region} onRegion={(id) => { setSelectedId(null); setAceIds([]); onRegion(id); }} counts={ready && !isGuest ? counts : null}
        progress={ready && !isGuest ? Object.fromEntries(REGION_IDS.map(id => [id, regionProgress({ badges: earned, league }, id)])) : null} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 2, margin: '10px 0 14px', padding: '10px 6px', background: COLORS.panel, border: `1px solid ${COLORS.hairline}`, borderRadius: 4 }}>
        {R.gyms.map(l => (
          <div key={l.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, minWidth: 0 }}>
            <BadgeMedallion leader={l} earned={earned.includes(l.id)} size={34} />
            <div style={{ fontFamily: FONT_MONO, fontSize: 7, color: earned.includes(l.id) ? COLORS.paper : COLORS.ash, letterSpacing: '0.02em' }}>
              {l.badge.split(' ')[0].toUpperCase()}
            </div>
          </div>
        ))}
      </div>

      {rocketWon && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12, padding: '8px 12px', background: hexA(TEAM_ROCKET[0].color, 0.16), border: `1px solid ${hexA(TEAM_ROCKET[0].color, 0.7)}`, borderRadius: 4 }}>
          <BadgeIcon id={R.rocket} size={26} label="Team Rocket" />
          <div style={{ fontFamily: FONT_MONO, fontSize: 9.5, color: COLORS.paper, letterSpacing: '0.04em', lineHeight: 1.45 }}>
            TEAM ROCKET BEATEN · +{ROCKET_BONUS_PCT}% TO EVERY STAT ON YOUR TEAM IN {R.name.toUpperCase()}
          </div>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {R.gyms.map((l, i) => (
          <OpponentRow key={l.id} o={l} label={String(i + 1)} tag={l.type.toUpperCase()} sub={`${l.city} · ${l.badge}`}
            open={isOpen(l)} beaten={isBeaten(l)} selected={l.id === activeId} disabled={!isOpen(l) || !ready} onSelect={() => setSelectedId(l.id)} />
        ))}
      </div>

      {leagueShown.length > 0 && (
        <>
          <div style={{ fontFamily: FONT_MONO, fontSize: 10, color: '#D9B54A', letterSpacing: '0.15em', margin: '18px 0 8px', textAlign: 'center' }}>
            ★ {R.leagueName} ★
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 12, color: COLORS.ash, textAlign: 'center', margin: '-2px 0 8px' }}>
            {region === 'johto' ? 'The Victory Tournament. Drafts use fully evolved Pokémon.'
              : region === 'hoenn' ? 'Take on Magma and Aqua in either order. Drafts use fully evolved Pokémon.'
              : 'League drafts use fully evolved Pokémon.'}
          </div>
          {region === 'johto' && (
            <div style={{ marginBottom: 8 }}>
              <SilverBracket challengerName={challenger.name} league={league} />
            </div>
          )}
          {region === 'hoenn' && (
            <div style={{ marginBottom: 8 }}>
              <HoennPath league={league} />
            </div>
          )}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {leagueShown.map(o => {
              const info = leagueRowInfo(o);
              return (
                <OpponentRow key={o.id} o={o} label={info.label} tag={info.tag} sub={info.sub}
                  open={isOpen(o)} beaten={isBeaten(o)} selected={o.id === activeId} disabled={!isOpen(o) || !ready} onSelect={() => setSelectedId(o.id)} />
              );
            })}
          </div>
        </>
      )}

      <div style={{ marginTop: 12, padding: '12px 14px', background: COLORS.panel, border: `1px solid ${opponentColor(leader)}`, borderRadius: 4 }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 13, fontStyle: 'italic', color: COLORS.paper, lineHeight: 1.45 }}>
          “{leader.taunt}” <span style={{ fontStyle: 'normal', color: COLORS.ash }}>— {leader.name}</span>
        </div>
        <div style={{ fontFamily: FONT_MONO, fontSize: 9, color: COLORS.ash, marginTop: 8, letterSpacing: '0.05em' }}>
          {leader.solo ? 'ONE POKÉMON · ACTS TWICE A TURN · DOUBLE BATTLE' : `ACE: ${GYM_ACES[leader.id].name.toUpperCase()} · FIELDS ${['', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX'][gymTeamSize(leader)]} POKÉMON${isDoublesOpponent(leader) ? ' · 2V2' : ''}`}{leader.trainedPct > 0 ? ` · ${trainingTag(leader)} +${leader.trainedPct}%` : ''}
        </div>
      </div>

      {!isGuest && ready && (
        <div style={{ marginTop: 14 }}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 10, color: COLORS.ash, letterSpacing: '0.1em', marginBottom: 8 }}>
            {maxAces > 1 ? `BRING UP TO ${maxAces} ACES` : 'BRING AN ACE'}
          </div>
          {aceChoices.length === 0 ? (
            <div style={{ fontFamily: FONT_BODY, fontSize: 12, color: COLORS.ash, lineHeight: 1.5 }}>
              Beat a Gym Leader to earn their badge and their ace. You can bring one ace into any {R.name} battle.
              {R.leagueAces ? ' Beat Maxie or Archie and their legendary joins your Hoenn aces too.' : ''}
              {` Finish another region and its partner joins your ${R.name} aces too: ${partnerIds.map(partnerFromText).join(', ')}.`}
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                <AceChip label="None" active={chosen.length === 0} onClick={() => setAceIds([])} />
                {aceChoices.map(id => (
                  <AceChip key={id} label={aceLabel(id)} color={opponentColor(getLeader(id))} active={chosen.includes(id)}
                    disabled={id === activeId || (!chosen.includes(id) && maxAces > 1 && chosen.length >= maxAces)} onClick={() => toggleAce(id)} />
                ))}
              </div>
              <div style={{ fontFamily: FONT_BODY, fontSize: 11, color: COLORS.ash, marginTop: 8, lineHeight: 1.45 }}>{aceNote}</div>
              {partnerIds.some(id => aceChoices.includes(id)) && (
                <div style={{ fontFamily: FONT_BODY, fontSize: 11, color: COLORS.ash, marginTop: 4, lineHeight: 1.45 }}>
                  {partnerIds.filter(id => aceChoices.includes(id)).map(id => `✦ ${GYM_ACES[id].name} is your partner from ${partnerSource(id)}.`).join(' ')}
                </div>
              )}
              {aceChoices.some(id => (R.leagueAces || []).includes(id)) && (
                <div style={{ fontFamily: FONT_BODY, fontSize: 11, color: COLORS.ash, marginTop: 4, lineHeight: 1.45 }}>✦ Legendary partners earned from {R.leagueAces.filter(id => aceChoices.includes(id)).map(id => getLeader(id).name).join(' and ')}.</div>
              )}
            </>
          )}
        </div>
      )}

      <div style={{ position: 'sticky', bottom: 0, background: COLORS.ink, padding: '14px 0 20px', marginTop: 'auto' }}>
        <button
          disabled={!ready || !unlocked}
          onClick={() => onChallenge(activeId, chosen, rocketWon)}
          style={{
            width: '100%', background: COLORS.jade, color: COLORS.paper, border: 'none', borderRadius: 4, padding: '14px',
            fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 18, letterSpacing: '0.05em', cursor: ready && unlocked ? 'pointer' : 'default',
            opacity: ready && unlocked ? 1 : 0.5,
          }}
        >
          {ready ? `CHALLENGE ${challengeLabel(leader)}` : 'LOADING BADGES…'}
        </button>
      </div>
    </div>
  );
}

function DraftScreen({ trainers, pool, rosters, pickOrder, pickIndex, onPick, onReset, cpuSide = null, backLabel = 'NEW DRAFT', leader = null }) {
  const [selected, setSelected] = useState(null);
  const currentIdx = pickOrder[pickIndex];
  const cpuTurn = cpuSide !== null && currentIdx === cpuSide;
  const colors = draftColors(leader);
  const accent = colors[currentIdx];
  const showSheet = !!selected && !cpuTurn;
  const slotsFor = i => rosters[i].length + pickOrder.slice(pickIndex).filter(s => s === i).length;
  // The pool is always shown strongest attack first (ties alphabetical). Display order only.
  const ordered = [...pool].sort((a, b) => b.stats.atk - a.stats.atk || a.name.localeCompare(b.name));

  const confirmPick = () => {
    if (!selected) return;
    onPick(selected);
    setSelected(null);
  };

  return (
    <div className="screen-fit" style={{ display: 'flex', flexDirection: 'column', maxWidth: 720, margin: '0 auto', overflow: 'hidden', position: 'relative' }}>
      <div style={{ flexShrink: 0, background: COLORS.ink, padding: '12px 16px 9px', borderBottom: `1px solid ${COLORS.hairline}` }}>
        <button onClick={onReset} style={{ background: 'none', border: 'none', color: COLORS.ash, fontFamily: FONT_MONO, fontSize: 10, letterSpacing: '0.1em', cursor: 'pointer', padding: 0, marginBottom: 4 }}>
          &larr; {backLabel}
        </button>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
          {trainers.map((t, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: i === 1 ? 'row-reverse' : 'row', alignItems: 'center', gap: 7, minWidth: 0, opacity: currentIdx === i ? 1 : 0.45, transition: 'opacity 0.2s ease' }}>
              {currentIdx === i && <span style={{ width: 9, height: 9, borderRadius: '50%', background: colors[i], display: 'inline-block', flexShrink: 0 }} />}
              <div style={{ textAlign: i === 1 ? 'right' : 'left', minWidth: 0 }}>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 24, color: colors[i], lineHeight: 1.1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.name}</div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 9, color: COLORS.ash }}>{t.style.name.toUpperCase()}</div>
              </div>
            </div>
          ))}
        </div>
        <div aria-hidden="true" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 5, height: 12, marginTop: 6 }}>
          {pickOrder.map((side, i) => {
            const c = colors[side];
            const done = i < pickIndex, now = i === pickIndex;
            return (
              <span key={i} data-pip={done ? 'done' : now ? 'now' : 'next'} style={{
                flex: '0 1 20px', minWidth: 8, height: now ? 8 : 5, borderRadius: 3, boxSizing: 'border-box',
                background: done || now ? c : 'transparent', border: done || now ? 'none' : `1.5px solid ${hexA(c, 0.65)}`,
                opacity: done ? 0.7 : 1, boxShadow: now ? `0 0 0 2px ${COLORS.ink}, 0 0 0 3px ${c}` : 'none',
              }} />
            );
          })}
        </div>
        <div style={{ textAlign: 'center', fontFamily: FONT_MONO, fontSize: 11, color: accent, letterSpacing: '0.15em', marginTop: 5 }}>
          {cpuTurn
            ? <span className="loading-pulse">{trainers[currentIdx].name.toUpperCase()} IS CHOOSING…</span>
            : <>PICK {pickIndex + 1} / {pickOrder.length} — {trainers[currentIdx].name.toUpperCase()}'S TURN</>}
        </div>
      </div>

      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', padding: '10px 16px 0', paddingBottom: 'max(10px, env(safe-area-inset-bottom))' }}>
        <div style={{ flexShrink: 0, display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 9 }}>
          {rosters.map((roster, i) => (
            <TeamTray key={i} roster={roster} slots={slotsFor(i)} accent={colors[i]} nextSlot={currentIdx === i ? roster.length : -1} />
          ))}
        </div>

        <div style={{ flexShrink: 0, display: 'flex', justifyContent: 'space-between', fontFamily: FONT_MONO, fontSize: 10, color: COLORS.ash, letterSpacing: '0.1em', marginBottom: 7, borderBottom: `1px solid ${COLORS.hairline}`, paddingBottom: 5 }}>
          <span>{leader && opponentKind(leader) !== 'gym' ? 'FULLY EVOLVED' : 'THE POOL'} — {pool.length} LEFT</span>
          <span>BY ATTACK &#9660;</span>
        </div>
        <div style={{ flex: 1, minHeight: 0, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gridAutoRows: 'minmax(0, 1fr)', gap: 6, overflow: 'hidden' }}>
          {ordered.map(p => (
            <PoolCard
              key={p.name}
              pokemon={p}
              accent={accent}
              selected={selected?.name === p.name}
              dimmed={(showSheet && selected.name !== p.name) || (p.partnerOf !== undefined && p.partnerOf !== currentIdx)}
              onClick={() => { if (!cpuTurn && (p.partnerOf === undefined || p.partnerOf === currentIdx)) setSelected(prev => (prev?.name === p.name ? null : p)); }}
            />
          ))}
        </div>
      </div>

      {showSheet && (
        <ScoutingSheet
          pokemon={selected}
          accent={accent}
          pickerName={trainers[currentIdx].name}
          opponentName={trainers[1 - currentIdx].name}
          opponentRoster={rosters[1 - currentIdx]}
          onCancel={() => setSelected(null)}
          onDraft={confirmPick}
        />
      )}
    </div>
  );
}

function ReviewScreen({ trainers, rosters, onBattle, onReset, gym = null, backLabel = 'NEW DRAFT', doubles = false }) {
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [quickBattle, setQuickBattle] = useState(false);
  const [musicOn, setMusicOn] = useState(BattleMusic.isEnabled());
  // Two-player only: each trainer picks who leads (or, in 2v2, the opening pair) by tapping. The
  // rest follow in draft order. Tapping a lead frees its spot; tapping another fills it, or, with
  // every spot taken, replaces the earliest pick.
  const leadCount = doubles ? 2 : 1;
  const [leads, setLeads] = useState(() => rosters.map(r => r.slice(0, leadCount).map((_, i) => i)));
  const tapLead = (t, i) => setLeads(prev => prev.map((l, k) => {
    if (k !== t) return l;
    if (l.includes(i)) return l.filter(x => x !== i);
    return l.length < leadCount ? [...l, i] : [...l.slice(1), i];
  }));
  const orderedRosters = () => rosters.map((r, t) => {
    const picked = [...leads[t]].sort((a, b) => a - b);
    const filled = [...picked, ...r.map((_, i) => i).filter(i => !picked.includes(i))].slice(0, leadCount);
    const front = filled.sort((a, b) => a - b);
    return [...front.map(i => r[i]), ...r.filter((_, i) => !front.includes(i))];
  });
  return (
    <div className="min-screen" style={{ padding: '32px 16px 60px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <button onClick={onReset} style={{ alignSelf: 'flex-start', background: 'none', border: 'none', color: COLORS.ash, fontFamily: FONT_MONO, fontSize: 10, letterSpacing: '0.1em', cursor: 'pointer', padding: 0, marginBottom: 20 }}>
        &larr; {backLabel}
      </button>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 30, color: COLORS.paper, marginBottom: gym ? 16 : 8 }}>{gym ? ({ elite: 'ELITE FOUR', champion: 'CHAMPIONSHIP', professor: 'FINAL BATTLE', rocket: 'TEAM ROCKET!', admin: gym.team === 'magma' ? 'TEAM MAGMA!' : 'TEAM AQUA!', boss: 'SHOWDOWN', legend: 'THE SKY PILLAR' }[opponentKind(gym)] || (opponentKind(gym) === 'conference' ? gym.round.toUpperCase() : 'GYM BATTLE')) : 'TEAMS SET'}</div>
      {!gym && (
        <div style={{ fontFamily: FONT_BODY, fontSize: 13, color: COLORS.ash, textAlign: 'center', maxWidth: 340, lineHeight: 1.45, marginBottom: 24 }}>
          {doubles ? 'Double battle: two on the field at a time. Tap two Pokémon to choose your opening pair.' : 'Tap a Pokémon to choose who leads.'} The rest follow in draft order.
        </div>
      )}
      {gym && (
        <div style={{ width: '100%', maxWidth: 460, marginBottom: 28, background: COLORS.panel, border: `1px solid ${opponentColor(gym)}`, borderRadius: 4, padding: '14px 16px', boxSizing: 'border-box' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <BadgeMedallion leader={gym} earned size={30} />
            <div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 18, color: COLORS.paper, lineHeight: 1.1 }}>{opponentHeading(gym)}</div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 9, color: COLORS.ash, letterSpacing: '0.08em', marginTop: 2 }}>{opponentSubheading(gym)}</div>
            </div>
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 14, fontStyle: 'italic', color: COLORS.paper, lineHeight: 1.5 }}>“{gym.taunt}”</div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 10, color: COLORS.jadeBright, marginTop: 10, lineHeight: 1.4 }}>
            {opponentTeamText(gym)}
          </div>
          {gym.trainedPct > 0 && (
            <div style={{ fontFamily: FONT_MONO, fontSize: 10, color: COLORS.hpMid, marginTop: 10, lineHeight: 1.4 }}>
              {gym.name}'s team is {trainingTag(gym).toLowerCase()}: +{gym.trainedPct}% to every stat on {opponentKind(gym) === 'gym' ? 'every Pokémon, ace included' : 'everyone but the ace'}.
            </div>
          )}
          {rosters[0].some(p => p.trainedTag === 'ROCKET BONUS') && (
            <div style={{ fontFamily: FONT_MONO, fontSize: 10, color: COLORS.jadeBright, marginTop: 6, lineHeight: 1.4 }}>
              Your Team Rocket bonus is active: +{ROCKET_BONUS_PCT}% to every stat on your whole team.
            </div>
          )}
        </div>
      )}
      <div style={{ width: '100%', maxWidth: 460, display: 'flex', flexDirection: 'column', gap: 28 }}>
        {trainers.map((t, i) => (
          <div key={i}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10, borderBottom: `1px solid ${COLORS.hairline}`, paddingBottom: 8 }}>
              <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 20, color: COLORS.paper }}>{t.name}</span>
              <span style={{ fontFamily: FONT_MONO, fontSize: 10, color: COLORS.jadeBright }}>{t.style.name.toUpperCase()}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {rosters[i].map((p, k) => (gym
                ? <PokemonCard key={p.name} pokemon={p} interactive={false} />
                : (
                  <div key={p.name} style={{ position: 'relative' }}>
                    <PokemonCard pokemon={p} selected={leads[i].includes(k)} onClick={() => tapLead(i, k)} />
                    {leads[i].includes(k) && (
                      <span style={{ position: 'absolute', top: 46, right: 12, fontFamily: FONT_MONO, fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', color: COLORS.ink, background: COLORS.jadeBright, borderRadius: 10, padding: '2px 8px', pointerEvents: 'none' }}>
                        {doubles ? 'OPENING PAIR' : 'LEAD'}
                      </span>
                    )}
                  </div>
                )))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ width: '100%', maxWidth: 460, display: 'flex', flexDirection: 'column', gap: 10, marginTop: 32 }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 10, color: COLORS.ash, letterSpacing: '0.1em' }}>BEFORE YOU BEGIN</div>
        <ToggleOption label="Battle music" desc="Original chiptune themes for every kind of battle" checked={musicOn} onChange={v => { setMusicOn(v); BattleMusic.setEnabled(v); }} />
        <ToggleOption label="Narrate aloud" desc="Read the story with text-to-speech" checked={audioEnabled} onChange={setAudioEnabled} />
        {!gym && (
          <ToggleOption label="Quick Battle" desc="Auto-resolve routine moves; you'll still decide the key moments" checked={quickBattle} onChange={setQuickBattle} />
        )}
      </div>

      <button
        onClick={() => { BattleMusic.unlock(); onBattle(audioEnabled, gym ? false : quickBattle, gym ? null : orderedRosters()); }}
        style={{
          marginTop: 24, background: COLORS.jade, color: COLORS.paper, border: 'none', borderRadius: 4,
          padding: '14px 32px', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 18, letterSpacing: '0.05em',
          cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10,
        }}
      >
        <Swords size={18} /> {gym ? ({ gym: 'BEGIN GYM BATTLE', rocket: 'FIGHT TEAM ROCKET', conference: 'BEGIN CONFERENCE BATTLE', admin: `STOP ${gym.name.toUpperCase()}`, boss: `STOP ${gym.name.toUpperCase()}`, legend: 'FACE RAYQUAZA' }[opponentKind(gym)] || 'BEGIN LEAGUE BATTLE') : 'BEGIN BATTLE'}
      </button>
    </div>
  );
}

// What a finished League battle means: the next step unlocked (Elite Four), the title (Champion),
// the Hall of Fame (Professor Oak) -- or the opponent holding firm.
function leagueResultText(l, result) {
  const kind = opponentKind(l);
  const johto = regionOf(l).id === 'johto';
  const final = kind === 'conference' && l.round === 'Final';
  if (!result.won) {
    const title = kind === 'champion' ? `${l.name.toUpperCase()} KEEPS THE TITLE`
      : kind === 'conference' ? `${l.name.toUpperCase()} WINS THE ${l.round.toUpperCase()}`
      : kind === 'legend' ? 'RAYQUAZA STILL RULES THE SKY' : `${l.name.toUpperCase()} WINS THIS ONE`;
    return { title, body: `Rework your draft and try again. ${regionOf(l).id === 'hoenn' ? 'Losses here' : 'League losses'} never count against your scoreboard record.`, earned: false };
  }
  const winTitle = kind === 'professor' ? (johto ? 'JOHTO HALL OF FAME!' : 'HALL OF FAME!')
    : kind === 'champion' ? 'YOU ARE THE CHAMPION!' : final ? 'SILVER CONFERENCE CHAMPION!'
    : kind === 'legend' ? 'THE SKY IS CALM!' : kind === 'boss' ? `${GYM_ACES[l.id].name.toUpperCase()} JOINS YOU!` : `${l.name.toUpperCase()} DEFEATED!`;
  if (result.saving) return { title: winTitle, body: 'Saving your progress…', earned: true };
  const again = result.newWin === false && result.ok;
  if (kind === 'admin') {
    const boss = HOENN_PATH.find(o => o.kind === 'boss' && o.team === l.team);
    return { title: winTitle, body: `${again ? `You've beaten ${l.name} before. ` : ''}${boss.name} is waiting in the ${boss.place} with ${GYM_ACES[boss.id].name}.`, earned: true };
  }
  if (kind === 'boss') {
    const other = HOENN_PATH.find(o => o.kind === 'boss' && o.team !== l.team);
    const nextUp = result.league && result.league.includes(other.id)
      ? 'Both teams are beaten. Rayquaza is waiting at the top of the Sky Pillar.'
      : `Now stop ${other.team === 'magma' ? 'Team Magma' : 'Team Aqua'} too, and the Sky Pillar opens.`;
    return { title: winTitle, body: again ? `You've beaten ${l.name} before, and ${GYM_ACES[l.id].name} is still yours. ${nextUp}` : `${l.name} gives up, and ${GYM_ACES[l.id].name} chooses you as its partner. Bring it into any Hoenn battle. ${nextUp}`, earned: true };
  }
  if (kind === 'legend') {
    return { title: winTitle, body: again ? 'You calmed Rayquaza once again. Hoenn is safe.' : 'Rayquaza acknowledges you, and peace returns to Hoenn. You have conquered the Sky Pillar! Rayquaza now flies with you as an ace in Kanto and Johto.', earned: true };
  }
  if (kind === 'elite') {
    const i = ELITE_FOUR_IDS.indexOf(l.id);
    const nextUp = i < ELITE_FOUR_IDS.length - 1 ? `Next up: Elite Four ${getLeader(ELITE_FOUR_IDS[i + 1]).name}.` : 'All four of the Elite Four are down. The Champion is waiting.';
    return { title: winTitle, body: again ? `You've beaten ${l.name} before. ${nextUp}` : nextUp, earned: true };
  }
  if (kind === 'champion') {
    return { title: winTitle, body: again ? `You've beaten ${l.name} before, and the title is still yours.` : `You beat ${l.name} and took his title. Professor Oak would like a word: one last battle waits in Pallet Town.`, earned: true };
  }
  if (kind === 'conference') {
    const next = SILVER_CONFERENCE[SILVER_CONFERENCE.indexOf(l) + 1];
    const nextUp = final
      ? 'Professor Oak would like one more battle, at the top of the Bell Tower in Ecruteak City.'
      : `On to the ${next.round.toLowerCase()}: ${next.name} is waiting.`;
    if (final) return { title: winTitle, body: again ? `You've beaten ${l.name} before, and the Silver Conference is still yours.` : `You beat ${l.name} and won the Silver Conference! ${nextUp}`, earned: true };
    return { title: winTitle, body: again ? `You've beaten ${l.name} before. ${nextUp}` : nextUp, earned: true };
  }
  const partner = GYM_ACES[l.id].name;
  const other = REGION_IDS.filter(id => (REGIONS[id].partnersFrom || []).includes(l.id)).map(id => REGIONS[id].name).join(' and ');
  return johto
    ? { title: winTitle, body: again ? 'You beat Professor Oak again. Your place in the Johto Hall of Fame is secure.' : `Professor Oak enters you into the Johto Hall of Fame. ${partner} now joins your aces in ${other}.`, earned: true }
    : { title: winTitle, body: again ? 'You beat Professor Oak again. Your place in the Hall of Fame is secure.' : `Professor Oak proudly enters you into the Hall of Fame. ${partner} now joins your aces in ${other}.`, earned: true };
}

// What a finished gym battle means: badge earned (plus the ace that comes with it), badge already
// held, a guest win that can't be kept, or the leader holding on to their badge.
function GymResultPanel({ gym, result }) {
  if (!result) return null;
  const l = gym.leader;
  const ace = GYM_ACES[l.id];
  let title, body, earned = false, note = null;
  const region = regionOf(l).name;
  if (opponentKind(l) === 'rocket') {
    const gymStill = l.ambushAt ? ` The ${l.ambushAt.city} Gym is still waiting.` : '';
    if (!result.won) {
      title = 'TEAM ROCKET GOT AWAY';
      body = `They'll be back, they always are.${gymStill}`;
    } else {
      title = 'TEAM ROCKET IS FLYING OFF AGAIN!';
      earned = true;
      if (result.guest) body = `Guests can't keep rewards. Play with a trainer name to earn the Team Rocket bonus: +${ROCKET_BONUS_PCT}% to every stat on your team in ${region}.`;
      else if (result.saving) body = 'Saving your reward…';
      else if (result.newWin === false && result.ok) body = `You've beaten them in ${region} before, so your +${ROCKET_BONUS_PCT}% team bonus is already in place.${gymStill}`;
      else {
        body = `Reward: every Pokémon on your team gets +${ROCKET_BONUS_PCT}% to every stat in ${region} from now on, aces included.${gymStill}`;
        if (!result.ok) note = `Couldn't save the reward (${result.reason}).`;
        else if (!result.persisted) note = `Saved for this session only (${result.reason}).`;
      }
    }
  } else if (opponentKind(l) !== 'gym') {
    ({ title, body, earned } = leagueResultText(l, result));
    if (result.won && !result.saving && !result.ok) note = `Couldn't save your progress (${result.reason}).`;
    else if (result.won && !result.saving && result.persisted === false) note = `Saved for this session only (${result.reason}).`;
  } else if (!result.won) {
    title = `${l.name.toUpperCase()} KEEPS THE ${l.badge.toUpperCase()}`;
    body = `Rework your draft and challenge ${l.name} again. Gym losses never count against your scoreboard record.`;
  } else if (result.guest) {
    title = 'GYM CLEARED AS A GUEST';
    body = `Guests can't keep badges. Enter a trainer name in VS Computer to start collecting them, and ${ace.name} with the ${l.badge}.`;
  } else if (result.saving) {
    title = `${l.badge.toUpperCase()} EARNED!`;
    body = `${l.name} entrusts you with ${ace.name}…`;
    earned = true;
  } else if (result.newBadge === false && result.ok) {
    title = `${l.badge.toUpperCase()} ALREADY IN YOUR CASE`;
    body = `You've beaten ${l.name} before. ${ace.name} is still yours to bring into any ${region} battle.`;
    earned = true;
  } else {
    title = `${l.badge.toUpperCase()} EARNED!`;
    body = `${l.name} entrusts you with ${ace.name}. Bring it into any ${region} battle from the gym menu. It can't be used in 2-player drafts.`;
    earned = true;
    if (!result.ok) note = `Couldn't save the badge (${result.reason}).`;
    else if (!result.persisted) note = `Saved for this session only (${result.reason}).`;
  }
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', textAlign: 'left', background: COLORS.panel, border: `1px solid ${earned ? opponentColor(l) : COLORS.hairline}`, borderRadius: 4, padding: '12px 14px', marginBottom: 20 }}>
      <BadgeMedallion leader={l} earned={earned} size={56} pop={earned && result.won && !result.saving && result.newBadge !== false && result.newWin !== false} />
      <div style={{ minWidth: 0 }}>
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 16, color: earned ? COLORS.paper : COLORS.ash, lineHeight: 1.15 }}>{title}</div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 12, color: COLORS.ash, marginTop: 4, lineHeight: 1.45 }}>{body}</div>
        {note && <div style={{ fontFamily: FONT_MONO, fontSize: 9, color: COLORS.hpMid, marginTop: 4 }}>{note}</div>}
      </div>
    </div>
  );
}

// `gym` is null for a 2-player battle. In VS Computer it's { leader, challengerIsGuest }, side 1 is
// the computer, and its turns are taken automatically after a short pause.
// ===================== BATTLE MUSIC =====================
// Original chiptune battle loops in the spirit of classic handheld battle themes, synthesized live
// with Web Audio: a pulse-wave lead and harmony, a triangle bass and noise drums. No audio files.
// All melodies here are original. Two-player battles, each of the sixteen gyms, each region's League
// and Team Rocket have their own theme. Phones only allow sound after a tap, so the battle buttons call
// BattleMusic.unlock() inside their tap handler; everything is a silent no-op without Web Audio.

const NOTE_INDEX = { C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11 };
function noteMidi(n) {
  const m = /^([A-G][#b]?)(-?\d)$/.exec(n);
  if (!m || !(m[1] in NOTE_INDEX)) throw new Error(`bad note ${n}`);
  return (Number(m[2]) + 1) * 12 + NOTE_INDEX[m[1]];
}
const midiFreq = m => 440 * Math.pow(2, (m - 69) / 12);

// A chord is a root plus a quality: '' major, 'm' minor, 'dim', 'aug', or '5' for a power chord.
const CHORD_SHAPES = { '': [0, 4, 7], m: [0, 3, 7], dim: [0, 3, 6], aug: [0, 4, 8], 5: [0, 7, 12] };
function chordMidis(name, octave) {
  const m = /^([A-G][#b]?)(m|dim|aug|5)?$/.exec(name);
  if (!m) throw new Error(`bad chord ${name}`);
  const root = noteMidi(m[1] + octave);
  return CHORD_SHAPES[m[2] || ''].map(i => root + i);
}

// Each song is 16 bars. Melody bars are "note:length" in sixteenth-note steps ('.' rests); a bar is
// 16 steps, or 12 in three-four time (spb). Optional style settings:
//   lead:  tone of the melody -- duty (0.5 thick, 0.25 classic, 0.125 thin), gate (1 legato, lower
//          staccato), vib (vibrato depth on held notes)
//   bass:  drive | stomp | roll | pump | waltz | pulse | boss      (see MUSIC_BASS)
//   harm:  mixed | arp | fastarp | slowarp | power | waltz | pad   (see MUSIC_HARM)
//   drums: a MUSIC_DRUMS pattern; crash: a cymbal at the top of each half
const MUSIC_SONGS = {
  // Two-player battles: "Rival Clash", E minor.
  rival: {
    title: 'Rival Clash', bpm: 168, drums: 'rock', arpBars: [8, 16],
    chords: ['Em', 'C', 'D', 'B', 'Em', 'C', 'Am', 'B', 'C', 'D', 'Em', 'Em', 'C', 'D', 'B', 'B'],
    melody: [
      'E5:3 B4:1 E5:2 G5:2 F#5:2 E5:2 D5:2 E5:2', 'G5:4 E5:2 C5:2 E5:2 G5:2 C6:4', 'A5:3 F#5:1 D5:2 F#5:2 A5:4 G5:2 F#5:2', 'D#5:4 F#5:2 B5:4 A5:2 G5:2 F#5:2',
      'E5:2 G5:2 B5:4 A5:2 G5:2 F#5:2 G5:2', 'E5:4 C5:2 E5:2 G5:4 E5:4', 'A4:2 C5:2 E5:2 A5:2 G5:2 E5:2 C5:2 E5:2', 'D#5:6 F#5:2 B4:8',
      'G5:2 G5:1 .:1 G5:2 A5:2 G5:4 E5:4', 'F#5:2 F#5:1 .:1 F#5:2 G5:2 A5:8', 'B5:4 A5:2 G5:2 F#5:2 G5:2 A5:4', 'B5:8 .:4 E5:2 F#5:2',
      'G5:4 E5:4 C6:4 B5:2 A5:2', 'A5:4 F#5:4 D6:4 C6:2 A5:2', 'B5:4 A5:2 F#5:2 D#5:4 F#5:4', 'B5:8 A5:2 G5:2 F#5:2 D#5:2',
    ],
  },
  // Fallback gym theme: "Gym Showdown", A minor.
  gym: {
    title: 'Gym Showdown', bpm: 176, drums: 'drive', arpBars: [0, 16],
    chords: ['Am', 'F', 'G', 'E', 'Am', 'F', 'Dm', 'E', 'F', 'G', 'Am', 'Am', 'F', 'G', 'E', 'E'],
    melody: [
      'A4:2 C5:2 E5:2 A5:4 G5:2 E5:2 C5:2', 'F5:3 E5:1 C5:2 A4:2 C5:4 F5:4', 'G5:2 B4:2 D5:2 G5:2 F5:2 D5:2 B4:2 D5:2', 'E5:4 G#5:4 B5:4 G#5:4',
      'C6:4 B5:2 A5:2 E5:4 A5:4', 'A5:2 G5:2 F5:2 E5:2 F5:4 C5:4', 'D5:2 F5:2 A5:2 D6:2 C6:2 A5:2 F5:2 A5:2', 'G#5:6 B5:2 E5:8',
      'C6:2 .:1 C6:1 C6:2 A5:2 F5:4 A5:4', 'B5:2 .:1 B5:1 B5:2 G5:2 D5:4 G5:4', 'C6:4 B5:4 A5:4 E5:4', 'A5:4 C6:2 B5:2 A5:2 G5:2 E5:4',
      'F5:2 A5:2 C6:2 F6:2 E6:4 C6:4', 'D6:4 B5:4 G5:4 B5:4', 'E6:4 D6:2 C6:2 B5:4 G#5:4', 'E5:2 G#5:2 B5:2 E6:2 D6:2 B5:2 G#5:2 B5:2',
    ],
  },
  // Elite Four, Champion and Professor Oak: "Indigo Finale", D minor.
  league: {
    title: 'Indigo Finale', bpm: 184, drums: 'drive', arpBars: [0, 16],
    chords: ['Dm', 'Bb', 'C', 'A', 'Dm', 'Bb', 'Gm', 'A', 'Gm', 'A', 'Dm', 'Dm', 'Bb', 'C', 'A', 'A'],
    melody: [
      'D5:2 F5:2 A5:2 D6:6 C6:2 A5:2', 'Bb5:4 A5:2 F5:2 D5:4 F5:4', 'E5:2 G5:2 C6:4 Bb5:2 A5:2 G5:4', 'A5:4 C#6:4 E6:4 C#6:2 A5:2',
      'F6:4 E6:2 D6:2 A5:4 D6:4', 'D6:2 C6:2 Bb5:2 A5:2 Bb5:4 F5:4', 'G5:2 Bb5:2 D6:2 G6:2 F6:2 D6:2 Bb5:2 D6:2', 'C#6:6 E6:2 A5:8',
      'Bb5:3 A5:1 G5:4 D5:4 G5:4', 'C#6:3 B5:1 A5:4 E5:4 A5:4', 'D6:2 E6:2 F6:4 E6:2 D6:2 C6:2 A5:2', 'D6:8 .:4 A5:2 C6:2',
      'D6:4 F6:4 Bb5:4 A5:2 F5:2', 'E6:4 G6:4 C6:4 D6:2 E6:2', 'F6:4 E6:2 D6:2 C#6:4 E6:4', 'A6:4 G6:2 E6:2 C#6:2 A5:2 B5:2 C#6:2',
    ],
  },

  // ----- One theme per gym, styled after the leader's type -----
  // Brock, Rock: "Boulder Brawl" -- heavy and stomping, power chords, a low thick lead.
  brock: {
    title: 'Boulder Brawl', bpm: 148, drums: 'stomp', crash: true, bass: 'stomp', harm: 'power', lead: { duty: 0.5, vib: 0.004 },
    chords: ['E5', 'E5', 'G5', 'A5', 'E5', 'E5', 'C5', 'D5', 'C5', 'D5', 'E5', 'E5', 'C5', 'D5', 'B5', 'B5'],
    melody: [
      'E4:2 E4:1 E4:1 G4:2 E4:2 A4:2 G4:2 E4:2 D4:2', 'E4:2 E4:1 E4:1 G4:2 A4:2 B4:4 A4:2 G4:2', 'G4:3 A4:1 B4:2 D5:2 B4:2 A4:2 G4:4', 'A4:3 B4:1 C5:2 D5:2 E5:4 D5:2 B4:2',
      'E5:4 D5:2 B4:2 E5:4 G5:4', 'F#5:2 E5:2 D5:2 B4:2 A4:4 B4:4', 'C5:2 E5:2 G5:2 E5:2 C5:2 E5:2 G5:4', 'F#5:4 E5:2 D5:2 A4:4 D5:4',
      'E5:2 E5:2 .:2 E5:2 D5:2 C5:2 B4:4', 'D5:2 D5:2 .:2 D5:2 E5:2 F#5:2 A5:4', 'B5:6 A5:2 G5:4 E5:4', 'D5:2 E5:2 G5:2 A5:2 B5:8',
      'G5:4 E5:2 C5:2 G5:4 E5:4', 'A5:4 F#5:2 D5:2 A5:4 F#5:4', 'B4:2 D#5:2 F#5:2 B5:2 A5:2 F#5:2 D#5:2 B4:2', 'B4:8 .:4 D#5:2 F#5:2',
    ],
  },
  // Misty, Water: "Cerulean Current" -- flowing arpeggios, a thin airy lead, light drums, D major.
  misty: {
    title: 'Cerulean Current', bpm: 160, drums: 'light', bass: 'roll', harm: 'arp', lead: { duty: 0.125, vib: 0.011 },
    chords: ['D', 'A', 'Bm', 'G', 'D', 'A', 'G', 'A', 'Bm', 'G', 'D', 'A', 'Bm', 'G', 'Em', 'A'],
    melody: [
      'F#5:3 E5:1 D5:2 A4:2 D5:2 F#5:2 A5:4', 'G5:2 F#5:2 E5:2 C#5:2 E5:4 A4:4', 'B4:2 D5:2 F#5:2 B5:4 A5:2 F#5:2 D5:2', 'E5:3 D5:1 B4:2 D5:2 G5:4 F#5:2 E5:2',
      'F#5:3 E5:1 D5:2 A4:2 D5:2 F#5:2 A5:2 B5:2', 'C#6:4 B5:2 A5:2 E5:4 C#5:4', 'D5:2 G5:2 B5:2 D6:2 C#6:2 B5:2 A5:2 G5:2', 'A5:6 G5:2 F#5:2 E5:2 C#5:4',
      'D6:4 C#6:2 B5:2 F#5:4 B5:4', 'B5:4 A5:2 G5:2 D5:4 G5:4', 'A5:2 F#5:2 A5:2 D6:2 C#6:2 A5:2 F#5:2 A5:2', 'E5:4 A5:4 C#6:4 E6:4',
      'F#6:4 E6:2 D6:2 B5:4 D6:4', 'D6:2 B5:2 G5:2 B5:2 D6:4 G6:4', 'E6:2 D6:2 B5:2 G5:2 E5:2 G5:2 B5:4', 'C#6:4 E6:4 A5:4 C#6:2 E6:2',
    ],
  },
  // Lt. Surge, Electric: "Thunder Drill" -- fast military march, staccato lead, buzzing arpeggios, C minor.
  surge: {
    title: 'Thunder Drill', bpm: 192, drums: 'march', crash: true, bass: 'drive', harm: 'fastarp', lead: { duty: 0.25, gate: 0.6, vib: 0 },
    chords: ['Cm', 'Cm', 'Ab', 'Bb', 'Cm', 'Cm', 'Fm', 'G', 'Ab', 'Bb', 'Cm', 'Cm', 'Ab', 'Bb', 'G', 'G'],
    melody: [
      'C5:1 C5:1 .:1 C5:1 Eb5:2 G5:2 C6:2 .:2 G5:2 Eb5:2', 'D5:2 Eb5:2 F5:2 G5:2 Ab5:2 G5:2 F5:2 Eb5:2', 'C6:1 C6:1 .:1 C6:1 Ab5:2 Eb5:2 Ab5:4 C6:4', 'D6:2 Bb5:2 F5:2 Bb5:2 D6:4 F6:4',
      'G5:1 G5:1 .:1 G5:1 C6:2 G5:2 Eb5:2 G5:2 C5:4', 'Eb5:2 D5:2 Eb5:2 F5:2 G5:4 .:4', 'F5:2 Ab5:2 C6:2 F6:2 Eb6:2 C6:2 Ab5:2 F5:2', 'G5:2 B5:2 D6:2 G6:2 F6:2 D6:2 B5:4',
      'Eb6:2 .:1 Eb6:1 Eb6:2 C6:2 Ab5:4 C6:4', 'F6:2 .:1 F6:1 F6:2 D6:2 Bb5:4 D6:4', 'G6:4 F6:2 Eb6:2 D6:2 C6:2 Bb5:2 G5:2', 'C6:6 G5:2 Eb5:2 G5:2 C6:4',
      'Ab5:2 C6:2 Eb6:2 Ab6:2 G6:2 Eb6:2 C6:4', 'Bb5:2 D6:2 F6:2 Bb6:2 Ab6:2 F6:2 D6:4', 'G6:4 F6:2 D6:2 B5:4 D6:4', 'G5:1 G5:1 G5:1 G5:1 B5:2 D6:2 G6:4 .:4',
    ],
  },
  // Sabrina, Psychic: "Mind Games" -- slow and eerie, wide vibrato, augmented and borrowed chords, F# minor.
  sabrina: {
    title: 'Mind Games', bpm: 136, drums: 'halftime', bass: 'pulse', harm: 'slowarp', lead: { duty: 0.125, vib: 0.016 },
    chords: ['F#m', 'D', 'Bm', 'C#', 'F#m', 'G', 'Bm', 'C#', 'D', 'C#', 'F#m', 'F#m', 'G', 'F#m', 'C#aug', 'C#'],
    melody: [
      'C#5:4 F#5:4 A5:6 G#5:2', 'F#5:4 D5:4 A4:6 D5:2', 'F#5:2 G5:2 F#5:2 D5:2 B4:8', 'C#5:2 F5:2 G#5:2 C#6:2 B5:4 G#5:4',
      'A5:4 C#6:4 F#6:6 E6:2', 'D6:4 B5:4 G5:6 F#5:2', 'F#5:2 E5:2 D5:2 C#5:2 D5:2 E5:2 F#5:4', 'G#5:8 F5:4 C#5:4',
      'A5:3 G#5:1 A5:2 D6:2 C#6:2 A5:2 F#5:4', 'G#5:3 F#5:1 G#5:2 C#6:2 B5:2 G#5:2 F5:4', 'F#5:2 G#5:2 A5:2 C6:2 C#6:4 A5:4', 'F#6:8 C#6:4 A5:4',
      'G5:2 B5:2 D6:2 G6:2 F#6:4 D6:4', 'C#6:2 A5:2 F#5:2 A5:2 C#6:4 F#6:4', 'F6:4 C#6:4 A5:4 F5:4', 'C#5:2 D5:2 F5:2 G#5:2 C#6:8',
    ],
  },
  // Erika, Grass: "Garden Waltz" -- three-four time, a soft flute-like lead, oom-pah-pah, A major.
  erika: {
    title: 'Garden Waltz', bpm: 168, spb: 12, drums: 'waltz', bass: 'waltz', harm: 'waltz', lead: { duty: 0.125, vib: 0.01 },
    chords: ['A', 'E', 'F#m', 'D', 'A', 'E', 'D', 'E', 'F#m', 'C#m', 'D', 'A', 'D', 'E', 'A', 'E'],
    melody: [
      'E5:4 A5:2 B5:2 C#6:4', 'B5:4 G#5:2 E5:2 B5:4', 'A5:4 F#5:2 C#5:2 F#5:4', 'F#5:2 E5:2 D5:4 A4:4',
      'C#5:2 E5:2 A5:4 C#6:4', 'B5:2 C#6:2 B5:2 G#5:2 E5:4', 'F#5:4 A5:2 D6:2 C#6:2 B5:2', 'B5:6 G#5:2 E5:4',
      'A5:4 C#6:4 F#6:4', 'E6:4 C#6:2 G#5:2 E5:4', 'F#5:2 A5:2 D6:4 F#6:4', 'E6:4 C#6:4 A5:4',
      'D6:2 C#6:2 B5:2 A5:2 F#5:4', 'E5:2 F#5:2 G#5:2 B5:2 E6:4', 'C#6:4 B5:2 A5:2 E5:4', 'G#5:4 B5:4 E6:4',
    ],
  },
  // Koga, Poison: "Shadow Ninja" -- a Japanese in-scale melody (E F A B C), taiko drums, quick and sly.
  koga: {
    title: 'Shadow Ninja', bpm: 184, drums: 'taiko', bass: 'drive', harm: 'mixed', arpBars: [8, 16], lead: { duty: 0.25, gate: 0.8, vib: 0.009 },
    chords: ['Em', 'F', 'Em', 'F', 'Am', 'Dm', 'F', 'Em', 'Am', 'F', 'Em', 'Em', 'Dm', 'F', 'Em', 'Em'],
    melody: [
      'E5:2 F5:2 A5:2 B5:2 C6:4 B5:2 A5:2', 'F5:2 A5:2 C6:4 B5:2 A5:2 F5:4', 'E5:1 E5:1 .:2 E6:2 C6:2 B5:4 A5:4', 'F5:2 E5:2 F5:2 A5:2 B5:8',
      'A5:3 B5:1 C6:4 E6:4 C6:4', 'A5:2 F5:2 A5:2 C6:2 B5:4 A5:4', 'F5:2 A5:2 B5:2 C6:2 E6:2 C6:2 B5:4', 'E6:6 C6:2 B5:4 E5:4',
      'A5:1 A5:1 .:1 A5:1 C6:2 E6:2 F6:4 E6:4', 'C6:1 C6:1 .:1 C6:1 F6:2 E6:2 C6:4 A5:4', 'B5:2 C6:2 B5:2 A5:2 F5:2 E5:2 F5:4', 'E5:8 .:4 B4:2 C5:2',
      'F5:4 A5:4 C6:2 B5:2 A5:4', 'F6:4 E6:2 C6:2 A5:4 C6:4', 'B5:2 A5:2 F5:2 E5:2 F5:2 A5:2 B5:4', 'E6:2 C6:2 B5:2 A5:2 F5:2 E5:2 F5:2 B4:2',
    ],
  },
  // Blaine, Fire: "Volcano Heat" -- fast, Phrygian-dominant runs, pumping sixteenth bass, four-on-the-floor.
  blaine: {
    title: 'Volcano Heat', bpm: 196, drums: 'fire', crash: true, bass: 'pump', harm: 'mixed', arpBars: [8, 16], lead: { duty: 0.25, vib: 0.006 },
    chords: ['A', 'Bb', 'A', 'Bb', 'Gm', 'A', 'Bb', 'A', 'Dm', 'Gm', 'A', 'A', 'Dm', 'Bb', 'A', 'A'],
    melody: [
      'A5:2 Bb5:2 C#6:2 D6:2 E6:4 D6:2 C#6:2', 'D6:2 C#6:2 Bb5:2 A5:2 Bb5:4 F5:4', 'E5:1 F5:1 G5:1 A5:1 Bb5:2 A5:2 G5:2 F5:2 E5:4', 'F5:2 Bb5:2 D6:2 F6:2 E6:4 D6:4',
      'D6:3 C#6:1 D6:2 Bb5:2 G5:4 Bb5:4', 'C#6:2 E6:2 A6:4 G6:2 F6:2 E6:4', 'F6:2 E6:2 D6:2 C#6:2 D6:2 Bb5:2 F5:4', 'A5:8 C#6:4 E6:4',
      'F6:2 E6:2 D6:2 A5:2 D6:2 E6:2 F6:4', 'G6:2 F6:2 D6:2 Bb5:2 G5:4 D6:4', 'C#6:1 D6:1 E6:1 F6:1 G6:2 F6:2 E6:2 D6:2 C#6:4', 'A6:4 G6:2 F6:2 E6:4 C#6:4',
      'D6:4 A5:2 F5:2 D5:4 F5:4', 'Bb5:4 F5:2 D5:2 Bb5:4 D6:4', 'E6:2 F6:2 E6:2 D6:2 C#6:2 Bb5:2 A5:4', 'A4:1 Bb4:1 C#5:1 D5:1 E5:1 F5:1 G5:1 A5:1 Bb5:2 C#6:2 E6:4',
    ],
  },
  // Giovanni, Ground: "Viridian Boss" -- menacing and heavy, held pad chords, a creeping chromatic bass, C minor.
  giovanni: {
    title: 'Viridian Boss', bpm: 158, drums: 'heavy', crash: true, bass: 'boss', harm: 'pad', lead: { duty: 0.5, vib: 0.006 },
    chords: ['Cm', 'Cm', 'Ab', 'G', 'Cm', 'Cm', 'Fm', 'G', 'Ab', 'Fm', 'Db', 'G', 'Ab', 'Bb', 'Bdim', 'G'],
    melody: [
      'C5:3 C5:1 .:2 Eb5:2 D5:2 C5:2 G4:4', 'Ab4:3 G4:1 .:2 C5:2 Eb5:4 D5:4', 'Eb5:3 Eb5:1 .:2 C5:2 Ab4:4 C5:4', 'B4:4 D5:4 G5:4 F5:2 D5:2',
      'C6:3 C6:1 .:2 Bb5:2 G5:2 Eb5:2 C5:4', 'D5:2 Eb5:2 F5:2 G5:2 Ab5:4 G5:4', 'F5:2 Ab5:2 C6:2 F6:2 Eb6:2 C6:2 Ab5:4', 'B5:6 D6:2 G5:4 B4:4',
      'Eb6:4 C6:2 Ab5:2 Eb5:4 Ab5:4', 'Ab5:4 F5:2 C5:2 F5:4 Ab5:4', 'Db6:4 Ab5:2 F5:2 Db5:4 F5:4', 'D6:4 B5:2 G5:2 F5:4 D5:4',
      'C6:3 C6:1 .:2 Eb6:2 Db6:2 C6:2 Ab5:4', 'D6:3 D6:1 .:2 F6:2 Eb6:2 D6:2 Bb5:4', 'B5:2 D6:2 F6:2 Ab6:2 G6:4 F6:4', 'G6:4 F6:2 D6:2 B5:2 G5:2 D5:2 B4:2',
    ],
  },
  // ----- Johto: one theme per gym, again styled after the leader's type -----
  // Falkner, Flying: "Zephyr Wings" -- breezy rising arpeggios, a thin airy lead, light drums, G major.
  falkner: {
    title: 'Zephyr Wings', bpm: 168, drums: 'light', bass: 'roll', harm: 'arp', lead: { duty: 0.125, vib: 0.01 },
    chords: ['G', 'D', 'Em', 'C', 'G', 'D', 'C', 'D', 'Em', 'C', 'G', 'D', 'C', 'D', 'G', 'G'],
    melody: [
      'D5:2 G5:2 B5:4 A5:2 G5:2 D5:4', 'F#5:2 A5:2 D6:4 C6:2 A5:2 F#5:4', 'G5:2 B5:2 E6:4 D6:2 B5:2 G5:4', 'E5:3 G5:1 C6:4 B5:2 A5:2 G5:4',
      'B5:4 A5:2 G5:2 D6:4 B5:4', 'A5:4 F#5:2 D5:2 A5:4 F#5:4', 'G5:2 E5:2 C5:2 E5:2 G5:2 C6:2 E6:4', 'D6:6 C6:2 A5:4 F#5:4',
      'E6:4 D6:2 B5:2 G5:4 B5:4', 'C6:4 B5:2 A5:2 E5:4 G5:4', 'D6:2 B5:2 G5:2 B5:2 D6:2 G6:2 D6:4', 'F#6:4 E6:2 D6:2 A5:8',
      'E6:2 G6:2 E6:2 C6:2 G5:4 C6:4', 'F#6:2 A6:2 F#6:2 D6:2 A5:4 D6:4', 'B5:4 D6:4 G6:6 F#6:2', 'G6:4 D6:2 B5:2 G5:4 .:4',
    ],
  },
  // Bugsy, Bug: "Hive Swarm" -- fast and buzzing, staccato trills, a thin lead, E minor.
  bugsy: {
    title: 'Hive Swarm', bpm: 188, drums: 'drive', bass: 'drive', harm: 'fastarp', lead: { duty: 0.125, gate: 0.7, vib: 0.004 },
    chords: ['Em', 'Em', 'C', 'D', 'Em', 'Em', 'Am', 'B', 'C', 'D', 'Em', 'Em', 'Am', 'B', 'Em', 'B'],
    melody: [
      'E5:1 F#5:1 G5:1 F#5:1 E5:2 B4:2 E5:2 G5:2 B5:4', 'A5:1 G5:1 F#5:1 G5:1 E5:4 B4:4 E5:4', 'C6:2 B5:2 G5:2 E5:2 G5:2 C6:2 E6:4', 'D6:2 C6:2 A5:2 F#5:2 A5:2 D6:2 F#6:4',
      'E6:1 D6:1 E6:1 D6:1 B5:4 G5:4 E5:4', 'G5:1 F#5:1 G5:1 A5:1 B5:4 E6:4 B5:4', 'C6:2 A5:2 E5:2 A5:2 C6:2 E6:2 A6:4', 'B5:4 D#6:4 F#6:4 B5:4',
      'E6:2 E6:1 .:1 C6:2 G5:2 E6:2 C6:2 G5:4', 'F#6:2 F#6:1 .:1 D6:2 A5:2 F#6:2 D6:2 A5:4', 'G6:4 F#6:2 E6:2 B5:4 G5:4', 'E5:1 G5:1 B5:1 E6:1 G6:4 E6:8',
      'A5:2 C6:2 E6:2 A6:2 G6:2 E6:2 C6:4', 'B5:2 D#6:2 F#6:2 B6:2 A6:2 F#6:2 D#6:4', 'E6:4 B5:2 G5:2 E5:4 G5:4', 'F#5:1 G5:1 A5:1 B5:1 D#6:4 F#6:4 B5:4',
    ],
  },
  // Whitney, Normal: "Goldenrod Bounce" -- a bouncy, poppy tune with a skipping lead, F major.
  whitney: {
    title: 'Goldenrod Bounce', bpm: 172, drums: 'rock', bass: 'roll', harm: 'mixed', arpBars: [8, 16], lead: { duty: 0.25, gate: 0.75, vib: 0.006 },
    chords: ['F', 'C', 'Dm', 'Bb', 'F', 'C', 'Bb', 'C', 'Dm', 'Bb', 'F', 'C', 'Bb', 'C', 'F', 'F'],
    melody: [
      'C5:2 F5:2 A5:2 C6:2 A5:2 F5:2 A5:4', 'G5:2 E5:2 C5:2 E5:2 G5:4 C6:4', 'D5:2 F5:2 A5:2 D6:2 C6:2 A5:2 F5:4', 'F5:3 G5:1 Bb5:4 A5:2 G5:2 F5:4',
      'A5:2 A5:2 C6:4 A5:2 F5:2 C6:4', 'G5:2 G5:2 C6:4 B5:2 G5:2 E5:4', 'F5:2 Bb5:2 D6:2 F6:2 D6:2 Bb5:2 F5:4', 'G5:6 A5:2 Bb5:4 C6:4',
      'D6:4 C6:2 A5:2 F5:4 A5:4', 'Bb5:4 A5:2 G5:2 D5:4 G5:4', 'A5:2 C6:2 F6:4 E6:2 C6:2 A5:4', 'G5:2 C6:2 E6:4 D6:2 C6:2 G5:4',
      'F6:4 D6:2 Bb5:2 F5:4 Bb5:4', 'E6:4 C6:2 G5:2 E5:4 G5:4', 'F5:2 A5:2 C6:2 F6:2 E6:2 C6:2 A5:4', 'F6:4 C6:2 A5:2 F5:4 .:4',
    ],
  },
  // Morty, Ghost: "Ecruteak Fog" -- slow and haunting, wide vibrato, a borrowed chord that hangs in the air, B minor.
  morty: {
    title: 'Ecruteak Fog', bpm: 128, drums: 'halftime', bass: 'pulse', harm: 'slowarp', lead: { duty: 0.125, vib: 0.018 },
    chords: ['Bm', 'G', 'Em', 'F#', 'Bm', 'G', 'C', 'F#', 'Em', 'Bm', 'G', 'F#', 'Em', 'F#', 'Bm', 'F#'],
    melody: [
      'F#5:4 B5:4 D6:6 C#6:2', 'B5:4 G5:4 D5:6 E5:2', 'G5:2 F#5:2 E5:2 G5:2 B5:8', 'A#5:4 C#6:4 F#5:8',
      'D6:4 F#6:4 B5:6 A5:2', 'G5:4 B5:4 D6:4 B5:4', 'C6:4 E6:4 G6:4 E6:2 C6:2', 'A#5:8 C#6:4 F#5:4',
      'E5:2 G5:2 B5:2 E6:2 D6:4 B5:4', 'D6:2 C#6:2 B5:2 F#5:2 B5:8', 'G5:2 B5:2 D6:2 G6:2 F#6:4 D6:4', 'E6:4 C#6:4 A#5:4 F#5:4',
      'G6:4 F#6:2 E6:2 B5:4 G5:4', 'F#6:4 E6:2 C#6:2 A#5:4 C#6:4', 'B5:4 D6:4 F#6:6 E6:2', 'C#6:4 A#5:4 F#5:4 .:4',
    ],
  },
  // Chuck, Fighting: "Storm Fist" -- pounding and relentless, power chords, a low thick lead, D minor.
  chuck: {
    title: 'Storm Fist', bpm: 180, drums: 'stomp', crash: true, bass: 'stomp', harm: 'power', lead: { duty: 0.5, vib: 0.004 },
    chords: ['D5', 'D5', 'F5', 'G5', 'D5', 'D5', 'Bb5', 'A5', 'Bb5', 'C5', 'D5', 'D5', 'Bb5', 'C5', 'A5', 'A5'],
    melody: [
      'D4:2 D4:1 D4:1 F4:2 D4:2 G4:2 F4:2 D4:2 C4:2', 'D4:2 D4:1 D4:1 F4:2 G4:2 A4:4 G4:2 F4:2', 'F4:3 G4:1 A4:2 C5:2 A4:2 G4:2 F4:4', 'G4:3 A4:1 Bb4:2 C5:2 D5:4 C5:2 A4:2',
      'D5:4 C5:2 A4:2 D5:4 F5:4', 'E5:2 D5:2 C5:2 A4:2 G4:4 A4:4', 'Bb4:2 D5:2 F5:2 D5:2 Bb4:2 D5:2 F5:4', 'E5:4 D5:2 C#5:2 A4:4 C#5:4',
      'D5:2 D5:2 .:2 D5:2 C5:2 Bb4:2 A4:4', 'C5:2 C5:2 .:2 C5:2 D5:2 E5:2 G5:4', 'A5:6 G5:2 F5:4 D5:4', 'C5:2 D5:2 F5:2 G5:2 A5:8',
      'F5:4 D5:2 Bb4:2 F5:4 D5:4', 'G5:4 E5:2 C5:2 G5:4 E5:4', 'A4:2 C#5:2 E5:2 A5:2 G5:2 E5:2 C#5:2 A4:2', 'A4:8 .:4 C#5:2 E5:2',
    ],
  },
  // Jasmine, Steel: "Lighthouse Steel" -- steady and noble, held pad chords under a calm lead, G minor.
  jasmine: {
    title: 'Lighthouse Steel', bpm: 150, drums: 'rock', bass: 'drive', harm: 'pad', lead: { duty: 0.25, vib: 0.008 },
    chords: ['Gm', 'Eb', 'Bb', 'F', 'Gm', 'Eb', 'Cm', 'D', 'Eb', 'F', 'Bb', 'Gm', 'Cm', 'D', 'Gm', 'D'],
    melody: [
      'G5:4 Bb5:2 A5:2 G5:4 D5:4', 'Eb5:4 G5:2 Bb5:2 Eb6:4 D6:4', 'D6:2 C6:2 Bb5:2 F5:2 Bb5:4 D6:4', 'C6:6 A5:2 F5:4 A5:4',
      'Bb5:4 D6:2 C6:2 Bb5:4 G5:4', 'G5:2 Bb5:2 Eb6:4 D6:2 C6:2 Bb5:4', 'C6:2 Eb6:2 G6:4 F6:2 Eb6:2 C6:4', 'D6:6 F#5:2 A5:4 D6:4',
      'Eb6:4 D6:2 C6:2 Bb5:4 G5:4', 'F5:4 A5:2 C6:2 F6:4 Eb6:4', 'D6:4 F6:4 Bb6:4 F6:4', 'G6:6 F6:2 D6:4 Bb5:4',
      'C6:4 Eb6:2 D6:2 C6:4 G5:4', 'A5:4 D6:2 C6:2 A5:4 F#5:4', 'G5:2 Bb5:2 D6:2 G6:2 F6:2 D6:2 Bb5:4', 'A5:4 F#5:4 D5:4 .:4',
    ],
  },
  // Pryce, Ice: "Glacier Elder" -- slow and frosty, shimmering arpeggios, C# minor.
  pryce: {
    title: 'Glacier Elder', bpm: 132, drums: 'halftime', bass: 'pulse', harm: 'arp', lead: { duty: 0.125, vib: 0.012 },
    chords: ['C#m', 'A', 'F#m', 'G#', 'C#m', 'A', 'E', 'G#', 'A', 'B', 'C#m', 'C#m', 'F#m', 'G#', 'C#m', 'G#'],
    melody: [
      'G#5:4 C#6:4 E6:6 D#6:2', 'C#6:4 A5:4 E5:6 F#5:2', 'A5:2 G#5:2 F#5:2 A5:2 C#6:8', 'C6:4 D#6:4 G#5:8',
      'E6:4 G#6:4 C#6:6 B5:2', 'A5:4 C#6:4 E6:4 C#6:4', 'B5:2 G#5:2 E5:2 G#5:2 B5:4 E6:4', 'D#6:8 C6:4 G#5:4',
      'C#6:4 E6:4 A6:4 E6:4', 'D#6:4 F#6:4 B6:4 F#6:4', 'G#6:6 F#6:2 E6:4 C#6:4', 'C#6:8 .:4 G#5:2 B5:2',
      'C#6:4 A5:2 F#5:2 A5:4 C#6:4', 'C6:4 D#6:2 G#6:2 F#6:4 D#6:4', 'E6:4 C#6:2 G#5:2 E5:4 G#5:4', 'G#5:8 C6:4 D#6:4',
    ],
  },
  // Clair, Dragon: "Rising Dragon" -- epic and soaring, heavy drums with cymbals, E minor.
  clair: {
    title: 'Rising Dragon', bpm: 176, drums: 'heavy', crash: true, bass: 'drive', harm: 'mixed', arpBars: [8, 16], lead: { duty: 0.25, vib: 0.007 },
    chords: ['Em', 'C', 'D', 'B', 'Em', 'C', 'Am', 'B', 'C', 'D', 'Em', 'Em', 'Am', 'B', 'C', 'B'],
    melody: [
      'E5:2 G5:2 B5:4 E6:4 D6:2 B5:2', 'C6:4 B5:2 G5:2 E5:4 G5:4', 'F#5:2 A5:2 D6:4 C6:2 A5:2 F#5:4', 'D#6:4 F#6:4 B5:8',
      'G6:4 F#6:2 E6:2 B5:4 E6:4', 'E6:2 D6:2 C6:2 G5:2 C6:4 E6:4', 'A5:2 C6:2 E6:2 A6:2 G6:2 E6:2 C6:4', 'B5:4 D#6:4 F#6:4 A6:4',
      'G6:3 F#6:1 E6:4 C6:4 E6:4', 'F#6:3 E6:1 D6:4 A5:4 D6:4', 'E6:2 F#6:2 G6:4 B6:4 G6:4', 'E6:8 .:4 B5:2 D6:2',
      'E6:4 C6:2 A5:2 E6:4 A6:4', 'F#6:4 D#6:2 B5:2 F#6:4 B6:4', 'G6:2 E6:2 C6:2 E6:2 G6:4 C7:4', 'B6:4 A6:2 F#6:2 D#6:2 B5:2 F#5:2 D#5:2',
    ],
  },
  // The Silver Conference and Professor Oak at the Bell Tower: "Silver Anthem", C minor.
  silver: {
    title: 'Silver Anthem', bpm: 180, drums: 'drive', crash: true, bass: 'drive', harm: 'mixed', arpBars: [8, 16],
    chords: ['Cm', 'Ab', 'Bb', 'G', 'Cm', 'Ab', 'Fm', 'G', 'Ab', 'Bb', 'Eb', 'Cm', 'Ab', 'Bb', 'G', 'G'],
    melody: [
      'C5:2 Eb5:2 G5:2 C6:6 Bb5:2 G5:2', 'Ab5:4 G5:2 Eb5:2 C5:4 Eb5:4', 'D5:2 F5:2 Bb5:4 Ab5:2 G5:2 F5:4', 'G5:4 B5:4 D6:4 B5:2 G5:2',
      'Eb6:4 D6:2 C6:2 G5:4 C6:4', 'C6:2 Bb5:2 Ab5:2 G5:2 Ab5:4 Eb5:4', 'F5:2 Ab5:2 C6:2 F6:2 Eb6:2 C6:2 Ab5:2 C6:2', 'B5:6 D6:2 G5:8',
      'C6:3 Bb5:1 Ab5:4 Eb5:4 Ab5:4', 'D6:3 C6:1 Bb5:4 F5:4 Bb5:4', 'Eb6:2 F6:2 G6:4 F6:2 Eb6:2 Bb5:4', 'C6:8 .:4 G5:2 Bb5:2',
      'C6:4 Eb6:4 Ab6:4 G6:2 Eb6:2', 'D6:4 F6:4 Bb6:4 Ab6:2 F6:2', 'G6:4 F6:2 D6:2 B5:4 D6:4', 'G6:2 F6:2 D6:2 B5:2 G5:2 B5:2 D6:2 F6:2',
    ],
  },
  // ----- Hoenn: one theme per gym, a villain theme for Magma and Aqua, and the Sky Pillar finale -----
  // Roxanne, Rock: "Rustboro Lesson" -- steady and studious, stomping drums and power chords, D minor.
  roxanne: {
    title: 'Rustboro Lesson', bpm: 152, drums: 'stomp', bass: 'stomp', harm: 'power',
    chords: ['Dm', 'Dm', 'Bb', 'C', 'Dm', 'F', 'C', 'A', 'Bb', 'C', 'Dm', 'Am', 'Bb', 'C', 'Dm', 'A'],
    melody: [
      'D5:4 A4:2 D5:2 F5:4 E5:4', 'D5:2 F5:2 A5:4 G5:2 F5:2 D5:4', 'D5:2 F5:2 Bb5:4 A5:2 F5:2 D5:4', 'E5:4 G5:2 E5:2 C5:8',
      'A5:4 F5:2 A5:2 D6:4 C6:4', 'A5:2 C6:2 F6:4 E6:2 C6:2 A5:4', 'G5:2 E5:2 C5:2 E5:2 G5:4 C6:4', 'C#6:6 B5:2 A5:4 E5:4',
      'F5:2 Bb5:2 D6:4 C6:2 Bb5:2 F5:4', 'G5:2 C6:2 E6:4 D6:2 C6:2 G5:4', 'F6:4 E6:2 D6:2 A5:4 D6:4', 'E6:4 C6:2 A5:2 E5:4 A5:4',
      'D6:2 F6:2 D6:2 Bb5:2 F5:4 Bb5:4', 'E6:2 G6:2 E6:2 C6:2 G5:4 C6:4', 'D6:4 A5:2 F5:2 D5:4 F5:4', 'E5:2 A5:2 C#6:2 E6:2 A5:8',
    ],
  },
  // Brawly, Fighting: "Big Wave Brawl" -- surf-rock drive with a punchy lead, E major.
  brawly: {
    title: 'Big Wave Brawl', bpm: 184, drums: 'drive', bass: 'roll', harm: 'stab', lead: { duty: 0.25, gate: 0.7, vib: 0.006 },
    chords: ['E', 'E', 'A', 'B', 'E', 'C#m', 'A', 'B', 'A', 'B', 'G#m', 'C#m', 'A', 'B', 'E', 'B'],
    melody: [
      'E5:2 G#5:2 B5:4 G#5:2 E5:2 B4:4', 'E5:1 F#5:1 G#5:2 B5:2 E6:6 D#6:2 B5:2', 'C#6:4 B5:2 A5:2 E5:4 A5:4', 'B5:2 A5:2 F#5:2 D#5:2 F#5:4 B5:4',
      'G#5:2 B5:2 E6:4 D#6:2 B5:2 G#5:4', 'E5:2 G#5:2 C#6:4 B5:2 G#5:2 E5:4', 'A5:3 B5:1 C#6:4 E6:4 C#6:4', 'D#6:6 C#6:2 B5:4 F#5:4',
      'E6:2 C#6:2 A5:2 C#6:2 E6:4 A6:4', 'F#6:2 D#6:2 B5:2 D#6:2 F#6:4 B6:4', 'G#6:4 F#6:2 D#6:2 B5:4 G#5:4', 'C#6:4 E6:4 G#6:4 E6:4',
      'A6:2 G#6:2 E6:2 C#6:2 A5:4 C#6:4', 'B5:2 C#6:2 D#6:2 F#6:2 B6:8', 'G#6:4 E6:2 B5:2 G#5:4 B5:4', 'F#5:1 G#5:1 A5:1 B5:1 D#6:4 F#6:4 .:4',
    ],
  },
  // Wattson, Electric: "Power Surge" -- crackling staccato, pumping bass, quick arpeggios, A major.
  wattson: {
    title: 'Power Surge', bpm: 192, drums: 'rock', bass: 'pump', harm: 'fastarp', lead: { duty: 0.125, gate: 0.6, vib: 0.004 },
    chords: ['A', 'E', 'F#m', 'D', 'A', 'E', 'D', 'E', 'F#m', 'D', 'A', 'E', 'D', 'E', 'A', 'E'],
    melody: [
      'A5:1 .:1 A5:1 .:1 C#6:2 E6:2 A6:4 E6:4', 'G#5:1 .:1 G#5:1 .:1 B5:2 E6:2 G#6:4 E6:4', 'F#5:2 A5:2 C#6:2 F#6:2 E6:2 C#6:2 A5:4', 'D6:2 C#6:2 A5:2 F#5:2 A5:4 D6:4',
      'E6:1 D6:1 C#6:1 B5:1 A5:4 C#6:4 E6:4', 'B5:1 A5:1 G#5:1 F#5:1 E5:4 G#5:4 B5:4', 'A5:2 D6:2 F#6:4 E6:2 D6:2 A5:4', 'B5:2 E6:2 G#6:2 B6:2 G#6:4 E6:4',
      'C#6:2 .:2 C#6:2 A5:2 F#5:4 A5:4', 'D6:2 .:2 D6:2 A5:2 F#5:4 D6:4', 'E6:2 C#6:2 A5:2 C#6:2 E6:2 A6:2 E6:4', 'G#6:6 F#6:2 E6:4 B5:4',
      'F#6:2 E6:2 D6:2 A5:2 F#5:2 A5:2 D6:4', 'E6:2 D6:2 B5:2 G#5:2 E5:2 G#5:2 B5:4', 'A5:2 C#6:2 E6:2 G#6:2 A6:8', 'G#6:1 .:1 E6:1 .:1 B5:1 .:1 G#5:1 .:1 E5:4 .:4',
    ],
  },
  // Flannery, Fire: "Lavaridge Blaze" -- hot-headed and driving, galloping drums, G minor.
  flannery: {
    title: 'Lavaridge Blaze', bpm: 176, drums: 'fire', bass: 'drive', harm: 'power',
    chords: ['Gm', 'Gm', 'Eb', 'F', 'Gm', 'Gm', 'Cm', 'D', 'Eb', 'F', 'Gm', 'Gm', 'Cm', 'D', 'Gm', 'D'],
    melody: [
      'G5:2 Bb5:2 D6:4 C6:2 Bb5:2 G5:4', 'A5:2 Bb5:2 C6:2 D6:2 G6:8', 'G6:4 F6:2 Eb6:2 Bb5:4 G5:4', 'A5:2 C6:2 F6:4 Eb6:2 C6:2 A5:4',
      'D6:1 Eb6:1 D6:1 C6:1 Bb5:4 G5:4 D5:4', 'G5:2 A5:2 Bb5:2 C6:2 D6:4 Bb5:4', 'Eb6:4 D6:2 C6:2 G5:4 C6:4', 'F#5:2 A5:2 D6:4 C6:2 A5:2 F#5:4',
      'Bb5:2 Eb6:2 G6:4 F6:2 Eb6:2 Bb5:4', 'C6:2 F6:2 A6:4 G6:2 F6:2 C6:4', 'Bb6:4 A6:2 G6:2 D6:4 Bb5:4', 'G6:3 F6:1 D6:4 Bb5:4 G5:4',
      'C6:2 Eb6:2 G6:4 F6:2 Eb6:2 C6:4', 'D6:2 F#6:2 A6:4 F#6:2 D6:2 A5:4', 'G6:4 D6:2 Bb5:2 G5:4 Bb5:4', 'A5:1 Bb5:1 C6:1 D6:1 F#6:4 A6:4 .:4',
    ],
  },
  // Norman, Normal: "Petalburg Resolve" -- a steady, heroic march with a big warm lead, B-flat major.
  norman: {
    title: 'Petalburg Resolve', bpm: 164, drums: 'rock', bass: 'drive', harm: 'mixed', arpBars: [8, 16],
    chords: ['Bb', 'F', 'Gm', 'Eb', 'Bb', 'F', 'Eb', 'F', 'Gm', 'Eb', 'Bb', 'F', 'Eb', 'F', 'Bb', 'F'],
    melody: [
      'F5:2 Bb5:2 D6:6 C6:2 Bb5:4', 'C6:4 A5:2 F5:2 C6:4 A5:4', 'Bb5:2 D6:2 G6:4 F6:2 D6:2 Bb5:4', 'Eb6:4 D6:2 Bb5:2 G5:4 Bb5:4',
      'D6:3 Eb6:1 F6:4 D6:4 Bb5:4', 'C6:3 D6:1 Eb6:4 C6:4 A5:4', 'Bb5:2 Eb6:2 G6:4 F6:2 Eb6:2 Bb5:4', 'A5:6 Bb5:2 C6:8',
      'D6:4 Bb5:2 G5:2 D6:4 G6:4', 'G6:4 Eb6:2 Bb5:2 Eb6:4 G6:4', 'F6:2 D6:2 Bb5:2 D6:2 F6:4 Bb6:4', 'A6:6 G6:2 F6:4 C6:4',
      'G6:2 F6:2 Eb6:2 Bb5:2 G5:4 Bb5:4', 'A5:2 C6:2 F6:2 A6:2 G6:4 F6:4', 'D6:4 F6:4 Bb6:8', 'A6:2 G6:2 F6:2 Eb6:2 D6:2 C6:2 A5:4',
    ],
  },
  // Winona, Flying: "Fortree Skyline" -- light and soaring, airy arpeggios, a thin fluttering lead, D major.
  winona: {
    title: 'Fortree Skyline', bpm: 160, drums: 'light', bass: 'roll', harm: 'arp', lead: { duty: 0.125, vib: 0.012 },
    chords: ['D', 'A', 'Bm', 'G', 'D', 'A', 'G', 'A', 'Bm', 'G', 'D', 'A', 'G', 'A', 'D', 'A'],
    melody: [
      'A5:2 D6:2 F#6:4 E6:2 D6:2 A5:4', 'C#6:2 E6:2 A6:4 G6:2 E6:2 C#6:4', 'D6:4 B5:2 F#5:2 B5:4 D6:4', 'B5:2 D6:2 G6:4 F#6:2 D6:2 B5:4',
      'F#6:6 E6:2 D6:4 A5:4', 'E6:6 D6:2 C#6:4 A5:4', 'D6:2 B5:2 G5:2 B5:2 D6:2 G6:2 B6:4', 'A6:8 E6:4 C#6:4',
      'B5:3 C#6:1 D6:4 F#6:4 B6:4', 'G6:3 F#6:1 E6:4 D6:4 B5:4', 'A5:2 D6:2 F#6:2 A6:2 F#6:4 D6:4', 'E6:2 C#6:2 A5:2 C#6:2 E6:8',
      'B6:4 A6:2 G6:2 D6:4 B5:4', 'C#6:4 E6:4 A6:4 G6:4', 'F#6:4 D6:2 A5:2 F#5:4 A5:4', 'E5:2 A5:2 C#6:2 E6:2 A6:4 .:4',
    ],
  },
  // Tate & Liza, Psychic: "Twin Minds" -- every phrase answered by its twin an octave away, C-sharp minor.
  'tate-liza': {
    title: 'Twin Minds', bpm: 150, drums: 'halftime', bass: 'pulse', harm: 'pad', lead: { duty: 0.5, vib: 0.01 },
    chords: ['C#m', 'C#m', 'A', 'B', 'C#m', 'G#', 'A', 'B', 'F#m', 'G#', 'C#m', 'A', 'F#m', 'G#', 'C#m', 'G#'],
    melody: [
      'C#5:2 E5:2 G#5:4 C#6:2 E6:2 G#6:4', 'G#5:2 E5:2 C#5:4 G#6:2 E6:2 C#6:4', 'A5:2 C#6:2 E6:4 A5:2 C#6:2 E6:4', 'F#6:2 D#6:2 B5:4 F#5:2 D#5:2 B4:4',
      'E6:4 D#6:2 C#6:2 G#5:4 C#6:4', 'C6:4 D#6:2 G#6:2 G#5:4 C6:4', 'C#6:2 E6:2 A6:4 C#5:2 E5:2 A5:4', 'B5:4 D#6:4 F#6:4 D#6:4',
      'F#5:2 A5:2 C#6:4 F#6:2 A6:2 C#6:4', 'G#5:2 C6:2 D#6:4 G#6:2 C6:2 D#6:4', 'E6:2 G#6:2 C#6:4 E5:2 G#5:2 C#5:4', 'A5:4 C#6:4 E6:4 A6:4',
      'A6:2 F#6:2 C#6:4 A5:2 F#5:2 C#5:4', 'D#6:4 C6:4 G#5:4 D#6:4', 'C#6:2 E6:2 G#6:4 E6:2 C#6:2 G#5:4', 'G#5:4 .:2 G#5:1 .:1 G#6:4 .:4',
    ],
  },
  // Juan, Water: "Sootopolis Grace" -- an elegant, flowing melody over rolling arpeggios, E-flat major.
  juan: {
    title: 'Sootopolis Grace', bpm: 156, drums: 'light', bass: 'roll', harm: 'slowarp', lead: { duty: 0.25, vib: 0.012 },
    chords: ['Eb', 'Cm', 'Ab', 'Bb', 'Eb', 'Cm', 'Fm', 'Bb', 'Ab', 'Bb', 'Gm', 'Cm', 'Ab', 'Bb', 'Eb', 'Bb'],
    melody: [
      'Bb5:4 G5:2 Eb5:2 G5:4 Bb5:4', 'C6:4 G5:2 Eb5:2 G5:4 C6:4', 'Eb6:4 C6:2 Ab5:2 C6:4 Eb6:4', 'D6:6 C6:2 Bb5:8',
      'G6:4 F6:2 Eb6:2 Bb5:4 Eb6:4', 'Eb6:4 D6:2 C6:2 G5:4 C6:4', 'Ab5:2 C6:2 F6:4 Eb6:2 C6:2 Ab5:4', 'Bb5:8 D6:4 F6:4',
      'Ab6:6 G6:2 Eb6:4 C6:4', 'F6:6 Eb6:2 D6:4 Bb5:4', 'G6:4 D6:2 Bb5:2 G5:4 Bb5:4', 'C6:4 Eb6:4 G6:8',
      'Ab6:2 G6:2 F6:2 Eb6:2 C6:4 Ab5:4', 'Bb5:2 D6:2 F6:2 Ab6:2 G6:4 F6:4', 'Eb6:4 G6:4 Bb6:8', 'F6:2 D6:2 Bb5:2 F5:2 D5:4 .:4',
    ],
  },
  // Team Magma and Team Aqua: "Grand Design" -- a heavy, menacing march for both villain teams, F minor.
  teams: {
    title: 'Grand Design', bpm: 172, drums: 'heavy', crash: true, bass: 'boss', harm: 'power', lead: { duty: 0.25, gate: 0.8, vib: 0.006 },
    chords: ['Fm', 'Fm', 'Db', 'Eb', 'Fm', 'Fm', 'Bbm', 'C', 'Db', 'Eb', 'Fm', 'Db', 'Bbm', 'C', 'Fm', 'C'],
    melody: [
      'F5:2 .:2 F5:2 Ab5:2 C6:4 Bb5:2 Ab5:2', 'G5:2 Ab5:2 F5:4 C5:4 F5:4', 'Ab5:2 .:2 Ab5:2 Db6:2 F6:4 Eb6:2 Db6:2', 'Bb5:2 Eb6:2 G6:4 F6:2 Eb6:2 Bb5:4',
      'C6:4 Db6:2 C6:2 Ab5:4 F5:4', 'F5:1 G5:1 Ab5:1 Bb5:1 C6:4 F6:4 C6:4', 'Db6:4 C6:2 Bb5:2 F5:4 Bb5:4', 'E5:2 G5:2 C6:4 Bb5:2 G5:2 E5:4',
      'F6:4 Eb6:2 Db6:2 Ab5:4 Db6:4', 'G6:4 F6:2 Eb6:2 Bb5:4 Eb6:4', 'Ab6:4 G6:2 F6:2 C6:4 F6:4', 'F6:3 Eb6:1 Db6:4 Ab5:8',
      'Bb5:2 Db6:2 F6:2 Bb6:2 Ab6:4 F6:4', 'G6:2 E6:2 C6:2 G5:2 E5:4 G5:4', 'F6:2 C6:2 Ab5:2 F5:2 C5:4 F5:4', 'E5:2 G5:2 Bb5:2 C6:2 E6:4 .:4',
    ],
  },
  // Rayquaza at the Sky Pillar: "Lord of the Sky" -- the biggest finale yet, thundering taiko and crashes, D minor.
  rayquaza: {
    title: 'Lord of the Sky', bpm: 188, drums: 'taiko', crash: true, bass: 'boss', harm: 'mixed', arpBars: [8, 16],
    chords: ['Dm', 'Bb', 'C', 'A', 'Dm', 'Bb', 'Gm', 'A', 'Bb', 'C', 'F', 'Dm', 'Gm', 'A', 'Dm', 'A'],
    melody: [
      'D5:2 F5:2 A5:2 D6:6 C6:2 A5:2', 'Bb5:4 A5:2 F5:2 D5:4 F5:4', 'E5:2 G5:2 C6:4 Bb5:2 G5:2 E5:4', 'A5:4 C#6:4 E6:4 C#6:2 A5:2',
      'F6:4 E6:2 D6:2 A5:4 D6:4', 'D6:2 C6:2 Bb5:2 A5:2 Bb5:4 F5:4', 'G5:2 Bb5:2 D6:2 G6:2 F6:2 D6:2 Bb5:2 D6:2', 'C#6:6 E6:2 A5:8',
      'D6:3 C6:1 Bb5:4 F5:4 Bb5:4', 'E6:3 D6:1 C6:4 G5:4 C6:4', 'F6:2 G6:2 A6:4 G6:2 F6:2 C6:4', 'D6:8 .:4 A5:2 C6:2',
      'D6:4 F6:4 Bb6:4 A6:2 F6:2', 'E6:4 G6:4 A6:4 G6:2 E6:2', 'A6:4 G6:2 F6:2 D6:4 F6:4', 'A6:2 G6:2 E6:2 C#6:2 A5:2 C#6:2 E6:2 G6:2',
    ],
  },
  // Team Rocket: "Rocket Scheme" -- a sneaky, tiptoeing villain march with a clipped lead, A minor.
  rocket: {
    title: 'Rocket Scheme', bpm: 160, drums: 'march', bass: 'drive', harm: 'stab', lead: { duty: 0.25, gate: 0.55, vib: 0 },
    chords: ['Am', 'Am', 'F', 'E', 'Am', 'Am', 'Dm', 'E', 'F', 'G', 'Am', 'Am', 'Dm', 'E', 'Am', 'E'],
    melody: [
      'A4:1 .:1 C5:1 .:1 E5:1 .:1 D#5:1 E5:1 .:2 A4:2 C5:4', 'B4:1 .:1 C5:1 .:1 D5:2 C5:2 B4:2 A4:2 G#4:4', 'A4:1 .:1 C5:1 .:1 F5:2 E5:2 F5:2 A5:2 C6:4', 'B5:2 G#5:2 E5:2 D5:2 C5:2 B4:2 G#4:4',
      'E5:1 .:1 E5:1 .:1 A5:2 G#5:2 A5:2 C6:2 E6:4', 'D6:2 C6:2 B5:2 A5:2 G#5:2 A5:2 E5:4', 'F5:1 .:1 F5:1 .:1 A5:2 D6:2 C6:2 A5:2 F5:4', 'E5:2 F5:2 E5:2 D#5:2 E5:4 G#5:4',
      'C6:2 .:2 A5:2 F5:2 C6:2 F6:2 E6:4', 'D6:2 .:2 B5:2 G5:2 D6:2 G6:2 F6:4', 'E6:2 D#6:2 E6:2 C6:2 A5:2 C6:2 E6:4', 'A6:4 G#6:2 E6:2 C6:2 A5:2 .:4',
      'D6:1 .:1 F6:1 .:1 A6:2 F6:2 D6:2 A5:2 F5:4', 'G#5:1 .:1 B5:1 .:1 E6:2 D6:2 B5:2 G#5:2 E5:4', 'A5:2 C6:2 E6:2 A6:2 G#6:2 E6:2 C6:4', 'B5:2 .:2 G#5:2 .:2 E5:2 D#5:2 E5:4',
    ],
  },
};
// Short one-shot jingles for the result: melody, then [chord, steps] segments under it.
const MUSIC_JINGLES = {
  victory: { bpm: 150, melody: 'C5:1 E5:1 G5:1 C6:5 G5:2 A5:2 B5:2 C6:10', chords: [['C', 8], ['G', 6], ['C', 10]], drums: [[0, 'k'], [8, 's'], [14, 'k'], [14, 'c']] },
  defeat:  { bpm: 96,  melody: 'E5:2 D5:2 C5:2 B4:2 A4:10', chords: [['Am', 8], ['E', 2], ['Am', 8]], drums: [[0, 'k'], [8, 'k']] },
  draw:    { bpm: 110, melody: 'C5:2 F5:2 E5:2 D5:2 G4:10', chords: [['C', 4], ['F', 4], ['G', 10]], drums: [[0, 'k'], [8, 's']] },
  // A big story battle is about to start.
  showdown: { bpm: 138, melody: 'A4:1 A4:1 .:1 A4:1 C5:2 E5:2 D5:1 C5:1 B4:2 E5:4', chords: [['Am', 8], ['F', 4], ['E', 4]], drums: [[0, 'k'], [1, 'k'], [3, 'k'], [4, 's'], [8, 'k'], [10, 's'], [12, 'k'], [12, 'c']] },
  // A side quest is complete.
  quest:   { bpm: 160, melody: 'E5:1 G5:1 C6:2 G5:1 C6:1 E6:6', chords: [['C', 4], ['G', 2], ['C', 6]], drums: [[0, 'k'], [4, 's'], [6, 'k'], [6, 'c']] },
  // A Pokémon joins your story team.
  join:    { bpm: 152, melody: 'G4:1 C5:1 E5:1 G5:2 E5:1 G5:1 C6:4 A5:1 B5:1 C6:2 D6:2 E6:8', chords: [['C', 6], ['F', 4], ['G', 6], ['C', 9]], drums: [[0, 'k'], [4, 's'], [6, 'k'], [10, 's'], [12, 'k'], [14, 's'], [16, 'k'], [16, 'c']] },
};

const MUSIC_DRUMS = {
  rock:     { k: [0, 8, 10], s: [4, 12], h: [0, 2, 4, 6, 8, 10, 12, 14] },
  drive:    { k: [0, 6, 8, 14], s: [4, 12], h: [0, 2, 4, 6, 8, 10, 12, 14, 15] },
  stomp:    { k: [0, 3, 8, 11], s: [4, 12], h: [0, 4, 8, 12] },
  light:    { k: [0, 10], s: [12], h: [0, 2, 4, 6, 8, 10, 12, 14] },
  march:    { k: [0, 8], s: [4, 12, 14, 15], h: [0, 2, 4, 6, 8, 10, 12, 14] },
  halftime: { k: [0, 10], s: [8], h: [0, 4, 8, 12] },
  waltz:    { k: [0], s: [4, 8], h: [0, 2, 4, 6, 8, 10] },
  taiko:    { k: [0], t: [0, 3, 6, 8, 11, 14], s: [12], h: [2, 6, 10, 14] },
  fire:     { k: [0, 4, 8, 12], s: [4, 12], h: [1, 3, 5, 7, 9, 11, 13, 15] },
  heavy:    { k: [0, 3, 6, 8, 11], s: [4, 12], h: [0, 2, 4, 6, 8, 10, 12, 14] },
};
// Bass lines per bar: [step, midi, length] from the chord root r (octave 2), its fifth f and the
// next bar's root n.
const MUSIC_BASS = {
  drive: (r, f) => [r, r, r + 12, r, r, r, f, r + 12].map((m, i) => [i * 2, m, 2]),
  stomp: (r, f) => [[0, r, 3], [3, r, 2], [6, r + 12, 2], [8, r, 3], [11, r, 2], [14, f, 2]],
  roll: (r, f) => [r, f, r + 12, f, r, f, r + 12, f].map((m, i) => [i * 2, m, 2]),
  pump: r => Array.from({ length: 16 }, (_, i) => [i, i % 4 === 2 ? r + 12 : r, 1]),
  waltz: (r, f) => [[0, r, 4], [4, r + 12, 2], [8, f, 2]],
  pulse: (r, f) => [[0, r, 6], [8, r, 4], [12, f, 4]],
  boss: (r, f, n) => {
    let next = n;
    while (next - r > 6) next -= 12;
    while (r - next > 6) next += 12;
    const lead = next === r ? r - 1 : next > r ? next - 1 : next + 1;   // creep toward the next root
    return [r, r, r + 12, r, r, r + 12, lead, lead].map((m, i) => [i * 2, m, 2]);
  },
};
// Harmony per bar: [step, channel, midi, length] from the chord tones t (octave 4) and the bar index.
const arpCycle = t => [t[0], t[1], t[2], t[0] + 12, t[2], t[1]];
const MUSIC_HARM = {
  arp: t => Array.from({ length: 16 }, (_, i) => [i, 'harm', arpCycle(t)[i % 6], 1]),
  stab: t => [2, 6, 10, 14].flatMap(s => t.map(m => [s, 'stab', m, 1])),
  fastarp: t => Array.from({ length: 16 }, (_, i) => [i, 'harm', [t[0], t[1], t[2], t[0] + 12][i % 4] + 12, 1]),
  slowarp: t => Array.from({ length: 8 }, (_, i) => [i * 2, 'harm', arpCycle(t)[i % 6], 2]),
  power: t => [0, 8].flatMap(s => [t[0], t[0] + 7].map(m => [s, 'stab', m, 2])),
  waltz: t => [4, 8].flatMap(s => t.map(m => [s, 'stab', m, 2])),
  pad: (t, spb) => t.map(m => [0, 'pad', m, spb]).concat([2, 6, 10, 14].map(s => [s, 'stab', t[0] + 12, 1])),
};

const LEAD_DEFAULT = { duty: 0.25, gate: 0.92, vib: 0.007 };

function parseLine(line, startStep, ch, out, opts) {
  let step = startStep;
  for (const tok of line.trim().split(/\s+/)) {
    const [n, l] = tok.split(':'); const len = Number(l);
    if (n !== '.') out.push({ step, ch, midi: noteMidi(n), len, opts });
    step += len;
  }
  return step;
}

// Turns a song into a list of note events per step of one loop.
function compileSong(song) {
  const spb = song.spb || 16;
  const lead = { ...LEAD_DEFAULT, ...(song.lead || {}) };
  const drums = MUSIC_DRUMS[song.drums];
  const ev = [];
  song.melody.forEach((bar, b) => {
    const end = parseLine(bar, b * spb, 'lead', ev, lead);
    if (end !== (b + 1) * spb) throw new Error(`bar ${b + 1} is ${end - b * spb} steps, not ${spb}`);
  });
  song.chords.forEach((c, b) => {
    const base = b * spb;
    const r = chordMidis(c, 2)[0], f = r + 7;
    const n = chordMidis(song.chords[(b + 1) % song.chords.length], 2)[0];
    MUSIC_BASS[song.bass || 'drive'](r, f, n).forEach(([s, m, len]) => ev.push({ step: base + s, ch: 'bass', midi: m, len }));
    const t = chordMidis(c, 4).slice(0, 3);
    if (/5$/.test(c)) t[2] = t[0] + 12;    // power chord: root, fifth, octave
    const harm = song.harm || 'mixed';
    const mode = harm === 'mixed' ? (b >= song.arpBars[0] && b < song.arpBars[1] ? 'arp' : 'stab') : harm;
    MUSIC_HARM[mode](t, spb).forEach(([s, ch, m, len]) => { if (s < spb) ev.push({ step: base + s, ch, midi: m, len }); });
    const fill = b % 8 === 7;
    drums.k.forEach(s => ev.push({ step: base + s, ch: 'kick' }));
    (drums.t || []).forEach(s => ev.push({ step: base + s, ch: 'tom' }));
    const sn = fill ? [...drums.s.filter(s => s < spb - 4), spb - 6, spb - 4, spb - 3, spb - 2, spb - 1] : drums.s;
    sn.forEach(s => ev.push({ step: base + s, ch: 'snare' }));
    drums.h.forEach(s => { if (!(fill && s >= spb - 4)) ev.push({ step: base + s, ch: 'hat' }); });
    if (song.crash && b % 8 === 0) ev.push({ step: base, ch: 'crash' });
  });
  const steps = song.melody.length * spb;
  const at = Array.from({ length: steps }, () => []);
  ev.forEach(e => at[e.step % steps].push(e));
  return { bpm: song.bpm, steps, at };
}

function compileJingle(j) {
  const ev = [];
  const len = parseLine(j.melody, 0, 'lead', ev, LEAD_DEFAULT);
  let step = 0;
  for (const [c, n] of j.chords) {
    ev.push({ step, ch: 'bass', midi: chordMidis(c, 2)[0], len: n });
    chordMidis(c, 4).forEach(m => ev.push({ step, ch: 'pad', midi: m, len: n }));
    step += n;
  }
  j.drums.forEach(([s, kind]) => ev.push({ step: s, ch: { k: 'kick', s: 'snare', c: 'crash' }[kind] }));
  return { bpm: j.bpm, steps: Math.max(len, step), ev };
}

// One voice of the synth. Works with a live or an offline AudioContext.
function musicVoice(ctx, out, kit, e, t, stepDur) {
  const dur = (e.len || 1) * stepDur;
  if (e.ch === 'kick' || e.ch === 'tom') {
    const o = ctx.createOscillator(), g = ctx.createGain();
    const [f0, f1, vol, decay] = e.ch === 'kick' ? [150, 42, 0.85, 0.16] : [140, 80, 0.55, 0.26];
    if (e.ch === 'tom') o.type = 'triangle';
    o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + decay * 0.75);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + decay);
    o.connect(g); g.connect(out); o.start(t); o.stop(t + decay + 0.02);
    return;
  }
  if (e.ch === 'snare' || e.ch === 'hat' || e.ch === 'crash') {
    const src = ctx.createBufferSource(); src.buffer = kit.noise;
    const f = ctx.createBiquadFilter(), g = ctx.createGain();
    const spec = { snare: ['bandpass', 1900, 0.32, 0.12], hat: ['highpass', 7000, 0.08, 0.035], crash: ['highpass', 5000, 0.18, 0.9] }[e.ch];
    f.type = spec[0]; f.frequency.value = spec[1];
    g.gain.setValueAtTime(spec[2], t); g.gain.exponentialRampToValueAtTime(0.001, t + spec[3]);
    src.connect(f); f.connect(g); g.connect(out); src.start(t, Math.random() * 0.5); src.stop(t + spec[3] + 0.02);
    if (e.ch === 'snare') {
      const o = ctx.createOscillator(), g2 = ctx.createGain(); o.type = 'triangle'; o.frequency.value = 190;
      g2.gain.setValueAtTime(0.3, t); g2.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
      o.connect(g2); g2.connect(out); o.start(t); o.stop(t + 0.08);
    }
    return;
  }
  const o = ctx.createOscillator(), g = ctx.createGain();
  const lead = e.ch === 'lead' ? (e.opts || LEAD_DEFAULT) : null;
  const vol = { lead: lead && lead.duty === 0.5 ? 0.17 : 0.2, harm: 0.055, stab: 0.05, bass: 0.32, pad: 0.06 }[e.ch];
  if (e.ch === 'bass') o.type = 'triangle';
  else o.setPeriodicWave(lead ? kit[`pulse${Math.round(lead.duty * 1000)}`] || kit.pulse250 : kit.pulse125);
  o.frequency.setValueAtTime(midiFreq(e.midi), t);
  if (lead && lead.vib > 0 && e.len >= 4) {          // vibrato on held notes
    const lfo = ctx.createOscillator(), depth = ctx.createGain();
    lfo.frequency.value = 5.5; depth.gain.setValueAtTime(0, t); depth.gain.linearRampToValueAtTime(midiFreq(e.midi) * lead.vib, t + 0.25);
    lfo.connect(depth); depth.connect(o.frequency); lfo.start(t); lfo.stop(t + dur + 0.05);
  }
  const gate = e.ch === 'bass' ? dur * 0.85 : e.ch === 'harm' || e.ch === 'stab' ? Math.min(dur, 0.09) : dur * (lead ? lead.gate : 0.92);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.004);
  g.gain.setTargetAtTime(vol * 0.7, t + 0.02, 0.1);
  g.gain.setTargetAtTime(0, t + gate, 0.015);
  o.connect(g); g.connect(out); o.start(t); o.stop(t + gate + 0.1);
}

function pulseWave(ctx, duty) {
  const n = 40, real = new Float32Array(n), imag = new Float32Array(n);
  for (let k = 1; k < n; k++) real[k] = (2 / (k * Math.PI)) * Math.sin(k * Math.PI * duty);
  return ctx.createPeriodicWave(real, imag);
}
function musicKit(ctx) {
  const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const d = noise.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return { noise, pulse500: pulseWave(ctx, 0.5), pulse250: pulseWave(ctx, 0.25), pulse125: pulseWave(ctx, 0.125) };
}

// ===================== SOUND EFFECTS =====================
// Short synthesized effects for battle moments, on the same switch as the music. Every sound is
// built from oscillators and the shared noise buffer: no audio files.
function sfxNoise(c, out, kit, t, { dur, freq, q = 1, type = 'bandpass', gain = 0.5, sweepTo = null, attack = 0.004 }) {
  const src = c.createBufferSource(); src.buffer = kit.noise; src.loop = true;
  const f = c.createBiquadFilter(); f.type = type; f.Q.value = q;
  f.frequency.setValueAtTime(freq, t);
  if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f); f.connect(g); g.connect(out);
  src.start(t, Math.random() * 0.5); src.stop(t + dur + 0.05);
}
function sfxTone(c, out, t, { wave = 'square', from, to = from, dur, gain = 0.25, attack = 0.005 }) {
  const o = c.createOscillator(); o.type = wave;
  o.frequency.setValueAtTime(from, t);
  if (to !== from) o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + 0.05);
}
// Each move type's hit has its own family of sound.
const SFX_FAMILY = {
  Fire: 'blaze', Water: 'splash', Electric: 'zap', Grass: 'leaf', Bug: 'leaf', Ice: 'frost',
  Rock: 'heavy', Ground: 'heavy', Steel: 'heavy', Fighting: 'heavy', Psychic: 'mystic', Fairy: 'mystic', Ghost: 'mystic',
  Poison: 'toxic', Dark: 'toxic', Flying: 'gust', Dragon: 'gust', Normal: 'smack',
};
const SFX_HITS = {
  blaze: (c, o, k, t, v) => { sfxNoise(c, o, k, t, { dur: 0.34, freq: 2600, type: 'lowpass', sweepTo: 380, gain: 0.55 * v }); sfxTone(c, o, t, { wave: 'sawtooth', from: 220, to: 70, dur: 0.22, gain: 0.12 * v }); },
  splash: (c, o, k, t, v) => { sfxNoise(c, o, k, t, { dur: 0.3, freq: 1500, q: 2, sweepTo: 320, gain: 0.5 * v }); sfxTone(c, o, t, { wave: 'sine', from: 620, to: 170, dur: 0.2, gain: 0.25 * v }); },
  zap: (c, o, k, t, v) => { sfxTone(c, o, t, { from: 1800, to: 220, dur: 0.13, gain: 0.16 * v }); sfxTone(c, o, t + 0.05, { from: 2600, to: 300, dur: 0.12, gain: 0.12 * v }); sfxNoise(c, o, k, t, { dur: 0.1, freq: 3200, type: 'highpass', gain: 0.35 * v }); },
  leaf: (c, o, k, t, v) => { sfxNoise(c, o, k, t, { dur: 0.12, freq: 3000, type: 'highpass', gain: 0.4 * v }); sfxTone(c, o, t, { wave: 'triangle', from: 950, to: 560, dur: 0.1, gain: 0.22 * v }); },
  frost: (c, o, k, t, v) => { sfxTone(c, o, t, { wave: 'triangle', from: 2100, to: 1500, dur: 0.18, gain: 0.2 * v }); sfxTone(c, o, t + 0.04, { wave: 'triangle', from: 2800, to: 2200, dur: 0.16, gain: 0.14 * v }); sfxNoise(c, o, k, t, { dur: 0.12, freq: 5000, type: 'highpass', gain: 0.25 * v }); },
  heavy: (c, o, k, t, v) => { sfxTone(c, o, t, { wave: 'sine', from: 150, to: 38, dur: 0.24, gain: 0.7 * v }); sfxNoise(c, o, k, t, { dur: 0.16, freq: 650, type: 'lowpass', gain: 0.55 * v }); },
  mystic: (c, o, k, t, v) => { sfxTone(c, o, t, { wave: 'sine', from: 940, to: 380, dur: 0.28, gain: 0.22 * v, attack: 0.02 }); sfxTone(c, o, t, { wave: 'sine', from: 1410, to: 570, dur: 0.26, gain: 0.14 * v, attack: 0.02 }); },
  toxic: (c, o, k, t, v) => { sfxNoise(c, o, k, t, { dur: 0.2, freq: 520, q: 1.6, gain: 0.95 * v }); sfxTone(c, o, t, { from: 300, to: 110, dur: 0.18, gain: 0.2 * v }); },
  gust: (c, o, k, t, v) => { sfxNoise(c, o, k, t, { dur: 0.24, freq: 700, q: 1.5, sweepTo: 2600, gain: 0.45 * v }); sfxTone(c, o, t, { wave: 'sine', from: 170, to: 60, dur: 0.16, gain: 0.35 * v }); },
  smack: (c, o, k, t, v) => { sfxTone(c, o, t, { wave: 'sine', from: 190, to: 60, dur: 0.14, gain: 0.55 * v }); sfxNoise(c, o, k, t, { dur: 0.1, freq: 1300, gain: 0.45 * v }); },
};
const SFX = {
  // opt: { type, crit, eff }
  hit: (c, o, k, t, opt) => {
    const v = opt.eff > 1 ? 1.25 : opt.eff < 1 ? 0.7 : 1;
    (SFX_HITS[SFX_FAMILY[opt.type]] || SFX_HITS.smack)(c, o, k, t, v);
    if (opt.crit) { sfxTone(c, o, t + 0.06, { from: 1320, dur: 0.06, gain: 0.12 }); sfxTone(c, o, t + 0.12, { from: 1980, dur: 0.12, gain: 0.12 }); }
  },
  dodge: (c, o, k, t) => sfxNoise(c, o, k, t, { dur: 0.2, freq: 700, type: 'highpass', sweepTo: 4200, gain: 0.28 }),
  ko: (c, o, k, t) => { sfxTone(c, o, t, { wave: 'triangle', from: 720, to: 70, dur: 0.6, gain: 0.32 }); sfxNoise(c, o, k, t + 0.08, { dur: 0.45, freq: 420, type: 'lowpass', gain: 0.4 }); },
  synergy: (c, o, k, t) => {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => sfxTone(c, o, t + i * 0.025, { from: f, dur: 0.5, gain: 0.08, attack: 0.01 }));
    sfxNoise(c, o, k, t, { dur: 0.4, freq: 5000, type: 'highpass', gain: 0.22 });
  },
  finisher: (c, o, k, t) => { sfxTone(c, o, t, { from: 220, to: 1760, dur: 0.32, gain: 0.24 }); sfxNoise(c, o, k, t, { dur: 0.35, freq: 600, sweepTo: 6000, type: 'bandpass', gain: 0.55 }); },
  evolve: (c, o, k, t) => [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => sfxTone(c, o, t + i * 0.075, { wave: 'triangle', from: f, dur: 0.22, gain: 0.3 })),
  stamp: (c, o, k, t) => {
    sfxTone(c, o, t, { wave: 'sine', from: 130, to: 40, dur: 0.28, gain: 0.8 }); sfxNoise(c, o, k, t, { dur: 0.16, freq: 900, type: 'lowpass', gain: 0.5 });
    [1567.98, 2093, 2637].forEach((f, i) => sfxTone(c, o, t + 0.12 + i * 0.07, { wave: 'triangle', from: f, dur: 0.45, gain: 0.13 }));
  },
  quake: (c, o, k, t) => { sfxNoise(c, o, k, t, { dur: 1.4, freq: 180, type: 'lowpass', gain: 0.75, attack: 0.25 }); sfxTone(c, o, t, { wave: 'sine', from: 62, to: 34, dur: 1.3, gain: 0.5, attack: 0.2 }); },
  surge: (c, o, k, t) => { sfxNoise(c, o, k, t, { dur: 1.6, freq: 260, q: 0.8, sweepTo: 1400, gain: 0.55, attack: 0.6 }); sfxTone(c, o, t + 0.2, { wave: 'sine', from: 90, to: 55, dur: 1.2, gain: 0.3, attack: 0.3 }); },
  thunder: (c, o, k, t) => sfxNoise(c, o, k, t, { dur: 1.1, freq: 900, type: 'lowpass', sweepTo: 120, gain: 0.45, attack: 0.01 }),
};

const BattleMusic = (() => {
  const VOLUME = 0.5;
  const PREF_KEY = 'the-draft-music';
  let ctx = null, master = null, kit = null, loop = null, ducked = false;
  let enabled = true;
  try { enabled = localStorage.getItem(PREF_KEY) !== 'off'; } catch (e) { /* storage blocked: default on */ }
  const compiled = {};
  const listeners = new Set();

  function ensure() {
    if (ctx) return ctx;
    const AC = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
    if (!AC) return null;
    try { ctx = new AC(); } catch (e) { return null; }
    const comp = ctx.createDynamicsCompressor();
    master = ctx.createGain(); master.gain.value = VOLUME;
    master.connect(comp); comp.connect(ctx.destination);
    kit = musicKit(ctx);
    document.addEventListener('visibilitychange', () => {
      if (!ctx) return;
      if (document.hidden) ctx.suspend(); else if (loop) ctx.resume();
    });
    return ctx;
  }
  function tick() {
    if (!loop) return;
    const stepDur = 60 / loop.song.bpm / 4 / loop.rate;
    while (loop.t0 + loop.step * stepDur < ctx.currentTime + 0.2) {
      const t = loop.t0 + loop.step * stepDur;
      if (t >= ctx.currentTime - 0.02) for (const e of loop.song.at[loop.step % loop.song.steps]) musicVoice(ctx, loop.bus, kit, e, t, stepDur);
      loop.step++;
    }
    loop.timer = setTimeout(tick, 50);
  }
  function fadeOut(bus, sec) {
    if (!bus || !ctx) return;
    bus.gain.setTargetAtTime(0, ctx.currentTime, sec / 3);
    setTimeout(() => { try { bus.disconnect(); } catch (e) { /* already gone */ } }, sec * 1000 + 200);
  }
  return {
    isEnabled: () => enabled,
    current: () => (loop ? loop.id : null),
    onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    // Call inside a tap: phones only start audio from a user gesture.
    unlock() {
      if (!enabled) return;
      const c = ensure();
      if (c && c.state === 'suspended') c.resume();
    },
    setEnabled(on, resumeId) {
      enabled = on;
      try { localStorage.setItem(PREF_KEY, on ? 'on' : 'off'); } catch (e) { /* not saved; fine */ }
      if (on) { this.unlock(); if (resumeId) this.play(resumeId); } else this.stop(0.3);
      listeners.forEach(fn => fn(on));
    },
    play(id) {
      if (loop && loop.id === id) return;
      this.stop(0.4);
      if (!enabled || !MUSIC_SONGS[id]) return;
      const c = ensure();
      if (!c) return;
      if (c.state === 'suspended') c.resume();
      compiled[id] = compiled[id] || compileSong(MUSIC_SONGS[id]);
      const bus = c.createGain(); bus.gain.value = ducked ? 0.3 : 1; bus.connect(master);
      loop = { id, song: compiled[id], t0: c.currentTime + 0.1, step: 0, bus, timer: null, rate: 1 };
      tick();
    },
    stop(fade = 0.4) {
      if (!loop) return;
      clearTimeout(loop.timer);
      fadeOut(loop.bus, fade);
      loop = null;
    },
    jingle(kind) {
      this.stop(0.25);
      if (!enabled || !MUSIC_JINGLES[kind]) return;
      const c = ensure();
      if (!c) return;
      const j = compileJingle(MUSIC_JINGLES[kind]);
      const stepDur = 60 / j.bpm / 4, t0 = c.currentTime + 0.3;
      const bus = c.createGain(); bus.gain.value = 1; bus.connect(master);
      j.ev.forEach(e => musicVoice(c, bus, kit, e, t0 + e.step * stepDur, stepDur));
      setTimeout(() => { try { bus.disconnect(); } catch (e) { /* gone */ } }, (j.steps * stepDur + 2) * 1000);
    },
    // Speed the current loop up or down (1 = as written) without a skip: the next step keeps its
    // place and the steps after it follow at the new tempo.
    setTempo(rate) {
      if (!loop || !ctx || loop.rate === rate) return;
      const stepOld = 60 / loop.song.bpm / 4 / loop.rate;
      const nextAt = loop.t0 + loop.step * stepOld;
      loop.rate = rate;
      loop.t0 = nextAt - loop.step * (60 / loop.song.bpm / 4 / rate);
    },
    // A one-shot effect (see SFX), only while music is on.
    sfx(name, opt = {}) {
      if (!enabled || !SFX[name]) return;
      const c = ensure();
      if (!c) return;
      if (c.state === 'suspended') c.resume();
      const out = c.createGain(); out.gain.value = 0.75; out.connect(master);
      try { SFX[name](c, out, kit, c.currentTime + 0.01, opt); } catch (e) { /* a sound is never worth an error */ }
      setTimeout(() => { try { out.disconnect(); } catch (e) { /* gone */ } }, 2500);
    },
    // Narration reads over the music: lower it while a line is spoken.
    duck(on) {
      ducked = on;
      if (loop && ctx) loop.bus.gain.setTargetAtTime(on ? 0.3 : 1, ctx.currentTime, 0.08);
    },
    // For tests: render a few seconds of a song or jingle offline and return the samples' peak/RMS.
    async renderCheck(id, seconds = 6) {
      const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      const oc = new OAC(1, Math.round(44100 * seconds), 44100);
      const k = musicKit(oc), out = oc.createGain(); out.gain.value = VOLUME;
      const comp = oc.createDynamicsCompressor(); out.connect(comp); comp.connect(oc.destination);
      if (MUSIC_SONGS[id]) {
        const s = compileSong(MUSIC_SONGS[id]), stepDur = 60 / s.bpm / 4;
        for (let i = 0; i * stepDur < seconds; i++) for (const e of s.at[i % s.steps]) musicVoice(oc, out, k, e, i * stepDur, stepDur);
      } else {
        const j = compileJingle(MUSIC_JINGLES[id]), stepDur = 60 / j.bpm / 4;
        j.ev.forEach(e => musicVoice(oc, out, k, e, e.step * stepDur, stepDur));
      }
      const buf = await oc.startRendering(); const d = buf.getChannelData(0);
      let peak = 0, sum = 0; for (let i = 0; i < d.length; i++) { const a = Math.abs(d[i]); if (a > peak) peak = a; sum += d[i] * d[i]; }
      return { peak, rms: Math.sqrt(sum / d.length) };
    },
  };
})();

// Two-player battles get the rival theme, each gym its own, Team Rocket theirs, and each League its
// finale; Hoenn's villain teams share one theme and Rayquaza has its own.
function songForBattle(gym) {
  if (!gym) return 'rival';
  if (gym.leader.song) return gym.leader.song;
  const kind = opponentKind(gym.leader);
  if (kind === 'rocket') return 'rocket';
  if (kind === 'admin' || kind === 'boss') return 'teams';
  if (kind === 'legend') return 'rayquaza';
  if (kind !== 'gym') return regionOf(gym.leader).id === 'johto' ? 'silver' : 'league';
  return MUSIC_SONGS[gym.leader.id] ? gym.leader.id : 'gym';
}

// ===================== MANGA TEXTURE =====================
// Paper grain over the whole app (a small generated tile), screentone dot shading that fades
// across a panel like a manga gradient tone, and brush-ink frames and strokes. All original and
// generated: the grain is a tiling WebP, the frame and stroke are SVG.
const PAPER_GRAIN = 'data:image/webp;base64,UklGRoQtAABXRUJQVlA4WAoAAAAQAAAAnwAAnwAAQUxQSPEsAAAB16CokSQlt/g68K+Ur21ERAzyHHn/8x+Kqmidgmj5DAZt2whKzZ/17h9DREyAqmFDFQ9bEFIeoR4XGz2Kk9BF55Jajd4aWVGl6HqebKt0USrkoSBl7FyoouC1Kd3Jnfqia/RXZRCHstm8I9jVZJTKg4ze21YpilIzvm1bkiRJkiRTU2ZCALgHLgCxiNr0/3/KrO6/ENH/CaAgSW4jSVZ0AgkgUQAhVpyI6H/4liTJkiTJtvqiqnIjuVnd+///NBKgfyGi/xPgnQS5IqdxAfwQVQIJIOnwNJOa0/UNrT0tpyyNclliCJ5187qH/bpE01KzcYD8CJu2FecwpLmBJljfwX0bSFpVR4+ml2cSp9BHBVrFIEikH4zsmIYZTe7px7ezkMypHlBtKzpQmyjCygffOjPWvbUzINZBOivNGs0Ns3g+OgbrLdu3m9e9UQ3asuqIdrRkppMlMSerk3y1MAzzp+syeBNoVdZEGpY5mSuNp1wtusPqvefT7pnbo1lulPmeKaJbxfUXTg2ikW7pgk7gboI2WVu0E2hoITI0SsOAz62tP4BdYID+AZwQIAn3/cxndHiZDzPNx0IjG1XrrnbDrGNyZiZo5mmyjTgGtdnneZIzulUbO2ow4t2b6oGuTXeU7+227SVTltBiVfPUghDfP2jY56PrNj3AqZ9nfaPrxluXsnvsXbNvt++VYXoscqKjU0ZAgmoMc/cq/N4jeax73OghumHch9YBqpKCgaTMTgJoIWY99jQSIfINRNLniQg87p88t0mKTj8rv/LZa72vVT7H23T2W+gMirbtbh0m4RMde6+P2WH7jSa7oEoa0LIQggl6qIzqrpJWmVvj9wMR6dgOjPnmbbbOVBx3ZT9+3rPqWBz1iSiGuNsERX2hmPfAvYw7yNauRu+L8I0ScQi09Fv2gFkAW4nphmyui35lZXlOFkmKjlr7xLH8r0cB8MPfsN3neU2uKc0+f8Qq2F+r+exRJS8mlqZGR7XOM1Eh9/OIfNRj7eNyjYA1dDPKVO77SjwM7HRGAfTCDV1EYVPmN8R95GnVzJn3WwJL/cj+BtMXqdwJ7j571bkrda/MOxw0UDQxqy8NBlwvud23g5nIXRfBJ3E5XPY+RcKdE++8pCCpPJJDGOBDA+dOac1Mypiklaq/n9uH5MeZ728EmXc+PXDpr5+a6ffaZT5ghx2kkg9296Pjyd49r7TSTYf7besKe9nphz2v8k2SJqkDz1+TMu4ZJ6FHNIT1SN8pHdq4TXUz/PmwF34Y4Pv77+8KzyvVzKruziq/3T2yUKj+8mFuRPRANZDCWRfAuxUJ74gwmYgwxMxO1Nl+ZuHCqOFTjoXSlfCC5n3FigqG0LNCP0XPf30P8ActVBV8f8HKgIeAcW7qXAqP//1Ygz1LM9HirRrtAg1773a9OfpWRs0kj6/9EPS1Dd2bMmHOTPJaJMx2nanWKK+Mc8qP8pT4Da3bf/1z8+MHH2ux8/vXd5ZLTPUeOKfCPf3XPz/+HxVn3WRN3QE4rxNG+HSJO7mYuPG2QU4vchE3aLHTd3wqxf2TMZO8EM6rO4MkE7g5I+bgO7f2+QWw0OscV7NECmoqlGjnE/hbwHHTK/l6GmCQ08VmPl574Dl84xWEJ0UfEzC0+mX7qyD2+pHqrkM3FTXJ9VwhQREYbkCulT8/rslcEgRwHhmoQWDSkRkp8jJoTZ13W/7N9/Y5x7Lbs55tW89axKva6brWgipBst89nfTcc2RvFLtGuzu1mV5aHgzVvHdZWtlmMyPqwkYcIQPUaWceLW+zotI9VxxIYzM/m4LIWjOTfmM2K6YuhSTBaUoXdCdy+ezu3GenuZ0GRAfzD8WYk1gwQ4Kgr2teOau3GWCm8jghG4OAxd2USYaItY1+MUyrocIh8jkGd0TunOA8Ypoz1VHDvFDmMEj93fe8vdPGI0R30/iOKf7KVlCiuLkp8LCaWL7JAAMWosS7W+K35aFdCh4Q8KqoXnBvOocKmKp9L+1lyYP3BgGv5GMYMDt9RKl3Zbtz1dOau/rEnwMsCe45NUyr+59oC/V+PNgzagoGRPpNGNPrnXqAcfg4cEoJ0IBVkZjqFdHeJSobVgigRReCcqdvIm/zeLmtmPRAIMPXX/Gsjgt7ehC4+RruVNMOf7jg4ip1paUoaKBM7M79lOmDxAStMdatkyDq4Z51JymRLBF9QwOYzLIqOpMQufPuadOa9dvupf2INCb662tnYpmnBdHzeuprQ+0T3bG6RkA3GhOAMhpIbPX1411LSziBdsUW+4zQfmgd2ySCcwwM+iBYEMpDm5kdU1XbNo8Iq9DgKm/rRX/R+aSz6Z6zOfyZbXVumm+2m6E6nZTaSRPAQRv9DDM98BEH7EMPNR/IS15vu58HlwB+8TFNVdZ9rLGGea+ej0YAZjupFUGX42Fjk4EYdHmazu/cBXYGuugsUElkFyrw6qdWeuVk6OZRmMA3sdeifa3CbJpxJ2gkfqG3Bu5MSKsZG5d+36pi5UXK5/nwc9iLu28T5/kKI6D7mUr+4ikuY2gWlqi4IlFc1zPnTMfz9WtXc8HKTBLal3kgPS+hMeN7Q4Vo/U0BGGigoWh761ZXjrOZaY2k3zfkFjBxNOF5Tsgorhij+Q7eT/VuSXtDauXsbLplnv4WCxs3BKptmuZ6k/FM3B8i8WrqvPToZX7BAoYbFcpulT9xZBMtVFhc99And3SMvJQ42LkrEK4h4Zuuji4mshvKbFYd0sxdzbQ+2zG4aRvUzCTLxZRzP/PJ0+dmRLggV62oP+tqBqA5Z6ih099Wp9SJY1bZc+XNmbb58JDsUilnguCz4fvGd2rOHWP7EvvGLlNuLwp1/VpcxAJ6mfl2uietyc/M+7QwRKAWCpDwS5iPixeoUsvgKp1N0wBFUTjHetrGq6NnAmtAMAX8hbDnTiBGqwN47GvPnt43zqldgtSMfK07qylV386+aEp30rg2ZT3UL9n8fnNQVett8fn7KLXXFDxQgUQl9FWjsLJA/P4NKxe/8hpGIo08t78MxO94nk8CbiqGzgTpaHwk93pAViN9haj2q//j47x16XYDCgM2i5AZaWBKLZX+yFesYfyffmu6VHivNEIYZ6tAR62MPgkC5QLKYOmiNEDFSMdAZhgMQJtfv+qDwNDOxIZEO0237HsAdJhC8kFyTWyStgcFW4iP3yTgNluaPNAcz+tOyXQN0eXdOOwd4NPQGrL5Po3nWdo4g7VuIZqqLNTmvRrf1F1UpFiO+TTvA8giGZiMJoE2Aig+CvhmGFHMtKqPK62ROaWfYs/Vhk1T9dXXwfaYxjmZnX1slzuD7LhWrjOxAAM0mKkBqvxIxMm9QEADBAw2OOa+LU0mw//+Ddx1GEwBAiZwVcmO3y/ndmQlzb3fvvM2rKCF87J8RNPROVPIexcwgIFk02lEliqO40IFGXD5WYzAm+X9hTcSWFCfaACR+4QN/9hpps9SCZY48OsBU2YC8RzVTJNWL9qKGgrYBHF4dwA06W2A2i+L6bCmE2QEGtioxqlTrDckxf+pNzNWVJhrX5AETpnX50TcD92XKX5JlY8e8jwjrfyaFppGRQy+g+a3ahWcq8woZkaziQwHV7QCB7ihfSbLrWH7f/vYTHSQZeU9uxnb3tersqDpuT9N0lAV7yj6tbOhTnSXKQyg4X9d2CIqiyjQcnVs5rW+2mdPGa8+qQxVlsknGon+F31Y5sSeuUYbnm46A+ijdwPosk2yz03vpM1IlCrgqnp4HGU8vOsTyH4MYFivyrWh9zZWhKxyMSd3Ztj1tufm/yzKUeykjzrhj+nT3WgHKdB8rIqaXSFaeVpdYUUkh0dQa/qiBZQYRKmYenCmNDBIuVtm7jvjjORsSyMnZnJXrfuBC/QpAeruJZ+IABodVQ5OYU7+agHcxUxbd5MySouzuTdPTONtluazAFytggaGDOjWT7XV86JqkUVaSTrGIqJHEL9fMAHmhrHpQ1pIAM1bDSyKBjBYCqqwkeMaLY05wuWrqcqgC5DAANJ59h5zuSV6oOBdLcHvgnRZEIJRlmSAXrDeVEAJD0zuSACJOaU0m9emaQRo6CEQS/x1Cjai7Cow2RD1iUNDGcCotkqq8o6YhvIBlj1u9mfTO1n0LavRpE6HmAHzexUwojMD20CcO0kP1O3Hi49ucLUb8hnH6ZkXBZXQ4FY4aTddKpr3sGC63Ns0DIemGbbCb/eSpN/5XulpN5hBUul3Anggr7n59fMnMzT2IIvD9BDACpLImy9rhZFUszCmk7mPtVZvAwqAnkwda9polhhQFWyOoeGHlHYjRpK7Dc3pBgwigQQkyN11/4sAGiAw7w7gTglkMMNeKlL0LXJu0JgQLZPEPhX8NitkZkzj8boMLlgiyKh8YtqqoIbPF/P1sKIyU4ChuW8Ag1Le/C8wUwxj3hsJAZjJDA8Vc0ZRaRGce+M8hwrhbUACJSFnnxQ/O/RmIoDsG4Zp18XFV0q9qvIHDSkAZX0A9Mbwfv52UKIxTr+hhoZGg2yCngo3M4V5aCK3p2tnfSPfRJS6zjCyVNOvTuUD8x7eyd1AK/aamEYYaEAhgo/NewGIj6a/8XYL3JIQhgLYEu82g865d941XbNK6fsw+cYmM3soqoZnTT8ovX5eC0kDRrHl16qLcb2o9l0NS088CtwAfsMUrQ93kE0Xv2/Rrni7CzFWd2dPmdqWubQFKXfE68r5NCMHFI15pe5ZCwnM43GzAlI8VlW+xla/Ll3PyGEnR1pZvAsGBKVEwObcZ/jcby6AbagFsl6Flo3qB7hoPpoXYIVa1GjlHMWwyiH67UABy9AU7y01dd9i/m1TPKu8S8M8r0YNQ1GQRUNHUQMZAzGN3jAMmmH2gDWoA37qwNwZi4mAy1lGbSJLy/Cu6SZUSOi5VwM49bhv0uWaIptlrz8RxqSlZ/tk+hyPoQGS3ybAEvQLwgAFTn5fK2dkvoLOV/17v/xcd2euld7JExWlFt7pUjFGke31nRFzg2jscyJqbV5Td1eaT2d6ijZNj+VXK11wAd8/QW8DyyhbBzB28L+6clH7qLdUjV3xb3Vy5F+/OegTtVaiSXqeaeJQjNlY6VN/0hGv7riX3gtGpGgbsQxq9BQqMIH5+PPvnz95b+BgerpKAjD4k4V6s7vG67BKtD3GX7/ur7//D2Gd1tN7Iqi0BBHvbhLjwmrwxrrsTcJC9ePMQDeEaKUT2HTbNxAn0sBPAAlMM6amQaqSFMPvzUdRTYxpUXmPnaGfzyvzuXVyvKwozMkhF2PA3qqKX6xZ3IsHBaIxItjMdZqEildnxV3jn+85QAFzQaM0NIOAHhigxWcbNrxjUC8KDcTYLGNfWAJOA+hMeY2iogaIVC51szSJmoZ8ZpbykeOXNoco6An0zF//vIL/uZvfPqOrR87S8NGgRtnibDZtyzOhtlFCJzO/zUysip89FX0YacCD6lRVtYqHygMC3TvFBp1F0O0Vj+lUg8n85A4aiNugjmWztiAqYSh+64ryr9Ol280MmNgOG4jbVfy2GVwwzFiZVLu7g5TTXJjBBy0yuRmTku1d+YiyDNoy74kBshhhCBL3JJMYQL5bQ8O04pWIBvE8rbp6EDZKqJBhGlDnqSRip5YyaFctE0/moBMJPS3N2frUPtBkjZhHG8OpajU05MI03X5uxvOUWlknQyEWGqCn3KK+fHpyLB1TfwNEJSRthCBhQFm3C28ZsOj4sGuhojjHa4znnPM05MrLFYhWd5/IbooAEOCuFYIsaKxvSQ0JqjoDUFD1TD/v0nM6glzIX6Kmx3MFgGisZrsmsoXhQcwIjH9qlh1ZDdaR8XHKMkW67qeu9qrrvSZvkSZBHGmK1nnw3gu8Ay2nsvQooJbzTEjwnrhP8uQLuOeXDVBMT0YVDaNiKSfvM9DbpvMN1VSFFvS1pzTwkU+wtnX78EE0M7yXh3wl3aVCOJSknVryBCzheb4OmbNYx4cZhKw2JuP6txDzDRQmyAsUNM3AbR6jYYb6exWtlWbSoFlJUPGN62bbHc71q9sNJBLvAuq+J14po5suuc4o3cSm3OtX8IpsmjinY00HZYH6t7vEN5IMEAl1cIC4sskGUkWnSoxWS3wTx2tcroea+g4q1/xz3S0STn+YaSoRfxgWs1m4DK+Y7s5i63GffXgYaf6t9kufeZlOvr5+/aLyPz73GI8MImlOAtUXiVbrqFR+zicktioOLZ+NfJPfShi0ZrX4rWm6gCciSaai7t2Hn6N9WyetAE93i+xChL9mxF1QoNbfFF+/NLIBBezRVjHNHYs0BzvMR3NtAn7evq/eydKvYrn2LnE9XTVA40PfW8ATcAE8x4Lqhx6WxVjYOU3Ty2SvWDOd7SIF5JcL+Ov71595p70RLW7kI2pIZrgImlecKtECijKo+wZxu/cdOe12r5+W0gDB8r7ATyt33h5d89BOMuUzX9uO+sU3102b/SCNFa6mAEo6DU6IqhdO2aDZz2a41pkPPjYMKnjwrq6AyaNIzr2zsvRMiXjgWCD7+aN0XTYE5j1w9hgVz/Zy1iFnpOfKuK2gV72hAnvcgwAq7G63IjS2D8z0q0pXFE0PlADKCPagaaWnejaHnpkXppkLoVa5lsOPFwSMzj2dVNHkkmvE3vKgeWMcNheHM/vcNoU0/LblZEs3pBWV9zRFjcvcKVwT5kwPMLDji6zoaNQlQ4VWaiq/CuBernQ0H4tCGLqjAGLazYgn090vjQOlPqgdGPCLpiH0AQNJpjuKlhjgVtJpKk6hwWAeEgLK0BWol4sqBVFqY6ui6vCYtJ5IbxS9CTk6MgYrWikLt0AEYBPYVhywbnqiKyEafVC4bI5VV7QU3ITT+NFp11wCMFkgB+oWyOUeO8WBkNDCjCjRCaegO8EIghBAERkARSUnqY9HMROfUw2DbDzeHQxg8zGPXOpjXS8cmjGkTpPd5OrGcEfidmE61a4xIwwwcO1pzypr20JgYBjRnQTle0fW8zzskcnaJm40wz3N3u/ziSvQhW8AGESVl6ZXc6urOgAO9IEaIDutwtBixsyFACLuJIEZcJs3yTnz7lBAJJFVlDbZJPIFjbBYG0Qc46Xac25vx7P0YDzcaEoPpmO8vHaEjhRX5sFgoB8Cu+EtqprgNHNdGlYNCdCARJ6E/CxnEXVS6ktUx7ccGlDXiPebyX6OvyLShrnZswHWAOkrO6AVmbQ0KZGB5nMTPIkz0cwCVZvFo6zSz5nPo+M43OajhMp1BXdyqpDn+TTI67dzXYChBRzNvVVzolXHjm5nuG7CJElEsBcdL+PX9MIK2k4gtnE4HQQ3ZE02NfnAKZi0sKDqZu4FJBkg7Wq/MhkrqtQNCcgndPL7UGckoO5TDyll1bjpmzSdhvrjiiBDxNFV1T5qWJWiShBQjdz19EhY01zUA9lmPQ6hQmAcQJhZKauWXsro527dEdlBTmbkW3FuB8jiUZWVIACf7bOmSEYTPUUehv5sWu9nrXc2WfFeKrp3R2DxGKCD0YhbFt1qwXrBQ09HUL3AwB1cxktMpj/XyqL2Oj55cfs4DDJghy6Nxr0pyq5ri248L7Igy5AV0z57+4VpOqHBFaG8nZ7XMLUgFMB6hgZpuHJzdKgIZ6YHqq/LXpOu8m+6yzOTOnjuqDjxGpCm7hCwNOcJpCXqa7vrV9AVwXRsxr7+jl0zhmYiEaCle3wOR96aLGjzsMQnodSbj7n3JSmk09nWq267x/TqfR6SgXhPd5pQ++AoGuZxumjBo6i30VNkv6SoX2+kibu6VDn3Dk2XCw8fHSlAIwFD0Z0BYtxF0IPCkGTQQOKmEG56Z1xWWk6gU3qChjbXplEEhBpEqKsUl/bsiRxfu1UT5ugzpFoq6VXWos17t6EB9yOdynyCPNAJkQkudxgwhAm6lU2azR331n4xg1p9JmiD0lO2yZEFTaPFdFviI3dejISob5o3TeWZTG0k00q8lW8WhtOCbjcNTAsyUHcXiysy1nmASDyLXa2Vu1J2T9M5ZNcAaWJsLVZVXeDRUYGrWpQpum+MI8HNCbWiqN7sc0PE3jeo64IsIW7wIgzo6rqgqUU3NG9AaqEFiD67OW6OzKAKXl7LT1O7j1Of3IZuDRSKxLg4p3VTlOItpnFXXyTWFbD9HqMtzao8RiU+JkRVZulqOth+ZJ+jYoCG5r2nlJ1TYuwy0WE+3msu3QVNXmQPbudafim7YaOtpCEz0rN6T00BihlNveFnMl1nfasSd2AKUqSyI4KrLtnrQdMMlx9lMAPUdOOg0tN++3uYDA7ZxwTqQS/iRHt2QFHIAyRgwUjWerhgzqDr1kxnuZPuVLpavTfiPaHBJg6OxsuMMk4QscSwYEyPZ5hyblG2+acm8qYdJs/BbpmnOyimSBi8mUbCDQ1/EEKTJd41aFHO3K8dNCNNvfoy2XY/GGUPBohaoOPcV4zCigyfbGBpgCnBgaHGA9k9hbbcNqZ7sHn4rXg3+Vk9Zsx7D6DK/klTReT2u++YoqVEG35Gw1RuJc+ONcWbCMB7ErK+eyDjdfVR0qra4WMOYAE0hiPq01OdPIWIIMxwKKyD+yrFclRvA83hxZ9fhSru6/MTkxx94NVljpnploHZqilz3IH9dJGzjEt4aa9YuaKmDNUsZUcavIV6mYY3rWsnIyl506Bd+SZ9PAFctCGHw8do6o+/pumx715PHfxSpW6m6eRjOKjdoAnSn0XiaUorX14REyAVyXQ3KiB1gE6ooJxU69C0am1Fu5JOrLosqwfDDjRAwsmdBK5fBp7dtPaUyaijSUImLtHdUfiJojENaKpiFpqw97wzQRuYYqiCUDbODRrompCxkJF21fniQ+srgZm4udAUDYKSQ0MNQFl/5yoVxw2iw6LUpvYIDnQiWE9vh5ubT/pWRhT1gJTpfkGNQUD2Ij4W9OCzEatuYuZ873mrYtX5aT+PTP+3+uvPMDANVsPiYNq//vjj6/t/f3frM6nwtm/6NZPCwgLdMT6RSs/n40m9saukP2wiSXRlzStXANMAXSDAkI5OruiGNLmVEXvfiCcvq/rvP/+5KThFKylJdEhFDjAGFaY9WoHOtOdMU8VhZFBPEdVrI6BvPCXRtlkrMvfkXS3PMhdo7jRWs7SxS/Oe4ogF3K8+dCrDzs7+fv/+vT3J3mzkUjxgpysvgYUBRnSYyILshgY39ACJljsXTfuwFUlI7ZeeNHHoqfID7gFejdmKelRD8zJTY3nmNWTbJLMgjdNj/zOZk/oQcAI0Ki16PlfHUxnzXgDlZojSUdhZVnVDzeMIGNqO97DFm4MOTSCYdqZYkV7KKVCrSrQLKd5AfwRo26k9W+fTqmH9tcxGZAsyWdcKMnda8K7tHU7yLsYAHeCnTBwvxXQoPOrjun02ou3H1Amqo62Pv3styQ+sKUeZhqgiBx/brz25T/Lidb9steum71190OlBPdHN0s/iVKZaKEVDgoEbmk4WzZN+EcUwBKUT3Rh3l4yqBFIIYluCeoRUeoaTRqI6M4ZyTXmHijo8IbIlpG87KB7AlYSEpCJHVFqLFs+aMIEB8XsdGQT0X//8S/q4//76/aOrVZFklnxJgYH0BzE2pHr0so75xNCajQbpITaZXb4H7eXGLT/vqdpHdsXDwIgj2DKoQ18YMB/NiMa3EicGZvjVzNeXlF95f7vuTetJsACajsgWJ1C2c6tUuUqN66fHYmuninaDI4cje6zM8CaoYHK4H0hFJeA1o9NiZPZSHxAwBBUrSKAd/Mvf6ux8xe5910Nk1yWY5GPBfLhAe52nnuNvQ59R5Z5ynJnlNtDpvisgLa3ysxGn83BnGXhEDpVXqXWZc14EHIeLPIXIVOjOAxTb+Rc1dLLKl5JTWm6AwZgywlSbpnlXw2ViR9PDY9KteeoVPb02MF07GDeHni/DCi2oqcIANqdeG8JTMIHKpjFCE0AwADXJJtfBZHXW52ZPdCigefLRCLS2TIR01Ay3CT1BEEu+0eaoyZOROfJavsdkde2cxQBXuWnBM53Modxdxc6qNLCAUGLK6IA4QE514CBn/MxG5QEroHi2gWCD2njcEXIMjQ5MNRZVcvXTHIBw6j0HnZeXYZMEcGtvFYWsQDPhNbbPq8WVL6opJODOHC145InavhkbKyI7Su26vlQrgGdRpHVXTgwZ2Q/XQGajms15iM9U2cjA0O+rkvPtjQ/vjm4NfgAhyMnaSwCFFpuxa4CpiJhGNB8TnAtsVUdlZNuT5JcCeD4NNKlmav5IPJ3VREBToc+Iuf6EK0GK9KDTFGtkxDC1DV6cyDiir2XF4HRBICqnmgDoyg8L7YJETYUVSkW4Qlc1MHueCK4jjOJrD5zqGzjJqYmjG2P+6gu3fIm7m+gMVN0g2KsoMxUAN0BlW5ubtF0Sh510d81SJ7BFc49K0MyqiK7bfsUnTx02GtDTNy4a2n+RhGjkzDF2VQr9KiJcuBFam0kgfFgVBx1ogH0rQkhfl73grWsJlZ4MGugImiVgCSAFsa1Ee3UETkgaNts9PK9VEB789+b4MS2gu5APPOV9m/0ir1zUygPjY6dIoI8QiKIFHGTy0d0rr2hoAHNPm6FJdCeYAZwqnepR+gSlDLiWqtGfStpJD/+8Ik7eCTvUDXsI/Zrtl+vubo+KDerDLSqgGXAJWJANgrR1dJlG7oELyCB4kSranbxPUae4Ojcaa6h8biMK/oJEhqD/aEByOpT3g4uHaa1kyk6FjTHccYqnCR0JFiRztxiApj/4eYI9+eTd0AUBTWsSbsBv2cJZpyJ1T4DJFEMj3M9XHjekzfKHM278eKogHLHW/gh3d4PI/dp7IBPHDG/iMQBhFR9XDNmXBUVTbyQCDdAwLk9TUkHcigLLJiDiLh1PGmP48+uP5z8wvP8dbUZxClYf1hlqMfqZhPhoB5UTKembbQXevYL3wg1Zgo7xJPQG/6she4AEtqbK3A4Kas/plMrJ+j6kQc3kXgs9DaOD/riOOAPtpu5i3DwrqkAfrS4Sa6C9DxBNzd1AF4QaoNb0djToqk/KwaDSzIhbkX5ECwpKKQWTDbCgxLSG6DmiuxEF/9HZ64U+X5mzhLHdeI0WC4BkO3KxK3g9ZQNNVxMzFpVKZcejoBj1G+K3Bbj72GiLgKiJYkDZdeXm5T0pmEK5Kk8x3eeXh51H5OC6I+Lj9Q5o3JzPhNByZ72yQ1oqlISTgWJoWEdR59zTRWbTzAcIgyQ+Krc5IM6so7tmhLCCR2GmN7pjDhNDE30xfzwuomAiTRWdABbs5lWb09Wb26nX35iujNjYGpjjCIyGsQca8/n1G0QVUBwWqCCErypqboBhC8EGteGa6aKbBjpF/fs32V1ZuC2dEyleL2pGtTTNaifPBzlv9W3lEewMSlKeuHwBcSPTDWoQJIOBG8IG6IEJdpuJS7fGdSvcKnoU8tQvJokrkvt5xfly38MYZsy977MNh145nUFR3eq2bdTJerEdDAxtoNC2tlZr8AFqgGbogH62EkgoB0CVZphMR5C+HQdcxGayepQBgU5Z5NjLJ41yxoRDg/lChUCrNfGqndnrsaU2tnWlKDhJeXj4qfWTEGq9j3hBG7b4WODo8QLXgXYNTCBorDxNcqTJhJ9Tkjoeav75tXMTRl+f7Xlac2l7psDcIn0ztFPJ66JP9hvybMI5C9CY16hlQtinBG1XDIO1gjFz3QeZQ9PWhHorLseYBxbAeK6vX6y3GrhiIuIVp4cd3nRXh4fNxxOhq1owksBEKrXN4gskVjugDXgid16oMCa2WRPsCbZSwEAD7IBM0Uu2dbb7kyGU5FqgT/74d9N5G38anVPRDczCo4ReKEBF0vK2TWzcsszJasDu+/QbW0C07CK5MzKccvPFs/0qnuVEA3Mg3yAz0IFKc1EvixHFvcFB9tevH888YbJGITpL91vdO2zEYrQrUevXXDuAExdSUunt88RRVmLyBdG8+rIg1sKCptr97NF4aLqmhyYH1JAC0fUgoTjORxQ2/NrZhX79/Vcah/aO9Q1iFxCU9132mM/X2aQcTtrDmp4zSEaii4qIpthYZiwgjb+sSCuwrJ77koAQQIAbAfFcE4eARCVtW4Sj6TaQVX1+sN9/3krgU9YYE0D1bty3w8uqjn3boWF3zpE0LkMHbutI73EPfKQfLrvdaqGlTUimq9ir3XVeUmkoah5MMoaGIRog6gMboWGK99J39eP8EBUn4MmYEMKxgzvutdSOh1fxpETkja3X7kZTyn2V7Th12p9NSsp82+F5Epsa1GZyspfchUYUaQAPrPeZuzeTd5ulKvjR4Mfy8m/zTjXBaXGBK3lS45lT1uA5pxoT2nMHHTX/fH3oPCdbrIVPib7GGX1tb15/oK1qNSfvCaUAAf0qKYhU17NJz5mnB8KNeaLVSpt/9XU+sEGQSngbzLVnbgTI/oasL5dugtHsaHG2Z0QV6UZMaUF5HKtvK1p4LTbz6kNFF3sW1ggYTI3g3WBj9jyetq5mcVc0pUhVdfV7/M/VrFSqZ3WM455PcGoyhi86vx1qYfrWPNM1mPSoUEa5ixazM3LayrLo5Vma9zN1r85ne6TeDwFNirTnfaPCBBKD7yqSpo1G2q/G6P++615+Ddd1vfSnDtzY7NCGqoERfCan8pVluOm80jFPUum5ngA7AtyDadSKWKsf06723DtdmGG252Y6faO+1enMDlzOibZpsNXZ7wB61KXkHMmse9omzMxz6sHNG2l96qm3vm3LYpV493hag6RY5qusLs3dtXs1pW0YyA0L1bVGV20k3AoqrsE8gGrv4wJwV95zmI5pePizqDKHJW4Rk04ZzzIfR19KZMX36RsnCkE7JQ9+Oy+Gat6jitDPVPtpn1BVqseTxCaRWg+vnk7TVp3snWjKzRcyXC8ErB20nUgNoyfSWzrTRNMjModGRuxjdPkY3L2bXCtfn1HjXOxAxrOvuifuFMy7pXrfu/PNNwo0EjiZI5PbNhqDdrMVUi1VmTI9A71QjKFpj04P8b2v2xusz0fImnFT/ZnQVySi82PVzrLDsvWmtj2ArtlPsaaCisA7RLorVkTlVhZj1ASoO0RTjgQlM6PD9aPVR1MCAwOjlierqNd9zmtF4vaVdep61twAraZPxP1MootDPA1rs642wVuO7dgxHzgmjvF1HrrHRq4pBDFtoARoKqx8WIYndrOG7nIYwGDoQ5Pe8RDiejYJELOn93pl0dOUV2pazZOVyr9bd98pMwY2gCramLPfTEFxn3odzJkC+tyGIrOAvp2BKLzHNxGFOzPtPsTwvLebLrrMBNAzjSUE59lABdY56sHDTEmob4oJkr9//PjLZZihZTZK+NEc0SeWVI9t43suutV7P39pVe7ONqHHehD+zKa/7xyQ7bZ+Pj0HqTZwD/Q2tANQC4yPkY0ZnLCAmnpvWzPtx3//7kikacwmxN8H16aG07RflZcBmwx1goGunk8tHasWwBq8792cxurS6ZBjMJmYDU2LIt2G6Aprzmh3PBt1gvfMmQJyKLes1y+7a39PrgvaX/voakwxfbqzyqyymVf0LuMwnZ5GSCc/RaVyUteRF7QUEdS5+ATt0SNGQRefr+SjWqdDGxI4BCGqmUqgK44/rRw9s2jcN5NtQHfMvo5XwNK3saJLppf9SS31JUBJKRzD+XzH+2WrgO8+02u4wDjp/H4q9BsCY5Xt6c57slQrr2q97m2GmAxkerJM5rX0bnuWm9T0K2eA0yBckjVJTZP8ROvVPPAI2GQfMa16Ch8YZffMV30VcI2g/PcGQX14T7Uo8EqiQwlNZ0SwNCS1sL3e27T6PsF1P192MsO5kinMyqkfUPadCKxGNbbo8sQdxvb2TESO++0gc6z05nP0Js0z+WeAgAZKnAOo5QYlGJhK5d3aRjvitKeksUJ1pR0N32na+yw6izKqF1Kd2oHCc3dLc9fJ87hM2mmS2ylyZZhVvS1vHi88zR0vSfCdAFfwUYICJsGFoFRCw/0iqbbHMtujMFZigBO3SjLNXvidHYNtEH1dRk5T+8lVvGW0qqkiLMDLXlPqjbrMMjre9LO2I6CCnxkUn7uShvA9QNXzAIgMTPCenRn9iSKf7LQMcGnA6TuMMWYLTYmKT8R0zOqoQgBO4wM7QdZ4SthrD3VFlBkPzPrzpIKHyj9/DgnXW910LHXNze/VMMwZImA7vKH8l1fnD6JjBNxNp9vYcm6fMUTm0fagecvM2BLm/LM9AQT0x3fkKFljMCMWZ/XqccCH9Bb1678vrVpYCWcjtwZ9SFt0XWpMyw/VG8i/n33hbeZKKDdCc5HITDW19GyZZbVS3r3DwgRm/xF6Q72erviY2GaaaViYmWbPa5v7wcwNnJq/f/36+fOX0S32AuwBDGCuB43AApjP/mZNum3YmYjRn5lAdgUU9yYfBXCDcBTiaQNf94BmHHPRndBnEXxAq2NLjE8gNzx06Alj4MQjIcUbM1hQDb2pLgSCzb/++UZdQbulOx3ea9WlZ+BkPJgOkNHSJAuwkcG0ob6XNEqdnXTtTPMr83bRcjfLSjwBOmo7ohsigBOvx3PlwBSAwFQHeoxBQP70fKyccSwJTYvSLd9ZB1p1shuJgZnuKeI1FiNjEP/ZeQeeh1uzPk/kEh9ekK0xk5B0AM0aSrTMcsPOPDDN76c8gUi8vJ/5l5l25AGfdduTUL0w5uv1MI90h0RkNEBfj6nsfOEhX5sTfT02fOFnB7JNYdK9B0UHn0Jwu6NwtRXN/hAtGyaoY8AA4YMpEWcYBH8KH86WdalmG1s6OaYDANWy5V2KMUo620XsMSmL9n+pWvmWD5kJEVqSDa0h+ehoZVCwEOC2nWQu4PNRvud49MnqTeT1RC3aP6kkyXs2LRGhs1nHFVftxzfmSA4EQkDpqmMN0i+xNdvQU0cDmRpQhJcXoAeoloCGeeatrme2rzqF2wzuxIUEIKVqkVkdXfZPJocT0/RtL9qT6cLeJvq0CJKGa2gQpBDqiCTurAMNXJ2o3vveFoNDUlPr4dAF2N5bqgsRmgThOs9hLzzMh2kXfV80VwH/GR5N+wR0IqtwqzTgDQx6vDVT6qCptIW2a+kYqqoebYAGA9XxTBfzhMxX1vQ8DphXtCiyP6QlZ296V5VpnCCgwQLZo/24VoZvty9ObQDfjXVBgpnDBRStc1LGX023xLBh0a/rVd65IycveOu1ptxRtKnJL5Y+JEgS3M/1minbMU2zbDkQWfQ02AmCfSlX3N0d/FnK7if5/v7tiPSD+TDe34TY3oda10BWSFEE2RN0VYa31lQhrGoqZm2nYhWksd0Zdz6fRbWZNrQq3T0z+26xlQt1bEkQumZnX1bUofQT4EnU745//1IcyqtfCtJhcYt6ow0AVlA4IGwAAACQCACdASqgAKAAPrVaqlCnJSOioGgA4BaJaW7hdfAAO6HVUmyadWfUtp/0ZeI5a9GXiOWvRl4jlr0ZeI5a9GXiOWvRl4jlr0ZeI5a7AAD+/zhr+g+LlsPbTbW1tbW1tbRqGh5SRShAgAAAAAA=';
const BRUSH_FRAME = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'><path fill-rule='evenodd' fill='%23F2E8D5' fill-opacity='0.82' d='M2.4 2.6L9.9 2.4L15.3 2.7L20.9 2.5L28.4 3.2L33.5 2L39.9 3.2L47.7 1.4L54.8 3.6L60.4 2.8L65.6 1.3L72.8 1.4L78.4 1.9L84.4 2.4L91.8 3.3L98.4 2.8L104.7 2.9L111 2L118.7 3.7L118.3 9.4L117.1 14.6L117 20.6L118.1 27.8L118.3 34.2L118.6 41.7L116.3 46.5L118.5 53.5L118.7 59.8L116.5 66.7L118.2 72.2L116.5 78.8L118.6 86.2L116.6 91.3L116.5 97.3L118.2 103.9L117.6 111L116.8 118.1L110.2 117.8L103.8 117.3L97.6 116.9L93.1 118.2L85.1 118.4L78.5 117.2L73.6 117.8L65.4 118.7L59.3 116.9L54.3 117.1L46.7 116.5L39.8 117.7L33.8 117.7L27.7 117.4L22.8 117.5L15.5 118.4L8.1 116.7L3.5 118.3L1.9 110.4L3.1 105.8L1.8 99.4L3.4 92.2L2.3 84.6L1.4 80.3L1.9 73.3L1.9 67.2L2.7 59.5L1.7 54.1L1.5 46.6L2.6 41.7L2.8 33.9L3.5 27.3L1.3 21.1L2.4 14.2L1.7 8.6Z M9.4 16L7.8 20.2L10.4 26.7L10.3 30.3L8.7 38.3L9.4 43.8L9.6 48.7L8.3 53.8L9.7 59L7.4 65.6L8.9 70.3L9.6 76L10 84.1L9.4 88.8L9.4 93.8L7.9 98.2L10.1 104.5L8.9 109.5L13.1 109.8L19.7 111.9L26.7 111.2L32.9 109.5L36 109.5L44.5 110.8L48.1 112.1L54.7 111L59.1 110.7L65.5 110.3L70.6 109.9L77.7 112.4L83.7 112.1L87.2 111L94.3 110.4L100.9 110.6L106.3 112.3L110 110.8L110.4 105.9L110.8 100.9L112.3 94.5L110 87.3L110.4 83.2L110.2 75.4L111.4 72.7L111.6 65.7L110.9 59.1L109.5 54.7L109.7 49.5L110.8 44.1L111.8 37.6L111.7 31.3L112.6 27.2L109.7 20.8L111.3 15L111.4 8.6L106.5 9.2L99.4 9.9L95.3 10.2L87.9 9.6L83.6 10.3L77.8 9.7L72.1 10.3L64.3 9.1L59.4 10.6L54.3 9.7L47.1 9.4L43.6 10.5L35.8 10.3L30.5 7.5L26.6 9.3L21.9 9.5L14.2 10.3L9.2 7.8Z'/><path d='M14 4 L44 5' stroke='%23F2E8D5' stroke-opacity='0.5' stroke-width='1.2'/><path d='M60 118 L96 117' stroke='%23F2E8D5' stroke-opacity='0.5' stroke-width='1.2'/><path d='M118 70 L117 100' stroke='%23F2E8D5' stroke-opacity='0.5' stroke-width='1.2'/><path d='M3 40 L4 64' stroke='%23F2E8D5' stroke-opacity='0.5' stroke-width='1.2'/></svg>";
const BRUSH_STROKE = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 28' preserveAspectRatio='none'><path fill='%23F2E8D5' d='M0 14.1L10 13.5L20 10.6L30 12.1L40 10.2L50 9.7L60 10.2L70 9.5L80 9.1L90 9.5L100 10.6L110 9.8L120 8.8L130 10.2L140 7.7L150 7.3L160 7.8L170 8.6L180 8.2L190 8.5L200 9.8L210 9.2L220 7.3L230 9.6L240 11L250 9.4L260 9.6L270 10.3L280 9.6L290 11.7L300 11.4L310 10.9L320 14.7L330 13.4L340 12.9L350 14.1L360 13.3L370 14L380 14.7L390 13.4L400 13.4L400 13.5L390 15L380 15.2L370 13.9L360 12.9L350 15L340 14.5L330 13.7L320 14.3L310 14.5L300 16.2L290 18.4L280 16.7L270 19.1L260 17.7L250 18.5L240 19.2L230 20.1L220 17.5L210 19.8L200 19L190 17.7L180 19.4L170 19.1L160 18.2L150 18.8L140 18.6L130 20L120 19L110 20.3L100 19.6L90 19.1L80 18L70 17L60 18L50 17.4L40 17.3L30 16.6L20 16.1L10 17.3L0 15.2Z'/><path d='M314 10.0 L376 10.7' stroke='%23F2E8D5' stroke-opacity='0.55' stroke-width='1.6'/><path d='M314 13.0 L386 13.5' stroke='%23F2E8D5' stroke-opacity='0.55' stroke-width='1.2'/><path d='M309 16.0 L388 15.3' stroke='%23F2E8D5' stroke-opacity='0.55' stroke-width='1.1'/><path d='M330 19.0 L377 19.3' stroke='%23F2E8D5' stroke-opacity='0.55' stroke-width='1.2'/></svg>";
function PaperGrain() {
  return <div aria-hidden="true" data-texture="paper" style={{ position: 'fixed', inset: 0, zIndex: 90, pointerEvents: 'none', backgroundImage: `url("${PAPER_GRAIN}")`, backgroundSize: '160px 160px' }} />;
}
function Screentone({ color = COLORS.paper, alpha = 0.14, dot = 1.1, gap = 5, fade = 'to bottom left', reach = 75, z = undefined }) {
  const mask = `linear-gradient(${fade}, #000 0%, rgba(0,0,0,0.55) ${Math.round(reach * 0.45)}%, transparent ${reach}%)`;
  return (
    <div aria-hidden="true" data-texture="tone" style={{
      position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: z,
      backgroundImage: `radial-gradient(circle, ${hexA(color, alpha)} ${dot}px, transparent ${dot + 0.5}px)`, backgroundSize: `${gap}px ${gap}px`,
      WebkitMaskImage: mask, maskImage: mask,
    }} />
  );
}
// The newest beat of the story, framed like a manga panel: a brush-ink border and a corner of tone.
function MangaPanel({ children }) {
  return (
    <div data-texture="panel" style={{
      position: 'relative', borderStyle: 'solid', borderWidth: 6, borderImage: `url("${BRUSH_FRAME}") 20 stretch`,
      background: 'rgba(0,0,0,0.22)', backgroundClip: 'padding-box', padding: '7px 10px',
    }}>
      <Screentone fade="to bottom left" reach={70} />
      <div style={{ position: 'relative' }}>{children}</div>
    </div>
  );
}
// A speech bubble (paper, an ink outline and a tail up toward the speaker's name), or a square
// narration box for a speaker with no words (Rayquaza).
const BUBBLE_PAPER = '#F4EBDD';
function SpeechBubble({ children, narration = false, size = 15 }) {
  return (
    <div style={{
      position: 'relative', display: 'inline-block', maxWidth: 'calc(100% - 8px)', boxSizing: 'border-box', marginTop: 8,
      background: BUBBLE_PAPER, color: FX_INK, border: `2px solid ${FX_INK}`, borderRadius: narration ? 2 : 16,
      boxShadow: `0 0 0 2px ${BUBBLE_PAPER}, 4px 4px 0 2px rgba(0,0,0,0.35)`, padding: narration ? '7px 11px' : '8px 13px',
      fontFamily: FONT_BODY, fontSize: size, lineHeight: 1.45, fontWeight: 500, fontStyle: narration ? 'italic' : 'normal', textAlign: 'left',
    }}>
      {!narration && <span aria-hidden="true" style={{ position: 'absolute', top: -9, left: 18, width: 13, height: 13, background: BUBBLE_PAPER, borderLeft: `2px solid ${FX_INK}`, borderTop: `2px solid ${FX_INK}`, transform: 'rotate(45deg) skew(8deg, 8deg)' }} />}
      <span style={{ position: 'relative' }}>{children}</span>
    </div>
  );
}
// A brush stroke under a name.
function BrushUnderline({ width = '70%', height = 9, opacity = 0.9 }) {
  return <div aria-hidden="true" style={{ width, height, marginTop: 3, backgroundImage: `url("${BRUSH_STROKE}")`, backgroundSize: '100% 100%', opacity }} />;
}
// Focus lines radiating from the middle, for the result screen's big title.
const FOCUS_LINES = `repeating-conic-gradient(from 0deg at 50% 50%, rgba(242,232,213,0.13) 0deg 1.2deg, transparent 1.2deg 7deg)`;

// ===================== EFFECT FRAMES =====================
// Hand-drawn impact frames for every hit, played like three manga panels: a white flash, the burst
// in the shape of the move's type (flame tongues, a splash crown, lightning forks, a leaf swirl,
// ice shards, a rock-shattering star, psychic ripples, a goo splat, wind arcs, a classic impact
// star), then the burst breaking up as it fades. Dodges and misses get speed lines instead. The
// art is original and generated as path data (see FX_FRAMES): `flash` is one frame, every other
// family two (burst, break-up), and each shape is [path, fill, stroke, width] with colors by key:
// c the type's color, l a light tint, d a deep shade, w paper, k ink.
const FX_FRAMES = {"flash":[["M170 96L126 108 153 130 123 124 128 142 106 129 98 150 92 132 66 165 82 116 48 136 72 105 40 103 74 95 46 70 80 82 67 49 93 77 103 37 107 75 140 42 119 79 159 68 129 94Z","c","k",3],["M140 110L115 108 126 137 105 116 102 133 94 114 76 130 84 108 64 106 82 96 69 81 92 90 84 61 102 83 111 70 113 85 135 83 114 99Z","w","",0]],"blaze":[[["M132 113Q118 102 134 93Q150 85 166 91Q181 97 187 92Q194 88 170 106Q147 124 132 113Z","c","k",3],["M117 126Q114 111 129 110Q143 110 144 129Q145 149 149 153Q152 156 136 148Q119 140 117 126Z","c","k",3],["M97 131Q104 118 116 126Q128 135 126 149Q125 162 130 166Q134 170 112 157Q90 144 97 131Z","c","k",3],["M74 120Q89 115 89 131Q89 148 69 151Q48 154 43 159Q39 163 48 144Q58 125 74 120Z","c","k",3],["M68 101Q83 106 74 119Q66 133 51 133Q37 133 31 135Q25 137 39 116Q53 96 68 101Z","c","k",3],["M77 79Q84 93 69 96Q53 100 47 81Q41 62 38 57Q35 51 52 58Q69 65 77 79Z","c","k",3],["M91 67Q91 85 75 77Q59 69 55 53Q51 37 45 33Q39 29 66 39Q92 49 91 67Z","c","k",3],["M113 73Q102 82 94 71Q86 60 91 48Q97 37 100 31Q103 26 113 45Q124 64 113 73Z","c","k",3],["M129 88Q114 88 117 73Q120 58 133 53Q146 48 155 48Q163 48 154 68Q145 88 129 88Z","c","k",3],["M117 111Q110 103 121 100Q131 97 138 109Q145 120 150 118Q156 116 140 118Q125 120 117 111Z","l","",0],["M101 120Q104 109 112 115Q121 121 116 133Q111 145 110 149Q109 154 104 142Q99 130 101 120Z","l","",0],["M85 113Q95 109 96 119Q96 130 84 134Q71 137 74 143Q76 150 76 134Q76 118 85 113Z","l","",0],["M83 97Q90 101 84 108Q78 115 69 107Q60 100 57 100Q54 101 64 97Q75 92 83 97Z","l","",0],["M90 83Q93 93 82 92Q72 90 72 78Q71 65 64 67Q57 69 73 71Q88 73 90 83Z","l","",0],["M107 81Q101 90 96 80Q91 70 100 61Q110 52 107 48Q104 43 109 58Q114 72 107 81Z","l","",0],["M119 94Q108 94 112 85Q116 75 128 77Q141 80 142 74Q143 69 136 82Q129 94 119 94Z","l","",0],["M122 93Q123 100 122 108Q121 115 114 119Q108 123 100 123Q93 123 86 119Q80 115 76 107Q73 100 76 92Q79 85 85 80Q92 75 100 75Q108 75 114 80Q120 85 122 93Z","w","k",2.5]],[["M148 133Q144 124 153 123Q163 122 165 133Q168 144 172 142Q177 141 165 141Q153 141 148 133Z","c","k",2.5],["M96 159Q101 150 107 158Q113 167 104 174Q96 182 94 186Q93 189 92 178Q91 167 96 159Z","c","k",2.5],["M49 125Q57 126 54 134Q52 142 42 138Q32 134 35 143Q37 152 39 138Q40 124 49 125Z","c","k",2.5],["M51 67Q56 76 46 77Q36 78 31 72Q25 66 25 59Q24 52 36 55Q47 58 51 67Z","c","k",2.5],["M104 42Q99 50 93 42Q87 34 90 27Q92 20 92 16Q91 13 100 23Q109 34 104 42Z","c","k",2.5],["M153 74Q143 74 147 65Q151 56 159 54Q167 52 167 47Q168 43 165 59Q163 75 153 74Z","c","k",2.5],["M90 179Q91 180 91 182Q90 183 89 183Q87 182 86 181Q85 180 86 179Q87 177 88 177Q90 178 90 179Z","l","k",1.5],["M25 140Q26 141 25 142Q23 144 22 144Q20 144 20 143Q19 141 20 140Q20 138 22 138Q23 139 25 140Z","l","k",1.5],["M95 37Q96 40 95 42Q94 44 92 44Q89 44 89 42Q88 40 89 38Q90 36 92 36Q95 35 95 37Z","l","k",1.5],["M164 95Q164 96 164 97Q163 99 161 99Q159 99 158 97Q157 96 158 94Q159 92 161 93Q163 93 164 95Z","l","k",1.5],["M45 118Q46 119 45 121Q44 123 42 123Q40 123 39 121Q38 119 39 118Q40 116 42 116Q44 116 45 118Z","l","k",1.5],["M67 41Q68 43 67 45Q66 46 64 46Q62 46 61 45Q60 43 61 42Q62 40 64 40Q66 40 67 41Z","l","k",1.5],["M151 158Q152 160 150 162Q149 163 147 163Q145 163 145 162Q144 160 145 159Q146 157 148 157Q149 157 151 158Z","l","k",1.5],["M163 111Q163 113 163 114Q162 115 160 116Q159 116 158 114Q157 113 158 111Q158 110 160 110Q162 110 163 111Z","l","k",1.5]]],"splash":[[["M158 91Q170 100 156 109Q143 118 146 133Q149 149 133 146Q118 143 109 156Q100 169 91 156Q82 144 67 146Q52 148 54 133Q56 118 44 109Q33 100 44 91Q56 82 54 67Q53 53 67 54Q81 55 91 45Q100 34 109 44Q119 55 132 54Q146 54 146 67Q145 81 158 91Z","c","k",3],["M181 113Q187 118 179 119Q172 121 171 120Q170 119 169 118Q169 117 169 115Q169 114 169 113Q170 111 171 110Q172 109 173 109Q174 108 181 113Z","l","k",2.5],["M150 170Q151 177 145 173Q138 169 138 168Q138 167 139 165Q139 164 140 163Q141 162 143 162Q144 161 145 161Q146 161 148 162Q149 162 150 170Z","l","k",2.5],["M88 184Q81 193 79 183Q76 172 77 171Q79 169 81 169Q82 168 84 168Q86 168 88 169Q90 169 91 171Q93 172 93 174Q94 176 88 184Z","l","k",2.5],["M29 151Q21 153 25 145Q30 138 31 138Q33 138 34 138Q36 139 37 140Q38 141 38 143Q39 144 39 146Q39 147 38 149Q38 150 29 151Z","l","k",2.5],["M12 87Q4 81 14 78Q24 76 25 77Q27 78 27 80Q28 82 28 84Q28 85 27 87Q27 89 25 90Q24 91 22 92Q21 93 12 87Z","l","k",2.5],["M53 36Q52 27 59 32Q66 36 66 38Q66 39 66 41Q65 42 64 43Q63 44 62 45Q60 45 59 45Q57 45 56 45Q54 44 53 36Z","l","k",2.5],["M112 21Q117 14 120 23Q122 32 121 33Q119 34 118 35Q116 36 115 36Q113 36 111 35Q110 34 109 33Q108 32 107 30Q106 29 112 21Z","l","k",2.5],["M173 48Q180 47 176 53Q173 59 171 59Q170 59 169 59Q168 58 167 57Q166 56 165 55Q165 54 165 53Q165 51 165 50Q166 49 173 48Z","l","k",2.5],["M126 93Q129 100 128 108Q126 115 120 120Q114 124 107 127Q100 130 93 127Q85 125 82 119Q78 113 74 106Q70 100 73 93Q75 86 81 81Q87 77 93 76Q100 75 108 74Q115 74 120 80Q124 86 126 93Z","w","",0]],[["M78 8Q80 0 85 7Q90 14 89 15Q89 16 88 17Q86 18 85 19Q84 19 82 19Q81 19 80 19Q78 18 77 17Q76 16 78 8Z","c","k",2],["M75 7Q77 -1 82 6Q87 13 87 14Q86 15 85 17Q84 18 83 18Q81 19 80 19Q78 19 77 18Q75 18 74 17Q73 16 75 7Z","c","k",2],["M30 158Q23 160 26 153Q30 147 31 147Q32 147 34 147Q35 148 36 148Q37 149 37 150Q38 152 38 153Q38 154 38 155Q37 157 30 158Z","c","k",2],["M12 134Q7 134 10 130Q14 127 15 127Q16 127 17 128Q17 128 18 129Q18 130 18 131Q19 132 18 132Q18 133 18 134Q17 135 12 134Z","c","k",2],["M145 52Q153 49 150 57Q147 64 146 65Q144 65 143 65Q141 64 140 63Q139 63 138 61Q137 60 137 59Q137 57 137 56Q138 54 145 52Z","c","k",2],["M149 151Q152 159 144 156Q136 152 136 151Q135 149 136 148Q136 146 137 145Q138 144 139 143Q141 142 142 142Q144 142 145 142Q147 143 149 151Z","c","k",2],["M176 79Q184 81 177 86Q171 91 169 91Q168 90 167 89Q166 88 165 87Q164 86 164 84Q164 83 165 81Q165 80 167 79Q168 78 176 79Z","c","k",2],["M47 50Q45 44 51 46Q58 49 58 50Q58 51 58 52Q58 53 57 54Q56 55 55 56Q54 57 53 57Q52 57 50 57Q49 57 47 50Z","c","k",2],["M24 100Q17 96 24 93Q31 91 32 91Q33 92 34 93Q35 95 35 96Q35 97 35 98Q34 100 34 101Q33 102 32 103Q31 103 24 100Z","c","k",2],["M53 167Q49 170 50 165Q51 160 52 159Q52 159 53 159Q54 159 55 159Q56 160 57 161Q57 161 58 162Q58 163 58 164Q58 165 53 167Z","c","k",2],["M16 55Q12 49 20 49Q28 50 28 51Q29 53 29 54Q29 55 29 57Q28 58 27 59Q26 60 25 61Q24 62 22 62Q21 62 16 55Z","c","k",2],["M58 15Q58 8 63 12Q68 17 68 18Q68 19 67 20Q67 21 66 22Q65 23 63 23Q62 23 61 23Q60 23 59 22Q58 21 58 15Z","c","k",2],["M147 91Q148 100 146 109Q143 118 140 128Q137 137 129 144Q121 150 110 148Q100 147 90 148Q80 148 73 142Q65 135 61 126Q56 118 54 109Q52 100 52 90Q52 80 57 71Q63 63 72 60Q82 57 91 53Q100 49 109 53Q118 57 127 60Q137 63 141 72Q145 81 147 91Z","","l",4]]],"zap":[[["M110 90L124 87 135 79 149 76 167 86 181 89 181 94 168 94 153 86 140 91 127 101 112 107Z","c","k",2.5],["M110 110L104 130 121 140 113 160 122 174 116 191 111 192 114 176 103 161 109 145 88 127 93 112Z","c","k",2.5],["M98 114L95 127 66 123 57 134 47 142 43 158 39 154 42 136 51 125 60 111 81 120 86 102Z","c","k",2.5],["M86 99L73 93 68 73 61 61 55 48 37 45 41 42 61 43 69 54 78 65 81 80 98 86Z","c","k",2.5],["M98 86L108 74 118 63 120 49 117 34 134 26 139 29 125 37 129 54 128 70 121 82 113 94Z","c","k",2.5],["M123 100L115 108 119 119 105 114 98 136 95 112 79 120 89 105 78 99 86 95 78 79 95 88 102 76 104 89 119 82 115 94Z","w","k",2.5],["M54 74L56 80 62 82 56 84 54 91 52 84 45 82 52 80Z","l","",0],["M140 110L141 115 146 116 141 118 140 122 139 118 134 116 139 115Z","l","",0],["M53 52L54 57 59 58 54 60 53 64 51 60 47 58 51 57Z","l","",0],["M122 138L123 143 129 145 123 146 122 152 120 146 115 145 120 143Z","l","",0],["M86 52L88 59 95 61 88 63 86 70 85 63 78 61 85 59Z","l","",0]],[["M145 109L151 128 170 99 181 113 191 124 190 126 180 117 170 104 147 133 143 116Z","l","k",1.8],["M115 144L120 154 104 170 118 180 124 191 122 192 114 181 99 170 114 156 107 145Z","l","k",1.8],["M73 137L75 150 60 153 62 166 44 166 42 165 59 164 56 150 69 147 67 132Z","l","k",1.8],["M55 107L43 113 33 125 19 124 3 108 3 106 18 120 31 120 42 107 54 99Z","l","k",1.8],["M67 68L56 62 46 55 34 50 37 30 38 28 37 47 50 51 60 57 73 63Z","l","k",1.8],["M131 66L131 52 135 42 143 35 164 38 165 40 146 37 139 45 136 56 136 71Z","l","k",1.8],["M82 60L83 63 87 64 83 65 82 69 81 65 78 64 81 63Z","c","",0],["M68 97L69 101 72 102 69 103 68 107 67 103 63 102 67 101Z","c","",0],["M165 157L166 161 170 162 166 164 165 168 163 164 159 162 163 161Z","c","",0],["M36 134L37 140 43 141 37 143 36 148 34 143 29 141 34 140Z","c","",0],["M103 153L104 157 108 159 104 160 103 164 102 160 98 159 102 157Z","c","",0],["M72 111L73 114 76 115 73 116 72 120 71 116 67 115 71 114Z","c","",0],["M140 22L142 26 146 27 142 28 140 33 139 28 135 27 139 26Z","c","",0]]],"leaf":[[["M148 84Q145 106 164 116Q167 94 148 84Z","c","k",2.5],["M148 84L164 116","","d",1.6],["M151 121Q133 136 142 157Q160 142 151 121Z","c","k",2.5],["M151 121L142 157","","d",1.6],["M125 147Q102 148 95 169Q118 169 125 147Z","c","k",2.5],["M125 147L95 169","","d",1.6],["M95 136Q80 124 64 134Q79 147 95 136Z","c","k",2.5],["M95 136L64 134","","d",1.6],["M52 134Q48 113 27 111Q31 131 52 134Z","c","k",2.5],["M52 134L27 111","","d",1.6],["M42 92Q50 77 39 65Q31 80 42 92Z","c","k",2.5],["M42 92L39 65","","d",1.6],["M66 67Q83 60 82 43Q65 49 66 67Z","c","k",2.5],["M66 67L82 43","","d",1.6],["M94 51Q113 58 125 42Q106 35 94 51Z","c","k",2.5],["M94 51L125 42","","d",1.6],["M118 68Q127 84 144 80Q135 65 118 68Z","c","k",2.5],["M118 68L144 80","","d",1.6],["M132 99L108 105 112 117 102 109 95 131 94 108 70 112 85 101 74 87 90 89 94 67 103 90 113 83 108 96Z","l","k",2]],[["M169 117Q158 126 164 139Q174 130 169 117Z","l","k",2],["M169 117L164 139","","d",1.2],["M128 157Q114 154 107 167Q121 169 128 157Z","l","k",2],["M128 157L107 167","","d",1.2],["M67 164Q61 152 48 155Q54 166 67 164Z","l","k",2],["M67 164L48 155","","d",1.2],["M17 115Q22 102 12 93Q7 106 17 115Z","l","k",2],["M17 115L12 93","","d",1.2],["M45 54Q58 51 59 37Q46 41 45 54Z","l","k",2],["M45 54L59 37","","d",1.2],["M105 19Q114 26 124 19Q114 12 105 19Z","l","k",2],["M105 19L124 19","","d",1.2],["M173 50Q173 61 184 64Q184 53 173 50Z","l","k",2],["M173 50L184 64","","d",1.2]]],"frost":[[["M116 98L156 98 179 105 155 108 116 104Z","l","k",2.5],["M120 101L168 104","","w",1.5],["M113 109L135 129 146 146 129 135 109 113Z","l","k",2.5],["M114 114L140 139","","w",1.5],["M104 115L110 152 108 175 101 153 99 116Z","l","k",2.5],["M102 120L106 164","","w",1.5],["M91 113L65 142 45 155 58 135 87 109Z","l","k",2.5],["M86 114L53 148","","w",1.5],["M84 103L46 106 22 102 45 96 84 98Z","l","k",2.5],["M80 101L33 102","","w",1.5],["M86 92L56 67 42 47 63 59 90 87Z","l","k",2.5],["M85 87L50 54","","w",1.5],["M98 84L98 52 103 31 107 52 104 84Z","l","k",2.5],["M101 80L103 41","","w",1.5],["M109 87L134 60 154 47 141 66 113 91Z","l","k",2.5],["M114 86L146 54","","w",1.5],["M124 99L108 105 111 122 99 110 89 123 91 105 78 101 92 95 89 78 100 90 113 77 109 96Z","w","k",2]],[["M46 30L57 36 50 44Z","l","k",2],["M69 38L77 42 78 50 69 45Z","l","k",2],["M111 39L114 44 115 51 107 50 106 42Z","l","k",2],["M178 92L167 101 156 96 155 88 164 87Z","l","k",2],["M95 27L105 38 94 40Z","l","k",2],["M60 172L58 161 67 157 74 167Z","l","k",2],["M61 181L58 170 64 161 72 169 72 173Z","l","k",2],["M161 124L146 122 152 111Z","l","k",2],["M140 158L135 157 132 153 137 150 139 153Z","l","k",2],["M78 66L80 71 85 72 80 74 78 78 77 74 72 72 77 71Z","w","",0],["M48 39L50 44 55 46 50 47 48 53 47 47 41 46 47 44Z","w","",0],["M118 63L119 67 123 68 119 70 118 74 117 70 113 68 117 67Z","w","",0],["M152 60L153 66 159 68 153 69 152 75 150 69 144 68 150 66Z","w","",0],["M29 115L30 121 36 122 30 124 29 129 27 124 22 122 27 121Z","w","",0]]],"heavy":[[["M173 98L131 110 168 144 128 128 140 173 107 132 87 198 87 133 31 176 68 120 33 114 64 98 30 84 61 77 38 36 85 65 91 31 103 65 137 25 126 68 166 57 142 90Z","d","k",3.5],["M152 114L121 116 124 140 103 118 93 158 91 120 62 141 79 108 53 99 78 93 60 69 87 77 87 45 101 76 131 43 115 87 152 77 121 97Z","c","k",2.5],["M118 99L111 104 114 115 103 112 96 123 92 110 73 111 91 100 73 88 96 93 95 81 102 90 113 84 108 95Z","w","",0],["M193 126L175 127 176 113Z","c","k",2.5],["M129 198L118 194 118 184 125 179 130 186Z","c","k",2.5],["M35 162L41 153 51 158Z","c","k",2.5],["M-4 78L16 71 17 79 12 84Z","c","k",2.5],["M75 10L84 24 68 27Z","c","k",2.5],["M173 30L168 38 163 44 154 37 159 32Z","c","k",2.5]],[["M144 0L142 16 131 13Z","c","k",2.5],["M184 116L175 120 169 118 172 112 178 109Z","c","k",2.5],["M-7 112L8 107 9 119Z","c","k",2.5],["M119 1L126 16 111 13Z","c","k",2.5],["M93 20L102 31 91 31Z","c","k",2.5],["M2 118L6 109 12 110 13 118 5 119Z","c","k",2.5],["M100 187L95 178 96 171 104 172 106 180Z","c","k",2.5],["M156 42L156 50 151 53 146 50 151 44Z","c","k",2.5],["M121 40Q121 45 121 49Q120 53 116 54Q112 55 108 53Q105 52 102 48Q99 45 101 41Q104 36 108 35Q112 33 117 34Q121 35 121 40Z","l","",0],["M71 60Q73 65 71 70Q69 75 64 78Q59 80 55 78Q50 75 48 70Q46 65 48 61Q50 56 55 52Q59 49 65 52Q70 55 71 60Z","l","",0],["M107 164Q110 168 109 174Q108 180 102 182Q96 184 92 180Q88 176 87 172Q85 168 86 164Q87 159 91 158Q96 158 100 159Q104 160 107 164Z","l","",0],["M121 38Q124 41 121 44Q118 47 115 49Q113 52 109 50Q105 48 105 45Q105 41 105 37Q105 33 109 32Q113 30 115 33Q118 36 121 38Z","l","",0],["M61 100Q65 104 62 110Q60 116 54 116Q48 116 44 115Q39 114 37 109Q34 104 37 100Q39 95 44 94Q48 93 53 94Q57 95 61 100Z","l","",0]]],"mystic":[[["M175 87Q181 100 175 112Q168 125 166 139Q163 153 151 160Q139 167 126 170Q113 173 99 178Q86 182 74 173Q63 165 52 157Q41 150 32 139Q22 128 25 114Q27 100 26 86Q24 72 32 61Q39 49 51 43Q64 37 75 28Q86 18 99 21Q113 24 125 30Q137 35 151 41Q164 46 167 61Q169 75 175 87Z","","c",6],["M155 90Q154 100 155 110Q156 120 148 127Q141 134 134 141Q128 149 119 153Q110 158 101 155Q91 151 81 151Q71 151 64 144Q57 136 54 127Q50 118 45 109Q40 100 45 91Q49 81 54 73Q58 65 64 57Q70 48 81 48Q91 48 100 46Q110 44 119 47Q129 50 135 58Q140 67 148 73Q155 80 155 90Z","","l",4.5],["M133 94Q134 100 134 106Q135 113 132 118Q128 124 122 126Q117 129 112 134Q107 138 100 136Q94 135 88 132Q83 130 77 127Q71 125 69 118Q68 112 66 106Q64 100 64 94Q65 87 70 83Q74 78 78 73Q81 67 87 66Q94 64 100 65Q106 67 113 67Q119 67 123 72Q127 78 130 83Q133 88 133 94Z","","c",3.5],["M118 94Q119 100 118 106Q117 113 112 115Q106 118 100 119Q94 120 89 115Q85 111 83 105Q81 100 82 94Q83 87 88 85Q94 82 100 81Q106 81 111 84Q116 88 118 94Z","w","k",2.5],["M158 116L160 123 167 125 160 126 158 133 156 126 150 125 156 123Z","l","k",1.5],["M106 142L109 149 117 152 109 154 106 162 104 154 96 152 104 149Z","l","k",1.5],["M62 122L63 127 69 129 63 130 62 136 60 130 55 129 60 127Z","l","k",1.5],["M59 75L60 81 66 83 60 84 59 90 57 84 51 83 57 81Z","l","k",1.5],["M92 29L95 37 103 39 95 42 92 50 90 42 82 39 90 37Z","l","k",1.5],["M148 57L149 62 154 64 149 65 148 70 146 65 141 64 146 62Z","l","k",1.5]],[["M183 86Q188 100 186 115Q184 131 175 143Q166 155 156 167Q146 179 130 181Q115 182 99 187Q84 192 71 182Q59 172 44 166Q29 160 25 144Q22 128 15 114Q8 100 14 86Q21 71 26 56Q31 42 44 33Q57 25 71 19Q85 13 100 13Q115 12 129 19Q143 26 156 34Q170 41 174 56Q179 71 183 86Z","","l",3],["M162 89Q166 100 164 111Q163 123 156 132Q149 141 142 150Q134 159 123 161Q111 162 99 165Q88 169 78 161Q69 154 58 149Q46 145 44 133Q41 121 36 111Q31 100 36 89Q40 78 44 67Q48 56 58 50Q67 44 78 39Q89 35 100 35Q112 34 122 39Q132 44 142 50Q153 56 156 67Q159 79 162 89Z","","l",3],["M146 93L147 96 150 97 147 98 146 102 145 98 142 97 145 96Z","c","",0],["M51 141L52 146 58 148 52 149 51 154 50 149 44 148 50 146Z","c","",0],["M82 46L83 51 88 52 83 54 82 58 80 54 76 52 80 51Z","c","",0],["M157 53L158 58 163 59 158 60 157 65 156 60 151 59 156 58Z","c","",0],["M136 107L137 114 143 115 137 117 136 123 134 117 128 115 134 114Z","c","",0],["M121 149L123 155 129 157 123 158 121 164 119 158 113 157 119 155Z","c","",0],["M91 27L93 33 99 35 93 36 91 42 89 36 84 35 89 33Z","c","",0],["M70 130L72 136 78 137 72 139 70 145 69 139 63 137 69 136Z","c","",0]]],"toxic":[[["M163 89Q180 100 160 110Q140 119 143 138Q145 157 128 153Q111 149 97 161Q83 172 76 156Q68 140 51 136Q34 132 43 116Q52 100 39 82Q27 65 46 61Q66 57 74 41Q83 25 96 41Q110 57 133 44Q156 30 152 54Q147 77 163 89Z","c","k",3],["M141 87Q146 100 136 109Q126 119 117 121Q108 124 96 135Q85 147 80 133Q74 119 73 109Q72 100 68 87Q64 74 78 74Q92 75 100 75Q108 74 122 74Q136 74 141 87Z","d","",0],["M173 141Q174 145 173 148Q172 151 169 153Q165 154 162 153Q159 151 158 148Q156 145 157 141Q158 138 162 137Q165 136 169 137Q172 138 173 141Z","l","k",2],["M85 167Q86 170 85 172Q84 174 82 175Q79 176 77 175Q75 174 74 172Q73 170 74 168Q75 166 77 165Q79 164 82 165Q84 165 85 167Z","l","k",2],["M39 99Q40 102 39 105Q38 109 34 110Q31 111 27 110Q24 109 23 105Q22 102 23 98Q24 95 27 93Q31 91 34 94Q37 96 39 99Z","l","k",2],["M82 28Q83 31 82 34Q81 36 78 38Q75 40 72 39Q69 37 68 34Q68 31 69 28Q69 25 72 23Q75 22 78 24Q81 25 82 28Z","l","k",2],["M155 60Q156 63 155 66Q154 69 151 70Q148 71 145 70Q142 69 141 66Q141 63 142 60Q142 57 145 55Q148 54 151 55Q154 57 155 60Z","l","k",2],["M91 84Q92 86 91 88Q90 90 88 91Q86 93 84 91Q82 90 81 88Q81 86 81 84Q82 82 84 81Q86 80 88 81Q90 82 91 84Z","w","",0]],[["M77 153Q78 156 77 158Q76 160 74 161Q72 161 70 161Q67 160 67 158Q66 156 67 153Q67 151 70 150Q72 149 74 150Q76 151 77 153Z","c","k",2],["M81 62Q82 65 81 69Q80 72 77 73Q74 74 71 73Q67 72 66 69Q65 65 67 63Q69 60 71 59Q74 57 77 58Q80 59 81 62Z","l","k",2],["M136 17Q136 19 136 21Q135 22 133 23Q132 24 130 23Q128 22 128 21Q127 19 127 17Q128 15 130 14Q132 13 133 14Q135 15 136 17Z","c","k",2],["M146 141Q148 145 146 148Q144 152 140 153Q137 154 133 153Q129 152 127 148Q125 145 128 141Q130 138 133 136Q137 134 141 135Q145 137 146 141Z","l","k",2],["M66 28Q66 32 65 35Q64 38 61 39Q58 40 55 39Q52 37 51 34Q49 32 51 29Q53 26 55 25Q58 24 62 24Q65 25 66 28Z","c","k",2],["M155 36Q156 38 155 40Q154 43 152 43Q150 44 148 44Q146 43 145 40Q145 38 145 36Q146 34 148 33Q150 32 152 33Q154 34 155 36Z","c","k",2],["M151 94Q153 98 151 102Q149 106 145 107Q141 109 138 107Q134 106 132 102Q130 98 132 95Q135 91 138 89Q141 87 145 89Q149 90 151 94Z","l","k",2],["M138 137Q138 139 138 141Q137 143 135 143Q133 144 131 143Q129 143 128 141Q128 139 128 137Q129 135 131 135Q133 134 135 135Q137 135 138 137Z","l","k",2],["M95 18Q96 20 95 22Q94 24 92 25Q89 25 87 25Q85 24 84 22Q83 20 84 17Q85 15 87 14Q89 13 91 14Q93 15 95 18Z","c","k",2]]],"gust":[[["M179 121Q181 116 177 126Q173 136 167 146Q162 155 153 161Q144 167 135 173Q126 179 116 181Q105 183 94 182Q83 181 74 176Q64 172 55 166Q45 161 42 158Q38 154 48 158Q58 163 68 164Q78 166 87 165Q96 165 104 164Q113 163 121 161Q129 158 138 155Q146 152 154 147Q163 141 170 134Q178 126 179 121Z","c","k",2.5],["M48 152Q51 155 45 147Q39 140 33 132Q28 124 26 114Q24 104 27 95Q30 85 31 75Q33 66 39 58Q45 50 52 44Q60 38 69 34Q78 30 82 29Q86 27 78 33Q70 39 64 46Q59 53 55 60Q51 67 48 74Q45 81 43 89Q41 96 40 104Q39 112 39 121Q39 130 42 139Q44 149 48 152Z","l","k",2.5],["M80 22Q75 23 86 22Q96 20 107 21Q117 21 127 25Q137 28 145 35Q153 42 161 49Q168 56 173 66Q178 75 180 86Q182 96 180 107Q179 117 177 122Q176 126 174 116Q173 105 170 96Q167 87 162 80Q158 72 153 65Q148 59 142 53Q136 47 129 41Q122 36 114 31Q105 27 95 24Q85 21 80 22Z","c","k",2.5],["M115 147Q118 145 111 147Q105 148 99 148Q92 148 86 148Q79 147 74 143Q69 138 64 134Q60 129 56 124Q52 118 52 112Q51 105 51 99Q50 92 51 89Q52 86 53 93Q55 99 57 105Q60 110 63 115Q66 119 69 123Q73 126 76 130Q80 133 84 137Q89 140 94 143Q99 145 106 147Q112 148 115 147Z","l","k",2.5],["M60 77Q59 80 63 75Q66 70 70 66Q74 62 80 59Q85 56 91 55Q97 55 103 55Q109 56 115 57Q120 59 125 63Q130 67 134 71Q138 75 140 77Q141 79 136 76Q131 72 126 70Q121 68 116 67Q111 66 107 66Q102 65 97 65Q93 65 88 65Q83 66 77 67Q72 69 67 72Q61 75 60 77Z","c","k",2.5],["M131 102L192 107 131 103Z","w","",0],["M126 115L176 146 126 116Z","w","",0],["M113 129L133 177 112 129Z","w","",0],["M88 130L66 183 87 130Z","w","",0],["M78 118L28 159 78 118Z","w","",0],["M70 103L16 108 70 102Z","w","",0],["M76 80L31 41 76 79Z","w","",0],["M91 75L69 10 92 74Z","w","",0],["M107 73L124 13 108 74Z","w","",0],["M125 80L175 42 126 81Z","w","",0]],[["M153 175Q157 172 150 178Q143 184 134 186Q125 189 116 191Q107 192 98 191Q88 189 79 188Q70 187 62 183Q54 179 46 174Q39 168 33 161Q27 155 23 150Q20 146 27 152Q34 158 42 163Q49 167 57 170Q64 174 72 176Q80 178 88 180Q96 182 104 183Q113 183 121 183Q130 182 139 180Q148 178 153 175Z","l","k",2],["M12 107Q12 112 12 104Q12 95 13 86Q15 78 19 70Q23 62 27 54Q31 46 36 39Q41 32 49 28Q57 24 65 21Q74 19 82 17Q90 15 96 14Q101 12 92 15Q84 17 76 21Q69 25 63 30Q56 35 50 40Q44 45 39 51Q34 57 29 64Q25 70 21 78Q17 85 15 93Q12 102 12 107Z","l","k",2],["M131 15Q126 14 133 18Q141 23 148 27Q156 32 162 38Q168 45 174 51Q179 58 184 66Q189 74 189 83Q190 93 189 101Q189 110 187 119Q185 128 183 133Q182 138 183 129Q184 120 183 112Q183 103 181 95Q180 87 177 79Q175 72 172 64Q168 57 164 50Q160 43 155 36Q149 29 142 23Q136 17 131 15Z","l","k",2]]],"smack":[[["M192 99L142 113 184 141 136 126 161 180 120 135 129 197 99 136 68 202 79 141 58 159 72 122 29 139 59 113 -2 101 55 90 14 58 68 75 40 11 82 56 80 22 99 64 123 17 120 63 170 25 128 73 182 67 142 94Z","w","k",3.5],["M157 108L118 111 136 134 109 125 108 146 97 119 76 138 83 116 46 128 75 104 49 93 81 90 62 51 87 74 92 50 107 75 129 39 115 85 146 81 119 97Z","c","k",2.5],["M163 93L189 91 163 95Z","l","",0],["M158 121L196 137 157 122Z","l","",0],["M147 147L161 163 146 148Z","l","",0],["M120 163L126 185 119 163Z","l","",0],["M97 167L95 188 95 167Z","l","",0],["M71 156L57 182 70 156Z","l","",0],["M58 153L44 169 57 152Z","l","",0],["M41 129L14 142 40 128Z","l","",0],["M36 106L15 107 35 104Z","l","",0],["M39 74L12 62 39 73Z","l","",0],["M63 55L47 35 64 54Z","l","",0],["M77 48L65 19 78 48Z","l","",0],["M100 43L102 9 102 43Z","l","",0],["M130 44L148 15 132 45Z","l","",0],["M136 56L154 35 137 57Z","l","",0],["M163 76L180 71 164 78Z","l","",0]],[["M198 100L167 116 184 141 146 149 146 186 114 166 102 197 79 163 51 187 54 141 22 143 40 115 4 106 37 78 25 53 58 55 48 13 79 39 93 5 114 47 148 22 149 53 166 58 161 82Z","","l",3],["M165 95L202 93 165 96Z","l","",0],["M166 136L179 144 166 137Z","l","",0],["M139 157L156 183 138 158Z","l","",0],["M94 168L91 195 93 168Z","l","",0],["M71 164L57 191 70 163Z","l","",0],["M32 135L20 141 32 134Z","l","",0],["M33 101L12 101 33 100Z","l","",0],["M40 64L23 52 41 63Z","l","",0],["M72 37L66 21 73 36Z","l","",0],["M105 37L109 2 106 37Z","l","",0],["M134 34L139 25 135 34Z","l","",0],["M154 67L187 49 155 68Z","l","",0]]],"whiff":[[["M20 70L180 67 180 73Z","w","",0],["M20 92L180 89 180 95Z","w","",0],["M20 114L180 111 180 117Z","w","",0],["M20 136L180 133 180 139Z","w","",0]],[["M60 80L196 78 196 82Z","l","",0],["M60 104L196 102 196 106Z","l","",0],["M60 128L196 126 196 130Z","l","",0]]]};
const FX_WORDS = { blaze: 'FWOOM', splash: 'SPLSSH', zap: 'ZZAK', leaf: 'SHRRK', frost: 'KRISH', heavy: 'KRAK', mystic: 'WMMM', toxic: 'SPLUT', gust: 'VWOOSH', smack: 'WHAM' };
const FX_INK = '#16110C';
const FX_PAPER = '#FFF6E6';
function mixHex(a, b, t) {
  const p = h => { const x = h.replace('#', ''); const n = parseInt(x.length === 3 ? x.split('').map(c => c + c).join('') : x, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const [A, B] = [p(a), p(b)];
  return `#${A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('')}`;
}
function fxPalette(type, dull = false) {
  const c = dull ? '#8A8580' : (TYPE_COLORS[type] || '#A8A77A');
  return { c, l: mixHex(c, '#FFFFFF', 0.55), d: mixHex(c, '#000000', 0.45), w: FX_PAPER, k: FX_INK };
}
function FxFrame({ shapes, pal, className }) {
  return (
    <svg viewBox="0 0 200 200" className={className} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}>
      {shapes.map(([d, f, st, w], i) => (
        <path key={i} d={d} fill={f ? pal[f] : 'none'} stroke={st ? pal[st] : 'none'} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" />
      ))}
    </svg>
  );
}
// One hit's effect, centered on the card that was hit, which gives a short jolt (a dodge slides
// instead). fx: { type, crit, eff, whiff }. Size scales with how hard it landed.
function HitFx({ fx, size = 118 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current && ref.current.parentElement;
    if (!el) return undefined;
    const cls = fx.whiff ? 'dodge-slide' : 'hit-jolt';
    el.classList.remove('hit-jolt', 'dodge-slide'); void el.offsetWidth; el.classList.add(cls);
    const t = setTimeout(() => el.classList.remove(cls), 400);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const fizzle = !fx.whiff && fx.eff === 0;
  const family = SFX_FAMILY[fx.type] || 'smack';
  const pal = fxPalette(fx.type, fx.whiff || fizzle);
  const scale = fx.whiff ? 1 : fizzle ? 0.6 : fx.crit ? 1.3 : fx.eff > 1 ? 1.15 : fx.eff < 1 ? 0.8 : 1;
  const px = Math.round(size * scale);
  const frames = fx.whiff ? FX_FRAMES.whiff : fizzle ? [FX_FRAMES.flash] : [FX_FRAMES.flash, ...FX_FRAMES[family]];
  const word = fx.whiff ? 'WHIFF' : fizzle ? '…' : `${FX_WORDS[family]}${fx.crit || fx.eff > 1 ? '!' : ''}`;
  return (
    <div ref={ref} aria-hidden="true" data-hitfx={fx.whiff ? 'whiff' : family} style={{ position: 'absolute', left: '50%', top: '50%', width: px, height: px, marginLeft: -px / 2, marginTop: -px / 2, zIndex: 6, pointerEvents: 'none' }}>
      {frames.map((f, i) => <FxFrame key={i} shapes={f} pal={pal} className={`fx-f${i + 1}${fx.whiff ? ' fx-whiff' : ''}`} />)}
      <div className="fx-word" style={{
        position: 'absolute', left: -40, right: -40, top: '26%', textAlign: 'center', whiteSpace: 'nowrap',
        fontFamily: FONT_DISPLAY, fontWeight: 900, fontStyle: 'italic', fontSize: fx.crit ? 26 : 20, lineHeight: 1,
        color: fx.crit ? '#F5C542' : fx.whiff || fizzle ? COLORS.paper : pal.l, WebkitTextStroke: `1.5px ${FX_INK}`, textShadow: `2px 2px 0 ${FX_INK}`,
      }}>
        {word}{fx.crit && <span style={{ display: 'block', fontSize: 11, fontStyle: 'normal', letterSpacing: '0.18em', marginTop: 2 }}>CRITICAL</span>}
      </div>
    </div>
  );
}

// ===================== BIG MOMENTS: CUT-INS, CALLOUTS, BOSS BAR, LEGENDS, BADGE STAMP =====================
// A New Move's cut-in: a manga strip with speed lines slams across the screen with the Pokémon's
// name and the move in its type color, then sweeps away. It never blocks a tap.
function FinisherCutIn({ fx, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 1400);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const color = TYPE_COLORS[fx.type] || COLORS.jade;
  const fg = readableOn(color);
  const lines = svgTile(240, 64, `<g stroke='rgba(255,255,255,0.32)' stroke-linecap='round'><path d='M0 6 H90' stroke-width='2'/><path d='M120 15 H230' stroke-width='1.5'/><path d='M30 27 H110' stroke-width='2.5'/><path d='M150 38 H210' stroke-width='1.5'/><path d='M10 48 H140' stroke-width='2'/><path d='M170 58 H236' stroke-width='2.5'/></g>`);
  return (
    <div role="status" aria-label={`New move! ${fx.name} unleashes ${fx.move}`} style={{ position: 'fixed', inset: 0, zIndex: 55, pointerEvents: 'none', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
      <div className="cutin-band" style={{
        position: 'relative', width: '100%', padding: '16px 0 14px', overflow: 'hidden',
        background: `linear-gradient(90deg, ${hexA(color, 0.55)} 0%, ${color} 22%, ${color} 78%, ${hexA(color, 0.55)} 100%)`,
        borderTop: `3px solid ${COLORS.paper}`, borderBottom: `3px solid ${COLORS.paper}`, boxShadow: `0 0 44px ${hexA(color, 0.65)}, 0 0 0 999px ${hexA(COLORS.ink, 0.35)}`,
      }}>
        <div aria-hidden="true" className="cutin-lines" style={{ position: 'absolute', inset: 0, backgroundImage: lines, backgroundSize: '240px 64px' }} />
        <div className="cutin-text" style={{ position: 'relative', textAlign: 'center', transform: 'skewX(-8deg)' }}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 10, fontWeight: 700, letterSpacing: '0.3em', color: fg }}>★ NEW MOVE ★</div>
          <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontStyle: 'italic', fontSize: 46, lineHeight: 1, color: COLORS.paper, WebkitTextStroke: `2px ${COLORS.ink}`, textShadow: `4px 4px 0 ${COLORS.ink}`, overflowWrap: 'anywhere', padding: '0 12px' }}>
            {fx.name.toUpperCase()}
          </div>
          <div style={{ display: 'inline-block', marginTop: 6, background: COLORS.ink, color: glowColor(color), fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 22, letterSpacing: '0.04em', padding: '2px 14px' }}>
            {fx.move.toUpperCase()}
          </div>
        </div>
      </div>
    </div>
  );
}

// A big skewed callout stamped over the battle: DOUBLE KO!, COMEBACK! It never blocks a tap.
function CalloutStamp({ fx, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 1600);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div role="status" aria-label={`${fx.text} ${fx.sub || ''}`} style={{ position: 'fixed', inset: 0, zIndex: 56, pointerEvents: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="callout-stamp" style={{ textAlign: 'center', transform: 'rotate(-7deg)' }}>
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontStyle: 'italic', fontSize: 64, lineHeight: 0.95, color: fx.color, WebkitTextStroke: `2px ${COLORS.ink}`, textShadow: `5px 5px 0 ${COLORS.ink}, 0 0 28px ${hexA(fx.color, 0.65)}` }}>
          {fx.text}
        </div>
        {fx.sub && (
          <div style={{ display: 'inline-block', marginTop: 10, fontFamily: FONT_MONO, fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', color: COLORS.ink, background: fx.color, padding: '3px 10px', borderRadius: 3 }}>
            {fx.sub}
          </div>
        )}
      </div>
    </div>
  );
}

// Rayquaza's HP as a long boss bar across the top of the battle. Lost HP lingers as a pale chunk
// for a moment before draining, and the bar shudders when Rayquaza takes a hit.
function BossBar({ name, current, max, color, jolt, fx = null }) {
  const pct = max > 0 ? Math.max(0, Math.min(1, current / max)) * 100 : 0;
  const [ghost, setGhost] = useState(pct);
  useEffect(() => {
    if (pct >= ghost) { setGhost(pct); return undefined; }
    const t = setTimeout(() => setGhost(pct), 450);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pct]);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !jolt) return;
    el.classList.remove('boss-jolt'); void el.offsetWidth; el.classList.add('boss-jolt');
  }, [jolt]);
  const hpColor = pct > 50 ? COLORS.hpGood : pct > 20 ? COLORS.hpMid : COLORS.hpLow;
  return (
    <div ref={ref} style={{ width: '100%', position: 'relative' }}>
      {fx && <HitFx key={fx.key} fx={fx} size={104} />}
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8, marginBottom: 4 }}>
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 20, lineHeight: 1, letterSpacing: '0.04em', color: COLORS.paper }}>
          <span style={{ color: '#D9B54A' }}>★ </span>{name.toUpperCase()}
        </div>
        <div style={{ fontFamily: FONT_MONO, fontSize: 9, letterSpacing: '0.08em', color: COLORS.ash, whiteSpace: 'nowrap' }}>
          {current <= 0 ? 'DOWN' : `${current}/${max} HP`} · ATTACKS TWICE A TURN
        </div>
      </div>
      <div role="meter" aria-label={`${name} HP`} aria-valuemin={0} aria-valuemax={max} aria-valuenow={Math.max(0, current)} style={{
        position: 'relative', height: 12, borderRadius: 2, overflow: 'hidden', background: hexA(COLORS.paper, 0.06), border: `1px solid ${hexA(color, 0.85)}`,
      }}>
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${ghost}%`, background: hexA('#F4E2C8', 0.85), transition: 'width 0.6s ease-in' }} />
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${pct}%`, background: `linear-gradient(180deg, ${hpColor}, ${hexA(hpColor, 0.72)})`, transition: 'width 0.25s ease-out' }} />
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, backgroundImage: `repeating-linear-gradient(90deg, transparent 0 calc(10% - 1px), ${hexA(COLORS.ink, 0.6)} calc(10% - 1px) 10%)` }} />
      </div>
    </div>
  );
}

// Groudon's arrival heats the screen up; Kyogre's floods it with water. Plays once per Pokémon (with
// a callout when it's the challenger's own), then LegendTint keeps a trace while it's on the field.
const EMBERS_TILE = (fill) => svgTile(90, 90, `<g fill='${fill}'><circle cx='12' cy='80' r='2.6'/><circle cx='48' cy='46' r='2'/><circle cx='78' cy='14' r='3'/><circle cx='30' cy='12' r='1.6'/><circle cx='66' cy='70' r='1.9'/></g>`);
const CREST_TILE = svgTile(80, 16, `<path d='M0 16 V9 Q20 -1 40 8 T80 8 V16 Z' fill='rgba(80,160,236,0.75)'/><path d='M0 9 Q20 -1 40 8 T80 8' fill='none' stroke='rgba(232,246,255,0.85)' stroke-width='2'/>`);
function LegendArrival({ fx, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const heat = fx.kind === 'heat';
  return (
    <div aria-hidden="true" style={{ position: 'fixed', inset: 0, zIndex: 52, pointerEvents: 'none', overflow: 'hidden' }}>
      {heat ? (<>
        <div className="heat-rise" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(0deg, rgba(255,118,40,0.8) 0%, rgba(232,96,58,0.45) 38%, rgba(232,96,58,0) 85%)' }} />
        <div className="heat-embers" style={{ position: 'absolute', inset: 0, backgroundImage: EMBERS_TILE('rgba(255,214,150,0.9)'), backgroundSize: '90px 90px' }} />
      </>) : (
        <div className="flood-water" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '100%', background: 'linear-gradient(180deg, rgba(80,160,236,0.75), rgba(22,64,140,0.92))' }}>
          <div className="flood-crest" style={{ position: 'absolute', left: 0, right: 0, top: -15, height: 16, backgroundImage: CREST_TILE, backgroundSize: '80px 16px' }} />
          <div className="flood-bubbles" style={{ position: 'absolute', inset: 0, backgroundImage: svgTile(70, 70, `<g fill='none' stroke='rgba(225,244,255,0.55)' stroke-width='1.5'><circle cx='14' cy='60' r='4'/><circle cx='46' cy='30' r='2.5'/><circle cx='58' cy='62' r='3'/><circle cx='26' cy='18' r='2'/></g>`), backgroundSize: '70px 70px' }} />
        </div>
      )}
      {fx.callout && (
        <div className="legend-callout" style={{ position: 'absolute', left: 0, right: 0, top: '58%', textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 900, fontStyle: 'italic', fontSize: 40, color: heat ? '#FFD08A' : '#DDF0FF', WebkitTextStroke: `2px ${COLORS.ink}`, textShadow: `4px 4px 0 ${COLORS.ink}` }}>
          {fx.callout}
        </div>
      )}
    </div>
  );
}
function LegendTint({ heat, flood }) {
  return (<>
    {heat && (
      <div aria-hidden="true" data-legend="heat" style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', background: 'linear-gradient(0deg, rgba(232,96,58,0.24), rgba(232,96,58,0) 50%)' }}>
        <div className="arena-layer" style={{ position: 'absolute', inset: 0, backgroundImage: EMBERS_TILE('rgba(255,170,100,0.32)'), backgroundSize: '90px 90px', animation: 'legendRiseKf 5s linear infinite' }} />
      </div>
    )}
    {flood && (
      <div aria-hidden="true" data-legend="flood" style={{ position: 'fixed', left: 0, right: 0, bottom: 0, height: '12%', zIndex: 0, pointerEvents: 'none', background: 'linear-gradient(180deg, rgba(70,150,230,0.2), rgba(22,64,140,0.4))' }}>
        <div className="arena-layer" style={{ position: 'absolute', left: 0, right: 0, top: -15, height: 16, opacity: 0.6, backgroundImage: CREST_TILE, backgroundSize: '80px 16px', animation: 'legendWavesKf 4s linear infinite' }} />
      </div>
    )}
  </>);
}

// The badge stamp after a new gym badge: the badge spins in big, flies down into its slot in the
// region's badge case and stamps in with a sparkle burst. Tap anywhere to skip.
function SparkleBurst({ color }) {
  return (
    <div aria-hidden="true" style={{ position: 'absolute', left: '50%', top: '50%', width: 0, height: 0, pointerEvents: 'none' }}>
      {Array.from({ length: 12 }, (_, i) => (
        <span key={i} className="spark-ray" style={{ '--r': `${i * 30}deg`, position: 'absolute', left: 0, top: -1.5, width: i % 2 ? 14 : 22, height: 3, borderRadius: 2, background: color, transformOrigin: '0 50%' }} />
      ))}
      <span className="spark-ring" style={{ position: 'absolute', left: -20, top: -20, width: 40, height: 40, boxSizing: 'border-box', borderRadius: '50%', border: `2px solid ${color}` }} />
    </div>
  );
}
function BadgeStamp({ leader, badges, onDone }) {
  const region = regionOf(leader);
  const art = BADGE_ART[leader.id] || {};
  const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [phase, setPhase] = useState(reduce ? 'landed' : 'spin');
  const [fly, setFly] = useState(null);
  const bigRef = useRef(null);
  const slotRef = useRef(null);
  useEffect(() => {
    if (reduce) {
      BattleMusic.sfx('stamp');
      const t = setTimeout(onDone, 3000);
      return () => clearTimeout(t);
    }
    const timers = [
      setTimeout(() => {
        const a = bigRef.current && bigRef.current.getBoundingClientRect();
        const b = slotRef.current && slotRef.current.getBoundingClientRect();
        if (a && b) setFly({ dx: b.left + b.width / 2 - (a.left + a.width / 2), dy: b.top + b.height / 2 - (a.top + a.height / 2), s: b.width / a.width });
        setPhase('fly');
      }, 1150),
      setTimeout(() => {
        setPhase('landed');
        BattleMusic.sfx('stamp');
        try { if (navigator.vibrate) navigator.vibrate(60); } catch (e) { /* no vibration here */ }
      }, 1620),
      setTimeout(onDone, 4400),
    ];
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const has = (g) => (g.id === leader.id ? phase === 'landed' : badges.includes(g.id));
  const owned = region.gyms.filter(has).length;
  return (
    <div role="dialog" aria-label={`${leader.badge} earned. Tap to continue.`} onClick={onDone} className="stamp-backdrop" style={{
      position: 'fixed', inset: 0, zIndex: 70, background: hexA(COLORS.ink, 0.93), display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', gap: 26, cursor: 'pointer', padding: 20,
    }}>
      <div style={{ height: 150, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {phase !== 'landed' ? (
          <div ref={bigRef} className={phase === 'spin' ? 'badge-spin-in' : undefined} style={{
            lineHeight: 0, filter: `drop-shadow(0 0 22px ${hexA(art.mid || '#D9B54A', 0.75)})`,
            transform: phase === 'fly' && fly ? `translate(${fly.dx}px, ${fly.dy}px) scale(${fly.s})` : 'none',
            transition: 'transform 0.45s cubic-bezier(.6,0,.85,.25)',
          }}>
            <BadgeIcon id={leader.id} size={140} label={leader.badge} />
          </div>
        ) : (
          <div className="stamp-title" style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontStyle: 'italic', fontSize: 42, lineHeight: 1, color: COLORS.paper, textShadow: `3px 3px 0 ${art.dark || COLORS.jade}` }}>
              {leader.badge.toUpperCase()}!
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 11, letterSpacing: '0.14em', color: art.light || COLORS.jadeBright, marginTop: 8 }}>
              {owned}/8 {region.name.toUpperCase()} BADGES
            </div>
          </div>
        )}
      </div>
      <div className={phase === 'landed' && !reduce ? 'case-thump' : undefined} style={{ background: COLORS.panel, border: `1px solid ${COLORS.hairline}`, borderRadius: 6, padding: '10px 12px 12px' }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 9, letterSpacing: '0.14em', color: COLORS.ash, marginBottom: 8, textAlign: 'center' }}>{region.name.toUpperCase()} BADGE CASE</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 34px)', gap: 6 }}>
          {region.gyms.map(g => {
            const isNew = g.id === leader.id;
            return (
              <div key={g.id} ref={isNew ? slotRef : undefined} style={{ position: 'relative', width: 34, height: 34 }}>
                <div className={isNew && phase === 'landed' && !reduce ? 'stamp-land' : undefined} style={{ lineHeight: 0 }}>
                  <BadgeIcon id={g.id} earned={has(g)} size={34} label={g.badge} />
                </div>
                {isNew && phase === 'landed' && !reduce && <SparkleBurst color={art.light || '#FFE9A8'} />}
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ fontFamily: FONT_MONO, fontSize: 9, letterSpacing: '0.14em', color: COLORS.ash, opacity: phase === 'landed' ? 1 : 0, transition: 'opacity 0.3s' }}>TAP TO CONTINUE</div>
    </div>
  );
}

// ===================== DOUBLES BATTLE UI =====================
// The header in a doubles battle: each side's Pokémon on the field (two, or one for a solo side),
// with HP. Slots under attack this exchange glow red.
function DoublesSlotCard({ b, align, ace, targeted, fx = null }) {
  const right = align === 'right';
  if (!b) {
    return (
      <div style={{ height: 42, boxSizing: 'border-box', border: `1px dashed ${COLORS.hairline}`, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_MONO, fontSize: 9, color: COLORS.ash, letterSpacing: '0.1em' }}>
        EMPTY
      </div>
    );
  }
  return (
    <div style={{
      position: 'relative', boxSizing: 'border-box', padding: '4px 7px 5px', borderRadius: 4, opacity: b.fainted ? 0.45 : 1,
      border: `1px solid ${targeted ? COLORS.hpLow : COLORS.hairline}`, background: targeted ? hexA(COLORS.hpLow, 0.16) : 'rgba(255,255,255,0.03)',
      transition: 'border-color 0.2s ease, background 0.2s ease',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexDirection: right ? 'row-reverse' : 'row' }}>
        <div style={{ flex: 1, minWidth: 0, fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 15, lineHeight: 1.1, color: COLORS.paper, textAlign: align, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {ace && <span title="Ace" style={{ color: '#D9B54A' }}>★ </span>}{b.name}{b.hasEvolved && <span style={{ color: COLORS.jadeBright }}> &#10022;</span>}
        </div>
        {b.types.map(t => <StampBadge key={t} type={t} size={17} />)}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4, flexDirection: right ? 'row-reverse' : 'row' }}>
        <div style={{ flex: 1, minWidth: 0 }}><HPBar current={b.currentHp} max={b.maxHp} /></div>
        <div style={{ fontFamily: FONT_MONO, fontSize: 9, color: COLORS.ash, flexShrink: 0 }}>{b.fainted ? 'DOWN' : `${b.currentHp}/${b.maxHp}`}</div>
      </div>
      {fx && <HitFx key={fx.key} fx={fx} size={96} />}
    </div>
  );
}
function DoublesSidePanel({ side, align, aceIndices = [], targeted = [], solo = false, fxFor = () => null }) {
  return (
    <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
      {side.slots.map((b, slot) => (
        <DoublesSlotCard key={slot} b={b} align={align} ace={!!b && aceIndices.includes(b.index)} targeted={targeted.includes(slot)} fx={b ? fxFor(b.name) : null} />
      ))}
      {solo && <div style={{ fontFamily: FONT_MONO, fontSize: 9, letterSpacing: '0.1em', color: COLORS.hpMid, textAlign: align }}>ATTACKS TWICE A TURN</div>}
      <TeamPips snapshot={{ team: side.team, activeIndices: side.slots.filter(Boolean).map(b => b.index) }} align={align} aceIndices={aceIndices} />
    </div>
  );
}

// The SYNERGY alert: the battle shakes while a banner in the move type's color slams across the
// screen. It never blocks a tap.
function SynergyBanner({ fx, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 1500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const color = TYPE_COLORS[fx.moveType] || COLORS.jade;
  const fg = readableOn(color);
  return (
    <div role="status" aria-label={`Synergy! ${fx.names.join(' and ')}: ${fx.moveType} moves at 1.5 times power`} className="syn-fade"
      style={{ position: 'fixed', inset: 0, zIndex: 54, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', overflow: 'hidden' }}>
      <div className="syn-slam" style={{ width: '150%', padding: '14px 0 12px', background: `linear-gradient(90deg, transparent, ${color} 18%, ${color} 82%, transparent)`, boxShadow: `0 0 40px ${hexA(color, 0.6)}` }}>
        <div style={{ transform: 'skewY(6deg)', textAlign: 'center' }}>
          <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontStyle: 'italic', fontSize: 56, lineHeight: 1, color: fg, letterSpacing: '0.02em', textShadow: `3px 3px 0 ${hexA('#000000', 0.28)}` }}>SYNERGY!</div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 11, fontWeight: 600, letterSpacing: '0.14em', color: fg, marginTop: 6 }}>
            {fx.names.map(n => n.toUpperCase()).join(' + ')} · {fx.moveType.toUpperCase()} ×{SYNERGY_MULT}
          </div>
        </div>
      </div>
    </div>
  );
}

// A small tag on a move that would make Synergy with the partner's pick.
function SynergyTag({ type }) {
  return (
    <span style={{ fontFamily: FONT_MONO, fontSize: 8, fontWeight: 700, letterSpacing: '0.08em', color: COLORS.ink, background: glowColor(TYPE_COLORS[type] || COLORS.jade), borderRadius: 8, padding: '1px 5px', marginLeft: 4, whiteSpace: 'nowrap' }}>
      ⚡ SYNERGY
    </span>
  );
}

function effectLabel(eff) {
  if (eff === 0) return { text: 'NO EFFECT', color: COLORS.ash };
  if (eff >= 2) return { text: 'SUPER EFFECTIVE', color: COLORS.hpGood };
  if (eff < 1) return { text: 'NOT VERY EFFECTIVE', color: COLORS.hpMid };
  return { text: 'NORMAL DAMAGE', color: COLORS.ash };
}

// The attacking side's choices in a doubles battle: for each of its Pokémon in turn, a move and
// then (with two foes standing) a target. Moves that match the partner's pick are tagged SYNERGY.
function DoublesAttackPicker({ battle, trainer, pending, onPending, onSubmit }) {
  const A = battle.initiator, D = A === 0 ? 1 : 0;
  const actions = attackActions(battle, A);
  const step = pending.plan.length;
  const slot = actions[step];
  const b = slotBattler(battle, A, slot);
  const foes = liveSlots(battle, D);
  const first = pending.plan[0];
  const distinct = actions.length === 2 && actions[0] !== actions[1];
  const synergyType = step === 1 && distinct && first.move !== 'Transform' ? MOVES[first.move].type : null;
  const add = (action) => {
    const plan = [...pending.plan, action];
    if (plan.length === actions.length) onSubmit(plan);
    else onPending({ plan, move: null });
  };
  const pickMove = (move) => (foes.length === 1 || isSpreadMove(move) ? add({ slot, move, target: foes[0] }) : onPending({ plan: pending.plan, move }));
  const spreads = foes.length > 1;
  const counterLabel = actions.length > 1 ? ` (${step + 1}/${actions.length})` : '';
  const header = (text, color = COLORS.jadeBright) => (
    <div style={{ fontFamily: FONT_MONO, fontSize: 10, color, letterSpacing: '0.1em', marginBottom: 6, textAlign: 'center' }}>{text}</div>
  );
  const back = (label, fn) => (
    <button onClick={fn} style={{ background: 'none', border: 'none', color: COLORS.ash, fontFamily: FONT_MONO, fontSize: 9, letterSpacing: '0.1em', cursor: 'pointer', padding: '6px 0 0', display: 'block', margin: '0 auto' }}>{label}</button>
  );
  if (pending.move) {
    const data = MOVES[pending.move];
    return (
      <div>
        {header(`${b.name.toUpperCase()} · ${pending.move.toUpperCase()}: CHOOSE A TARGET`)}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
          {foes.map(t => {
            const f = slotBattler(battle, D, t);
            const eff = pending.move === 'Transform' ? null : effectLabel(getEffectiveness(data.type, f.types));
            return (
              <button key={t} onClick={() => add({ slot, move: pending.move, target: t })} style={{
                background: COLORS.panel, border: `1px solid ${COLORS.hpLow}`, borderRadius: 4, padding: '10px 8px', color: COLORS.paper,
                fontFamily: FONT_BODY, cursor: 'pointer', textAlign: 'left', minWidth: 0,
              }}>
                <div style={{ fontFamily: FONT_MONO, fontSize: 8, letterSpacing: '0.12em', color: COLORS.hpLow }}>TARGET ▸</div>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 16, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{f.name}</div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 9, color: eff ? eff.color : COLORS.jadeBright, marginTop: 2 }}>{eff ? eff.text : 'COPY IT'} · {Math.round(f.currentHp / f.maxHp * 100)}% HP</div>
              </button>
            );
          })}
        </div>
        {back('← PICK A DIFFERENT MOVE', () => onPending({ plan: pending.plan, move: null }))}
      </div>
    );
  }
  return (
    <div>
      {header(`${trainer.name.toUpperCase()}: ${b.name.toUpperCase()}'S ATTACK${counterLabel}`)}
      {synergyType && (
        <div style={{ fontFamily: FONT_BODY, fontSize: 11, color: COLORS.ash, textAlign: 'center', margin: '-2px 0 6px' }}>
          Match {slotBattler(battle, A, first.slot).name}'s {synergyType}-type move for Synergy: one tandem strike, both at ×{SYNERGY_MULT}.
        </div>
      )}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
        {b.movesByRole.attack.map(m => (
          <MoveButton key={m} move={m} onClick={() => pickMove(m)} synergy={!!synergyType && m !== 'Transform' && MOVES[m].type === synergyType} spread={spreads && isSpreadMove(m)} />
        ))}
        {b.learnedFinishing.map(m => (
          <MoveButton key={m} move={m} finishing onClick={() => pickMove(m)} synergy={!!synergyType && MOVES[m].type === synergyType} spread={spreads && isSpreadMove(m)} />
        ))}
      </div>
      {step > 0 && back(`← REDO ${slotBattler(battle, A, first.slot).name.toUpperCase()}'S ATTACK`, () => onPending({ plan: [], move: null }))}
    </div>
  );
}

// The defending side's choices: each targeted Pokémon in turn sees what's coming at it, then picks
// a counter or a dodge. Matching its partner's response type makes defensive Synergy.
function DoublesDefensePicker({ battle, trainer, pending, onPending, onSubmit }) {
  const A = battle.initiator, D = A === 0 ? 1 : 0;
  const slots = targetedSlots(battle);
  const answered = Object.keys(pending.defs).map(Number);
  const slot = slots.find(s => !answered.includes(s));
  const d = slotBattler(battle, D, slot);
  const incoming = battle.plan.filter(a => planAims(battle, a, slot)).map(a => slotBattler(battle, A, a.slot));
  const chance = Math.min(...incoming.map(att => getDodgeChance(att, d)));
  const firstMove = answered.length ? pending.defs[answered[0]] : null;
  const synergyType = firstMove ? MOVES[firstMove].type : null;
  const pick = (move) => {
    const defs = { ...pending.defs, [slot]: move };
    if (Object.keys(defs).length === slots.length) onSubmit(defs);
    else onPending({ defs });
  };
  return (
    <div>
      <div style={{ fontFamily: FONT_MONO, fontSize: 10, color: COLORS.jadeBright, letterSpacing: '0.1em', marginBottom: 6, textAlign: 'center' }}>
        {trainer.name.toUpperCase()}: HOW DOES {d.name.toUpperCase()} RESPOND?{slots.length > 1 ? ` (${answered.length + 1}/${slots.length})` : ''}
      </div>
      {synergyType && (
        <div style={{ fontFamily: FONT_BODY, fontSize: 11, color: COLORS.ash, textAlign: 'center', margin: '-2px 0 6px' }}>
          Match {slotBattler(battle, D, answered[0]).name}'s {synergyType}-type response for Synergy: both strike back together at ×{SYNERGY_MULT}.
        </div>
      )}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
        {d.movesByRole.counter.map(m => (
          <DefenseButton key={m} role="COUNTER" move={m} onClick={() => pick(m)} synergy={MOVES[m].type === synergyType} />
        ))}
        {d.movesByRole.dodge.map(m => (
          <DefenseButton key={m} role="DODGE" move={m} onClick={() => pick(m)} chance={chance} synergy={MOVES[m].type === synergyType} />
        ))}
      </div>
      {answered.length > 0 && (
        <button onClick={() => onPending({ defs: {} })} style={{ background: 'none', border: 'none', color: COLORS.ash, fontFamily: FONT_MONO, fontSize: 9, letterSpacing: '0.1em', cursor: 'pointer', padding: '6px 0 0', display: 'block', margin: '0 auto' }}>
          ← REDO {slotBattler(battle, D, answered[0]).name.toUpperCase()}'S RESPONSE
        </button>
      )}
    </div>
  );
}

// What's coming in this exchange, shown above the defender's choices: each attacker, its move,
// and its target.
function IncomingAttacks({ battle }) {
  const A = battle.initiator, D = A === 0 ? 1 : 0;
  const tandem = isTandemPlan(battle.plan);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 2, marginBottom: 6 }}>
      {tandem && (
        <div style={{ textAlign: 'center', marginBottom: 2 }}>
          <span style={{ display: 'inline-block', background: glowColor(TYPE_COLORS[MOVES[battle.plan[0].move].type]), color: COLORS.ink, fontFamily: FONT_MONO, fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', padding: '2px 9px', borderRadius: 10 }}>
            ⚡ SYNERGY TANDEM · ONE COMBINED STRIKE
          </span>
        </div>
      )}
      {battle.plan.map((a, i) => {
        const att = slotBattler(battle, A, a.slot), tgt = slotBattler(battle, D, a.target);
        const type = MOVES[a.move] ? MOVES[a.move].type : null;
        return (
          <div key={i} style={{ fontFamily: FONT_MONO, fontSize: 10, color: COLORS.hpLow, letterSpacing: '0.06em', textAlign: 'center', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {att.name.toUpperCase()} <span style={{ color: type ? glowColor(TYPE_COLORS[type]) : COLORS.paper }}>{a.move.toUpperCase()}</span> → {isSpreadMove(a.move) && liveSlots(battle, D).length > 1 ? 'BOTH FOES' : tgt ? tgt.name.toUpperCase() : '?'}
          </div>
        );
      })}
    </div>
  );
}

// Quick Battle in doubles: the most effective move and target for each attacker, and a counter or
// dodge for each targeted defender. Key moments (a New Move, Transform, a defender in trouble) are
// still left to the player.
function autoPlanDoubles(state) {
  const A = state.initiator, D = A === 0 ? 1 : 0;
  const foes = liveSlots(state, D);
  return attackActions(state, A).map(slot => {
    const b = slotBattler(state, A, slot);
    let best = null;
    for (const move of b.movesByRole.attack) {
      if (isSpreadMove(move) && foes.length > 1) {
        const e = foes.reduce((t, f) => t + getEffectiveness(MOVES[move].type, slotBattler(state, D, f).types), 0) * SPREAD_MULT;
        if (!best || e > best.e) best = { slot, move, target: foes[0], e };
        continue;
      }
      for (const target of foes) {
        const e = getEffectiveness(MOVES[move].type, slotBattler(state, D, target).types);
        if (!best || e > best.e) best = { slot, move, target, e };
      }
    }
    return { slot: best.slot, move: best.move, target: best.target };
  });
}
function autoDefenseDoubles(state) {
  const D = state.initiator === 0 ? 1 : 0;
  return Object.fromEntries(targetedSlots(state).map(slot => [slot, autoPickDefense(slotBattler(state, D, slot))]));
}
function isKeyDoublesAttack(state) {
  return attackActions(state, state.initiator).some(slot => isKeyAttackMoment(slotBattler(state, state.initiator, slot)));
}
function isKeyDoublesDefense(state) {
  const D = state.initiator === 0 ? 1 : 0;
  return targetedSlots(state).some(slot => isKeyDefenseMoment(slotBattler(state, D, slot)));
}

function BattleScreen({ trainers, rosters, audioEnabled, quickBattle, onBack, onPlayAgain, gym = null, onHome, onGymResult, doubles = false }) {
  const cpuSide = gym ? 1 : null;
  // Hoenn battles (and two-player drafts with 2v2 on) are doubles; Rayquaza is a solo side.
  const isDoubles = gym ? isDoublesOpponent(gym.leader) : doubles;
  const isLegend = !!gym && opponentKind(gym.leader) === 'legend';
  const cpuSkill = gym ? gym.leader.skill : 0;
  // Story mode: no AI calls or scoreboard, a Poké Ball and RUN for wild battles, CONTINUE at the end.
  const story = (gym && gym.story) || null;
  const [ballsLeft, setBallsLeft] = useState(story ? story.balls : 0);
  // Gym/League presentation: the versus splash before the first move, the ace's entrance banner,
  // and which in-battle lines the opponent has already said.
  const [splashOpen, setSplashOpen] = useState(!!gym && !(gym.story && gym.story.skipSplash));
  const [aceBanner, setAceBanner] = useState(null);
  const [evolution, setEvolution] = useState(null);
  const evolutionsShownRef = useRef(new Set());
  const announcedRef = useRef({ ace: false, last: false });
  const aceIndex1 = gym ? rosters[1].findIndex(p => p.aceOf) : -1;
  const aceIndices = [rosters[0].map((p, i) => (p.earnedAce ? i : -1)).filter(i => i >= 0), aceIndex1 >= 0 ? [aceIndex1] : []];
  const [battle, setBattle] = useState(() => (isDoubles
    ? initDoubles(rosters[0], rosters[1], [trainers[0].name, trainers[1].name], gym ? gym.leader : null, { solo: [false, !!(gym && gym.leader.solo)] })
    : (() => {
      const b = initBattle(rosters[0], rosters[1], [trainers[0].name, trainers[1].name], gym ? gym.leader : null);
      return story ? { ...b, log: b.log.map((x, i) => (i === 0 ? { ...x, aiText: '' } : x)) } : b;
    })()));
  // Doubles: the choices made so far this turn (moves and targets, or responses), tied to the turn
  // they were made in so they clear themselves when the turn moves on.
  const turnKey = `${battle.beatCounter}:${battle.plan ? 'def' : 'atk'}`;
  const [picks, setPicks] = useState({ key: null, plan: [], move: null, defs: {} });
  const turnPicks = picks.key === turnKey ? picks : { key: turnKey, plan: [], move: null, defs: {} };
  const updatePicks = (patch) => setPicks({ ...turnPicks, ...patch, key: turnKey });
  // The SYNERGY alert: a banner, plus a short screen shake.
  const [synergyFx, setSynergyFx] = useState(null);
  const synergyShownRef = useRef(new Set());
  // Big moments: a New Move's cut-in, DOUBLE KO / COMEBACK callouts, Groudon's and Kyogre's
  // arrivals, Rayquaza's boss bar shudder, and the badge stamp after a new gym badge.
  const [cutIn, setCutIn] = useState(null);
  // The hit effects on the header's cards for the newest beat: { key, hits: [{ side, name, type, crit, eff, whiff }] }.
  const [hitFx, setHitFx] = useState(null);
  const fxFor = (side, name) => {
    const h = hitFx && hitFx.hits.find(x => x.side === side && x.name === name);
    return h ? { ...h, key: `${hitFx.key}-${side}-${name}` } : null;
  };
  const [callout, setCallout] = useState(null);
  const [arrival, setArrival] = useState(null);
  const [bossJolt, setBossJolt] = useState(0);
  const [stampDone, setStampDone] = useState(false);
  const fxSeenRef = useRef(0);
  const koRef = useRef({ lastHit: {}, streak: {} });
  const legendsSeenRef = useRef(new Set());
  const comebackRef = useRef(null);
  // Screen shakes go straight onto the battle's DOM node, so one can restart mid-shake.
  const contentRef = useRef(null);
  const SHAKES = ['syn-shake', 'jolt-shake', 'quake-shake'];
  const shake = (cls, ms) => {
    const el = contentRef.current;
    if (!el) return;
    el.classList.remove(...SHAKES); void el.offsetWidth; el.classList.add(cls);
    setTimeout(() => { if (el) el.classList.remove(cls); }, ms);
  };
  const songId = songForBattle(gym);
  const [musicOn, setMusicOn] = useState(BattleMusic.isEnabled());
  useEffect(() => BattleMusic.onChange(setMusicOn), []);
  useEffect(() => {
    BattleMusic.play(songId);
    return () => BattleMusic.stop(0.5);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const logEndRef = useRef(null);
  const logBoxRef = useRef(null);
  const mountedRef = useRef(true);
  useEffect(() => {
    // Re-arm on every mount: React's development StrictMode mounts, unmounts and remounts once,
    // which would otherwise leave this false and silently drop the intro and epilogue text.
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (typeof window !== 'undefined' && window.speechSynthesis) window.speechSynthesis.cancel();
    };
  }, []);

  // Keep the newest story line in view. A new line scrolls to it; and because the story box also
  // changes size without a new line (CONTINUE turning into the move list, a switch prompt, the AI
  // intro arriving late, the previous line shrinking to its small style), any size or content change
  // re-pins it to the bottom -- unless the player has scrolled up to reread, which pauses that until
  // they come back down.
  const stickToEndRef = useRef(true);
  const ignoreScrollUntilRef = useRef(0);
  const scrollStoryToEnd = (smooth) => {
    const box = logBoxRef.current;
    if (!box) return;
    if (smooth) ignoreScrollUntilRef.current = Date.now() + 700;
    if (typeof box.scrollTo === 'function') box.scrollTo({ top: box.scrollHeight, behavior: smooth ? 'smooth' : 'auto' });
    else box.scrollTop = box.scrollHeight;
  };
  useEffect(() => {
    stickToEndRef.current = true;
    scrollStoryToEnd(true);
  }, [battle.log.length]);
  useEffect(() => {
    const box = logBoxRef.current;
    if (!box) return undefined;
    const onScroll = () => {
      if (Date.now() < ignoreScrollUntilRef.current) return;   // our own smooth scroll is still moving
      stickToEndRef.current = box.scrollHeight - box.scrollTop - box.clientHeight < 40;
    };
    const repin = () => { if (stickToEndRef.current) scrollStoryToEnd(false); };
    box.addEventListener('scroll', onScroll, { passive: true });
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(repin) : null;
    if (ro) ro.observe(box);
    const mo = typeof MutationObserver !== 'undefined' ? new MutationObserver(repin) : null;
    if (mo) mo.observe(box, { childList: true, subtree: true, characterData: true, attributes: true });
    return () => { box.removeEventListener('scroll', onScroll); if (ro) ro.disconnect(); if (mo) mo.disconnect(); };
  }, [splashOpen]);   // the story box only exists once a gym's versus splash is dismissed

  // The ONE live AI call per battle: fetch a scene-setting intro for the opening beat only.
  // Fires once on mount; every other beat's text is generated locally and instantly (see narrate()).
  useEffect(() => {
    const startBeat = battle.log[0];
    if (!startBeat || startBeat.event.type !== 'start' || startBeat.aiText !== null) return;
    fetchBattleIntro(trainers, rosters, undefined, undefined, gym, isDoubles).then(text => {
      if (!mountedRef.current) return;
      setBattle(prev => ({ ...prev, log: prev.log.map(b => (b.id === 0 ? { ...b, aiText: text || '' } : b)) }));
    }).catch(() => {
      if (!mountedRef.current) return;
      setBattle(prev => ({ ...prev, log: prev.log.map(b => (b.id === 0 ? { ...b, aiText: '' } : b)) }));
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!audioEnabled || typeof window === 'undefined' || !window.speechSynthesis) return;
    if (splashOpen) return; // start reading once the versus splash is dismissed
    const current = battle.log[battle.log.length - 1];
    if (!current) return;
    const isStart = current.event.type === 'start';
    if (isStart && current.aiText === null) return; // wait for the one-time intro fetch so audio reads the rich version, not the fallback
    const text = current.aiText || current.mechanicalText;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voice = pickBestVoice(window.speechSynthesis.getVoices());
    if (voice) utterance.voice = voice;
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.onstart = () => BattleMusic.duck(true);
    utterance.onend = utterance.onerror = () => BattleMusic.duck(false);
    window.speechSynthesis.speak(utterance);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [audioEnabled, battle.log.length, battle.log[0]?.aiText, splashOpen]);

  // The other live AI call: once the battle has a winner, fetch a trainer-focused closing epilogue.
  // The MVP + stats table below don't wait on this -- they're computed locally and shown instantly.
  const [epilogueText, setEpilogueText] = useState(null);
  useEffect(() => {
    if (battle.winner === null) return;
    if (story) { setEpilogueText(''); return; }
    const mvpForPrompt = computeMVP(battle.teams, trainers);
    fetchEpilogue(trainers, battle.winner, mvpForPrompt, battle.teams, undefined, undefined, gym).then(text => {
      if (!mountedRef.current) return;
      setEpilogueText(text || fallbackEpilogue(trainers, battle.winner, mvpForPrompt, gym));
    }).catch(() => {
      if (!mountedRef.current) return;
      setEpilogueText(fallbackEpilogue(trainers, battle.winner, mvpForPrompt, gym));
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [battle.winner]);

  // Persists the result to each trainer's historical record (win/loss/draw + ELO-style grade),
  // once per battle. Skipped entirely if either side never entered a name -- an unnamed guest
  // shouldn't get a tracked record, and a match involving one shouldn't affect the named side's
  // grade either, since the "opponent" has no stable, comparable rating history.
  // recordingStatus surfaces exactly what happened -- success, failure with the real reason, or
  // skipped for a guest -- since prior silent-failure handling made this impossible to diagnose.
  const [recordingStatus, setRecordingStatus] = useState(null);
  const [gymResult, setGymResult] = useState(null);
  useEffect(() => {
    if (battle.winner === null) return;
    if (story) {
      setRecordingStatus({ ok: true, skipped: true });
      if (battle.winner === 0 && story.newBadge) setGymResult({ won: true, newBadge: true, badges: story.badgesAfter });
      return;
    }
    if (gym) {
      // VS Computer never touches W-L-D or the ELO grade. A named challenger's win earns the badge;
      // the app is told right away so the gym menu shows it even before the save finishes.
      setRecordingStatus({ ok: true, skipped: true });
      if (battle.winner !== 0) { setGymResult({ won: false }); return; }
      if (trainers[0].isGuest) { setGymResult({ won: true, guest: true }); return; }
      setGymResult({ won: true, saving: true });
      const kind = opponentKind(gym.leader);
      const region = regionOf(gym.leader).id;
      if (onGymResult) {
        if (kind === 'rocket') onGymResult('rocket', [region]);
        else onGymResult(kind === 'gym' ? 'badges' : 'league', [gym.leader.id]);
      }
      const save = kind === 'rocket' ? recordRocketWin(trainers[0].name, region)
        : (kind === 'gym' ? recordGymBadge : recordLeagueWin)(trainers[0].name, gym.leader.id);
      save.then(result => {
        if (mountedRef.current) setGymResult({ won: true, ...result });
      }).catch(e => {
        if (mountedRef.current) setGymResult({ won: true, ok: false, reason: (e && e.message) ? e.message : String(e) });
      });
      return;
    }
    if (trainers[0].isGuest || trainers[1].isGuest) { setRecordingStatus({ ok: true, skipped: true }); return; }
    recordBattleResult(trainers, battle.winner).then(result => {
      if (mountedRef.current) setRecordingStatus(result);
    }).catch(e => {
      if (mountedRef.current) setRecordingStatus({ ok: false, reason: (e && e.message) ? e.message : String(e) });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [battle.winner]);

  useEffect(() => {
    if (!audioEnabled || typeof window === 'undefined' || !window.speechSynthesis || epilogueText === null) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(epilogueText);
    const voice = pickBestVoice(window.speechSynthesis.getVoices());
    if (voice) utterance.voice = voice;
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.onstart = () => BattleMusic.duck(true);
    utterance.onend = utterance.onerror = () => BattleMusic.duck(false);
    window.speechSynthesis.speak(utterance);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [audioEnabled, epilogueText]);

  const hasMoreBeats = battle.pendingBeats.length > 0;
  const attackerSide = battle.initiator;
  const defenderSide = attackerSide === 0 ? 1 : 0;
  const attackerBattler = isDoubles ? null : battle.teams[attackerSide][battle.active[attackerSide]];
  const defenderBattler = isDoubles ? null : battle.teams[defenderSide][battle.active[defenderSide]];
  const awaitingDefense = isDoubles ? battle.plan !== null : battle.pendingAttackMove !== null;
  const switchSide = battle.needsSwitch.length === 0 ? null : isDoubles ? battle.needsSwitch[0].side : battle.needsSwitch[0];

  const showAttackChoice = !hasMoreBeats && battle.winner === null && battle.needsSwitch.length === 0 && !awaitingDefense;
  const showDefenseChoice = !hasMoreBeats && battle.winner === null && battle.needsSwitch.length === 0 && awaitingDefense;
  const showSwitch = !hasMoreBeats && battle.winner === null && battle.needsSwitch.length > 0;
  const showWinner = !hasMoreBeats && battle.winner !== null;
  const jinglePlayedRef = useRef(false);
  useEffect(() => {
    if (!showWinner || jinglePlayedRef.current) return;
    jinglePlayedRef.current = true;
    BattleMusic.jingle(battle.winner === 'draw' ? 'draw' : (gym && battle.winner !== 0) ? 'defeat' : 'victory');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showWinner]);

  const handleAttack = (moveName) => setBattle(prev => chooseAttack(prev, moveName));
  // Story wild battles: throwing a Poké Ball takes your attack turn. A catch ends the battle.
  const throwStoryBall = () => {
    if (!story || ballsLeft <= 0) return;
    setBallsLeft(n => n - 1);
    if (story.onBall) story.onBall();
    BattleMusic.sfx('dodge');
    setBattle(prev => {
      const foe = prev.teams[1][prev.active[1]];
      const next = throwBall(prev, storyCatchChance(foe.name, foe.currentHp / foe.maxHp, story.catchBonus || 0));
      if (next.caught !== null && next.caught !== undefined) {
        setCallout({ key: 'catch', text: 'GOTCHA!', sub: `${foe.name.toUpperCase()} WAS CAUGHT`, color: '#F5C542' });
        BattleMusic.sfx('stamp');
      }
      return next;
    });
  };
  const handleDefense = (moveName) => setBattle(prev => chooseDefense(prev, moveName));
  const handleSwitch = (idx) => setBattle(prev => (prev.format === 'doubles'
    ? applyDoublesSwitch(prev, prev.needsSwitch[0].side, prev.needsSwitch[0].slot, idx)
    : applySwitchIn(prev, prev.needsSwitch[0], idx)));
  const submitDoublesAttack = (plan) => setBattle(prev => chooseDoublesAttack(prev, plan));
  const submitDoublesDefense = (defs) => setBattle(prev => chooseDoublesDefense(prev, defs));
  const handleContinue = () => setBattle(prev => revealNextBeat(prev));

  useEffect(() => {
    if (!quickBattle || (!showAttackChoice && !showDefenseChoice) || splashOpen || aceBanner || evolution) return;
    let timer;
    if (isDoubles) {
      if (showAttackChoice && attackerSide !== cpuSide && !isKeyDoublesAttack(battle)) {
        timer = setTimeout(() => setBattle(prev => chooseDoublesAttack(prev, autoPlanDoubles(prev))), 450);
      } else if (showDefenseChoice && defenderSide !== cpuSide && !isKeyDoublesDefense(battle)) {
        timer = setTimeout(() => setBattle(prev => chooseDoublesDefense(prev, autoDefenseDoubles(prev))), 450);
      }
      return () => clearTimeout(timer);
    }
    if (showAttackChoice && attackerSide !== cpuSide && !isKeyAttackMoment(attackerBattler)) {
      timer = setTimeout(() => {
        setBattle(prev => {
          const atk = prev.teams[prev.initiator][prev.active[prev.initiator]];
          const defSide = prev.initiator === 0 ? 1 : 0;
          const def = prev.teams[defSide][prev.active[defSide]];
          return chooseAttack(prev, autoPickAttack(atk, def));
        });
      }, 450);
    } else if (showDefenseChoice && defenderSide !== cpuSide && !isKeyDefenseMoment(defenderBattler)) {
      timer = setTimeout(() => {
        setBattle(prev => {
          const defSide = prev.initiator === 0 ? 1 : 0;
          const def = prev.teams[defSide][prev.active[defSide]];
          return chooseDefense(prev, autoPickDefense(def));
        });
      }, 450);
    }
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quickBattle, showAttackChoice, showDefenseChoice, attackerBattler, defenderBattler, splashOpen, aceBanner, evolution, battle.beatCounter]);

  // VS Computer: whenever side 1 owes an action (switch in, attack, or defend), the leader takes it
  // after a short pause so it reads like they're thinking. Story beats still wait on CONTINUE.
  const cpuOwesAction = cpuSide !== null && !hasMoreBeats && battle.winner === null && !splashOpen && !aceBanner && !evolution && (
    battle.needsSwitch.length > 0 ? switchSide === cpuSide
      : !awaitingDefense ? attackerSide === cpuSide
      : defenderSide === cpuSide);
  useEffect(() => {
    if (!cpuOwesAction) return undefined;
    const timer = setTimeout(() => {
      setBattle(prev => (prev.format === 'doubles' ? cpuTakeTurnDoubles : cpuTakeTurn)(prev, cpuSide, cpuSkill) || prev);
    }, 900);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cpuOwesAction, battle.beatCounter, battle.pendingAttackMove, battle.plan, battle.needsSwitch.length]);

  // The opponent's in-battle lines: once when their ace takes the field (with the entrance banner),
  // and once when they're down to their last Pokémon -- skipped if that last one is an ace still
  // waiting to come out, since its entrance line covers the moment.
  useEffect(() => {
    if (!gym || battle.winner !== null) return;
    const said = announcedRef.current;
    const team = battle.teams[1];
    const alive = team.filter(m => !m.fainted);
    const onField = isDoubles ? battle.active[1].includes(aceIndex1) : battle.active[1] === aceIndex1;
    const aceOut = aceIndex1 >= 0 && onField && !team[aceIndex1].fainted;
    const lines = [];
    if (!said.ace && aceOut) {
      said.ace = true;
      const text = leaderLine(gym.leader, 'ace', { ace: team[aceIndex1].name });
      if (text) lines.push(['ace', text]);
      setAceBanner(team[aceIndex1].name);
      if (alive.length === 1 && !isLegend) said.last = true;
    }
    // Rayquaza fights alone, so its "last stand" comes when it's badly hurt instead.
    const lastStand = isLegend ? alive.length === 1 && alive[0].currentHp / alive[0].maxHp <= 0.35 : alive.length === 1 && team.length > 1;
    if (!said.last && lastStand) {
      said.last = true;
      const onlyAceLeftUnseen = aceIndex1 >= 0 && alive[0] === team[aceIndex1] && !said.ace;
      const lastText = onlyAceLeftUnseen ? '' : leaderLine(gym.leader, 'last');
      if (lastText) lines.push(['last', lastText]);
    }
    if (lines.length > 0) setBattle(prev => lines.reduce((s, [moment, text]) => appendLeaderBeat(s, gym.leader.name, moment, text), prev));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [battle]);

  // SYNERGY: the moment a synergy beat becomes the newest line, shake the screen and slam the banner.
  useEffect(() => {
    const latest = battle.log[battle.log.length - 1];
    if (!latest || latest.event.type !== 'synergy' || synergyShownRef.current.has(latest.id)) return;
    synergyShownRef.current.add(latest.id);
    setSynergyFx({ ...latest.event, key: latest.id });
    shake('syn-shake', 600);
    try { if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate([50, 40, 80]); } catch (e) { /* no vibration here */ }
  }, [battle.log.length]);

  // Play the evolution sequence the moment an evolve beat becomes the newest line of the story.
  useEffect(() => {
    const latest = battle.log[battle.log.length - 1];
    if (!latest || latest.event.type !== 'evolve' || evolutionsShownRef.current.has(latest.id)) return;
    evolutionsShownRef.current.add(latest.id);
    setEvolution({ ...latest.event, key: latest.id });
  }, [battle.log.length]);

  // Every new line of the story: its sound, a New Move's cut-in, Rayquaza's jolts, and the KO
  // bookkeeping behind DOUBLE KO (who landed the last hit on each Pokémon, and each Pokémon's run of
  // knockouts since it last went down).
  useEffect(() => {
    if (splashOpen) return;
    const log = battle.log;
    const from = fxSeenRef.current;
    fxSeenRef.current = log.length;
    for (let i = from; i < log.length; i++) {
      const entry = log[i], e = entry.event, latest = i === log.length - 1;
      const hits = e.type === 'synergy' || e.type === 'spread' ? (e.hits || []).map(h => ({ ...h, side: e.side }))
        : ['attack', 'counter', 'dodge_punish'].includes(e.type) ? [e] : [];
      for (const h of hits) if (!h.dodged && !h.missed) koRef.current.lastHit[`${h.side === 0 ? 1 : 0}:${h.defender}`] = `${h.side}:${h.attacker}`;
      if (e.type === 'faint') {
        const key = `${e.side}:${e.name}`;
        const killer = koRef.current.lastHit[key];
        delete koRef.current.streak[key];
        if (killer) {
          const n = (koRef.current.streak[killer] || 0) + 1;
          koRef.current.streak[killer] = n;
          if (gym && killer.startsWith('0:') && n >= 2) {
            setCallout({ key: `ko-${entry.id}`, text: n === 2 ? 'DOUBLE KO!' : n === 3 ? 'TRIPLE KO!' : 'UNSTOPPABLE!', sub: `${killer.slice(2).toUpperCase()} · ${n} IN A ROW`, color: '#F5C542' });
          }
        }
      }
      if (!latest) continue;
      // Effect frames on whoever was hit (or dodged).
      const struck = hits.filter(h => MOVES[h.move]).map(h => ({ side: h.side === 0 ? 1 : 0, name: h.defender, type: MOVES[h.move].type, crit: !!h.crit, eff: h.effectiveness, whiff: !!(h.dodged || h.missed) }));
      if (struck.length) {
        const showFx = () => { if (mountedRef.current) setHitFx({ key: entry.id, hits: struck }); };
        if (e.learnedFinishing || e.type === 'synergy' || e.type === 'spread') setTimeout(showFx, 260); else showFx();
        setTimeout(() => { if (mountedRef.current) setHitFx(cur => (cur && cur.key === entry.id ? null : cur)); }, 1100);
      }
      if (e.learnedFinishing && e.type !== 'synergy' && MOVES[e.learnedFinishing]) {
        setCutIn({ key: entry.id, name: e.attacker, move: e.learnedFinishing, type: MOVES[e.learnedFinishing].type });
        BattleMusic.sfx('finisher');
      }
      if (['attack', 'counter', 'dodge_punish'].includes(e.type)) {
        const landed = !e.dodged && !e.missed;
        if (!landed) BattleMusic.sfx('dodge');
        else if (MOVES[e.move]) {
          const opt = { type: MOVES[e.move].type, crit: e.crit, eff: e.effectiveness };
          if (e.learnedFinishing) setTimeout(() => BattleMusic.sfx('hit', opt), 280); else BattleMusic.sfx('hit', opt);
        }
        if (isLegend && landed && e.side === 1) shake('jolt-shake', 380);
        if (isLegend && landed && e.side === 0) setBossJolt(n => n + 1);
      } else if (e.type === 'spread') {
        const h = (e.hits || []).find(x => !x.dodged && !x.missed);
        if (h && MOVES[h.move]) {
          setTimeout(() => BattleMusic.sfx('hit', { type: MOVES[h.move].type, crit: e.hits.some(x => x.crit), eff: h.effectiveness }), e.learnedFinishing ? 280 : 60);
          setTimeout(() => shake('jolt-shake', 420), e.learnedFinishing ? 260 : 40);
        } else BattleMusic.sfx('dodge');
        if (isLegend && h && e.side === 0) setBossJolt(n => n + 1);
      } else if (e.type === 'synergy') {
        BattleMusic.sfx('synergy');
        const h = (e.hits || []).find(x => !x.dodged && !x.missed);
        if (h && MOVES[h.move]) setTimeout(() => BattleMusic.sfx('hit', { type: MOVES[h.move].type, crit: e.hits.some(x => x.crit), eff: h.effectiveness }), 220);
        if (isLegend && h && e.side === 0) setBossJolt(n => n + 1);
      } else if (e.type === 'faint') BattleMusic.sfx('ko');
      else if (e.type === 'evolve') BattleMusic.sfx('evolve');
      else if (e.type === 'perk') BattleMusic.sfx('synergy');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [battle.log.length, splashOpen]);

  // Groudon and Kyogre: the first time each steps onto the field (either side), heat or flood.
  useEffect(() => {
    if (!gym || splashOpen) return;
    const snap = battle.log[battle.log.length - 1].snapshotAfter;
    if (!snap.doubles) return;
    for (const side of [0, 1]) {
      for (const b of snap.sides[side].slots) {
        const kind = b && !b.fainted ? (b.name === 'Groudon' ? 'heat' : b.name === 'Kyogre' ? 'flood' : null) : null;
        const seen = `${side}:${b && b.name}`;
        if (!kind || legendsSeenRef.current.has(seen)) continue;
        legendsSeenRef.current.add(seen);
        setArrival({ key: seen, kind, callout: side === 0 ? (kind === 'heat' ? 'THE LAND BURNS!' : 'THE SEAS RISE!') : null });
        BattleMusic.sfx(kind === 'heat' ? 'quake' : 'surge');
        shake('quake-shake', 1100);
        return;
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [battle.log.length, splashOpen]);

  // Last Pokémon. When the opponent is down to one (Rayquaza: below 35% HP), the music speeds up,
  // the arena intensifies and the screen's border pulses in their color. When the challenger is
  // down to one, the screen's edges pulse red like a heartbeat.
  const snapNow = battle.log[battle.log.length - 1].snapshotAfter;
  const teamNow = (side) => (snapNow.doubles ? snapNow.sides[side].team : snapNow[side].team);
  const aliveNow = (side) => teamNow(side).filter(m => !m.fainted).length;
  const legendSlot = isLegend && snapNow.doubles ? snapNow.sides[1].slots[0] : null;
  const legendPct = legendSlot ? legendSlot.currentHp / legendSlot.maxHp : 0;
  const fxLive = !!gym && !splashOpen && !showWinner;
  const leaderLast = fxLive && (isLegend ? !!legendSlot && legendPct <= 0.35 : aliveNow(1) === 1 && teamNow(1).length > 1);
  const myLast = fxLive && aliveNow(0) === 1 && teamNow(0).length > 1;
  useEffect(() => { BattleMusic.setTempo(leaderLast ? 1.12 : 1); }, [leaderLast, musicOn]);
  useEffect(() => {
    if (myLast && !comebackRef.current) comebackRef.current = { oppAlive: aliveNow(1), legendPct };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [myLast]);
  // COMEBACK: a win after being down to the last Pokémon while the opponent still had two or more
  // (Rayquaza: over half its HP).
  useEffect(() => {
    if (!showWinner || !gym || battle.winner !== 0 || !comebackRef.current) return;
    const c = comebackRef.current;
    if (c.oppAlive >= 2 || (isLegend && c.legendPct > 0.5)) {
      const last = battle.teams[0].find(m => !m.fainted);
      setCallout({ key: 'comeback', text: 'COMEBACK!', sub: last ? `${last.name.toUpperCase()} WON IT ALONE` : null, color: COLORS.jadeBright });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showWinner]);
  const heldOnField = (name) => (snapNow.doubles
    ? snapNow.sides.some(sd => sd.slots.some(b => b && !b.fainted && b.name === name))
    : [0, 1].some(sd => snapNow[sd].name === name && snapNow[sd].currentHp > 0));
  const heatOn = !!gym && !showWinner && heldOnField('Groudon');
  const floodOn = !!gym && !showWinner && heldOnField('Kyogre');
  const newBadge = !!gym && opponentKind(gym.leader) === 'gym' && showWinner && !!gymResult && gymResult.won && gymResult.newBadge === true && Array.isArray(gymResult.badges);

  const closingLine = gym && battle.winner !== null && gym.leader.id !== 'story-wild'
    ? leaderLine(gym.leader, battle.winner === 1 ? 'win' : battle.winner === 0 ? (gym.challengerIsGuest && opponentKind(gym.leader) === 'gym' ? 'loseGuest' : 'lose') : 'draw')
    : null;

  if (gym && splashOpen) {
    return (
      <>
        <ArenaBackdrop leader={gym.leader} />
        <VersusSplash leader={gym.leader} trainers={trainers} rosters={rosters} onBegin={() => setSplashOpen(false)} />
      </>
    );
  }

  // The arena backdrop sits BEHIND the battle content as its own layer (z 0 vs the content's z 1).
  // Keep it outside the content div: as a positioned child it would paint over every non-positioned
  // element inside, hiding the move buttons while still letting taps through.
  return (
    <>
    {gym && <ArenaBackdrop leader={gym.leader} intense={leaderLast} />}
    {gym && <LegendTint heat={heatOn} flood={floodOn} />}
    {leaderLast && <div aria-hidden="true" className="edge-pulse" style={{ position: 'fixed', inset: 0, zIndex: 2, pointerEvents: 'none', boxShadow: `inset 0 0 0 2px ${hexA(opponentColor(gym.leader), 0.9)}, inset 0 0 34px ${hexA(opponentColor(gym.leader), 0.55)}` }} />}
    {myLast && <div aria-hidden="true" className="heartbeat" style={{ position: 'fixed', inset: 0, zIndex: 2, pointerEvents: 'none', background: `radial-gradient(ellipse 75% 70% at 50% 50%, transparent 58%, ${hexA('#D8403A', 0.5)} 100%)` }} />}
    {arrival && <LegendArrival key={arrival.key} fx={arrival} onDone={() => setArrival(null)} />}
    {gym && aceBanner && <AceBanner leader={gym.leader} aceName={aceBanner} onDone={() => setAceBanner(null)} />}
    {cutIn && <FinisherCutIn key={cutIn.key} fx={cutIn} onDone={() => setCutIn(null)} />}
    {callout && <CalloutStamp key={callout.key} fx={callout} onDone={() => setCallout(null)} />}
    {newBadge && !stampDone && !callout && <BadgeStamp leader={gym.leader} badges={gymResult.badges} onDone={() => setStampDone(true)} />}
    {evolution && <EvolutionOverlay key={evolution.key} evo={evolution} onDone={() => setEvolution(null)} />}
    {synergyFx && <SynergyBanner key={synergyFx.key} fx={synergyFx} onDone={() => setSynergyFx(null)} />}
    {/* While battling, the screen is exactly one viewport tall (screen-fit = 100dvh): the header and
        the controls stay put and only the story scrolls between them, so the move buttons are always
        on screen. The result screen goes back to normal page scrolling for the epilogue and stats. */}
    <div ref={contentRef} className={showWinner ? 'min-screen' : 'screen-fit'} style={{
      ...(showWinner ? {} : { overflow: 'hidden' }),
      padding: '10px 16px', paddingBottom: 'max(12px, env(safe-area-inset-bottom))', boxSizing: 'border-box',
      maxWidth: 560, margin: '0 auto', display: 'flex', flexDirection: 'column', position: 'relative', zIndex: 1,
    }}>
      <div style={{ position: 'relative', flexShrink: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
        {story ? (
          <div style={{ fontFamily: FONT_MONO, fontSize: 10, letterSpacing: '0.1em', color: COLORS.ash, padding: '4px 0' }}>{story.place ? story.place.toUpperCase() : ''}</div>
        ) : (
        <button onClick={onBack} style={{ background: 'none', border: 'none', color: COLORS.ash, fontFamily: FONT_MONO, fontSize: 10, letterSpacing: '0.1em', cursor: 'pointer', padding: '4px 0' }}>
          &larr; TEAMS
        </button>
        )}
        <button
          onClick={() => BattleMusic.setEnabled(!musicOn, showWinner ? null : songId)}
          aria-pressed={musicOn}
          aria-label={musicOn ? 'Battle music on. Tap to turn it off' : 'Battle music off. Tap to turn it on'}
          style={{ background: 'none', border: `1px solid ${musicOn ? COLORS.jadeBright : COLORS.hairline}`, borderRadius: 10, color: musicOn ? COLORS.jadeBright : COLORS.ash, fontFamily: FONT_MONO, fontSize: 9, letterSpacing: '0.1em', cursor: 'pointer', padding: '2px 8px' }}>
          &#9835; {musicOn ? 'ON' : 'OFF'}
        </button>
      </div>

      <div style={{ position: 'relative', flexShrink: 0, display: 'flex', gap: isDoubles ? 8 : 12, marginBottom: 10, paddingBottom: 10, borderBottom: `1px solid ${gym ? hexA(opponentColor(gym.leader), 0.5) : COLORS.hairline}` }}>
        {(() => {
          const snap = battle.log[battle.log.length - 1].snapshotAfter;
          const vs = <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: isDoubles ? 16 : 20, color: COLORS.ash, alignSelf: 'center' }}>VS</div>;
          if (!snap.doubles) {
            return (<>
              <BattlerPanel battler={snap[0]} align="left" aceIndices={aceIndices[0]} fx={fxFor(0, snap[0].name)} />
              {vs}
              <BattlerPanel battler={snap[1]} align="right" aceIndices={aceIndices[1]} fx={fxFor(1, snap[1].name)} />
            </>);
          }
          const underFire = (side) => (showDefenseChoice && defenderSide === side ? targetedSlots(battle) : []);
          if (isLegend) {
            // Rayquaza gets a boss bar across the top; the challenger's pair sits side by side below.
            const ray = battle.teams[1][0];
            return (
              <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <BossBar name={ray.name} current={legendSlot ? legendSlot.currentHp : 0} max={ray.maxHp} color={opponentColor(gym.leader)} jolt={bossJolt} fx={fxFor(1, ray.name)} />
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 6 }}>
                  {snap.sides[0].slots.map((b, slot) => (
                    <DoublesSlotCard key={slot} b={b} align="left" ace={!!b && aceIndices[0].includes(b.index)} targeted={underFire(0).includes(slot)} fx={b ? fxFor(0, b.name) : null} />
                  ))}
                </div>
                <TeamPips snapshot={{ team: snap.sides[0].team, activeIndices: snap.sides[0].slots.filter(Boolean).map(b => b.index) }} align="left" aceIndices={aceIndices[0]} />
              </div>
            );
          }
          return (<>
            <DoublesSidePanel side={snap.sides[0]} align="left" aceIndices={aceIndices[0]} targeted={underFire(0)} solo={battle.solo[0]} fxFor={name => fxFor(0, name)} />
            {vs}
            <DoublesSidePanel side={snap.sides[1]} align="right" aceIndices={aceIndices[1]} targeted={underFire(1)} solo={battle.solo[1]} fxFor={name => fxFor(1, name)} />
          </>);
        })()}
      </div>

      <div ref={logBoxRef} data-story="" style={{ position: 'relative', ...(showWinner ? { maxHeight: '40vh' } : { flex: 1, minHeight: 0 }), overflowY: 'auto', WebkitOverflowScrolling: 'touch', display: 'flex', flexDirection: 'column', gap: 9, marginBottom: 10, paddingRight: 4 }}>
        {battle.log.map((entry, i) => {
          const isLatest = i === battle.log.length - 1;
          if (entry.event.type === 'leader_line') {
            const lc = gym ? opponentColor(gym.leader) : COLORS.jadeBright;
            return (
              <div key={entry.id} className={isLatest ? 'finish-pop' : undefined} style={{ opacity: isLatest ? 1 : 0.5, paddingLeft: 2 }}>
                <div style={{ fontFamily: FONT_MONO, fontSize: 9, letterSpacing: '0.14em', color: glowColor(lc) }}>{entry.event.speaker.toUpperCase()}</div>
                <SpeechBubble narration={isLegend} size={isLatest ? 15 : 13}>{entry.mechanicalText}</SpeechBubble>
              </div>
            );
          }
          if (entry.event.type === 'perk' || entry.event.type === 'catch') {
            const ok = entry.event.type === 'perk' || entry.event.ok;
            const pc = entry.event.type === 'perk' ? BLOOM_COLOR : ok ? '#F5C542' : COLORS.ash;
            const tag = entry.event.type === 'perk' ? `✦ ${{ endure: 'ENDURE', secondWind: 'SECOND WIND', vengeance: 'VENGEANCE' }[entry.event.perk] || 'TRAINING'}`
              : ok ? '◓ CAUGHT!' : '◓ BROKE FREE';
            const body = (
              <>
                <div style={{ display: 'inline-block', background: pc, color: COLORS.ink, fontFamily: FONT_MONO, fontSize: 10, fontWeight: 700, letterSpacing: '0.12em', padding: '3px 10px', borderRadius: 20, marginBottom: 6 }}>{tag}</div>
                <div style={{ fontFamily: FONT_BODY, fontSize: isLatest ? 15 : 13, lineHeight: 1.55, color: COLORS.paper, fontWeight: isLatest ? 600 : 400 }}>{renderStoryText(entry.mechanicalText)}</div>
              </>
            );
            return (
              <div key={entry.id} className={isLatest ? 'finish-pop' : undefined} style={{ opacity: isLatest ? 1 : 0.55 }}>
                {isLatest ? <MangaPanel>{body}</MangaPanel> : body}
              </div>
            );
          }
          if (entry.event.type === 'spread') {
            const sc = glowColor(TYPE_COLORS[MOVES[entry.event.move] ? MOVES[entry.event.move].type : 'Normal'] || COLORS.jade);
            const body = (
              <>
                <div style={{ display: 'inline-block', background: sc, color: COLORS.ink, fontFamily: FONT_MONO, fontSize: 10, fontWeight: 700, letterSpacing: '0.12em', padding: '3px 10px', borderRadius: 20, marginBottom: 4 }}>
                  ◎ {entry.event.move.toUpperCase()} · HITS BOTH FOES
                </div>
                <div style={{ fontFamily: FONT_BODY, fontSize: isLatest ? 15 : 13, lineHeight: 1.55, color: sc, fontWeight: isLatest ? 600 : 400 }}>
                  {renderStoryText(entry.mechanicalText)}
                </div>
              </>
            );
            return (
              <div key={entry.id} className={isLatest ? 'finish-pop' : undefined} style={{ opacity: isLatest ? 1 : 0.55 }}>
                {isLatest ? <MangaPanel>{body}</MangaPanel> : body}
              </div>
            );
          }
          if (entry.event.type === 'synergy') {
            const sc = glowColor(TYPE_COLORS[entry.event.moveType] || COLORS.jade);
            const body = (
              <>
                <div style={{ display: 'inline-block', background: sc, color: COLORS.ink, fontFamily: FONT_MONO, fontSize: 10, fontWeight: 700, letterSpacing: '0.12em', padding: '3px 10px', borderRadius: 20, marginBottom: 4 }}>
                  ⚡ SYNERGY · {entry.event.moveType.toUpperCase()} ×{SYNERGY_MULT}
                </div>
                <div style={{ fontFamily: FONT_BODY, fontSize: isLatest ? 15 : 13, lineHeight: 1.55, color: sc, fontWeight: isLatest ? 600 : 400 }}>
                  {renderStoryText(entry.mechanicalText)}
                </div>
              </>
            );
            return (
              <div key={entry.id} className={isLatest ? 'finish-pop' : undefined} style={{ opacity: isLatest ? 1 : 0.55 }}>
                {isLatest ? <MangaPanel>{body}</MangaPanel> : body}
              </div>
            );
          }
          const isStart = entry.event.type === 'start';
          const stillWaitingForIntro = isStart && entry.aiText === null;
          const justLearnedFinishing = !!entry.event.learnedFinishing;
          const special = ['evolve', 'transform'].includes(entry.event.type) || justLearnedFinishing;
          const framed = isLatest && !stillWaitingForIntro;
          const Wrap = framed ? MangaPanel : React.Fragment;
          return (
            <div key={entry.id}>
              <Wrap>
              {isLatest && justLearnedFinishing && (
                <div style={{
                  display: 'inline-block', background: COLORS.jade, color: COLORS.paper,
                  fontFamily: FONT_MONO, fontSize: 10, letterSpacing: '0.12em', padding: '4px 10px',
                  borderRadius: 20, marginBottom: 6,
                }}>
                  ★ NEW MOVE ★
                </div>
              )}
              {stillWaitingForIntro ? (
                <div className="loading-pulse" style={{
                  fontFamily: FONT_MONO, fontSize: isLatest ? 13 : 11, color: COLORS.ash, letterSpacing: '0.12em',
                }}>
                  STORY LOADING
                </div>
              ) : (
                <div
                  style={{
                    fontFamily: FONT_BODY, fontSize: isLatest ? 15 : 13, lineHeight: 1.55,
                    color: special ? COLORS.jadeBright : COLORS.paper,
                    opacity: isLatest ? 1 : 0.5,
                    fontWeight: isLatest ? 500 : 400,
                    transition: 'opacity 0.3s ease',
                  }}
                >
                  {renderStoryText(entry.aiText || entry.mechanicalText)}
                </div>
              )}
              </Wrap>
            </div>
          );
        })}
        <div ref={logEndRef} />
      </div>

      {hasMoreBeats && (
        <button
          onClick={handleContinue}
          style={{
            flexShrink: 0, background: COLORS.panel, border: `1px solid ${COLORS.jadeBright}`, color: COLORS.jadeBright,
            borderRadius: 4, padding: '13px', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 15,
            letterSpacing: '0.05em', cursor: 'pointer',
          }}
        >
          CONTINUE &rarr;
        </button>
      )}

      {showWinner && (() => {
        const mvp = computeMVP(battle.teams, trainers);
        const statsByTeam = buildStatsTable(battle.teams, trainers, mvp);
        return (
          <div style={{ textAlign: 'center' }}>
            <div data-texture="result" style={{
              position: 'relative', overflow: 'hidden', marginBottom: 16, padding: '18px 10px 16px',
              borderStyle: 'solid', borderWidth: 6, borderImage: `url("${BRUSH_FRAME}") 20 stretch`,
              background: `${FOCUS_LINES}, ${hexA(gym && battle.winner === 1 ? opponentColor(gym.leader) : COLORS.jade, 0.28)}`, backgroundClip: 'padding-box',
            }}>
              <Screentone fade="to top" reach={80} alpha={0.16} />
              <div style={{ position: 'relative', fontFamily: FONT_DISPLAY, fontWeight: 900, fontStyle: 'italic', fontSize: 34, lineHeight: 1, color: COLORS.paper, WebkitTextStroke: `1.5px ${FX_INK}`, textShadow: `3px 3px 0 ${FX_INK}`, overflowWrap: 'anywhere' }}>
                {battle.caught !== null && battle.caught !== undefined ? 'GOTCHA!' : battle.winner === 'draw' ? "IT'S A DRAW!"
                  : story && story.kind === 'wild' && battle.winner === 1 ? 'YOUR TEAM IS DOWN!' : `${trainers[battle.winner].name.toUpperCase()} WINS!`}
              </div>
              {battle.caught !== null && battle.caught !== undefined && (
                <div style={{ position: 'relative', fontFamily: FONT_MONO, fontSize: 11, letterSpacing: '0.12em', color: COLORS.paper, marginTop: 8 }}>
                  {battle.teams[1][battle.caught].name.toUpperCase()} WAS CAUGHT!
                </div>
              )}
            </div>

            {closingLine && (
              <div style={{ textAlign: 'left', marginBottom: 18 }}>
                <div style={{ fontFamily: FONT_MONO, fontSize: 9, letterSpacing: '0.14em', color: glowColor(opponentColor(gym.leader)) }}>{gym.leader.name.toUpperCase()}</div>
                <SpeechBubble narration={isLegend}>{closingLine}</SpeechBubble>
              </div>
            )}

            {gym && !story && <GymResultPanel gym={gym} result={gymResult} />}

            {story ? null : epilogueText === null ? (
              <div className="loading-pulse" style={{ fontFamily: FONT_MONO, fontSize: 12, color: COLORS.ash, letterSpacing: '0.12em', marginBottom: 24 }}>
                EPILOGUE LOADING
              </div>
            ) : (
              <div style={{ fontFamily: FONT_BODY, fontSize: 15, lineHeight: 1.7, color: COLORS.paper, textAlign: 'left', marginBottom: 24, fontStyle: 'italic' }}>
                {renderStoryText(epilogueText)}
              </div>
            )}

            {recordingStatus && !recordingStatus.skipped && (
              <div style={{ textAlign: 'center', marginBottom: 16 }}>
                <div style={{ fontFamily: FONT_MONO, fontSize: 10, color: recordingStatus.persisted ? COLORS.jadeBright : COLORS.hpMid }}>
                  {recordingStatus.persisted ? '\u2713 Scoreboard updated' : `\u25D0 Saved for this session only (${recordingStatus.reason})`}
                </div>
                {recordingStatus.detail && (
                  <div style={{ fontFamily: FONT_MONO, fontSize: 9, color: COLORS.ash, marginTop: 4 }}>
                    {recordingStatus.detail}
                  </div>
                )}
              </div>
            )}

            <div style={{ fontFamily: FONT_MONO, fontSize: 11, color: COLORS.jadeBright, letterSpacing: '0.12em', marginBottom: 14, textAlign: 'left' }}>
              ★ MVP — {mvp.name} ({mvp.trainerName}'s team)
            </div>
            {!story && (
            <div style={{ textAlign: 'left', marginBottom: 24 }}>
              <BattleStatsTable statsByTeam={statsByTeam} />
            </div>
            )}

            {story ? (
              <button onClick={() => story.onDone(battle)} style={{ width: '100%', background: COLORS.jade, color: COLORS.paper, border: 'none', borderRadius: 4, padding: '14px 28px', fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 20, letterSpacing: '0.05em', cursor: 'pointer' }}>
                CONTINUE &rarr;
              </button>
            ) : gym ? (
              <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
                <button onClick={onHome} style={{ background: 'none', color: COLORS.ash, border: `1px solid ${COLORS.hairline}`, borderRadius: 4, padding: '12px 20px', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 16, cursor: 'pointer' }}>
                  HOME
                </button>
                <button onClick={onPlayAgain} style={{ background: COLORS.jade, color: COLORS.paper, border: 'none', borderRadius: 4, padding: '12px 28px', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 16, cursor: 'pointer' }}>
                  BACK TO GYMS
                </button>
              </div>
            ) : (
              <button onClick={onPlayAgain} style={{ background: COLORS.jade, color: COLORS.paper, border: 'none', borderRadius: 4, padding: '12px 28px', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 16, cursor: 'pointer' }}>
                PLAY AGAIN
              </button>
            )}
          </div>
        );
      })()}

      <div style={{ flexShrink: 0 }}>
      {showSwitch && (switchSide === cpuSide
        ? <CpuThinking text={`${trainers[cpuSide].name.toUpperCase()} IS CHOOSING THE NEXT POKÉMON…`} />
        : isDoubles
          ? (() => {
            const { side, slot } = battle.needsSwitch[0];
            const down = battle.teams[side][battle.active[side][slot]];
            return <SwitchPicker trainer={trainers[side]} roster={battle.teams[side]} onPick={handleSwitch} only={benchIndices(battle, side)}
              title={`${trainers[side].name.toUpperCase()}, WHO REPLACES ${down.name.toUpperCase()}?`} />;
          })()
          : <SwitchPicker trainer={trainers[switchSide]} roster={battle.teams[switchSide]} onPick={handleSwitch} />
      )}

      {showAttackChoice && attackerSide === cpuSide && (
        <CpuThinking text={`${trainers[cpuSide].name.toUpperCase()} IS CHOOSING ${isDoubles && !battle.solo[cpuSide] ? 'ITS ATTACKS' : 'AN ATTACK'}…`} />
      )}

      {isDoubles && showAttackChoice && attackerSide !== cpuSide && (
        <DoublesAttackPicker battle={battle} trainer={trainers[attackerSide]} pending={turnPicks}
          onPending={updatePicks} onSubmit={submitDoublesAttack} />
      )}

      {isDoubles && showDefenseChoice && (
        <div>
          <IncomingAttacks battle={battle} />
          {defenderSide === cpuSide
            ? <CpuThinking text={`${trainers[cpuSide].name.toUpperCase()} IS READING YOUR ATTACKS…`} />
            : <DoublesDefensePicker battle={battle} trainer={trainers[defenderSide]} pending={turnPicks} onPending={updatePicks} onSubmit={submitDoublesDefense} />}
        </div>
      )}

      {!isDoubles && showAttackChoice && attackerSide !== cpuSide && (
        <div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 10, color: COLORS.jadeBright, letterSpacing: '0.1em', marginBottom: 6, textAlign: 'center' }}>
            {trainers[attackerSide].name.toUpperCase()}, CHOOSE YOUR ATTACK
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
            {attackerBattler.movesByRole.attack.map(m => (
              <MoveButton key={m} move={m} onClick={() => handleAttack(m)} />
            ))}
            {attackerBattler.learnedFinishing.map(m => (
              <MoveButton key={m} move={m} finishing onClick={() => handleAttack(m)} />
            ))}
          </div>
          {story && (story.catchable || story.canRun) && (() => {
            const foe = battle.teams[1][battle.active[1]];
            const chance = storyCatchChance(foe.name, foe.currentHp / foe.maxHp, story.catchBonus || 0);
            const canThrow = story.catchable && ballsLeft > 0;
            return (
              <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
                {story.catchable && (
                  <button onClick={canThrow ? throwStoryBall : undefined} disabled={!canThrow} style={{
                    flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '9px 8px', borderRadius: 4, cursor: canThrow ? 'pointer' : 'default',
                    background: canThrow ? '#E8E0D0' : 'transparent', color: canThrow ? FX_INK : COLORS.ash, border: `2px solid ${canThrow ? FX_INK : COLORS.hairline}`,
                    fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 15, letterSpacing: '0.04em',
                  }}>
                    <PokeBallIcon size={18} dim={!canThrow} />
                    {ballsLeft > 0 ? <>THROW BALL <span style={{ fontFamily: FONT_MONO, fontSize: 10, fontWeight: 600 }}>×{ballsLeft} · {Math.round(chance * 100)}%</span></> : 'NO POKÉ BALLS'}
                  </button>
                )}
                {story.canRun && (
                  <button onClick={() => story.onDone({ ...battle, fled: true })} style={{ padding: '9px 16px', borderRadius: 4, cursor: 'pointer', background: 'none', color: COLORS.paper, border: `1px solid ${COLORS.hairline}`, fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 15, letterSpacing: '0.04em' }}>
                    RUN
                  </button>
                )}
              </div>
            );
          })()}
        </div>
      )}

      {!isDoubles && showDefenseChoice && (
        <div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 10, color: COLORS.hpLow, letterSpacing: '0.1em', marginBottom: 4, textAlign: 'center' }}>
            {attackerBattler.name.toUpperCase()} IS ATTACKING WITH {battle.pendingAttackMove.toUpperCase()}!
          </div>
          {defenderSide === cpuSide ? (
            <CpuThinking text={`${trainers[cpuSide].name.toUpperCase()} IS READING YOUR ATTACK…`} />
          ) : (<>
          <div style={{ fontFamily: FONT_MONO, fontSize: 10, color: COLORS.jadeBright, letterSpacing: '0.1em', marginBottom: 6, textAlign: 'center' }}>
            {trainers[defenderSide].name.toUpperCase()}, HOW DO YOU RESPOND?
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
            {defenderBattler.movesByRole.counter.map(m => (
              <DefenseButton key={m} role="COUNTER" move={m} onClick={() => handleDefense(m)} />
            ))}
            {defenderBattler.movesByRole.dodge.map(m => (
              <DefenseButton key={m} role="DODGE" move={m} onClick={() => handleDefense(m)} chance={getDodgeChance(attackerBattler, defenderBattler)} />
            ))}
          </div>
          </>)}
        </div>
      )}
      </div>
    </div>
    </>
  );
}

// ===================== APP =====================
// ===================== STORY MODE: SCREENS =====================
const STORY_ITEM_NAMES = { ball: 'Poké Ball', potion: 'Potion', tea: 'Reset Tea', hpup: 'HP Up', protein: 'Protein', iron: 'Iron', carbos: 'Carbos' };
function StoryButton({ children, onClick, kind = 'primary', disabled = false, style = {}, className }) {
  const look = {
    primary: { background: COLORS.jade, color: COLORS.paper, border: 'none' },
    ghost: { background: 'none', color: COLORS.paper, border: `1px solid ${COLORS.hairline}` },
    gold: { background: BLOOM_COLOR, color: COLORS.ink, border: 'none' },
    danger: { background: 'none', color: COLORS.hpLow, border: `1px solid ${COLORS.hpLow}` },
  }[kind];
  return (
    <button className={className} onClick={disabled ? undefined : onClick} disabled={disabled} style={{
      ...look, borderRadius: 4, padding: '12px 16px', fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 17, letterSpacing: '0.04em',
      cursor: disabled ? 'default' : 'pointer', opacity: disabled ? 0.45 : 1, ...style,
    }}>{children}</button>
  );
}
function TypeStamps({ types, size = 18 }) {
  return <div style={{ display: 'flex', gap: 4 }}>{types.map(t => <StampBadge key={t} type={t} size={size} />)}</div>;
}
function StoryXpBar({ m }) {
  const need = xpToNext(m.level);
  return (
    <div style={{ height: 3, background: 'rgba(255,255,255,0.08)', borderRadius: 2, overflow: 'hidden' }}>
      <div style={{ width: `${Math.min(100, (100 * m.xp) / need)}%`, height: '100%', background: '#6FA8DC' }} />
    </div>
  );
}
function StoryLabel({ children, color = COLORS.ash, style = {} }) {
  return <div style={{ fontFamily: FONT_MONO, fontSize: 10, letterSpacing: '0.14em', color, ...style }}>{children}</div>;
}
// A dot that says this Pokémon has points or AP waiting.
function TrainDot({ m }) {
  const pts = storyPointsLeft(m), ap = storyApLeft(m);
  if (pts <= 0 && ap <= 0) return null;
  return <span style={{ fontFamily: FONT_MONO, fontSize: 9, fontWeight: 700, color: COLORS.ink, background: BLOOM_COLOR, borderRadius: 10, padding: '1px 6px', whiteSpace: 'nowrap' }}>{pts > 0 ? `${pts} PT${pts === 1 ? '' : 'S'}` : ''}{pts > 0 && ap > 0 ? ' · ' : ''}{ap > 0 ? `${ap} AP` : ''}</span>;
}

// ---- Lobby: every story on this device, one per trainer name ----
function StoryLobby({ onOpen, onNew, onHome }) {
  const [saves, setSaves] = useState(null);
  const [name, setName] = useState('');
  const [clash, setClash] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const refresh = () => { listStorySaves().then(setSaves).catch(() => setSaves([])); };
  useEffect(refresh, []);
  const start = () => {
    const clean = storyCleanName(name);
    if (!clean) return;
    const existing = (saves || []).find(s => storyKey(s.name) === storyKey(clean));
    if (existing) { setClash(existing); return; }
    onNew(clean);
  };
  return (
    <div className="min-screen" style={{ maxWidth: 560, margin: '0 auto', padding: '18px 16px 28px', boxSizing: 'border-box' }}>
      <button onClick={onHome} style={{ background: 'none', border: 'none', color: COLORS.ash, fontFamily: FONT_MONO, fontSize: 10, letterSpacing: '0.1em', cursor: 'pointer', padding: '4px 0' }}>&larr; HOME</button>
      <div data-texture="result" style={{ position: 'relative', overflow: 'hidden', margin: '10px 0 18px', padding: '18px 14px', borderStyle: 'solid', borderWidth: 6, borderImage: `url("${BRUSH_FRAME}") 20 stretch`, background: `${FOCUS_LINES}, ${hexA('#B8304A', 0.25)}`, backgroundClip: 'padding-box' }}>
        <Screentone fade="to top" reach={80} alpha={0.16} />
        <div style={{ position: 'relative', fontFamily: FONT_DISPLAY, fontWeight: 900, fontStyle: 'italic', fontSize: 40, lineHeight: 0.95, color: COLORS.paper, WebkitTextStroke: `1.5px ${FX_INK}`, textShadow: `3px 3px 0 ${FX_INK}` }}>STORY MODE</div>
        <div style={{ position: 'relative', fontFamily: FONT_BODY, fontSize: 14, color: COLORS.paper, marginTop: 8, lineHeight: 1.45 }}>Pick a partner, catch a team, and follow the road from Pallet Town through Johto and Hoenn. Every trainer name keeps its own story.</div>
      </div>

      <StoryLabel color={COLORS.jadeBright}>NEW STORY</StoryLabel>
      <div style={{ display: 'flex', gap: 8, margin: '8px 0 6px' }}>
        <input value={name} onChange={e => { setName(e.target.value); setClash(null); }} onKeyDown={e => { if (e.key === 'Enter') start(); }} maxLength={16} placeholder="Your trainer name"
          aria-label="Trainer name" style={{ flex: 1, minWidth: 0, background: COLORS.panel, border: `1px solid ${COLORS.hairline}`, borderRadius: 4, padding: '12px', color: COLORS.paper, fontFamily: FONT_BODY, fontSize: 16 }} />
        <StoryButton onClick={start} disabled={!storyCleanName(name)}>START</StoryButton>
      </div>
      {clash && (
        <div style={{ background: COLORS.panel, border: `1px solid ${BLOOM_COLOR}`, borderRadius: 6, padding: 12, marginBottom: 8 }}>
          <div style={{ fontFamily: FONT_BODY, fontSize: 14, color: COLORS.paper, marginBottom: 10 }}>{clash.name} already has a story going. Pick it back up?</div>
          <StoryButton onClick={() => onOpen(clash)} style={{ width: '100%' }}>CONTINUE {clash.name.toUpperCase()}'S STORY</StoryButton>
        </div>
      )}

      <StoryLabel style={{ margin: '18px 0 8px' }}>YOUR STORIES</StoryLabel>
      {saves === null && <div className="loading-pulse" style={{ fontFamily: FONT_MONO, fontSize: 11, color: COLORS.ash }}>LOADING…</div>}
      {saves && saves.length === 0 && <div style={{ fontFamily: FONT_BODY, fontSize: 14, color: COLORS.ash }}>No stories yet. Enter a name to begin one.</div>}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {(saves || []).map(s => {
          const p = s.mons[s.partnerUid];
          const reg = STORY_REGIONS[s.region] || STORY_REGIONS.kanto;
          const ch = reg.chapters[s.chapter];
          const done = s.done && s.done[s.region];
          const master = s.done && s.done.hoenn;
          return (
            <div key={s.name} style={{ background: COLORS.panel, border: `1px solid ${COLORS.hairline}`, borderRadius: 6, padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 10 }}>
              <button onClick={() => onOpen(s)} style={{ flex: 1, minWidth: 0, background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer', padding: 0, color: COLORS.paper }}>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 22, lineHeight: 1 }}>{s.name}</div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 10, color: COLORS.jadeBright, marginTop: 4, letterSpacing: '0.06em' }}>
                  {p ? `${p.form.toUpperCase()} LV ${p.level}` : ''} · {master ? 'POKÉMON MASTER ★' : done ? `${reg.name.toUpperCase()} COMPLETE ★` : `${reg.name.toUpperCase()} ${s.chapter + 1} · ${ch ? ch.title.toUpperCase() : ''}`}
                </div>
                <div style={{ display: 'flex', gap: 3, marginTop: 6 }}>
                  {REGIONS[s.region || 'kanto'].gyms.map(l => <BadgeIcon key={l.id} id={l.id} size={16} earned={(s.badges || []).includes(l.id)} label={l.badge} />)}
                </div>
              </button>
              {confirmDelete === s.name ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <StoryButton kind="danger" style={{ padding: '6px 10px', fontSize: 13 }} onClick={() => { deleteStory(s.name).then(refresh); setConfirmDelete(null); }}>DELETE</StoryButton>
                  <StoryButton kind="ghost" style={{ padding: '6px 10px', fontSize: 13 }} onClick={() => setConfirmDelete(null)}>KEEP</StoryButton>
                </div>
              ) : (
                <button aria-label={`Delete ${s.name}'s story`} onClick={() => setConfirmDelete(s.name)} style={{ background: 'none', border: 'none', color: COLORS.ash, fontSize: 18, cursor: 'pointer', padding: 6 }}>&times;</button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---- Partner pick ----
function PartnerPick({ name, onPick, onBack }) {
  const [sel, setSel] = useState(null);
  const chosen = sel && STORY_FORMS[sel];
  const sig = sel && SIGNATURE_TREES[sel];
  const line = sel ? (() => { const out = [sel]; let e = STORY_FORMS[sel]; while (e && e.next.length) { out.push(e.next.map(n => n.name).join(' / ')); e = e.next.length === 1 ? STORY_FORMS[e.next[0].name] : null; } return out; })() : [];
  return (
    <div className="min-screen" style={{ maxWidth: 560, margin: '0 auto', padding: '18px 16px 120px', boxSizing: 'border-box' }}>
      <button onClick={onBack} style={{ background: 'none', border: 'none', color: COLORS.ash, fontFamily: FONT_MONO, fontSize: 10, letterSpacing: '0.1em', cursor: 'pointer', padding: '4px 0' }}>&larr; STORIES</button>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 34, lineHeight: 1, color: COLORS.paper, marginTop: 8 }}>CHOOSE YOUR PARTNER</div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 14, color: COLORS.ash, margin: '6px 0 14px' }}>{name}, who will walk beside you? Your partner gets a signature skill branch no one else has.</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {STORY_PARTNERS.map(([form, blurb]) => {
          const f = STORY_FORMS[form];
          const on = sel === form;
          const c = TYPE_COLORS[f.types[0]];
          return (
            <button key={form} onClick={() => setSel(form)} aria-pressed={on} style={{
              textAlign: 'left', cursor: 'pointer', padding: '10px 10px 9px', borderRadius: 6, color: COLORS.paper,
              background: on ? hexA(c, 0.28) : COLORS.panel, border: `2px solid ${on ? glowColor(c) : COLORS.hairline}`,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 4 }}>
                <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 19, lineHeight: 1 }}>{form}</span>
                <TypeStamps types={f.types} size={16} />
              </div>
              <div style={{ fontFamily: FONT_BODY, fontSize: 11.5, lineHeight: 1.35, color: on ? COLORS.paper : COLORS.ash, marginTop: 5 }}>{blurb}</div>
            </button>
          );
        })}
      </div>
      {sel && (
        <div className="sheet-rise" style={{ position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 20, background: COLORS.ink, borderTop: `2px solid ${glowColor(TYPE_COLORS[chosen.types[0]])}`, padding: '12px 16px max(14px, env(safe-area-inset-bottom))' }}>
          <div style={{ maxWidth: 560, margin: '0 auto' }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 10, color: COLORS.ash, letterSpacing: '0.08em' }}>{line.join(' → ').toUpperCase()}</div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 10, color: BLOOM_COLOR, letterSpacing: '0.08em', margin: '4px 0 10px' }}>SIGNATURE · {sig[1].toUpperCase()} · PEAK: {sig[3][5].map(n => n.name.toUpperCase()).join(' OR ')}</div>
            <StoryButton onClick={() => onPick(sel)} style={{ width: '100%', fontSize: 20 }}>BEGIN WITH {sel.toUpperCase()}</StoryButton>
          </div>
        </div>
      )}
    </div>
  );
}

// ---- One manga panel of the story ----
// A Pokémon joining your story team (a gift, your first partner, or one won over in a battle) gets a
// big moment of its own: a Poké Ball drops onto the page, wobbles three times and bursts open in a
// flash of light; the Pokémon's name slams in with a "JOINS THE TEAM!" banner, then its types, level,
// stats and best move. It waits for a tap, so it never slips by (a tap during the intro jumps to the
// end). The Pokémon itself is never drawn: only the ball, the light and the lettering.
const JOIN_COPY = {
  gift:    { label: '★ NEW TEAMMATE ★', band: 'JOINS THE TEAM!' },
  friend:  { label: '★ NEW FRIEND ★', band: 'JOINS THE TEAM!' },
  partner: { label: '★ YOUR PARTNER ★', band: 'YOUR JOURNEY BEGINS!' },
};
const JOIN_INTRO_MS = 2600;
function storyJoinPanel(save, uid, kind = 'gift') {
  const m = save.mons[uid];
  return { key: `join-${uid}`, kind: 'join', sub: JOIN_COPY[kind].label, text: m.form.toUpperCase(), types: STORY_FORMS[m.form].types, level: m.level };
}
// The uid of the Pokémon that `after` has and `before` doesn't (a gift that just arrived).
function storyNewUid(before, after) { return Object.keys(after.mons).find(u => !before.mons[u]) || null; }
function StoryJoinMoment({ save, fx, onDone }) {
  const m = save.mons[fx.uid];
  const [ff, setFf] = useState(false);
  const shownAt = useRef(Date.now());
  const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  useEffect(() => {
    const at = (ms, fn) => setTimeout(() => { try { fn(); } catch (e) { /* a sound is never worth an error */ } }, ms);
    const ts = reduce ? [at(150, () => BattleMusic.jingle('join'))] : [
      at(520, () => BattleMusic.sfx('smack')),
      at(1560, () => BattleMusic.sfx('finisher')),
      at(1780, () => { BattleMusic.sfx('stamp'); if (navigator.vibrate) navigator.vibrate([25, 40, 70]); }),
      at(2050, () => BattleMusic.jingle('join')),
    ];
    return () => ts.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  if (!m) return null;
  const f = STORY_FORMS[m.form];
  const copy = JOIN_COPY[fx.kind] || JOIN_COPY.gift;
  const c = TYPE_COLORS[f.types[0]] || COLORS.jade;
  const glow = glowColor(c);
  const c2 = glowColor(TYPE_COLORS[f.types[1] || f.types[0]] || c);
  const stats = storyStats(m);
  const top = Math.max(stats.hp, stats.atk, stats.def, stats.spd, 1);
  const { moves } = storyMovesAndBonus(m);
  const punch = mv => MOVES[mv].power * (f.types.includes(MOVES[mv].type) ? 1.5 : 1);
  const best = [...moves.attack].sort((a, b) => punch(b) - punch(a))[0];
  const slot = save.party.indexOf(m.uid);
  const where = slot >= 0 ? `JOINS YOUR PARTY · ${slot + 1} OF 6` : 'YOUR PARTY IS FULL · CHOOSE WHERE IT GOES NEXT';
  const name = m.form.toUpperCase();
  const tap = () => {
    if (!ff && !reduce && Date.now() - shownAt.current < JOIN_INTRO_MS) setFf(true);
    else onDone();
  };
  const sparks = [[-128, -40, 0], [122, -58, 0.05], [-92, 56, 0.1], [104, 50, 0.03], [0, -100, 0.08], [-150, 10, 0.13], [150, -4, 0.07], [-50, -92, 0.11], [58, -88, 0.02], [30, -118, 0.09]];
  return (
    <div role="dialog" aria-label={`${m.form} joined your team!`} onClick={tap} className={`join-root${ff ? ' join-ff' : ''}`} style={{
      position: 'fixed', inset: 0, zIndex: 58, overflow: 'hidden', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: '16px 18px max(16px, env(safe-area-inset-bottom))', boxSizing: 'border-box',
      background: `radial-gradient(circle at 50% 28%, ${hexA(c, 0.42)}, transparent 60%), #0E0C0A`,
    }}>
      <div aria-hidden="true" className="join-lines" style={{ position: 'absolute', inset: '-20%', background: `repeating-conic-gradient(from 0deg at 50% 40%, rgba(242,232,213,0.16) 0deg 1deg, transparent 1deg 6deg)` }} />
      <Screentone fade="to top" reach={70} alpha={0.12} />
      {/* The ball, its burst of light and the confetti */}
      <div style={{ position: 'relative', width: '100%', maxWidth: 420, height: 150, flexShrink: 0 }}>
        <div aria-hidden="true" className="join-rays" style={{ position: 'absolute', left: '50%', top: '50%', width: '220vmax', height: '220vmax', marginLeft: '-110vmax', marginTop: '-110vmax', background: `repeating-conic-gradient(from 0deg, ${hexA(glow, 0.26)} 0deg 6deg, transparent 6deg 16deg)` }} />
        <div aria-hidden="true" className="join-burst" style={{ position: 'absolute', left: '50%', top: '50%', width: 200, height: 200, marginLeft: -100, marginTop: -100, borderRadius: '50%', background: `radial-gradient(circle, #FFFFFF 0%, ${hexA(glow, 0.85)} 32%, ${hexA(c, 0)} 70%)` }} />
        <div aria-hidden="true" className="join-ball" style={{ position: 'absolute', left: '50%', top: '50%', width: 92, height: 92, marginLeft: -46, marginTop: -46 }}>
          <svg className="join-ball-top" viewBox="0 0 92 92" width="92" height="92" style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
            <path d="M4 46 A42 42 0 0 1 88 46 Z" fill={c} stroke={FX_INK} strokeWidth="5" strokeLinejoin="round" />
            <path d="M16 30 A32 32 0 0 1 40 12" fill="none" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="5" strokeLinecap="round" />
          </svg>
          <svg className="join-ball-bot" viewBox="0 0 92 92" width="92" height="92" style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
            <path d="M4 46 A42 42 0 0 0 88 46 Z" fill={COLORS.paper} stroke={FX_INK} strokeWidth="5" strokeLinejoin="round" />
            <rect x="3" y="42" width="86" height="8" fill={FX_INK} />
            <circle cx="46" cy="46" r="12" fill={COLORS.paper} stroke={FX_INK} strokeWidth="5" />
            <circle className="join-button" cx="46" cy="46" r="5" fill={glow} />
          </svg>
        </div>
        <div aria-hidden="true" className="join-pop" style={{ position: 'absolute', left: '50%', top: '50%', marginLeft: 34, marginTop: -64, fontFamily: FONT_DISPLAY, fontWeight: 900, fontStyle: 'italic', fontSize: 30, lineHeight: 1, color: '#F5C542', WebkitTextStroke: `1.5px ${FX_INK}`, textShadow: `3px 3px 0 ${FX_INK}`, transform: 'rotate(12deg)' }}>POP!</div>
        {sparks.map(([x, y, d], i) => (
          <span key={i} aria-hidden="true" className="join-spark" style={{ position: 'absolute', left: '50%', top: '50%', width: i % 3 ? 14 : 20, height: i % 3 ? 14 : 20, marginLeft: x - (i % 3 ? 7 : 10), marginTop: y - (i % 3 ? 7 : 10), animationDelay: `${d}s, ${2.6 + d * 4}s`, background: i % 2 ? COLORS.paper : (i % 3 ? glow : '#F5C542'), clipPath: 'polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%)' }} />
        ))}
      </div>
      {/* Name, banner and the card */}
      <div style={{ position: 'relative', width: '100%', maxWidth: 420, textAlign: 'center' }}>
        <div className="join-label" style={{ fontFamily: FONT_MONO, fontSize: 11, fontWeight: 700, letterSpacing: '0.3em', color: BLOOM_COLOR }}>{copy.label}</div>
        <div className="join-name" style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontStyle: 'italic', fontSize: Math.min(58, Math.floor(350 / (name.length * 0.74))), lineHeight: 1, marginTop: 4, whiteSpace: 'nowrap', color: COLORS.paper, WebkitTextStroke: `2px ${FX_INK}`, textShadow: `4px 4px 0 ${FX_INK}, 0 0 26px ${hexA(glow, 0.8)}`, overflowWrap: 'anywhere' }}>{name}</div>
        <div className="join-band" style={{ position: 'relative', margin: '10px -18px 0', padding: '7px 0 8px', background: `linear-gradient(90deg, ${hexA(c, 0.2)} 0%, ${c} 20%, ${c} 80%, ${hexA(c, 0.2)} 100%)`, borderTop: `3px solid ${COLORS.paper}`, borderBottom: `3px solid ${COLORS.paper}`, boxShadow: `0 0 30px ${hexA(c, 0.6)}` }}>
          <div style={{ transform: 'skewX(-8deg)', fontFamily: FONT_DISPLAY, fontWeight: 900, fontStyle: 'italic', fontSize: 30, lineHeight: 1, letterSpacing: '0.02em', color: COLORS.paper, WebkitTextStroke: `1.5px ${FX_INK}`, textShadow: `3px 3px 0 ${FX_INK}` }}>{copy.band}</div>
        </div>
        <div className="join-card" style={{ marginTop: 14, background: 'rgba(14,12,10,0.86)', border: `1px solid ${hexA(glow, 0.6)}`, borderRadius: 12, padding: '12px 14px', textAlign: 'left' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {f.types.map(t => <StampBadge key={t} type={t} size={28} />)}
            <div style={{ flex: 1 }} />
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 26, lineHeight: 1, color: COLORS.paper }}><span style={{ fontFamily: FONT_MONO, fontSize: 10, color: COLORS.ash, marginRight: 4 }}>LV</span>{m.level}</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px 14px', marginTop: 10 }}>
            {[['hp', 'HP', COLORS.hpGood], ['atk', 'ATK', '#E0664F'], ['def', 'DEF', '#5B8FD9'], ['spd', 'SPD', '#E8C93A']].map(([k, label, col], i) => (
              <div key={k}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_MONO, fontSize: 9.5, color: COLORS.ash }}><span>{label}</span><span style={{ color: COLORS.paper, fontWeight: 700 }}>{stats[k]}</span></div>
                <div style={{ height: 5, background: COLORS.hairline, borderRadius: 3, overflow: 'hidden', marginTop: 2 }}>
                  <div className="join-bar" style={{ height: '100%', width: `${Math.round(100 * stats[k] / top)}%`, background: col, animationDelay: `${2.35 + i * 0.06}s` }} />
                </div>
              </div>
            ))}
          </div>
          {best && (
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 10, fontFamily: FONT_MONO, fontSize: 9.5, color: COLORS.ash }}>
              BEST MOVE <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 18, color: COLORS.paper }}>{best}</span>
              <span style={{ color: glowColor(TYPE_COLORS[MOVES[best].type]) }}>{MOVES[best].type.toUpperCase()} · {MOVES[best].power}</span>
            </div>
          )}
          {fx.note && <div style={{ fontFamily: FONT_BODY, fontStyle: 'italic', fontSize: 13.5, lineHeight: 1.45, color: COLORS.paper, opacity: 0.9, marginTop: 8 }}>{fx.note}</div>}
          <div style={{ marginTop: 10, paddingTop: 8, borderTop: `1px solid ${COLORS.hairline}`, fontFamily: FONT_MONO, fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', color: slot >= 0 ? c2 : BLOOM_COLOR }}>{where}</div>
        </div>
        <div className="join-tap" style={{ fontFamily: FONT_MONO, fontSize: 10, letterSpacing: '0.16em', color: COLORS.paper, marginTop: 14 }}>TAP TO CONTINUE ▸</div>
      </div>
      <div aria-hidden="true" className="join-flash" style={{ position: 'absolute', inset: 0, background: '#FFFFFF', pointerEvents: 'none' }} />
    </div>
  );
}

function StoryPanelView({ panel, latest }) {
  const cast = panel.who ? STORY_CAST[panel.who] : null;
  if (panel.kind === 'title') {
    return (
      <div className={latest ? 'finish-pop' : undefined} data-texture="result" style={{ position: 'relative', overflow: 'hidden', padding: '20px 12px', borderStyle: 'solid', borderWidth: 6, borderImage: `url("${BRUSH_FRAME}") 20 stretch`, background: `${FOCUS_LINES}, ${hexA(panel.color, 0.32)}`, backgroundClip: 'padding-box', textAlign: 'center' }}>
        <Screentone fade="to top" reach={80} alpha={0.16} />
        <div style={{ position: 'relative', fontFamily: FONT_MONO, fontSize: 11, letterSpacing: '0.3em', color: COLORS.paper }}>{panel.sub}</div>
        <div style={{ position: 'relative', fontFamily: FONT_DISPLAY, fontWeight: 900, fontStyle: 'italic', fontSize: 40, lineHeight: 1, color: COLORS.paper, WebkitTextStroke: `1.5px ${FX_INK}`, textShadow: `3px 3px 0 ${FX_INK}`, marginTop: 6 }}>{panel.text}</div>
      </div>
    );
  }
  if (panel.kind === 'showdown') {
    if (latest) return <ShowdownCard sd={panel.sd} grit={panel.grit} playKey={panel.playKey} />;
    return <div style={{ fontFamily: FONT_BODY, fontSize: 15, color: COLORS.paper, opacity: 0.62 }}>{panel.text}</div>;
  }
  if (panel.kind === 'quest' || panel.kind === 'qdone') {
    const done = panel.kind === 'qdone';
    return (
      <div className={latest ? 'finish-pop' : undefined} data-texture="result" style={{ position: 'relative', overflow: 'hidden', padding: latest ? '14px 14px 12px' : '8px 10px', borderStyle: 'solid', borderWidth: 6, borderImage: `url("${BRUSH_FRAME}") 20 stretch`, background: `${FOCUS_LINES}, ${hexA(BLOOM_COLOR, done ? 0.34 : 0.2)}`, backgroundClip: 'padding-box', opacity: latest ? 1 : 0.72 }}>
        <Screentone fade="to top" reach={80} alpha={0.16} />
        <div style={{ position: 'relative', textAlign: 'center', fontFamily: FONT_MONO, fontSize: 10, fontWeight: 700, letterSpacing: '0.26em', color: BLOOM_COLOR }}>{done ? '★ SIDE QUEST ★' : '★ SIDE QUEST ★'}</div>
        <div style={{ position: 'relative', textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 900, fontStyle: 'italic', fontSize: done ? (latest ? 40 : 26) : (latest ? 30 : 22), lineHeight: 1, color: done ? BLOOM_COLOR : COLORS.paper, WebkitTextStroke: `1.5px ${FX_INK}`, textShadow: `3px 3px 0 ${FX_INK}`, marginTop: 4 }}>{done ? 'QUEST COMPLETE!' : panel.title.toUpperCase()}</div>
        {done && <div style={{ position: 'relative', textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: latest ? 18 : 14, color: COLORS.paper, marginTop: 4 }}>{panel.title}</div>}
        {latest && !done && <div style={{ position: 'relative', fontFamily: FONT_BODY, fontSize: 15, lineHeight: 1.45, color: COLORS.paper, marginTop: 10 }}>{panel.text}</div>}
        {latest && !done && <div style={{ position: 'relative', fontFamily: FONT_MONO, fontSize: 9.5, letterSpacing: '0.1em', color: COLORS.ash, marginTop: 8 }}>ASKED BY {panel.giver.toUpperCase()}</div>}
        {latest && panel.rewards.length > 0 && (
          <div style={{ position: 'relative', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: done ? 'center' : 'flex-start', gap: 6, marginTop: 10 }}>
            <span style={{ fontFamily: FONT_MONO, fontSize: 9.5, fontWeight: 700, letterSpacing: '0.14em', color: BLOOM_COLOR }}>{done ? 'YOU GET' : 'REWARD'}</span>
            {panel.rewards.map(r => <span key={r} style={{ fontFamily: FONT_MONO, fontSize: 10, fontWeight: 700, color: COLORS.ink, background: BLOOM_COLOR, borderRadius: 10, padding: '3px 8px' }}>{r.toUpperCase()}</span>)}
          </div>
        )}
      </div>
    );
  }
  if (panel.kind === 'join') {
    const c = TYPE_COLORS[panel.types[0]] || COLORS.jade;
    return (
      <div className={latest ? 'finish-pop' : undefined} data-texture="result" style={{ position: 'relative', overflow: 'hidden', padding: latest ? '14px 12px' : '8px 10px', borderStyle: 'solid', borderWidth: 6, borderImage: `url("${BRUSH_FRAME}") 20 stretch`, background: `${FOCUS_LINES}, ${hexA(c, 0.34)}`, backgroundClip: 'padding-box', textAlign: 'center', opacity: latest ? 1 : 0.72 }}>
        <Screentone fade="to top" reach={80} alpha={0.16} />
        <div style={{ position: 'relative', fontFamily: FONT_MONO, fontSize: 10, fontWeight: 700, letterSpacing: '0.26em', color: BLOOM_COLOR }}>{panel.sub}</div>
        <div style={{ position: 'relative', fontFamily: FONT_DISPLAY, fontWeight: 900, fontStyle: 'italic', fontSize: latest ? 38 : 26, lineHeight: 1, color: COLORS.paper, WebkitTextStroke: `1.5px ${FX_INK}`, textShadow: `3px 3px 0 ${FX_INK}`, marginTop: 4 }}>{panel.text}</div>
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6, marginTop: 6 }}>
          {panel.types.map(t => <StampBadge key={t} type={t} size={latest ? 22 : 18} />)}
          <span style={{ fontFamily: FONT_MONO, fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', color: COLORS.paper }}>LV {panel.level} · JOINED THE TEAM</span>
        </div>
      </div>
    );
  }
  if (cast) {
    return (
      <div className={latest ? 'finish-pop' : undefined} style={{ opacity: latest ? 1 : 0.62, paddingLeft: 2 }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 9.5, letterSpacing: '0.14em', color: glowColor(cast.color) }}>{cast.name.toUpperCase()}</div>
        <SpeechBubble size={latest ? 15.5 : 13.5}>{panel.text}</SpeechBubble>
      </div>
    );
  }
  const body = <div style={{ fontFamily: FONT_BODY, fontSize: latest ? 15.5 : 13.5, lineHeight: 1.55, color: COLORS.paper, fontStyle: panel.kind === 'reply' ? 'italic' : 'normal' }}>{panel.text}</div>;
  return (
    <div className={latest ? 'finish-pop' : undefined} style={{ opacity: latest ? 1 : 0.62 }}>
      {latest ? <MangaPanel>{body}</MangaPanel> : <div style={{ padding: '2px 4px' }}>{body}</div>}
    </div>
  );
}

// ---- The party strip along the bottom of the story ----
function StoryPartyStrip({ save, onOpen }) {
  return (
    <button onClick={onOpen} aria-label="Open your team" style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 4, width: '100%', background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}>
      {Array.from({ length: 6 }, (_, i) => {
        const m = save.mons[save.party[i]];
        if (!m) return <div key={i} style={{ height: 38, border: `1px dashed ${COLORS.hairline}`, borderRadius: 4 }} />;
        const hp = storyHp(m), max = storyMaxHp(m);
        const ready = storyApLeft(m) > 0;
        return (
          <div key={i} style={{ position: 'relative', height: 38, background: COLORS.panel, border: `1px solid ${m.partner ? hexA(BLOOM_COLOR, 0.7) : COLORS.hairline}`, borderRadius: 4, padding: '3px 4px', textAlign: 'left', overflow: 'hidden' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 11.5, color: hp > 0 ? COLORS.paper : COLORS.ash, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{m.form}</div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 8.5, color: COLORS.ash }}>LV {m.level}</div>
            <div style={{ position: 'absolute', left: 4, right: 4, bottom: 3 }}><HPBar current={hp} max={max} /></div>
            {ready && <span aria-hidden="true" style={{ position: 'absolute', top: 3, right: 3, width: 7, height: 7, borderRadius: '50%', background: BLOOM_COLOR }} />}
          </div>
        );
      })}
    </button>
  );
}

// ---- After a battle: XP, levels, a catch, a badge ----
function StoryResults({ save, report, blackout, place, onDone }) {
  const leader = report && report.badge ? getLeader(report.badge) : null;
  const ups = report ? report.levels.filter(l => l.to > l.from) : [];
  const ready = save.party.map(u => save.mons[u]).filter(m => storyNeedsTraining(m));
  return (
    <div className="min-screen" style={{ maxWidth: 560, margin: '0 auto', padding: '22px 16px 28px', boxSizing: 'border-box' }}>
      <div data-texture="result" style={{ position: 'relative', overflow: 'hidden', marginBottom: 16, padding: '18px 10px', textAlign: 'center', borderStyle: 'solid', borderWidth: 6, borderImage: `url("${BRUSH_FRAME}") 20 stretch`, background: `${FOCUS_LINES}, ${hexA(blackout ? COLORS.hpLow : COLORS.jade, 0.28)}`, backgroundClip: 'padding-box' }}>
        <Screentone fade="to top" reach={80} alpha={0.16} />
        <div style={{ position: 'relative', fontFamily: FONT_DISPLAY, fontWeight: 900, fontStyle: 'italic', fontSize: 34, lineHeight: 1, color: COLORS.paper, WebkitTextStroke: `1.5px ${FX_INK}`, textShadow: `3px 3px 0 ${FX_INK}` }}>
          {blackout ? 'BLACKED OUT…' : report.caught ? 'GOTCHA!' : report.joined ? 'NEW FRIEND!' : 'VICTORY!'}
        </div>
      </div>
      {blackout && <MangaPanel><div style={{ fontFamily: FONT_BODY, fontSize: 15, lineHeight: 1.55 }}>{save.name} rushes the team back to the Pokémon Center in {place}. Everyone is healed and ready to try again. Your XP and training are safe.</div></MangaPanel>}
      {blackout && report && report.grit > 0 && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 10, padding: '10px 12px', border: `1px solid ${BLOOM_COLOR}`, borderRadius: 6, background: hexA(BLOOM_COLOR, 0.12) }}>
          <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontStyle: 'italic', fontSize: 24, color: BLOOM_COLOR, flexShrink: 0 }}>GRIT +{report.grit}%</span>
          <span style={{ fontFamily: FONT_BODY, fontSize: 13.5, lineHeight: 1.4, color: COLORS.paper }}>Your team is fired up for the rematch: +{report.grit}% Attack, Defense and Speed against this trainer{report.grit < GRIT_MAX ? ', and more each time you fall' : ''}. Training and exploring help too.</span>
        </div>
      )}
      {leader && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: COLORS.panel, border: `1px solid ${glowColor(opponentColor(leader))}`, borderRadius: 6, padding: 12, marginBottom: 10 }}>
          <BadgeIcon id={leader.id} size={46} label={leader.badge} />
          <div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 22, color: COLORS.paper }}>{leader.badge.toUpperCase()}</div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 10, color: BLOOM_COLOR, letterSpacing: '0.08em' }}>{storyPartner(save).form.toUpperCase()} +1 BOND AP</div>
          </div>
        </div>
      )}
      {report && (report.caught || report.joined) && (
        <MangaPanel><div style={{ fontFamily: FONT_BODY, fontSize: 15, lineHeight: 1.5 }}>
          {(report.caught || report.joined).form} (Lv {(report.caught || report.joined).level}) {(report.caught || report.joined).boxed ? "wants to join, but your party is full. Next, you'll choose who it replaces, or keep it in your PC box." : 'joined your team!'}
        </div></MangaPanel>
      )}
      {report && report.levels.length > 0 && (
        <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 6 }}>
          {report.levels.map(l => {
            const m = save.mons[l.uid];
            const up = l.to > l.from;
            return (
              <div key={l.uid} style={{ background: up ? hexA(COLORS.jade, 0.18) : COLORS.panel, border: `1px solid ${up ? COLORS.jadeBright : COLORS.hairline}`, borderRadius: 4, padding: '7px 10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                  <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 16, color: COLORS.paper }}>{m.form}</span>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 10, color: up ? COLORS.jadeBright : COLORS.ash }}>+{l.xp} XP{up ? ` · LV ${l.from} → ${l.to}` : ` · LV ${l.to}`}</span>
                </div>
                {up && <div style={{ fontFamily: FONT_MONO, fontSize: 9.5, color: BLOOM_COLOR, marginTop: 3 }}>+{2 * (l.to - l.from)} STAT POINTS · +{l.to - l.from} AP</div>}
                <div style={{ marginTop: 5 }}><StoryXpBar m={m} /></div>
              </div>
            );
          })}
        </div>
      )}
      {!blackout && ups.length === 0 && report && report.levels.length === 0 && !report.caught && !report.joined && (
        <div style={{ fontFamily: FONT_BODY, fontSize: 14, color: COLORS.ash }}>You got away safely.</div>
      )}
      {ready.length > 0 && !blackout && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 14, fontFamily: FONT_MONO, fontSize: 10.5, letterSpacing: '0.06em', color: BLOOM_COLOR }}>
          <Glyph kind="up" size={16} color={BLOOM_COLOR} /> TRAINING UP NEXT: {ready.map(m => m.form.toUpperCase()).join(', ')}
        </div>
      )}
      <StoryButton onClick={onDone} style={{ width: '100%', marginTop: 14 }}>{ready.length > 0 && !blackout ? 'TRAIN ▸' : 'CONTINUE →'}</StoryButton>
    </div>
  );
}

// ---- "What? X is evolving!" ----
function StoryEvolvePrompt({ mon, onEvolve, onHold }) {
  const f = STORY_FORMS[mon.form];
  return (
    <div className="min-screen" style={{ maxWidth: 560, margin: '0 auto', padding: '40px 16px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <MangaPanel>
        <div style={{ fontFamily: FONT_MONO, fontSize: 11, letterSpacing: '0.2em', color: BLOOM_COLOR }}>✦ WHAT? ✦</div>
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 32, lineHeight: 1.05, color: COLORS.paper, marginTop: 6 }}>{mon.form.toUpperCase()} IS EVOLVING!</div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 14, color: COLORS.paper, marginTop: 8, lineHeight: 1.5 }}>
          {f.next.length > 1 ? 'It could become one of several Pokémon. Which path will it take?' : `It's ready to become ${f.next[0].name}. You can let it evolve now, or wait and evolve it later from your team screen.`}
        </div>
      </MangaPanel>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 14 }}>
        {f.next.map(n => (
          <button key={n.name} onClick={() => onEvolve(n.name)} style={{ textAlign: 'left', cursor: 'pointer', background: hexA(TYPE_COLORS[n.types[0]], 0.22), border: `2px solid ${glowColor(TYPE_COLORS[n.types[0]])}`, borderRadius: 6, padding: '10px 12px', color: COLORS.paper }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 20 }}>EVOLVE INTO {n.name.toUpperCase()}</span>
              <TypeStamps types={n.types} size={18} />
            </div>
            {n.note && <div style={{ fontFamily: FONT_BODY, fontSize: 12, fontStyle: 'italic', color: COLORS.ash, marginTop: 4 }}>{n.note}</div>}
          </button>
        ))}
        <StoryButton kind="ghost" onClick={onHold}>NOT YET</StoryButton>
      </div>
    </div>
  );
}

// ---- Team: the party, the PC box, potions ----
function StoryTeam({ save, onChange, onClose, startUid = null }) {
  const [focus, setFocus] = useState(startUid);
  const [pc, setPc] = useState(null);
  if (focus && save.mons[focus]) return <StoryMonBuild save={save} uid={focus} onChange={onChange} onBack={() => setFocus(null)} />;
  if (pc) return <StoryPC save={save} onChange={onChange} onDone={() => setPc(null)} startUid={pc.uid} title="SWAP POKÉMON" subtitle="Tap a Pokémon, then one on the other side, and they trade places." doneLabel="BACK TO TEAM" />;
  const move = (uid, dir) => {
    const party = [...save.party];
    const i = party.indexOf(uid), j = i + dir;
    if (j < 0 || j >= party.length) return;
    [party[i], party[j]] = [party[j], party[i]];
    onChange({ ...save, party });
  };
  const toBox = uid => { if (save.party.length > 1) onChange({ ...save, party: save.party.filter(u => u !== uid), box: [...save.box, uid], arrivals: (save.arrivals || []).filter(u => u !== uid) }); };
  const toParty = uid => onChange(storyMoveToParty(save, uid));
  const potion = uid => {
    if (save.items.potion <= 0) return;
    const m = save.mons[uid];
    const max = storyMaxHp(m), hp = storyHp(m);
    if (hp >= max) return;
    onChange(storyUpdateMon({ ...save, items: { ...save.items, potion: save.items.potion - 1 } }, uid, x => ({ ...x, hp: Math.min(max, hp + Math.ceil(max / 2)) })));
  };
  const card = (m, inParty, idx) => {
    const hp = storyHp(m), max = storyMaxHp(m);
    return (
      <div key={m.uid} style={{ background: COLORS.panel, border: `1px solid ${m.partner ? hexA(BLOOM_COLOR, 0.7) : COLORS.hairline}`, borderRadius: 6, padding: '9px 10px' }}>
        <button onClick={() => setFocus(m.uid)} style={{ display: 'block', width: '100%', background: 'none', border: 'none', padding: 0, textAlign: 'left', cursor: 'pointer', color: COLORS.paper }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
            <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 19, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{m.partner ? <span style={{ color: BLOOM_COLOR }}>★ </span> : null}{m.form}</span>
            <span style={{ display: 'flex', gap: 6, alignItems: 'center' }}><TrainDot m={m} /><TypeStamps types={STORY_FORMS[m.form].types} size={16} /></span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_MONO, fontSize: 10, color: COLORS.ash, margin: '3px 0 4px' }}>
            <span>LV {m.level}{inParty && idx === 0 ? ' · LEAD' : ''}{storyCanEvolve(m) ? ' · CAN EVOLVE' : ''}</span><span>{hp}/{max} HP</span>
          </div>
          <HPBar current={hp} max={max} />
          <div style={{ marginTop: 3 }}><StoryXpBar m={m} /></div>
        </button>
        <div style={{ display: 'flex', gap: 6, marginTop: 8, flexWrap: 'wrap' }}>
          {inParty && <MiniBtn onClick={() => move(m.uid, -1)} disabled={idx === 0}>▲ UP</MiniBtn>}
          {inParty && <MiniBtn onClick={() => move(m.uid, 1)} disabled={idx === save.party.length - 1}>▼ DOWN</MiniBtn>}
          <MiniBtn onClick={() => potion(m.uid)} disabled={save.items.potion <= 0 || hp >= max}>POTION</MiniBtn>
          {inParty ? <MiniBtn onClick={() => toBox(m.uid)} disabled={save.party.length <= 1}>TO BOX</MiniBtn>
            : save.party.length < 6 ? <MiniBtn onClick={() => toParty(m.uid)}>TO PARTY</MiniBtn>
              : <MiniBtn onClick={() => setPc({ uid: m.uid })}>⇄ SWAP INTO PARTY</MiniBtn>}
          <MiniBtn onClick={() => setFocus(m.uid)} gold>SKILLS ▸</MiniBtn>
        </div>
      </div>
    );
  };
  return (
    <div className="min-screen" style={{ maxWidth: 560, margin: '0 auto', padding: '14px 16px 28px', boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 30, color: COLORS.paper }}>TEAM</div>
        <StoryButton kind="ghost" onClick={onClose} style={{ padding: '8px 14px', fontSize: 15 }}>BACK TO STORY</StoryButton>
      </div>
      <div style={{ display: 'flex', gap: 12, fontFamily: FONT_MONO, fontSize: 10, color: COLORS.ash, letterSpacing: '0.06em', margin: '4px 0 12px', flexWrap: 'wrap' }}>
        {Object.entries(STORY_ITEM_NAMES).filter(([k]) => !STORY_VITAMINS[k] || save.items[k] > 0).map(([k, n]) => <span key={k} style={STORY_VITAMINS[k] ? { color: BLOOM_COLOR } : undefined}>{n.toUpperCase()} ×{save.items[k] || 0}</span>)}
      </div>
      <StoryLabel color={COLORS.jadeBright} style={{ marginBottom: 6 }}>PARTY · {save.party.length}/6 · THE LEAD BATTLES FIRST</StoryLabel>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>{save.party.map((u, i) => card(save.mons[u], true, i))}</div>
      {save.box.length > 0 && (<>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '18px 0 6px' }}>
          <StoryLabel>PC BOX · {save.box.length}</StoryLabel>
          <MiniBtn onClick={() => setPc({ uid: null })} gold>⇄ SWAP POKÉMON</MiniBtn>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>{save.box.map(u => card(save.mons[u], false))}</div>
      </>)}
    </div>
  );
}
function MiniBtn({ children, onClick, disabled = false, gold = false }) {
  return (
    <button onClick={disabled ? undefined : onClick} disabled={disabled} style={{
      background: gold ? BLOOM_COLOR : 'none', color: gold ? COLORS.ink : COLORS.paper, border: `1px solid ${gold ? BLOOM_COLOR : COLORS.hairline}`, borderRadius: 3,
      padding: '5px 9px', fontFamily: FONT_MONO, fontSize: 10, fontWeight: 600, letterSpacing: '0.06em', cursor: disabled ? 'default' : 'pointer', opacity: disabled ? 0.35 : 1,
    }}>{children}</button>
  );
}

// ---- One Pokémon's training: stat points, moves, and the skill branches ----
function StoryMonBuild({ save, uid, onChange, onBack }) {
  const m = save.mons[uid];
  const [tab, setTab] = useState('skills');
  const [sel, setSel] = useState(null);
  const [styleSlot, setStyleSlot] = useState(null);
  const [teaAsk, setTeaAsk] = useState(false);
  const [evolving, setEvolving] = useState(null);
  const f = STORY_FORMS[m.form];
  const update = next => onChange(storyUpdateMon(save, uid, () => next));
  const ids = storyBranchIds(m);
  const { moves, learned } = storyMovesAndBonus(m);
  const apLeft = storyApLeft(m);
  if (evolving) return <EvolutionOverlay evo={evolving} onDone={() => setEvolving(null)} />;
  const evolveNow = to => {
    const n = f.next.find(x => x.name === to);
    setEvolving({ from: m.form, to, fromTypes: f.types, toTypes: n.types, note: n.note });
    onChange(storyEvolve(save, uid, to));
  };
  return (
    <div className="min-screen" style={{ maxWidth: 560, margin: '0 auto', padding: '14px 16px 40px', boxSizing: 'border-box' }}>
      <button onClick={onBack} style={{ background: 'none', border: 'none', color: COLORS.ash, fontFamily: FONT_MONO, fontSize: 10, letterSpacing: '0.1em', cursor: 'pointer', padding: '4px 0' }}>&larr; TEAM</button>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 8, marginTop: 4 }}>
        <div style={{ minWidth: 0 }}>
          {m.partner && <StoryLabel color={BLOOM_COLOR}>★ {save.name.toUpperCase()}'S PARTNER</StoryLabel>}
          <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 36, lineHeight: 1, color: COLORS.paper }}>{m.form.toUpperCase()}</div>
        </div>
        <TypeStamps types={f.types} size={24} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_MONO, fontSize: 10, color: COLORS.ash, margin: '6px 0 4px' }}>
        <span>LV {m.level}{m.stay ? ' · STAYING AS IT IS (+10% STATS)' : ''}</span><span>{m.xp}/{xpToNext(m.level)} XP</span>
      </div>
      <StoryXpBar m={m} />
      {storyCanEvolve(m) && m.hold && (
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 10 }}>
          {f.next.map(n => <StoryButton key={n.name} kind="gold" onClick={() => evolveNow(n.name)} style={{ flex: 1, padding: '9px 10px', fontSize: 15 }}>EVOLVE → {n.name.toUpperCase()}</StoryButton>)}
        </div>
      )}
      <div role="tablist" style={{ display: 'flex', gap: 6, margin: '14px 0 12px' }}>
        {[['skills', `SKILLS${apLeft > 0 ? ` · ${apLeft} AP` : ''}`], ['stats', 'STATS'], ['moves', 'MOVES']].map(([k, label]) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} style={{ flex: 1, padding: '9px 4px', borderRadius: 4, cursor: 'pointer', fontFamily: FONT_MONO, fontSize: 10.5, fontWeight: 600, letterSpacing: '0.06em', background: tab === k ? COLORS.paper : 'none', color: tab === k ? COLORS.ink : COLORS.paper, border: `1px solid ${tab === k ? COLORS.paper : COLORS.hairline}` }}>{label}</button>
        ))}
      </div>

      {tab === 'skills' && (
        <div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 13, color: COLORS.ash, marginBottom: 10, lineHeight: 1.45 }}>
            Each path runs left to right, two skills per tier. Filled dots are learned; crossed-out ones were given up; pulsing ones can be learned now. Tap a dot to see the skill.
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {ids.map(id => {
              if (id.startsWith('slot:')) {
                const slot = +id.slice(5);
                return (
                  <div key={id} style={{ background: COLORS.panel, border: `2px dashed ${COLORS.hairline}`, borderRadius: 10, padding: 12 }}>
                    {styleSlot === slot
                      ? <StylePicker m={m} slot={slot} onPick={key => { const styles = [...(m.styles || [])]; styles[slot] = key; update({ ...m, styles }); setStyleSlot(null); }} />
                      : <button onClick={() => setStyleSlot(slot)} style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left', color: COLORS.paper }}>
                        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 20 }}>+ NEW FIGHTING STYLE</div>
                        <div style={{ fontFamily: FONT_BODY, fontSize: 12.5, color: COLORS.ash }}>Choose how {m.form} fights.</div>
                      </button>}
                  </div>
                );
              }
              const b = branchById(id);
              const count = (m.nodes || []).filter(x => x.startsWith(`${id}/`)).length;
              const mine = sel && sel.startsWith(`${id}/`);
              const node = mine ? nodeById(sel) : null;
              const check = node ? storyCanLearn(m, id, node.tier, node.opt) : null;
              const learned = node && (m.nodes || []).includes(sel);
              return (
                <div key={id} style={{ background: COLORS.panel, border: `1px solid ${mine ? glowColor(b.color) : COLORS.hairline}`, borderRadius: 10, padding: '10px 12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 19, color: COLORS.paper }}>{b.kind === 'sig' ? '★ ' : ''}{b.name.toUpperCase()}</span>
                    <span style={{ fontFamily: FONT_MONO, fontSize: 10, color: glowColor(b.color) }}>{count}/{b.tiers.length}</span>
                  </div>
                  <BranchTrack m={m} branchId={id} selected={sel} onSelect={x => setSel(sel === x ? null : x)} height={64} />
                  {node && (
                    <div style={{ marginTop: 8 }}>
                      <div style={{ fontFamily: FONT_MONO, fontSize: 9.5, letterSpacing: '0.1em', color: COLORS.ash, marginBottom: 5 }}>{TIER_NAMES[node.tier]} · {TIER_COST[node.tier]} AP · LV {TIER_LEVEL[node.tier]}</div>
                      <SkillChoiceCard n={node} selected={learned} disabled={!learned && !check.ok} reason={learned ? 'LEARNED' : check.ok ? null : check.reason.toUpperCase()} />
                      {check.ok && <StoryButton onClick={() => { update({ ...m, nodes: [...(m.nodes || []), sel] }); setSel(null); }} style={{ width: '100%', marginTop: 8, fontSize: 16 }}>LEARN {node.name.toUpperCase()} · {TIER_COST[node.tier]} AP</StoryButton>}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'stats' && (
        <div>
          <StatTiles m={m} onAdd={storyPointsLeft(m) > 0 ? k => update({ ...m, alloc: { ...m.alloc, [k]: (m.alloc[k] || 0) + 1 } }) : null} />
          {storyPointsLeft(m) > 0 && !storyPointsPending(m) && (
            <div style={{ fontFamily: FONT_MONO, fontSize: 10, letterSpacing: '0.08em', color: BLOOM_COLOR, marginTop: 8 }}>{storyPointsLeft(m)} SAVED POINT{storyPointsLeft(m) === 1 ? '' : 'S'} · TAP A STAT TO SPEND</div>
          )}
          {Object.entries(STORY_VITAMINS).some(([item, k]) => (save.items[item] || 0) > 0 || ((m.vit || {})[k] || 0) > 0) && (
            <div style={{ marginTop: 14 }}>
              <StoryLabel color={BLOOM_COLOR}>VITAMINS · +{VIT_UNITS} FREE TRAINING EACH · UP TO {VIT_MAX} PER STAT</StoryLabel>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginTop: 6 }}>
                {Object.entries(STORY_VITAMINS).map(([item, k]) => {
                  const have = save.items[item] || 0, used = (m.vit || {})[k] || 0;
                  const off = have <= 0 || used >= VIT_MAX;
                  return (
                    <button key={item} onClick={off ? undefined : () => onChange(storyUseVitamin(save, uid, item))} disabled={off} style={{ textAlign: 'left', background: COLORS.panel, border: `1px solid ${off ? COLORS.hairline : BLOOM_COLOR}`, borderRadius: 4, padding: '8px 10px', cursor: off ? 'default' : 'pointer', opacity: have > 0 ? 1 : 0.5 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 15, color: COLORS.paper }}><span>{STORY_ITEM_NAMES[item]}</span><span style={{ color: BLOOM_COLOR }}>×{have}</span></div>
                      <div style={{ fontFamily: FONT_MONO, fontSize: 9, color: STAT_LOOK[k].color, marginTop: 3 }}>+{STAT_LOOK[k].name.toUpperCase()} · {used}/{VIT_MAX} USED{have > 0 && used < VIT_MAX ? ' · TAP TO USE' : ''}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
          <div style={{ fontFamily: FONT_BODY, fontSize: 12.5, color: COLORS.ash, marginTop: 10, lineHeight: 1.45 }}>
            Points trained: {['hp', 'atk', 'def', 'spd'].map(k => `${STAT_LOOK[k].label} ${m.alloc[k] || 0}`).join(' · ')}. New points come with every level and are trained after each battle.
          </div>
          {save.items.tea > 0 && (
            <div style={{ marginTop: 18 }}>
              {teaAsk ? (
                <MangaPanel>
                  <div style={{ fontFamily: FONT_BODY, fontSize: 14, color: COLORS.paper, marginBottom: 10 }}>Drink the Reset Tea? {m.form} forgets every skill and stat point and trains them all again from the start. You have {save.items.tea}.</div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <StoryButton kind="ghost" onClick={() => setTeaAsk(false)} style={{ flex: 1, fontSize: 15 }}>KEEP</StoryButton>
                    <StoryButton kind="gold" onClick={() => { onChange(storyResetTraining(save, uid)); setTeaAsk(false); }} style={{ flex: 2, fontSize: 15 }}>DRINK IT</StoryButton>
                  </div>
                </MangaPanel>
              ) : <StoryButton kind="ghost" onClick={() => setTeaAsk(true)} style={{ width: '100%', fontSize: 14 }}>RESET TEA ×{save.items.tea} · START TRAINING OVER</StoryButton>}
            </div>
          )}
        </div>
      )}

      {tab === 'moves' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[['attack', 'ATTACKS'], ['counter', 'COUNTERS'], ['dodge', 'DODGE-STRIKES']].map(([role, label]) => (
            <div key={role}>
              <StoryLabel style={{ marginBottom: 6 }}>{label} · UP TO {STORY_MOVE_CAP[role]}</StoryLabel>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                {moves[role].map(mv => {
                  const isNew = learned[role].includes(mv);
                  return (
                    <div key={mv} style={{ position: 'relative', background: COLORS.panel, border: `1px solid ${isNew ? BLOOM_COLOR : COLORS.hairline}`, borderRadius: 4, padding: '8px', fontFamily: FONT_BODY, fontWeight: 600, fontSize: 13, color: COLORS.paper }}>
                      {mv}<div style={{ fontFamily: FONT_MONO, fontSize: 9, color: glowColor(TYPE_COLORS[MOVES[mv].type]), marginTop: 3 }}>{MOVES[mv].type.toUpperCase()} · {MOVES[mv].power}</div>
                      <div style={{ position: 'absolute', top: 6, right: 7, fontFamily: FONT_MONO, fontSize: 8, letterSpacing: 0.5, color: isNew ? BLOOM_COLOR : COLORS.ash }}>{isNew ? '★ LEARNED' : 'START'}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
          <div style={{ fontFamily: FONT_BODY, fontSize: 12.5, color: COLORS.ash, lineHeight: 1.5 }}>New moves come from the skill paths (the gold star skills). In Story Mode every Pokémon starts with lighter versions of its usual moves, so each move it learns on a path is stronger than any it started with. Learning a move twice sharpens that type instead (+10% damage).</div>
        </div>
      )}
    </div>
  );
}
function StylePicker({ m, slot, onPick }) {
  const [sel, setSel] = useState(null);
  const taken = (m.styles || []).filter((x, i) => x && i !== slot);
  return (
    <div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 14, color: COLORS.paper, marginBottom: 10, lineHeight: 1.5 }}>Pick a fighting style for this slot. Once it learns its first skill in a style, the slot is set.</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {STYLE_IDS.filter(k => !taken.includes(k)).map(k => {
          const b = STYLE_BRANCHES[k];
          const on = sel === k;
          return (
            <button key={k} onClick={() => setSel(k)} style={{ textAlign: 'left', cursor: 'pointer', borderRadius: 6, padding: '10px 12px', color: COLORS.paper, background: on ? hexA(b.color, 0.28) : COLORS.panel, border: `2px solid ${on ? glowColor(b.color) : COLORS.hairline}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 20 }}>{b.name.toUpperCase()}</div>
              <div style={{ fontFamily: FONT_BODY, fontSize: 12.5, color: COLORS.ash }}>{b.blurb} Peaks at {b.tiers[5].map(n => n.name).join(' or ')}.</div>
            </button>
          );
        })}
      </div>
      {sel && <StoryButton onClick={() => onPick(sel)} style={{ width: '100%', marginTop: 10 }}>CHOOSE {STYLE_BRANCHES[sel].name.toUpperCase()}</StoryButton>}
    </div>
  );
}
// ===================== STORY MODE: TRAINING =====================
// After every battle (and whenever a new Pokémon joins), each Pokémon with stat points or AP to spend
// is trained before the story goes on, one Pokémon and one choice at a time: tap stats to grow them,
// then choose a path to grow and one of its two skills.
const STAT_LOOK = {
  hp: { label: 'HP', name: 'Health', color: '#5FA65A', glyph: 'heart' },
  atk: { label: 'ATK', name: 'Attack', color: '#E0533D', glyph: 'burst' },
  def: { label: 'DEF', name: 'Defense', color: '#4F8FC0', glyph: 'shield' },
  spd: { label: 'SPD', name: 'Speed', color: '#E8C93A', glyph: 'bolt' },
};
const NODE_LOOK = {
  move: { color: BLOOM_COLOR, glyph: 'star', word: 'NEW MOVE' },
  power: { color: '#E0533D', glyph: 'burst', word: 'POWER' },
  guard: { color: '#4F8FC0', glyph: 'shield', word: 'GUARD' },
  heal: { color: '#5FA65A', glyph: 'heart', word: 'RECOVERY' },
  speed: { color: '#E8C93A', glyph: 'bolt', word: 'SPEED' },
  boost: { color: '#9C6BD6', glyph: 'up', word: 'STATS' },
  team: { color: '#7FD1C8', glyph: 'link', word: 'TEAMWORK' },
};
function nodeCategory(n) {
  if (n.move) return 'move';
  const keys = Object.keys(n.perk || {});
  const has = list => keys.some(k => list.includes(k));
  if (has(['secondWind', 'drain'])) return 'heal';
  if (has(['dmgTaken', 'seResist', 'typeResist', 'endure', 'thorns', 'afterimage'])) return 'guard';
  if (has(['dodge']) || (n.perk.stat && n.perk.stat.spd && keys.length === 1) || (n.perk.opener && n.perk.opener.spd && !n.perk.opener.atk)) return 'speed';
  if (has(['synergy', 'newMove', 'xp'])) return 'team';
  if (keys.length === 1 && keys[0] === 'stat') return 'boost';
  return 'power';
}
// Small original glyphs: a heart, a burst, a shield, a lightning bolt, a four-point star, rising
// chevrons and two linked rings.
function Glyph({ kind, size = 18, color = COLORS.paper }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', 'aria-hidden': 'true', style: { flexShrink: 0, display: 'block' } };
  switch (kind) {
    case 'heart': return <svg {...common}><path d="M12 21C5 15 2 11.5 2 8c0-3 2.5-5 5-5 2 0 3.8 1.2 5 3 1.2-1.8 3-3 5-3 2.5 0 5 2 5 5 0 3.5-3 7-10 13z" fill={color} /></svg>;
    case 'burst': return <svg {...common}><path d="M12 1l2.6 6.2L21 5l-2.8 6.1L23 15l-6.6.7L15 22l-3-5.6L9 22l-1.4-6.3L1 15l4.8-3.9L3 5l6.4 2.2z" fill={color} /></svg>;
    case 'shield': return <svg {...common}><path d="M12 2l8 3v6c0 5-3.5 8.5-8 11-4.5-2.5-8-6-8-11V5z" fill={color} /></svg>;
    case 'bolt': return <svg {...common}><path d="M13.5 2L4 14h7l-1.5 8L20 9h-7z" fill={color} /></svg>;
    case 'star': return <svg {...common}><path d="M12 1.5l2.7 7.8 7.8 2.7-7.8 2.7L12 22.5l-2.7-7.8L1.5 12l7.8-2.7z" fill={color} /></svg>;
    case 'up': return <svg {...common}><path d="M5 12l7-7 7 7M5 19l7-7 7 7" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>;
    case 'link': return <svg {...common}><circle cx="8.5" cy="12" r="5" fill="none" stroke={color} strokeWidth="2.6" /><circle cx="15.5" cy="12" r="5" fill="none" stroke={color} strokeWidth="2.6" /></svg>;
    default: return null;
  }
}
function GlyphBadge({ kind, color, size = 34 }) {
  return (
    <span style={{ width: size, height: size, borderRadius: '50%', background: hexA(color, 0.18), border: `2px solid ${color}`, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      <Glyph kind={kind} size={size * 0.55} color={color} />
    </span>
  );
}

// Four big stat tiles. Each tap trains one point into that stat.
function StatTiles({ m, onAdd }) {
  const stats = storyStats(m);
  const left = storyPointsLeft(m);
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
      {['hp', 'atk', 'def', 'spd'].map(k => {
        const look = STAT_LOOK[k];
        const units = (m.alloc || {})[k] || 0;
        const cost = unitCost(units);
        const gain = storyStats({ ...m, alloc: { ...m.alloc, [k]: units + 1 } })[k] - stats[k];
        const can = !!onAdd && cost <= left;
        const max = k === 'hp' ? 360 : 260;
        return (
          <button key={k} onClick={can ? () => onAdd(k) : undefined} disabled={!can} aria-label={`${look.name}: ${stats[k]}. ${can ? `Tap to train, plus ${gain}` : ''}`} style={{
            position: 'relative', textAlign: 'left', padding: '10px 10px 9px', borderRadius: 8, cursor: can ? 'pointer' : 'default', color: COLORS.paper,
            background: can ? `linear-gradient(160deg, ${hexA(look.color, 0.28)}, ${hexA(look.color, 0.06)})` : COLORS.panel,
            border: `2px solid ${can ? look.color : COLORS.hairline}`, opacity: onAdd && !can ? 0.55 : 1,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Glyph kind={look.glyph} size={18} color={look.color} />
              <span style={{ fontFamily: FONT_MONO, fontSize: 11, fontWeight: 700, letterSpacing: '0.1em' }}>{look.name.toUpperCase()}</span>
            </div>
            <div key={stats[k]} className="finish-pop" style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 34, lineHeight: 1, marginTop: 4 }}>{stats[k]}</div>
            <div style={{ height: 6, background: 'rgba(255,255,255,0.08)', borderRadius: 3, overflow: 'hidden', margin: '6px 0 6px' }}>
              <div style={{ width: `${Math.min(100, (100 * stats[k]) / max)}%`, height: '100%', background: look.color, transition: 'width 0.3s ease' }} />
            </div>
            {onAdd && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: FONT_MONO, fontSize: 10, fontWeight: 600 }}>
                <span style={{ color: can ? look.color : COLORS.ash }}>TAP +{gain}</span>
                <span title={`Costs ${cost} point${cost > 1 ? 's' : ''}`} style={{ display: 'flex', gap: 3 }}>
                  {Array.from({ length: cost }, (_, i) => <span key={i} style={{ width: 7, height: 7, borderRadius: '50%', background: can ? COLORS.paper : COLORS.ash }} />)}
                </span>
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}
// Points left as a row of pips.
function PointPips({ n, color = BLOOM_COLOR }) {
  const shown = Math.min(n, 12);
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
      {Array.from({ length: shown }, (_, i) => <span key={i} style={{ width: 10, height: 10, borderRadius: '50%', background: color, boxShadow: `0 0 6px ${hexA(color, 0.6)}` }} />)}
      {n > shown && <span style={{ fontFamily: FONT_MONO, fontSize: 11, fontWeight: 700, color }}>+{n - shown}</span>}
    </span>
  );
}

// A branch drawn as a track: eight tiers left to right, two options each (top and bottom). Learned
// skills are filled in the branch's color and joined by a line; the ones you could learn now pulse;
// options given up for good are crossed out.
function BranchTrack({ m, branchId, selected = null, onSelect = null, highlightTier = null, height = 74 }) {
  const b = branchById(branchId);
  const nodes = m.nodes || [];
  const W = 360, x = i => 20 + i * ((W - 40) / 7), y = o => (o ? 46 : 18);
  const learnedAt = b.tiers.map((_, t) => (nodes.includes(nodeId(branchId, t, 0)) ? 0 : nodes.includes(nodeId(branchId, t, 1)) ? 1 : -1));
  const c = glowColor(b.color);
  return (
    <svg viewBox={`0 0 ${W} 72`} width="100%" height={height} role="group" aria-label={`${b.name} skill track`} style={{ display: 'block', overflow: 'visible' }}>
      <line x1={x(0)} y1={32} x2={x(7)} y2={32} stroke={COLORS.hairline} strokeWidth="2" strokeDasharray="3 5" />
      {highlightTier !== null && <rect x={x(highlightTier) - 17} y={2} width={34} height={60} rx={8} fill={hexA(c, 0.16)} stroke={c} strokeWidth="1.5" />}
      {learnedAt.map((o, t) => (t < 7 && o >= 0 && learnedAt[t + 1] >= 0
        ? <line key={`l${t}`} x1={x(t)} y1={y(o)} x2={x(t + 1)} y2={y(learnedAt[t + 1])} stroke={c} strokeWidth="4" strokeLinecap="round" />
        : null))}
      {b.tiers.map((row, t) => row.map((n, o) => {
        const id = nodeId(branchId, t, o);
        const learned = learnedAt[t] === o;
        const gone = learnedAt[t] >= 0 && !learned;
        const open = !learned && !gone && storyCanLearn(m, branchId, t, o).ok;
        const big = t >= 5;
        const r = big ? 10 : 8;
        const sel = selected === id;
        return (
          <g key={id} role={onSelect ? 'button' : undefined} tabIndex={onSelect ? 0 : undefined} aria-label={`${n.name}: ${learned ? 'learned' : gone ? 'other path chosen' : open ? 'can learn now' : 'not yet'}`}
            onClick={onSelect ? () => onSelect(id) : undefined} onKeyDown={onSelect ? e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(id); } } : undefined}
            style={{ cursor: onSelect ? 'pointer' : 'default' }}>
            {onSelect && <circle cx={x(t)} cy={y(o)} r={r + 9} fill="transparent" />}
            {open && <circle className="node-pulse" cx={x(t)} cy={y(o)} r={r + 5} fill="none" stroke={COLORS.jadeBright} strokeWidth="2" />}
            <circle cx={x(t)} cy={y(o)} r={r} fill={learned ? c : gone ? 'transparent' : COLORS.panel}
              stroke={sel ? COLORS.paper : learned ? c : open ? COLORS.jadeBright : gone ? COLORS.hairline : COLORS.ash} strokeWidth={sel ? 3 : 2} opacity={gone ? 0.6 : 1} />
            {gone && <line x1={x(t) - r * 0.7} y1={y(o) - r * 0.7} x2={x(t) + r * 0.7} y2={y(o) + r * 0.7} stroke={COLORS.ash} strokeWidth="2" />}
            {learned && <path d={`M${x(t) - 4} ${y(o)} l3 3 l5 -6`} fill="none" stroke={COLORS.ink} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />}
          </g>
        );
      }))}
      {b.tiers.map((_, t) => (
        <text key={`t${t}`} x={x(t)} y={70} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="600" fill={t >= 5 ? BLOOM_COLOR : COLORS.ash}>
          {['1', '2', '3', '4', '5', '★', '◆', '✦'][t]}
        </text>
      ))}
    </svg>
  );
}

// One skill as a big card, for the either/or choice.
function SkillChoiceCard({ n, selected, onClick, disabled = false, reason = null }) {
  const cat = nodeCategory(n);
  const look = NODE_LOOK[cat];
  const lines = describeNode(n);
  return (
    <button onClick={disabled ? undefined : onClick} disabled={disabled} aria-pressed={selected} style={{
      width: '100%', textAlign: 'left', display: 'flex', gap: 10, alignItems: 'flex-start', padding: '12px', borderRadius: 10, cursor: disabled ? 'default' : 'pointer', color: COLORS.paper,
      background: selected ? `linear-gradient(160deg, ${hexA(look.color, 0.35)}, ${hexA(look.color, 0.08)})` : COLORS.panel,
      border: `${selected ? 3 : 2}px solid ${selected ? look.color : disabled ? COLORS.hairline : hexA(look.color, 0.55)}`, opacity: disabled ? 0.45 : 1,
      boxShadow: selected ? `0 0 18px ${hexA(look.color, 0.35)}` : 'none',
    }}>
      <GlyphBadge kind={look.glyph} color={look.color} size={40} />
      <div style={{ minWidth: 0, flex: 1 }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 9.5, fontWeight: 700, letterSpacing: '0.14em', color: look.color }}>{look.word}</div>
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 22, lineHeight: 1.05, marginTop: 2 }}>{n.name}</div>
        <div style={{ marginTop: 5, display: 'flex', flexDirection: 'column', gap: 2 }}>
          {lines.map((l, i) => <div key={i} style={{ fontFamily: FONT_BODY, fontSize: 13, lineHeight: 1.35, color: n.move && i === 0 ? glowColor(TYPE_COLORS[MOVES[n.move.name].type]) : COLORS.paper, fontWeight: n.move && i === 0 ? 600 : 400 }}>{l}</div>)}
        </div>
        {reason && <div style={{ fontFamily: FONT_MONO, fontSize: 9.5, color: COLORS.ash, marginTop: 6 }}>{reason}</div>}
      </div>
      {selected && <span style={{ fontSize: 20, color: look.color }}>&#10003;</span>}
    </button>
  );
}
function OrDivider() {
  return (
    <div aria-hidden="true" style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '6px 0' }}>
      <span style={{ flex: 1, height: 2, background: COLORS.hairline }} />
      <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontStyle: 'italic', fontSize: 22, color: COLORS.paper, transform: 'skewX(-8deg)' }}>OR</span>
      <span style={{ flex: 1, height: 2, background: COLORS.hairline }} />
    </div>
  );
}
// What a branch offers next, in words: the tier it's on and its two options, or why it's waiting.
function branchNext(m, branchId) {
  const b = branchById(branchId);
  const nodes = m.nodes || [];
  const tier = b.tiers.findIndex((_, t) => !nodes.includes(nodeId(branchId, t, 0)) && !nodes.includes(nodeId(branchId, t, 1)));
  if (tier < 0) return { done: true };
  const check = [0, 1].map(o => storyCanLearn(m, branchId, tier, o));
  const ok = check.some(c => c.ok);
  let why = null;
  if (!ok) why = m.level < TIER_LEVEL[tier] ? `Opens at level ${TIER_LEVEL[tier]}` : `Needs ${TIER_COST[tier]} AP. Save up for it`;
  return { tier, ok, why, pair: b.tiers[tier] };
}

function StoryTraining({ save, onChange, onDone }) {
  const queue = storyTrainingQueue(save);
  const totalRef = useRef(queue.length);
  const [uid, setUid] = useState(queue[0] || null);
  const [doneCount, setDoneCount] = useState(0);
  const [history, setHistory] = useState([]);
  const [mode, setMode] = useState({ step: null });
  const [flash, setFlash] = useState(null);
  useEffect(() => { if (!uid && !queue.length) onDone(); });
  useEffect(() => { if (!flash) return undefined; const t = setTimeout(() => setFlash(null), 1100); return () => clearTimeout(t); }, [flash]);
  const m = uid ? save.mons[uid] : null;
  if (!m) return null;
  const f = STORY_FORMS[m.form];
  const update = next => onChange(storyUpdateMon(save, uid, () => next));
  const pts = storyPointsPending(m);
  const ap = storyApPending(m);
  const step = pts ? 'stats' : ap ? 'skills' : 'done';
  const sub = mode.step === step ? mode : { step };
  const nextMon = () => {
    setDoneCount(n => n + 1); setHistory([]); setMode({ step: null });
    const rest = storyTrainingQueue(save).filter(u => u !== uid);
    if (rest.length) setUid(rest[0]); else { setUid(null); onDone(); }
  };
  const learn = id => {
    const n = nodeById(id);
    update({ ...m, nodes: [...(m.nodes || []), id] });
    setFlash({ name: n.name, color: NODE_LOOK[nodeCategory(n)].color });
    setMode({ step: 'skills' });
  };
  const header = (
    <div style={{ flexShrink: 0 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <StoryLabel color={BLOOM_COLOR}>TRAINING · {Math.min(doneCount + 1, Math.max(totalRef.current, doneCount + 1))} OF {Math.max(totalRef.current, doneCount + 1)}</StoryLabel>
        <div style={{ display: 'flex', gap: 6 }}>
          {[['stats', '1 STATS'], ['skills', '2 SKILLS']].map(([k, label]) => (
            <span key={k} style={{ fontFamily: FONT_MONO, fontSize: 9.5, fontWeight: 700, letterSpacing: '0.08em', padding: '3px 8px', borderRadius: 10, background: step === k ? COLORS.paper : 'transparent', color: step === k ? COLORS.ink : COLORS.ash, border: `1px solid ${step === k ? COLORS.paper : COLORS.hairline}` }}>{label}</span>
          ))}
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 6 }}>
        <div style={{ minWidth: 0 }}>
          {m.partner && <StoryLabel color={BLOOM_COLOR}>★ {save.name.toUpperCase()}'S PARTNER</StoryLabel>}
          <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 34, lineHeight: 1, color: COLORS.paper }}>{m.form.toUpperCase()}</div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 10, color: COLORS.ash, marginTop: 3 }}>LEVEL {m.level}</div>
        </div>
        <TypeStamps types={f.types} size={26} />
      </div>
    </div>
  );
  const wrap = (body, footer) => (
    <div className="screen-fit" style={{ maxWidth: 560, margin: '0 auto', padding: '12px 16px', paddingBottom: 'max(12px, env(safe-area-inset-bottom))', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 12, position: 'relative', zIndex: 1 }}>
      {header}
      <div style={{ flex: 1, minHeight: 0, overflowY: 'auto' }}>{body}</div>
      {footer && <div style={{ flexShrink: 0 }}>{footer}</div>}
      {flash && (
        <div role="status" style={{ position: 'fixed', inset: 0, zIndex: 56, pointerEvents: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="callout-stamp" style={{ textAlign: 'center', transform: 'rotate(-7deg)' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontStyle: 'italic', fontSize: 56, lineHeight: 0.95, color: flash.color, WebkitTextStroke: `2px ${COLORS.ink}`, textShadow: `5px 5px 0 ${COLORS.ink}` }}>LEARNED!</div>
            <div style={{ display: 'inline-block', marginTop: 10, fontFamily: FONT_MONO, fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', color: COLORS.ink, background: flash.color, padding: '3px 10px' }}>{flash.name.toUpperCase()}</div>
          </div>
        </div>
      )}
    </div>
  );

  // ---- Step 1: stats ----
  if (step === 'stats') {
    const left = storyPointsLeft(m);
    const add = k => { setHistory(h => [...h, m.alloc]); update({ ...m, alloc: { ...m.alloc, [k]: (m.alloc[k] || 0) + 1 } }); };
    const plan = p => { setHistory(h => [...h, m.alloc]); update(storyAutoAllocate(m, p.w)); };
    const undo = () => { const prev = history[history.length - 1]; setHistory(h => h.slice(0, -1)); update({ ...m, alloc: prev }); };
    const short = storyPointsShort(m);
    const shortNames = short.map(k => STAT_LOOK[k].name).join(' and ');
    return wrap(
      <div>
        <MangaPanel>
          <div style={{ fontFamily: FONT_BODY, fontSize: 15, lineHeight: 1.45 }}><b>{m.form}</b> has stat points to train. Tap a stat to make it stronger.</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
            <PointPips n={left} /><span style={{ fontFamily: FONT_MONO, fontSize: 10, color: COLORS.ash }}>{left} POINT{left === 1 ? '' : 'S'} LEFT</span>
          </div>
          {short.length > 0 && (
            <div style={{ fontFamily: FONT_BODY, fontSize: 13, lineHeight: 1.45, color: BLOOM_COLOR, marginTop: 8 }}>
              {shortNames} cost{short.length === 1 ? 's' : ''} {unitCost((m.alloc || {})[short[0]] || 0)} a point now. Spend {left === 1 ? 'this one' : 'these'} on another stat, or save {left === 1 ? 'it' : 'them'} to add to the points from its next level.
            </div>
          )}
        </MangaPanel>
        {left > 6 && (
          <div style={{ marginTop: 12 }}>
            <StoryLabel style={{ marginBottom: 6 }}>OR SPEND THEM ALL WITH A PLAN</StoryLabel>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
              {STAT_PLANS.map(p => (
                <button key={p.id} onClick={() => plan(p)} style={{ textAlign: 'left', padding: '8px 10px', borderRadius: 6, cursor: 'pointer', background: COLORS.panel, border: `1px solid ${COLORS.hairline}`, color: COLORS.paper }}>
                  <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 16 }}>{p.name}</div>
                  <div style={{ fontFamily: FONT_BODY, fontSize: 11, color: COLORS.ash }}>{p.blurb}</div>
                </button>
              ))}
            </div>
          </div>
        )}
        <div style={{ marginTop: 12 }}><StatTiles m={m} onAdd={add} /></div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 12, color: COLORS.ash, marginTop: 10, lineHeight: 1.45 }}>The dots on each stat show its cost: training one stat past 16 points costs 2, and past 32 costs 3.</div>
      </div>,
      <div style={{ display: 'flex', gap: 8 }}>
        <StoryButton kind="ghost" onClick={undo} disabled={!history.length} style={{ flex: 1 }}>UNDO</StoryButton>
        {short.length > 0
          ? <StoryButton kind="gold" onClick={() => { setHistory([]); update({ ...m, ptsSaved: storyPointsTotal(m.level) }); }} style={{ flex: 2, fontSize: 15 }}>SAVE {left} FOR {short.length === 1 ? STAT_LOOK[short[0]].name.toUpperCase() : 'LATER'} ▸</StoryButton>
          : <StoryButton disabled style={{ flex: 2, fontSize: 15 }}>{left} POINT{left === 1 ? '' : 'S'} TO GO</StoryButton>}
      </div>,
    );
  }

  // ---- Step 2: skills ----
  if (step === 'skills') {
    const apLeft = storyApLeft(m);
    const ids = storyBranchIds(m);
    if (sub.pick) {
      const [branchId, tier] = sub.pick;
      const b = branchById(branchId);
      const pair = b.tiers[tier];
      const chosen = sub.sel !== undefined ? sub.sel : null;
      return wrap(
        <div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 10, letterSpacing: '0.1em', color: glowColor(b.color) }}>{b.name.toUpperCase()} · {TIER_NAMES[tier]} · {TIER_COST[tier]} AP</div>
          <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 26, color: COLORS.paper, margin: '2px 0 6px' }}>PICK ONE</div>
          <BranchTrack m={m} branchId={branchId} highlightTier={tier} height={60} />
          <div style={{ marginTop: 10 }}>
            {pair.map((n, o) => {
              const check = storyCanLearn(m, branchId, tier, o);
              return (
                <div key={o}>
                  {o === 1 && <OrDivider />}
                  <SkillChoiceCard n={n} selected={chosen === o} disabled={!check.ok} reason={!check.ok ? check.reason : null} onClick={() => setMode({ step: 'skills', pick: sub.pick, sel: o })} />
                </div>
              );
            })}
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 12.5, color: COLORS.ash, marginTop: 10, lineHeight: 1.45 }}>You can only ever have one of these two. The other one is gone for good (unless {m.form} drinks a Reset Tea).</div>
        </div>,
        <div style={{ display: 'flex', gap: 8 }}>
          <StoryButton kind="ghost" onClick={() => setMode({ step: 'skills' })} style={{ flex: 1 }}>BACK</StoryButton>
          <StoryButton onClick={() => learn(nodeId(branchId, tier, chosen))} disabled={chosen === null} style={{ flex: 2 }}>
            {chosen === null ? 'TAP ONE TO CHOOSE' : `LEARN ${pair[chosen].name.toUpperCase()}`}
          </StoryButton>
        </div>,
      );
    }
    if (sub.style !== undefined) {
      const taken = (m.styles || []).filter(Boolean);
      const rec = storyRecommendedStyle(m);
      return wrap(
        <div>
          <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 26, color: COLORS.paper, marginBottom: 4 }}>HOW DOES {m.form.toUpperCase()} FIGHT?</div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 13.5, color: COLORS.ash, marginBottom: 10 }}>Pick a fighting style. Its skills open up as a new path.</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {STYLE_IDS.filter(k => !taken.includes(k)).map(k => {
              const st = STYLE_BRANCHES[k];
              const glyph = { striker: 'burst', guardian: 'shield', speedster: 'bolt', tactician: 'link' }[k];
              return (
                <button key={k} onClick={() => { const styles = [...(m.styles || [])]; styles[sub.style] = k; update({ ...m, styles }); setMode({ step: 'skills', pick: [`style:${k}`, 0] }); }} style={{
                  display: 'flex', gap: 10, alignItems: 'center', textAlign: 'left', padding: '10px 12px', borderRadius: 10, cursor: 'pointer', color: COLORS.paper,
                  background: `linear-gradient(160deg, ${hexA(st.color, 0.25)}, ${hexA(st.color, 0.05)})`, border: `2px solid ${hexA(st.color, k === rec ? 1 : 0.5)}`,
                }}>
                  <GlyphBadge kind={glyph} color={st.color} size={40} />
                  <div>
                    <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 22, lineHeight: 1 }}>{st.name.toUpperCase()}{k === rec && <span style={{ fontFamily: FONT_MONO, fontSize: 9, fontWeight: 700, color: BLOOM_COLOR, marginLeft: 8, verticalAlign: 'middle' }}>GOOD FIT</span>}</div>
                    <div style={{ fontFamily: FONT_BODY, fontSize: 12.5, color: COLORS.ash, marginTop: 3 }}>{st.blurb} Peaks at {st.tiers[5][0].name} or {st.tiers[5][1].name}.</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>,
        <StoryButton kind="ghost" onClick={() => setMode({ step: 'skills' })} style={{ width: '100%' }}>BACK</StoryButton>,
      );
    }
    // Choose a path.
    return wrap(
      <div>
        <MangaPanel>
          <div style={{ fontFamily: FONT_BODY, fontSize: 15, lineHeight: 1.45 }}><b>{m.form}</b> can learn a new skill. Which path should it grow?</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
            <PointPips n={apLeft} color={COLORS.jadeBright} /><span style={{ fontFamily: FONT_MONO, fontSize: 10, color: COLORS.ash }}>{apLeft} AP</span>
          </div>
        </MangaPanel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 12 }}>
          {ids.map(id => {
            if (id.startsWith('slot:')) {
              const ok = apLeft >= TIER_COST[0];
              return (
                <button key={id} onClick={ok ? () => setMode({ step: 'skills', style: +id.slice(5) }) : undefined} disabled={!ok} style={{ textAlign: 'left', padding: '12px', borderRadius: 10, cursor: ok ? 'pointer' : 'default', background: COLORS.panel, border: `2px dashed ${ok ? COLORS.jadeBright : COLORS.hairline}`, color: COLORS.paper }}>
                  <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 20 }}>+ NEW FIGHTING STYLE</div>
                  <div style={{ fontFamily: FONT_BODY, fontSize: 12.5, color: COLORS.ash, marginTop: 2 }}>Striker, Guardian, Speedster or Tactician: pick how {m.form} fights.</div>
                </button>
              );
            }
            const b = branchById(id);
            const nx = branchNext(m, id);
            const count = (m.nodes || []).filter(x => x.startsWith(`${id}/`)).length;
            const c = glowColor(b.color);
            return (
              <button key={id} onClick={nx.ok ? () => setMode({ step: 'skills', pick: [id, nx.tier] }) : undefined} disabled={!nx.ok} style={{
                textAlign: 'left', padding: '10px 12px 8px', borderRadius: 10, cursor: nx.ok ? 'pointer' : 'default', color: COLORS.paper,
                background: nx.ok ? `linear-gradient(160deg, ${hexA(b.color, 0.22)}, ${hexA(b.color, 0.04)})` : COLORS.panel, border: `2px solid ${nx.ok ? c : COLORS.hairline}`, opacity: nx.ok ? 1 : 0.6,
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                  <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 20 }}>{b.kind === 'sig' ? '★ ' : ''}{b.name.toUpperCase()}</span>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 10, color: c }}>{count}/{b.tiers.length}</span>
                </div>
                <BranchTrack m={m} branchId={id} height={54} highlightTier={nx.done ? null : nx.tier} />
                <div style={{ fontFamily: FONT_MONO, fontSize: 10, letterSpacing: '0.04em', color: nx.ok ? COLORS.paper : COLORS.ash, marginTop: 2 }}>
                  {nx.done ? 'PATH COMPLETE' : nx.ok ? `NEXT · ${TIER_NAMES[nx.tier]} · ${TIER_COST[nx.tier]} AP: ${nx.pair[0].name.toUpperCase()} OR ${nx.pair[1].name.toUpperCase()}` : nx.why.toUpperCase()}
                </div>
              </button>
            );
          })}
        </div>
      </div>,
      <div style={{ display: 'flex', gap: 8 }}>
        <StoryButton kind="ghost" onClick={() => update({ ...m, apSaved: storyApTotal(m) })} style={{ flex: 1, fontSize: 14 }}>SAVE {apLeft} AP</StoryButton>
        {apLeft >= 6 && <StoryButton kind="gold" onClick={() => update(storyAutoLearn(m))} style={{ flex: 1, fontSize: 14 }}>AUTO-LEARN</StoryButton>}
      </div>,
    );
  }

  // ---- Done with this Pokémon ----
  const stats = storyStats(m);
  if (flash) return wrap(null, null);
  return wrap(
    <div>
      <div data-texture="result" style={{ position: 'relative', overflow: 'hidden', padding: '16px 10px', textAlign: 'center', borderStyle: 'solid', borderWidth: 6, borderImage: `url("${BRUSH_FRAME}") 20 stretch`, background: `${FOCUS_LINES}, ${hexA(COLORS.jade, 0.28)}`, backgroundClip: 'padding-box' }}>
        <Screentone fade="to top" reach={80} alpha={0.16} />
        <div style={{ position: 'relative', fontFamily: FONT_DISPLAY, fontWeight: 900, fontStyle: 'italic', fontSize: 34, lineHeight: 1, color: COLORS.paper, WebkitTextStroke: `1.5px ${FX_INK}`, textShadow: `3px 3px 0 ${FX_INK}` }}>TRAINED!</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6, marginTop: 12 }}>
        {['hp', 'atk', 'def', 'spd'].map(k => (
          <div key={k} style={{ background: COLORS.panel, border: `1px solid ${COLORS.hairline}`, borderRadius: 6, padding: '8px 6px', textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center' }}><Glyph kind={STAT_LOOK[k].glyph} size={16} color={STAT_LOOK[k].color} /></div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 22, color: COLORS.paper }}>{stats[k]}</div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 9, color: COLORS.ash }}>{STAT_LOOK[k].label}</div>
          </div>
        ))}
      </div>
      {storyApLeft(m) > 0 && <div style={{ fontFamily: FONT_BODY, fontSize: 13, color: COLORS.ash, marginTop: 10 }}>{storyApLeft(m)} AP saved for later. You can spend it any time from the team screen.</div>}
    </div>,
    <StoryButton onClick={nextMon} style={{ width: '100%', fontSize: 20 }}>{storyTrainingQueue(save).filter(u => u !== uid).length ? 'NEXT POKÉMON ▸' : 'BACK TO THE STORY ▸'}</StoryButton>,
  );
}

// ---- The PC: swap Pokémon between the party and the box ----
// Tap a Pokémon on one side, then one on the other side, and they trade places. Used when a new
// Pokémon arrives to a full party, at every Pokémon Center, and from the team screen.
function PCCard({ m, state, onClick, tag = null }) {
  const f = STORY_FORMS[m.form];
  const hp = storyHp(m), max = storyMaxHp(m);
  const c = TYPE_COLORS[f.types[0]];
  const sel = state === 'selected', target = state === 'target';
  return (
    <button onClick={onClick} aria-pressed={sel} aria-label={`${m.form}, level ${m.level}${sel ? ', selected' : target ? ', tap to swap' : ''}`} style={{
      width: '100%', textAlign: 'left', padding: '7px 10px', borderRadius: 8, cursor: 'pointer', color: COLORS.paper, position: 'relative',
      background: sel ? `linear-gradient(160deg, ${hexA(BLOOM_COLOR, 0.3)}, ${hexA(BLOOM_COLOR, 0.06)})` : COLORS.panel,
      border: `2px ${target ? 'dashed' : 'solid'} ${sel ? BLOOM_COLOR : target ? COLORS.jadeBright : m.partner ? hexA(BLOOM_COLOR, 0.5) : COLORS.hairline}`,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
        <span style={{ display: 'flex', alignItems: 'baseline', gap: 7, minWidth: 0 }}>
          {tag && <span style={{ fontFamily: FONT_MONO, fontSize: 9, fontWeight: 700, color: COLORS.ink, background: BLOOM_COLOR, borderRadius: 8, padding: '1px 6px', alignSelf: 'center' }}>{tag}</span>}
          <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 18, lineHeight: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{m.partner ? <span style={{ color: BLOOM_COLOR }}>★ </span> : null}{m.form}</span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 9.5, color: COLORS.ash, flexShrink: 0 }}>LV {m.level}</span>
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {target && <span style={{ fontFamily: FONT_MONO, fontSize: 9, fontWeight: 700, color: COLORS.jadeBright }}>⇄ SWAP</span>}
          <TypeStamps types={f.types} size={16} />
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 5 }}>
        <div style={{ flex: 1 }}><HPBar current={hp} max={max} /></div>
        <span style={{ fontFamily: FONT_MONO, fontSize: 9, color: COLORS.ash, flexShrink: 0 }}>{hp}/{max}</span>
      </div>
      <span aria-hidden="true" style={{ position: 'absolute', left: 0, top: 6, bottom: 6, width: 3, borderRadius: 2, background: c }} />
    </button>
  );
}
function StoryPC({ save, onChange, onDone, newUid = null, startUid = null, title, subtitle, doneLabel = 'DONE ▸' }) {
  const [sel, setSel] = useState(newUid ? { side: 'box', uid: newUid } : startUid ? { side: save.box.includes(startUid) ? 'box' : 'party', uid: startUid } : null);
  const [toast, setToast] = useState(null);
  useEffect(() => { if (!toast) return undefined; const t = setTimeout(() => setToast(null), 2200); return () => clearTimeout(t); }, [toast]);
  const doSwap = (boxUid, partyUid) => {
    onChange(storySwap(save, boxUid, partyUid));
    setSel(null);
    setToast(`${save.mons[boxUid].form} joined the party. ${save.mons[partyUid].form} went to the PC box.`);
    if (newUid) onDone();
  };
  const doAdd = boxUid => {
    onChange(storyMoveToParty(save, boxUid));
    setSel(null);
    setToast(`${save.mons[boxUid].form} joined the party.`);
    if (newUid) onDone();
  };
  const tapParty = uid => {
    if (sel && sel.side === 'box') { doSwap(sel.uid, uid); return; }
    setSel(sel && sel.uid === uid ? null : { side: 'party', uid });
  };
  const tapBox = uid => {
    if (newUid && uid !== newUid) return;
    if (sel && sel.side === 'party') { doSwap(uid, sel.uid); return; }
    setSel(sel && sel.uid === uid ? null : { side: 'box', uid });
  };
  const fresh = newUid ? save.mons[newUid] : null;
  const boxList = newUid ? [newUid] : save.box;
  const hint = !sel ? 'Tap a Pokémon to move it.'
    : sel.side === 'box' ? `Now tap a party Pokémon to swap with ${save.mons[sel.uid].form}${save.party.length < 6 ? ', or tap the empty slot' : ''}.`
      : `Now tap a Pokémon in the PC box to swap with ${save.mons[sel.uid].form}.`;
  return (
    <div className="screen-fit" style={{ maxWidth: 560, margin: '0 auto', padding: '12px 16px', paddingBottom: 'max(12px, env(safe-area-inset-bottom))', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 10, position: 'relative', zIndex: 1 }}>
      <div style={{ flexShrink: 0 }}>
        <div data-texture="result" style={{ position: 'relative', overflow: 'hidden', padding: '12px', borderStyle: 'solid', borderWidth: 6, borderImage: `url("${BRUSH_FRAME}") 20 stretch`, background: `${FOCUS_LINES}, ${hexA(fresh ? BLOOM_COLOR : '#4F8FC0', 0.28)}`, backgroundClip: 'padding-box' }}>
          <Screentone fade="to top" reach={70} alpha={0.14} />
          <div style={{ position: 'relative', fontFamily: FONT_DISPLAY, fontWeight: 900, fontStyle: 'italic', fontSize: title.length > 14 ? 25 : 30, lineHeight: 1, color: COLORS.paper, WebkitTextStroke: `1.2px ${FX_INK}`, textShadow: `3px 3px 0 ${FX_INK}` }}>{title}</div>
          <div style={{ position: 'relative', fontFamily: FONT_BODY, fontSize: 13.5, color: COLORS.paper, marginTop: 6, lineHeight: 1.4 }}>{subtitle}</div>
        </div>
        <div aria-live="polite" style={{ fontFamily: FONT_MONO, fontSize: 10.5, letterSpacing: '0.04em', color: toast ? COLORS.jadeBright : sel ? BLOOM_COLOR : COLORS.ash, marginTop: 8, minHeight: 14 }}>{toast || hint.toUpperCase()}</div>
      </div>
      <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 6 }}>
        {fresh && (<>
        <StoryLabel color={BLOOM_COLOR}>{fresh ? 'NEW ARRIVAL' : `PC BOX · ${save.box.length}`}</StoryLabel>
        {boxList.length === 0 && <div style={{ fontFamily: FONT_BODY, fontSize: 13, color: COLORS.ash }}>Your PC box is empty.</div>}
        {boxList.map(uid => (
          <PCCard key={uid} m={save.mons[uid]} onClick={() => tapBox(uid)} tag={uid === newUid ? 'NEW' : null}
            state={sel && sel.uid === uid ? 'selected' : sel && sel.side === 'party' ? 'target' : null} />
        ))}
        </>)}
        <StoryLabel color={COLORS.jadeBright} style={{ marginTop: fresh ? 10 : 0 }}>PARTY · {save.party.length}/6</StoryLabel>
        {save.party.map(uid => (
          <PCCard key={uid} m={save.mons[uid]} onClick={() => tapParty(uid)}
            state={sel && sel.uid === uid ? 'selected' : sel && sel.side === 'box' ? 'target' : null} />
        ))}
        {save.party.length < 6 && (
          <button onClick={sel && sel.side === 'box' ? () => doAdd(sel.uid) : undefined} disabled={!(sel && sel.side === 'box')} style={{
            padding: '12px', borderRadius: 8, border: `2px dashed ${sel && sel.side === 'box' ? COLORS.jadeBright : COLORS.hairline}`, background: 'none',
            color: sel && sel.side === 'box' ? COLORS.jadeBright : COLORS.ash, fontFamily: FONT_MONO, fontSize: 10.5, fontWeight: 700, letterSpacing: '0.08em', cursor: sel && sel.side === 'box' ? 'pointer' : 'default',
          }}>+ EMPTY SLOT{sel && sel.side === 'box' ? ` · ADD ${save.mons[sel.uid].form.toUpperCase()}` : ''}</button>
        )}
        {!fresh && (<>
        <StoryLabel style={{ marginTop: 10 }}>{fresh ? 'NEW ARRIVAL' : `PC BOX · ${save.box.length}`}</StoryLabel>
        {boxList.length === 0 && <div style={{ fontFamily: FONT_BODY, fontSize: 13, color: COLORS.ash }}>Your PC box is empty.</div>}
        {boxList.map(uid => (
          <PCCard key={uid} m={save.mons[uid]} onClick={() => tapBox(uid)} tag={uid === newUid ? 'NEW' : null}
            state={sel && sel.uid === uid ? 'selected' : sel && sel.side === 'party' ? 'target' : null} />
        ))}
        </>)}
      </div>
      <div style={{ flexShrink: 0 }}>
        {fresh
          ? <StoryButton kind="ghost" onClick={() => onChange(storyKeepInBox(save, newUid))} style={{ width: '100%', fontSize: 15 }}>KEEP {fresh.form.toUpperCase()} IN THE PC BOX</StoryButton>
          : <StoryButton onClick={onDone} style={{ width: '100%' }}>{doneLabel}</StoryButton>}
      </div>
    </div>
  );
}

// ---- "Who will you send out?" ----
// Before every story battle the trainer picks who goes first (two Pokémon for a Hoenn double battle),
// seeing what they're up against and how each Pokémon matches up with it.
function StoryLeadPicker({ save, enc, leader, doubles, canBack, onGo, onBack }) {
  const party = storyMonsIn(save, save.party);
  const alive = party.filter(m => storyHp(m) > 0);
  const need = Math.min(doubles ? 2 : 1, alive.length);
  const [picked, setPicked] = useState([]);
  const foes = enc.roster.slice(0, doubles ? 2 : 1);
  const wild = enc.kind === 'wild';
  const grit = storyGrit(save, enc);
  const foeNames = foes.map(f => f.name).join(' & ');
  const tap = uid => {
    if (picked.includes(uid)) { setPicked(picked.filter(u => u !== uid)); return; }
    const next = [...picked, uid].slice(-need);
    if (next.length === need && need === 1) { onGo(next); return; }
    setPicked(next);
  };
  return (
    <div className="screen-fit" style={{ maxWidth: 560, margin: '0 auto', padding: '12px 16px', paddingBottom: 'max(12px, env(safe-area-inset-bottom))', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 10, position: 'relative', zIndex: 1 }}>
      <div style={{ flexShrink: 0 }}>
        <div data-texture="result" style={{ position: 'relative', overflow: 'hidden', padding: '12px 12px 11px', borderStyle: 'solid', borderWidth: 6, borderImage: `url("${BRUSH_FRAME}") 20 stretch`, background: `${FOCUS_LINES}, ${hexA(leader.color || COLORS.jade, 0.3)}`, backgroundClip: 'padding-box' }}>
          <Screentone fade="to top" reach={70} alpha={0.14} />
          <div style={{ position: 'relative', fontFamily: FONT_MONO, fontSize: 10, letterSpacing: '0.16em', color: COLORS.paper }}>
            {wild ? (enc.roster.length > 1 ? 'A WILD PACK APPEARS!' : 'A WILD POKÉMON APPEARS!') : `${leader.name.toUpperCase()} SENDS OUT`}
            {grit > 0 && <span style={{ marginLeft: 8, padding: '1px 7px', borderRadius: 9, background: BLOOM_COLOR, color: COLORS.ink, fontWeight: 700, letterSpacing: '0.08em' }}>REMATCH · GRIT +{grit}%</span>}
          </div>
          {foes.map((f, i) => (
            <div key={i} style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginTop: 4 }}>
              <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontStyle: 'italic', fontSize: 30, lineHeight: 1, color: COLORS.paper, textShadow: `2px 2px 0 ${FX_INK}` }}>
                {f.name.toUpperCase()} <span style={{ fontFamily: FONT_MONO, fontStyle: 'normal', fontWeight: 600, fontSize: 12 }}>LV {f.level}</span>
              </span>
              <TypeStamps types={f.types} size={22} />
            </div>
          ))}
          {!wild && enc.roster.length > foes.length && <div style={{ position: 'relative', fontFamily: FONT_MONO, fontSize: 9.5, color: COLORS.paper, opacity: 0.8, marginTop: 4 }}>+{enc.roster.length - foes.length} MORE WAITING</div>}
        </div>
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 26, color: COLORS.paper, marginTop: 10, lineHeight: 1 }}>
          {need === 2 ? 'WHICH TWO GO FIRST?' : 'WHO WILL YOU SEND OUT?'}
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 12.5, color: COLORS.ash, marginTop: 3 }}>
          {need === 2 ? 'Tap two Pokémon to lead the double battle together.' : 'Tap a Pokémon to send it into battle.'} Pokémon that battle earn full XP.
        </div>
      </div>
      <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 6 }}>
        {party.map(m => {
          const f = STORY_FORMS[m.form];
          const hp = storyHp(m), max = storyMaxHp(m);
          const down = hp <= 0;
          const order = picked.indexOf(m.uid);
          const on = order >= 0;
          const mu = storyMatchup(m, foes);
          const c = TYPE_COLORS[f.types[0]];
          return (
            <button key={m.uid} onClick={down ? undefined : () => tap(m.uid)} disabled={down} aria-pressed={on}
              aria-label={`${m.form}, level ${m.level}, ${hp} of ${max} HP${down ? ', fainted' : ''}`} style={{
                position: 'relative', textAlign: 'left', padding: '9px 10px 8px', borderRadius: 8, cursor: down ? 'default' : 'pointer', color: COLORS.paper,
                background: on ? `linear-gradient(160deg, ${hexA(c, 0.32)}, ${hexA(c, 0.08)})` : COLORS.panel,
                border: `2px solid ${on ? glowColor(c) : m.partner ? hexA(BLOOM_COLOR, 0.6) : COLORS.hairline}`, opacity: down ? 0.4 : 1,
              }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                  {on && need === 2 && <span style={{ width: 22, height: 22, borderRadius: '50%', background: COLORS.paper, color: COLORS.ink, fontFamily: FONT_MONO, fontSize: 12, fontWeight: 700, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{order + 1}</span>}
                  <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 21, lineHeight: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{m.partner ? <span style={{ color: BLOOM_COLOR }}>★ </span> : null}{m.form}</span>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 10, color: COLORS.ash, flexShrink: 0 }}>LV {m.level}</span>
                </span>
                <TypeStamps types={f.types} size={18} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
                <div style={{ flex: 1 }}><HPBar current={hp} max={max} /></div>
                <span style={{ fontFamily: FONT_MONO, fontSize: 10, color: down ? COLORS.hpLow : COLORS.ash, flexShrink: 0 }}>{down ? 'FAINTED' : `${hp}/${max} HP`}</span>
              </div>
              {!down && (mu.offense >= 2 || mu.defense >= 2 || mu.offense <= 0.5 || mu.defense <= 0.5) && (
                <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginTop: 6 }}>
                  {mu.offense >= 2 && <MatchPill color={COLORS.hpGood} glyph="burst" text={`STRONG VS ${foeNames.toUpperCase()}`} />}
                  {mu.offense <= 0.5 && <MatchPill color={COLORS.ash} glyph="burst" text="ITS ATTACKS ARE RESISTED" />}
                  {mu.defense >= 2 && <MatchPill color={COLORS.hpLow} glyph="shield" text="WEAK TO THEIR ATTACKS" />}
                  {mu.defense <= 0.5 && <MatchPill color="#4F8FC0" glyph="shield" text="RESISTS THEIR ATTACKS" />}
                </div>
              )}
            </button>
          );
        })}
      </div>
      <div style={{ flexShrink: 0, display: 'flex', gap: 8 }}>
        {canBack && <StoryButton kind="ghost" onClick={onBack} style={{ flex: 1 }}>BACK</StoryButton>}
        {need === 2 && (
          <StoryButton onClick={() => onGo(picked)} disabled={picked.length < need} style={{ flex: 2, fontSize: picked.length === need && picked.map(u => save.mons[u].form).join('').length > 14 ? 15 : 18 }}>
            {picked.length < need ? `PICK ${need - picked.length} MORE` : `GO, ${picked.map(u => save.mons[u].form.toUpperCase()).join(' & ')}!`}
          </StoryButton>
        )}
      </div>
    </div>
  );
}
function MatchPill({ color, glyph, text }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontFamily: FONT_MONO, fontSize: 9, fontWeight: 700, letterSpacing: '0.06em', color, border: `1px solid ${hexA(color, 0.7)}`, background: hexA(color, 0.12), borderRadius: 10, padding: '2px 7px' }}>
      <Glyph kind={glyph} size={10} color={color} />{text}
    </span>
  );
}

// ---- The story itself: panels, choices, encounters, and everything between ----
function StoryPlayer({ initialSave, onExit, fresh = false }) {
  const [save, setSave] = useState(() => storyCurrentBeat(initialSave).save);
  const [history, setHistory] = useState([]);
  const [view, setView] = useState(null);
  // The big "joins the team" moment: { uid, kind: 'gift' | 'friend' | 'partner', note }.
  const [joinFx, setJoinFx] = useState(() => (fresh ? { uid: initialSave.partnerUid, kind: 'partner', note: `${initialSave.name} and ${initialSave.mons[initialSave.partnerUid].form}: partners from day one. Your story starts now.` } : null));
  const welcome = (uid, kind, note) => { if (!uid) return; BattleMusic.unlock(); setJoinFx({ uid, kind, note }); };
  const [skipAsk, setSkipAsk] = useState(null);
  const [titleSeen, setTitleSeen] = useState({});
  const commit = next => setSave(storyCurrentBeat(next).save);
  useEffect(() => {
    const t = setTimeout(() => { saveStory(save); }, 250);
    return () => clearTimeout(t);
  }, [save]);

  const { beat, chapter } = storyCurrentBeat(save);
  const region = storyRegionOf(save);
  const pace = chapter ? chapter.pace : region.chapters[region.chapters.length - 1].pace;
  const push = (...panels) => setHistory(h => [...h, ...panels].slice(-3));

  // ---- Battles ----
  const startBattle = (b, ch) => {
    if (storyAlive(save).length === 0) return;
    const enc = storyEncounter(save, b, ch);
    const leader = storyLeader(save, enc, ch);
    setView({ type: 'lead', beat: b, chapter: ch, enc, leader });
  };
  const sendOut = leads => setView(v => ({ ...v, type: 'battle', key: Date.now(), rosters: [storyRoster(save, leads, storyGrit(save, v.enc)), v.enc.roster] }));
  const finishBattle = battle => {
    const { beat: b, chapter: ch, enc } = view;
    if (battle.fled) {
      commit(storyApplyBattle(save, { ...battle, winner: null, caught: null }, enc, ch.pace).save);
      setView(null);
      return;
    }
    let { save: s, report } = storyApplyBattle(save, battle, enc, ch.pace);
    const won = battle.winner === 0 || !!report.caught;
    if (won) {
      if (enc.join) {
        const before = new Set(Object.keys(s.mons));
        s = storyGift(s, enc.roster[0].name, enc.roster[0].level);
        const uid = Object.keys(s.mons).find(u => !before.has(u));
        report = { ...report, joined: { uid, form: s.mons[uid].form, level: s.mons[uid].level, boxed: !s.party.includes(uid) } };
      }
      if (b.t !== 'explore') s = storyAdvance(s, 0, true);
      commit(s); setHistory([]);
      setView({ type: 'results', report });
    } else if (enc.join) {
      commit(storyAdvance(storyHealAll(s), 0, true)); setHistory([]);
      push({ key: 'lostjoin', text: `${enc.roster[0].name} shakes its head and heads home. Melanie patches up your team before you go.`, kind: 'reply' });
      setView(null);
    } else {
      const place = s.checkpoint.place;
      commit(storyBlackout(s)); setHistory([]);
      setView({ type: 'results', report, blackout: true, place });
    }
  };
  useEffect(() => {
    if (!view && !storyPendingArrival(save) && storyTrainingQueue(save).length) setView({ type: 'training' });
  }, [view, save]);
  const afterResults = () => {
    const pending = storyPendingEvolutions(save);
    if (pending.length) setView({ type: 'evolve', uid: pending[0].uid });
    else setView(null);
  };

  // ---- Views over the story ----
  if (joinFx && save.mons[joinFx.uid]) {
    return <StoryJoinMoment key={joinFx.uid} save={save} fx={joinFx} onDone={() => setJoinFx(null)} />;
  }
  if (view && view.type === 'lead') {
    return <StoryLeadPicker save={save} enc={view.enc} leader={view.leader} doubles={!!view.leader.doubles}
      canBack={view.beat.t !== 'explore'} onGo={sendOut} onBack={() => setView(null)} />;
  }
  if (view && view.type === 'battle') {
    const ch = view.chapter;
    const T = view.enc.trainer;
    const newBadge = view.enc.kind === 'gym' && T && T.base && !save.badges.includes(T.base);
    return (
      <BattleScreen key={view.key} trainers={[{ name: save.name, isGuest: false, style: BATTLE_STYLES[0] }, { name: view.leader.name, isGuest: false, isCpu: true, style: view.leader.style || BATTLE_STYLES[1] }]}
        rosters={view.rosters} audioEnabled={false} quickBattle={false} onBack={() => {}} onPlayAgain={() => {}} onHome={() => {}}
        gym={{ leader: view.leader, challengerIsGuest: false, story: {
          kind: view.enc.kind, catchable: view.enc.catchable, canRun: view.enc.canRun, catchBonus: view.enc.catchBonus || 0, balls: save.items.ball, skipSplash: view.enc.kind === 'wild',
          place: T ? T.place : ch ? ch.place : '', newBadge, badgesAfter: newBadge ? [...save.badges, T.base] : save.badges,
          onBall: () => setSave(s => ({ ...s, items: { ...s.items, ball: Math.max(0, s.items.ball - 1) } })),
          onDone: finishBattle,
        } }} />
    );
  }
  if (view && view.type === 'results') {
    const joined = view.report && view.report.joined;
    return <StoryResults save={save} report={view.report} blackout={view.blackout} place={view.place} onDone={() => {
      if (joined && save.mons[joined.uid]) { push(storyJoinPanel(save, joined.uid, 'friend')); welcome(joined.uid, 'friend', `You won ${joined.form} over in battle. It wants to see where your journey goes.`); }
      afterResults();
    }} />;
  }
  if (view && view.type === 'team') {
    return <StoryTeam save={save} onChange={commit} startUid={view.uid || null} onClose={() => (view.then === 'evolve' ? afterResults() : setView(null))} />;
  }
  if (view && view.type === 'evolve') {
    const m = save.mons[view.uid];
    return <StoryEvolvePrompt key={view.uid} mon={m}
      onEvolve={to => {
        const f = STORY_FORMS[m.form], n = f.next.find(x => x.name === to);
        commit(storyEvolve(save, m.uid, to));
        setView({ type: 'evoAnim', evo: { from: m.form, to, fromTypes: f.types, toTypes: n.types, note: n.note, bloom: n.lateBloomer ? { atkFrom: storyStats(m).atk, atkTo: storyStats({ ...m, form: to }).atk } : null } });
      }}
      onHold={() => { const s = storyUpdateMon(save, m.uid, x => ({ ...x, hold: true })); commit(s); const next = storyPendingEvolutions(s); setView(next.length ? { type: 'evolve', uid: next[0].uid } : null); }} />;
  }
  if (view && view.type === 'evoAnim') {
    return <EvolutionOverlay evo={view.evo} onDone={afterResults} />;
  }
  // A newcomer that landed in the PC box because the party was full: ask where it goes.
  if (!view && storyPendingArrival(save)) {
    const uid = storyPendingArrival(save);
    const m = save.mons[uid];
    return <StoryPC key={uid} save={save} onChange={commit} onDone={() => {}} newUid={uid}
      title="PARTY FULL!" subtitle={`${m.form} (Lv ${m.level}) wants to join your team! Tap a party Pokémon to send it to the PC box and make room, or keep ${m.form} in the box for now.`} />;
  }
  if (view && view.type === 'pc') {
    return <StoryPC save={save} onChange={commit} onDone={() => setView(null)} title="POKÉMON CENTER PC"
      subtitle="Your team is healed. Want to swap anyone with a Pokémon from your PC box?" doneLabel="ALL SET ▸" />;
  }
  // Training is part of the journey: before the story goes on, every Pokémon in the party with stat
  // points or AP to spend is trained, one choice at a time.
  // (It stays open as its own view until the last Pokémon's "TRAINED!" screen is dismissed.)
  if ((!view && storyTrainingQueue(save).length) || (view && view.type === 'training')) {
    return <StoryTraining save={save} onChange={commit} onDone={() => setView(null)} />;
  }

  // ---- The story page ----
  const partner = storyPartner(save);
  const teamReady = save.party.some(u => storyApLeft(save.mons[u]) > 0);
  const showTitle = chapter && save.beat === 0 && !titleSeen[`${save.region}:${save.chapter}`] && !history.length;
  const fill = t => storyFill(save, t);
  const canRest = chapter && save.checkpoint.chapter === save.chapter && save.party.some(u => storyHp(save.mons[u]) < storyMaxHp(save.mons[u]));
  const alive = storyAlive(save).length;

  let current = null;
  let actions = null;
  const next = (extra = {}) => commit(storyAdvance(save, extra.skip || 0, !!extra.once));
  if (!chapter) {
    const next = region.next ? STORY_REGIONS[region.next] : null;
    current = { key: `end-${save.region}`, kind: 'title', sub: `${region.name.toUpperCase()} COMPLETE`, text: next ? 'THE CHAMPION' : 'POKÉMON MASTER', color: '#D9B54A' };
    const last = region.chapters[region.chapters.length - 1];
    actions = (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <MangaPanel><div style={{ fontFamily: FONT_BODY, fontSize: 14, lineHeight: 1.5 }}>
          {next
            ? `${save.name} and ${partner.form} conquered ${region.name}: ${storyRegionBadges(save)} badges, ${save.stats.caught} Pokémon caught so far, ${save.stats.wins} battles won, ${save.stats.quests || 0} side quests done. ${next.name} is waiting, and your whole team is coming with you.`
            : `${save.name} and ${partner.form} did it: ${save.badges.length} badges across Kanto, Johto and Hoenn, ${save.stats.caught} Pokémon caught, ${save.stats.wins} battles won. Pokémon Masters. Keep training as long as you like.`}
        </div></MangaPanel>
        {next && <StoryButton kind="gold" onClick={() => { setHistory([]); commit(storyEnterRegion(save, next.id)); }} style={{ fontSize: 20 }}>ON TO {next.name.toUpperCase()} &#9656;</StoryButton>}
        <StoryButton kind={next ? 'ghost' : 'primary'} onClick={() => startBattle({ t: 'explore', wild: last.wild }, last)} disabled={alive === 0}>TRAIN ON {last.place.toUpperCase()}</StoryButton>
        {save.party.some(u => storyHp(save.mons[u]) < storyMaxHp(save.mons[u])) && <StoryButton kind="ghost" onClick={() => commit(storyHealAll(save))}>REST AT THE POKÉMON CENTER</StoryButton>}
      </div>
    );
  } else if (showTitle) {
    current = { key: `title-${save.chapter}`, kind: 'title', sub: `CHAPTER ${save.chapter + 1}`, text: chapter.title.toUpperCase(), color: chapter.color };
    actions = <StoryButton onClick={() => setTitleSeen(t => ({ ...t, [`${save.region}:${save.chapter}`]: true }))} style={{ width: '100%' }}>BEGIN &#9656;</StoryButton>;
  } else if (beat.t === 'panel') {
    current = { key: `${save.chapter}:${save.beat}`, who: beat.who, text: fill(beat.text) };
    actions = <StoryButton onClick={() => { push(current); next(); }} style={{ width: '100%' }}>NEXT &#9656;</StoryButton>;
  } else if (beat.t === 'choice') {
    current = { key: `${save.chapter}:${save.beat}`, text: fill(beat.prompt) };
    const opts = beat.options.filter(o => !o.cond || o.cond(save));
    actions = (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {opts.map((o, i) => {
          const short = o.cost && (save.items[o.cost[0]] || 0) < o.cost[1];
          return (
            <button key={i} onClick={short ? undefined : () => {
              const after = storyApplyChoice(save, o, pace);
              const uid = o.gift ? storyNewUid(save, after) : null;
              push(current, { key: `${current.key}r`, text: fill(o.reply), kind: 'reply' }, ...(uid ? [storyJoinPanel(after, uid)] : []));
              commit(storyAdvance(after, o.skip || 0, true));
              if (uid) welcome(uid, 'gift', fill(o.reply));
            }} disabled={short} style={{ textAlign: 'left', cursor: short ? 'default' : 'pointer', opacity: short ? 0.4 : 1, background: COLORS.panel, border: `1px solid ${COLORS.jadeBright}`, borderRadius: 4, padding: '11px 12px', color: COLORS.paper, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 17 }}>
              {o.label}{o.cost ? <span style={{ fontFamily: FONT_MONO, fontSize: 10, color: COLORS.ash }}> · {o.cost[1]} {STORY_ITEM_NAMES[o.cost[0]].toUpperCase()}S</span> : null}
            </button>
          );
        })}
      </div>
    );
  } else if (beat.t === 'wild' || beat.t === 'battle') {
    const T = beat.t === 'battle' ? region.trainers[beat.id] : null;
    const big = storyIsShowdown(T);
    const text = T ? (T.kind === 'rocket' ? 'Team Rocket blocks the way!' : `${T.name} wants to battle!`) : fill(beat.text || `A wild ${beat.form} appears!`);
    current = big
      ? { key: `${save.chapter}:${save.beat}`, kind: 'showdown', text, sd: storyShowdown(save, T, pace), grit: storyGrit(save, { kind: T.kind, trainerId: beat.id }), playKey: `${save.name}:${save.region}:${save.chapter}:${save.beat}` }
      : { key: `${save.chapter}:${save.beat}`, text };
    const col = T ? (T.color || opponentColor(getLeader(T.base))) : COLORS.jade;
    actions = (<>
      {alive === 0 && <StoryLabel color={COLORS.hpLow} style={{ marginBottom: 6 }}>YOUR TEAM NEEDS HEALING FIRST</StoryLabel>}
      <StoryButton className={big && alive > 0 ? 'showdown-go' : undefined} onClick={() => startBattle(beat, chapter)} disabled={alive === 0} style={{ width: '100%', fontSize: big ? 26 : 20, padding: big ? '16px 12px' : undefined, letterSpacing: big ? '0.02em' : undefined, background: col, color: readableOn(col), '--go-glow': hexA(glowColor(col), 0.75) }}>
        {T ? `BATTLE ${T.name.toUpperCase()}!` : 'BATTLE!'}
      </StoryButton>
    </>);
  } else if (beat.t === 'explore') {
    current = { key: `${save.chapter}:${save.beat}`, text: `${chapter.place}. Wild Pokémon rustle all around. Explore as long as you like, then move on when your team is ready.` };
    actions = (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <StoryButton onClick={() => startBattle(beat, chapter)} disabled={alive === 0} style={{ width: '100%' }}>{beat.label.toUpperCase()}</StoryButton>
        <div style={{ display: 'flex', gap: 6 }}>
          {canRest && <StoryButton kind="ghost" onClick={() => commit(storyHealAll(save))} style={{ flex: 1, fontSize: 14 }}>REST AT CENTER</StoryButton>}
          <StoryButton kind="ghost" onClick={() => { push(current); next(); }} disabled={alive === 0} style={{ flex: 1, fontSize: 14 }}>CONTINUE STORY &#9656;</StoryButton>
        </div>
      </div>
    );
  } else if (beat.t === 'center') {
    current = { key: `${save.chapter}:${save.beat}`, text: beat.label
      ? `${beat.label}. Your team rests up, and your story is saved here: if you black out, this is where you'll wake up.`
      : `The Pokémon Center in ${beat.place}. Nurse Joy takes your team in for a rest. Your story is saved here: if you black out, this is where you'll wake up.` };
    actions = <StoryButton onClick={() => {
      const s = { ...storyHealAll(save), checkpoint: { chapter: save.chapter, beat: save.beat, place: beat.place }, items: { ...save.items, ball: Math.max(save.items.ball, 5), potion: Math.max(save.items.potion, 2) } };
      push(current, { key: `${current.key}r`, text: 'Your team is fully healed! Poké Balls and Potions restocked.', kind: 'reply' });
      commit(storyAdvance(s));
      if (save.box.length) setView({ type: 'pc' });
    }} style={{ width: '100%' }}>HEAL &amp; SAVE &#9656;</StoryButton>;
  } else if (beat.t === 'gift') {
    current = { key: `${save.chapter}:${save.beat}`, text: fill(beat.text) };
    actions = <StoryButton kind="gold" onClick={() => {
      const after = storyGift(save, beat.form, beat.level);
      const uid = storyNewUid(save, after);
      push(current, ...(uid ? [storyJoinPanel(after, uid)] : []));
      commit(storyAdvance(after, 0, true));
      welcome(uid, 'gift', fill(beat.text));
    }} style={{ width: '100%' }}>WELCOME, {beat.form.toUpperCase()}!</StoryButton>;
  } else if (beat.t === 'quest') {
    current = { key: `${save.chapter}:${save.beat}`, kind: 'quest', title: beat.title, giver: beat.giver, text: fill(beat.text), rewards: storyRewardLines(beat.reward).map(fill) };
    const asking = skipAsk === current.key;
    actions = (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {asking && <StoryLabel color={COLORS.ash} style={{ textAlign: 'center' }}>THIS QUEST WON'T COME BACK. SKIP IT FOR GOOD?</StoryLabel>}
        <div style={{ display: 'flex', gap: 6 }}>
          <StoryButton kind="ghost" onClick={() => {
            if (!asking) { setSkipAsk(current.key); return; }
            setSkipAsk(null);
            push({ key: `${current.key}s`, text: `You leave ${beat.giver} to it and head on.`, kind: 'reply' });
            commit(storyAdvance({ ...save, quests: { ...(save.quests || {}), [beat.id]: 'skipped' } }, beat.len, true));
          }} style={{ flex: 1, fontSize: 15 }}>{asking ? 'YES, SKIP IT' : 'NOT NOW'}</StoryButton>
          <StoryButton kind="gold" onClick={() => { setSkipAsk(null); push(current); commit(storyAdvance({ ...save, quests: { ...(save.quests || {}), [beat.id]: 'active' } }, 0, true)); }} style={{ flex: 2, fontSize: 18 }}>&#9733; TAKE THE QUEST</StoryButton>
        </div>
      </div>
    );
  } else if (beat.t === 'qdone') {
    current = { key: `${save.chapter}:${save.beat}`, kind: 'qdone', title: beat.title, rewards: storyRewardLines(beat.reward, true).map(fill) };
    actions = <StoryButton kind="gold" onClick={() => {
      const after = storyQuestReward(save, beat, pace);
      const uid = beat.reward.gift ? storyNewUid(save, after) : null;
      push(current, ...(beat.reward.text ? [{ key: `${current.key}r`, text: fill(beat.reward.text), kind: 'reply' }] : []), ...(uid ? [storyJoinPanel(after, uid)] : []));
      commit(storyAdvance(after, 0, true));
      if (uid) welcome(uid, 'gift', fill(beat.reward.text));
      else { BattleMusic.unlock(); try { BattleMusic.jingle('quest'); } catch (e) { /* sound is optional */ } }
    }} style={{ width: '100%', fontSize: 20 }}>CLAIM REWARD &#9656;</StoryButton>;
  } else if (beat.t === 'item') {
    current = { key: `${save.chapter}:${save.beat}`, text: fill(beat.text) };
    actions = <StoryButton kind="gold" onClick={() => { push(current); commit(storyAdvance({ ...save, items: { ...save.items, [beat.item]: (save.items[beat.item] || 0) + beat.n } }, 0, true)); }} style={{ width: '100%' }}>GOT IT &#9656;</StoryButton>;
  } else if (beat.t === 'bond') {
    current = { key: `${save.chapter}:${save.beat}`, text: `${fill(beat.text)} ${partner.form} +${beat.n} AP!` };
    actions = <StoryButton kind="gold" onClick={() => { push(current); commit(storyAdvance(storyUpdateMon(save, save.partnerUid, m => ({ ...m, bond: (m.bond || 0) + beat.n })), 0, true)); }} style={{ width: '100%' }}>&#9733; NICE &#9656;</StoryButton>;
  }

  return (
    <div className="screen-fit" style={{ maxWidth: 560, margin: '0 auto', padding: '10px 14px', paddingBottom: 'max(10px, env(safe-area-inset-bottom))', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 10, position: 'relative', zIndex: 1 }}>
      <div style={{ flexShrink: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
        <button onClick={onExit} style={{ background: 'none', border: 'none', color: COLORS.ash, fontFamily: FONT_MONO, fontSize: 10, letterSpacing: '0.08em', cursor: 'pointer', padding: '4px 0', textAlign: 'left', minWidth: 0 }}>
          &larr; {chapter ? `${region.name.toUpperCase()} ${save.chapter + 1} · ${chapter.title.toUpperCase()}` : `${region.name.toUpperCase()} COMPLETE`}
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: FONT_MONO, fontSize: 10, color: COLORS.paper, flexShrink: 0 }}>
          <span title={`${region.name} badges`}>◆ {storyRegionBadges(save)}/8</span>
          <span title="Poké Balls" style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}><PokeBallIcon size={12} dim />{save.items.ball}</span>
          <button onClick={() => setView({ type: 'team' })} style={{ position: 'relative', background: teamReady ? BLOOM_COLOR : 'none', color: teamReady ? COLORS.ink : COLORS.paper, border: `1px solid ${teamReady ? BLOOM_COLOR : COLORS.hairline}`, borderRadius: 12, padding: '4px 10px', fontFamily: FONT_MONO, fontSize: 10, fontWeight: 600, cursor: 'pointer' }}>TEAM</button>
        </div>
      </div>
      {beat && beat.q && !showTitle && (
        <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px', border: `1px solid ${BLOOM_COLOR}`, borderRadius: 4, background: hexA(BLOOM_COLOR, 0.12) }}>
          <span style={{ fontFamily: FONT_MONO, fontSize: 9.5, fontWeight: 700, letterSpacing: '0.14em', color: BLOOM_COLOR, flexShrink: 0 }}>&#9733; SIDE QUEST</span>
          <span style={{ flex: 1, minWidth: 0, fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 15, color: COLORS.paper, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{beat.q.title}</span>
          <span aria-label={`step ${beat.q.step} of ${beat.q.of}`} style={{ display: 'flex', gap: 3, flexShrink: 0 }}>
            {Array.from({ length: beat.q.of }, (_, i) => <span key={i} style={{ width: 8, height: 8, borderRadius: '50%', background: i < (beat.t === 'qdone' ? beat.q.of : beat.q.step - 1) ? BLOOM_COLOR : 'transparent', border: `1.5px solid ${BLOOM_COLOR}`, boxShadow: i === beat.q.step - 1 && beat.t !== 'qdone' ? `0 0 6px ${BLOOM_COLOR}` : 'none' }} />)}
          </span>
        </div>
      )}
      <div onClick={beat && beat.t === 'panel' && !showTitle ? () => { push(current); next(); } : undefined} style={{ flex: 1, minHeight: 0, overflowY: 'auto', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: 10, cursor: beat && beat.t === 'panel' ? 'pointer' : 'default' }}>
        {!(current && current.kind === 'showdown') && history.map(p => <StoryPanelView key={p.key + (p.kind || '')} panel={p} latest={false} />)}
        {current && <StoryPanelView key={current.key + (current.kind || '')} panel={current} latest />}
      </div>
      <div style={{ flexShrink: 0 }}>{actions}</div>
      <div style={{ flexShrink: 0 }}><StoryPartyStrip save={save} onOpen={() => setView({ type: 'team' })} /></div>
    </div>
  );
}

function StoryMode({ onHome }) {
  const [screen, setScreen] = useState({ type: 'lobby' });
  if (screen.type === 'partner') {
    return <PartnerPick name={screen.name} onBack={() => setScreen({ type: 'lobby' })} onPick={form => { BattleMusic.unlock(); const s = newStorySave(screen.name, form); saveStory(s); setScreen({ type: 'play', save: s, fresh: true }); }} />;
  }
  if (screen.type === 'play') return <StoryPlayer key={screen.save.name} initialSave={screen.save} fresh={!!screen.fresh} onExit={() => setScreen({ type: 'lobby' })} />;
  return <StoryLobby onOpen={s => setScreen({ type: 'play', save: s })} onNew={name => setScreen({ type: 'partner', name })} onHome={onHome} />;
}

export default function App() {
  const [phase, setPhase] = useState('title');
  const [trainers, setTrainers] = useState([]);
  const [pool, setPool] = useState([]);
  const [pickOrder, setPickOrder] = useState([]);
  const [pickIndex, setPickIndex] = useState(0);
  const [rosters, setRosters] = useState([[], []]);
  const [battleOptions, setBattleOptions] = useState({ audio: false, quick: false });
  // Two-player drafts can be singles (three each) or 2v2 doubles (four each).
  const [pvpDoubles, setPvpDoubles] = useState(false);
  // VS Computer: the current challenge ({ leaderId, aceIds }) and who's taking it on.
  const [gym, setGym] = useState(null);
  const [challenger, setChallenger] = useState(null);
  const [region, setRegion] = useState('kanto');

  const startDraft = (names, doubles = false) => {
    const styled = names.map((name, i) => {
      const trimmed = name.trim();
      return {
        name: trimmed || `Guest ${i + 1}`,
        isGuest: trimmed.length === 0,
        style: BATTLE_STYLES[Math.floor(Math.random() * BATTLE_STYLES.length)],
      };
    });
    setTrainers(styled);
    setPool(getMasterList(15));
    styled.forEach((t, i) => { if (!t.isGuest) maybeAddStoryPartner(t.name, i); });
    setPvpDoubles(!!doubles);
    setPickOrder(getSnakeOrder(2, doubles ? 4 : 3));
    setPickIndex(0);
    setRosters([[], []]);
    setGym(null);
    setPhase('drafting');
  };

  // A trainer with a story going may find their partner in the draft pool.
  const maybeAddStoryPartner = (name, idx) => {
    loadStory(name).then(save => {
      if (!save || !save.mons || !save.mons[save.partnerUid] || Math.random() >= STORY_PARTNER_DRAFT_CHANCE) return;
      setPool(prev => withStoryPartner(prev, storyDraftPartner(save, idx)));
    }).catch(() => {});
  };

  const enterGyms = (rawName) => {
    const trimmed = rawName.trim();
    setChallenger({ name: trimmed || 'Guest', isGuest: trimmed.length === 0, badges: [], league: [], rocket: [] });
    setPhase('gym-hub');
  };

  // A gym challenge has a small chance of turning into a Team Rocket ambush (gyms only, never the
  // League). The challenger keeps the aces they picked, and their region's Rocket bonus if earned.
  const startGymChallenge = (leaderId, aceIds, rocketBonus = false) => {
    const aces = Array.isArray(aceIds) ? aceIds : (aceIds ? [aceIds] : []);
    const picked = getLeader(leaderId);
    const ambushed = opponentKind(picked) === 'gym' && Math.random() < ROCKET_AMBUSH_CHANCE;
    const opponentId = ambushed ? regionOf(picked).rocket : leaderId;
    const opponent = withAmbush(getLeader(opponentId), ambushed ? leaderId : null);
    setTrainers([
      { name: challenger.name, isGuest: challenger.isGuest, style: BATTLE_STYLES[Math.floor(Math.random() * BATTLE_STYLES.length)] },
      { name: opponent.name, isGuest: false, isCpu: true, style: opponent.style },
    ]);
    setGym({ leaderId: opponentId, aceIds: aces, ambushedAt: ambushed ? leaderId : null, bonusPct: rocketBonus && !challenger.isGuest ? ROCKET_BONUS_PCT : 0 });
    setPool(getGymPool(opponent));
    if (!challenger.isGuest) maybeAddStoryPartner(challenger.name, 0);
    setPickOrder(getGymPickOrder(aces.length, leaderDraftPicks(opponent)));
    setPickIndex(0);
    setRosters(buildGymStartRosters(opponentId, aces));
    setPhase('drafting');
  };

  // A win is passed up right away (before the save finishes) so the gym menu shows it immediately.
  const noteProgress = (field, ids) => setChallenger(prev => {
    if (!prev) return prev;
    const merged = [...(prev[field] || []), ...ids];
    const sorted = field === 'badges' ? sortBadges(merged) : field === 'rocket' ? REGION_IDS.filter(id => merged.includes(id)) : sortLeague(merged);
    return { ...prev, [field]: sorted };
  });

  const draftPick = (pokemon) => {
    const trainerIdx = pickOrder[pickIndex];
    const isLastPick = pickIndex + 1 >= pickOrder.length;
    setRosters(prev => {
      const next = prev.map(r => [...r]);
      next[trainerIdx] = [...next[trainerIdx], pokemon];
      return isLastPick && gym ? finalizeGymRosters(next, leader, gym.bonusPct) : next;
    });
    setPool(prev => prev.filter(p => p.name !== pokemon.name));
    if (isLastPick) setPhase('review');
    else setPickIndex(pickIndex + 1);
  };

  // The leader's draft picks, made automatically after a short pause on their turn.
  useEffect(() => {
    if (phase !== 'drafting' || !gym || pickOrder[pickIndex] !== 1) return undefined;
    const timer = setTimeout(() => draftPick(cpuDraftPick(pool.filter(p => p.partnerOf === undefined || p.partnerOf === 1), rosters[1], rosters[0], leader)), 900);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, gym, pickIndex]);

  const reset = () => { setPhase('title'); setGym(null); };
  const backToGyms = () => { setPhase('gym-hub'); setGym(null); };
  const leader = useMemo(() => (gym ? withAmbush(getLeader(gym.leaderId), gym.ambushedAt) : null), [gym]);

  // Two-player drafts may reorder each team first (who leads, or which two open in 2v2).
  const beginBattle = (audio, quick, ordered = null) => {
    if (ordered) setRosters(ordered);
    setBattleOptions({ audio, quick });
    setPhase('battle');
  };

  return (
    <div className="min-screen" style={{ background: COLORS.ink, fontFamily: FONT_BODY, color: COLORS.paper }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800;900&family=Work+Sans:wght@400;500;600&family=JetBrains+Mono:wght@500;600&display=swap');
        button:focus-visible, input:focus-visible, div[role="button"]:focus-visible { outline: 2px solid ${COLORS.jadeBright}; outline-offset: 2px; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        .screen { animation: fadeIn 0.35s ease; }
        .screen-fit { height: 100vh; height: 100dvh; }
        .min-screen { min-height: 100vh; min-height: 100dvh; }
        @keyframes finishFlashKf { 0% { background: transparent; } 20% { background: rgba(79, 163, 147, 0.32); } 100% { background: transparent; } }
        .finish-flash { animation: finishFlashKf 0.9s ease-out; }
        @keyframes finishPopKf { 0% { transform: scale(0.92); opacity: 0.4; } 55% { transform: scale(1.03); } 100% { transform: scale(1); opacity: 1; } }
        .finish-pop { animation: finishPopKf 0.45s ease-out; }
        @keyframes badgePopKf { 0% { transform: scale(0.4) rotate(-12deg); opacity: 0; } 60% { transform: scale(1.15) rotate(4deg); opacity: 1; } 100% { transform: scale(1) rotate(0); } }
        .badge-pop { animation: badgePopKf 0.6s cubic-bezier(.2,.9,.3,1.2); }
        @keyframes loadingPulseKf { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        .loading-pulse { animation: loadingPulseKf 1.3s ease-in-out infinite; }
        .pool-card { container-type: size; }
        .pool-types { display: flex; }
        .pool-types-inline { display: none; flex-shrink: 0; }
        .pool-num { font-size: 13px; }
        @container (max-height: 72.9px) { .pool-types { display: none; } .pool-types-inline { display: flex; } .pool-evo-word { display: none; } }
        @container (max-height: 57.9px) { .pool-num { font-size: 11px; } }
        @keyframes sheetRiseKf { from { transform: translateY(24px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        .sheet-rise { animation: sheetRiseKf 0.18s ease-out; }
        @keyframes arenaWaves { to { background-position: 120px 0; } }
        @keyframes arenaWind { to { background-position: 160px 0; } }
        @keyframes arenaRise { to { background-position: 0 -120px; } }
        @keyframes arenaFall { to { background-position: 0 120px; } }
        @keyframes arenaPetals { to { background-position: 140px 140px; } }
        @keyframes arenaHaze { from { background-position: 0% 0%; } to { background-position: 100% 100%; } }
        @keyframes arenaPulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes arenaTwinkle { 0%, 100% { opacity: 0.35; } 50% { opacity: 1; } }
        @keyframes arenaFlicker { 0%, 88%, 100% { opacity: 1; } 90% { opacity: 0.35; } 92% { opacity: 1; } 94% { opacity: 0.5; } }
        @keyframes vsSlideRKf { from { transform: translateX(60%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        @keyframes vsSlideLKf { from { transform: translateX(-60%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        @keyframes vsPopKf { 0% { transform: scale(2.2); opacity: 0; } 55% { transform: scale(0.92); opacity: 1; } 75% { transform: scale(1.06) rotate(-2deg); } 100% { transform: scale(1); } }
        .vs-slide-r { animation: vsSlideRKf 0.45s cubic-bezier(.2,.8,.2,1); }
        .vs-slide-l { animation: vsSlideLKf 0.45s cubic-bezier(.2,.8,.2,1); }
        .vs-pop { animation: vsPopKf 0.6s 0.25s both; }
        @keyframes aceSweepKf { from { transform: translateX(70%) skewY(-7deg); } 22% { transform: translateX(0) skewY(-7deg); } to { transform: translateX(-4%) skewY(-7deg); } }
        @keyframes aceFadeKf { 0% { opacity: 0; } 10% { opacity: 1; } 82% { opacity: 1; } 100% { opacity: 0; } }
        .ace-sweep { transform: skewY(-7deg); animation: aceSweepKf 2s cubic-bezier(.2,.8,.2,1) both; }
        .ace-fade { animation: aceFadeKf 2s linear both; }
        .evo-old { opacity: 0; } .evo-flash { opacity: 0; } .evo-spark { opacity: 0; } .evo-rays { opacity: 0.5; }
        @keyframes evoRootKf { 0% { opacity: 0; } 5% { opacity: 1; } 92% { opacity: 1; } 100% { opacity: 0; } }
        @keyframes evoRaysKf { 0% { opacity: 0; transform: rotate(0deg); } 30% { opacity: 0.55; } 60% { opacity: 1; } 100% { opacity: 0.5; transform: rotate(140deg); } }
        @keyframes evoOrbKf { 0% { transform: scale(0.2); opacity: 0; } 18% { transform: scale(0.75); opacity: 0.8; } 28% { transform: scale(0.55); } 38% { transform: scale(0.95); } 46% { transform: scale(0.65); } 54% { transform: scale(1.15); } 60% { transform: scale(2.6); opacity: 1; } 70% { transform: scale(1); opacity: 0.85; } 100% { transform: scale(1.05); opacity: 0.7; } }
        @keyframes evoOldKf { 0% { opacity: 1; } 32% { opacity: 1; } 35% { opacity: 0; } 39% { opacity: 1; } 43% { opacity: 0; } 46% { opacity: 1; } 49% { opacity: 0; } 51.5% { opacity: 1; } 54% { opacity: 0; } 56% { opacity: 1; } 58% { opacity: 0; } 100% { opacity: 0; } }
        @keyframes evoNewKf { 0%, 33% { opacity: 0; } 35% { opacity: 1; } 39% { opacity: 0; } 43% { opacity: 1; } 46% { opacity: 0; } 49% { opacity: 1; } 51.5% { opacity: 0; } 54% { opacity: 1; } 56% { opacity: 0; } 58%, 100% { opacity: 1; } }
        @keyframes evoNewPopKf { 0%, 58% { transform: scale(1); } 62% { transform: scale(1.3); } 72% { transform: scale(0.96); } 80%, 100% { transform: scale(1); } }
        @keyframes evoFlashKf { 0%, 57% { opacity: 0; } 61% { opacity: 1; } 73%, 100% { opacity: 0; } }
        @keyframes evoRevealKf { 0%, 64% { opacity: 0; transform: translateY(8px); } 76%, 100% { opacity: 1; transform: translateY(0); } }
        @keyframes evoLabelKf { 0% { opacity: 0; } 8%, 100% { opacity: 1; } }
        @keyframes evoSparkKf { 0%, 63% { opacity: 0; transform: scale(0) rotate(0deg); } 72% { opacity: 1; transform: scale(1.3) rotate(45deg); } 86% { opacity: 0.8; transform: scale(0.8) rotate(90deg); } 100% { opacity: 0; transform: scale(0.4) rotate(120deg); } }
        .evo-root { animation: evoRootKf 3.6s linear both; }
        @keyframes joinRootKf { from { opacity: 0; } to { opacity: 1; } }
        @keyframes joinLinesKf { 0% { opacity: 0; transform: scale(1.6); } 15% { opacity: 1; } 55% { opacity: 1; transform: scale(1); } 70%, 100% { opacity: 0.25; transform: scale(1); } }
        @keyframes joinRaysKf { 0%, 58% { opacity: 0; transform: rotate(0deg) scale(0.4); } 66% { opacity: 1; transform: rotate(20deg) scale(1); } 100% { opacity: 0.55; transform: rotate(60deg) scale(1); } }
        @keyframes joinRaysIdleKf { from { transform: rotate(60deg); } to { transform: rotate(420deg); } }
        @keyframes joinBallKf {
          0% { transform: translateY(-62vh) rotate(-200deg); } 20% { transform: translateY(0) rotate(0deg); } 24% { transform: translateY(-26px); } 28% { transform: translateY(0); } 30% { transform: translateY(-8px); } 32% { transform: translateY(0); }
          38% { transform: rotate(-18deg); } 42% { transform: rotate(14deg); } 46% { transform: rotate(0deg); } 48% { transform: rotate(-18deg); } 52% { transform: rotate(14deg); } 56% { transform: rotate(0deg); }
          57.5% { transform: scale(1.12); } 60%, 100% { transform: scale(1); }
        }
        @keyframes joinTopKf { 0%, 59% { transform: none; opacity: 1; } 70% { transform: translate(-10px, -70px) rotate(-38deg); opacity: 1; } 82%, 100% { transform: translate(-16px, -96px) rotate(-50deg); opacity: 0; } }
        @keyframes joinBotKf { 0%, 59% { transform: none; opacity: 1; } 70% { transform: translate(8px, 50px) rotate(22deg); opacity: 1; } 82%, 100% { transform: translate(12px, 70px) rotate(30deg); opacity: 0; } }
        @keyframes joinButtonKf { 0%, 34% { opacity: 1; } 36% { opacity: 0.3; } 46% { opacity: 1; } 48% { opacity: 0.3; } 56%, 100% { opacity: 1; } }
        @keyframes joinBurstKf { 0%, 58% { opacity: 0; transform: scale(0.2); } 62% { opacity: 1; transform: scale(1.6); } 76% { opacity: 0.9; transform: scale(1.1); } 100% { opacity: 0.55; transform: scale(1.15); } }
        @keyframes joinFlashKf { 0%, 59% { opacity: 0; } 62% { opacity: 0.95; } 74%, 100% { opacity: 0; } }
        @keyframes joinPopKf { 0%, 59% { opacity: 0; transform: rotate(12deg) scale(0.2); } 64% { opacity: 1; transform: rotate(12deg) scale(1.35); } 72% { transform: rotate(12deg) scale(1); } 86% { opacity: 1; } 100% { opacity: 0; } }
        @keyframes joinNameKf { 0%, 64% { opacity: 0; transform: scale(2.8) rotate(-8deg); } 71% { opacity: 1; transform: scale(0.9) rotate(-3deg); } 76% { transform: scale(1.07) rotate(-3deg); } 82%, 100% { opacity: 1; transform: scale(1) rotate(-3deg); } }
        @keyframes joinLabelKf { 0%, 62% { opacity: 0; letter-spacing: 0.9em; } 74%, 100% { opacity: 1; letter-spacing: 0.3em; } }
        @keyframes joinBandKf { 0%, 70% { transform: translateX(110%) skewY(-4deg); } 80% { transform: translateX(-3%) skewY(-4deg); } 86%, 100% { transform: translateX(0) skewY(-4deg); } }
        @keyframes joinCardKf { 0%, 80% { opacity: 0; transform: translateY(18px); } 94%, 100% { opacity: 1; transform: translateY(0); } }
        @keyframes joinBarKf { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @keyframes joinTapKf { 0%, 90% { opacity: 0; } 100% { opacity: 1; } }
        @keyframes joinTapPulseKf { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
        @keyframes joinSparkKf { 0%, 60% { opacity: 0; transform: translate(0, 0) scale(0) rotate(0deg); } 70% { opacity: 1; transform: scale(1.4) rotate(60deg); } 100% { opacity: 0.9; transform: scale(1) rotate(120deg); } }
        @keyframes joinTwinkleKf { 0%, 100% { opacity: 0.9; transform: scale(1) rotate(120deg); } 50% { opacity: 0.3; transform: scale(0.6) rotate(160deg); } }
        @keyframes showdownInKf { 0% { opacity: 0; transform: scale(1.18) rotate(-1.5deg); } 55% { opacity: 1; transform: scale(0.97) rotate(0.6deg); } 70% { transform: translate(-4px, 2px) scale(1.01); } 80% { transform: translate(4px, -2px); } 90% { transform: translate(-2px, 1px); } 100% { transform: none; } }
        @keyframes showdownLinesKf { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes showdownNameKf { 0%, 25% { opacity: 0; transform: translateX(60%) skewX(-12deg); } 60% { opacity: 1; transform: translateX(-4%) skewX(-12deg); } 100% { opacity: 1; transform: none; } }
        @keyframes showdownRiseKf { 0%, 45% { opacity: 0; transform: translateY(12px); } 100% { opacity: 1; transform: none; } }
        @keyframes showdownPipKf { 0% { transform: scaleY(0.2); opacity: 0; } 100% { transform: none; opacity: 1; } }
        @keyframes showdownGoKf { 0%, 100% { box-shadow: 0 0 0 0 var(--go-glow); } 50% { box-shadow: 0 0 18px 3px var(--go-glow); } }
        .showdown { animation: showdownInKf 0.6s cubic-bezier(.2,.8,.3,1) both; }
        .showdown-lines { animation: showdownLinesKf 60s linear infinite; }
        .showdown-name { animation: showdownNameKf 0.8s cubic-bezier(.2,.8,.2,1) both; }
        .showdown-vs, .showdown-label { animation: showdownRiseKf 0.7s ease-out both; }
        .showdown-taunt { animation: showdownRiseKf 0.95s ease-out both; }
        .showdown-info { animation: showdownRiseKf 1.15s ease-out both; }
        .showdown-pip { animation: showdownPipKf 0.3s ease-out both; }
        .showdown-go { animation: showdownGoKf 1.6s ease-in-out infinite; }
        .join-root { animation: joinRootKf 0.2s ease-out both; }
        .join-lines { opacity: 0.25; animation: joinLinesKf 2.6s ease-out both; }
        .join-rays { opacity: 0.55; animation: joinRaysKf 2.6s ease-out both, joinRaysIdleKf 40s 2.6s linear infinite; }
        .join-ball { animation: joinBallKf 2.6s cubic-bezier(.3,.7,.4,1) both; }
        .join-ball-top { opacity: 0; animation: joinTopKf 2.6s ease-out both; }
        .join-ball-bot { opacity: 0; animation: joinBotKf 2.6s ease-out both; }
        .join-button { animation: joinButtonKf 2.6s step-end both; }
        .join-burst { opacity: 0.55; animation: joinBurstKf 2.6s ease-out both; }
        .join-flash { opacity: 0; animation: joinFlashKf 2.6s ease-out both; }
        .join-pop { opacity: 0; animation: joinPopKf 2.6s ease-out both; }
        .join-name { transform: rotate(-3deg); animation: joinNameKf 2.6s cubic-bezier(.2,.8,.3,1.2) both; }
        .join-label { animation: joinLabelKf 2.6s ease-out both; }
        .join-band { transform: skewY(-4deg); animation: joinBandKf 2.6s cubic-bezier(.2,.8,.2,1) both; }
        .join-card { animation: joinCardKf 2.6s ease-out both; }
        .join-bar { transform-origin: left; animation: joinBarKf 0.5s ease-out both; }
        .join-tap { animation: joinTapKf 2.6s linear both, joinTapPulseKf 1.4s 2.6s ease-in-out infinite; }
        .join-spark { opacity: 0.9; transform: rotate(120deg); animation: joinSparkKf 2.6s ease-out both, joinTwinkleKf 1.8s ease-in-out infinite; }
        .join-ff .join-lines, .join-ff .join-rays, .join-ff .join-burst, .join-ff .join-name, .join-ff .join-label, .join-ff .join-band, .join-ff .join-card, .join-ff .join-bar, .join-ff .join-spark { animation: none; }
        .join-ff .join-tap { animation: joinTapPulseKf 1.4s ease-in-out infinite; }
        .join-ff .join-ball, .join-ff .join-flash, .join-ff .join-pop { display: none; }
        .evo-rays { animation: evoRaysKf 3.6s linear both; }
        .evo-orb { animation: evoOrbKf 3.6s ease-in-out both; }
        .evo-old { animation: evoOldKf 3.6s step-end both; }
        .evo-new { animation: evoNewKf 3.6s step-end both; }
        .evo-new-pop { animation: evoNewPopKf 3.6s ease-out both; }
        .evo-flash { animation: evoFlashKf 3.6s ease-out both; }
        .evo-reveal { animation: evoRevealKf 3.6s ease-out both; }
        .evo-label { animation: evoLabelKf 3.6s ease-out both; }
        .evo-spark { animation: evoSparkKf 3.6s ease-out both; }
        @keyframes synShakeKf { 0%, 100% { transform: translate(0, 0); } 10% { transform: translate(-7px, 3px) rotate(-0.6deg); } 20% { transform: translate(6px, -4px) rotate(0.5deg); } 30% { transform: translate(-5px, 4px); } 40% { transform: translate(5px, -2px) rotate(-0.4deg); } 50% { transform: translate(-4px, 2px); } 60% { transform: translate(3px, -2px); } 70% { transform: translate(-2px, 1px); } 80% { transform: translate(2px, -1px); } 90% { transform: translate(-1px, 0); } }
        .syn-shake { animation: synShakeKf 0.55s linear; }
        @keyframes synSlamKf { 0% { transform: skewY(-6deg) scale(2.4); opacity: 0; } 16% { transform: skewY(-6deg) scale(0.94); opacity: 1; } 26% { transform: skewY(-6deg) scale(1.05); } 34%, 100% { transform: skewY(-6deg) scale(1); opacity: 1; } }
        .syn-slam { transform: skewY(-6deg); animation: synSlamKf 1.5s cubic-bezier(.2,.8,.2,1) both; }
        @keyframes synFadeKf { 0%, 78% { opacity: 1; } 100% { opacity: 0; } }
        .syn-fade { animation: synFadeKf 1.5s linear both; }
        .fx-f1, .fx-f2, .fx-f3 { opacity: 0; }
        .fx-f1 { animation: fxF1Kf 0.52s linear both; }
        .fx-f2 { animation: fxF2Kf 0.52s linear both; }
        .fx-f3 { animation: fxF3Kf 0.52s linear both; }
        @keyframes fxF1Kf { 0%, 18% { opacity: 1; transform: scale(0.8); } 19%, 100% { opacity: 0; } }
        @keyframes fxF2Kf { 0%, 18% { opacity: 0; } 19% { opacity: 1; transform: scale(0.95); } 46% { opacity: 1; transform: scale(1.04); } 47%, 100% { opacity: 0; } }
        @keyframes fxF3Kf { 0%, 46% { opacity: 0; } 47% { opacity: 1; transform: scale(1.02); } 100% { opacity: 0; transform: scale(1.18); } }
        .fx-whiff.fx-f1 { animation: fxW1Kf 0.46s linear both; }
        .fx-whiff.fx-f2 { animation: fxW2Kf 0.46s linear both; }
        @keyframes fxW1Kf { 0% { opacity: 1; transform: translateX(-30%); } 45% { opacity: 1; transform: translateX(0); } 46%, 100% { opacity: 0; } }
        @keyframes fxW2Kf { 0%, 45% { opacity: 0; } 46% { opacity: 1; transform: translateX(0); } 100% { opacity: 0; transform: translateX(25%); } }
        .fx-word { opacity: 0; animation: fxWordKf 0.85s ease-out both; }
        @keyframes fxWordKf { 0% { opacity: 0; transform: rotate(-10deg) scale(0.4); } 18% { opacity: 1; transform: rotate(-10deg) scale(1.18); } 30%, 70% { opacity: 1; transform: rotate(-10deg) scale(1); } 100% { opacity: 0; transform: rotate(-10deg) translateY(-8px); } }
        .hit-jolt { animation: hitJoltKf 0.32s linear; }
        @keyframes hitJoltKf { 0%, 100% { transform: translate(0, 0); } 20% { transform: translate(-5px, 2px); } 40% { transform: translate(4px, -2px); } 60% { transform: translate(-3px, 1px); } 80% { transform: translate(2px, 0); } }
        .dodge-slide { animation: dodgeSlideKf 0.4s cubic-bezier(.2,.8,.3,1); }
        @keyframes dodgeSlideKf { 0%, 100% { transform: translateX(0); opacity: 1; } 30% { transform: translateX(14px); opacity: 0.55; } }
        .jolt-shake { animation: joltShakeKf 0.36s linear; }
        @keyframes joltShakeKf { 0%, 100% { transform: translate(0, 0); } 15% { transform: translate(-4px, 3px); } 35% { transform: translate(4px, -2px); } 55% { transform: translate(-3px, 1px); } 75% { transform: translate(2px, -1px); } }
        .quake-shake { animation: quakeShakeKf 1.1s ease-in-out; }
        @keyframes quakeShakeKf { 0%, 100% { transform: translate(0, 0); } 10% { transform: translate(-3px, 2px); } 20% { transform: translate(3px, -2px); } 30% { transform: translate(-4px, 1px); } 40% { transform: translate(4px, -1px); } 50% { transform: translate(-3px, 2px); } 60% { transform: translate(3px, -1px); } 70% { transform: translate(-2px, 1px); } 85% { transform: translate(1px, 0); } }
        @keyframes cutinBandKf { 0% { transform: translateX(105%) skewY(-4deg); } 13% { transform: translateX(0) skewY(-4deg); } 84% { transform: translateX(-2%) skewY(-4deg); } 100% { transform: translateX(-108%) skewY(-4deg); } }
        .cutin-band { transform: skewY(-4deg); animation: cutinBandKf 1.4s cubic-bezier(.3,.9,.4,1) both; }
        @keyframes cutinLinesKf { to { background-position: -240px 0; } }
        .cutin-lines { animation: cutinLinesKf 0.3s linear infinite; }
        @keyframes cutinTextKf { 0%, 10% { transform: skewX(-8deg) scale(1.35); opacity: 0; } 24% { transform: skewX(-8deg) scale(0.97); opacity: 1; } 32%, 100% { transform: skewX(-8deg) scale(1); opacity: 1; } }
        .cutin-text { animation: cutinTextKf 1.4s ease-out both; }
        @keyframes calloutKf { 0% { transform: rotate(-7deg) scale(2.6); opacity: 0; } 14% { transform: rotate(-7deg) scale(0.92); opacity: 1; } 22% { transform: rotate(-7deg) scale(1.05); } 30%, 82% { transform: rotate(-7deg) scale(1); opacity: 1; } 100% { transform: rotate(-7deg) scale(1.03); opacity: 0; } }
        .callout-stamp { animation: calloutKf 1.6s cubic-bezier(.2,.8,.3,1) both; }
        @keyframes edgePulseKf { 0%, 100% { opacity: 0.35; } 50% { opacity: 1; } }
        .edge-pulse { animation: edgePulseKf 1.6s ease-in-out infinite; }
        @keyframes heartbeatKf { 0% { opacity: 0.2; } 9% { opacity: 0.95; } 18% { opacity: 0.35; } 27% { opacity: 1; } 45%, 100% { opacity: 0.2; } }
        .heartbeat { animation: heartbeatKf 1.1s ease-out infinite; }
        .arena-surge { animation: arenaPulse 1.6s ease-in-out infinite; }
        @keyframes arenaRainKf { to { background-position: 0 60px; } }
        @keyframes stormFlashKf { 0%, 57%, 100% { opacity: 0; } 58% { opacity: 1; } 59.5% { opacity: 0.1; } 61% { opacity: 0.8; } 63.5% { opacity: 0; } }
        .storm-flash { opacity: 0; animation: stormFlashKf 6.5s linear infinite; }
        @keyframes bossJoltKf { 0%, 100% { transform: translateX(0); filter: none; } 20% { transform: translateX(-4px); filter: brightness(1.8); } 45% { transform: translateX(3px); } 70% { transform: translateX(-2px); } }
        .boss-jolt { animation: bossJoltKf 0.4s ease-out; }
        @keyframes heatRiseKf { 0% { transform: scaleY(0); opacity: 0; } 28% { transform: scaleY(1); opacity: 1; } 72% { opacity: 1; } 100% { transform: scaleY(1); opacity: 0; } }
        .heat-rise { transform-origin: 50% 100%; animation: heatRiseKf 2.5s ease-out both; }
        @keyframes heatEmbersKf { 0% { background-position: 0 0; opacity: 0; } 15% { opacity: 1; } 80% { opacity: 1; } 100% { background-position: 0 -360px; opacity: 0; } }
        .heat-embers { animation: heatEmbersKf 2.5s linear both; }
        @keyframes floodKf { 0% { transform: translateY(100%); } 34% { transform: translateY(40%); } 58% { transform: translateY(44%); } 88% { transform: translateY(88%); opacity: 1; } 100% { transform: translateY(90%); opacity: 0; } }
        .flood-water { animation: floodKf 2.5s cubic-bezier(.3,.7,.4,1) both; }
        @keyframes floodCrestKf { to { background-position: 80px 0; } }
        .flood-crest { animation: floodCrestKf 0.9s linear infinite; }
        @keyframes floodBubblesKf { to { background-position: 0 -140px; } }
        .flood-bubbles { animation: floodBubblesKf 1.6s linear infinite; }
        @keyframes legendCalloutKf { 0% { transform: scale(1.6); opacity: 0; } 20% { transform: scale(0.96); opacity: 1; } 30%, 78% { transform: scale(1); opacity: 1; } 100% { opacity: 0; } }
        .legend-callout { animation: legendCalloutKf 2.5s ease-out both; }
        @keyframes legendRiseKf { to { background-position: 0 -90px; } }
        @keyframes legendWavesKf { to { background-position: 80px 0; } }
        @keyframes badgeSpinInKf { 0% { transform: scale(3) rotate(-540deg); opacity: 0; } 60% { transform: scale(0.92) rotate(8deg); opacity: 1; } 80% { transform: scale(1.05) rotate(-3deg); } 100% { transform: scale(1) rotate(0); opacity: 1; } }
        .badge-spin-in { animation: badgeSpinInKf 1s cubic-bezier(.2,.8,.25,1) both; }
        @keyframes stampLandKf { 0% { transform: scale(1.9); } 40% { transform: scale(0.8); } 70% { transform: scale(1.12); } 100% { transform: scale(1); } }
        .stamp-land { animation: stampLandKf 0.45s cubic-bezier(.2,.9,.3,1.3); }
        @keyframes caseThumpKf { 0%, 100% { transform: translateY(0); } 30% { transform: translateY(5px); } }
        .case-thump { animation: caseThumpKf 0.35s ease-out; }
        @keyframes sparkRayKf { from { transform: rotate(var(--r)) translateX(10px) scaleX(0.3); opacity: 1; } to { transform: rotate(var(--r)) translateX(36px) scaleX(1); opacity: 0; } }
        .spark-ray { opacity: 0; animation: sparkRayKf 0.7s ease-out both; }
        @keyframes sparkRingKf { from { transform: scale(0.4); opacity: 1; } to { transform: scale(2.3); opacity: 0; } }
        .spark-ring { opacity: 0; animation: sparkRingKf 0.6s ease-out both; }
        .stamp-title { animation: finishPopKf 0.45s ease-out; }
        @keyframes nodePulseKf { 0%, 100% { opacity: 0.35; } 50% { opacity: 1; } }
        .node-pulse { animation: nodePulseKf 1.3s ease-in-out infinite; }
        .stamp-backdrop { animation: fadeIn 0.25s ease; }
        @media (prefers-reduced-motion: reduce) {
          .fx-f1, .fx-f3, .fx-whiff.fx-f1 { display: none; }
          .fx-f2, .fx-whiff.fx-f2 { animation: aceFadeKf 0.6s linear both; transform: none; }
          .fx-word { animation: aceFadeKf 0.85s linear both; transform: rotate(-10deg); }
          .hit-jolt, .dodge-slide { animation: none; }
          .node-pulse { animation: none; opacity: 1; }
          .jolt-shake, .quake-shake, .cutin-lines, .edge-pulse, .heartbeat, .arena-surge, .boss-jolt, .flood-crest, .flood-bubbles, .stamp-title, .stamp-backdrop, .case-thump { animation: none; }
          .cutin-band { animation: aceFadeKf 1.4s linear both; transform: skewY(-4deg); }
          .cutin-text { animation: none; transform: skewX(-8deg); }
          .callout-stamp { animation: aceFadeKf 1.6s linear both; transform: rotate(-7deg); }
          .storm-flash { animation: none; opacity: 0; }
          .heat-rise, .heat-embers, .flood-water, .legend-callout { animation: aceFadeKf 2.5s linear both; transform: none; }
          .syn-shake, .syn-fade { animation: none; }
          .syn-slam { animation: none; transform: skewY(-6deg); }
          .evo-root, .evo-rays, .evo-orb, .evo-old, .evo-new, .evo-new-pop, .evo-flash, .evo-reveal, .evo-label, .evo-spark { animation: none; }
          .join-root, .join-lines, .join-rays, .join-burst, .join-name, .join-label, .join-band, .join-card, .join-bar, .join-tap, .join-spark { animation: none; }
          .join-ball, .join-flash, .join-pop { display: none; }
          .showdown, .showdown-lines, .showdown-name, .showdown-vs, .showdown-label, .showdown-taunt, .showdown-info, .showdown-pip, .showdown-go { animation: none; }
          .screen, .finish-flash, .finish-pop, .loading-pulse, .sheet-rise, .badge-pop, .arena-layer, .vs-slide-r, .vs-slide-l, .vs-pop { animation: none; }
          .ace-sweep { animation: none; transform: skewY(-7deg); }
          .ace-fade { animation: none; }
        }
      `}</style>
      <PaperGrain />
      <div className="screen" key={phase}>
        {phase === 'title' && <TitleScreen onStart={() => setPhase('setup')} onStartCpu={() => setPhase('vs-setup')} onStartStory={() => setPhase('story')} />}
        {phase === 'story' && <StoryMode onHome={reset} />}
        {phase === 'setup' && <SetupScreen onStart={startDraft} onBack={() => setPhase('title')} />}
        {phase === 'vs-setup' && <VsSetupScreen onContinue={enterGyms} onBack={() => setPhase('title')} />}
        {phase === 'gym-hub' && challenger && <GymHubScreen challenger={challenger} region={region} onRegion={setRegion} onChallenge={startGymChallenge} onBack={reset} />}
        {phase === 'drafting' && (
          <DraftScreen trainers={trainers} pool={pool} rosters={rosters} pickOrder={pickOrder} pickIndex={pickIndex} onPick={draftPick}
            onReset={gym ? backToGyms : reset} cpuSide={gym ? 1 : null} backLabel={gym ? 'GYMS' : 'NEW DRAFT'} leader={leader} />
        )}
        {phase === 'review' && (
          <ReviewScreen trainers={trainers} rosters={rosters} onBattle={beginBattle} onReset={gym ? backToGyms : reset} gym={leader} backLabel={gym ? 'GYMS' : 'NEW DRAFT'} doubles={!gym && pvpDoubles} />
        )}
        {phase === 'battle' && (
          <BattleScreen trainers={trainers} rosters={rosters} audioEnabled={battleOptions.audio} quickBattle={battleOptions.quick && !gym}
            onBack={() => setPhase('review')} onPlayAgain={gym ? backToGyms : reset} onHome={reset}
            gym={gym ? { leader, challengerIsGuest: trainers[0].isGuest } : null} onGymResult={noteProgress} doubles={!gym && pvpDoubles} />
        )}
      </div>
    </div>
  );
}

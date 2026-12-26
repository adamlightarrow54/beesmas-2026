/* Combo shapes, bee rarities and gifted bonuses come from HiveUtils (github.com/hiveutils/hiveutils) and were
   checked against a second independent list on 26 December 2026: all 204 combos matched.

MIT License

Copyright (c) 2026 GrandDom

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
/* one combo per line: name | effect | mutation every bee needs | slots as Bee.column.row (a star = must be gifted; row 1 is the bottom; even columns sit half a hex higher) | first discovery reward */
const COMBOS=`Battle Momentum|Haste grants +2% Bee Attack Speed per stack||Hasty.1.1,Ninja.1.2,Lion.1.3|Stinger × 5
Jugglers|+1 Lob Bounce; Fetch lobs Buzz Bomb||Bomber.1.1,Puppy.1.2,Bomber.1.3|Atomic Treat
Detonation Team|+1 Max Bomb Combo Stacks||Commander.1.2,Demo.2.1,Bomber.2.2|Micro-Converter × 5
Honey Fountain|Honey Marks lob Honey Gift when first activated||Carpenter.1.1,Stubborn.2.1,Honey.2.2|Oil × 3
Colors Of The World Unite|Red and Blue Pulse each lob a Colorless Pulse; +25% Pulse Pollen; +25% Instant Pulse Conversion||Crimson.1.2,Demo.2.1,Lion.2.2,Cobalt.3.2|Super Smoothie
Mythic Trio|+5% Mythic Bee Pollen||Tadpole.1.2,Vector.2.1,Spicy.3.2|Super Smoothie
Snowball Fighters|+20% chance for Blue Bomb to lob Blue Bomb||Bumble.1.1,Frosty.2.1,Ninja.3.1|Blue Extract × 3
Molotovers|+20% chance for Red Bomb to lob Red Bomb||Rascal.1.2,Demo.2.1,Demon.3.2|Loaded Dice
Limit Breakers|+1 Max Color Boost Stacks||Diamond.1.1,Windy.1.2,Shy.2.1|Glitter
Locked In|+1 Max Focus Stacks||Looker.1.1,Photon.2.1,Precise.3.2|Tropical Drink
Flow State|+10% Focus Duration|Energy|Music*.1.2,Commander*.2.1,Looker*.3.1|Purple Potion
Cat Nap|+25% Tabby Bee Pollen; Tabby Love lobs 2 Inspires||Stubborn*.1.1,Exhausted*.1.2,Tabby*.2.2|Night Bell
Malice|+25% Unique Instant Bomb Conversion||Demon.1.2,Vicious.1.3,Demon.2.1|Stinger × 10
Rare Squad|+20% Rare Bee Pollen||Brave.1.1,Cool.2.1,Stubborn.3.1,Rad.4.1,Looker.5.1|Star Jelly
Epic Squad|+20% Epic Bee Pollen||Bubble.1.1,Riley.2.1,Honey.3.1,Bucko.4.1,Fire.5.1|Star Jelly
Legendary Squad|+20% Legendary Bee Pollen||Music.1.1,Lion.2.1,Baby.3.1,Ninja.4.1,Carpenter.5.1|Star Jelly
Basic Squad|+20% Basic Bee Pollen||Basic.1.1,Basic.2.1,Basic.3.1,Basic.4.1,Basic.5.1|Star Jelly
Gummy Force|+5% Honey Per Goo; Bombs lob Globs||Commander*.1.2,Precise*.1.3,Bomber*.2.1,Gummy*.2.3|Glue × 3
The Radicals|+1 Max Red Boost Stacks||Rad.1.1,Rad.1.2,Rad.1.3,Riley.2.2|Red Extract × 3
The Non-Chalanters|+1 Max Blue Boost Stacks||Bucko.1.2,Cool.2.1,Cool.2.2,Cool.2.3|Blue Extract × 3
Hot Potato|Fuzz Bombs lob Inferno||Demon*.1.2,Fire*.1.3,Fuzzy*.2.1,Demon*.2.2|Red Extract × 3
Ray Of Light|Beamstorm fully Pollinates hit flowers||Fuzzy.1.1,Photon*.1.2,Fuzzy.1.3|Glue × 2
The Observed|+10% Critical Power||Basic.1.1,Looker.1.2,Looker.2.1|Oil × 2
The Defenders|+2 Rare Bee Attack||Brave.1.2,Basic.2.1,Brave.2.2|Stinger × 5
Peekaboo|Baby Love lobs Buzz Bomb||Shocked.1.2,Baby.2.1,Looker.3.1|Field Dice × 5
Traffic Jam|+1 Max Rage Stacks||Rage.1.2,Stubborn.2.1,Stubborn.2.2|Strawberry × 50
Hot Air Balloon|Balloons over Flames lob 1 Buzz Bomb every 5 seconds; x1.2 Hive Balloon Convert Rate||Demon*.1.1,Fire*.1.2,Buoyant.2.2,Fire*.3.2|Red Balloon × 3
The Infants|+10% Baby Love Duration||Puppy*.1.1,Tadpole*.1.2,Baby*.1.3|Star Jelly
The Synthesizers|+20% Melody Duration||Digital.1.3,Music.2.1,Music.2.2,Cool.3.1|Micro-Converter × 5
Triangle Trap|Enemies caught in a Triangulate are Impaled||Vector.1.1,Vicious.2.1,Vector.2.2,Vector.3.1|Stinger × 10
Pyronado|Flames hit by Tornado lob Red Bombs||Demon.1.1,Windy.2.1,Fire.2.2,Spicy.3.1|Atomic Treat
Explosively Cool|+10% chance for Blue Boost to lob Buzz Bomb||Cool.1.2,Bomber.2.1,Cool.3.2|Blue Extract × 2
Call of The Pride|Scratch causes every Lion Bee to lob a Buzz Bomb+||Lion.1.1,Tabby.2.1,Lion.3.2|Smooth Dice × 3
Tis The Season|Festive Gift lobs Snowflakes (during Beesmas Only)||Frosty*.1.2,Frosty*.2.1,Festive*.2.2,Frosty*.3.2|Snowflake × 10
Wish Upon A Star|Melody has a 25% chance to spawn a Shooting Star||Music*.1.2,Music*.1.3,Music*.2.1|Glitter
Timmy's Wish|Lion Bees have a 10% chance to spawn a Shooting Star when gathering||Lion*.1.1,Lion*.2.1,Lion*.2.2|Star Jelly
Wishful Wealth|Honey Gifts spawns a Shooting Star||Honey*.1.1,Honey*.2.1,Honey*.3.2|Honeysuckle × 50
Fervent Wish|+10% Dark Flame Pollen; Dark Flames have a 5% chance to summon a Shooting Star when spawned|Ability Rate|Fire*.1.2,Spicy*.1.3,Diamond*.2.1,Spicy*.3.2|Caustic Wax
Floating Wish|+10% Capacity; Hitting a Balloon with a Tidal Wave spawns a Shooting Star|Ability Rate|Tadpole*.1.1,Buoyant*.1.3,Bumble*.2.1,Shocked*.2.2|Black Balloon
Leader's Wish|x1.2 Tool Pollen; Every 40th Collector Swing spawns a Shooting Star||Carpenter*.1.1,Bucko*.1.2,Commander*.2.2,Lion*.3.1,Riley*.3.2|Glue × 3
Chubby Cheeks|+25% Capacity||Bumble*.1.2,Bumble*.2.1,Bumble*.3.2|Blue Extract × 3
Mischief Maker|+1 Lob Bounce; Defeating an enemy on a field lobs a Red Bomb||Rascal.1.1,Rascal.1.2,Rascal.2.1|Red Balloon
Swift Scooper|+10% Collector Speed||Hasty.1.3,Hasty.2.1,Hasty.2.2|Oil × 3
Crater Conversion|+50% Unique Instant Buzz Bomb Conversion||Exhausted.1.1,Demo.2.1,Exhausted.3.1,Demo.4.1|Enzymes × 5
Myth-O-Logy|x1.1 Capacity; Mythic Bees have a 5% chance to lob copies of their ability when spawning an Ability Token||Precise.1.2,Tadpole.1.3,Fuzzy.2.1,Vector.2.3,Buoyant.3.2,Spicy.3.3|Super Smoothie
Traitor|Bubbles have a 10% chance to lob Red Bomb||Demon.1.2,Riley.2.1,Bubble.3.1|Hard Wax × 3
Cayennester|x1.1 Red Field Capacity||Spicy.1.1,Bumble.1.2,Spicy.1.3|Red Balloon × 3
Tough Crowd|Focus has a 20% chance to lob Rage||Looker.1.1,Commander.2.1,Rage.3.2|Stinger × 5
Microboosters|+5% Pollen||Cool.1.2,Basic.2.1,Rad.3.2|Field Dice × 3
Bumble Buddies|+10% Capacity||Bumble.1.1,Basic.2.1,Bumble.3.1|Pink Balloon × 3
Sillies|+25% Capacity||Rascal.1.1,Basic.2.1,Bumble.3.1,Bubble.3.2|Jelly Beans × 5
TNT Time|+20% Bomb Pollen||Bomber.1.3,Bomber.2.1,Demo.2.2|Oil × 3
Red Handed|+20% Red Field Capacity||Bumble.1.1,Shy.1.2,Shy.2.1|Red Extract × 3
Big Jug|+20% White Field Capacity||Carpenter.1.1,Bumble.2.1,Bomber.3.2|Tropical Drink
Flower Power|Blooms may summon a Shooting Star. Chance increases with Bloom level.||Shy*.1.1,Fuzzy*.1.2,Baby*.2.1,Fuzzy*.3.1,Shy*.3.2|Bloom Shaker × 3
Teddy Toss|Bear Morph lobs Inspire||Shy*.1.2,Exhausted*.2.1,Bear*.2.2,Baby*.3.2|Jelly Beans × 10
Furry Frenzy|+20% chance for Buzz Bomb to lob Buzz Bomb||Fuzzy.1.1,Bear.2.1,Lion.3.1|Bloom Shaker
Frisbee Team|+20% chance for Blue Boost to lob Buzz Bomb||Bucko.1.1,Commander.2.1,Puppy.3.1|Atomic Treat
Big Snowman|+20% Blue Field Capacity||Looker.1.2,Frosty.2.1,Frosty.2.2|Soft Wax × 3
Hateful Heart|+20% Red Field Capacity||Bumble.1.2,Demon.2.1,Demon.2.2|Micro-Converter × 5
Secret Assault|Ninja Bees have a 50% chance to lob Blue Bomb when gathering||Ninja.1.1,Ninja.1.2,Ninja.2.2|Stinger × 5
Unbelievable Bloat|+20% Capacity||Shocked.1.2,Bumble.2.1,Bumble.2.2,Shocked.3.2|Pink Balloon × 3
Sensei's Speed|+100% Brave Bee Attack Speed; +25% Brave Bee Movespeed; +2 Brave Bee Attack||Brave.1.1,Ninja.2.1,Brave.3.1|Stinger × 5
Unexpected Surprise|+20% Capacity; Bombs have a 0.5% chance to lob Inspire|Critical Chance|Shy*.1.2,Buoyant.2.1,Shocked*.3.2|White Balloon
Inciner-Hate|+20% Unique Instant Conversion||Demon.1.1,Demon.1.2,Photon.1.3|Micro-Converter × 5
Soda Sippers|+5% Refreshing Nectar|Convert Rate|Bubble.1.2,Stubborn.1.3,Fuzzy.2.1|Refreshing Vial
Pre-Workout|+5% Invigorating Nectar|Attack|Fuzzy.1.1,Rage.2.1,Lion.2.2|Invigorating Vial
Meal Replacement|+5% Satisfying Nectar|Convert Rate|Rad.1.1,Honey.1.2,Fuzzy.2.2|Satisfying Vial
Brilliant Blend|+5% Motivating Nectar|Ability Rate|Fuzzy.1.3,Commander.2.1,Diamond.2.2|Motivating Vial
Sleepy-Time Tea|+5% Comforting Nectar|Convert Rate|Baby.1.3,Exhausted.2.1,Fuzzy.2.2|Night Bell
Nectar Of The Gods|+5% Nectar|Convert Rate|Shy*.1.1,Fuzzy*.2.1,Shy*.3.1|Nectar Shower Vial
King Of Fighters|+1 Bee Attack|Attack|Brave*.1.1,Rage*.1.2,Lion*.1.3|Stinger × 10
Red Team Go!|+15% Red Pollen||Rad.1.2,Rascal.2.1,Riley.3.2|Blue Extract × 3
Blue Team Go!|+15% Blue Pollen||Bucko.1.1,Bumble.2.1,Cool.3.1|Blue Extract × 3
The Undyed|+10% White Pollen||Hasty.1.2,Brave.2.1,Bomber.3.2|Gumdrops × 5
The Handsome|Honey Gift has a 75% chance to lob Honey Gift||Honey.1.2,Honey.2.1,Honey.3.1|Honeysuckle × 25
Red Riches|+10% Red Pollen; +10% Honey From Tokens; Honey Gift lobs Red Boost|Convert Rate|Diamond.1.1,Diamond.2.1,Riley.3.2|Red Balloon × 3
Crystal Snowballs|+10% Convert Rate; +10% Blue Pollen; Honey Gift lobs Blue Bomb+|Convert Rate|Diamond.1.1,Diamond.1.2,Frosty.2.1|Glitter
Winds Of Wealth|Honey Gift lobs White Boost||Honey*.1.1,Windy*.1.2,Diamond*.1.3|Glitter
Hot Shot|+5% Critical Power; +15% Unique Instant Red Conversion||Demon.1.1,Crimson.2.1,Precise.3.2|Red Extract × 3
Stuck In Our Ways|Pollen Marks lob Buzz Bomb+ when first activated||Stubborn.1.2,Demo.2.1,Stubborn.3.1|Glue
Popular Pupil|+20% Instant Blue Bomb Conversion||Cool.1.1,Cool.2.1,Cobalt.3.2|Blue Extract × 3
My Mixtape|Melody has a 5% chance to lob Inferno||Spicy.1.2,Fire.1.3,Music.2.1|Red Balloon × 3
Chain Of Stars|Inspire has a 25% chance to spawn a Shooting Star||Diamond*.1.1,Basic*.2.1,Photon*.3.1,Rad*.4.1|Star Jelly
Happy Cat|Scratch Pollinates flowers; Scratch lobs Inspire||Tabby*.1.2,Rascal*.2.1,Fuzzy*.2.2|Atomic Treat
Emboldening Song|Melody grants +25% Capacity||Buoyant.1.2,Bumble.1.3,Music.2.1|Whirligig × 5
Normies|+10% Pollen; +10% Capacity||Hasty.1.1,Stubborn.1.2,Bomber.1.3,Bumble.1.4,Brave.1.5|Field Dice × 5
Forest Fire|Bear Morphs grant +25% Unique Instant Conversion; Bear Morph grants +25% Flame Pollen||Demon.1.1,Bear.2.1,Fire.3.1|Hard Wax × 3
Hyper Pop|+10% Bubble Pollen; Melody spawns 2 Bubbles on the field|Energy|Tadpole*.1.2,Stubborn*.1.3,Music*.2.1|Pink Balloon × 5
Melting Malice|+20% Unique Instant Conversion||Demon*.1.2,Demon*.2.1,Demon*.3.2|Hard Wax × 3
Red Buds|Blooms lob Red Boost||Riley.1.1,Rad.1.2,Shy.1.3|Bloom Shaker
Blue Buds|Blooms lob Blue Bomb+||Bucko.1.1,Bumble.1.2,Shy.1.3|Bloom Shaker
Buzz Buds|Blooms lob Buzz Bomb+||Shy.1.3,Shocked.2.1,Demo.2.2|Bloom Shaker
Sip Of Life|+5% Honey Per Goo; Bees have a 10% chance to lob Inspire when sipping from Planters|Gather Amount|Shy*.1.2,Gummy*.2.1,Shy*.3.2|Ticket Planter
The Three Kings|+10% Pollen; +10% Capacity||Lion.1.1,Lion.1.2,Lion.2.1|Pineapple × 100
Safari|+10% Pollen||Hasty.1.2,Looker.2.1,Shocked.3.2,Lion.4.1|Field Dice × 5
Little Legion|+1 Bee Attack||Stubborn.1.1,Brave.2.1,Hasty.2.2,Bomber.3.1|Stinger × 5
Epic Winners|Epic Bees have a 5% chance to lob Inspire when gathering||Frosty*.1.1,Commander*.2.1,Honey*.3.1,Exhausted*.4.1,Rage*.5.1|Star Jelly
Prairie Dogs|Fetch lobs Focus||Looker.1.1,Commander.1.2,Puppy.1.3|Atomic Treat
Tri-Top Triad|Triangulates spawn a Shooting Star for every Red or Blue Boost they collect||Bucko*.1.1,Vector*.2.1,Riley*.3.1|Purple Potion
Courage|+4 Brave Bee Attack||Brave.1.2,Brave.2.1,Brave.2.2,Brave.3.2|Stinger × 5
Lucky Stars|+10% Loot Luck||Diamond*.1.2,Festive*.2.1,Baby*.2.2,Honey*.3.2|Star Jelly
Rock Star|Melody grants +25% Super-Crit Power; Melody has a 50% chance to spawn a Shooting Star|Critical Chance|Buoyant*.1.2,Spicy*.1.3,Vector*.1.4,Music*.2.1,Music*.2.2|Star Jelly
Baby Hate|Baby Love grants +25% Unique Instant Conversion|Convert Rate|Demon.1.2,Baby.2.1,Demon.2.2|Stinger × 5
Melting Point|+20% Unique Instant Conversion|Convert Rate|Frosty.1.2,Honey.2.1,Demon.3.1|Soft Wax × 5
Evapor-Hate|Blue Boost grants +5% Unique Instant Conversion per Stack||Cool.1.1,Demon.2.1,Bucko.3.2|Micro-Converter × 5
Fusion Bomb|+20% Unique Instant Bomb Conversion; +20% Bomb Pollen||Bubble.1.1,Bomber.2.1,Fire.3.1|Swirled Wax
Lickity Split|+25% Unique Instant Bomb Conversion; Frogs lob Buzz Bomb+ when they lick a Balloon||Bomber.1.3,Tadpole.2.2,Demo.3.2,Buoyant.4.1|Black Balloon
Demo Derby|Haste lobs Buzz Bomb||Demo.1.3,Hasty.2.1,Demo.2.2,Hasty.2.3|Field Dice × 5
Distraction|Focus lobs Buzz Bomb||Demo.1.1,Demo.1.2,Looker.1.3,Looker.2.1|Field Dice × 5
Brave Bomber|Brave Bee lobs Buzz Bomb+ when Gathering||Brave.1.1,Demo.1.2,Demo.2.1,Brave.2.2|Field Dice × 5
Buzzble Buddies|Bubbles have a 5% chance to lob Buzz Bomb+||Demo.1.2,Bubble.1.3,Bubble.2.1,Demo.2.2|Field Dice × 5
Red Faction|+1 Max Red Boost Stacks||Precise*.1.1,Riley*.1.2,Rad*.2.2|Red Extract × 5
Static Fur|+25% Bee Gather Pollen; +25% Instant Bee Gather Conversion|Gather Amount|Lion.1.1,Fuzzy.2.1,Basic.3.2|Glue × 3
Quick Converters|x1.1 Convert Rate|Convert Rate|Brave.1.1,Diamond.1.2,Honey.1.3|Enzymes × 5
Bloat Buddies|+20% Capacity||Shocked.1.1,Bumble.2.1,Bubble.3.2|Blue Extract × 3
Viscous Bee|+1 Blue Bee Attack; Honey Mark lobs Blue Bomb+|Attack|Honey.1.2,Vicious.2.1,Honey.3.1|Stinger × 10
Money Mark|Pollen Marks lob Honey Gift when first activated||Honey.1.1,Stubborn.1.2,Honey.1.3|Honeysuckle × 10
Detonation Marks|Marks lob Buzz Bomb when first activated||Demo.1.1,Honey.1.2,Bomber.2.1,Carpenter.2.2|Micro-Converter × 5
The Diligent|+50% Unique Instant Bee Gather Conversion|Gather Amount|Fuzzy.1.1,Demon.1.2,Vector.1.3|Micro-Converter × 5
Getting Revenge|+15% White Pollen; +15% Red Pollen; +5% Unique Instant Conversion; -30% Blue Pollen||Precise.1.1,Vector.1.2,Bucko.2.1|Stinger × 10
Chain Of Command|Token Links lob Buzz Bomb||Commander*.1.2,Shocked*.2.1,Commander*.3.1|Tropical Drink
Anger Unmanagement|Rage grants +10% Critical Power per stack|Attack|Rage.1.1,Looker.1.2,Rage.1.3|Stinger × 5
The Furious|Rage grants +1% Super Crit Chance per stack|Critical Chance|Precise*.1.2,Rage*.2.1,Rage*.2.2|Hard Wax × 3
Candlestack|Bomb Combo grants +10% Flame Pollen per stack||Fire.1.1,Fire.1.2,Fire.1.3|Red Balloon
Better Off Alone|+5% Pollen; +5% Red Pollen; +5% White Pollen; +5% Blue Pollen; +5% Capacity; +5% Convert Rate; +5% Convert Rate At Hive; +5% Honey At Hive; +5% Honey From Tokens; +5% Unique Instant Conversion||Diamond*.1.2,Lion*.2.1,Demon*.3.2|Star Jelly
Imploders|+10% Bomb Pollen; +10% Bubble Pollen||Bubble.1.2,Hasty.2.1,Commander.2.2|Field Dice × 5
Tri-Toss|+10% White Pollen; Buzz Bombs collected with Triangulate lob Buzz Bomb+||Demo.1.1,Vector.1.2,Commander.2.1|Loaded Dice
Goo Unit|+5% Honey Per Goo; +5% Honey From Tokens||Honey.1.1,Brave.2.1,Gummy.3.2|Gumdrops × 25
Bounce Brigade|+2 Lob Bounces; +20% Lob Pollen||Buoyant.1.2,Demo.1.3,Bomber.2.1,Precise.2.2|Jelly Beans × 5
Boundary Bouncers|+1 Lob Field Boundary Bounce; +20% Lob Pollen||Rascal.1.2,Carpenter.2.1,Exhausted.3.1|Jelly Beans × 5
The Pluckers|+10% Bubble Pollen; Catching a Bloom Petal spawns a Bubble on the field||Shy*.1.3,Tadpole.2.1,Tadpole.2.2,Stubborn*.3.1|Pink Balloon × 5
Super Rangers|Photon Bee learns Colorless Pulse; Colorless Pulse lobs Red and Blue Pulse; +25% Instant Pulse Conversion||Crimson*.1.2,Photon*.2.1,Cobalt*.3.2|Super Smoothie
Big Brothers|+10% Pollen; +10% Bee Attack||Ninja*.1.2,Baby*.2.1,Brave*.3.1|Stinger × 5
Feel The Force|+25% Bomb Pollen; +25% Unique Instant Bomb Conversion|Gather Amount|Lion.1.1,Bomber.2.1,Ninja.2.2|Micro-Converter × 5
The Kindlers|Catching a Bloom Petal has a 50% chance to spawn a Flame on the field|Gather Amount|Shy*.1.3,Carpenter*.2.1,Fire*.2.2|Red Balloon × 3
Rest Azured|+10% Blue Pollen; +10% Blue Bomb Pollen; +10% Bee Energy|Gather Amount|Ninja.1.1,Diamond.1.2,Exhausted.1.3|Night Bell
Spelunky Pup|Puppy Love lobs Treats||Honey.1.1,Puppy.2.1,Rascal.3.1|Atomic Treat
Petals in the Wind|Blooms have a 5%-75% chance to lob White Boost. Chance increases with Bloom Level.||Fuzzy*.1.1,Shy*.1.2,Windy*.2.2|Bloom Shaker
Natural Disaster|Tornado lobs Buzz Bombs+||Demo.1.1,Demon.2.1,Windy.2.2|Stinger × 5
Brilliant Bombs|+10% Blue Pollen; +10% Bomb Pollen; Honey Gift lobs Buzz Bomb+||Demo*.1.2,Bucko*.2.1,Diamond*.2.2|Glitter
Flames of Fury|+10% Flame Pollen; Inferno lobs Rage; Rage grants +10% Flame Pollen per stack|Critical Chance|Spicy*.1.1,Rage*.2.1,Spicy*.3.1|Red Balloon × 3
Bet It All On Boosts|+3 Max Color Boost Stacks; x0.5 Color Boost duration|Ability Rate|Riley*.1.1,Hasty*.2.1,Honey*.2.2,Bucko*.3.1|Atomic Treat
Fleeting Focus|+2 Max Focus Stacks; x0.5 Focus Duration|Ability Rate|Baby.1.1,Looker.2.1,Hasty.2.2|Whirligig × 5
The Sprinters|+2 Max Haste Stacks; x0.5 Haste Duration|Ability Rate|Shy.1.1,Ninja.1.2,Hasty.2.2|Whirligig × 5
Tenuous Collaboration|Color Boosts grant +1% Pollen per stack; x0.75 Color Boost Duration||Bucko.1.2,Cool.2.1,Rad.2.2,Riley.3.2|Purple Potion
Boosted Bombs|+10% Bomb Pollen; Buzz Bombs have a 25-75% chance to lob Red or Blue Boost at random. Chance scales with bee lvl.|Ability Rate|Bucko.1.2,Demo.2.1,Riley.3.2|Smooth Dice × 3
Balloon Barrage|+10% Bomb Pollen; +10% Lob Pollen; Hitting a Balloon with a Tidal Wave always lobs a Buzz Bomb+|Gather Amount|Bomber.1.1,Buoyant.2.1,Exhausted.3.2|Whirligig × 5
Epic Jugglers|+10% Lob Pollen; +10% Unique Lob Instant Conversion; +100% Epic Bee Ability Rate; Epic Bees lob Abilities instead of making Ability Tokens|Ability Rate|Shocked.1.1,Frosty.1.2,Exhausted.1.3,Commander.1.4|Loaded Dice
Gotta Go Fast|+1% Bee Movespeed; +5% Bee Attack Speed|Movespeed|Hasty.1.1,Ninja.2.1,Lion.3.2|Oil × 3
Blitzkrieg Pop|Haste lobs Buzz Bomb; Haste spawns a Bubble on the Field|Movespeed|Demo.1.2,Precise.1.3,Tadpole.2.1,Ninja.2.2,Hasty.3.2|Black Balloon
Fast Fetchers|+50% Lob Pollen; +25% Lob Speed|Movespeed|Hasty.1.2,Puppy.2.1,Demo.3.1|Oil × 3
Tiny Dancers|+50% Lob Pollen; -40% Lob Size|Gather Amount|Precise.1.2,Baby.2.1,Bomber.3.1|Tropical Drink
Rascal Traps|+1 Lob Field Boundary Bounce; +10% Red Bomb Pollen; Blooms lob Red Bomb||Rascal.1.1,Shy.1.2,Basic.2.1|Bloom Shaker
Bluems|Blooms lob Blue Boost||Basic.1.2,Cool.2.1,Shy.2.2|Bloom Shaker
Honey Buds|+10% Honey From Tokens; Blooms lob Honey Gift||Shy.1.3,Stubborn.2.1,Honey.2.2|Enzymes × 3
Duping Dippers|Bees lob one of their abilities when sipping from a Planter|Ability Rate|Digital.1.2,Basic.2.1,Shy.2.2|Caustic Wax
Cosmic Coconuts|Catching a Coconut has a 50% chance to spawn a Shooting Star||Looker*.1.1,Fuzzy*.1.2,Carpenter*.1.3|Coconut × 10
Lobbing Links|Token Link lobs Buzz Bomb||Rage.1.3,Exhausted.2.1,Music.2.2,Shocked.3.3|Whirligig × 5
Blunter Gatherers|+10% Blue Pollen; +10% Bee Gather Pollen; +5% Blue Bee Attack|Gather Amount|Cool.1.1,Fuzzy.2.1,Bubble.3.2|Blue Extract × 3
Hive Hustle|x1.2 Convert Rate at Hive|Convert Rate|Honey.1.2,Festive.2.1,Basic.2.2|Enzymes × 3
Loose Tooth|+1 Lion Bee Attack; Lion Bee has a tiny chance to lob a Stinger when attacking (increases with bee lvl)|Critical Chance|Shocked.1.2,Lion.2.1,Lion.2.2|Stinger × 10
Extra Oomphers|+25% Bomb Pollen||Ninja*.1.1,Rascal*.1.2,Frosty*.2.1|Hard Wax × 2
Liquid Gold|+1 Lob Field Boundary Bounce; Golden Bubbles lob Honey Gift||Diamond*.1.1,Tadpole*.2.1,Honey*.2.2|Oil × 2
Leafy Landmines|Leaves lob Buzz Bomb+||Bomber.1.1,Looker.1.2,Rascal.2.1|Jelly Beans × 3
Blue Barrage|+10% Bomb Pollen; +10% Blue Bomb Pollen; Balloons lobs Blue Bomb when hit by a Lob|Gather Amount|Buoyant.1.1,Demo.1.2,Buoyant.1.3|Blue Extract × 3
Instant Gratification|+10% White Pollen; +10% Unique Instant Conversion; +10% Honey From Instant Conversion|Instant Conversion|Honey*.1.2,Vector*.2.1,Precise*.2.2,Demon*.3.2|Caustic Wax
Pentamarks|+5% Mark Ability Pollen; Catching 5 or more Marks in a Triangulate spawns a Shooting Star|Gather Amount|Vector*.1.1,Stubborn*.1.2,Basic*.2.1,Hasty*.3.1,Vector*.3.2|Loaded Dice
Frog's Farewell|+10% Bubble Pollen; +10% Bomb Pollen; Frogs lob Blue Bomb+ when they despawn; Gifted Frogs have a 5% chance to lob Inspire when they despawn|Gather Amount|Tadpole.1.1,Tadpole.1.2,Tadpole.2.1,Bomber.2.2|Swirled Wax
Greyscale|+10% White Pollen; +10% White Field Capacity; +10% Bomb Pollen||Brave.1.2,Vector.2.1,Shy.3.1|Tropical Drink
Bullies|x1.2 Bomb Pollen; +10% Unique Instant Conversion; +10% Bee Attack; -25% Baby Love Duration|Attack|Rascal.1.1,Baby.2.1,Rascal.3.1|Stinger × 5
Yellow Magic Orchestra|Melody grants +25% Honey From Tokens; Melody has a 25% chance to lob Honey Gift||Hasty.1.2,Honey.1.3,Music.2.1|Enzymes × 3
Walk On The Wild Side|x1.2 Capacity; Haste grants x1.05 Pollen per Stack; x0.5 Haste Duration||Vicious*.1.2,Lion*.1.3,Spicy*.1.4,Music*.2.1,Ninja*.2.2|Caustic Wax
Forever Young|Gifted Basic Bees with Ability Rate Mutations lob Inspire when gathering; x0.75 Pollen; x0.75 Inspire Duration; x0.75 Lob Size|Ability Rate|Basic*.1.2,Baby*.2.1,Basic*.2.2,Diamond*.2.3,Basic*.3.2|Swirled Wax
Boom, Boom, Boom, Boom!!|+10% Bomb Pollen; +10% Unique Instant Bomb Conversion; Bombs lob small copies of themselves||Commander*.1.1,Buoyant.2.1,Bomber*.3.2,Demo*.4.2|Black Balloon
Puddle Buddies|+10% Blue Field Capacity; +10% Blue Pollen||Bumble.1.3,Bubble.2.2,Tadpole.3.2,Cool.4.1|Blue Extract × 3
Knock On Wood|+10% Bomb Pollen; Catching a Coconut lobs a Buzz Bomb+||Carpenter.1.1,Commander.2.1,Basic.2.2|Coconut × 10
Furry Friends|+10% Event Bee Pollen; +10% Capacity||Tabby.1.2,Bear.2.1,Puppy.3.2|Smooth Dice
Wish Upon a Mark|+10% White Pollen; Standing in a Mark for 5 seconds spawns a Shooting Star||Stubborn*.1.1,Shocked*.1.2,Cool*.1.3,Carpenter*.1.4|Glitter
Sprout Slayers|+10% Bee Gather Pollen; x2 Damage to Sprouts|Gather Amount|Looker.1.1,Riley.1.2,Lion.1.3|Magic Bean × 3
I Want My Honey And I Want It Now|+10% Honey From Tokens; x1.2 Convert Rate|Convert Rate|Honey*.1.2,Stubborn*.2.1,Diamond*.2.2,Gummy*.3.2|Enzymes × 3
Fighter Jet|+10% White Pollen; +10% White Field Capacity; +10% Unique Instant Conversion; Triangulates lob Buzz Bomb+|Movespeed|Vector*.1.4,Commander*.2.1,Carpenter*.2.2,Precise*.2.3,Vector*.3.4|White Balloon
Trampoline|+1 Lob Field Boundary Bounce; +10% Triangulate Pollen; Lobs bounce off of Triangulates||Vector.1.1,Demo.1.2,Vector.1.3|Coconut × 10
True Blue|+10% Blue Pollen; +10% Blue Bomb Pollen; +10% Blue Field Capacity||Diamond.1.2,Frosty.1.3,Cool.2.1,Bucko.2.2,Ninja.3.2,Bubble.3.3|Blue Extract × 3
Bubblegum Grenades|+5% Honey Per Goo; Bubbles popped over Goo are empowered. They consume the Goo to collect more pollen, lob a Buzz Bomb+, and deal damage to nearby enemies.||Bubble.1.2,Stubborn*.2.1,Gummy.2.2,Demo.3.2|Glue
Degunkulation|+10% White Pollen; Triangulates consume Goo to gain between x1.1-x2 Pollen|Ability Rate|Vector*.1.2,Vector*.1.3,Honey*.2.1|Glue × 2
On The Mark|Hitting a Mark with a Petal Shuriken, Gummyball, or Tidal Wave lobs Buzz Bomb||Carpenter*.1.1,Carpenter*.2.1,Fuzzy*.3.2|Glue × 3
The Accelerators|Color Boosts grant an additional 10% Pollen of their color per stack; x0.5 Color Boost Duration||Rad*.1.2,Hasty*.2.1,Cool*.3.2|Purple Potion
Fleeting Tune|Melody grants an additional +50% Critical Power; x0.5 Melody Duration||Hasty.1.2,Exhausted.1.3,Music.2.1|Oil × 2
The Overclockers|x2 Duped Ability Pollen; +50% Unique Instant Duped Ability Conversion; x0.5 Duped Ability Token Duration||Hasty*.1.1,Digital*.1.2,Ninja*.1.3|Robo Pass
Aphid Hunters|+5% Bee Attack; x2 Damage to Aphids; Aphids drop a Stinger||Looker.1.1,Lion.1.2,Commander.2.1|Stinger × 5
White Out|+20% Unique Instant Triangulate Conversion; +20% Unique Instant Bomb Conversion; Catching a lobbed Bomb has a 5% chance to lob White Boost|Instant Conversion|Vector.1.2,Fuzzy.2.1,Bomber.3.1|Glue × 2
Out Of Reach|+25% Lob Pollen; Token Link no longer collects Tokens; Token Link lobs Buzz Bomb+ twice||Shocked*.1.1,Exhausted*.1.2,Rage*.2.2|Atomic Treat
Fertile Fields|+1 Max Field Boost Stacks|Gather Amount|Basic.1.1,Bear.2.1,Festive.3.2,Fuzzy.4.2|Glitter
Double Time|All Ability Tokens have a 10% chance to lob copies of themselves; x0.5 Ability Token Lifespan||Stubborn*.1.2,Looker*.2.1,Digital*.2.2|Jelly Beans × 5
Reaction Time|x1.25 Capacity; x0.5 Ability Token Lifespan||Looker*.1.2,Stubborn*.2.1,Bucko*.2.2,Hasty*.3.2|Whirligig × 10
Shuriken Shards|Popping a Bubble with a Petal Shuriken or Tidal Wave lobs a Blue Bomb||Ninja*.1.1,Bubble*.2.1,Ninja*.3.2|Blue Extract × 3
The Main Event|x1.05 Event Bee Pollen; x1.05 Bee Gather Pollen; x1.05 Capacity; x1.05 Convert Rate||Gummy.1.2,Tabby.1.3,Bear.2.1,Photon.2.3,Festive.3.2,Puppy.3.3|Super Smoothie
Bleached Boosters|x1.05 White Pollen; x1.05 Bomb Pollen; x1.05 Coconut Field Pollen||Lion*.1.2,Bomber*.1.3,Fuzzy*.2.1,Baby*.2.2,Carpenter*.3.2|Tropical Drink
Culling Polygons|+20% Triangulate Pollen; Every Flame or Bubble caught in a Triangulate is consumed to lob a Buzz Bomb+|Energy|Spicy.1.1,Vector.2.1,Bubble.3.1|Micro-Converter × 5
Lobflation|+10% Capacity; +25% Lob Size||Buoyant.1.1,Honey.1.2,Buoyant.2.2|White Balloon
Cool Catchers|+1 Lob Bounce; +10% Lob Size; -10% Lob Speed||Puppy.1.1,Cool.2.1,Frosty.2.2|Jelly Beans × 3
Dazzling Drain|x1.05 Convert Rate; Diamond Drain lobs 3 Blue Bomb+; Diamond Drain lobs 3 Buzz Bomb+; Diamond Drain lobs 3 Inspires||Buoyant*.1.3,Diamond*.2.2,Vector*.3.2,Diamond*.4.1|Glitter
Fleeting Marks|+2 Max Pollen Mark Stacks; +2 Max Honey Mark Stacks; x0.75 Pollen Mark Duration; x0.75 Honey Mark Duration|Movespeed|Carpenter*.1.2,Precise*.2.1,Hasty*.3.2,Vector*.3.3|Whirligig × 20`;
/* what one gifted bee of each type adds to the hive; a second of the same type adds nothing */
const BONUS={Basic:"x1.2 Pollen",Bomber:"x1.1 Bomb Pollen",Brave:"+1 Bee Attack",Bumble:"x1.1 Capacity",Cool:"x1.1 Blue Pollen",Hasty:"+15% Player Movespeed",Looker:"+25% Critical Power",Rad:"x1.1 Red Pollen",Rascal:"x1.25 Red Bomb Pollen",Stubborn:"+15% Ability Token Lifespan",
Bubble:"x1.25 Bubble Pollen",Bucko:"+20% Blue Field Capacity",Commander:"+3% Critical Chance",Demo:"x1.25 Buzz Bomb Pollen",Exhausted:"+20% White Field Capacity",Fire:"x1.25 Flame Pollen",Frosty:"x1.25 Blue Bomb Pollen",Honey:"+5% Honey Per Pollen",Rage:"+10% Bee Attack",Riley:"+20% Red Field Capacity",Shocked:"x1.1 White Pollen",
Baby:"+25% Loot Luck",Carpenter:"x1.25 Tool Pollen",Demon:"+20% Instant Bomb Conversion",Diamond:"x1.2 Convert Rate",Lion:"+5% Gifted Bee Pollen",Music:"+25% Bee Gather Pollen",Ninja:"+5% Bee Movespeed",Shy:"+5% Bee Ability Pollen",
Buoyant:"x1.2 Capacity",Fuzzy:"x1.1 Bomb Power",Precise:"+3% Super-Crit Chance",Spicy:"+25% Flame Duration",Tadpole:"+25% Bubble Duration",Vector:"+15% Mark Duration",
Bear:"+10% Pollen",Cobalt:"+15% Instant Blue Conversion",Crimson:"+15% Instant Red Conversion",Digital:"+1% Ability Duplication Chance",Festive:"x1.25 Convert Rate At Hive",Gummy:"+5% Honey Per Pollen",Photon:"+5% Instant Conversion",Puppy:"+20% Bond From Treats",Tabby:"+50% Critical Power",Vicious:"-15% Monster Respawn Time",Windy:"+15% Instant White Conversion; x2 Boosts From Clouds"};

const RARITY={Common:"Basic",Rare:"Bomber Brave Bumble Cool Hasty Looker Rad Rascal Stubborn",Epic:"Bubble Bucko Commander Demo Exhausted Fire Frosty Honey Rage Riley Shocked",Legendary:"Baby Carpenter Demon Diamond Lion Music Ninja Shy",Mythic:"Buoyant Fuzzy Precise Spicy Tadpole Vector",Event:"Bear Cobalt Crimson Digital Festive Gummy Photon Puppy Tabby Vicious Windy"};
const REDS="Rad Rascal Riley Fire Rage Demon Shy Precise Spicy Crimson".split(" "),BLUES="Bucko Bumble Cool Frosty Bubble Ninja Tadpole Buoyant Diamond Vicious Cobalt".split(" ");
const MUTS=["Attack","Gather Amount","Convert Rate","Ability Rate","Critical Chance","Instant Conversion","Movespeed","Energy"];

/* Texts are in French; item, field, bee and combo names stay as the English game shows them.
   Quests. need: [id, text, target, places it is worked on, flags]. Target 1 is a tick. Flags: s = slow burner, h = hours. "Découvrir X" links a line to the combo X. */
const QUESTS=[
{id:"bee1",npc:"Bee Bear 1",name:"Beesmas Begins",reward:"2 000 de miel, 5 tickets, Whirligig, Royal Jelly, Gingerbread Bear",need:[
 ["bee1.1","Récolter du miel",1000,"errand"],["bee1.2","Pollen blanc",250,"errand"],["bee1.3","Pollen rouge",250,"errand"],["bee1.4","Snowflakes",5,"snow"]]},
{id:"bee2",npc:"Bee Bear 2",name:"The Basics of Beesmas",reward:"20 000 de miel, 1 ticket, Present, Gingerbread Bear",need:[
 ["bee2.1","Récolter du pollen",5000,"errand"],["bee2.2","Tokens dans Clover Field",25,"errand"],["bee2.3","Tokens dans Mushroom Field",25,"errand"],["bee2.4","Utiliser une Royal Jelly",1,"errand"],["bee2.5","Donner une friandise à une abeille",1,"errand"]]},
{id:"bee3",npc:"Bee Bear 3",name:"Our First Delivery",reward:"100 000 de miel, 1 ticket, Slot Swapper, Gingerbread Bear",need:[
 ["bee3.1","Pollen rouge",25000,"errand"],["bee3.2","Pétales de Bloom",50,"petal"],["bee3.3","Snowflakes",50,"snow"],["bee3.4","Battre des Ladybugs",5,"errand"],["bee3.5","Livrer un Present",1,"errand"]]},
{id:"mother",npc:"Mother Bear",name:"Gingerbread House",reward:"100 000 de miel, 5 tickets, 5 Honeysuckles, 5 Neonberries, Gingerbread Bear",gives:"Un Gingerbread Bear toutes les 2 heures de jeu",need:[
 ["mother.1","Pollen de Sunflower Field",10000,"sun"],["mother.2","Tokens Treat",100,"errand"],["mother.3","Strawberries",100,"errand"],["mother.4","Blueberries",100,"errand"],["mother.5","Gumdrops",100,"errand"],["mother.6","Moon Charms",10,"errand"]]},
{id:"black",npc:"Black Bear",name:"Honey Wreath",reward:"25 000 de miel, 5 tickets, 3 Field Dice, Royal Jelly, 10 Snowflakes",gives:"Convertit ton sac toutes les 30 minutes",need:[
 ["black.1","Récolter du miel",5000,"errand"],["black.2","Pollen blanc",2500,"errand"],["black.3","Pétales de Bloom",25,"petal"],["black.4","Tokens de miel",25,"errand"],["black.5","Feuilles",10,"errand"],["black.6","Snowflakes",10,"snow"]]},
{id:"brown",npc:"Brown Bear",name:"Stockings",reward:"3M de miel, 10 tickets, Star Jelly, Slot Swapper, Gingerbread Bear",gives:"Un beequip Beesmas au hasard et deux objets toutes les heures",need:[
 ["brown.1","Pollen de Clover Field",1e6,"errand"],["brown.2","Tokens de capacité",500,"errand"],["brown.3","Tokens de sprouts",250,"planter"],["brown.4","Bitterberries",25,"errand"],["brown.5","Field Dice",5,"errand"],["brown.6","Micro-Converters",5,"errand"]]},
{id:"panda",npc:"Panda Bear",name:"Snowbear",reward:"500 000 de miel, 10 tickets, Ant Pass, Loaded Dice, 10 Stingers, 25 Snowflakes",gives:"Invoque Snowbear toutes les 90 minutes",need:[
 ["panda.1","Battre des Spiders",5,"mobs"],["panda.2","Battre des Rogue Vicious Bees",5,"mobs"],["panda.3","Ramasser des Gingerbread Bears",5,"snow"],["panda.4","Tokens Snowflake",100,"snow"],["panda.5","Gagner un badge Battle",1,"mobs"],["panda.6","Blueberries",6,"errand"]]},
{id:"polar",npc:"Polar Bear",name:"Beesmas Feast",reward:"25M de miel, 10 tickets, White Balloon, 5 Oil, 10 Neonberries, 25 Jelly Beans, 3 Gingerbread Bears",gives:"Du bond pour toutes tes abeilles et des friandises toutes les 90 minutes",need:[
 ["polar.1","Pollen de Pumpkin Patch",1e7,"pumpkin"],["polar.2","Heures de Satisfying Nectar",2,"pumpkin planter","h"],["polar.3","Éclater des Puffshrooms dans Pumpkin Patch",10,"pumpkin"],["polar.4","Éclater des Puffshrooms dans Strawberry Field",10,"planter"],["polar.5","Éclater un Puffshroom rare",1,"pumpkin planter"],["polar.6","Sunflower Seeds",500,"errand"],["polar.7","Gingerbread Bears",10,"snow"]]},
{id:"science",npc:"Science Bear",name:"Beesmas Lights",reward:"5,76M de miel, 10 tickets, Glue, Slot Swapper, 10 Neonberries, 25 Snowflakes",gives:"Des lumières tombent quand tu ramasses des tokens de capacité ; en attraper une donne Inspire",need:[
 ["science.1","Pollen avec le Pulsar",4e5,"errand"],["science.2","Pollen avec l'Electro-Magnet",1.5e5,"errand"],["science.3","Monter Sunflower Beams de niveau",10,"sun"],["science.4","Donner une mutation à une abeille",5,"errand"],["science.5","Découvrir n'importe quel combo de ruche",1,"combo"],["science.6","Poursuivre des lucioles",77,"night"],["science.7","Rendre les stickers demandés (ils changent selon le joueur)",1,"sticker"]]},
{id:"dapper",npc:"Dapper Bear",name:"Samovar",reward:"100M de miel, Ticket Planter, Slot Swapper, Nectar Shower Vial, 5 Magic Beans, 25 Snowflakes",gives:"Du nectar et des Honeysuckles toutes les 6 heures",need:[
 ["dapper.1","Pollen bleu",2.5e7,"bamboo"],["dapper.2","Heures de Refreshing Nectar",8,"planter","h"],["dapper.3","Heures de Comforting Nectar",8,"bamboo planter","h"],["dapper.4","Tokens de planters",500,"planter"],["dapper.5","Pétales de Bloom verts",50,"petal"],["dapper.6","Découvrir Leafy Landmines",1,"combo"],["dapper.7","Rendre 5 stickers feuille et 1 sticker abeille (variable)",1,"sticker"],["dapper.8","Rendre 1 sticker Yellow Coffee Mug",1,"sticker"]]},
{id:"riley",npc:"Riley Bee",name:"Honeyday Candles",reward:"2,5B de miel, 25 tickets, 10 Red Extracts, Invigorating Vial, Caustic Wax, Electric Candle, 5 Gingerbread Bears",gives:"Trois abeilles rouges niveau 10 et trois cires toutes les 4 heures",need:[
 ["riley.1","Pollen de Rose Field",5e8,"rose"],["riley.2","Soft Wax",100,"errand"],["riley.3","Heures de Flame Heat",1,"rose ant","h"],["riley.4","Battre des Fire Ants",10,"ant"],["riley.5","Détruire des ronces (Brambles)",500,"rose","s"],["riley.6","Red Extracts du Rosebud",10,"rose"],["riley.7","Découvrir Mischief Maker",1,"combo"],["riley.8","Découvrir Red Team Go!",1,"combo"]]},
{id:"bucko",npc:"Bucko Bee",name:"Snow Machine",reward:"2,5B de miel, 25 tickets, 10 Blue Extracts, Comforting Vial, Swirled Wax, Snowglobe, 50 Snowflakes",gives:"Une tempête de neige toutes les 2 heures",need:[
 ["bucko.1","Pollen de Bamboo Field",5e8,"bamboo"],["bucko.2","Snowflakes",1000,"snow"],["bucko.3","Pétales de Bloom bleus",500,"petal"],["bucko.4","Pétales de Bloom cyan",100,"petal"],["bucko.5","Faire pousser des Bamboo Shoots",50,"bamboo","s"],["bucko.6","Blue Extracts des Bamboo Shoots",10,"bamboo"],["bucko.7","Découvrir Explosively Cool",1,"combo"],["bucko.8","Découvrir Blue Team Go!",1,"combo"]]},
{id:"onett",npc:"Onett",name:"Yard Art on The Lid",reward:"500M de miel, Ticket Voucher, Festive Planter, 5 Slot Swappers, Super Smoothie, 50 Snowflakes",gives:"Des abeilles temporaires, une Guiding Star et des objets toutes les 8 heures",need:[
 ["onett.1","Pollen de Mountain Top Field",1e8,"mountain"],["onett.2","Stacks d'Inspire",250,"lob mountain"],["onett.3","Attraper des lobs",250,"lob"],["onett.4","Lancer des anomalies",25,"bamboo sun rose","s"],["onett.5","Activer un combo en Retro Swarm, puis atteindre le round 10",1,"retro"],["onett.6","Obtenir le badge Hive Combo Hotshot (20 combos)",1,"combo"],["onett.7","Rendre 1 sticker Shining, Black ou Cyan Star",1,"sticker"]]},
{id:"spirit",npc:"Spirit Bear",name:"Galentine's Shrine",reward:"12B de miel, Festive Planter, 3 Pink Balloons, 10 Soft Wax, 10 Glitter, 10 Bloom Shakers, 100 Snowflakes",need:[
 ["spirit.1","Pollen blanc",4e9,"white"],["spirit.2","Goo de Rose Field",4e7,"rose"],["spirit.3","Pétales de Bloom blancs",4000,"petal","s"],["spirit.4","Tokens de Wild Windy Bee",1100,"wind","s"],["spirit.5","Rebonds de lobs",400,"lob"],["spirit.6","Partager des tokens Jelly Bean",400,"white lob"],["spirit.7","Trouver des paires au Memory Match",80,"memory","s"],["spirit.8","Monter un Rosebud au niveau 10",1,"rose"],["spirit.9","Donner une Star Jelly au Wind Shrine",1,"wind"],["spirit.10","Rendre le sticker demandé (variable)",1,"sticker"]]},
{id:"stick",npc:"Stick Bug",name:"Nymph Hats",reward:"250B de miel, 5 Ticket Planters, Turpentine, Pinecone, 5 Rune Shards, 5 Loaded Dice, 5 Swirled Wax, 10 Gingerbread Bears",gives:"Des Festive Nymphs dans tes défis Stick Bug",need:[
 ["stick.1","Pollen de Pineapple Patch",5e9,"pine"],["stick.2","Pollen de Bamboo Field",2e9,"bamboo"],["stick.3","Tokens de Stick Bug",5000,"stick","s"],["stick.4","Tokens de ses totems de défense",4000,"stick","s"],["stick.5","Détruire des Tenacious Brambles",50,"rose"],["stick.6","Jeter des beequips",50,"errand"],["stick.7","Battre des Cogmowers",10,"robo"],["stick.8","Rendre 1 sticker Walking Stick Nymph",1,"sticker"]]},
{id:"robo",npc:"Robo Bear",name:"Party Cake",reward:"2,15B de miel, 64 tickets, 128 Snowflakes, 32 Neonberries, 16 Hard Wax, 8 Bloom Shakers, 4 Rune Shards, 2 Super Smoothies, Sweatband",need:[
 ["robo.1","Récolter du Goo",134217728,"white robo"],["robo.2","Ramasser des Cogs",512,"robo"],["robo.3","Finir des rounds du défi, round 5 ou plus",64,"robo","s"],["robo.4","Activer des combos dans le défi",32,"robo"],["robo.5","Battre des Golden Cogmowers",8,"robo","s"],["robo.6","Quêtes du défi : Make Honey",4,"robo"],["robo.7","Quêtes du défi : pollen de Mountain Top",2,"robo"],["robo.8","Quêtes du défi : Convert Pollen",2,"robo"],["robo.9","Acheter l'amélioration Autocomplete",1,"robo"],["robo.10","Acheter l'amélioration DDoS",1,"robo"],["robo.11","Rendre le sticker demandé (variable)",1,"sticker"]]},
{id:"honey",npc:"Honey Bee",name:"Honey Wreath?",reward:"10B de miel, 99 tickets, 999 999 Treats, 9 Slot Swappers, 9 Marshmallow Bees, 9 Gingerbread Bears, Pink Shades",gives:"Améliore la Honey Wreath : 50 % de miel en plus et une Honey Bee niveau 20",need:[
 ["honey.1","Produire du miel",999999999,"white"],["honey.2","Liens de conversion de miel",99999,"white pine","s"],["honey.3","Tokens de miel",99999,"white pine","s"],["honey.4","Tokens de Honeystorms",9999,"storm","s"],["honey.5","Pétales de Bloom jaunes",999,"petal"],["honey.6","Tokens de miel dans Hub Field",999,"hub"],["honey.7","Lobs Honey Gift",999,"lob"],["honey.8","Découvrir The Handsome",1,"combo"],["honey.9","Rendre 1 sticker Honey Bee Bear",1,"sticker"]]},
{id:"gummy",npc:"Gummy Bear",name:"Goo Years Beacon",reward:"10T de miel, 100 tickets, Glowering Gummy Bear, Candy Ring, 10 Rune Shards, Festive Bean, 5 Caustic Wax, 50 Glue, 500 Snowflakes",need:[
 ["gummy.1","Goo de fleurs blanches",1e12,"white","s"],["gummy.2","Utiliser des Gumdrops",2500,"white"],["gummy.3","Capacités de Gummy Bee",1000,"white"],["gummy.4","Lobs de Bubblegum Grenades (garde le combo en place)",500,"lob"],["gummy.5","Lobs de bombes",5000,"lob","s"],["gummy.6","Monter Sunflower Beams de niveau",250,"sun","s"],["gummy.7","Atteindre le niveau 13 à Sunflower Beams",1,"sun"],["gummy.8","Dégâts avec le Rocket Launcher",2.5e6,"mobs"],["gummy.9","Quêtes du défi : Collect Goo",10,"robo"],["gummy.10","Utiliser le Blue Cannon",25,"errand"],["gummy.11","Utiliser le Yellow Cannon",25,"errand"],["gummy.12","Utiliser le Red Cannon",25,"errand"],["gummy.13","Découvrir Goo Unit",1,"combo"]]}
];
const FIRST=["bee1","bee2","bee3","mother","black","brown","panda","polar","science"];
const ROUTE={blue:["bucko","dapper","onett","riley","stick","spirit","honey","robo","gummy"],red:["riley","dapper","onett","spirit","bucko","stick","honey","robo","gummy"],white:["dapper","spirit","riley","stick","bucko","onett","honey","gummy","robo"]};
ROUTE.mixed=ROUTE.blue;

/* What to do with a block of time. at = place tag above, mode: a active, k AFK friendly, e errand; min = minutes worth setting aside. badge = combos needed for that rune. */
const BLOCKS=[
{at:"combo",t:"Découvrir des combos de ruche",mode:"e",min:15,go:"combos",how:"Chaque découverte est définitive. Suis l'itinéraire de l'onglet Combos pour dépenser le moins de swaps possible. À 20, tu valides une ligne d'Onett et tu ouvres les runes de Sunflower ; à 50, celles de Rose."},
{at:"bamboo",t:"Bamboo Field",mode:"k",min:30,badge:5,how:"Lance la rune de Bamboo dès qu'elle est réveillée, puis continue à farmer le champ. Plante ici aussi : Bamboo donne du Comforting Nectar."},
{at:"rose",t:"Rose Field et le Rosebud",mode:"a",min:25,badge:50,coop:1,how:"Détruis les ronces avant qu'elles touchent le bourgeon. Bien plus facile avec un ami, et les ruches rouges s'en sortent le mieux. Un Rune Shard peut le lancer sans combo correspondant."},
{at:"sun",t:"Sunflower Beams",mode:"a",min:15,badge:20,how:"Reste dans le rayon blanc et évite les rouges pendant environ 3 minutes. Remplir la jauge fait monter le niveau."},
{at:"robo",t:"Robo Bear Challenge",mode:"a",min:45,how:"Chaque round compte à partir du 5, donc une longue partie vaut mieux que plusieurs courtes. Achète Autocomplete et DDoS tôt, et prends les quêtes Make Honey, Convert Pollen et Collect Goo quand elles sortent."},
{at:"stick",t:"Défi Stick Bug",mode:"a",min:12,coop:1,how:"Dix minutes par partie. Gratuit toutes les 36 heures, sinon 50 tickets. Attaque aussi ses totems : leurs tokens ont leur propre compteur."},
{at:"pine",t:"Pineapple Patch",mode:"k",min:60,how:"À garder pour les longues sessions tranquilles. Les planters posés ici donnent le Satisfying Nectar de Polar Bear."},
{at:"white",t:"Pollen blanc et Goo",mode:"k",min:45,how:"Les fleurs blanches servent à la fois au pollen de Spirit Bear et au Goo de Gummy Bear. Dépense tes Gumdrops ici, pas ailleurs."},
{at:"pumpkin",t:"Pumpkin Patch",mode:"k",min:20,how:"Le pollen, les Puffshrooms et le Satisfying Nectar viennent tous de ce champ."},
{at:"mountain",t:"Mountain Top Field",mode:"k",min:20,how:"Les stacks d'Inspire comptent aussi ici. Les lumières de Science Bear en donnaient l'an dernier : finis sa quête d'abord si tu peux."},
{at:"lob",t:"Session de lobs",mode:"a",min:20,how:"Mets d'abord en place Bounce Brigade (+2 rebonds, +20 % de pollen de lob) ou Red Buds, puis reste dans un petit champ et touche chaque lob."},
{at:"petal",t:"Pétales de Bloom",mode:"a",min:20,how:"Choisis les Blooms selon la couleur des pétales. Le blanc est de loin le plus long : prends-le dès que deux Blooms sont disponibles."},
{at:"planter",t:"Planters et sprouts",mode:"e",min:5,how:"Refreshing : Blue Flower, Strawberry, Coconut. Comforting : Dandelion, Bamboo, Pine Tree. Satisfying : Sunflower, Pineapple, Pumpkin."},
{at:"memory",t:"Tour des Memory Match",mode:"e",min:8,how:"Fais toutes les machines prêtes en un seul tour. Leurs timers sont dans l'onglet Timers."},
{at:"wind",t:"Wild Windy Bee et Wind Shrine",mode:"a",min:15,how:"Fais un don au sanctuaire toutes les heures pour attirer plus de Windy Bees. Le don de Star Jelly compte aussi là."},
{at:"storm",t:"Honeystorm",mode:"a",min:5,coop:1,how:"Une tempête dure 20 secondes : équipe un outil rapide et reste dans un champ dégagé. Relayez-vous entre amis pour qu'elles ne se chevauchent pas."},
{at:"snow",t:"Snowflakes et Gingerbread Bears",mode:"e",min:10,how:"Ceux déjà dans ton sac ne comptent pas pour les lignes « ramasser ». Gardes-en 10 pour Polar Bear au lieu de les dépenser."},
{at:"night",t:"Lucioles, la nuit",mode:"a",min:10,how:"Elles ne sortent que la nuit, à Spider, Bamboo, Strawberry, Pineapple, Cactus ou Rose Field. Une Night Bell fait venir la nuit."},
{at:"mobs",t:"Mobs et boss",mode:"a",min:15,how:"Enchaîne Spiders, Vicious Bees et boss en un seul tour."},
{at:"ant",t:"Ant Challenge",mode:"a",min:8,how:"Les Fire Ants n'apparaissent qu'ici."},
{at:"retro",t:"Retro Swarm Challenge",mode:"a",min:30,coop:1,how:"Active un combo dans le défi, puis atteins le round 10 ou plus."},
{at:"hub",t:"Tokens de miel dans Hub Field",mode:"k",min:20,how:"Seuls les tokens de miel ramassés dans Hub Field comptent."},
{at:"sticker",t:"Stickers à rendre",mode:"e",min:5,how:"Lis d'abord chaque demande : le sticker change d'un joueur à l'autre."},
{at:"errand",t:"Petites courses",mode:"e",min:15,how:"Des lignes courtes à finir en un tour de carte."}
];

/* [id, name, minutes, group, note]. Unverified = last year's value or sources disagree. */
const TIMERS=[
["r-bam","Rune de Bamboo",60,"Runes","Pas sûr : une source dit 30 min"],["r-sun","Rune de Sunflower",60,"Runes","Pas sûr : une source dit 30 min"],["r-rose","Rune de Rose",60,"Runes","Pas sûr : une source dit 30 min"],["r-shape","Changement de forme des runes",120,"Runes","Environ toutes les 2 heures"],
["m-wreath","Honey Wreath",30,"Machines Beesmas","Black Bear"],["m-stock","Stockings",60,"Machines Beesmas","Brown Bear"],["m-feast","Beesmas Feast",90,"Machines Beesmas","Polar Bear"],["m-snowb","Snowbear",90,"Machines Beesmas","Panda Bear"],["m-snowm","Snow Machine",120,"Machines Beesmas","Bucko Bee"],["m-ginger","Gingerbread House",120,"Machines Beesmas","Mother Bear, temps de jeu seulement"],["m-candle","Honeyday Candles",240,"Machines Beesmas","Riley Bee"],["m-samovar","Samovar",360,"Machines Beesmas","Dapper Bear"],["m-lid","Onett's Lid Art",480,"Machines Beesmas","Onett"],["m-beacon","Gummy Beacon",480,"Machines Beesmas","Gummy Bear"],["m-winter","Winter Memory Match",240,"Machines Beesmas","Pendant l'événement"],
["q-stick","Stick Bug, partie gratuite",2160,"Défis","Ou 50 tickets à tout moment"],["q-mm","Memory Match",120,"Défis",""],["q-mega","Mega Memory Match",240,"Défis",""],["q-night","Night Memory Match",480,"Défis",""],["q-ext","Extreme Memory Match",480,"Défis",""],["q-storm","Honeystorm",240,"Défis",""],["q-wind","Wind Shrine",60,"Défis",""],["q-sprout","Special Sprout Summoner",960,"Défis",""],["q-robo","Robo Pass gratuit",1320,"Défis",""],["q-ant","Ant Pass gratuit",120,"Défis",""],
["b-blue","Blue Field Booster",45,"Boosts et cadeaux",""],["b-red","Red Field Booster",45,"Boosts et cadeaux",""],["b-top","Mountain Top Booster",45,"Boosts et cadeaux",""],["b-coco","Coconut Dispenser",240,"Boosts et cadeaux",""],["b-wealth","Wealth Clock",60,"Boosts et cadeaux","Quitter 15 min remet les stacks à zéro"],["b-print","Sticker Printer",60,"Boosts et cadeaux",""],["b-glue","Glue Dispenser",1320,"Boosts et cadeaux",""],["b-rj","Royal Jelly gratuite",1320,"Boosts et cadeaux",""],["b-treat","Treat Dispenser",60,"Boosts et cadeaux",""],["b-honey","Honey Dispenser",60,"Boosts et cadeaux",""],["b-straw","Strawberry Dispenser",240,"Boosts et cadeaux",""],["b-berry","Blueberry Dispenser",240,"Boosts et cadeaux",""],
["x-king","King Beetle",1440,"Boss et mobs","mob"],["x-tunnel","Tunnel Bear",2880,"Boss et mobs","mob"],["x-crab","Coconut Crab",2160,"Boss et mobs","mob"],["x-snail","Stump Snail",5760,"Boss et mobs","mob"],["x-commando","Commando Chick",30,"Boss et mobs","mob"],["x-wolf","Werewolf",60,"Boss et mobs","mob"],["x-spider","Spider",30,"Boss et mobs","mob"],["x-mantis","Mantis",20,"Boss et mobs","mob"],["x-scorp","Scorpion",20,"Boss et mobs","mob"]
];

const PICKS={blue:[["Emboldening Song","le seul choix bleu que les créateurs disent certain"],["Floating Wish","de la capacité et des étoiles filantes"],["Dazzling Drain","vu comme un buff pour le bleu"],["True Blue","six abeilles, pollen bleu et capacité"],["Fleeting Marks","deux Pollen Marks et Honey Marks de plus"],["Hot Air Balloon","conversion des ballons"],["Hive Hustle","conversion à la ruche"],["Blue Team Go!","pile ou face : vérifie que les trois abeilles méritent leur place"]],
red:[["Flames of Fury","jugé le combo rouge le plus fort pendant les tests"],["Red Faction","un stack de Red Boost en plus"],["Fervent Wish","pollen de Dark Flame, moins fort depuis son nerf"],["Rock Star","puissance de super-crit"],["Red Buds","choisis celui-ci ou The Kindlers, pas les deux"],["The Kindlers","ne crée une flamme que sur la moitié des pétales"],["Forest Fire","conversion instantanée avec les Bear Morphs"]],
white:[["Safari","+10 % de pollen net, jugé obligatoire"],["Gummy Force","des Globs et du miel par Goo"],["Getting Revenge","+15 % blanc et rouge, mais -30 % bleu"],["The Undyed","+10 % de pollen blanc"],["Wish Upon a Mark","pollen blanc et étoiles filantes"]]};
PICKS.mixed=[["Safari","+10 % de pollen net"],["Microboosters","+5 % de pollen avec trois abeilles faciles à avoir"],["TNT Time","+20 % de pollen de bombe"],["Emboldening Song","de la capacité avec des abeilles que tu as sûrement"]];

/* bee counts the guides agree on: [bee, from, to] */
const TARGET={blue:[["Buoyant",15,18],["Tadpole",7,10],["Diamond",4,13],["Music",3,3],["Ninja",1,1],["Bubble",1,1],["Bucko",1,1],["Commander",1,1]],red:[["Precise",11,12],["Spicy",11,12],["Vector",11,11],["Carpenter",1,3],["Riley",2,2],["Tabby",1,1],["Crimson",1,1],["Photon",1,1],["Digital",1,1]],white:[["Vector",18,19],["Precise",7,8],["Baby",4,5],["Honey",1,1],["Carpenter",1,1],["Digital",1,1],["Photon",1,1],["Ninja",0,0]],mixed:[]};
const GEAR={blue:"Amulette Pop Star : Pop Shower d'abord, puis Pop Guiding. Diamond Mask, Tide Popper plus tard. Champ principal : Pine Tree Forest.",red:"Scorching Star avec Star Saw. Demon Mask et Dark Scythe. Champ principal : Pepper Patch.",white:"Gummy Star avec Star Saw. Gummyballer et Coconut Belt. Champ principal : Spider Field.",mixed:"Choisis ta couleur quand ta Supreme Star Amulet a le bon passif : Pop Star pour bleu, Scorching Star pour rouge, Gummy Star pour blanc."};
const HIVES={blue:"Buoyant 15,Tadpole 8,Diamond 10,Music 3,Ninja 1,Bubble 1,Bucko 1,Commander 1,Bumble 1,Cool 1,Vicious 1,Cobalt 1,Festive 1,Baby 1,Tabby 1,Photon 1,Carpenter 1,Honey 1",
red:"Spicy 12,Vector 11,Precise 11,Carpenter 1,Riley 2,Baby 1,Tadpole 1,Tabby 1,Crimson 1,Photon 1,Digital 1,Commander 1,Music 1,Festive 1,Honey 1,Rage 1,Fire 1,Rad 1",
white:"Vector 19,Precise 7,Baby 4,Honey 1,Carpenter 1,Digital 1,Photon 1,Spicy 1,Tadpole 1,Buoyant 1,Music 1,Festive 1,Tabby 1,Gummy 1,Windy 1,Puppy 1,Bear 1,Fuzzy 1,Vicious 1,Riley 1,Commander 1,Shocked 1,Exhausted 1",
mixed:"Basic 1,Bomber 1,Brave 1,Bumble 1,Cool 1,Hasty 1,Looker 1,Rad 1,Rascal 1,Stubborn 1,Bubble 1,Bucko 1,Commander 1,Demo 1,Exhausted 1,Fire 1,Frosty 1,Honey 1,Rage 1,Riley 1,Shocked 1,Baby 1,Carpenter 2,Demon 1,Diamond 1,Lion 1,Music 4,Ninja 1,Shy 1,Buoyant 1,Fuzzy 1,Precise 1,Spicy 1,Tadpole 1,Vector 1,Tabby 1,Photon 1,Puppy 1,Vicious 1,Windy 1,Festive 1,Gummy 1,Bear 1,Cobalt 1,Crimson 1,Digital 1"};

/* boost clock: [seconds, step] */
const OPENER=[[0,"Glitter sur le champ où tu es. +100 %, et ça lance le chrono de 15 minutes"],[20,"Loaded Dice jusqu'à ce que ton champ soit à x4. Ne quitte pas le champ : ça casse la série"],[60,"Super Smoothie et Marshmallow Bee, puis marks, noix de coco et tokens"],[840,"Nouveau Glitter avant la fin du stack. Tout nouveau stack remet le chrono à 15:00"],[1200,"Le Super Smoothie se termine : reprends-en un"],[1740,"Troisième Glitter pour tenir jusqu'au bout"],[1800,"La Marshmallow Bee se termine : remets-en une si tu continues"],[2400,"Quarante minutes. Convertis, puis note la session en bas"]];
const PREP=["Nectars au maximum","Balloon Blessing stackée (bleu)","Wealth Clock à x5","Sticker Stack active","Vents de champ du Wind Shrine","Bénédictions Puffshroom, Nymph et Robo Party gagnées sur ce serveur","Mondo Chick Blessing","Alts en place (au moins 1 en rouge, 2 en blanc)"];
const BUFFS=[["Boost de champ",900],["Glitter de nouveau prêt",905],["Super Smoothie",1200],["Marshmallow Bee",1800],["Purple Potion",900],["Red ou Blue Extract",600],["Glue",600],["Oil",600],["Enzymes",600],["Tropical Drink",600],["Cloud Vial",180],["Stinger",30]];

/* Bee Bear's Catalog: [item, snowflakes, gingerbread bears] */
const SHOP=[["Present",250,10],["Moondust Bundle",25,0],["Slot Swappers, lot de 3",33,3],["Red Balloon Bundle",0,5],["Sticky Bundle",100,4],["Season's Assortment",50,5],["Battlecry Bundle",0,25],["Festive Planter",750,0],["Beesmas Blooms",0,75],["Winter Princess Pack",3000,0],["Drummer Boy Bundle",1000,100],["Runes of Ruin",0,200],["Silent Night Bundle",7500,75],["Beesmas Tree Bundle",150,150],["Big Boostin' Bundle",1000,50],["Purpleasant Pack",10000,0],["Beesmas Bean Bundle",25000,0],["Puppy's Reindeer Antlers",0,150],["Wonderful Turpentine",25000,250],["Silver Egg",25,5],["Gold Egg",0,10],["Diamond Egg",1000,0],["Mythic Egg",500,100],["Gifted Silver Egg",2500,10],["Gifted Gold Egg",0,100],["Gifted Diamond Egg",15000,0],["Gifted Mythic Egg",10000,150],["Star Treat",10000,0],["50 Super Smoothies",0,500],["Beesmas Light au hasard",400,0],["Wavy Festive Hive Skin",2500,10],["Flying Festive Bee Sticker",20000,0]];

/* [characters helped before it opens, name, where] */
const BOXES=[[3,"Flamingo","Entre Black Bear et Sunflower Field"],[4,"Pistachio","Toit du Blue HQ : Red Cannon, puis plane jusqu'en bas"],[5,"Lilac","Juste derrière la porte des 10 abeilles"],[6,"Saffron","Toit de Dapper Bear's Shop : grimpe par le mur du fond"],[7,"Azure","Rebords blancs derrière Polar Bear, au-dessus d'un coin de Pumpkin Patch"],[8,"Puffy","Falaise derrière l'Ant Challenge, gardée par des fourmis échappées"],[9,"Pectin","Au bout du tunnel derrière Gummy Bee"],[10,"Rainbow","Derrière Spirit Bear, sous le palmier"],[11,"Forest","Dans l'espace à côté du Badge Bearer's Guild, près de Pine Tree Forest"],[12,"Mythic","En haut du Red HQ"],[13,"Festive","Zone des 30 abeilles, derrière l'œuvre d'Onett"],[14,"Corrugated","Hive Hub, à la fin du parcours aux plateformes jaunes"],[16,"Mondo","En haut du Mountain Top Shop. Impossible à ouvrir tant que Bubble Bee Man n'a pas de quête"]];
const FINDS=[["Whirligig et Neonberry","Sous le Beesmas Tree, sur le tapis rouge"],["Slot Swapper","Dans le haut du Beesmas Tree : entre par le bloc de bois au niveau de l'Ant Challenge"],["Gingerbread Bear","À l'entrée de l'Ant Challenge"],["Gingerbread Bear","Toit du Badge Bearer's Guild"],["Rune Shards","Zone des 30 abeilles, sous la rampe"],["Red Balloon et Smooth Dice","Hive Hub, sur l'anneau vert près de la boîte 14 (vu dans une seule vidéo de test)"]];
/* present order by color, then what that ornament gave last year */
const PRESENTS={blue:["Bucko Bee","Robo Bear","Black Bear","Stick Bug","Spirit Bear"],red:["Robo Bear","Stick Bug","Spirit Bear","Black Bear","Panda Bear"],white:["Robo Bear","Stick Bug","Spirit Bear","Polar Bear","Mother Bear"]};PRESENTS.mixed=PRESENTS.blue;
const ORNAMENT={"Robo Bear":"+10 % de capacité, +10 % de pollen des abeilles Event, Spider Field +25 %","Stick Bug":"+5 % de pollen des abeilles gifted, Cactus et Pepper +25 %","Spirit Bear":"+5 % de pollen de capacités, Stump Field +25 %","Black Bear":"+5 % de miel par pollen, Sunflower Field +25 %","Panda Bear":"+5 % d'attaque, Bamboo Field +25 %","Bucko Bee":"+15 % de pollen de bulles, Blue Flower et Pine Tree +25 %","Polar Bear":"+3 % de pollen des abeilles incolores, Pumpkin Patch +25 %","Mother Bear":"+10 % de pollen récolté par les abeilles, Strawberry Field +25 %"};

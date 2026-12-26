/* Trade prices in Star Signs. One item per line: name | group | low | high | demand 0-5 | month-day the list last changed it | low-high on 7 Dec | Sticker Stack boost.
   Prices: EggValues, built from the public BSS Values list, snapshot of 25 December 2026. Stack boosts: Bee Swarm Simulator Wiki.
   Friend codes refer to items by position, so only ever add new lines at the end. Later price changes arrive in the page's database, not here. */
const MARKET_DATE="2026-12-25",MARKET_OLD="2026-12-07";
const ITEMS_RAW=`Bee Cub|Cub skins|185|200|5|12-18|215-225|
Snow Cub|Cub skins|100|110|5|12-24|115-125|
Peppermint Cub|Cub skins|90|100|5|12-24|105-115|
Gloomy Cub|Cub skins|48|52|4|12-18|54-58|
Noob Cub|Cub skins|36|40|3|12-18|38-42|
Gingerbread Cub|Cub skins|27|29|3|12-18|31-33|
Petal Cub|Cub skins|24|26|3|12-18|27-29|
Doodle Cub|Cub skins|16|18|2|12-18|17-19|
Brown Cub|Cub skins|14|16|2|12-18|16-18|
Stick Cub|Cub skins|9.5|10.5|2|12-19|11-12|
Star Cub|Cub skins|8.5|9|3|11-29|8.5-9|
Robo Cub|Cub skins|7|7.5|3|12-20|7.5-8|
Icy Crowned Hive Skin|Hive skins|32|35|||35-38|+10,000 Capacity
Wavy Purple Hive Skin|Hive skins|18|20|||20-22|+1% Honey At Hive
Doodle Hive Skin|Hive skins|7|8|||8-9|
Wavy Cyan Hive Skin|Hive skins|1.5|2|||1.5-2|+1% Honey At Hive
Wavy Yellow Hive Skin|Hive skins|0.75|0.9|||0.75-0.9|+1% Honey At Hive
Wavy Festive Hive Skin|Hive skins|0.25|0.33|||0.25-0.33|+1% Honey At Hive
Basic White Hive Skin|Hive skins|0.1|0.15|||0.1-0.15|+1% Honey At Hive
Basic Black Hive Skin|Hive skins|0.1|0.15|||0.1-0.15|+1% Honey At Hive
Basic Blue Hive Skin|Hive skins|0.05|0.1|||0.05-0.1|+1% Honey At Hive
Basic Green Hive Skin|Hive skins|0.05|0.1|||0.05-0.1|+1% Honey At Hive
Basic Pink Hive Skin|Hive skins|0.05|0.1|||0.05-0.1|+1% Honey At Hive
Basic Red Hive Skin|Hive skins|0.05|0.1|||0.05-0.1|+1% Honey At Hive
Offline Voucher|Vouchers|22|25|||24-27|+5% Epic Bee Pollen
Bear Bee Voucher|Vouchers|8|8.5|||9-9.5|+0.5% Pollen
Cub Buddy Voucher|Vouchers|6|6.25|||7-7.25|+2% Honey From Tokens
Bee Gather Voucher|Vouchers|5|5.25|||6-6.25|+2% Bee Gather Pollen
Convert Speed Voucher|Vouchers|3.25|3.5|||3.75-4|+10% Convert Rate
Ticket Voucher|Vouchers|0.7|0.8|||0.9-1|+1% Ticket Chance
Flying Rad Bee|Stickers: Bees|0.15|0.2|1|06-14||+2% Red Pollen
Flying Ninja Bee|Stickers: Bees|0.15|0.2|1|06-14||+0.25% Bee Movespeed
Flying Brave Bee|Stickers: Bees|0.15|0.2|1|06-14||+2 Rare Bee Attack
Flying Photon Bee|Stickers: Bees|0.33|0.5|3|04-05|0.33-0.5|+5% Instant Event Bee Conversion
Drooping Stubborn Bee|Stickers: Bees|0.33|0.5|3|10-14|0.33-0.5|+1% Ability Token Lifespan
Wobbly Looker Bee|Stickers: Bees|0.33|0.5|3|10-14|0.33-0.5|+1% Critical Power
Blob Bumble Bee|Stickers: Bees|0.1|0.15|2|06-24||+5% Blue Bomb Pollen
Round Rascal Bee|Stickers: Bees|0.1|0.15|2|06-24||+5% Red Bomb Pollen
Round Basic Bee|Stickers: Bees|5.5|6|3|11-26|5.5-6|x3 Common Bee Pollen
Diamond Diamond Bee|Stickers: Bees|0.2|0.25|1|04-14||+5% Mutated Bee Convert Rate
4-Pronged Vector Bee|Stickers: Bees|0.25|0.33|3|12-11||+1% Mark Ability Pollen
Tabby From Behind|Stickers: Bees|1.5|2|3|11-29|1.5-2|+1% Critical Power
Flying Festive Bee|Stickers: Bees|0.75|1|2|10-04|0.75-1|+10% Red Bee Convert Rate
Chef Hat Polar Bear|Stickers: Bears|0.025|0.05|0|02-21||+5% Instant Colorless Bee Conversion
Honey Bee Bear|Stickers: Bears|0.025|0.05|0|02-21||+2% Honey From Tokens
Bomber Bee Bear|Stickers: Bears|0.05|0.1|0|06-14||+5% Buzz Bomb Pollen
Uplooking Bear|Stickers: Bears|0.025|0.05|0|02-21||+1% Critical Power
Sitting Green Shirt Bear|Stickers: Bears|0.025|0.05|0|02-21||+10,000 Capacity
Shy Brown Bear|Stickers: Bears|0.5|0.75|2|06-20|0.5-0.75|+0.25% Bee Ability Pollen
Sitting Mother Bear|Stickers: Bears|1|1.5|3|12-20|1.5-2|+0.5% Gifted Bee Pollen
Squashed Head Bear|Stickers: Bears|0.05|0.1|0|02-21||+1% Super Critical Power
Stretched Head Bear|Stickers: Bears|0.05|0.1|0|02-21||+1% Super Crit Power
Panicked Science Bear|Stickers: Bears|0.025|0.05|0|06-13||+5% Mutated Bee Convert Rate
Dapper From Above|Stickers: Bears|0.5|0.66|1|06-24|0.5-0.66|+0.5% Pollen
Sideways Spirit Bear|Stickers: Bears|0.33|0.5|2|11-26|0.33-0.5|+10% Instant Tool Conversion
Glowering Gummy Bear|Stickers: Bears|12|13|2|11-29|12-13|+1% Honey Per Goo
Stranded Sun Bear|Stickers: Bears|13|14|2|12-18|14-15|+10,000 Capacity
Flying Bee Bear|Stickers: Bears|0|0.025|0|02-21||+1% Event Bee Pollen
Menacing Mantis|Stickers: Mobs|0.025|0.05|0|05-23||+5% Pineapple Patch Pollen
Little Scorpion|Stickers: Mobs|0.05|0.1|0|06-14||+5% Rose Field Pollen
Left Facing Ant|Stickers: Mobs|0.05|0.1|0|06-14||+1 Legendary Bee Attack
Walking Stick Nymph|Stickers: Mobs|1|1.5|4|12-25||+1% Bee Attack
Forward Facing Spider|Stickers: Mobs|0.05|0.1|0|06-14||+10% Spider Field Capacity
Forward Facing Aphid|Stickers: Mobs|0.025|0.05|0|02-21||+1% Bee Attack
Right Facing Stump Snail|Stickers: Mobs|0.05|0.1|0|06-14||+5% Stump Field Pollen
Standing Bean Bug|Stickers: Mobs|0.15|0.2|2|10-09||+2% Pollen From Tools
Small Blue Chick|Stickers: Mobs|0.33|0.5|3|10-10|0.33-0.5|+2% Blue Pollen
Tadpole|Stickers: Critters|0.025|0.05|0|02-21||+3% Bubble Pollen
Happy Fish|Stickers: Critters|0.025|0.05|0|02-21||+3% Bubble Pollen
Coiled Snake|Stickers: Critters|0.025|0.05|0|06-14||+1 Epic Bee Attack
Standing Caterpillar|Stickers: Critters|0.025|0.05|0|06-14||+10% Rare Bee Pollen
Round Green Critter|Stickers: Critters|0.15|0.2|0|10-09||+2% Bee Gathering Pollen
Flying Magenta Critter|Stickers: Critters|0.05|0.1|0|06-24||+2% Bee Gathering Pollen
Blue Triangle Critter|Stickers: Critters|0.15|0.2|0|03-21||+2% Bee Gathering Pollen
Purple Pointed Critter|Stickers: Critters|0.15|0.2|0|03-21||+2% Bee Gathering Pollen
Orange Leg Critter|Stickers: Critters|0.15|0.2|0|03-21||+2% Bee Gathering Pollen
Critter In A Stocking|Stickers: Critters|0.05|0.1|1|06-24||+2% Bee Gathering Pollen
Festive Pufferfish|Stickers: Critters|0.2|0.25|1|02-21||+2% Bomb Pollen
Capricorn Star Sign|Stickers: Star signs|1|1|5|08-17||+2% Capacity
Aquarius Star Sign|Stickers: Star signs|1|1|5|08-17||+2% Capacity
Pisces Star Sign|Stickers: Star signs|1|1|5|08-17||+2% Capacity
Aries Star Sign|Stickers: Star signs|1|1|5|08-17||+2% Capacity
Taurus Star Sign|Stickers: Star signs|1|1|5|08-17||+2% Capacity
Gemini Star Sign|Stickers: Star signs|1|1|5|08-17||+2% Capacity
Cancer Star Sign|Stickers: Star signs|1|1|5|08-17||+2% Capacity
Leo Star Sign|Stickers: Star signs|1|1|5|08-17||+2% Capacity
Virgo Star Sign|Stickers: Star signs|1|1|5|08-17||+2% Capacity
Libra Star Sign|Stickers: Star signs|1|1|5|08-17||+2% Capacity
Scorpio Star Sign|Stickers: Star signs|1|1|5|08-17||+2% Capacity
Sagittarius Star Sign|Stickers: Star signs|1|1|5|08-17||+2% Capacity
Sunflower Field Stamp|Stickers: Field stamps|0.5|0.66|3|12-24||+10% Sunflower Field Pollen
Dandelion Field Stamp|Stickers: Field stamps|0.5|0.66|3|12-24|0.33-0.5|+10% Dandelion Field Pollen
Mushroom Field Stamp|Stickers: Field stamps|0.5|0.66|3|12-24|0.33-0.5|+10% Mushroom Field Pollen
Blue Flower Field Stamp|Stickers: Field stamps|0.5|0.66|3|12-24|0.33-0.5|+10% Blue Flower Field Pollen
Clover Field Stamp|Stickers: Field stamps|0.5|0.66|3|12-24|0.33-0.5|+10% Clover Field Pollen
Strawberry Field Stamp|Stickers: Field stamps|0.5|0.66|3|12-24||+10% Strawberry Field Pollen
Spider Field Stamp|Stickers: Field stamps|0.75|1|3|12-24|0.5-0.75|+10% Spider Field Pollen
Bamboo Field Stamp|Stickers: Field stamps|0.5|0.66|3|12-24|0.33-0.5|+10% Bamboo Field Pollen
Pineapple Patch Stamp|Stickers: Field stamps|0.5|0.66|3|12-24||+10% Pineapple Patch Pollen
Stump Field Stamp|Stickers: Field stamps|0.5|0.66|3|12-24||+10% Stump Field Pollen
Cactus Field Stamp|Stickers: Field stamps|0.5|0.66|3|12-24|0.33-0.5|+10% Cactus Field Pollen
Pumpkin Patch Stamp|Stickers: Field stamps|0.5|0.66|3|12-24||+10% Pumpkin Patch Pollen
Pine Tree Forest Stamp|Stickers: Field stamps|3|3.5|4|12-24|2.5-3|+10% Pine Tree Forest Pollen
Rose Field Stamp|Stickers: Field stamps|0.75|1|3|12-24|0.5-0.75|+10% Rose Field Pollen
Hub Field Stamp|Stickers: Field stamps|0.25|0.33|3|10-01||+10% Hub Field Pollen
Mountain Top Field Stamp|Stickers: Field stamps|0.5|0.66|3|12-24|0.33-0.5|+10% Mountain Top Field Pollen
Pepper Patch Stamp|Stickers: Field stamps|3|3.5|4|12-24|2.5-3|+10% Pepper Patch Pollen
Coconut Field Stamp|Stickers: Field stamps|0.5|0.66|3|12-24|0.33-0.5|+10% Coconut Field Pollen
Ant Field Stamp|Stickers: Field stamps|0.2|0.25|2|10-01||+0.5% Bee Attack
Scooper|Stickers: Tools|0.2|0.25|3|06-14||+2% Pollen From Tools
Rake|Stickers: Tools|0.2|0.25|3|06-14||+2% Pollen From Tools
Clippers|Stickers: Tools|0.2|0.25|3|06-14||+2% Pollen From Tools
Magnet|Stickers: Tools|0.2|0.25|3|06-14||+2% Pollen From Tools
Vacuum|Stickers: Tools|0.2|0.25|3|06-14||+2% Pollen From Tools
Super-Scooper|Stickers: Tools|0.2|0.25|3|06-14||+2% Pollen From Tools
Pulsar|Stickers: Tools|0.2|0.25|3|06-14||+2% Pollen From Tools
Electro-Magnet|Stickers: Tools|0.2|0.25|3|06-14||+2% Pollen From Tools
Scissors|Stickers: Tools|0.2|0.25|3|06-14||+2% Pollen From Tools
Honey Dipper|Stickers: Tools|0.15|0.2|1|06-14||+2% Pollen From Tools
Bubble Wand|Stickers: Tools|0.05|0.1|1|05-14||+2% Pollen From Tools
Scythe|Stickers: Tools|0.2|0.25|2|07-23||+2% Pollen From Tools
Golden Rake|Stickers: Tools|0.1|0.15|1|02-21||+2% Pollen From Tools
Spark Staff|Stickers: Tools|0.2|0.25|3|06-13||+2% Pollen From Tools
Porcelain Dipper|Stickers: Tools|0.1|0.15|1|02-21||+2% Pollen From Tools
Petal Wand|Stickers: Tools|0|0.025|0|06-07||+2% Pollen From Tools
Tide Popper|Stickers: Tools|0.025|0.05|0|02-21||+2% Pollen From Tools
Dark Scythe|Stickers: Tools|0.025|0.05|0|02-21||+2% Pollen From Tools
Gummyballer|Stickers: Tools|0.25|0.33|2|06-13||+2% Pollen From Tools
Blowing Leaf|Stickers: Leaves|0|0.025|0|02-21||+1% White Pollen
Cordate Leaf|Stickers: Leaves|0|0.025|0|05-13||+1% Capacity
Cunate Leaf|Stickers: Leaves|0|0.025|0|05-13||+1% Capacity
Elliptic Leaf|Stickers: Leaves|0|0.025|1|02-21||+1% Capacity
Hastate Leaf|Stickers: Leaves|0|0.025|0|05-13||+1% Capacity
Lanceolate Leaf|Stickers: Leaves|0|0.025|0|05-13||+1% Capacity
Lyrate Leaf|Stickers: Leaves|0|0.025|0|05-13||+1% Capacity
Oblique Leaf|Stickers: Leaves|0|0.025|0|05-13||+1% Capacity
Rhomboid Leaf|Stickers: Leaves|0|0.025|0|05-13||+1% Capacity
Reniform Leaf|Stickers: Leaves|0|0.025|0|05-13||+1% Capacity
Spatulate Leaf|Stickers: Leaves|0|0.025|0|05-13||+1% Capacity
Spore Covered Puffshroom|Stickers: Mushrooms|0|0.025|0|07-23||+2% Pollen From Tools
White Button Mushroom|Stickers: Mushrooms|0.025|0.05|0|02-21||+25% Common Bee Pollen
Fly Agaric Mushroom|Stickers: Mushrooms|0.05|0.1|0|02-21||+10% Rare Bee Pollen
Porcini Mushroom|Stickers: Mushrooms|0.05|0.1|0|02-21||+5% Epic Bee Pollen
Oiler Mushroom|Stickers: Mushrooms|0.15|0.2|1|06-14||+5% Epic Bee Pollen
Morel Mushroom|Stickers: Mushrooms|0.15|0.2|1|06-14||+10% Rare Bee Pollen
Chanterelle Mushroom|Stickers: Mushrooms|0.15|0.2|1|06-14||+5% Epic Bee Pollen
Shiitake Mushroom|Stickers: Mushrooms|0.15|0.2|1|06-14||+1% Event Bee Pollen
Black Truffle Mushroom|Stickers: Mushrooms|0.1|0.15|1|06-24||+5% Legendary Bee Pollen
Prismatic Mushroom|Stickers: Mushrooms|0.75|1|3|07-21|0.75-1|+1% Mythic Bee Pollen
Satisfying Nectar Icon|Stickers: Nectar|0.25|0.33|3|10-11||+2% White Pollen
Refreshing Nectar Icon|Stickers: Nectar|0.25|0.33|3|10-11||+1% Unique Instant Conversion
Motivating Nectar Icon|Stickers: Nectar|0.25|0.33|3|10-11||+0.25% Bee Ability Rate
Invigorating Nectar Icon|Stickers: Nectar|0.25|0.33|3|10-11||+2% Red Pollen
Comforting Nectar Icon|Stickers: Nectar|0.25|0.33|3|10-11||+2% Blue Pollen
Pearl Girl|Stickers: Paintings|0.5|1|2|06-14|0.5-1|+2% White Field Capacity
Abstract Color Painting|Stickers: Paintings|3.5|4|4|07-22|3.5-4|+20,000 Capacity
Prism Painting|Stickers: Paintings|0.25|0.33|1|10-09||+5% Legendary Bee Pollen
Banana Painting|Stickers: Paintings|0.25|0.33|1|10-09||+5% Legendary Bee Pollen
Ionic Column Top|Stickers: Decorations|19|21|3|12-20|20-22|+20,000 Capacity
Ionic Column Middle|Stickers: Decorations|5|6|3|05-21|5-6|+20,000 Capacity
Ionic Column Base|Stickers: Decorations|19|21|3|12-20|20-22|+20,000 Capacity
Orange Step Array|Stickers: Decorations|0.1|0.15|1|06-14||+5 Convert Amount
Orange Green Tri Deco|Stickers: Decorations|0.15|0.2|1|06-24||+5 Convert Amount
Orange Swirled Marble|Stickers: Decorations|0|0.05|0|06-24||+3% Flame Pollen
Blue And Green Marble|Stickers: Decorations|0|0.05|0|06-24||+2% Blue Pollen
Yellow Swirled Marble|Stickers: Decorations|0|0.05|0|06-24||+0.5% Honey Per Pollen
Diamond Cluster|Stickers: Decorations|0|0.05|0|06-24||+15% Convert Rate
Diamond Trim|Stickers: Decorations|0|0.05|0|06-24||+0.5% Honey Per Pollen
Cyan Decorative Border|Stickers: Decorations|0.05|0.1|0|06-14||+0.5% Honey Per Pollen
Left Gold Swirl Fleuron|Stickers: Decorations|1|1.5|3|12-23|1.5-2|+0.5% Honey Per Pollen
Right Gold Swirl Fleuron|Stickers: Decorations|1|1.5|3|12-23|1.5-2|+0.5% Honey Per Pollen
Left Shining Diamond Fleuron|Stickers: Decorations|1|1.5|3|12-23|1.5-2|+0.5% Honey Per Pollen
Right Shining Diamond Fleuron|Stickers: Decorations|1|1.5|3|12-23|1.5-2|+0.5% Honey Per Pollen
Left Mythic Gem Fleuron|Stickers: Decorations|1|1.5|3|12-23|1.5-2|+0.5% Honey Per Pollen
Right Mythic Gem Fleuron|Stickers: Decorations|1|1.25|3|12-18|1.5-2|+0.5% Honey Per Pollen
Purple Fleuron|Stickers: Decorations|0.15|0.2|1|10-09||+1% Super Crit Power
Green Beesmas Light|Stickers: Beesmas|0.1|0.15|1|07-02||+1% Critical Power
Blue Beesmas Light|Stickers: Beesmas|0.1|0.15|1|07-02||+2% Blue Pollen
Red Beesmas Light|Stickers: Beesmas|0.1|0.15|1|07-02||+2% Red Pollen
Yellow Beesmas Light|Stickers: Beesmas|0.1|0.15|1|07-02||+10% Convert Rate
Party Robo Bear|Stickers: Beesmas|0.75|1|2|06-14|0.75-1|+1% Duped Ability Pollen
Festive Pea|Stickers: Beesmas|0.33|0.5|2|02-21|0.33-0.5|+1% Gifted Bee Attack
BBM From Below|Stickers: Beesmas||||||x1.01 Pollen
Grey Diamond Logo|Stickers: Roblox games|0.025|0.05|0|02-21||+2% Event Bee Pollen
Orphan Dog|Stickers: Roblox games|0|0.025|0|02-21||+2% Bee Gathering Pollen
Pizza Delivery Man|Stickers: Roblox games|0|0.025|0|02-21||+10% Red Bee Convert Rate
Interrobang Block|Stickers: Roblox games|0|0.025|0|06-14||+1% Critical Power
Theatrical Intruder|Stickers: Roblox games|0.025|0.05|0|02-21||+1% Bee Attack
Desperate Booth|Stickers: Roblox games|0|0.025|0|02-21||+2% Honey From Tokens
Built Ship|Stickers: Roblox games|0|0.025|0|02-21||+2% Blue Field Capacity
Grey Shape Companion|Stickers: Roblox games|0|0.025|0|02-21||+2% Honey From Tokens
Evil Pig|Stickers: Roblox games|0|0.025|0|02-21||+1 Epic Bee Attack
Waving Townsperson|Stickers: Roblox games|0|0.05|0|07-23||+10% Blue Bee Convert Rate
Cop And Robber|Stickers: Roblox games|0|0.025|0|02-21||+0.5 Blue Bee Attack
Shocked Hive Slot|Stickers: Misc|0.2|0.25|1|06-07||+1% White Pollen
Bear Bee Offer|Stickers: Misc|2|2.5|4|11-29|2-2.5|+2% Event Bee Pollen
Tabby Scratch|Stickers: Misc|0.15|0.2|1|05-12||+10% Scratch Pollen
Fuzz Bomb|Stickers: Misc|0.05|0.075|1|08-15||+5% Buzz Bomb Pollen
Precise Eye|Stickers: Misc|0.25|0.33|1|05-26||+1% Super Crit Power
Green Plus Sign|Stickers: Misc|0|0.025|0|02-21||+10,000 Capacity
Green Check Mark|Stickers: Misc|0|0.025|0|02-21||+10,000 Capacity
Red X|Stickers: Misc|0|0.025|0|02-21||+10% Convert Rate
Alert Icon|Stickers: Misc|0|0.025|0|02-21||+5% Red Bomb Pollen
Yellow Right Arrow|Stickers: Misc|0.025|0.05|0|06-14||+5% Instant Bee Gather Conversion
Yellow Left Arrow|Stickers: Misc|0.05|0.1|0|07-23||+5% Instant Bee Gather Conversion
Simple Sun|Stickers: Misc|0|0.025|0|02-21||+10% Convert Rate
Pink Cupcake|Stickers: Misc|0.025|0.05|0|02-21||+0.5% Honey Per Goo
Rubber Duck|Stickers: Misc|0|0.025|0|02-21||+10% Rare Bee Pollen
Baseball Swing|Stickers: Misc|0|0.025|0|07-23||+2% Pollen From Tools
Yellow Coffee Mug|Stickers: Misc|0|0.025|0|07-23||+10% Convert Rate
Launching Rocket|Stickers: Misc|0|0.025|0|02-21||+15,000 Capacity
Thumbs Up Hand|Stickers: Misc|0.025|0.05|0|02-21||+10,000 Capacity
Peace Sign Hand|Stickers: Misc|0.025|0.05|0|02-21||+10% Convert Rate
Traffic Light|Stickers: Misc|0|0.025|0|02-21||+10,000 Capacity
Window|Stickers: Misc|0.025|0.05|0|02-21||+1% Honey At Hive
Simple Skyscraper|Stickers: Misc|0|0.025|0|02-21||+1% Honey At Hive
Simple Mountain|Stickers: Misc|0.025|0.05|0|02-21||+19% Mountain Top Field Capacity (Listed as 10% in-game)
Pale Heart|Stickers: Misc|0.025|0.05|0|02-21||+2% Bee Gathering Pollen
Colorful Buttons|Stickers: Misc|0|0.025|0|02-21||+10% Convert Rate
Giraffe|Stickers: Misc|0|0.025|0|02-21||+10% Convert Rate
Silly Tongue|Stickers: Misc|0.025|0.05|2|03-21||+2% Honey From Tokens
White Flag|Stickers: Misc|0.025|0.05|0|02-21||+2% White Pollen
Pyramid|Stickers: Misc|0|0.025|0|02-21||+19% Cactus Field Capacity (Listed at 10% in-game)
Tiny House|Stickers: Misc|0.05|0.1|0|02-21||+10% Convert Rate At Hive
TNT|Stickers: Misc|0.05|0.075|0|07-21||+2% Bomb Pollen
Wishbone|Stickers: Misc|0.05|0.1||02-21||+1% Critical Power
Yellow Umbrella|Stickers: Misc|0|0.025|0|02-21||+10% Instant Rare Bee Conversion
Red Palm Hand|Stickers: Misc|0.025|0.05|0|03-21||+2% Red Field Capacity
Yellow Sticky Hand|Stickers: Misc|0.25|0.33|1|06-14||+0.5 Honey Per Goo
Yellow Walking Wiggly Person|Stickers: Misc|0|0.025|0|02-21||+5% Movement Collection Pollen
Green SELL|Stickers: Misc|0|0.025|0|02-21||+10% Convert Rate At Hive
Yellow Hi|Stickers: Misc|0|0.025|0|02-21||+10% Convert Rate
AFK|Stickers: Misc|0.05|0.1|0|02-21||+10% Convert Rate At Hive
Auryn|Stickers: Misc|1|1.5|3|11-29|1-1.5|+3% Capacity
Pink Chair|Stickers: Misc|0.025|0.05|0|02-21||+0.25% Bee Ability Pollen
Doodle S|Stickers: Misc|0.025|0.05|0|02-21||+10,000 Capacity
Triple Exclamation|Stickers: Misc|0.025|0.05|0|02-21||+1% Critical Power
Eighth Note|Stickers: Misc|0.025|0.05|0|02-21||+1% Critical Power
Eviction|Stickers: Misc|1.5|2|4|09-19|1.5-2|+20,000 Capacity
Fork And Knife|Stickers: Misc|0.025|0.05|0|02-21||+2% White Field Capacity
Shining Halo|Stickers: Misc|0.2|0.25|1|12-24||+0.5% Pollen
Rhubarb|Stickers: Misc|0|0.025|0|02-21||+2% Bee Gathering Pollen
Sprout|Stickers: Misc|0|0.025|0|02-21||+1% Capacity
Palm Tree|Stickers: Misc|0.15|0.2|1|12-24||+19% Coconut Field Capacity (listed as 10% in-game)
Jack-O-Lantern|Stickers: Misc|0.25|0.33|2|10-09||+19% Pumpkin Patch Capacity (listed as 10% in-game)
Lightning|Stickers: Misc|0.05|0.1|1|06-14||+1% Tool Swing Speed
Simple Cloud|Stickers: Misc|0|0.025|0|02-21||+1% White Pollen
Grey Raining Cloud|Stickers: Misc|0.05|0.1|0|02-21||+2% Blue Pollen
Tornado|Stickers: Misc|0.75|1|4|06-20|0.75-1|+10% Tornado Pollen
Small Flame|Stickers: Misc|0.025|0.05|0|02-21||+3% Flame Pollen
Dark Flame|Stickers: Misc|0.33|0.4|3|09-20||+3% Flame Pollen
Small Shield|Stickers: Misc|0.05|0.1|0|10-09||+0.5% Dodge Chance
Robot Head|Stickers: Misc|0.25|0.33|1|10-09||+1% Duped Ability Pollen
Cyan Hilted Sword|Stickers: Misc|4|4.5|3|12-03|4-4.5|+2% Bee Attack
Cool Backpack|Stickers: Misc|0.25|0.33|2|06-14||+1% Capacity
Standing Beekeeper|Stickers: Misc|0.05|0.075|0|07-21||+2% White Pollen
Red Wailing Cry|Stickers: Misc|0.05|0.075|0|07-21||+2% Instant Red Bee Conversion
Hourglass|Stickers: Misc|0.25|0.33|2|06-14||+20,000 Capacity
Atom Symbol|Stickers: Misc|0|0.025|0|02-21||+5% Instant Bomb Conversion
Barcode|Stickers: Misc|0.025|0.05|0|02-21||+10% Convert Rate
Wall Crack|Stickers: Misc|2|3|3|09-21|2-3|+10% Colorless Bee Convert Rate
Green Circle|Stickers: Misc|0|0.025|0|07-23||+1% Critical Power 
Blue Square|Stickers: Misc|0|0.025|0|04-04||+2% Critical Power
Black Diamond|Stickers: Misc|0.33|0.4|3|10-09||+3% Critical Power
Waxing Crescent Moon|Stickers: Misc|0.05|0.1|0|02-21||+1% Capacity
Glowing Smile|Stickers: Misc|0.33|0.5|2|06-20|0.33-0.5|+2% Capacity
Saturn|Stickers: Misc|0.05|0.1|0|02-21||+1% Mark Ability Pollen
Black Star|Stickers: Misc|1.25|1.75|4|12-25||+3% Bomb Pollen
Cyan Star|Stickers: Misc|0.75|1.25|4|12-25||+3% Instant Gifted Bee Conversion
Shining Star|Stickers: Misc|0.75|1.25|4|12-25||+0.5% Gifted Bee Pollen
Tough Potato|Stickers: Misc|0|0.025|0|02-21||+1% Bee Attack
Young Elf|Stickers: Misc|0|0.025|0|02-21||+2% Ungifted Bee Pollen
Shrugging Heart|Stickers: Misc|0.05|0.075|0|07-23||+2% Red Pollen
Classic Killroy|Stickers: Misc|0|0.025|0|02-21||+1% White Pollen
Killroy With Hair|Stickers: Misc|0|0.025|0|02-21||+10% Convert Rate
Taunting Doodle Person|Stickers: Misc|0.25|0.33|1|06-24||+1% Critical Power
Prehistoric Hand|Stickers: Misc|0.2|0.25|0|02-21||+20% Convert Rate
Prehistoric Boar|Stickers: Misc|0.1|0.15|0|10-09||+2% Capacity
Red Doodle Person|Stickers: Misc|0|0.05|0|06-24||+2% Red Field Capacity
Moai|Stickers: Misc|0.05|0.1|0|02-21||+2% Capacity
Nessie|Stickers: Misc|28|32|2|12-23|35-40|+2% Event Bee Pollen
Royal Symbol|Stickers: Misc|8|9|3|12-18|9-10|+1% Super Crit Power
Royal Bear|Stickers: Misc|0.25|0.33|3|12-11||+1% Super Crit Power
Mythic M|Stickers: Misc|0.15|0.2|2|10-09||+1% Mythic Bee Pollen
Small Tickseed|Stickers: Misc|0.025|0.05|0|06-07||+5% Sunflower Field Pollen
Small White Daisy|Stickers: Misc|0.025|0.05|0|06-07||+1% White Pollen
Small Pink Tulip|Stickers: Misc|0.025|0.05|0|06-07||+5% Mushroom Field Pollen
Small Dandelion|Stickers: Misc|0.025|0.05|0|06-07||+5% Dandelion Field Pollen
Purple 4-Point Flower|Stickers: Misc|0.25|0.33|2|07-21||+1% Super Crit Power`;
/* other spellings the price list uses */
const NAME_ALIAS={"Blob Bumble":"Blob Bumble Bee","Bomber Bear":"Bomber Bee Bear","Dapper Bear From Above":"Dapper From Above","Jack-0-Lantern":"Jack-O-Lantern","Green Sell":"Green SELL","Wavy Gold Hive Skin":"Wavy Yellow Hive Skin","Red Hive Skin":"Basic Red Hive Skin","Blue Hive Skin":"Basic Blue Hive Skin","Green Hive Skin":"Basic Green Hive Skin","Pink Hive Skin":"Basic Pink Hive Skin","White Hive Skin":"Basic White Hive Skin","Black Hive Skin":"Basic Black Hive Skin"};
/* beequips are priced per roll: [name, cheapest roll, best roll], list of 13 December 2026 */
const BEEQUIPS=[["Autumn Sunhat",0.05,24.0],["Bandage",0.05,10.0],["Bang Snap",0.15,8.0],["Bead Lizard",0.5,80.0],["Beesmas Top",0.15,24.0],["Beesmas Tree Hat",0.0,49.0],["Beret",0.25,80.0],["Bottle Cap",0.0,3.0],["Bubble Light",0.1,3.0],["Camo Bandana",0.05,3.0],["Camphor Lip Balm",0.1,500.0],["Candy Ring",0.25,175.0],["Charm Bracelet",0.5,130.0],["Demon Talisman",0.33,2.0],["Electric Candle",0.0,0.0],["Elf Cap",0.25,150.0],["Festive Wreath",2.0,125.0],["Icicles",0.05,3.0],["Kazoo",0.5,250.0],["Lei",0.5,45.0],["Lump of Coal",0.2,3.0],["Paper Angel",0.33,230.0],["Paperclip",0.1,125.0],["Peppermint Antennas",0.33,155.0],["Pinecone",1.5,240.0],["Pink Eraser",0.0,0.025],["Pink Shades",1.0,660.0],["Poinsettia",0.5,210.0],["Reindeer Antlers",2.0,180.0],["Rose Headband",0.1,140.0],["Single Mitten",0.05,18.0],["Smiley Sticker",0.33,235.0],["Snow Globe",0.75,1.0],["Snow Tiara",0.5,250.0],["Sweatband",0.15,175.0],["Thimble",0.0,15.0],["Thumbtack",0.25,26.0],["Toy Drum",0.5,125.0],["Toy Horn",0.25,165.0],["Warm Scarf",0.0,0.5],["Whistle",0.5,340.0]];
/* stickers this year's Beesmas quests ask for: [sticker, how many, who, sure = everyone gets this one] */
const QUEST_STICKERS=[["Shining Star",1,"Onett (ou Black ou Cyan Star)",1],["Black Star",1,"Onett (ou Shining ou Cyan Star)",1],["Cyan Star",1,"Onett (ou Shining ou Black Star)",1],["Walking Stick Nymph",1,"Stick Bug",1],["Yellow Coffee Mug",1,"Dapper Bear",1],["Honey Bee Bear",1,"Honey Bee",1],["Oblique Leaf",5,"Dapper Bear"],["Rhomboid Leaf",5,"Dapper Bear"],["Flying Rad Bee",1,"Dapper Bear"],["Wobbly Looker Bee",1,"Dapper Bear"],["Simple Sun",2,"Science Bear"],["Traffic Light",1,"Science Bear"],["Petal Wand",1,"Spirit Bear"],["Shrugging Heart",1,"Spirit Bear"],["Pale Heart",1,"Spirit Bear"],["Barcode",1,"Robo Bear"],["Pink Cupcake",1,"Robo Bear"]];

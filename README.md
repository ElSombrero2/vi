# VI - Open Source GTA VI Interactive Map

VI is a community web application for exploring an interactive map of Leonida. It displays PMTiles maps, geographic zones, and points of interest from the game universe through an interface designed to help users find locations quickly.

## Features

- Interactive map powered by MapLibre GL and PMTiles tiles.
- Display of regions, districts, cities, and counties.
- Points of interest with names and geographic zones.
- Locations organized by category, kind, and type.
- Responsive interface with vertical and horizontal navigation.

## Technologies

- Next.js 16
- React 19
- TypeScript
- MapLibre GL
- react-map-gl
- PMTiles
- Tailwind CSS
- Ky

## Requirements

- Node.js 20 or later
- npm
- An accessible server hosting the PMTiles files
- An API providing zone data

## Installation

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env.local` file from `.env.example`:

   ```bash
   cp .env.example .env.local
   ```

3. Configure the environment variables:

   ```env
   NEXT_PUBLIC_API_URL=http://localhost:3001
   NEXT_PUBLIC_MAP_SERVER_URL=http://localhost:8080
   ```

   `NEXT_PUBLIC_API_URL` must point to an API that exposes zone data at `/zones.json`. `NEXT_PUBLIC_MAP_SERVER_URL` must point to the server hosting `leonida-night.pmtiles`.

4. Start the development server:

   ```bash
   npm run dev
   ```

The application is then available at `http://localhost:3000`.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Creates a production build |
| `npm run start` | Starts the application in production mode |
| `npm run lint` | Checks the code with ESLint |

# Color Profiles

Each category, kind, and type has its own label, color, icon, and font color.

Here is the complete list.

## Categories

| id | icon | label | color | font_color |
|---|---|---|---|---|
| `CRIME_WEAPONS` | `crosshair` | Crime & Weapons | `#FF2E63` | `#09182C` |
| `COLLECTIBLES` | `gem` | Collectibles | `#FFC93C` | `#09182C` |
| `SHOPS_FOOD_LEISURE` | `store` | Shops, Food & Leisure | `#FF8A3D` | `#09182C` |
| `TRANSPORT_VEHICLES` | `car` | Transport & Vehicles | `#00D4D8` | `#09182C` |
| `ACTIVITIES_EXPLORATION` | `compass` | Activities & Exploration | `#A66CFF` | `#09182C` |

## Kinds

| kind | icon | label | color | font_color |
|---|---|---|---|---|
| `bank` | `landmark` | Bank | `#FF2E63` | `#09182C` |
| `gang` | `users` | Gang | `#C1121F` | `#E4E4E7` |
| `kittylab` | `flask-conical` | Kittylab | `#FF9EC4` | `#09182C` |
| `other` | `ellipsis` | Other | `#B39DDB` | `#09182C` |
| `payday` | `banknote` | Payday | `#FFB3C1` | `#09182C` |
| `safe` | `vault` | Safe | `#8F1D47` | `#E4E4E7` |
| `shop` | `shopping-bag` | Shop | `#1DE9B6` | `#09182C` |
| `smash` | `gem` | Smash | `#FF5D8F` | `#09182C` |
| `store` | `store` | Store | `#B0003A` | `#E4E4E7` |
| `towatm` | `truck` | Towatm | `#FF8A65` | `#09182C` |
| `weapon` | `crosshair` | Weapon | `#FF3D3D` | `#09182C` |
| `bottle` | `wine` | Bottle | `#FFB703` | `#09182C` |
| `bridge` | `waypoints` | Bridge | `#E9C46A` | `#09182C` |
| `card` | `spade` | Card | `#FFE14D` | `#09182C` |
| `clothing` | `shirt` | Clothing | `#E07A5F` | `#09182C` |
| `doubloon` | `coins` | Doubloon | `#B8962E` | `#09182C` |
| `flamingo` | `bird` | Flamingo | `#FFE0A3` | `#09182C` |
| `loot` | `package-open` | Loot | `#FFC93C` | `#09182C` |
| `magazine` | `newspaper` | Magazine | `#F6E27F` | `#09182C` |
| `meteorite` | `orbit` | Meteorite | `#FF9F1C` | `#09182C` |
| `mural` | `paintbrush` | Mural | `#D4E157` | `#09182C` |
| `package` | `package` | Package | `#9ACD32` | `#09182C` |
| `playlist` | `music` | Playlist | `#F0FF8A` | `#09182C` |
| `scoop` | `container` | Scoop | `#FFF3A3` | `#09182C` |
| `streetart` | `palette` | Streetart | `#7ED957` | `#09182C` |
| `treasure` | `crown` | Treasure | `#CC8A00` | `#09182C` |
| `underwater` | `waves` | Underwater | `#9BE8C8` | `#09182C` |
| `watch` | `watch` | Watch | `#8C6D1F` | `#E4E4E7` |
| `arcade` | `gamepad-2` | Arcade | `#E8590C` | `#09182C` |
| `bookswap` | `book-open` | Bookswap | `#FFA45B` | `#09182C` |
| `fence` | `wrench` | Fence | `#9C3D0F` | `#E4E4E7` |
| `fishing` | `fish` | Fishing | `#FF8E3C` | `#09182C` |
| `food` | `utensils` | Food | `#FF9F43` | `#09182C` |
| `hoop` | `circle-dot` | Hoop | `#FF7F50` | `#09182C` |
| `hotel` | `bed-double` | Hotel | `#FF4FD8` | `#09182C` |
| `hunting` | `binoculars` | Hunting | `#B8651B` | `#09182C` |
| `leisure` | `popcorn` | Leisure | `#FFC078` | `#09182C` |
| `meditation` | `flower-2` | Meditation | `#FFD8A8` | `#09182C` |
| `range` | `target` | Range | `#FFD43B` | `#09182C` |
| `safehouse` | `house` | Safehouse | `#FF4E1F` | `#09182C` |
| `transport` | `bus` | Transport | `#00D4D8` | `#09182C` |
| `vehicle` | `car` | Vehicle | `#3DA5FF` | `#09182C` |
| `basejump` | `mountain-snow` | Basejump | `#5C6BFF` | `#09182C` |
| `building` | `building-2` | Building | `#A66CFF` | `#09182C` |
| `civic` | `siren` | Civic | `#3D5AFE` | `#E4E4E7` |
| `drone` | `satellite` | Drone | `#8E7CFF` | `#09182C` |
| `easteregg` | `egg` | Easteregg | `#E2A8FF` | `#09182C` |
| `event` | `zap` | Event | `#C44DFF` | `#09182C` |
| `knife` | `swords` | Knife | `#7B2FF7` | `#E4E4E7` |
| `nature` | `trees` | Nature | `#3DDC97` | `#09182C` |
| `race` | `flag` | Race | `#8B5CF6` | `#09182C` |
| `stunt` | `rocket` | Stunt | `#F15BB5` | `#09182C` |
| `waink` | `eye` | Waink | `#6EC1FF` | `#09182C` |

## Types

| type | icon | label | color | font_color |
|---|---|---|---|---|
| `Bank` | `landmark` | Bank | `#FF2E63` | `#09182C` |
| `Gang compound` | `skull` | Gang compound | `#FF2E63` | `#09182C` |
| `Gang operation` | `users` | Gang operation | `#FF2E63` | `#09182C` |
| `Kitty Litter Lab` | `flask-conical` | Kitty Litter Lab | `#FF2E63` | `#09182C` |
| `Armor Spawn` | `shield` | Armor Spawn | `#FF2E63` | `#09182C` |
| `Payday loan` | `banknote` | Payday loan | `#FF2E63` | `#09182C` |
| `Safe` | `vault` | Safe | `#FF2E63` | `#09182C` |
| `ATM` | `credit-card` | ATM | `#FF2E63` | `#09182C` |
| `Ammu-Nation` | `crosshair` | Ammu-Nation | `#FF2E63` | `#09182C` |
| `Smash 'n' Grab` | `gem` | Smash 'n' Grab | `#FF2E63` | `#09182C` |
| `Convenience store` | `store` | Convenience store | `#FF2E63` | `#09182C` |
| `Liquor store` | `wine` | Liquor store | `#FF2E63` | `#09182C` |
| `Towable ATM` | `truck` | Towable ATM | `#FF2E63` | `#09182C` |
| `Unique Weapon` | `swords` | Unique Weapon | `#FF2E63` | `#09182C` |
| `Weapon pickup` | `crosshair` | Weapon pickup | `#FF2E63` | `#09182C` |
| `Message in a bottle` | `mail` | Message in a bottle | `#FFC93C` | `#09182C` |
| `Under the bridge` | `waypoints` | Under the bridge | `#FFC93C` | `#09182C` |
| `Americas Next Top Hooker card` | `spade` | Americas Next Top Hooker card | `#FFC93C` | `#09182C` |
| `Backyard Wrestling card` | `spade` | Backyard Wrestling card | `#FFC93C` | `#09182C` |
| `Collectible card` | `spade` | Collectible card | `#FFC93C` | `#09182C` |
| `Delights card` | `spade` | Delights card | `#FFC93C` | `#09182C` |
| `Ed Comics card` | `spade` | Ed Comics card | `#FFC93C` | `#09182C` |
| `Jack Of Hearts card` | `spade` | Jack Of Hearts card | `#FFC93C` | `#09182C` |
| `Legends Of Ratface card` | `spade` | Legends Of Ratface card | `#FFC93C` | `#09182C` |
| `Liberty City Penetrators card` | `spade` | Liberty City Penetrators card | `#FFC93C` | `#09182C` |
| `Liberty City Swingers card` | `spade` | Liberty City Swingers card | `#FFC93C` | `#09182C` |
| `Liberty City Wrath card` | `spade` | Liberty City Wrath card | `#FFC93C` | `#09182C` |
| `Los Santos Corkers card` | `spade` | Los Santos Corkers card | `#FFC93C` | `#09182C` |
| `Los Santos Panic card` | `spade` | Los Santos Panic card | `#FFC93C` | `#09182C` |
| `Los Santos Pounders card` | `spade` | Los Santos Pounders card | `#FFC93C` | `#09182C` |
| `Nine1nine card` | `spade` | Nine1nine card | `#FFC93C` | `#09182C` |
| `Right Wing card` | `spade` | Right Wing card | `#FFC93C` | `#09182C` |
| `Vice City Club De Futbol card` | `spade` | Vice City Club De Futbol card | `#FFC93C` | `#09182C` |
| `Vice City Flamingos card` | `spade` | Vice City Flamingos card | `#FFC93C` | `#09182C` |
| `Vice City Manatees card` | `spade` | Vice City Manatees card | `#FFC93C` | `#09182C` |
| `Vice City Narcos card` | `spade` | Vice City Narcos card | `#FFC93C` | `#09182C` |
| `Clothing Pickups` | `shirt` | Clothing Pickups | `#FFC93C` | `#09182C` |
| `Doubloon` | `coins` | Doubloon | `#FFC93C` | `#09182C` |
| `Cocaine Flamingo` | `bird` | Cocaine Flamingo | `#FFC93C` | `#09182C` |
| `Yellow Loot Box` | `package-open` | Yellow Loot Box | `#FFC93C` | `#09182C` |
| `Comics` | `book-image` | Comics | `#FFC93C` | `#09182C` |
| `Jason's Magazine Style` | `newspaper` | Jason's Magazine Style | `#FFC93C` | `#09182C` |
| `Lucia's Magazine Style` | `newspaper` | Lucia's Magazine Style | `#FFC93C` | `#09182C` |
| `Magazine` | `newspaper` | Magazine | `#FFC93C` | `#09182C` |
| `Magazine Tattoo` | `pen-tool` | Magazine Tattoo | `#FFC93C` | `#09182C` |
| `Meteorite` | `orbit` | Meteorite | `#FFC93C` | `#09182C` |
| `1010 mural` | `paintbrush` | 1010 mural | `#FFC93C` | `#09182C` |
| `Clothing Souvenir` | `gift` | Clothing Souvenir | `#FFC93C` | `#09182C` |
| `Clothing Sportswear` | `dumbbell` | Clothing Sportswear | `#FFC93C` | `#09182C` |
| `Shipwreck` | `ship` | Shipwreck | `#FFC93C` | `#09182C` |
| `Hidden package` | `package` | Hidden package | `#FFC93C` | `#09182C` |
| `Unique playlist` | `music` | Unique playlist | `#FFC93C` | `#09182C` |
| `Scoop Container` | `container` | Scoop Container | `#FFC93C` | `#09182C` |
| `Ahol Street Art` | `palette` | Ahol Street Art | `#FFC93C` | `#09182C` |
| `Treasure` | `crown` | Treasure | `#FFC93C` | `#09182C` |
| `Underwater discovery` | `waves` | Underwater discovery | `#FFC93C` | `#09182C` |
| `Luxury Watch` | `watch` | Luxury Watch | `#FFC93C` | `#09182C` |
| `Arcade` | `gamepad-2` | Arcade | `#FF8A3D` | `#09182C` |
| `Mini golf` | `flag` | Mini golf | `#FF8A3D` | `#09182C` |
| `Pool` | `waves` | Pool | `#FF8A3D` | `#09182C` |
| `Book swap` | `book-open` | Book swap | `#FF8A3D` | `#09182C` |
| `Fence` | `hand-coins` | Fence | `#FF8A3D` | `#09182C` |
| `Pay 'n' Spray` | `spray-can` | Pay 'n' Spray | `#FF8A3D` | `#09182C` |
| `Fishing spot` | `fish` | Fishing spot | `#FF8A3D` | `#09182C` |
| `Bar` | `beer` | Bar | `#FF8A3D` | `#09182C` |
| `Cafe and takeout` | `coffee` | Cafe and takeout | `#FF8A3D` | `#09182C` |
| `Food and drink` | `utensils` | Food and drink | `#FF8A3D` | `#09182C` |
| `Nightclub` | `music` | Nightclub | `#FF8A3D` | `#09182C` |
| `Street food` | `sandwich` | Street food | `#FF8A3D` | `#09182C` |
| `Basketball hoop` | `circle-dot` | Basketball hoop | `#FF8A3D` | `#09182C` |
| `Hunting` | `binoculars` | Hunting | `#FF8A3D` | `#09182C` |
| `Cinema` | `clapperboard` | Cinema | `#FF8A3D` | `#09182C` |
| `Golf` | `flag-triangle-right` | Golf | `#FF8A3D` | `#09182C` |
| `Gym` | `dumbbell` | Gym | `#FF8A3D` | `#09182C` |
| `Meditation spot` | `flower-2` | Meditation spot | `#FF8A3D` | `#09182C` |
| `Shooting range` | `target` | Shooting range | `#FF8A3D` | `#09182C` |
| `Garage` | `warehouse` | Garage | `#FF8A3D` | `#09182C` |
| `Safehouse` | `house` | Safehouse | `#FF8A3D` | `#09182C` |
| `Clothes shop` | `shirt` | Clothes shop | `#FF8A3D` | `#09182C` |
| `Electronics` | `cpu` | Electronics | `#FF8A3D` | `#09182C` |
| `Gas station` | `fuel` | Gas station | `#FF8A3D` | `#09182C` |
| `Hair salon` | `scissors` | Hair salon | `#FF8A3D` | `#09182C` |
| `Phone Store` | `smartphone` | Phone Store | `#FF8A3D` | `#09182C` |
| `Shoe shop` | `footprints` | Shoe shop | `#FF8A3D` | `#09182C` |
| `Tattoo parlour` | `pen-tool` | Tattoo parlour | `#FF8A3D` | `#09182C` |
| `Supermarket` | `shopping-cart` | Supermarket | `#FF8A3D` | `#09182C` |
| `Strip club` | `martini` | Strip club | `#FF8A3D` | `#09182C` |
| `Tennis court` | `volleyball` | Tennis court | `#FF8A3D` | `#09182C` |
| `Racetrack` | `gauge` | Racetrack | `#FF8A3D` | `#09182C` |
| `Car Dealership` | `car-front` | Car Dealership | `#00D4D8` | `#09182C` |
| `Car Meet` | `users` | Car Meet | `#00D4D8` | `#09182C` |
| `Wyman Car` | `car` | Wyman Car | `#00D4D8` | `#09182C` |
| `Car wash` | `droplets` | Car wash | `#00D4D8` | `#09182C` |
| `EV charger` | `plug-zap` | EV charger | `#00D4D8` | `#09182C` |
| `Mod shop` | `wrench` | Mod shop | `#00D4D8` | `#09182C` |
| `Vehicle rental` | `key-round` | Vehicle rental | `#00D4D8` | `#09182C` |
| `Airport` | `plane` | Airport | `#00D4D8` | `#09182C` |
| `Bus stop` | `bus` | Bus stop | `#00D4D8` | `#09182C` |
| `Ferry` | `ship` | Ferry | `#00D4D8` | `#09182C` |
| `Helipad` | `circle-parking` | Helipad | `#00D4D8` | `#09182C` |
| `Marina` | `anchor` | Marina | `#00D4D8` | `#09182C` |
| `Parking Garage` | `square-parking` | Parking Garage | `#00D4D8` | `#09182C` |
| `Station` | `train-front` | Station | `#00D4D8` | `#09182C` |
| `Standout vehicle` | `car` | Standout vehicle | `#00D4D8` | `#09182C` |
| `Vehicle request` | `phone-call` | Vehicle request | `#00D4D8` | `#09182C` |
| `Vehicle spawn` | `car` | Vehicle spawn | `#00D4D8` | `#09182C` |
| `Blimp` | `cloud` | Blimp | `#00D4D8` | `#09182C` |
| `BASE jump` | `mountain-snow` | BASE jump | `#A66CFF` | `#09182C` |
| `Parachuting` | `arrow-down-to-line` | Parachuting | `#A66CFF` | `#09182C` |
| `City / Town` | `building-2` | City / Town | `#A66CFF` | `#09182C` |
| `Landmark` | `landmark` | Landmark | `#A66CFF` | `#09182C` |
| `Fire station` | `flame` | Fire station | `#A66CFF` | `#09182C` |
| `Hospital` | `hospital` | Hospital | `#A66CFF` | `#09182C` |
| `Police station` | `shield-alert` | Police station | `#A66CFF` | `#09182C` |
| `Jail` | `lock-keyhole` | Jail | `#A66CFF` | `#09182C` |
| `Drone race` | `satellite` | Drone race | `#A66CFF` | `#09182C` |
| `Easter Egg` | `egg` | Easter Egg | `#A66CFF` | `#09182C` |
| `Random event` | `zap` | Random event | `#A66CFF` | `#09182C` |
| `Knife flight` | `swords` | Knife flight | `#A66CFF` | `#09182C` |
| `Side Mission` | `clipboard-list` | Side Mission | `#A66CFF` | `#09182C` |
| `Vice City Portal` | `door-open` | Vice City Portal | `#A66CFF` | `#09182C` |
| `Waink Noflusher` | `toilet` | Waink Noflusher | `#A66CFF` | `#09182C` |
| `Race` | `flag` | Race | `#A66CFF` | `#09182C` |
| `Stunt jump` | `rocket` | Stunt jump | `#A66CFF` | `#09182C` |
| `WAiNK curiosity` | `eye` | WAiNK curiosity | `#A66CFF` | `#09182C` |
| `WAiNK landmark` | `eye` | WAiNK landmark | `#A66CFF` | `#09182C` |
| `WAiNK sculpture` | `eye` | WAiNK sculpture | `#A66CFF` | `#09182C` |


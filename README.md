# ACH1

Adriatic Casino Hotel. This repo holds the RPG-JS prototype of The Adriatic.

Standalone RPG-JS slice. The hotel lobby is the hub. Joanne is at the front desk. Holly Ann is at the concierge desk to the side. Exits lead to the casino, the bowling alley arcade, the Boardwalk, and the street.

The casino floor has cheap, mid, and high-roller slots, Jacks or Better video poker, Texas Hold'em with two computer players, blackjack, and baccarat. Uncle Bill starts with $1000. If he runs out, he can keep walking the hotel. Prototype slot bets are $5, $10, and $25 until limits are set.

## Boardwalk

From the lobby, use the Boardwalk door. The Atlantic City Boardwalk is one long scrolling map: wooden boards, hotels and five shops on one side, beach and ocean on the other, with piers. Each shop is one hotel-arcade game: match-3, solitaire, Sudoku, 2048, and the word game. The bowling-alley arcade plays the same games and keeps high scores. Walk up to a sign and use A.

Bowling stays in the bowling alley, not as a boardwalk shop.

## South Jersey map

From the lobby, use the hotel travel desk, or take the street door and use the coast sign. The map runs from Brigantine to Cape May. Pleasantville and Somers Point are names on the South Jersey mainland. Bridge lines mark the named connections. Longport is not connected to Ocean City. The only ferry is Cape May to Delaware. Walk to pan the view. Use the return door to go back.

## Hotel travel

From the lobby, use the travel desk. The jitney goes to the South Jersey shore towns. The bus goes to New York City and Philadelphia. Surf with Dougie goes to any of those places. Each stop shows a postcard and a return to the hotel. Fares are not set yet.

## Hex maps

RPG-JS and `@canvasengine/tiled` index tiles as `width * floor(y / tileheight) + floor(x / tilewidth)` and render orthogonal or isometric maps. Hexagonal and staggered maps are not supported for rendering or navigation, so this prototype stays on 32px orthogonal tiles.

Pleasantville and Somers Point stay mainland labels. They are not travel stops.

Towns other than Atlantic City show a postcard.

## Save

The prototype saves Uncle Bill's map and position in `localStorage` under `adriatic-position`. Cash is stored under `adriatic-wallet`. Arcade best scores are stored under `adriatic-high-scores`. Reload the page to restore that place.

## Controls

Arrows or the on-screen joystick move. Hold Space, Enter, or the action button to talk, use a door, or play a shop game. Escape opens the menu.

On a phone or tablet, use the joystick and the A button. A works when Uncle Bill is near a person, door, table, or shop, even if he is not facing it. Dialogue choices scroll. Game buttons are sized for tapping.

```bash
npm install
npm run dev
```

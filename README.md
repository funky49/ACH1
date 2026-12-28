# ACH1

Adriatic Casino Hotel. This repo holds the RPG-JS prototype of The Adriatic.

Standalone RPG-JS slice. The hotel lobby is the hub. Joanne is at the front desk. Holly Ann is at the concierge desk to the side. Exits lead to the casino, the bowling alley arcade, the Boardwalk, and the street.

The casino floor marks cheap, mid, and high-roller slots, Texas Hold'em, video poker, blackjack, and baccarat. Those tables are not playable in this slice.

## Boardwalk

From the lobby, use the Boardwalk door. The Atlantic City Boardwalk is one long scrolling map: wooden boards, hotels and five shops on one side, beach and ocean on the other, with piers. Each shop is one hotel-arcade game: match-3, solitaire, Sudoku, 2048, and the word game. Walk into a shop and use the sign to play a short round. Leave the shop or the round, then use the lobby door at the west end of the boards to return.

Bowling stays in the bowling alley, not as a boardwalk shop.

## Coast and jitney

The coast map shows the south Jersey shoreline from Brigantine to Cape May, with Pleasantville and Somers Point on the mainland, plus ocean, beach, bay, bridges, and inlets. From the street, use the coast sign to look at that map. Walk to pan the view. It is a visible shoreline map, not a travel overworld. Use the street door on the coast map to return.

## Hex maps

RPG-JS and `@canvasengine/tiled` index tiles as `width * floor(y / tileheight) + floor(x / tilewidth)` and render orthogonal or isometric maps. Hexagonal and staggered maps are not supported for rendering or navigation, so this prototype stays on 32px orthogonal tiles.

Travel from Atlantic City to the other named towns, and back, is by jitney. From the lobby, take the street door. Use the jitney on the street, pick a town, and ride. The fare is not set yet, so the ride does not charge money. In a town, use the jitney to return to Atlantic City. Pleasantville and Somers Point stay mainland labels.

Towns other than Atlantic City are a name and a short stub.

## Save

The prototype saves Uncle Bill's map and position in `localStorage` under `adriatic-position`. Reload the page to restore that place.

## Controls

Arrows or the on-screen joystick move. Hold Space, Enter, or the action button to talk, use a door, or play a shop game. Escape opens the menu.

On a phone or tablet, use the joystick and action buttons. Dialogue and shop controls are sized for tapping.

```bash
npm install
npm run dev
```

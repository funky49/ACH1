# ACH1

Adriatic Casino Hotel. This repo holds the RPG-JS prototype of The Adriatic.

Standalone RPG-JS slice. The hotel lobby is the hub. Joanne is at the front desk. Holly Ann is the concierge. Exits lead to the casino, the Boardwalk, and the street. The bowling alley is closed.

The casino floor has cheap, mid, and high-roller slots, Jacks or Better video poker, Texas Hold'em with two computer players, blackjack, and baccarat. Uncle Bill starts with $1000 and 10 health. Cash is shared with treat trading.

## Boardwalk

From the lobby, use the Boardwalk door. Each game has its own shop: match-3, solitaire, Sudoku, 2048, the word game, and Wordscapes. The boxing gym is for practice fights. Practice has no risk and a win can give one treat. Steel Pier is off the Boardwalk. Steel Pier has Atlantic City treat trade, the fight scoreboard, fishing, and the fish list.

Fishing records the catch, size, and date. It is for bragging only.

## Treats

Taffy sells for $10–$60, pretzels for $70–$250, and scrapple for $300–$900. Each place rolls its own prices when you open trade. Carry limit is 9 of each treat. Uncle Bill starts with no treats. Holly Ann gives one treat of one kind per day.

Town squares outside Atlantic City, including New York City and Philadelphia, buy and sell the same treats.

## Travel and fights

The hotel jitney goes to the South Jersey shore towns. Towns are jitney stops, and a town jitney can go to the other shore towns or back to Atlantic City. The bus goes to New York City and Philadelphia. Bus and ferry trips are safe for now. Surf with Dougie is locked.

A jitney trip rolls once for a fight. One square is one map tile. The chance is 20% one tile from Atlantic City or Cape May, plus 10% for each farther tile, and it stops at 50%. Fights are turn-based: attack, defend, or run. Defend blocks all attacks. Run returns him to where he left. Uncle Bill fights alone. Ketchup deals 2. Later weapons deal rank plus 1. A Wildfire has 2 health and deals 1. A Jersey Devil has 5 health and deals 2. Several bad guys all hit on the same turn.

A loss takes held cash and treats. Weapons stay. Mike takes him to the hotel. Holly Ann then either comps everything or gives the beginning load again.

## Fetch quests

Holly Ann can send him for Miss America's shoes, hidden in a random shore town at least two tiles from Atlantic City, or for a cheesesteak from Philadelphia. A finished quest gives one taffy, pretzel, or scrapple.

## Save

Position is `adriatic-position`. Cash is `adriatic-wallet`. Treats, health, weapon, quests, wins, and fish are `adriatic-progress`. Arcade best scores are `adriatic-high-scores`.

## Controls

Arrows or the on-screen joystick move. Hold Space, Enter, or the action button to talk, use a door, or play. Escape opens the menu.

On a phone, use the joystick and the A button. A works when Uncle Bill is near a person, door, or shop, even if he is not facing it.

```bash
npm install
npm run dev
```

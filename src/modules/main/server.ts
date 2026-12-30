import { defineModule } from "@rpgjs/common";
import { RpgServer } from "@rpgjs/server";
import { player } from "./player";
import {
  ArcadeShop,
  BoardwalkExit,
  BoardwalkLobbyReturn,
  BoxingGym,
  BusReturn,
  CapeMayFerry,
  CasinoExit,
  CasinoGame,
  CoastLabel,
  CoastLook,
  CoastReturn,
  CouponDesk,
  FishingSpot,
  HollyAnn,
  HotelTravel,
  Joanne,
  LobbyReturn,
  PierBoard,
  ShoeSpot,
  SteelPierExit,
  SteelPierReturn,
  SteakPickup,
  StreetExit,
  TOWNS,
  BUS_STOPS,
  TownJitney,
  TradeStand,
} from "./events";

const coastLabels = [
  { id: "south-jersey", x: 160, y: 80 },
  { id: "brigantine", x: 784, y: 144 },
  { id: "bridge", x: 640, y: 272 },
  { id: "atlantic-city", x: 784, y: 368 },
  { id: "pleasantville", x: 160, y: 368 },
  { id: "ventnor", x: 784, y: 464 },
  { id: "margate", x: 784, y: 560 },
  { id: "longport", x: 784, y: 656 },
  { id: "ocean-city", x: 784, y: 976 },
  { id: "somers-point", x: 160, y: 976 },
  { id: "bridge", x: 480, y: 1008 },
  { id: "bridge", x: 784, y: 1168 },
  { id: "sea-isle-city", x: 784, y: 1296 },
  { id: "bridge", x: 480, y: 1296 },
  { id: "avalon", x: 784, y: 1616 },
  { id: "bridge", x: 480, y: 1712 },
  { id: "stone-harbor", x: 784, y: 1808 },
  { id: "bridge", x: 784, y: 1904 },
  { id: "wildwood", x: 784, y: 2032 },
  { id: "bridge", x: 592, y: 1488 },
  { id: "cape-may", x: 784, y: 2320 },
  { id: "ferry", x: 1040, y: 2368 },
  { id: "delaware", x: 1168, y: 2368 },
  { id: "ocean", x: 1120, y: 400 },
  { id: "bay", x: 464, y: 400 },
];

export default defineModule<RpgServer>({
  player,
  maps: [
    {
      id: "lobby",
      events: [
        { id: "joanne", x: 336, y: 176, event: Joanne() },
        { id: "holly", x: 624, y: 240, event: HollyAnn() },
        { id: "to-casino", x: 64, y: 320, event: CasinoExit() },
        { id: "to-boardwalk", x: 240, y: 576, event: BoardwalkExit() },
        { id: "to-street", x: 560, y: 576, event: StreetExit() },
        { id: "hotel-travel", x: 400, y: 480, event: HotelTravel() },
      ],
    },
    {
      id: "casino",
      events: [
        { id: "casino-lobby", x: 400, y: 576, event: LobbyReturn() },
        { id: "slots-cheap", x: 128, y: 160, event: CasinoGame("slots", "Cheap slots", "machine", 5) },
        { id: "slots-mid", x: 256, y: 160, event: CasinoGame("slots", "Mid slots", "machine", 10) },
        { id: "slots-high", x: 384, y: 160, event: CasinoGame("slots", "High roller slots", "machine", 25) },
        { id: "video-poker", x: 560, y: 160, event: CasinoGame("poker", "Video poker", "machine", 5) },
        { id: "holdem", x: 192, y: 320, event: CasinoGame("holdem", "Texas Hold'em") },
        { id: "blackjack", x: 368, y: 320, event: CasinoGame("blackjack", "Blackjack") },
        { id: "baccarat", x: 544, y: 320, event: CasinoGame("baccarat", "Baccarat") },
      ],
    },
    {
      id: "boardwalk",
      events: [
        { id: "boardwalk-lobby", x: 80, y: 80, event: BoardwalkLobbyReturn() },
        { id: "shop-match3", x: 352, y: 80, event: ArcadeShop("match3", "Match-3 shop", "shop-match3") },
        { id: "shop-solitaire", x: 864, y: 80, event: ArcadeShop("solitaire", "Solitaire shop", "shop-solitaire") },
        { id: "shop-sudoku", x: 1376, y: 80, event: ArcadeShop("sudoku", "Sudoku shop", "shop-sudoku") },
        { id: "shop-2048", x: 1888, y: 80, event: ArcadeShop("2048", "2048 shop", "shop-2048") },
        { id: "shop-word", x: 2400, y: 80, event: ArcadeShop("word", "Word shop", "shop-word") },
        { id: "shop-wordscapes", x: 2700, y: 80, event: ArcadeShop("wordscapes", "Wordscapes shop", "shop-word") },
        { id: "boxing-gym", x: 200, y: 220, event: BoxingGym() },
        { id: "to-steel-pier", x: 600, y: 400, event: SteelPierExit() },
      ],
    },
    {
      id: "steel-pier",
      events: [
        { id: "pier-boardwalk", x: 400, y: 520, event: SteelPierReturn() },
        { id: "pier-trade", x: 280, y: 240, event: TradeStand("atlantic-city", "Steel Pier trade") },
        { id: "pier-board", x: 400, y: 200, event: PierBoard() },
        { id: "pier-fish", x: 520, y: 240, event: FishingSpot() },
      ],
    },
    {
      id: "street",
      events: [
        { id: "street-lobby", x: 400, y: 576, event: LobbyReturn() },
        { id: "coast-look", x: 240, y: 240, event: CoastLook() },
      ],
    },
    {
      id: "coast",
      events: [
        { id: "coast-street", x: 640, y: 300, event: CoastReturn() },
        ...coastLabels.map((label, index) => ({
          id: `label-${label.id}-${index}`,
          x: label.x,
          y: label.y,
          event: CoastLabel(`label-${label.id}`),
        })),
      ],
    },
    ...TOWNS.map((town) => ({
      id: town.id,
      events: [
        { id: `${town.id}-name`, x: 320, y: 80, event: CoastLabel(`label-${town.id}`) },
        { id: `${town.id}-trade`, x: 280, y: 240, event: TradeStand(town.id, town.name + " town square") },
        { id: `${town.id}-jitney`, x: 400, y: 240, event: TownJitney(town.name, town.id) },
        { id: `${town.id}-shoes`, x: 520, y: 240, event: ShoeSpot(town.id) },
        ...(town.id === "cape-may"
          ? [
              { id: "cape-may-ferry", x: 560, y: 360, event: CapeMayFerry() },
              { id: "cape-may-coupon", x: 240, y: 360, event: CouponDesk("Cape May") },
            ]
          : []),
      ],
    })),
    ...BUS_STOPS.map((stop) => ({
      id: stop.id,
      events: [
        { id: `${stop.id}-name`, x: 320, y: 80, event: CoastLabel(`label-${stop.id}`) },
        { id: `${stop.id}-trade`, x: 280, y: 240, event: TradeStand(stop.id, stop.name + " town square") },
        { id: `${stop.id}-bus`, x: 400, y: 240, event: BusReturn(stop.name) },
        { id: `${stop.id}-coupon`, x: 520, y: 240, event: CouponDesk(stop.name) },
        ...(stop.id === "philadelphia"
          ? [{ id: "philly-steak", x: 400, y: 360, event: SteakPickup() }]
          : []),
      ],
    })),
  ],
});

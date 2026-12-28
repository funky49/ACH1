import { defineModule } from "@rpgjs/common";
import { RpgServer } from "@rpgjs/server";
import { player } from "./player";
import {
  ArcadeShop,
  BoardwalkExit,
  BoardwalkLobbyReturn,
  BowlingExit,
  CasinoExit,
  CasinoGame,
  CoastLabel,
  CoastLook,
  CoastReturn,
  HollyAnn,
  HotelTravel,
  JitneyStop,
  Joanne,
  LobbyReturn,
  StreetExit,
  TableMarker,
  TOWNS,
  BUS_STOPS,
  TownStub,
  CapeMayFerry,
  ReturnTravel,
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
        { id: "to-bowling", x: 736, y: 320, event: BowlingExit() },
        { id: "to-boardwalk", x: 240, y: 576, event: BoardwalkExit() },
        { id: "to-street", x: 560, y: 576, event: StreetExit() },
        { id: "hotel-travel", x: 400, y: 480, event: HotelTravel() },
      ],
    },
    {
      id: "casino",
      events: [
        { id: "casino-lobby", x: 400, y: 576, event: LobbyReturn() },
        {
          id: "slots-cheap",
          x: 128,
          y: 160,
          event: CasinoGame("slots", "Cheap slots", "machine", 5),
        },
        {
          id: "slots-mid",
          x: 256,
          y: 160,
          event: CasinoGame("slots", "Mid slots", "machine", 10),
        },
        {
          id: "slots-high",
          x: 384,
          y: 160,
          event: CasinoGame("slots", "High roller slots", "machine", 25),
        },
        {
          id: "video-poker",
          x: 560,
          y: 160,
          event: CasinoGame("poker", "Video poker", "machine", 5),
        },
        {
          id: "holdem",
          x: 192,
          y: 320,
          event: CasinoGame("holdem", "Texas Hold'em"),
        },
        {
          id: "blackjack",
          x: 368,
          y: 320,
          event: CasinoGame("blackjack", "Blackjack"),
        },
        {
          id: "baccarat",
          x: 544,
          y: 320,
          event: CasinoGame("baccarat", "Baccarat"),
        },
      ],
    },
    {
      id: "bowling",
      events: [
        { id: "bowling-lobby", x: 400, y: 576, event: LobbyReturn() },
        {
          id: "lane",
          x: 240,
          y: 220,
          event: TableMarker("Bowling lane", "Finger bowling is marked. Not playable yet.", "lane"),
        },
        {
          id: "arcade",
          x: 520,
          y: 220,
          event: ArcadeShop("menu", "Arcade", "machine"),
        },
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
      ],
    },
    {
      id: "street",
      events: [
        { id: "street-lobby", x: 400, y: 576, event: LobbyReturn() },
        { id: "jitney", x: 400, y: 240, event: JitneyStop() },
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
        { id: `${town.id}-return`, x: 400, y: 240, event: ReturnTravel(town.name) },
        { id: `${town.id}-stub`, x: 240, y: 240, event: TownStub(town.name) },
        ...(town.id === "cape-may"
          ? [{ id: "cape-may-ferry", x: 560, y: 240, event: CapeMayFerry() }]
          : []),
      ],
    })),
    ...BUS_STOPS.map((stop) => ({
      id: stop.id,
      events: [
        { id: `${stop.id}-name`, x: 320, y: 80, event: CoastLabel(`label-${stop.id}`) },
        { id: `${stop.id}-return`, x: 400, y: 240, event: ReturnTravel(stop.name) },
        { id: `${stop.id}-stub`, x: 240, y: 240, event: TownStub(stop.name) },
      ],
    })),
  ],
});

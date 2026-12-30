import { provideClientGlobalConfig, provideClientModules, Presets, withMobile } from "@rpgjs/client";
import { provideMain } from "../modules/main";
import { provideTiledMap } from "@rpgjs/tiledmap/client";
import Arcade from "../modules/main/arcade.ce";
import Casino from "../modules/main/casino.ce";
import Battle from "../modules/main/battle.ce";
import Trade from "../modules/main/trade.ce";

const characterSheet = (id: string, image: string) => ({
  id,
  image,
  ...Presets.RMSpritesheet(3, 4),
});

const labelSheet = (id: string) => ({
  id,
  image: `spritesheets/${id}.png`,
  framesWidth: 1,
  framesHeight: 1,
  textures: {
    stand: {
      animations: () => [[{ time: 0, frameX: 0, frameY: 0 }]],
    },
    walk: {
      animations: () => [[{ time: 0, frameX: 0, frameY: 0 }]],
    },
  },
});

const shopSheet = (id: string) => ({
  id,
  image: `spritesheets/${id}.png`,
  ...Presets.RMSpritesheet(3, 4),
});

export default {
  providers: [
    provideTiledMap({
      basePath: "map",
    }),
    provideClientGlobalConfig({
      keyboardControls: {
        action: ["space", "enter"],
      },
    }),
    provideMain(),
    provideClientModules([
      {
        spritesheets: [
          characterSheet("hero", "spritesheets/hero.png"),
          characterSheet("female", "spritesheets/female.png"),
          characterSheet("joanne", "spritesheets/joanne.png"),
          characterSheet("holly", "spritesheets/holly.png"),
          characterSheet("door-casino", "spritesheets/door-casino.png"),
          characterSheet("door-bowling", "spritesheets/door-bowling.png"),
          characterSheet("door-boardwalk", "spritesheets/door-boardwalk.png"),
          characterSheet("door-street", "spritesheets/door-street.png"),
          characterSheet("door-lobby", "spritesheets/door-lobby.png"),
          characterSheet("table", "spritesheets/table.png"),
          characterSheet("machine", "spritesheets/machine.png"),
          characterSheet("lane", "spritesheets/lane.png"),
          characterSheet("jitney", "spritesheets/jitney.png"),
          shopSheet("shop-match3"),
          shopSheet("shop-solitaire"),
          shopSheet("shop-sudoku"),
          shopSheet("shop-2048"),
          shopSheet("shop-word"),
          labelSheet("label-brigantine"),
          labelSheet("label-atlantic-city"),
          labelSheet("label-ventnor"),
          labelSheet("label-margate"),
          labelSheet("label-longport"),
          labelSheet("label-ocean-city"),
          labelSheet("label-sea-isle-city"),
          labelSheet("label-avalon"),
          labelSheet("label-stone-harbor"),
          labelSheet("label-wildwood"),
          labelSheet("label-cape-may"),
          labelSheet("label-pleasantville"),
          labelSheet("label-somers-point"),
          labelSheet("label-south-jersey"),
          labelSheet("label-delaware"),
          labelSheet("label-ferry"),
          labelSheet("label-new-york-city"),
          labelSheet("label-philadelphia"),
          labelSheet("label-ocean"),
          labelSheet("label-beach"),
          labelSheet("label-bay"),
          labelSheet("label-bridge"),
          labelSheet("label-inlet"),
        ],
      },
      {
        gui: [
          {
            id: "arcade",
            component: Arcade,
          },
          {
            id: "casino",
            component: Casino,
          },
          {
            id: "battle",
            component: Battle,
          },
          {
            id: "trade",
            component: Trade,
          },
        ],
      },
      withMobile({
        enabled: "always",
      }),
    ]),
  ],
};

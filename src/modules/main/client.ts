import Arcade from "./arcade.ce";
import Casino from "./casino.ce";
import Battle from "./battle.ce";
import Trade from "./trade.ce";

export default {
  gui: [
    { id: "arcade", component: Arcade },
    { id: "casino", component: Casino },
    { id: "battle", component: Battle },
    { id: "trade", component: Trade },
  ],
};

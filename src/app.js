import { addGame, getGames } from "./data/state.js";
import { renderGame } from "./ui/render.js";

addGame({ judul: "Hollow Knight", platform: "PC", jamMain: 12, status: "Sedang Dimainkan" });
addGame({ judul: "Celeste", platform: "PC", jamMain: 0, status: "Belum Dimainkan" });

renderGame(getGames());
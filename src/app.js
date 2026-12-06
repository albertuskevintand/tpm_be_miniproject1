import { getGames, getGameById, addGame, updateGame, delGame } from "./data/state.js";
import { validateGame, hasErrors } from "./utils/helpers.js";
import { simulasiSimpan } from "./utils/asyncSim.js";
import { renderGame, showErrors, clearErrors, isiForm, setModeForm, setLoading } from "./ui/render.js";

const form = document.querySelector("#game-form");
const tbody = document.querySelector("#game-list");
const cancelBtn = document.querySelector("#cancel-btn");

let editingId = null; 

const tampilkan = () => renderGame(getGames());

const ambilDataForm = () => ({
    judul: document.querySelector("#judul").value,
    platform: document.querySelector("#platform").value,
    jamMain: document.querySelector("#jamMain").value,
    status: document.querySelector("#status").value,
});

const resetForm = () => {
    form.reset();
    editingId = null;
    setModeForm("tambah");
    clearErrors();
};

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = ambilDataForm();
    const errors = validateGame(data);
    if (hasErrors(errors)) {
        showErrors(errors);
        return;
    }
    clearErrors();

    const game = { ...data, judul: data.judul.trim(), jamMain: Number(data.jamMain) };

    setLoading(true);
    try {
        await simulasiSimpan(game);

        if (editingId !== null) {
            updateGame(editingId, game);
        } else {
            addGame(game);
        }

        tampilkan();
        resetForm();
    } catch (err) {
        alert(`Gagal menyimpan: ${err.message}`);
    } finally {
        setLoading(false);
    }
});

tbody.addEventListener("click", (e) => {
    const id = Number(e.target.dataset.id);

    if (e.target.classList.contains("btn-delete")) {
        const game = getGameById(id);
        if (confirm(`Hapus "${game.judul}"?`)) {
            delGame(id);
            if (id === editingId) resetForm();
            tampilkan();
        }
    }

    if (e.target.classList.contains("btn-edit")) {
        isiForm(getGameById(id));
        editingId = id;
        setModeForm("edit");
        clearErrors();
    }
});

cancelBtn.addEventListener("click", resetForm);

tampilkan();
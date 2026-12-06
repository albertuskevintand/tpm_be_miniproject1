const tbody = document.querySelector("#game-list");
const emptyMessage = document.querySelector("#empty-message");
const submitBtn = document.querySelector("#submit-btn");
const cancelBtn = document.querySelector("#cancel-btn");
const loadingText = document.querySelector("#loading");

export const renderGame = (games) => {
    tbody.replaceChildren(); 

    games.forEach((game) => {
        const tr = document.createElement("tr");

        const kolom = [game.judul, game.platform, `${game.jamMain} jam`, game.status];
        kolom.forEach((isi) => {
            const td = document.createElement("td");
            td.textContent = isi;
            tr.append(td);
        });

        const tdAksi = document.createElement("td");

        const btnEdit = document.createElement("button");
        btnEdit.type = "button";
        btnEdit.textContent = "Edit";
        btnEdit.className = "btn-edit";
        btnEdit.dataset.id = game.id;

        const btnHapus = document.createElement("button");
        btnHapus.type = "button";
        btnHapus.textContent = "Hapus";
        btnHapus.className = "btn-delete";
        btnHapus.dataset.id = game.id;

        tdAksi.append(btnEdit, btnHapus);
        tr.append(tdAksi);

        tbody.append(tr);
    });

    emptyMessage.hidden = games.length > 0;
};

export const showErrors = (errors) => {
    ["judul", "platform", "jamMain"].forEach((field) => {
        const pesan = errors[field] || "";
        document.querySelector(`#error-${field}`).textContent = pesan;
        document.querySelector(`#${field}`).classList.toggle("input-error", pesan !== "");
    });
};

export const clearErrors = () => showErrors({});

export const isiForm = (game) => {
    const { judul, platform, jamMain, status } = game;
    document.querySelector("#judul").value = judul;
    document.querySelector("#platform").value = platform;
    document.querySelector("#jamMain").value = jamMain;
    document.querySelector("#status").value = status;
};

export const setModeForm = (mode) => {
    const isEdit = mode === "edit";
    submitBtn.textContent = isEdit ? "Simpan" : "Tambah";
    cancelBtn.hidden = !isEdit;
};

export const setLoading = (isLoading) => {
    loadingText.hidden = !isLoading;
    submitBtn.disabled = isLoading;
};
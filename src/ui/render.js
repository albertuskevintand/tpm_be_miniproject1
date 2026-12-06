const tbody = document.querySelector("#game-list");

export const renderGame = (games) => {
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
};
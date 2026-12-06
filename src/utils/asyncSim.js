export const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const simulasiSimpan = async (data) => {
    await delay(800);

    if (Math.random() < 0.2) {
        throw new Error("Server sedang sibuk, coba lagi");
    }

    return data;
};
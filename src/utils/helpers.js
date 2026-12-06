export const validateGame = ({ judul, platform, jamMain }) => {
    const errors = {};

    if (judul.trim() === "") errors.judul = "Judul wajib diisi";
    if (platform === "") errors.platform = "Pilih platform dulu";

    if (jamMain === "") errors.jamMain = "Jam main wajib diisi";
    else if (Number(jamMain) < 0) errors.jamMain = "Jam main tidak boleh negatif";

    return errors;
};

export const hasErrors = (errors) => Object.keys(errors).length > 0;
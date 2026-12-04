let games = [];
let nextId = 1;

export const getGames = () => {
    const listGame =[...games];
    return listGame;
}

export const getGameById = (id) =>{
    return games.find((g)=>g.id === id); 
}

export const addGame = (data) => {
    const newGame = {id: nextId, ...data};
    games.push(newGame);
    nextId++;
    return newGame;
}

export const delGame = (id) =>{
    games = games.filter((g) => g.id !== id);
}

export const updateGame = (id, newData) => {
    const index = games.findIndex((g) => g.id === id);
    if (index === -1) throw new Error("Game tidak ditemukan");
    games = games.map((g) => (g.id === id ? { ...g, ...newData } : g));
};
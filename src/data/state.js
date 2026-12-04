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
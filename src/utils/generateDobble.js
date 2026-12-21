import { symbols } from "./symbols";
import { shuffle } from "./shuffle";

export const generateDobble = () => {
  const mainBuild = [];
  const playerBuild = [];

  // Select a random symbol
  const targetSymbol = symbols[Math.floor(Math.random() * symbols.length)];

  mainBuild.push(targetSymbol);
  playerBuild.push(targetSymbol);

  // Create a new array of symbols except the target symbol to fill the slots
  const availableSymbols = symbols.filter((symbol) => symbol !== targetSymbol);

  // Fill the remaining slots
  const fillCard = (card) => {
    while (card.length < 8) {
      const index = Math.floor(Math.random() * availableSymbols.length);
      card.push(availableSymbols[index]);
      availableSymbols.splice(index, 1);
    }
  };

  fillCard(mainBuild);
  fillCard(playerBuild);

  //Randomly shuffling
  shuffle(mainBuild);
  shuffle(playerBuild);

  return { mainBuild, playerBuild };
};

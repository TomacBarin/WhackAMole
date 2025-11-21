export class Mole {
    constructor(game) {
        this.game = game;
    }

    appear() {
        const randomHole = this.game.holes[Math.floor(Math.random() * 9)];

        // Delete previous
        this.game.holes.forEach(hole => hole.classList.remove("mole"));

        randomHole.classList.add("mole");

        // Mole disappears automatically
        const timeUp = Math.random() * 600 + 800;
        setTimeout(() => {
            randomHole.classList.remove("mole");
        }, timeUp);
    } 

} 
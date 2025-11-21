export class Game {
    constructor() {
        this.root = document.querySelector("main");
        this.holes = [];
        this.score = 0;
        this.isPlaying = false;

        this.renderBoard();
        this.renderUI();

        this.score = 0;
        this.timeLeft = 30;
        this.timerId = null;
        this.moleTimer = null;
    }

     renderUI() {
        const uiContainer = document.createElement("div");
        uiContainer.classList.add("game-ui");

        const title = document.createElement("h1");
        title.textContent = "Whack-a-Mole";
        uiContainer.appendChild(title);

        // GLÖM EJ: FIXA SAMMA RAD FÖR SCORE OCH TID:
        const statsWrapper = document.createElement("div");
        statsWrapper.classList.add("stats-row");
        uiContainer.appendChild(statsWrapper);

        // Score
        const scorePara = document.createElement("span");
        scorePara.innerHTML = `| Poäng: <strong class="score-number">0</strong>`;
        statsWrapper.appendChild(scorePara);

        // Timer
        const timePara = document.createElement("span");
        timePara.innerHTML = `Tid kvar: <strong class="time-number">30</strong>s |`;
        statsWrapper.appendChild(timePara);

        const separator = document.createElement("span");
        separator.textContent = " | ";
        separator.style.margin = "0 2rem";
        statsWrapper.insertBefore(separator, timePara);

        const startButton = document.createElement("button");
        startButton.id = "start-button";
        startButton.textContent = "Börja spelet!";
        startButton.type = "button";
        uiContainer.appendChild(startButton);

        // ARIA
        const status = document.createElement("output");
        status.id = "status";
        status.setAttribute("aria-live", "polite");
        status.classList.add("visually-hidden");
        uiContainer.appendChild(status);

        this.root.prepend(uiContainer);

        this.scoreElement = scorePara.querySelector(".score-number");
        this.timeElement = timePara.querySelector(".time-number");
        this.statusElement = status;
        this.startButton = startButton;
        
    }

    renderBoard() {
        // Creating the board element
        const board = document.createElement("section");
        board.classList.add("board");

        // Creating the holes
        for (let i = 0; i < 9; i++) {
            const hole = document.createElement("button");
            hole.type = "button";
            hole.classList.add("hole");
            hole.dataset.index = i;
            hole.ariaLabel = `Mullvadshål ${i + 1}`;

            board.appendChild(hole);
        }
        
        this.root.appendChild(board);

        // Saving holes as a reference
        this.holes = Array.from(board.querySelectorAll(".hole"));
    }



   
}
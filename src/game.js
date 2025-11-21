import { Mole } from "./mole.js";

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
        this.board = document.querySelector('.board');
        this.mole = new Mole(this);

        // Event delegation 
        this.board.addEventListener('click', (e) => this.handleWhack(e));
        this.board.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault(); 
            this.handleWhack(e);
        }
        });

        // Startknapp
        this.startButton.addEventListener('click', () => this.startGame());
        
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

updateScore() {
  this.scoreElement.textContent = this.score;
}

updateTime() {
  this.timeElement.textContent = this.timeLeft;
}

handleWhack(e) {
  if (!this.isPlaying) return;

  const hole = e.target.closest('.hole');
  if (!hole) return;

  if (hole.classList.contains('mole')) {
    this.score++;
    this.updateScore();
    hole.classList.remove('mole');
    this.statusElement.textContent = "Träff!";
  } else {
    this.statusElement.textContent = "Miss!";
  }
}

startGame() {
  if (this.isPlaying) return;

  this.isPlaying = true;
  this.score = 0;
  this.timeLeft = 30;

  this.updateScore();
  this.updateTime();

  this.startButton.disabled = true;
  this.startButton.textContent = "Spel pågår...";

  this.statusElement.textContent = "Spelet har börjat!";

  this.timerId = setInterval(() => {
    this.timeLeft--;
    this.updateTime();

    if (this.timeLeft <= 0) {
      this.gameOver();
    }
  }, 1000);

  this.moleTimer = setInterval(() => {
    this.mole.appear();
  }, 850);
}

gameOver() {
  this.isPlaying = false;

  clearInterval(this.timerId);
  clearInterval(this.moleTimer);

  this.holes.forEach(hole => hole.classList.remove('mole'));

  this.startButton.disabled = false;
  this.startButton.textContent = "Spela igen";

  this.statusElement.textContent = `Game Over! Du fick ${this.score} poäng.`;
}

   
}
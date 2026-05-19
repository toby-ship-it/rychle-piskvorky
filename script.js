const dateElement = document.getElementById("date");

if (dateElement) {
    const today = new Date();
    dateElement.innerText = today.toLocaleString("cs-CZ");
}

// Přechod na hru
function goToGame() {
    window.location.href = "hra.html";
}

// Herní deska
const board = document.getElementById("gameBoard");

let game = ["", "", "", "", "", "", "", "", ""];
let active = true;

const wins = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

if (board) {
    createBoard();
}

function createBoard() {

    board.innerHTML = "";

    for (let i = 0; i < 9; i++) {

        const cell = document.createElement("div");

        cell.className = "cell";
        cell.dataset.index = i;

        cell.addEventListener("click", playerMove);

        board.appendChild(cell);
    }
}

function playerMove(event) {

    try {

        if (!active) {
            throw "Hra už skončila.";
        }

        const index = event.target.dataset.index;

        if (game[index] !== "") {
            throw "Pole je obsazené.";
        }

        game[index] = "X";
        event.target.innerText = "X";

        checkWinner();

        if (active) {
            robotMove();
        }

    } catch(error) {

        document.getElementById("message").innerText = error;

    } finally {

        console.log("Tah hotov");
    }
}

function robotMove() {

    let free = [];

    for (let i = 0; i < game.length; i++) {

        if (game[i] === "") {
            free.push(i);
        }
    }

    if (free.length === 0) {
        return;
    }

    const random = Math.floor(Math.random() * free.length);
    const move = free[random];

    game[move] = "O";

    const cells = document.querySelectorAll(".cell");
    cells[move].innerText = "O";

    checkWinner();
}

function checkWinner() {

    for (let i = 0; i < wins.length; i++) {

        const a = game[wins[i][0]];
        const b = game[wins[i][1]];
        const c = game[wins[i][2]];

        if (a === "" || b === "" || c === "") {
            continue;
        }

        if (a === b && b === c) {

            active = false;

            document.getElementById("message").innerText = a + " vyhrál!";

            return;
        }
    }

    if (!game.includes("")) {

        active = false;

        document.getElementById("message").innerText = "Remíza";
    }
}

function resetGame() {

    game = ["", "", "", "", "", "", "", "", ""];

    active = true;

    document.getElementById("message").innerText = "";

    createBoard();
}

// Formulář
const form = document.getElementById("playerForm");

if (form) {

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        try {

            const name = document.getElementById("playerName").value;

            if (name.trim() === "") {
                throw "Musíš zadat jméno.";
            }

            document.getElementById("savedPlayer").innerText = "Hráč: " + name;

        } catch(error) {

            document.getElementById("savedPlayer").innerText = error;
        }
    });
}
// Select all the cells
const cells = document.querySelectorAll(".cell");

// Select the Restart button
const restartButton = document.querySelector("button");

// X starts first
let currentPlayer = "X";

// Is the game over?
let gameOver = false;

// All possible winning combinations
const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Add click event to every cell
cells.forEach(cell => {

    cell.addEventListener("click", function () {

        // Stop if game is over
        if (gameOver) return;

        // If cell is empty
        if (cell.textContent === "") {

            // Put current player's symbol
            cell.textContent = currentPlayer;
            if(currentPlayer === "X"){
    cell.style.color = "black";
}else{
    cell.style.color = "red";
}
cell.animate(
[
    {transform:"scale(0)"},
    {transform:"scale(1)"}
],
{
    duration:250
});
            // Check for winner
            if (checkWinner()) {
                confetti({
    particleCount:200,
    spread:120,
    origin:{y:0.6}
});

setTimeout(()=>{
    alert(currentPlayer + " Wins!");
},300);
                gameOver = true;
                return;
            }

            // Check for draw
            if (isDraw()) {
                alert("It's a Draw!");
                gameOver = true;
                return;
            }

            // Change player
            currentPlayer = currentPlayer === "X" ? "O" : "X";
        }

    });

});

// Function to check winner
function checkWinner() {

    for (let combination of winningCombinations) {

        const a = combination[0];
        const b = combination[1];
        const c = combination[2];

        if (
            cells[a].textContent !== "" &&
            cells[a].textContent === cells[b].textContent &&
            cells[b].textContent === cells[c].textContent
        ) {
            return true;
        }
    }

    return false;
}

// Function to check draw
function isDraw() {

    for (let cell of cells) {
        if (cell.textContent === "") {
            return false;
        }
    }

    return true;
}

// Restart button
restartButton.addEventListener("click", function () {

    cells.forEach(cell => {
        cell.textContent = "";
    });

    currentPlayer = "X";
    gameOver = false;

});
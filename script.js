// rock paper scissors game
// player vs computer, first to 5 wins
// @cosc-hackweek2026

const EMOJIS = {
    rock: '🪨',
    paper: '🧻',
    scissors: '✂️'
};

// state lol
let playerWins = 0;
let computerWins = 0;
let draws = 0;
let gameOver = false;

// grab all the html elements we need
const playerScoreEl = document.getElementById('playerScore');
const computerScoreEl = document.getElementById('computerScore');
const drawScoreEl = document.getElementById('drawScore');
const playerChoiceEl = document.getElementById('playerChoice');
const computerChoiceEl = document.getElementById('computerChoice');
const resultMsg = document.getElementById('resultMsg');
const weaponBtns = document.querySelectorAll('.weapon-btn');
const resetBtn = document.getElementById('resetBtn');

// computer picks randomly from rock paper scissors
function computerPick() {
    const moves = ['rock', 'paper', 'scissors'];
    const idx = Math.floor(Math.random() * moves.length);
    return moves[idx];
}

// who won? returns 'player', 'computer', or 'draw'
function getWinner(player, computer) {
    if (player === computer) return 'draw';
    if (
        (player === 'rock' && computer === 'scissors') ||
        (player === 'paper' && computer === 'rock') ||
        (player === 'scissors' && computer === 'paper')
    ) {
        return 'player';
    }
    return 'computer';
}

// update the numbers on the scoreboard
function refreshScores() {
    playerScoreEl.textContent = playerWins;
    computerScoreEl.textContent = computerWins;
    drawScoreEl.textContent = draws;
}

// show the emojis in the battlefield
function showFight(playerMove, computerMove) {
    playerChoiceEl.textContent = EMOJIS[playerMove];
    computerChoiceEl.textContent = EMOJIS[computerMove];
    // reset highlight classes
    playerChoiceEl.classList.remove('winner', 'loser');
    computerChoiceEl.classList.remove('winner', 'loser');
}

// highlight who won
function highlightFight(winner) {
    if (winner === 'player') {
        playerChoiceEl.classList.add('winner');
        computerChoiceEl.classList.add('loser');
    } else if (winner === 'computer') {
        computerChoiceEl.classList.add('winner');
        playerChoiceEl.classList.add('loser');
    }
    // if draw, no highlight change (both stay neutral)
}

// set the message box text + style
function setMessage(text, type) {
    resultMsg.textContent = text;
    resultMsg.className = 'message-box';
    if (type) resultMsg.classList.add(type);
}

// check if someone hit 5 wins
function checkMatchEnd() {
    if (playerWins >= 5) {
        setMessage('🎉 you won the match! 🎉', 'win');
        gameOver = true;
        disableButtons(true);
        return true;
    }
    if (computerWins >= 5) {
        setMessage('💀 robot wins... humanity is doomed', 'lose');
        gameOver = true;
        disableButtons(true);
        return true;
    }
    return false;
}

// enable/disable weapon buttons
function disableButtons(disabled) {
    weaponBtns.forEach(btn => {
        btn.disabled = disabled;
    });
}

// main game logic when a weapon is clicked
function playRound(playerMove) {
    if (gameOver) return;

    const computerMove = computerPick();
    const winner = getWinner(playerMove, computerMove);

    // show the moves
    showFight(playerMove, computerMove);

    // update scores + message
    if (winner === 'player') {
        playerWins++;
        setMessage(`you win! ${EMOJIS[playerMove]} beats ${EMOJIS[computerMove]}`, 'win');
        highlightFight('player');
    } else if (winner === 'computer') {
        computerWins++;
        setMessage(`you lose! ${EMOJIS[computerMove]} beats ${EMOJIS[playerMove]}`, 'lose');
        highlightFight('computer');
    } else {
        draws++;
        setMessage(`tie! both picked ${EMOJIS[playerMove]}`, 'tie');
        // both keep neutral styling on draw
        playerChoiceEl.classList.remove('winner', 'loser');
        computerChoiceEl.classList.remove('winner', 'loser');
    }

    refreshScores();
    checkMatchEnd();
}

// reset everything back to zero
function resetGame() {
    playerWins = 0;
    computerWins = 0;
    draws = 0;
    gameOver = false;

    refreshScores();

    playerChoiceEl.textContent = '🤚';
    computerChoiceEl.textContent = '💾';
    playerChoiceEl.classList.remove('winner', 'loser');
    computerChoiceEl.classList.remove('winner', 'loser');

    setMessage('pick your weapon!');
    disableButtons(false);
}

// --- EVENT LISTENERS ---

weaponBtns.forEach(btn => {
    btn.addEventListener('click', function () {
        playRound(this.dataset.move);
    });
});

resetBtn.addEventListener('click', resetGame);

// init
resetGame();

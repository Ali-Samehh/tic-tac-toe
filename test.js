const createGameBoard = function () {
  let board = ["", "", "", "", "", "", "", "", ""];

  const getBoard = ()=> board

  const setCell =  (index, marker) => {
    if (board[index] === '') {
      board[index] = marker;
      return true;
    }
    else return false;
  }

  const resetBoard = ()=> {
    board = ["", "", "", "", "", "", "", "", ""];
  }

  return {getBoard,setCell,resetBoard}
}

const gameBoard = createGameBoard()

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
const player = (name,marker) => {
  return {name,marker}
}

const playerX = player('ali', 'X')
const playerO = player('hazard', 'O')

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

const gameController = (playerX, playerO, gameBoard) => {
  let currentPlayer = playerX

    const winningCombos = [
      [0, 1, 2], // top row
      [3, 4, 5], // middle row
      [6, 7, 8], // bottom row
      [0, 3, 6], // left column
      [1, 4, 7], // middle column
      [2, 5, 8], // right column
      [0, 4, 8], // diagonal top-left to bottom-right
      [2, 4, 6]  // diagonal top-right to bottom-left
    ];

  const switchPlayer = ()=> {
    currentPlayer = currentPlayer === playerX ? playerO : playerX;
  }

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  const checkWinner = ()=> {
    const b = gameBoard.getBoard()

    for (const combo of winningCombos) {
      const [a,bIndex,c] = combo

      if (b[a] && b[a] === b[bIndex] && b[a] === b[c]) {
        return b[a]
      }
    }
    return null;
  }
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  const checkDraw = () => {
    const b = gameBoard.getBoard();
    return b.every(cell => cell !== '')
  }


/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  const playRound = (index) => {
    const successfulMove = gameBoard.setCell(index, currentPlayer.marker)
    if (!successfulMove) {
      return false
    }

    const winner = checkWinner()
    if (winner) {
      console.log(`${winner} wins!`);
      return true;
    }

    const draw = checkDraw()
    if (draw) {
      console.log('Draw!');
      return true;
    }

    switchPlayer();
    return true;
  }

  const getCurrentPlayer = ()=> currentPlayer;

  return {playRound,getCurrentPlayer,checkWinner,checkDraw}
}


const game = gameController(playerX,playerO,gameBoard)




const boardDiv = document.querySelector('#board')
const statusDiv = document.querySelector('#status')
const resetBtn = document.querySelector('#resetBtn')


for (let i = 0; i < 9; i++) {
  const cell = document.createElement('div')
  cell.classList.add('cell')
  cell.dataset.index = i
  boardDiv.appendChild(cell)
}

function updateBoardUi () {
  const board = gameBoard.getBoard()
  document.querySelectorAll('.cell').forEach((cell,i) => {
    cell.textContent = board[i]
  })
}

boardDiv.addEventListener('click', (e) => {
  if (!e.target.classList.contains('cell')) return

  const index = e.target.dataset.index

  const moveWorked = game.playRound(index)
  if (!moveWorked) {
    statusDiv.textContent = 'Invalid move'
    return
  }
  updateBoardUi()


  const winner = game.checkWinner()
  if (winner) {
    statusDiv.textContent = `${winner} wins!`
    boardDiv.style.pointerEvents = 'none'
    return 
  }

  const draw = game.checkDraw()
  if (draw) {
    statusDiv.textContent = 'Draw!'
    return
  }

  statusDiv.textContent = `${game.getCurrentPlayer().name}'s turn`
})


resetBtn.addEventListener('click', ()=> {
  gameBoard.resetBoard()
  updateBoardUi()
  statusDiv.textContent = 'New game'
  boardDiv.style.pointerEvents = 'all'
})
function createGameBoardUI(id, labelText) {
  const wrapper = document.createElement("div");
  wrapper.classList.add("board-wrapper");

  const label = document.createElement("div");
  label.classList.add("label");
  label.textContent = labelText;
  wrapper.appendChild(label);

  const container = document.createElement("div");
  container.classList.add("game-container");
  container.id = id;

  for (let y = 0; y < 10; y++) {
    for (let x = 0; x < 10; x++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.dataset.coord = `${x},${y}`;
      wrapper.appendChild(cell);
      container.appendChild(cell);
    }
  }

  wrapper.appendChild(container);
  document.body.appendChild(wrapper);
}

function renderShipsOnUI(board, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  for (const key in board.gameBoard) {
    if (board.gameBoard[key].ship) {
      const cell = container.querySelector(`[data-coord="${key}"]`);
      if (cell) {
        cell.classList.add('ship'); // highlight ship cells
      }
    }
  }
}

function renderAttacksOnUI(board, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  for (const key in board.gameBoard) {
    const cell = container.querySelector(`[data-coord="${key}"]`);
    if (!cell) continue;

    const cellData = board.gameBoard[key];
    cell.classList.remove('hit', 'miss');

    if (cellData.hit) {
      if (cellData.ship) {
        cell.classList.add('hit');
      } else {
        cell.classList.add('miss');
      }
    }
  }
}

export { createGameBoardUI, renderShipsOnUI, renderAttacksOnUI };
// Sample puzzles - 0 represents empty cells
const puzzles = [
  [
    [5, 3, 0, 0, 7, 0, 0, 0, 0],
    [6, 0, 0, 1, 9, 5, 0, 0, 0],
    [0, 9, 8, 0, 0, 0, 0, 6, 0],
    [8, 0, 0, 0, 6, 0, 0, 0, 3],
    [4, 0, 0, 8, 0, 3, 0, 0, 1],
    [7, 0, 0, 0, 2, 0, 0, 0, 6],
    [0, 6, 0, 0, 0, 0, 2, 8, 0],
    [0, 0, 0, 4, 1, 9, 0, 0, 5],
    [0, 0, 0, 0, 8, 0, 0, 7, 9],
  ],
  [
    [0, 0, 0, 2, 6, 0, 7, 0, 1],
    [6, 8, 0, 0, 7, 0, 0, 9, 0],
    [1, 9, 0, 0, 0, 4, 5, 0, 0],
    [8, 2, 0, 1, 0, 0, 0, 4, 0],
    [0, 0, 4, 6, 0, 2, 9, 0, 0],
    [0, 5, 0, 0, 0, 3, 0, 2, 8],
    [0, 0, 9, 3, 0, 0, 0, 7, 4],
    [0, 4, 0, 0, 5, 0, 0, 3, 6],
    [7, 0, 3, 0, 1, 8, 0, 0, 0],
  ],
  [
    [0, 2, 0, 6, 0, 8, 0, 0, 0],
    [5, 8, 0, 0, 0, 9, 7, 0, 0],
    [0, 0, 0, 0, 4, 0, 0, 0, 0],
    [3, 7, 0, 0, 0, 0, 5, 0, 0],
    [6, 0, 0, 0, 0, 0, 0, 0, 4],
    [0, 0, 8, 0, 0, 0, 0, 1, 3],
    [0, 0, 0, 0, 2, 0, 0, 0, 0],
    [0, 0, 9, 8, 0, 0, 0, 3, 6],
    [0, 0, 0, 3, 0, 6, 0, 9, 0],
  ],
];

export const getRandomPuzzle = (): number[][] => {
  const randomIndex = Math.floor(Math.random() * puzzles.length);
  return puzzles[randomIndex].map((row) => [...row]);
};

export const createEmptyGrid = (): (number | null)[][] => {
  return Array(9)
    .fill(null)
    .map(() => Array(9).fill(null));
};

export const convertPuzzleToGrid = (puzzle: number[][]): (number | null)[][] => {
  return puzzle.map((row) => row.map((cell) => (cell === 0 ? null : cell)));
};

export const createGivenCells = (puzzle: number[][]): boolean[][] => {
  return puzzle.map((row) => row.map((cell) => cell !== 0));
};

export const findErrors = (grid: (number | null)[][]): Set<string> => {
  const errors = new Set<string>();

  // Check rows
  for (let row = 0; row < 9; row++) {
    const seen = new Map<number, number[]>();
    for (let col = 0; col < 9; col++) {
      const val = grid[row][col];
      if (val) {
        if (seen.has(val)) {
          seen.get(val)!.push(col);
        } else {
          seen.set(val, [col]);
        }
      }
    }
    seen.forEach((cols, _) => {
      if (cols.length > 1) {
        cols.forEach((col) => errors.add(`${row}-${col}`));
      }
    });
  }

  // Check columns
  for (let col = 0; col < 9; col++) {
    const seen = new Map<number, number[]>();
    for (let row = 0; row < 9; row++) {
      const val = grid[row][col];
      if (val) {
        if (seen.has(val)) {
          seen.get(val)!.push(row);
        } else {
          seen.set(val, [row]);
        }
      }
    }
    seen.forEach((rows, _) => {
      if (rows.length > 1) {
        rows.forEach((row) => errors.add(`${row}-${col}`));
      }
    });
  }

  // Check 3x3 boxes
  for (let boxRow = 0; boxRow < 3; boxRow++) {
    for (let boxCol = 0; boxCol < 3; boxCol++) {
      const seen = new Map<number, { row: number; col: number }[]>();
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
          const row = boxRow * 3 + i;
          const col = boxCol * 3 + j;
          const val = grid[row][col];
          if (val) {
            if (seen.has(val)) {
              seen.get(val)!.push({ row, col });
            } else {
              seen.set(val, [{ row, col }]);
            }
          }
        }
      }
      seen.forEach((cells, _) => {
        if (cells.length > 1) {
          cells.forEach((cell) => errors.add(`${cell.row}-${cell.col}`));
        }
      });
    }
  }

  return errors;
};

export const isGridComplete = (grid: (number | null)[][]): boolean => {
  return grid.every((row) => row.every((cell) => cell !== null));
};
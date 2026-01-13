import SudokuCell from "./SudokuCell";

interface SudokuGridProps {
  grid: (number | null)[][];
  givenCells: boolean[][];
  selectedCell: { row: number; col: number } | null;
  onCellClick: (row: number, col: number) => void;
  errors: Set<string>;
}

const SudokuGrid = ({
  grid,
  givenCells,
  selectedCell,
  onCellClick,
  errors,
}: SudokuGridProps) => {
  const isHighlighted = (row: number, col: number) => {
    if (!selectedCell) return false;
    const sameRow = row === selectedCell.row;
    const sameCol = col === selectedCell.col;
    const sameBox =
      Math.floor(row / 3) === Math.floor(selectedCell.row / 3) &&
      Math.floor(col / 3) === Math.floor(selectedCell.col / 3);
    return sameRow || sameCol || sameBox;
  };

  const isSameNumber = (row: number, col: number) => {
    if (!selectedCell) return false;
    const selectedValue = grid[selectedCell.row][selectedCell.col];
    if (!selectedValue) return false;
    return grid[row][col] === selectedValue;
  };

  return (
    <div className="sudoku-grid">
      {grid.map((row, rowIndex) =>
        row.map((value, colIndex) => (
          <SudokuCell
            key={`${rowIndex}-${colIndex}`}
            value={value}
            isGiven={givenCells[rowIndex][colIndex]}
            isSelected={
              selectedCell?.row === rowIndex && selectedCell?.col === colIndex
            }
            isHighlighted={isHighlighted(rowIndex, colIndex)}
            isSameNumber={isSameNumber(rowIndex, colIndex)}
            isError={errors.has(`${rowIndex}-${colIndex}`)}
            onClick={() => onCellClick(rowIndex, colIndex)}
            row={rowIndex}
            col={colIndex}
          />
        ))
      )}
    </div>
  );
};

export default SudokuGrid;

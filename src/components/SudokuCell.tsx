import { cn } from "@/lib/utils";

interface SudokuCellProps {
  value: number | null;
  isGiven: boolean;
  isSelected: boolean;
  isHighlighted: boolean;
  isSameNumber: boolean;
  isError: boolean;
  onClick: () => void;
  row: number;
  col: number;
}

const SudokuCell = ({
  value,
  isGiven,
  isSelected,
  isHighlighted,
  isSameNumber,
  isError,
  onClick,
  row,
  col,
}: SudokuCellProps) => {
  const borderClasses = cn(
    "border-grid",
    col % 3 === 0 && "border-l-grid-thick",
    col === 8 && "border-r-grid-thick",
    row % 3 === 0 && "border-t-grid-thick",
    row === 8 && "border-b-grid-thick"
  );

  return (
    <button
      onClick={onClick}
      className={cn(
        "sudoku-cell",
        borderClasses,
        isSelected && "cell-selected",
        isHighlighted && !isSelected && "cell-highlighted",
        isSameNumber && !isSelected && "cell-same-number",
        isGiven ? "cell-given" : "cell-user",
        isError && "cell-error"
      )}
    >
      {value || ""}
    </button>
  );
};

export default SudokuCell;

import { useState, useEffect, useCallback, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { RotateCcw, Sparkles } from "lucide-react";
import SudokuGrid from "./SudokuGrid";
import NumberPad from "./NumberPad";
import {
  getRandomPuzzle,
  convertPuzzleToGrid,
  createGivenCells,
  findErrors,
  isGridComplete,
} from "@/lib/sudoku";
import { toast } from "sonner";

const getInitialPuzzle = () => getRandomPuzzle();

const SudokuGame = () => {
  const [puzzle, setPuzzle] = useState<number[][]>(() => getInitialPuzzle());
  const [grid, setGrid] = useState<(number | null)[][]>(() => convertPuzzleToGrid(getInitialPuzzle()));
  const [givenCells, setGivenCells] = useState<boolean[][]>(() => createGivenCells(getInitialPuzzle()));
  const [selectedCell, setSelectedCell] = useState<{
    row: number;
    col: number;
  } | null>(null);
  const [errors, setErrors] = useState<Set<string>>(new Set());

  const initializeGame = useCallback(() => {
    const newPuzzle = getRandomPuzzle();
    setPuzzle(newPuzzle);
    setGrid(convertPuzzleToGrid(newPuzzle));
    setGivenCells(createGivenCells(newPuzzle));
    setSelectedCell(null);
    setErrors(new Set());
  }, []);

  useEffect(() => {
    const newErrors = findErrors(grid);
    setErrors(newErrors);

    if (isGridComplete(grid) && newErrors.size === 0 && grid.length > 0) {
      toast.success("Congratulations! You solved the puzzle!", {
        icon: <Sparkles className="w-5 h-5 text-accent" />,
      });
    }
  }, [grid]);

  const handleCellClick = (row: number, col: number) => {
    setSelectedCell({ row, col });
  };

  const handleNumberInput = useCallback(
    (num: number) => {
      if (!selectedCell) return;
      if (givenCells[selectedCell.row][selectedCell.col]) return;

      setGrid((prev) => {
        const newGrid = prev.map((row) => [...row]);
        newGrid[selectedCell.row][selectedCell.col] = num;
        return newGrid;
      });
    },
    [selectedCell, givenCells]
  );

  const handleClear = useCallback(() => {
    if (!selectedCell) return;
    if (givenCells[selectedCell.row][selectedCell.col]) return;

    setGrid((prev) => {
      const newGrid = prev.map((row) => [...row]);
      newGrid[selectedCell.row][selectedCell.col] = null;
      return newGrid;
    });
  }, [selectedCell, givenCells]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedCell) return;

      const num = parseInt(e.key);
      if (num >= 1 && num <= 9) {
        handleNumberInput(num);
      } else if (e.key === "Backspace" || e.key === "Delete" || e.key === "0") {
        handleClear();
      } else if (e.key === "ArrowUp" && selectedCell.row > 0) {
        setSelectedCell({ ...selectedCell, row: selectedCell.row - 1 });
      } else if (e.key === "ArrowDown" && selectedCell.row < 8) {
        setSelectedCell({ ...selectedCell, row: selectedCell.row + 1 });
      } else if (e.key === "ArrowLeft" && selectedCell.col > 0) {
        setSelectedCell({ ...selectedCell, col: selectedCell.col - 1 });
      } else if (e.key === "ArrowRight" && selectedCell.col < 8) {
        setSelectedCell({ ...selectedCell, col: selectedCell.col + 1 });
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedCell, handleNumberInput, handleClear]);

  const isInputDisabled =
    !selectedCell || givenCells[selectedCell?.row]?.[selectedCell?.col];

  return (
    <div className="game-container">
      <header className="game-header">
        <h1 className="game-title">Sudoku</h1>
        <p className="game-subtitle">Fill in the grid so every row, column, and 3×3 box contains 1-9</p>
      </header>

      <div className="game-board">
        <SudokuGrid
          grid={grid}
          givenCells={givenCells}
          selectedCell={selectedCell}
          onCellClick={handleCellClick}
          errors={errors}
        />
      </div>

      <div className="game-controls">
        <NumberPad
          onNumberClick={handleNumberInput}
          onClear={handleClear}
          disabled={isInputDisabled}
        />

        <Button variant="secondary" size="lg" onClick={initializeGame} className="new-game-btn">
          <RotateCcw className="w-4 h-4 mr-2" />
          New Game
        </Button>
      </div>
    </div>
  );
};

export default SudokuGame;

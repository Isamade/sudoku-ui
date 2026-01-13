import { Button } from "@/components/ui/button";
import { Eraser } from "lucide-react";

interface NumberPadProps {
  onNumberClick: (num: number) => void;
  onClear: () => void;
  disabled: boolean;
}

const NumberPad = ({ onNumberClick, onClear, disabled }: NumberPadProps) => {
  return (
    <div className="number-pad">
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
        <Button
          key={num}
          variant="number"
          size="number"
          onClick={() => onNumberClick(num)}
          disabled={disabled}
        >
          {num}
        </Button>
      ))}
      <Button
        variant="erase"
        size="number"
        onClick={onClear}
        disabled={disabled}
        className="col-span-3"
      >
        <Eraser className="w-5 h-5 mr-2" />
        Clear
      </Button>
    </div>
  );
};

export default NumberPad;

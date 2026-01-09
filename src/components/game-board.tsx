"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { PartyPopper } from "lucide-react";

const SIZE = 4;
const EMOJI_CHECK = "✅";
const EMOJI_CROSS = "❌";

export function GameBoard() {
  const [matrix, setMatrix] = useState<string[][]>([]);
  const [isWon, setIsWon] = useState(false);
  const [moves, setMoves] = useState(0);

  const initializeMatrix = useCallback(() => {
    let newMatrix: string[][];
    let isWinningState: boolean;

    do {
      newMatrix = Array.from({ length: SIZE }, () =>
        Array.from({ length: SIZE }, () =>
          Math.random() > 0.5 ? EMOJI_CHECK : EMOJI_CROSS
        )
      );
      const allCheck = newMatrix.every((row) =>
        row.every((cell) => cell === EMOJI_CHECK)
      );
      const allCross = newMatrix.every((row) =>
        row.every((cell) => cell === EMOJI_CROSS)
      );
      isWinningState = allCheck || allCross;
    } while (isWinningState);

    setMatrix(newMatrix);
    setMoves(0);
    setIsWon(false);
  }, []);

  useEffect(() => {
    initializeMatrix();
  }, [initializeMatrix]);

  const checkWinCondition = (currentMatrix: string[][]) => {
    const won = currentMatrix.every((row) =>
      row.every((cell) => cell === EMOJI_CHECK)
    );
    if (won) {
      setIsWon(true);
    }
  };

  const handleCellClick = (row: number, col: number) => {
    if (isWon) return;

    const newMatrix = matrix.map((r, r_idx) => {
      return r.map((cell, c_idx) => {
        if (r_idx === row || c_idx === col) {
          return cell === EMOJI_CHECK ? EMOJI_CROSS : EMOJI_CHECK;
        }
        return cell;
      });
    });

    setMatrix(newMatrix);
    setMoves((m) => m + 1);
    checkWinCondition(newMatrix);
  };

  const resetGame = () => {
    initializeMatrix();
  };

  if (matrix.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground p-4">
        <h1 className="text-4xl font-headline font-bold mb-4">
          Matrix Flipper
        </h1>
        <p className="text-lg">Loading game board...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4 font-body antialiased">
      
      <header className="text-center mb-8">
        <h1 className="text-5xl md:text-6xl font-headline font-bold mb-2">
          Matrix Flipper
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground">
          Turn all the squares to ✅!
        </p>
        <p className="text-lg text-foreground/80 mt-4 rounded-lg bg-card px-4 py-2 font-mono text-xl shadow-sm">
          Moves: {moves}
        </p>
      </header>

      <div className="grid grid-cols-4 gap-2 md:gap-3 p-3 md:p-4 bg-card rounded-lg shadow-2xl shadow-primary/10">
        {matrix.map((row, r_idx) =>
          row.map((cell, c_idx) => (
            <div
              key={`${r_idx}-${c_idx}`}
              className="w-16 h-16 md:w-20 md:h-20"
            >
              <Button
                onClick={() => handleCellClick(r_idx, c_idx)}
                className="cursor-pointer w-full h-full text-3xl md:text-4xl transition-all duration-300 ease-in-out transform hover:scale-105 active:scale-95 focus:ring-2 focus:ring-accent focus:ring-offset-2"
                variant={cell === EMOJI_CHECK ? "default" : "secondary"}
                aria-label={`Cell at row ${
                  r_idx + 1
                }, column ${c_idx + 1}, value ${cell}`}
              >
                <span
                  className="animate-cell-flip"
                  key={`${r_idx}-${c_idx}-${cell}`}
                >
                  {cell}
                </span>
              </Button>
            </div>
          ))
        )}
      </div>

      <Button onClick={resetGame} className="cursor-pointer mt-8" size="lg">
        Reset Game
      </Button>

      <AlertDialog open={isWon}>
        <AlertDialogContent>
          <AlertDialogHeader className="items-center">
            <PartyPopper className="w-16 h-16 text-accent" />
            <AlertDialogTitle className="text-center text-3xl font-bold">
              You Won!
            </AlertDialogTitle>
            <AlertDialogDescription className="text-center text-base">
              Congratulations! You solved the puzzle in <b>{moves}</b> moves.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={resetGame} className="w-full">
              Play Again
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";

type Cell = { id: number; x: number; y: number };

const GRID_SIZE = 80;
const CELL_DISAPPEAR_TIMER = 3000;

export function GridClickEffect() {
  const [cells, setCells] = useState<Cell[]>([]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const x = Math.floor(e.clientX / GRID_SIZE) * GRID_SIZE;
      const y = Math.floor(e.clientY / GRID_SIZE) * GRID_SIZE;
      const id = Date.now() + Math.random();

      setCells((prev) => [...prev, { id, x, y }]);
      setTimeout(() => {
        setCells((prev) => prev.filter((c) => c.id !== id));
      }, CELL_DISAPPEAR_TIMER);
    };

    window.addEventListener("click", handler);
    return () => window.removeEventListener("click", handler);
  }, []);

  return (
    <>
      {cells.map((cell) => (
        <div
          key={cell.id}
          className="fixed pointer-events-none"
          style={{
            left: cell.x,
            top: cell.y,
            width: GRID_SIZE,
            height: GRID_SIZE,
            animation: "cell-flash 3s ease-out forwards",
            zIndex: 1,
          }}
        />
      ))}
    </>
  );
}

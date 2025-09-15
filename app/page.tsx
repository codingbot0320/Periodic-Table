"use client"

import { useState } from "react"
import PeriodicTableGame from "@/components/periodic-table-game"
import GameStartScreen from "@/components/game-start-screen"

type GameMode = "menu" | "periodic-table" | "history"
type Difficulty = "Beginner" | "Intermediate" | "Expert"

export default function Home() {
  const [gameMode, setGameMode] = useState<GameMode>("menu")
  const [difficulty, setDifficulty] = useState<Difficulty>("Beginner")

  const handleStartGame = (selectedDifficulty: Difficulty) => {
    console.log("[v0] Starting game with difficulty:", selectedDifficulty)
    setDifficulty(selectedDifficulty)
    setGameMode("periodic-table")
  }

  const handleStartHistoryGame = () => {
    console.log("[v0] Starting history game")
    setGameMode("history")
  }

  const handleBackToMenu = () => {
    console.log("[v0] Returning to menu")
    setGameMode("menu")
  }

  if (gameMode === "menu") {
    return <GameStartScreen onStartGame={handleStartGame} onStartHistoryGame={handleStartHistoryGame} />
  }

  if (gameMode === "periodic-table") {
    return <PeriodicTableGame difficulty={difficulty} onBackToMenu={handleBackToMenu} />
  }

  // History game mode would be handled here
  return <GameStartScreen onStartGame={handleStartGame} onStartHistoryGame={handleStartHistoryGame} />
}

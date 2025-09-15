"use client"

import { useState, useEffect } from "react"
import { Beaker, Atom, Zap, Star, Heart } from "lucide-react"

const ChemistryMascot = ({ gameState, onElementPlaced, onCorrectAnswer, onWrongAnswer }) => {
  const [currentAnimation, setCurrentAnimation] = useState("idle")
  const [message, setMessage] = useState("Ready to explore chemistry? Let's place some elements!")
  const [isVisible, setIsVisible] = useState(true)

  const mascotMessages = {
    idle: [
      "Ready to explore chemistry? Let's place some elements!",
      "Science is fun! Drag an element to get started!",
      "The periodic table awaits your knowledge!",
      "Every element has a story to tell!",
    ],
    correct: [
      "Excellent work! You're a chemistry star! ⭐",
      "Perfect placement! You're mastering the periodic table! 🎉",
      "Outstanding! Your chemistry skills are impressive! 💫",
      "Brilliant! That element found its perfect home! ✨",
    ],
    wrong: [
      "Don't worry! Every scientist learns from mistakes! 💪",
      "Close! Try again - you've got this! 🔬",
      "Keep experimenting! That's how discoveries are made! 🧪",
      "No problem! Even Nobel laureates made mistakes! 📚",
    ],
    hint: [
      "Here's a little help from your chemistry friend! 💡",
      "Let me light up the way for you! ✨",
      "Science tip coming your way! 🔍",
      "Your lab assistant is here to help! 🥽",
    ],
    celebration: [
      "You're on fire! Keep up the amazing work! 🔥",
      "Chemistry genius in action! 🧬",
      "The elements are dancing with joy! 💃",
      "Your periodic table is looking fantastic! 🌟",
    ],
  }

  useEffect(() => {
    if (onCorrectAnswer) {
      setCurrentAnimation("celebration")
      setMessage(mascotMessages.correct[Math.floor(Math.random() * mascotMessages.correct.length)])
      setTimeout(() => {
        setCurrentAnimation("idle")
        setMessage(mascotMessages.idle[Math.floor(Math.random() * mascotMessages.idle.length)])
      }, 3000)
    }
  }, [onCorrectAnswer])

  useEffect(() => {
    if (onWrongAnswer) {
      setCurrentAnimation("encourage")
      setMessage(mascotMessages.wrong[Math.floor(Math.random() * mascotMessages.wrong.length)])
      setTimeout(() => {
        setCurrentAnimation("idle")
        setMessage(mascotMessages.idle[Math.floor(Math.random() * mascotMessages.idle.length)])
      }, 3000)
    }
  }, [onWrongAnswer])

  useEffect(() => {
    const interval = setInterval(() => {
      if (currentAnimation === "idle") {
        setMessage(mascotMessages.idle[Math.floor(Math.random() * mascotMessages.idle.length)])
      }
    }, 8000)

    return () => clearInterval(interval)
  }, [currentAnimation])

  const getMascotIcon = () => {
    switch (currentAnimation) {
      case "celebration":
        return <Star className="w-8 h-8 text-yellow-400 animate-spin" />
      case "encourage":
        return <Heart className="w-8 h-8 text-red-400 animate-pulse" />
      case "hint":
        return <Zap className="w-8 h-8 text-blue-400 animate-bounce" />
      default:
        return <Atom className="w-8 h-8 text-green-400 animate-pulse" />
    }
  }

  const getMascotAnimation = () => {
    switch (currentAnimation) {
      case "celebration":
        return "animate-bounce"
      case "encourage":
        return "animate-pulse"
      case "hint":
        return "animate-wiggle"
      default:
        return "animate-float"
    }
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-4 right-4 z-50 animate-in slide-in-from-bottom duration-1000">
      {/* Mascot Character */}
      <div className={`relative ${getMascotAnimation()}`}>
        <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-full w-20 h-20 flex items-center justify-center shadow-2xl border-4 border-white/20 backdrop-blur-sm hover:scale-110 transition-transform duration-200">
          {getMascotIcon()}

          {/* Floating particles around mascot */}
          <div className="absolute -top-2 -right-2 w-3 h-3 bg-yellow-400 rounded-full animate-ping"></div>
          <div className="absolute -bottom-1 -left-2 w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <div className="absolute top-1 -left-3 w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
        </div>

        {/* Speech bubble */}
        <div className="absolute right-full top-1/2 -translate-y-1/2 mr-4 max-w-xs">
          <div className="bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-xl border border-gray-200 relative">
            <p className="text-sm font-medium text-gray-800 leading-relaxed">{message}</p>

            {/* Speech bubble tail pointing right toward mascot */}
            <div className="absolute left-full top-1/2 -translate-y-1/2 w-0 h-0 border-t-8 border-b-8 border-l-8 border-t-transparent border-b-transparent border-l-white/95"></div>
          </div>
        </div>

        {/* Orbital rings */}
        <div
          className="absolute inset-0 rounded-full border-2 border-blue-300/30 animate-spin"
          style={{ animationDuration: "8s" }}
        ></div>
        <div
          className="absolute inset-2 rounded-full border border-purple-300/20 animate-spin"
          style={{ animationDuration: "6s", animationDirection: "reverse" }}
        ></div>
      </div>

      {/* Lab equipment decoration */}
      <div className="absolute -top-8 -left-8 opacity-60">
        <Beaker className="w-6 h-6 text-green-400 animate-bounce" style={{ animationDelay: "0.5s" }} />
      </div>
    </div>
  )
}

// Custom CSS for additional animations
const style = `
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
  }
  
  @keyframes wiggle {
    0%, 100% { transform: rotate(0deg); }
    25% { transform: rotate(-5deg); }
    75% { transform: rotate(5deg); }
  }
  
  .animate-float {
    animation: float 3s ease-in-out infinite;
  }
  
  .animate-wiggle {
    animation: wiggle 0.5s ease-in-out infinite;
  }
`

export default ChemistryMascot

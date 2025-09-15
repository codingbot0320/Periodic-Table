"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Play, Target, Trophy, Star, Clock, Award, Lightbulb, BookOpen } from "lucide-react"

interface GameStartScreenProps {
  onStartGame: (difficulty: "Beginner" | "Intermediate" | "Expert") => void
  onStartHistoryGame: () => void
}

const GameStartScreen = ({ onStartGame, onStartHistoryGame }: GameStartScreenProps) => {
  const [selectedDifficulty, setSelectedDifficulty] = useState("Beginner")
  const [showHistory, setShowHistory] = useState(false)
  const [currentHistoryIndex, setCurrentHistoryIndex] = useState(0)
  const [quizScore, setQuizScore] = useState(0)
  const [showQuiz, setShowQuiz] = useState(false)
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0)
  const [selectedQuizAnswer, setSelectedQuizAnswer] = useState("")
  const [showHistoryGame, setShowHistoryGame] = useState(false)
  const [historyGameScore, setHistoryGameScore] = useState(0)
  const [currentHistoryGameIndex, setCurrentHistoryGameIndex] = useState(0)
  const [selectedHistoryAnswer, setSelectedHistoryAnswer] = useState("")

  const difficulties = [
    {
      name: "Beginner",
      description: "Start with the first 10 elements - unlimited hints!",
      elements: 10,
      time: "5 minutes",
      hints: "Unlimited",
      color: "from-blue-600 to-blue-800",
      borderColor: "border-blue-400",
      icon: <Target className="w-8 h-8" />,
    },
    {
      name: "Intermediate",
      description: "Challenge yourself with 36 elements - 2 hints only!",
      elements: 36,
      time: "10 minutes",
      hints: "2 hints",
      color: "bg-gradient-to-r from-sky-400 to-blue-600",
      borderColor: "border-slate-400",
      icon: <Star className="w-8 h-8" />,
    },
    {
      name: "Expert",
      description: "Master all 118 elements - 2 hints only!",
      elements: 118,
      time: "20 minutes",
      hints: "2 hints",
      color: "from-purple-600 to-purple-800",
      borderColor: "border-purple-400",
      icon: <Trophy className="w-8 h-8" />,
    },
  ]

  const historyTimeline = [
    {
      year: "1869",
      scientist: "Dmitri Mendeleev",
      achievement: "Created the first periodic table",
      description: "Arranged 63 known elements by atomic weight and predicted properties of missing elements",
      icon: <BookOpen className="w-6 h-6" />,
      color: "from-green-500 to-green-700",
    },
    {
      year: "1913",
      scientist: "Henry Moseley",
      achievement: "Reorganized by atomic number",
      description: "Used X-ray spectroscopy to determine atomic numbers, leading to the modern periodic law",
      icon: <Lightbulb className="w-6 h-6" />,
      color: "from-blue-500 to-blue-700",
    },
    {
      year: "1940s-1950s",
      scientist: "Glenn T. Seaborg",
      achievement: "Discovered transuranium elements",
      description: "Discovered 10 new elements and proposed the actinide series placement",
      icon: <Award className="w-6 h-6" />,
      color: "bg-gradient-to-r from-sky-400 to-blue-600",
    },
    {
      year: "2016",
      scientist: "IUPAC",
      achievement: "Completed 7th period",
      description: "Named elements 113, 115, 117, and 118, completing the 7th period with 118 elements",
      icon: <Trophy className="w-6 h-6" />,
      color: "bg-gradient-to-r from-indigo-500 to-purple-600",
    },
  ]

  const historyQuiz = [
    {
      question: "Who created the first periodic table in 1869?",
      options: ["Marie Curie", "Dmitri Mendeleev", "Albert Einstein", "Isaac Newton"],
      correct: 1,
    },
    {
      question: "What did Henry Moseley use to reorganize the periodic table?",
      options: ["Atomic weight", "Atomic number", "Electron count", "Neutron count"],
      correct: 1,
    },
    {
      question: "How many elements are in the modern periodic table?",
      options: ["108", "112", "118", "120"],
      correct: 2,
    },
    {
      question: "What series did Glenn T. Seaborg propose?",
      options: ["Lanthanide series", "Actinide series", "Transition series", "Noble gas series"],
      correct: 1,
    },
  ]

  const historyGameQuestions = [
    {
      question: "What was the main organizing principle Mendeleev used for his periodic table?",
      options: ["Atomic number", "Atomic weight", "Number of electrons", "Chemical properties"],
      correct: 1,
      explanation: "Mendeleev arranged elements by atomic weight and noticed periodic patterns in properties.",
    },
    {
      question: "What did Mendeleev do when elements didn't fit the pattern?",
      options: ["Ignored them", "Left gaps for undiscovered elements", "Changed their properties", "Removed them"],
      correct: 1,
      explanation: "Mendeleev left gaps and predicted properties of undiscovered elements, which were later found!",
    },
    {
      question: "Who discovered that atomic number, not atomic weight, should organize the table?",
      options: ["Glenn T. Seaborg", "Marie Curie", "Dmitri Mendeleev", "Lise Meitner"],
      correct: 1,
      explanation: "Henry Moseley used X-ray spectroscopy to determine atomic numbers in 1913.",
    },
    {
      question: "What technique did Moseley use to determine atomic numbers?",
      options: ["Chemical analysis", "X-ray spectroscopy", "Mass spectrometry", "Electron microscopy"],
      correct: 1,
      explanation: "Moseley measured X-ray frequencies emitted by elements to determine their atomic numbers.",
    },
    {
      question: "Which scientist is known for discovering transuranium elements?",
      options: ["Glenn T. Seaborg", "Marie Curie", "Dmitri Mendeleev", "Lise Meitner"],
      correct: 0,
      explanation: "Seaborg discovered 10 transuranium elements and won the Nobel Prize in 1951.",
    },
    {
      question: "What is the actinide series that Seaborg proposed?",
      options: ["Elements 1-18", "Elements 57-71", "Elements 89-103", "Elements 104-118"],
      correct: 2,
      explanation: "The actinide series includes elements 89-103, starting with actinium.",
    },
    {
      question: "When was the 7th period of the periodic table completed?",
      options: ["2010", "2016", "2020", "2023"],
      correct: 1,
      explanation: "IUPAC officially named elements 113, 115, 117, and 118 in 2016, completing the 7th period.",
    },
    {
      question: "What are the four elements that completed the 7th period?",
      options: [
        "Nihonium, Moscovium, Tennessine, Oganesson",
        "Rutherfordium, Dubnium, Seaborgium, Bohrium",
        "Meitnerium, Darmstadtium, Roentgenium, Copernicium",
        "Flerovium, Livermorium, Ununseptium, Ununoctium",
      ],
      correct: 0,
      explanation: "Nihonium (113), Moscovium (115), Tennessine (117), and Oganesson (118) were the final four.",
    },
  ]

  const handleQuizAnswer = (answerIndex: number) => {
    setSelectedQuizAnswer(answerIndex.toString())
    if (answerIndex === historyQuiz[currentQuizIndex].correct) {
      setQuizScore((prev) => prev + 1)
    }

    setTimeout(() => {
      if (currentQuizIndex < historyQuiz.length - 1) {
        setCurrentQuizIndex((prev) => prev + 1)
        setSelectedQuizAnswer("")
      } else {
        setShowQuiz(false)
        setCurrentQuizIndex(0)
        setSelectedQuizAnswer("")
      }
    }, 1500)
  }

  const resetQuiz = () => {
    setQuizScore(0)
    setCurrentQuizIndex(0)
    setSelectedQuizAnswer("")
    setShowQuiz(true)
  }

  const handleHistoryGameAnswer = (answerIndex: number) => {
    setSelectedHistoryAnswer(answerIndex.toString())
    if (answerIndex === historyGameQuestions[currentHistoryGameIndex].correct) {
      setHistoryGameScore((prev) => prev + 1)
    }

    setTimeout(() => {
      if (currentHistoryGameIndex < historyGameQuestions.length - 1) {
        setCurrentHistoryGameIndex((prev) => prev + 1)
        setSelectedHistoryAnswer("")
      } else {
        // Game completed
        setTimeout(() => {
          setShowHistoryGame(false)
          setCurrentHistoryGameIndex(0)
          setSelectedHistoryAnswer("")
        }, 3000)
      }
    }, 2000)
  }

  const resetHistoryGame = () => {
    setHistoryGameScore(0)
    setCurrentHistoryGameIndex(0)
    setSelectedHistoryAnswer("")
    setShowHistoryGame(true)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-6xl w-full">
        {/* Title Section */}
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold text-white mb-4 text-balance drop-shadow-lg">Periodic Table Puzzle</h1>
          <p className="text-xl text-slate-200 text-pretty">
            Test your chemistry knowledge with this interactive puzzle game!
          </p>
        </div>

        <div className="mb-8">
          <Card className="bg-gradient-to-r from-indigo-600 to-indigo-800 border-indigo-400 border-2">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                  <Clock className="w-6 h-6" />
                  History of the Periodic Table
                </h2>
                <div className="flex gap-2">
                  <Button
                    onClick={() => setShowHistory(!showHistory)}
                    className="bg-white/20 hover:bg-white/30 text-white"
                  >
                    {showHistory ? "Hide Timeline" : "Show Timeline"}
                  </Button>
                  <Button onClick={resetQuiz} className="bg-green-600 hover:bg-green-700 text-white">
                    Quick Quiz
                  </Button>
                  <Button onClick={resetHistoryGame} className="bg-purple-600 hover:bg-purple-700 text-white">
  <Trophy className="w-4 h-4 mr-1" />
  History Game
</Button>

                </div>
              </div>

              {showHistory && (
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                  {historyTimeline.map((event, index) => (
                    <Card
                      key={index}
                      className={`bg-gradient-to-br ${event.color} border-0 cursor-pointer hover:scale-105 transition-transform duration-300`}
                      onClick={() => setCurrentHistoryIndex(index)}
                    >
                      <div className="p-4 text-center">
                        <div className="flex justify-center mb-2 text-white">{event.icon}</div>
                        <h3 className="text-lg font-bold text-white mb-1">{event.year}</h3>
                        <p className="text-sm text-white/90 font-semibold mb-2">{event.scientist}</p>
                        <p className="text-xs text-white/80">{event.achievement}</p>
                      </div>
                    </Card>
                  ))}
                </div>
              )}

              {showHistory && (
                <Card className="mt-4 bg-white/10 border-white/20">
                  <div className="p-4">
                    <h3 className="text-xl font-bold text-white mb-2">
                      {historyTimeline[currentHistoryIndex].year} - {historyTimeline[currentHistoryIndex].scientist}
                    </h3>
                    <p className="text-white/90">{historyTimeline[currentHistoryIndex].description}</p>
                  </div>
                </Card>
              )}
            </div>
          </Card>
        </div>

        {showQuiz && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="bg-gradient-to-br from-purple-600 to-purple-800 border-purple-400 border-2 max-w-md w-full">
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold text-white">History Quiz</h3>
                  <div className="text-white">
                    Score: {quizScore}/{historyQuiz.length}
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-white mb-4">{historyQuiz[currentQuizIndex].question}</p>
                  <div className="space-y-2">
                    {historyQuiz[currentQuizIndex].options.map((option, index) => (
                      <Button
                        key={index}
                        onClick={() => handleQuizAnswer(index)}
                        disabled={selectedQuizAnswer !== ""}
                        className={`w-full text-left justify-start ${
                          selectedQuizAnswer === index.toString()
                            ? index === historyQuiz[currentQuizIndex].correct
                              ? "bg-green-600 hover:bg-green-600"
                              : "bg-red-600 hover:bg-red-600"
                            : selectedQuizAnswer !== "" && index === historyQuiz[currentQuizIndex].correct
                              ? "bg-green-600 hover:bg-green-600"
                              : "bg-white/20 hover:bg-white/30"
                        } text-white`}
                      >
                        {option}
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-white/80">
                    Question {currentQuizIndex + 1} of {historyQuiz.length}
                  </span>
                  <Button onClick={() => setShowQuiz(false)} className="bg-white/20 hover:bg-white/30 text-white">
                    Close
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}

        {showHistoryGame && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="bg-gradient-to-br from-indigo-600 to-indigo-800 border-indigo-400 border-2 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                    <BookOpen className="w-6 h-6" />
                    Periodic Table History Game
                  </h3>
                  <div className="text-white text-lg">
                    Score: {historyGameScore}/{historyGameQuestions.length}
                  </div>
                </div>

                {currentHistoryGameIndex < historyGameQuestions.length ? (
                  <div className="mb-6">
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-white/80">
                          Question {currentHistoryGameIndex + 1} of {historyGameQuestions.length}
                        </span>
                        <div className="w-32 bg-white/20 rounded-full h-2">
                          <div
                            className="bg-green-500 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${((currentHistoryGameIndex + 1) / historyGameQuestions.length) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <Card className="bg-white/10 border-white/20 mb-4">
                      <div className="p-4">
                        <p className="text-white text-lg mb-4">
                          {historyGameQuestions[currentHistoryGameIndex].question}
                        </p>
                        <div className="grid gap-3">
                          {historyGameQuestions[currentHistoryGameIndex].options.map((option, index) => (
                            <Button
                              key={index}
                              onClick={() => handleHistoryGameAnswer(index)}
                              disabled={selectedHistoryAnswer !== ""}
                              className={`w-full text-left justify-start p-4 text-base ${
                                selectedHistoryAnswer === index.toString()
                                  ? index === historyGameQuestions[currentHistoryGameIndex].correct
                                    ? "bg-green-600 hover:bg-green-600 border-green-400"
                                    : "bg-red-600 hover:bg-red-600 border-red-400"
                                  : selectedHistoryAnswer !== "" &&
                                      index === historyGameQuestions[currentHistoryGameIndex].correct
                                    ? "bg-green-600 hover:bg-green-600 border-green-400"
                                    : "bg-white/20 hover:bg-white/30 border-white/30"
                              } text-white border-2 transition-all duration-300`}
                            >
                              <span className="font-semibold mr-3">{String.fromCharCode(65 + index)}.</span>
                              {option}
                            </Button>
                          ))}
                        </div>
                      </div>
                    </Card>

                    {selectedHistoryAnswer !== "" && (
                      <Card className="bg-blue-600/20 border-blue-400/50">
                        <div className="p-4">
                          <h4 className="text-white font-semibold mb-2 flex items-center gap-2">
                            <Lightbulb className="w-4 h-4" />
                            Did you know?
                          </h4>
                          <p className="text-white/90">{historyGameQuestions[currentHistoryGameIndex].explanation}</p>
                        </div>
                      </Card>
                    )}
                  </div>
                ) : (
                  <div className="text-center">
                    <Trophy className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-white mb-2">Game Complete!</h3>
                    <p className="text-xl text-white mb-4">
                      Final Score: {historyGameScore}/{historyGameQuestions.length}
                    </p>
                    <p className="text-white/80 mb-6">
                      {historyGameScore === historyGameQuestions.length
                        ? "Perfect! You're a periodic table history expert!"
                        : historyGameScore >= historyGameQuestions.length * 0.7
                          ? "Great job! You know your periodic table history well!"
                          : "Good effort! Try again to improve your score!"}
                    </p>
                  </div>
                )}

                <div className="flex justify-between items-center">
                  <Button
                    onClick={() => setShowHistoryGame(false)}
                    className="bg-white/20 hover:bg-white/30 text-white"
                  >
                    Close
                  </Button>
                  {currentHistoryGameIndex >= historyGameQuestions.length && (
                    <Button onClick={resetHistoryGame} className="bg-green-600 hover:bg-green-700 text-white">
                      Play Again
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Difficulty Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {difficulties.map((difficulty) => (
            <Card
              key={difficulty.name}
              className={`
                relative overflow-hidden cursor-pointer transition-all duration-300
                ${
                  selectedDifficulty === difficulty.name
                    ? `${difficulty.borderColor} border-2 scale-105 shadow-2xl`
                    : "border-slate-600 hover:border-slate-500 hover:scale-102"
                }
                bg-gradient-to-br ${difficulty.color} backdrop-blur-sm
              `}
              onClick={() => setSelectedDifficulty(difficulty.name)}
            >
              <div className="p-6 text-center">
                <div className="flex justify-center mb-4 text-white">{difficulty.icon}</div>

                <h3 className="text-2xl font-bold text-white mb-3">{difficulty.name}</h3>

                <p className="text-slate-100 mb-6 text-pretty">{difficulty.description}</p>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-200">Elements:</span>
                    <span className="text-white font-semibold">{difficulty.elements}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-200">Time:</span>
                    <span className="text-white font-semibold">{difficulty.time}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-200">Hints:</span>
                    <span className="text-white font-semibold">{difficulty.hints}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Start Button */}
        <div className="text-center">
          <Button
            onClick={() => onStartGame(selectedDifficulty as "Beginner" | "Intermediate" | "Expert")}
            size="lg"
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-xl font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <Play className="w-6 h-6 mr-2" />
            Start Game
          </Button>
        </div>
      </div>
    </div>
  )
}

export default GameStartScreen

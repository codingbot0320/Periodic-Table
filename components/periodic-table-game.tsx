"use client"

import { useState, useEffect, useRef } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Clock, Trophy, Lightbulb, CheckCircle, XCircle, Home, Atom, Beaker, Zap, Star } from "lucide-react"

const elementsData = {
  H: {
    name: "Hydrogen",
    number: 1,
    symbol: "H",
    color: "border-purple-400 bg-purple-900/20",
    position: "0-0",
    image: "/hydrogen-gas-molecule.jpg",
    question: "Hydrogen reacts with oxygen to form which compound?",
    options: ["H2O", "H2O2", "OH-", "O3"],
    correctAnswer: "H2O",
    keyFeatures: ["Lightest element", "Most abundant in universe", "Colorless gas"],
    properties: ["Highly flammable", "Non-toxic", "Diatomic molecule (H₂)"],
    uses: ["Fuel cells", "Rocket fuel", "Industrial processes"],
    funFact: "Hydrogen makes up about 75% of the universe's mass!",
  },
  He: {
    name: "Helium",
    number: 2,
    symbol: "He",
    color: "border-yellow-400 bg-yellow-900/20",
    position: "0-17",
    image: "/helium-balloons-floating.jpg",
    question: "Why is helium used in deep-sea diving tanks instead of nitrogen?",
    options: [
      "Helium is non-toxic and prevents nitrogen narcosis",
      "Helium is cheaper than nitrogen",
      "Helium reacts with oxygen to improve breathing",
      "Helium increases buoyancy",
    ],
    correctAnswer: "Helium is non-toxic and prevents nitrogen narcosis",
    keyFeatures: ["Second lightest element", "Noble gas", "Inert and stable"],
    properties: ["Non-flammable", "Non-toxic", "Low density"],
    uses: ["Party balloons", "MRI cooling", "Deep sea diving"],
    funFact: "Helium was first discovered in the Sun before being found on Earth!",
  },
  Li: {
    name: "Lithium",
    number: 3,
    symbol: "Li",
    color: "border-red-400 bg-red-900/20",
    position: "1-0",
    image: "/lithium-battery-cells.jpg",
    question: "Which reaction occurs when lithium is dropped in water?",
    options: [
      "It floats and reacts producing hydrogen gas",
      "It sinks and reacts producing oxygen gas",
      "It dissolves without reaction",
      "It explodes violently",
    ],
    correctAnswer: "It floats and reacts producing hydrogen gas",
    keyFeatures: ["Lightweight and strong", "Highly reactive", "Soft silvery metal"],
    properties: ["Low density", "High electrochemical potential", "Reacts with water"],
    uses: ["Lithium-ion batteries", "Mental health treatment", "Glass manufacturing"],
    funFact: "Lithium is so light it can float on water, but it reacts violently with it!",
  },
  Be: {
    name: "Beryllium",
    number: 4,
    symbol: "Be",
    color: "border-cyan-400 bg-cyan-900/20",
    position: "1-1",
    image: "/beryllium-metal-aerospace-component.jpg",
    question: "Beryllium is commonly used in aerospace materials because it is:",
    options: ["Lightweight and strong", "Very dense", "Highly reactive with water", "Transparent"],
    correctAnswer: "Lightweight and strong",
    keyFeatures: ["Lightweight and strong", "High melting point", "Excellent conductor"],
    properties: ["Toxic if inhaled", "Corrosion resistant", "Non-magnetic"],
    uses: ["Aerospace components", "X-ray windows", "Nuclear reactors"],
    funFact: "Beryllium is 6 times stronger than steel but lighter than aluminum!",
  },
  B: {
    name: "Boron",
    number: 5,
    symbol: "B",
    color: "border-green-400 bg-green-900/20",
    position: "1-12",
    image: "/borax-crystal-powder.jpg",
    question: "Boron is a key component of what type of durable glass used in labs and kitchens?",
    options: ["Pyrex", "Tempered", "Soda-lime", "Crystal"],
    correctAnswer: "Pyrex",
    keyFeatures: ["Metalloid", "High melting point", "Hard and brittle"],
    properties: ["Poor electrical conductor", "Forms borax", "Low density"],
    uses: ["Borosilicate glass", "Detergents", "Semiconductors"],
    funFact: "Boron is found in ancient Egyptian mummification salts!",
  },
  C: {
    name: "Carbon",
    number: 6,
    symbol: "C",
    color: "border-gray-400 bg-gray-900/20",
    position: "1-13",
    image: "/carbon-diamond-graphite.jpg",
    question: "What is the name for the different structural forms of carbon, like diamond and graphite?",
    options: ["Isotopes", "Allotropes", "Isomers", "Polymers"],
    correctAnswer: "Allotropes",
    keyFeatures: ["Basis of all life", "Forms long chains", "Exists in multiple forms"],
    properties: ["High melting point", "Non-toxic (in pure form)", "Can form 4 bonds"],
    uses: ["Fossil fuels", "Graphite for pencils", "Diamonds for jewelry"],
    funFact: "Carbon is the 4th most abundant element in the universe by mass.",
  },
  N: {
    name: "Nitrogen",
    number: 7,
    symbol: "N",
    color: "border-gray-400 bg-gray-900/20",
    position: "1-14",
    image: "/nitrogen-liquid-tank.jpg",
    question: "What percentage of Earth's atmosphere is made up of nitrogen?",
    options: ["21%", "50%", "78%", "90%"],
    correctAnswer: "78%",
    keyFeatures: ["Major component of air", "Colorless and odorless gas", "Essential for life"],
    properties: ["Inert at room temp", "Non-flammable", "Diatomic molecule (N₂)"],
    uses: ["Fertilizers", "Liquid nitrogen (cryogenics)", "Inerting agent"],
    funFact: "A large portion of the air you breathe is nitrogen, but your body can't use it directly from the air.",
  },
  O: {
    name: "Oxygen",
    number: 8,
    symbol: "O",
    color: "border-gray-400 bg-gray-900/20",
    position: "1-15",
    image: "/oxygen-tank-hospital.jpg",
    question: "Which process involves the use of oxygen to break down food for energy in living organisms?",
    options: ["Photosynthesis", "Cellular respiration", "Fermentation", "Digestion"],
    correctAnswer: "Cellular respiration",
    keyFeatures: ["Essential for respiration", "Highly reactive", "Supports combustion"],
    properties: ["Colorless, odorless gas", "Diatomic molecule (O₂)", "Slightly magnetic"],
    uses: ["Medical oxygen", "Welding and cutting", "Water purification"],
    funFact: "Oxygen is the most abundant element in the Earth's crust by mass.",
  },
  F: {
    name: "Fluorine",
    number: 9,
    symbol: "F",
    color: "border-teal-400 bg-teal-900/20",
    position: "1-16",
    image: "/fluoride-toothpaste-tube.jpg",
    question: "Fluorine is the most electronegative element, meaning it has a strong tendency to:",
    options: ["Gain an electron", "Lose an electron", "Form a covalent bond", "Become a metal"],
    correctAnswer: "Gain an electron",
    keyFeatures: ["Most reactive element", "Strong oxidizing agent", "Pale yellow gas"],
    properties: ["Extremely corrosive", "Toxic", "Forms strong bonds"],
    uses: ["Fluoride in toothpaste", "Teflon manufacturing", "Refrigerants"],
    funFact: "Fluorine gas is so reactive it can ignite water on contact!",
  },
  Ne: {
    name: "Neon",
    number: 10,
    symbol: "Ne",
    color: "border-yellow-400 bg-yellow-900/20",
    position: "1-17",
    image: "/neon-sign-red-light.jpg",
    question: "What color does neon gas emit when an electric current is passed through it?",
    options: ["Red-orange", "Blue", "Green", "Purple"],
    correctAnswer: "Red-orange",
    keyFeatures: ["Noble gas", "Odorless and inert", "Emits bright light"],
    properties: ["Non-toxic", "Non-flammable", "Super-cooling agent"],
    uses: ["Neon signs", "Vacuum tubes", "Laser technology"],
    funFact: "Neon is the fourth most abundant element in the universe, but rare on Earth.",
  },
  Na: {
    name: "Sodium",
    number: 11,
    symbol: "Na",
    color: "border-red-400 bg-red-900/20",
    position: "2-0",
    image: "/sodium-chloride-salt.jpg",
    question: "What common household substance is a compound of sodium and chlorine?",
    options: ["Baking soda", "Table salt", "Sugar", "Vinegar"],
    correctAnswer: "Table salt",
    keyFeatures: ["Soft, silvery metal", "Highly reactive", "Essential nutrient"],
    properties: ["Reacts violently with water", "Low melting point", "Excellent conductor"],
    uses: ["Table salt", "Street lamps", "Coolant in nuclear reactors"],
    funFact: "Sodium is so soft you can cut it with a butter knife!",
  },
  Mg: {
    name: "Magnesium",
    number: 12,
    symbol: "Mg",
    color: "border-red-400 bg-red-900/20",
    position: "2-1",
    image: "/magnesium-fire-steelwool.jpg",
    question: "When ignited, magnesium metal burns with a brilliant white light. What is the product of this reaction?",
    options: ["Magnesium oxide", "Magnesium chloride", "Magnesium hydroxide", "Magnesium sulfate"],
    correctAnswer: "Magnesium oxide",
    keyFeatures: ["Lightweight metal", "Burns with white light", "Essential for plants"],
    properties: ["Reactive", "High strength-to-weight ratio", "Low density"],
    uses: ["Aircraft parts", "Flares and fireworks", "Supplements"],
    funFact: "Magnesium is the central atom in chlorophyll, essential for photosynthesis.",
  },
  Al: {
    name: "Aluminum",
    number: 13,
    symbol: "Al",
    color: "border-cyan-400 bg-cyan-900/20",
    position: "2-12",
    image: "/aluminum-foil-cans.jpg",
    question: "Why is aluminum used for beverage cans and food foil?",
    options: ["It is very heavy", "It is non-toxic and corrosion-resistant", "It is a good conductor of heat", "It is highly flammable"],
    correctAnswer: "It is non-toxic and corrosion-resistant",
    keyFeatures: ["Lightweight metal", "Resists corrosion", "Most abundant metal in Earth's crust"],
    properties: ["Ductile and malleable", "Good conductor", "Low density"],
    uses: ["Beverage cans", "Aerospace components", "Cookware"],
    funFact: "Aluminum was once more valuable than gold because it was so hard to extract.",
  },
  Si: {
    name: "Silicon",
    number: 14,
    symbol: "Si",
    color: "border-green-400 bg-green-900/20",
    position: "2-13",
    image: "/silicon-wafer-chip.jpg",
    question: "Silicon is the main component of most computer chips due to its properties as a:",
    options: ["Conductor", "Insulator", "Superconductor", "Semiconductor"],
    correctAnswer: "Semiconductor",
    keyFeatures: ["Metalloid", "Basis of rock and sand", "Key to electronics"],
    properties: ["High melting point", "Hard and brittle", "Conductivity can be controlled"],
    uses: ["Computer chips", "Solar cells", "Ceramics"],
    funFact: "Silicon is the second most abundant element in the Earth's crust after oxygen.",
  },
  P: {
    name: "Phosphorus",
    number: 15,
    symbol: "P",
    color: "border-gray-400 bg-gray-900/20",
    position: "2-14",
    image: "/phosphorus-red-white.jpg",
    question: "Phosphorus is a crucial component of which biological molecule that stores energy in the body?",
    options: ["Protein", "DNA", "ATP", "Glucose"],
    correctAnswer: "ATP",
    keyFeatures: ["Non-metal", "Exists in white and red forms", "Essential for life"],
    properties: ["Reactive", "Toxic in white form", "Phosphorescent"],
    uses: ["Fertilizers", "Detergents", "Matches"],
    funFact: "White phosphorus glows in the dark when exposed to oxygen.",
  },
  S: {
    name: "Sulfur",
    number: 16,
    symbol: "S",
    color: "border-gray-400 bg-gray-900/20",
    position: "2-15",
    image: "/sulfur-yellow-powder.jpg",
    question: "Which strong-smelling compound of sulfur is added to natural gas to give it a detectable odor?",
    options: ["Sulfur dioxide", "Hydrogen sulfide", "Mercaptan", "Sulfuric acid"],
    correctAnswer: "Mercaptan",
    keyFeatures: ["Yellow, brittle solid", "Smells like rotten eggs", "Forms rings and chains"],
    properties: ["Poor electrical conductor", "Insoluble in water", "Combustible"],
    uses: ["Sulfuric acid production", "Matches and gunpowder", "Vulcanization of rubber"],
    funFact: "Sulfur has been used since ancient times, often referred to as 'brimstone'.",
  },
  Cl: {
    name: "Chlorine",
    number: 17,
    symbol: "Cl",
    color: "border-teal-400 bg-teal-900/20",
    position: "2-16",
    image: "/chlorine-disinfectant.jpg",
    question: "Chlorine is commonly used for what purpose in water treatment facilities?",
    options: ["Softening the water", "Disinfecting and killing bacteria", "Adding flavor", "Removing lead"],
    correctAnswer: "Disinfecting and killing bacteria",
    keyFeatures: ["Poisonous gas", "Halogen", "Strong oxidizing agent"],
    properties: ["Highly reactive", "Yellow-green gas", "Irritating odor"],
    uses: ["Disinfectant", "Bleaching agent", "PVC plastic production"],
    funFact: "Chlorine was the first poison gas used in World War I.",
  },
  Ar: {
    name: "Argon",
    number: 18,
    symbol: "Ar",
    color: "border-yellow-400 bg-yellow-900/20",
    position: "2-17",
    image: "/argon-light-bulb.jpg",
    question: "Argon is often used in incandescent light bulbs for what reason?",
    options: ["To produce a specific color of light", "To prevent the filament from oxidizing", "To make the bulb brighter", "To make the bulb more energy efficient"],
    correctAnswer: "To prevent the filament from oxidizing",
    keyFeatures: ["Noble gas", "Colorless and odorless", "Third most common gas in atmosphere"],
    properties: ["Inert", "Non-toxic", "Used as a protective gas"],
    uses: ["Welding", "Incandescent bulbs", "Double-glazed windows"],
    funFact: "Argon's name comes from a Greek word meaning 'lazy one' due to its inert nature.",
  },
  K: {
    name: "Potassium",
    number: 19,
    symbol: "K",
    color: "border-red-400 bg-red-900/20",
    position: "3-0",
    image: "/potassium-fertilizer.jpg",
    question: "Potassium is an essential nutrient for plants and is a key component of what?",
    options: ["Chlorophyll", "Fertilizers", "Pesticides", "Carbohydrates"],
    correctAnswer: "Fertilizers",
    keyFeatures: ["Soft, silvery metal", "Essential for human health", "Highly reactive"],
    properties: ["Low density", "Reacts violently with water", "Low melting point"],
    uses: ["Fertilizers", "Soap production", "Nerve impulse transmission"],
    funFact: "The human body contains enough potassium to produce a small spark!",
  },
  Ca: {
    name: "Calcium",
    number: 20,
    symbol: "Ca",
    color: "border-red-400 bg-red-900/20",
    position: "3-1",
    image: "/calcium-bones.jpg",
    question: "Calcium is crucial for the human body, particularly for the development of:",
    options: ["Muscles", "Hair and nails", "Bones and teeth", "Blood"],
    correctAnswer: "Bones and teeth",
    keyFeatures: ["Silvery-white metal", "Fifth most abundant element", "Essential for bones"],
    properties: ["Relatively soft", "Reacts with water", "Forms strong salts"],
    uses: ["Cement and mortar", "Dietary supplements", "Steel production"],
    funFact: "Calcium ions are essential for muscle contractions and nerve function.",
  },
};

const difficultyConfigs = {
  Beginner: {
    elements: ["H", "He", "Li", "Be", "B", "C", "N", "O", "F", "Ne"],
    timeLimit: 300, // 5 minutes
    hints: -1, // unlimited
    gridSize: { rows: 3, cols: 18 },
  },
  Intermediate: {
    elements: [
      "H", "He", "Li", "Be", "B", "C", "N", "O", "F", "Ne", 
      "Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar", 
      "K", "Ca"
    ], // First 20 elements
    timeLimit: 600, // 10 minutes
    hints: 2,
    gridSize: { rows: 4, cols: 18 },
  },
  Expert: {
    elements: [
      "H", "He", "Li", "Be", "B", "C", "N", "O", "F", "Ne",
      "Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar",
      "K", "Ca"
    ], // All available elements
    timeLimit: 1200, // 20 minutes
    hints: 2,
    gridSize: { rows: 7, cols: 18 },
  },
}

const getTimeLimit = (difficulty) => {
  const config = difficultyConfigs[difficulty]
  if (!config) {
    return difficultyConfigs.Beginner.timeLimit
  }
  return config.timeLimit
}

const getDifficultyConfig = (difficulty) => {
  const config = difficultyConfigs[difficulty]
  if (!config) {
    return difficultyConfigs.Beginner
  }
  return config
}

const PeriodicTableGame = ({ difficulty = "Beginner", onBackToMenu = () => {} }) => {
  const [gameState, setGameState] = useState("playing")
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(getTimeLimit(difficulty))
  const [placedElements, setPlacedElements] = useState({})
  const [availableElements, setAvailableElements] = useState([])
  const [selectedElement, setSelectedElement] = useState(null)
  const [showQuestion, setShowQuestion] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(null)
  const [selectedAnswer, setSelectedAnswer] = useState("")
  const [showResult, setShowResult] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [showElementInfo, setShowElementInfo] = useState(false)
  const [selectedElementInfo, setSelectedElementInfo] = useState(null)
  const [hintsUsed, setHintsUsed] = useState(0)
  const [showHints, setShowHints] = useState(false)
  const [hintPositions, setHintPositions] = useState([])
  const [droppedPosition, setDroppedPosition] = useState(null)
  const [lives, setLives] = useState(3)

  const canvasRef = useRef(null)
  const animationRef = useRef(null)

  useEffect(() => {
    const config = getDifficultyConfig(difficulty)
    setAvailableElements([...config.elements])
  }, [difficulty])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    const particles = []
    const atomicOrbitals = []

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    for (let i = 0; i < 120; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 1.2,
        vy: (Math.random() - 0.5) * 1.2,
        size: Math.random() * 4 + 1,
        opacity: Math.random() * 0.8 + 0.2,
        color: `hsl(${Math.random() * 60 + 200}, 70%, ${Math.random() * 30 + 50}%)`,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.02 + 0.01,
      })
    }

    for (let i = 0; i < 8; i++) {
      atomicOrbitals.push({
        centerX: Math.random() * canvas.width,
        centerY: Math.random() * canvas.height,
        radius: Math.random() * 100 + 50,
        angle: Math.random() * Math.PI * 2,
        speed: (Math.random() - 0.5) * 0.02,
        electrons: Math.floor(Math.random() * 3) + 1,
        opacity: Math.random() * 0.3 + 0.1,
      })
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((particle) => {
        particle.x += particle.vx
        particle.y += particle.vy
        particle.pulse += particle.pulseSpeed

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1

        const pulseFactor = Math.sin(particle.pulse) * 0.3 + 0.7
        const currentSize = particle.size * pulseFactor

        ctx.beginPath()
        ctx.arc(particle.x, particle.y, currentSize, 0, Math.PI * 2)
        ctx.fillStyle = particle.color.replace(")", `, ${particle.opacity * pulseFactor})`)
        ctx.fill()

        ctx.shadowBlur = 10
        ctx.shadowColor = particle.color
        ctx.fill()
        ctx.shadowBlur = 0
      })

      atomicOrbitals.forEach((orbital) => {
        orbital.angle += orbital.speed

        ctx.beginPath()
        ctx.arc(orbital.centerX, orbital.centerY, orbital.radius, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(100, 150, 255, ${orbital.opacity})`
        ctx.lineWidth = 1
        ctx.stroke()

        for (let e = 0; e < orbital.electrons; e++) {
          const electronAngle = orbital.angle + (e * Math.PI * 2) / orbital.electrons
          const electronX = orbital.centerX + Math.cos(electronAngle) * orbital.radius
          const electronY = orbital.centerY + Math.sin(electronAngle) * orbital.radius

          ctx.beginPath()
          ctx.arc(electronX, electronY, 2, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(255, 255, 100, ${orbital.opacity + 0.3})`
          ctx.fill()
        }
      })

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (gameState === "completed" || gameState === "paused") return

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setGameState("completed")
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [gameState])

  const handleDragStart = (element) => {
    setSelectedElement(element)
  }

  const handleDrop = (position) => {
    if (!selectedElement) return

    setDroppedPosition(position)
    setCurrentQuestion(elementsData[selectedElement])
    setShowQuestion(true)
  }

  const handleSubmitAnswer = () => {
    if (selectedAnswer === currentQuestion.correctAnswer) {
      const correctPosition = elementsData[selectedElement].position

      if (droppedPosition === correctPosition) {
        setPlacedElements((prev) => ({
          ...prev,
          [correctPosition]: selectedElement,
        }))
        setAvailableElements((prev) => prev.filter((el) => el !== selectedElement))
        setScore((prev) => prev + 100)
        setIsCorrect(true)
      } else {
        setIsCorrect(false)
      }
    } else {
      setIsCorrect(false)
      setLives((prev) => Math.max(0, prev - 1))
    }

    setShowResult(true)

    setTimeout(() => {
      setSelectedElement(null)
      setDroppedPosition(null)
      setCurrentQuestion(null)
      setSelectedAnswer("")
      setShowQuestion(false)
      setShowResult(false)
    }, 1500)
  }

  const handleElementClick = (element) => {
    const elementData = elementsData[element]
    setSelectedElementInfo(elementData)
    setShowElementInfo(true)
  }

  const useHint = () => {
    const config = getDifficultyConfig(difficulty)
    if (hintsUsed >= config.hints && config.hints !== -1) return

    const unplacedElements = availableElements.slice(0, 3)
    const newHintPositions = unplacedElements.map((element) => elementsData[element].position)

    setHintPositions(newHintPositions)
    setHintsUsed((prev) => prev + 1)
    setShowHints(true)

    setTimeout(() => {
      setShowHints(false)
    }, 5000)
  }

  const renderPeriodicTable = () => {
    const config = getDifficultyConfig(difficulty)
    const rows = config.gridSize.rows
    const cols = 18
    const table = []

    const shouldShowCell = (row, col) => {
      if (row === 0) {
        return col === 0 || col === 17
      }
      if (row === 1) {
        return col <= 1 || (col >= 12 && col <= 17)
      }
      if (row === 2) {
        return col <= 1 || (col >= 12 && col <= 17)
      }
      return true
    }

    for (let row = 0; row < rows; row++) {
      const tableRow = []
      for (let col = 0; col < cols; col++) {
        const position = `${row}-${col}`
        const placedElement = placedElements[position]
        const isHinted = showHints && hintPositions.includes(position)

        if (shouldShowCell(row, col)) {
          tableRow.push(
            <div
              key={position}
              className={`
                w-12 h-12 border-2 border-dashed rounded-lg
                flex items-center justify-center text-xs font-bold
                transition-all duration-500 hover:border-blue-400 hover:bg-blue-900/20 hover:scale-110 hover:shadow-lg hover:shadow-blue-400/25
                transform hover:rotate-1
                ${placedElement ? "border-solid animate-in zoom-in-50 duration-700 " + elementsData[placedElement].color : "border-slate-600"}
                ${isHinted ? "border-yellow-400 bg-yellow-400/20 animate-pulse shadow-lg shadow-yellow-400/50 scale-105" : ""}
              `}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDrop(position)}
            >
              {placedElement ? (
                <div
                  className="cursor-pointer hover:scale-125 transition-all duration-300 hover:rotate-12 group"
                  onClick={() => handleElementClick(placedElement)}
                >
                  <div className="text-white font-bold group-hover:text-yellow-300 transition-colors duration-200">
                    {placedElement}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  {isHinted && <div className="text-yellow-400 text-xs mb-1 animate-bounce">💡</div>}
                  <span className="text-slate-500 text-xs opacity-70 group-hover:opacity-100 transition-opacity">
                    Drop Here
                  </span>
                </div>
              )}
            </div>
          )
        } else {
          tableRow.push(<div key={position} className="w-12 h-12"></div>)
        }
      }
      table.push(
        <div
          key={row}
          className="flex gap-1 justify-center animate-in slide-in-from-bottom duration-700"
          style={{ animationDelay: `${row * 100}ms` }}
        >
          {tableRow}
        </div>
      )
    }

    return table
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 p-4 relative overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }} />

      <div className="relative z-10 p-4">
        <div className="flex justify-between items-center mb-6 bg-slate-800/80 backdrop-blur-sm rounded-lg p-4 animate-in slide-in-from-top duration-500 shadow-lg border border-slate-600/50">
          <div className="flex items-center gap-4">
            <Button
              onClick={onBackToMenu}
              variant="outline"
              size="sm"
              className="border-slate-600 text-slate-300 hover:bg-slate-700 bg-transparent transition-all duration-200 hover:scale-105 hover:shadow-md"
            >
              <Home className="w-4 h-4 mr-1" />
              Back
            </Button>
            <div className="flex items-center gap-2 animate-in slide-in-from-left duration-700">
              <Trophy className="w-5 h-5 text-yellow-400 animate-pulse" />
              <span className="text-white font-semibold">Level: {difficulty}</span>
            </div>
            <div className="flex items-center gap-2 animate-in slide-in-from-left duration-700">
              <Star className="w-5 h-5 text-blue-400 animate-spin" style={{ animationDuration: "3s" }} />
              <span className="text-white font-semibold">Score: {score}</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 animate-in slide-in-from-right duration-700">
              <div className="flex gap-1">
                {[...Array(3)].map((_, i) => (
                  <Badge
                    key={i}
                    className={`w-5 h-5 transition-all duration-300 ${
                      i < lives ? "bg-red-500 text-white" : "bg-gray-600 text-white"
                    }`}
                  >
                    {i < lives ? "❤️" : "💔"}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2 animate-in slide-in-from-right duration-700">
              <Clock className="w-5 h-5 text-blue-400 animate-pulse" />
              <span className="text-white font-semibold">{formatTime(timeLeft)}</span>
            </div>

            {getDifficultyConfig(difficulty).hints !== -1 && (
              <div className="flex items-center gap-2 animate-in slide-in-from-right duration-700">
                <Lightbulb className="w-5 h-5 text-yellow-400 animate-bounce" />
                <span className="text-white font-semibold">
                  Hints:{" "}
                  {getDifficultyConfig(difficulty).hints === -1
                    ? "∞"
                    : getDifficultyConfig(difficulty).hints - hintsUsed}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <Card className="bg-slate-800/80 backdrop-blur-sm border-slate-600 p-4 animate-in slide-in-from-left duration-700 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Atom className="w-5 h-5 text-green-400 animate-pulse" />
                  Available Elements
                </h2>
                {getDifficultyConfig(difficulty).hints > 0 && (
                  <Button
                    onClick={useHint}
                    size="sm"
                    className="bg-yellow-600 hover:bg-yellow-700 text-black font-semibold transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-yellow-500/25"
                  >
                    <Lightbulb className="w-4 h-4 mr-1 animate-pulse" />
                    Hint (
                    {getDifficultyConfig(difficulty).hints === -1
                      ? "∞"
                      : getDifficultyConfig(difficulty).hints - hintsUsed}
                    )
                  </Button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                {availableElements.map((element, index) => {
                  const elementData = elementsData[element]

                  if (!elementData) return null

                  return (
                    <div
                      key={element}
                      draggable
                      onDragStart={() => handleDragStart(element)}
                      className={`
                        ${elementData.color || "border-gray-400 bg-gray-900/20"} border-2 rounded-lg p-3 cursor-move
                        hover:scale-110 transition-all duration-300 hover:shadow-xl hover:shadow-blue-400/25 hover:rotate-2
                        flex flex-col items-center justify-center text-center
                        relative overflow-hidden group
                        animate-in zoom-in-50 duration-500
                      `}
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                        <img
                          src={elementData.image || "/placeholder.svg"}
                          alt={elementData.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>

                      <div className="relative z-10">
                        <div className="text-white font-bold text-lg group-hover:text-yellow-300 transition-colors duration-200 group-hover:scale-110 transform">
                          {element}
                        </div>
                        <div className="text-xs text-slate-300 mt-1 font-medium group-hover:text-slate-100 transition-colors duration-200">
                          {elementData.name}
                        </div>
                      </div>

                      <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
                    </div>
                  )
                })}
              </div>

              {showHints && hintPositions.length > 0 && (
                <div className="mt-4 p-3 bg-yellow-900/20 border border-yellow-400 rounded-lg animate-in slide-in-from-bottom duration-500 shadow-yellow-400/20 shadow-md">
                  <div className="flex items-center gap-2 text-yellow-400 text-sm">
                    <Lightbulb className="w-4 h-4 animate-bounce" />
                    <span className="font-medium">Hint Active!</span>
                  </div>
                  <p className="text-yellow-300 text-xs mt-1">Look for the glowing positions on the periodic table</p>
                </div>
              )}
            </Card>
          </div>

          <div className="lg:col-span-3">
            <Card className="bg-slate-800/80 backdrop-blur-sm border-slate-600 p-4 animate-in slide-in-from-right duration-700 shadow-lg hover:shadow-xl transition-shadow">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Beaker className="w-5 h-5 text-purple-400 animate-pulse" />
                Periodic Table
              </h2>
              <div className="overflow-y-auto h-[500px] pr-2">
                <div className="space-y-1 overflow-x-auto">{renderPeriodicTable()}</div>
              </div>
            </Card>
          </div>
        </div>

        {/* Question Dialog */}
        {showQuestion && (
          <Dialog open={showQuestion} onOpenChange={() => setShowQuestion(false)}>
            <DialogContent className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-600 max-w-md animate-in fade-in-0 zoom-in-95 duration-300">
              <DialogHeader>
                <DialogTitle className="text-white flex items-center gap-2">
                  <Zap className="w-5 h-5 text-blue-400 animate-pulse" />
                  Chemistry Question
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="bg-slate-700/50 p-4 rounded-lg border border-slate-600/50 animate-in slide-in-from-top-2 duration-500">
                  <p className="text-slate-200 text-lg font-medium">{currentQuestion?.question}</p>
                </div>

                <div className="space-y-2">
                  {currentQuestion?.options?.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => !showResult && setSelectedAnswer(option)}
                      disabled={showResult}
                      className={`
                        w-full p-3 text-left rounded-lg border-2 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg
                        animate-in slide-in-from-left-${index + 1} duration-500
                        ${
                          selectedAnswer === option
                            ? showResult
                              ? isCorrect && option === currentQuestion.correctAnswer
                                ? "border-green-400 bg-green-900/20 text-green-300 shadow-green-400/20 shadow-lg animate-pulse"
                                : !isCorrect && option === selectedAnswer
                                  ? "border-red-400 bg-red-900/20 text-red-300 shadow-red-400/20 shadow-lg animate-bounce"
                                  : "border-blue-400 bg-blue-900/20 text-blue-300"
                              : "border-blue-400 bg-blue-900/20 text-blue-300 shadow-blue-400/20 shadow-md"
                            : showResult && option === currentQuestion.correctAnswer
                              ? "border-green-400 bg-green-900/20 text-green-300 shadow-green-400/30 shadow-lg animate-pulse"
                              : "border-slate-600 bg-slate-700/50 text-slate-200 hover:border-slate-500 hover:bg-slate-600/50"
                        }
                      `}
                    >
                      <span className="font-medium">{String.fromCharCode(65 + index)}.</span> {option}
                    </button>
                  ))}
                </div>

                {showResult && (
                  <div
                    className={`p-3 rounded-lg border animate-in zoom-in-50 duration-500 ${
                      isCorrect
                        ? "border-green-400 bg-green-900/20 shadow-green-400/30 shadow-lg"
                        : "border-red-400 bg-red-900/20 shadow-red-400/30 shadow-lg"
                    }`}
                  >
                    <p className={`font-medium flex items-center ${isCorrect ? "text-green-400" : "text-red-400"}`}>
                      {isCorrect ? <CheckCircle className="w-5 h-5 mr-1" /> : <XCircle className="w-5 h-5 mr-1" />}
                      {isCorrect ? "Correct!" : "Incorrect!"}
                    </p>
                    {!isCorrect && (
                      <p className="text-slate-300 text-sm mt-1">
                        The correct answer is: {currentQuestion.correctAnswer}
                      </p>
                    )}
                  </div>
                )}

                <div className="flex gap-2">
                  {!showResult && (
                    <Button
                      onClick={handleSubmitAnswer}
                      disabled={!selectedAnswer}
                      className="bg-blue-600 hover:bg-blue-700 flex-1 disabled:opacity-50 transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25"
                    >
                      Submit Answer
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    onClick={() => setShowQuestion(false)}
                    className="transition-all duration-200 hover:scale-105 bg-transparent"
                  >
                    {showResult ? "Close" : "Cancel"}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}

        {/* Element Info Dialog */}
        {showElementInfo && (
          <Dialog open={showElementInfo} onOpenChange={() => setShowElementInfo(false)}>
            <DialogContent className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-600 max-w-md animate-in fade-in-0 zoom-in-95 duration-300">
              <DialogHeader>
                <DialogTitle className="text-white flex items-center gap-2">
                  <Atom className="w-5 h-5 text-blue-400 animate-pulse" />
                  Element Info
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="bg-slate-700/50 p-4 rounded-lg border border-slate-600/50 animate-in slide-in-from-top-2 duration-500">
                  <h3 className="text-white text-lg font-bold">{selectedElementInfo?.name}</h3>
                  <p className="text-slate-200 text-sm mt-1">Symbol: {selectedElementInfo?.symbol}</p>
                  <p className="text-slate-200 text-sm mt-1">Atomic Number: {selectedElementInfo?.number}</p>
                </div>

                <div className="space-y-2">
                  <div className="bg-slate-700/50 p-4 rounded-lg border border-slate-600/50 animate-in slide-in-from-left-1 duration-500">
                    <h4 className="text-white font-semibold">Key Features</h4>
                    <ul className="list-disc pl-6 text-slate-200 text-sm">
                      {selectedElementInfo?.keyFeatures?.map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-slate-700/50 p-4 rounded-lg border border-slate-600/50 animate-in slide-in-from-left-2 duration-500">
                    <h4 className="text-white font-semibold">Properties</h4>
                    <ul className="list-disc pl-6 text-slate-200 text-sm">
                      {selectedElementInfo?.properties?.map((property, index) => (
                        <li key={index}>{property}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-slate-700/50 p-4 rounded-lg border border-slate-600/50 animate-in slide-in-from-left-3 duration-500">
                    <h4 className="text-white font-semibold">Uses</h4>
                    <ul className="list-disc pl-6 text-slate-200 text-sm">
                      {selectedElementInfo?.uses?.map((use, index) => (
                        <li key={index}>{use}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-slate-700/50 p-4 rounded-lg border border-slate-600/50 animate-in slide-in-from-left-4 duration-500">
                    <h4 className="text-white font-semibold">Fun Fact</h4>
                    <p className="text-slate-200 text-sm mt-1">{selectedElementInfo?.funFact}</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setShowElementInfo(false)}
                    className="transition-all duration-200 hover:scale-105 bg-transparent"
                  >
                    Close
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  )
}

export default PeriodicTableGame
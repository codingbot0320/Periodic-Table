"use client"

import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Zap, Target, Atom, Beaker, Lightbulb } from "lucide-react"

const ElementInfoDialog = ({ element, isOpen, onClose }) => {
  if (!element) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 border-purple-400 max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="space-y-6">
          {/* Header with element info and image */}
          <div className="text-center">
            <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-purple-600/20 border-2 border-purple-400 flex items-center justify-center overflow-hidden">
              <img
                src={element.image || "/placeholder.svg"}
                alt={element.name}
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">{element.name}</h2>
            <div className="flex items-center justify-center gap-2 text-purple-300">
              <span className="text-2xl font-bold text-purple-200">{element.symbol}</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Atom className="w-4 h-4" />
                Atomic #{element.number}
              </span>
            </div>
          </div>

          {/* Visual element representation */}
          <div className="bg-gradient-to-r from-purple-800/30 to-blue-800/30 p-4 rounded-lg border border-purple-400/30">
            <img
              src={element.image || "/placeholder.svg"}
              alt={`${element.name} visualization`}
              className="w-full h-32 object-cover rounded-lg mb-3"
            />
            <p className="text-slate-300 text-sm text-center">Visual representation of {element.name}</p>
          </div>

          {/* Key Features */}
          <div>
            <h3 className="text-lg font-semibold text-yellow-400 mb-3 flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Key Features
            </h3>
            <div className="grid gap-2">
              {element.keyFeatures.map((feature, index) => (
                <div key={index} className="flex items-start gap-3 p-2 bg-slate-800/30 rounded-lg">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-slate-200">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Properties */}
          <div>
            <h3 className="text-lg font-semibold text-green-400 mb-3 flex items-center gap-2">
              <Target className="w-5 h-5" />
              Properties
            </h3>
            <div className="grid gap-2">
              {element.properties.map((property, index) => (
                <div key={index} className="flex items-start gap-3 p-2 bg-slate-800/30 rounded-lg">
                  <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-slate-200">{property}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Real-World Uses */}
          <div>
            <h3 className="text-lg font-semibold text-cyan-400 mb-3 flex items-center gap-2">
              <Beaker className="w-5 h-5" />
              Real-World Uses
            </h3>
            <div className="flex flex-wrap gap-2">
              {element.uses.map((use, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="bg-cyan-600/20 text-cyan-300 border-cyan-400 px-3 py-1"
                >
                  {use}
                </Badge>
              ))}
            </div>
          </div>

          {/* Fun Fact */}
          <div className="bg-gradient-to-r from-orange-900/30 to-yellow-900/30 border border-orange-400 p-4 rounded-lg">
            <h3 className="text-orange-400 font-semibold mb-2 flex items-center gap-2">
              <Lightbulb className="w-5 h-5" />
              Fun Fact
            </h3>
            <p className="text-slate-200">{element.funFact}</p>
          </div>

          <Button onClick={onClose} className="w-full bg-purple-600 hover:bg-purple-700">
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default ElementInfoDialog

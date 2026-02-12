import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Killfeed = () => {
  const [kills, setKills] = useState([])

  // Example kills (in real game, this would come from game events)
  useEffect(() => {
    const exampleKills = [
      { id: 1, killer: 'Player', victim: 'Enemy_1', weapon: 'AK-47', headshot: true },
      { id: 2, killer: 'Enemy_2', victim: 'Player', weapon: 'AWP', headshot: false },
    ]
    
    // Simulate kills for demo
    let killId = 3
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        const newKill = {
          id: killId++,
          killer: Math.random() > 0.5 ? 'Player' : `Enemy_${Math.floor(Math.random() * 8) + 1}`,
          victim: Math.random() > 0.5 ? `Enemy_${Math.floor(Math.random() * 8) + 1}` : 'Player',
          weapon: ['AK-47', 'M4A4', 'AWP', 'Deagle'][Math.floor(Math.random() * 4)],
          headshot: Math.random() > 0.7
        }
        
        setKills(prev => [newKill, ...prev].slice(0, 5))
        
        // Remove after 5 seconds
        setTimeout(() => {
          setKills(prev => prev.filter(k => k.id !== newKill.id))
        }, 5000)
      }
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="w-96">
      <AnimatePresence>
        {kills.map((kill) => (
          <motion.div
            key={kill.id}
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 100, opacity: 0 }}
            className="bg-glass border-l-4 border-cs-orange rounded-lg p-2 mb-2 font-game text-sm"
          >
            <div className="flex items-center justify-between gap-2">
              <span className={kill.killer === 'Player' ? 'text-cs-blue font-bold' : 'text-white'}>
                {kill.killer}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-gray-500 text-xs">[{kill.weapon}]</span>
                {kill.headshot && (
                  <span className="text-error text-lg" title="Headshot">💀</span>
                )}
              </div>
              <span className={kill.victim === 'Player' ? 'text-error font-bold' : 'text-cs-red'}>
                {kill.victim}
              </span>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

export default Killfeed

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const LoadingScreen = () => {
  const [progress, setProgress] = useState(0)
  const [loadingText, setLoadingText] = useState('Инициализация...')

  useEffect(() => {
    const stages = [
      { progress: 20, text: 'Загрузка текстур...' },
      { progress: 40, text: 'Создание 3D моделей...' },
      { progress: 60, text: 'Загрузка звуков...' },
      { progress: 80, text: 'Инициализация физики...' },
      { progress: 100, text: 'Генерация карты...' },
    ]

    let currentStage = 0
    const interval = setInterval(() => {
      if (currentStage < stages.length) {
        setProgress(stages[currentStage].progress)
        setLoadingText(stages[currentStage].text)
        currentStage++
      } else {
        clearInterval(interval)
      }
    }, 600)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-cs-dark via-cs-darker to-black">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cs-orange rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-cs-blue rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative z-10 text-center w-full max-w-2xl px-8"
      >
        {/* Logo */}
        <motion.div
          animate={{ 
            scale: [1, 1.05, 1],
            rotate: [0, 5, -5, 0]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            repeatType: "reverse"
          }}
          className="mb-12"
        >
          <h1 className="font-game text-6xl font-bold text-cs-orange glow-text mb-2">
            CS2
          </h1>
          <p className="font-mono text-gray-400 text-lg">Loading...</p>
        </motion.div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="w-full bg-gray-800 rounded-full h-6 overflow-hidden border-2 border-cs-orange shadow-lg">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="h-full bg-gradient-to-r from-cs-orange via-yellow-500 to-cs-orange relative"
            >
              {/* Animated Shine */}
              <motion.div
                animate={{ x: ['-100%', '200%'] }}
                transition={{ 
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30"
              />
            </motion.div>
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-gray-500 text-sm font-mono">{progress}%</span>
            <span className="text-cs-orange text-sm font-mono">{loadingText}</span>
          </div>
        </div>

        {/* Loading Spinner */}
        <div className="flex justify-center items-center gap-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.2
              }}
              className="w-3 h-3 bg-cs-orange rounded-full"
            />
          ))}
        </div>

        {/* Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-12 p-4 bg-gray-900 bg-opacity-50 rounded-lg border border-gray-700"
        >
          <p className="text-gray-400 text-sm font-game">
            💡 <span className="text-cs-orange">Совет:</span> Стреляйте в голову для максимального урона!
          </p>
        </motion.div>

        {/* Decorative Lines */}
        <div className="absolute -bottom-20 left-0 right-0 flex justify-center gap-2">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: Math.random() * 40 + 10 }}
              transition={{
                duration: 0.5,
                repeat: Infinity,
                repeatType: "reverse",
                delay: i * 0.1
              }}
              className="w-1 bg-cs-orange opacity-30"
            />
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default LoadingScreen

import { useState } from 'react'
import { motion } from 'framer-motion'

const TeamSelect = ({ onTeamSelected, onBack }) => {
  const [selectedTeam, setSelectedTeam] = useState(null)

  const handleSelectTeam = (team) => {
    setSelectedTeam(team)
    setTimeout(() => onTeamSelected(team), 300)
  }

  return (
    <div className="w-screen h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="relative z-10 text-center px-4">
        {/* Title */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-7xl font-bold text-white mb-3" style={{
            textShadow: '0 0 30px rgba(255,255,255,0.5), 0 0 60px rgba(59,130,246,0.3)'
          }}>
            USTOZ 1000 KOIN KOING
          </h1>
          <p className="text-2xl text-gray-400 mb-16">Выберите свою команду</p>
        </motion.div>

        {/* Team Selection Cards */}
        <div className="flex gap-12 justify-center items-center">
          {/* Counter-Terrorists */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSelectTeam('ct')}
            className={`
              relative w-96 h-[500px] rounded-2xl overflow-hidden cursor-pointer
              transform transition-all duration-300
              ${selectedTeam === 'ct' ? 'ring-8 ring-blue-500 shadow-2xl shadow-blue-500/50' : 'hover:shadow-2xl'}
            `}
          >
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900">
              <div className="absolute inset-0 opacity-20" style={{
                backgroundImage: 'linear-gradient(45deg, transparent 25%, rgba(255,255,255,0.1) 25%, rgba(255,255,255,0.1) 50%, transparent 50%, transparent 75%, rgba(255,255,255,0.1) 75%)',
                backgroundSize: '50px 50px'
              }} />
            </div>

            {/* Content */}
            <div className="relative h-full flex flex-col items-center justify-center p-8">
              {/* Icon */}
              <div className="w-40 h-40 mb-6 bg-blue-500 rounded-full flex items-center justify-center shadow-2xl">
                <svg className="w-24 h-24 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
              </div>

              {/* Title */}
              <h2 className="text-5xl font-bold text-white mb-3">CT</h2>
              <p className="text-xl text-blue-200 mb-4 font-semibold">Counter-Terrorists</p>
              
              {/* Description */}
              <div className="bg-black/30 rounded-lg p-4 backdrop-blur-sm">
                <p className="text-sm text-blue-100 leading-relaxed">
                  Защищайте заложников и обезвреживайте бомбы. Служите порядку и справедливости.
                </p>
              </div>

              {/* Stats */}
              <div className="mt-6 grid grid-cols-2 gap-4 w-full">
                <div className="bg-black/40 rounded-lg p-3 text-center">
                  <div className="text-2xl font-bold text-white">M4A4</div>
                  <div className="text-xs text-blue-300">Оружие</div>
                </div>
                <div className="bg-black/40 rounded-lg p-3 text-center">
                  <div className="text-2xl font-bold text-white">$800</div>
                  <div className="text-xs text-blue-300">Старт</div>
                </div>
              </div>
            </div>

            {/* Selection Indicator */}
            {selectedTeam === 'ct' && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-4 right-4"
              >
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Terrorists */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSelectTeam('t')}
            className={`
              relative w-96 h-[500px] rounded-2xl overflow-hidden cursor-pointer
              transform transition-all duration-300
              ${selectedTeam === 't' ? 'ring-8 ring-red-500 shadow-2xl shadow-red-500/50' : 'hover:shadow-2xl'}
            `}
          >
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-red-600 via-red-700 to-red-900">
              <div className="absolute inset-0 opacity-20" style={{
                backgroundImage: 'linear-gradient(45deg, transparent 25%, rgba(255,255,255,0.1) 25%, rgba(255,255,255,0.1) 50%, transparent 50%, transparent 75%, rgba(255,255,255,0.1) 75%)',
                backgroundSize: '50px 50px'
              }} />
            </div>

            {/* Content */}
            <div className="relative h-full flex flex-col items-center justify-center p-8">
              {/* Icon */}
              <div className="w-40 h-40 mb-6 bg-red-500 rounded-full flex items-center justify-center shadow-2xl">
                <svg className="w-24 h-24 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/>
                </svg>
              </div>

              {/* Title */}
              <h2 className="text-5xl font-bold text-white mb-3">T</h2>
              <p className="text-xl text-red-200 mb-4 font-semibold">Terrorists</p>
              
              {/* Description */}
              <div className="bg-black/30 rounded-lg p-4 backdrop-blur-sm">
                <p className="text-sm text-red-100 leading-relaxed">
                  Захватывайте заложников и закладывайте бомбы. Сейте хаос и разрушения.
                </p>
              </div>

              {/* Stats */}
              <div className="mt-6 grid grid-cols-2 gap-4 w-full">
                <div className="bg-black/40 rounded-lg p-3 text-center">
                  <div className="text-2xl font-bold text-white">AK-47</div>
                  <div className="text-xs text-red-300">Оружие</div>
                </div>
                <div className="bg-black/40 rounded-lg p-3 text-center">
                  <div className="text-2xl font-bold text-white">$800</div>
                  <div className="text-xs text-red-300">Старт</div>
                </div>
              </div>
            </div>

            {/* Selection Indicator */}
            {selectedTeam === 't' && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-4 right-4"
              >
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>

        {/* Instructions */}
        <motion.p
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-gray-500 mt-12 text-lg"
        >
          Выберите команду, чтобы начать игру
        </motion.p>

        {/* Back Button */}
        <motion.button
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          onClick={onBack}
          className="mt-6 px-8 py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors duration-200"
        >
          ← Назад в меню
        </motion.button>
      </div>
    </div>
  )
}

export default TeamSelect

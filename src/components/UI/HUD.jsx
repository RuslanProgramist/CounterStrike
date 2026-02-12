import { motion } from 'framer-motion'
import { useGameStore } from '../../store/gameStore'
import Crosshair from './Crosshair'
import Killfeed from './Killfeed'

const HUD = () => {
  const { player, currentWeapon, weapons, stats } = useGameStore()
  const weapon = weapons[currentWeapon]

  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Top HUD */}
      <div className="absolute top-0 left-0 right-0 p-6">
        <div className="flex justify-between items-start">
          {/* Health & Armor */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="flex gap-4"
          >
            {/* Health */}
            <div className="bg-glass border-2 border-success rounded-lg p-3 min-w-[200px]">
              <div className="flex items-center gap-3">
                <div className="text-3xl">❤️</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-game text-sm text-gray-400">HEALTH</span>
                    <span className="font-mono text-lg font-bold text-white">
                      {player.health}
                    </span>
                  </div>
                  <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${player.health}%` }}
                      className={`h-full rounded-full ${
                        player.health > 60 ? 'bg-success' :
                        player.health > 30 ? 'bg-warning' : 'bg-error'
                      }`}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Armor */}
            <div className="bg-glass border-2 border-info rounded-lg p-3 min-w-[200px]">
              <div className="flex items-center gap-3">
                <div className="text-3xl">🛡️</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-game text-sm text-gray-400">ARMOR</span>
                    <span className="font-mono text-lg font-bold text-white">
                      {player.armor}
                    </span>
                  </div>
                  <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${player.armor}%` }}
                      className="h-full bg-info rounded-full"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Money */}
            <div className="bg-glass border-2 border-warning rounded-lg p-3">
              <div className="flex items-center gap-3">
                <div className="text-3xl">💰</div>
                <div>
                  <span className="font-game text-sm text-gray-400 block">MONEY</span>
                  <span className="font-mono text-xl font-bold text-warning">
                    ${player.money}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Killfeed */}
          <Killfeed />
        </div>
      </div>

      {/* Crosshair */}
      <Crosshair />

      {/* Bottom HUD - Weapon Info */}
      <div className="absolute bottom-0 right-0 p-6">
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="text-right"
        >
          {/* Weapon Name */}
          <div className="bg-glass border-2 border-cs-orange rounded-lg p-4 mb-3 inline-block">
            <h3 className="font-game text-2xl font-bold text-cs-orange glow-text">
              {weapon.name}
            </h3>
          </div>

          {/* Ammo */}
          <div className="bg-glass border-2 border-cs-orange rounded-lg p-4 inline-block">
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-6xl font-bold text-white">
                {weapon.currentAmmo}
              </span>
              <span className="font-mono text-3xl text-gray-500">/</span>
              <span className="font-mono text-3xl text-gray-500">
                {weapon.reserveAmmo}
              </span>
            </div>
          </div>

          {/* Weapon Slots */}
          <div className="flex gap-2 mt-3 justify-end flex-wrap max-w-md">
            {Object.keys(weapons).map((weaponKey, idx) => {
              const wep = weapons[weaponKey]
              return (
                <div
                  key={weaponKey}
                  className={`w-14 h-14 rounded-lg border-2 flex flex-col items-center justify-center font-game text-xs font-bold transition-all ${
                    currentWeapon === weaponKey
                      ? 'bg-cs-orange border-cs-orange text-white scale-110'
                      : 'bg-gray-900 border-gray-700 text-gray-500'
                  }`}
                  title={wep.name}
                >
                  <div className="text-lg">{idx + 1}</div>
                  <div className="text-[10px] opacity-70">{wep.category?.toUpperCase()}</div>
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>

      {/* Stats - Top Right (press Tab) */}
      <div className="absolute top-6 right-6">
        <div className="bg-glass border border-gray-700 rounded-lg p-4 text-right">
          <div className="font-game text-sm space-y-1">
            <div className="flex justify-between gap-6">
              <span className="text-gray-400">Kills:</span>
              <span className="text-success font-bold">{stats.kills}</span>
            </div>
            <div className="flex justify-between gap-6">
              <span className="text-gray-400">Deaths:</span>
              <span className="text-error font-bold">{stats.deaths}</span>
            </div>
            <div className="flex justify-between gap-6">
              <span className="text-gray-400">K/D:</span>
              <span className="text-warning font-bold">
                {stats.deaths === 0 ? stats.kills : (stats.kills / stats.deaths).toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Controls Hint */}
      <div className="absolute bottom-6 left-6">
        <div className="bg-glass border border-gray-700 rounded-lg p-3">
          <div className="font-game text-xs text-gray-400 space-y-1">
            <div><kbd className="kbd kbd-xs">WASD</kbd> Movement</div>
            <div><kbd className="kbd kbd-xs">R</kbd> Reload</div>
            <div><kbd className="kbd kbd-xs">ESC</kbd> Pause</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HUD

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useGameStore } from '../../store/gameStore'

const SettingsMenu = ({ onBack }) => {
  const { settings, updateSettings } = useGameStore()
  const [localSettings, setLocalSettings] = useState(settings)

  const handleSave = () => {
    updateSettings(localSettings)
    onBack()
  }

  return (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-cs-dark to-cs-darker">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-glass border-2 border-cs-orange rounded-2xl p-8 w-full max-w-2xl shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-game text-4xl font-bold text-cs-orange glow-text">
            НАСТРОЙКИ
          </h2>
          <button onClick={onBack} className="btn btn-ghost btn-circle">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-6">
          {/* Mouse Sensitivity */}
          <div className="form-control">
            <label className="label">
              <span className="label-text text-lg font-game text-white">
                Чувствительность мыши
              </span>
              <span className="label-text-alt text-lg font-mono text-cs-orange">
                {localSettings.mouseSensitivity}
              </span>
            </label>
            <input
              type="range"
              min="1"
              max="10"
              value={localSettings.mouseSensitivity}
              onChange={(e) => setLocalSettings({ ...localSettings, mouseSensitivity: Number(e.target.value) })}
              className="range range-primary"
            />
            <div className="w-full flex justify-between text-xs px-2 mt-2">
              <span className="text-gray-500">Низкая</span>
              <span className="text-gray-500">Средняя</span>
              <span className="text-gray-500">Высокая</span>
            </div>
          </div>

          {/* Sound Volume */}
          <div className="form-control">
            <label className="label">
              <span className="label-text text-lg font-game text-white">
                Громкость звука
              </span>
              <span className="label-text-alt text-lg font-mono text-cs-orange">
                {Math.round(localSettings.soundVolume * 100)}%
              </span>
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={localSettings.soundVolume * 100}
              onChange={(e) => setLocalSettings({ ...localSettings, soundVolume: Number(e.target.value) / 100 })}
              className="range range-secondary"
            />
          </div>

          {/* Graphics Quality */}
          <div className="form-control">
            <label className="label">
              <span className="label-text text-lg font-game text-white">
                Качество графики
              </span>
            </label>
            <select
              value={localSettings.graphicsQuality}
              onChange={(e) => setLocalSettings({ ...localSettings, graphicsQuality: e.target.value })}
              className="select select-bordered select-primary w-full font-game text-lg"
            >
              <option value="low">Низкое</option>
              <option value="medium">Среднее</option>
              <option value="high">Высокое</option>
              <option value="ultra">Ультра</option>
            </select>
          </div>

          {/* FOV */}
          <div className="form-control">
            <label className="label">
              <span className="label-text text-lg font-game text-white">
                Поле зрения (FOV)
              </span>
              <span className="label-text-alt text-lg font-mono text-cs-orange">
                {localSettings.fov}°
              </span>
            </label>
            <input
              type="range"
              min="60"
              max="120"
              value={localSettings.fov}
              onChange={(e) => setLocalSettings({ ...localSettings, fov: Number(e.target.value) })}
              className="range range-accent"
            />
          </div>

          {/* Show FPS */}
          <div className="form-control">
            <label className="label cursor-pointer justify-start gap-4">
              <input
                type="checkbox"
                checked={localSettings.showFPS}
                onChange={(e) => setLocalSettings({ ...localSettings, showFPS: e.target.checked })}
                className="checkbox checkbox-primary"
              />
              <span className="label-text text-lg font-game text-white">
                Показывать FPS
              </span>
            </label>
          </div>

          {/* Divider */}
          <div className="divider"></div>

          {/* Buttons */}
          <div className="flex gap-4 justify-end">
            <button
              onClick={onBack}
              className="btn btn-outline btn-error font-game"
            >
              Отмена
            </button>
            <button
              onClick={handleSave}
              className="btn btn-primary font-game"
            >
              Сохранить
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default SettingsMenu

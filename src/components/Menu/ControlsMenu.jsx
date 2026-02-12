import { motion } from 'framer-motion'

const ControlsMenu = ({ onBack }) => {
  const controls = [
    { category: 'Движение', items: [
      { keys: 'W, A, S, D', action: 'Передвижение' },
      { keys: 'Shift', action: 'Бег' },
      { keys: 'Ctrl', action: 'Присесть' },
      { keys: 'Пробел', action: 'Прыжок' },
    ]},
    { category: 'Бой', items: [
      { keys: 'Мышь', action: 'Обзор' },
      { keys: 'ЛКМ', action: 'Выстрел' },
      { keys: 'ПКМ', action: 'Прицел' },
      { keys: 'R', action: 'Перезарядка' },
      { keys: '1, 2, 3, 4', action: 'Смена оружия' },
      { keys: 'Колесико', action: 'Смена оружия' },
    ]},
    { category: 'Интерфейс', items: [
      { keys: 'Tab', action: 'Счет (удерживать)' },
      { keys: 'Esc', action: 'Пауза' },
      { keys: 'B', action: 'Меню покупки' },
      { keys: 'E', action: 'Использовать' },
    ]},
  ]

  return (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-cs-dark to-cs-darker">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-glass border-2 border-cs-blue rounded-2xl p-8 w-full max-w-4xl shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-game text-4xl font-bold text-cs-blue glow-text">
            УПРАВЛЕНИЕ
          </h2>
          <button onClick={onBack} className="btn btn-ghost btn-circle">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Controls List */}
        <div className="space-y-8">
          {controls.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: idx * 0.1 }}
            >
              <h3 className="font-game text-2xl text-cs-orange mb-4 flex items-center gap-2">
                <div className="w-2 h-2 bg-cs-orange rounded-full animate-pulse"></div>
                {category.category}
              </h3>
              <div className="grid gap-3">
                {category.items.map((item, itemIdx) => (
                  <div
                    key={itemIdx}
                    className="flex items-center justify-between bg-base-100 bg-opacity-30 p-4 rounded-lg border border-gray-700 hover:border-cs-blue transition-colors"
                  >
                    <span className="font-game text-lg text-white">
                      {item.action}
                    </span>
                    <kbd className="kbd kbd-lg bg-cs-orange text-white font-mono font-bold px-4 shadow-lg">
                      {item.keys}
                    </kbd>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Info */}
        <div className="mt-8 p-4 bg-info bg-opacity-20 border border-info rounded-lg">
          <div className="flex items-start gap-3">
            <svg className="w-6 h-6 text-info flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div className="text-sm text-gray-300">
              <p className="font-semibold mb-1">Совет:</p>
              <p>Кликните на экран игры для блокировки курсора. Нажмите ESC для выхода из режима блокировки.</p>
            </div>
          </div>
        </div>

        {/* Back Button */}
        <div className="mt-8 flex justify-center">
          <button
            onClick={onBack}
            className="btn btn-primary btn-wide font-game text-lg"
          >
            Назад в меню
          </button>
        </div>
      </motion.div>
    </div>
  )
}

export default ControlsMenu

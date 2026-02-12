import { useGameStore } from '../../store/gameStore'

const BuyMenu = ({ onClose }) => {
  const { player, switchWeapon, setPlayerMoney } = useGameStore()

  const weapons = [
    { id: 'ak47', name: 'AK-47', price: 2700, damage: 35, team: 't' },
    { id: 'm4a4', name: 'M4A4', price: 3100, damage: 32, team: 'ct' },
    { id: 'awp', name: 'AWP', price: 4750, damage: 100, team: 'both' },
    { id: 'deagle', name: 'Desert Eagle', price: 700, damage: 50, team: 'both' },
  ]

  const handleBuy = (weapon) => {
    if (player.money >= weapon.price) {
      setPlayerMoney(player.money - weapon.price)
      switchWeapon(weapon.id)
      onClose()
    }
  }

  const canBuy = (weapon) => {
    if (weapon.team !== 'both' && weapon.team !== player.team) return false
    return player.money >= weapon.price
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-90 z-50">
      <div className="bg-gray-900 rounded-lg p-8 max-w-4xl w-full">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-3xl font-bold text-white">МАГАЗИН ОРУЖИЯ</h2>
            <p className="text-green-400 text-xl mt-2">Деньги: ${player.money}</p>
          </div>
          <button onClick={onClose} className="text-white text-3xl hover:text-red-500">✕</button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {weapons.map((weapon) => {
            const available = canBuy(weapon)
            return (
              <button
                key={weapon.id}
                onClick={() => available && handleBuy(weapon)}
                disabled={!available}
                className={`
                  bg-gray-800 rounded-lg p-6 text-left transition-all
                  ${available ? 'hover:bg-gray-700 cursor-pointer' : 'opacity-50 cursor-not-allowed'}
                `}
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-2xl font-bold text-white">{weapon.name}</h3>
                  <span className={`text-xl font-bold ${player.money >= weapon.price ? 'text-green-400' : 'text-red-400'}`}>
                    ${weapon.price}
                  </span>
                </div>
                <div className="flex gap-4 text-gray-400">
                  <span>Урон: {weapon.damage}</span>
                  {weapon.team !== 'both' && (
                    <span className="uppercase">{weapon.team}</span>
                  )}
                </div>
                {!available && weapon.team !== 'both' && weapon.team !== player.team && (
                  <p className="text-red-500 text-sm mt-2">Только для команды {weapon.team.toUpperCase()}</p>
                )}
              </button>
            )
          })}
        </div>

        <div className="mt-6 p-4 bg-gray-800 rounded-lg">
          <p className="text-gray-400 text-sm">
            <span className="text-yellow-400 font-bold">Подсказка:</span> Нажмите B для открытия магазина • ESC для закрытия
          </p>
        </div>
      </div>
    </div>
  )
}

export default BuyMenu

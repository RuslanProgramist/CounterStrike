import { create } from 'zustand'

export const useGameStore = create((set, get) => ({
  // Игрок
  player: {
    health: 100,
    maxHealth: 100,
    armor: 100,
    maxArmor: 100,
    money: 800,
    position: [0, 1.6, 0],
    rotation: [0, 0, 0],
    team: null, // 'ct' or 't'
  },

  // Оружие
  currentWeapon: 'ak47',
  isScoped: false, // Для AWP прицела
  weapons: {
    // Rifles
    ak47: {
      name: 'AK-47',
      damage: 35,
      fireRate: 600,
      magSize: 30,
      currentAmmo: 30,
      reserveAmmo: 90,
      reloadTime: 2.5,
      category: 'rifle',
    },
    m4a4: {
      name: 'M4A4',
      damage: 32,
      fireRate: 666,
      magSize: 30,
      currentAmmo: 30,
      reserveAmmo: 90,
      reloadTime: 2.2,
      category: 'rifle',
    },
    // Sniper Rifles
    awp: {
      name: 'AWP',
      damage: 100,
      fireRate: 41,
      magSize: 10,
      currentAmmo: 10,
      reserveAmmo: 30,
      reloadTime: 3.5,
      category: 'sniper',
    },
    // SMGs
    mp9: {
      name: 'MP9',
      damage: 26,
      fireRate: 857,
      magSize: 30,
      currentAmmo: 30,
      reserveAmmo: 120,
      reloadTime: 2.1,
      category: 'smg',
    },
    // Pistols
    deagle: {
      name: 'Desert Eagle',
      damage: 53,
      fireRate: 267,
      magSize: 7,
      currentAmmo: 7,
      reserveAmmo: 35,
      reloadTime: 2.2,
      category: 'pistol',
    },
    glock: {
      name: 'Glock-18',
      damage: 28,
      fireRate: 400,
      magSize: 20,
      currentAmmo: 20,
      reserveAmmo: 120,
      reloadTime: 2.2,
      category: 'pistol',
    },
    usp: {
      name: 'USP-S',
      damage: 35,
      fireRate: 352,
      magSize: 12,
      currentAmmo: 12,
      reserveAmmo: 24,
      reloadTime: 2.2,
      category: 'pistol',
    },
  },

  // Статистика
  stats: {
    kills: 0,
    deaths: 0,
    headshots: 0,
    accuracy: 0,
    ctScore: 0,
    tScore: 0,
  },

  // Настройки
  settings: {
    mouseSensitivity: 5,
    soundVolume: 0.7,
    graphicsQuality: 'high',
    fov: 90,
    showFPS: false,
  },

  // Действия
  setPlayerTeam: (team) => set((state) => ({
    player: { ...state.player, team }
  })),

  setPlayerHealth: (health) => set((state) => ({
    player: { ...state.player, health: Math.max(0, Math.min(state.player.maxHealth, health)) }
  })),

  setPlayerArmor: (armor) => set((state) => ({
    player: { ...state.player, armor: Math.max(0, Math.min(state.player.maxArmor, armor)) }
  })),

  setPlayerMoney: (money) => set((state) => ({
    player: { ...state.player, money }
  })),

  takeDamage: (amount) => set((state) => {
    let damage = amount
    let newArmor = state.player.armor

    if (newArmor > 0) {
      const armorAbsorb = Math.min(newArmor, damage * 0.5)
      newArmor -= armorAbsorb
      damage -= armorAbsorb
    }

    const newHealth = Math.max(0, state.player.health - damage)

    return {
      player: {
        ...state.player,
        health: newHealth,
        armor: newArmor,
      }
    }
  }),

  switchWeapon: (weaponKey) => set({ currentWeapon: weaponKey }),

  toggleScope: () => set((state) => ({
    isScoped: state.currentWeapon === 'awp' ? !state.isScoped : false
  })),

  shoot: () => set((state) => {
    const weapon = state.weapons[state.currentWeapon]
    if (weapon.currentAmmo <= 0) return state

    return {
      weapons: {
        ...state.weapons,
        [state.currentWeapon]: {
          ...weapon,
          currentAmmo: weapon.currentAmmo - 1,
        }
      }
    }
  }),

  reload: () => set((state) => {
    const weapon = state.weapons[state.currentWeapon]
    if (weapon.currentAmmo === weapon.magSize || weapon.reserveAmmo === 0) return state

    const needed = weapon.magSize - weapon.currentAmmo
    const toReload = Math.min(needed, weapon.reserveAmmo)

    return {
      weapons: {
        ...state.weapons,
        [state.currentWeapon]: {
          ...weapon,
          currentAmmo: weapon.currentAmmo + toReload,
          reserveAmmo: weapon.reserveAmmo - toReload,
        }
      }
    }
  }),

  addKill: (isHeadshot = false) => set((state) => ({
    stats: {
      ...state.stats,
      kills: state.stats.kills + 1,
      headshots: isHeadshot ? state.stats.headshots + 1 : state.stats.headshots,
    },
    player: {
      ...state.player,
      money: state.player.money + (isHeadshot ? 300 : 200),
    }
  })),

  addDeath: () => set((state) => ({
    stats: {
      ...state.stats,
      deaths: state.stats.deaths + 1,
    }
  })),

  updateSettings: (newSettings) => set((state) => ({
    settings: { ...state.settings, ...newSettings }
  })),

  resetPlayer: () => set((state) => ({
    player: {
      ...state.player,
      health: state.player.maxHealth,
      armor: 0,
    }
  })),

  resetGame: () => set({
    player: {
      health: 100,
      maxHealth: 100,
      armor: 100,
      maxArmor: 100,
      money: 800,
      position: [0, 1.6, 0],
      rotation: [0, 0, 0],
      team: null,
    },
    stats: {
      kills: 0,
      deaths: 0,
      headshots: 0,
      accuracy: 0,
      ctScore: 0,
      tScore: 0,
    },
  }),
}))

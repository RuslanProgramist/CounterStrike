import { useGameStore } from '../../store/gameStore'

const AWPScope = () => {
  const { currentWeapon, isScoped } = useGameStore()
  
  if (currentWeapon !== 'awp' || !isScoped) return null
  
  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {/* Black overlay with vignette */}
      <div className="absolute inset-0 bg-black">
        {/* Radial gradient for edge darkening */}
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(circle at center, transparent 0%, transparent 20%, black 50%)'
        }} />
        
        {/* Clear center circle - scope view */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="relative" style={{ width: '384px', height: '384px' }}>
            {/* Main scope circle */}
            <div className="absolute inset-0 rounded-full border-4 border-white bg-transparent shadow-2xl">
              {/* Lens effect - subtle gradient */}
              <div className="absolute inset-0 rounded-full" style={{
                background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.1) 0%, transparent 50%)'
              }} />
              
              {/* Vertical crosshair */}
              <div className="absolute top-0 left-1/2 w-1 h-full bg-black transform -translate-x-1/2 shadow-lg" />
              
              {/* Horizontal crosshair */}
              <div className="absolute left-0 top-1/2 w-full h-1 bg-black transform -translate-y-1/2 shadow-lg" />
              
              {/* Distance markers - Vertical */}
              <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 flex flex-col items-center">
                <div className="w-6 h-1 bg-black" />
                <div className="w-1 h-3 bg-black" />
              </div>
              <div className="absolute top-3/4 left-1/2 transform -translate-x-1/2 flex flex-col items-center">
                <div className="w-1 h-3 bg-black" />
                <div className="w-6 h-1 bg-black" />
              </div>
              
              {/* Distance markers - Horizontal */}
              <div className="absolute left-1/4 top-1/2 transform -translate-y-1/2 flex items-center">
                <div className="h-6 w-1 bg-black" />
                <div className="h-1 w-3 bg-black" />
              </div>
              <div className="absolute left-3/4 top-1/2 transform -translate-y-1/2 flex items-center">
                <div className="h-1 w-3 bg-black" />
                <div className="h-6 w-1 bg-black" />
              </div>
              
              {/* Intermediate tick marks */}
              {[...Array(8)].map((_, i) => {
                const angle = (i * 45) * Math.PI / 180
                const radius = 170
                const x = Math.cos(angle) * radius
                const y = Math.sin(angle) * radius
                return (
                  <div 
                    key={i}
                    className="absolute w-3 h-0.5 bg-black"
                    style={{
                      left: `calc(50% + ${x}px)`,
                      top: `calc(50% + ${y}px)`,
                      transform: `translate(-50%, -50%) rotate(${i * 45}deg)`
                    }}
                  />
                )
              })}
              
              {/* Center red dot */}
              <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-red-600 rounded-full transform -translate-x-1/2 -translate-y-1/2 shadow-lg" style={{
                boxShadow: '0 0 8px rgba(255,0,0,0.8)'
              }} />
              
              {/* Inner circle for reference */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="w-48 h-48 rounded-full border border-black opacity-30" />
              </div>
            </div>
          </div>
        </div>
        
        {/* Scope info HUD */}
        <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2">
          <div className="bg-black bg-opacity-90 border border-white px-6 py-3 rounded-lg shadow-2xl">
            <div className="flex items-center gap-4">
              <div className="text-white font-mono text-lg font-bold">AWP</div>
              <div className="w-px h-6 bg-white opacity-50" />
              <div className="text-green-400 font-mono text-sm">8x ZOOM</div>
              <div className="w-px h-6 bg-white opacity-50" />
              <div className="text-yellow-400 font-mono text-sm">RMB to unscope</div>
            </div>
          </div>
        </div>
        
        {/* Scope brand watermark */}
        <div className="absolute top-12 left-1/2 transform -translate-x-1/2 text-white opacity-40 font-mono text-xs">
          SCHMIDT & BENDER 8x SCOPE
        </div>
      </div>
    </div>
  )
}

export default AWPScope

import { motion } from 'framer-motion'

const Crosshair = () => {
  return (
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="relative w-10 h-10"
      >
        {/* Top */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-0.5 h-3 bg-success shadow-lg shadow-success/50" />
        
        {/* Bottom */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0.5 h-3 bg-success shadow-lg shadow-success/50" />
        
        {/* Left */}
        <div className="absolute left-0 top-1/2 transform -translate-y-1/2 h-0.5 w-3 bg-success shadow-lg shadow-success/50" />
        
        {/* Right */}
        <div className="absolute right-0 top-1/2 transform -translate-y-1/2 h-0.5 w-3 bg-success shadow-lg shadow-success/50" />
        
        {/* Center dot */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-success rounded-full shadow-lg shadow-success/50" />
      </motion.div>
    </div>
  )
}

export default Crosshair

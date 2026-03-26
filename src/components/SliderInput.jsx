import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function SliderInput({ config, onSubmit, disabled }) {
  const { min, max, step, unit, icon } = config
  const mid = Math.round((min + max) / 2 / step) * step
  const [value, setValue] = useState(mid)
  const [submitted, setSubmitted] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const trackRef = useRef(null)

  const progress = ((value - min) / (max - min)) * 100

  const handleTrackInteraction = (clientX) => {
    if (!trackRef.current || submitted) return
    const rect = trackRef.current.getBoundingClientRect()
    const pct = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width))
    const raw = min + pct * (max - min)
    const snapped = Math.round(raw / step) * step
    setValue(Math.max(min, Math.min(max, snapped)))
  }

  const handleMouseDown = (e) => {
    setIsDragging(true)
    handleTrackInteraction(e.clientX)
    const handleMouseMove = (e) => handleTrackInteraction(e.clientX)
    const handleMouseUp = () => {
      setIsDragging(false)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)
  }

  const handleTouchStart = (e) => {
    setIsDragging(true)
    handleTrackInteraction(e.touches[0].clientX)
  }

  const handleTouchMove = (e) => {
    handleTrackInteraction(e.touches[0].clientX)
  }

  const handleTouchEnd = () => {
    setIsDragging(false)
  }

  const handleSubmit = () => {
    if (submitted) return
    setSubmitted(true)
    onSubmit(String(value))
  }

  const totalSteps = (max - min) / step
  const labelInterval = Math.max(1, Math.ceil(totalSteps / 5))

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, type: 'spring' }}
      style={{
        background: 'white',
        borderRadius: 20,
        padding: '20px 16px',
        boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
      }}
    >
      {/* Value display */}
      <div style={{ textAlign: 'center', marginBottom: 20 }}>
        <motion.div
          style={{ fontSize: 32, marginBottom: 2 }}
          key={value}
          animate={{ scale: [1, 1.15, 1], rotate: [0, -5, 5, 0] }}
          transition={{ duration: 0.3 }}
        >
          {icon}
        </motion.div>
        <AnimatePresence mode="wait">
          <motion.div
            key={value}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.12 }}
            style={{
              fontSize: 44,
              fontWeight: 900,
              background: 'linear-gradient(135deg, #FF8C42, #FF6B8A)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              lineHeight: 1.1,
            }}
          >
            {unit === '₹' || unit === '%' ? `${value}${unit}` : `${value}${unit}`}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slider track */}
      <div
        ref={trackRef}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{
          position: 'relative',
          height: 44,
          cursor: submitted ? 'default' : 'pointer',
          touchAction: 'none',
          marginBottom: 8,
        }}
      >
        {/* Track background */}
        <div style={{
          position: 'absolute',
          top: 16,
          left: 0,
          right: 0,
          height: 12,
          borderRadius: 6,
          background: '#F0F0F0',
        }} />

        {/* Track fill */}
        <motion.div
          style={{
            position: 'absolute',
            top: 16,
            left: 0,
            height: 12,
            borderRadius: 6,
            background: 'linear-gradient(90deg, #FFD93D, #FF8C42, #FF6B8A)',
          }}
          animate={{ width: `${progress}%` }}
          transition={{ type: 'spring', stiffness: 400, damping: 35 }}
        />

        {/* Thumb */}
        <motion.div
          style={{
            position: 'absolute',
            top: 6,
            width: 32,
            height: 32,
            borderRadius: 16,
            background: 'white',
            boxShadow: isDragging
              ? '0 4px 20px rgba(255,140,66,0.5)'
              : '0 2px 10px rgba(0,0,0,0.15)',
            border: '3px solid #FF8C42',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 14,
          }}
          animate={{
            left: `calc(${progress}% - 16px)`,
            scale: isDragging ? 1.2 : 1,
          }}
          transition={{ type: 'spring', stiffness: 400, damping: 35 }}
        >
          {isDragging ? '🔥' : ''}
        </motion.div>
      </div>

      {/* Scale labels */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        padding: '0 4px',
        marginBottom: 16,
      }}>
        {Array.from({ length: Math.min(6, totalSteps + 1) }, (_, i) => {
          const idx = i * labelInterval
          const val = min + idx * step
          if (val > max) return null
          return (
            <span
              key={i}
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: '#BBB',
              }}
            >
              {val}
            </span>
          )
        })}
        <span style={{ fontSize: 11, fontWeight: 600, color: '#BBB' }}>
          {max}
        </span>
      </div>

      {/* Submit button */}
      <motion.button
        whileHover={!submitted ? { scale: 1.03 } : {}}
        whileTap={!submitted ? { scale: 0.97 } : {}}
        onClick={handleSubmit}
        disabled={submitted}
        style={{
          width: '100%',
          padding: '14px 20px',
          borderRadius: 14,
          border: 'none',
          background: submitted
            ? '#E8F5E9'
            : 'linear-gradient(135deg, #FF8C42 0%, #FF6B8A 100%)',
          color: submitted ? '#6BCB77' : '#FFF',
          fontSize: 16,
          fontWeight: 800,
          cursor: submitted ? 'default' : 'pointer',
          boxShadow: submitted ? 'none' : '0 4px 15px rgba(255,140,66,0.3)',
        }}
      >
        {submitted ? '✓ Submitted!' : 'Lock it in! 🔒'}
      </motion.button>
    </motion.div>
  )
}

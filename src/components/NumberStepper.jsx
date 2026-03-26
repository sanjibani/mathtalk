import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function NumberStepper({ config, onSubmit, disabled }) {
  const { min, max, step, unit, icon } = config
  const mid = Math.round((min + max) / 2 / step) * step
  const [value, setValue] = useState(mid)
  const [submitted, setSubmitted] = useState(false)

  const increment = () => {
    if (value + step <= max) setValue(v => v + step)
  }

  const decrement = () => {
    if (value - step >= min) setValue(v => v - step)
  }

  const handleSubmit = () => {
    if (disabled || submitted) return
    setSubmitted(true)
    onSubmit(String(value))
  }

  const progress = ((value - min) / (max - min)) * 100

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
      <div style={{
        textAlign: 'center',
        marginBottom: 16,
      }}>
        <motion.div
          style={{ fontSize: 36, marginBottom: 4 }}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 0.3 }}
          key={value}
        >
          {icon}
        </motion.div>
        <AnimatePresence mode="wait">
          <motion.div
            key={value}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.15 }}
            style={{
              fontSize: 40,
              fontWeight: 900,
              background: 'linear-gradient(135deg, #FF8C42, #FF6B8A)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            {unit === '₹' ? `₹${value}` : `${value}${unit}`}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Stepper controls */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        marginBottom: 16,
      }}>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.85 }}
          onClick={decrement}
          disabled={value <= min || submitted}
          style={{
            width: 48,
            height: 48,
            borderRadius: 14,
            border: 'none',
            background: value <= min ? '#F0F0F0' : '#FFF3E0',
            fontSize: 24,
            fontWeight: 800,
            color: value <= min ? '#CCC' : '#FF8C42',
            cursor: value <= min ? 'default' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          −
        </motion.button>

        {/* Progress bar */}
        <div style={{
          flex: 1,
          height: 10,
          borderRadius: 5,
          background: '#F0F0F0',
          overflow: 'hidden',
          position: 'relative',
        }}>
          <motion.div
            style={{
              height: '100%',
              borderRadius: 5,
              background: 'linear-gradient(90deg, #FFD93D, #FF8C42, #FF6B8A)',
            }}
            animate={{ width: `${progress}%` }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          />
          {/* Tick marks */}
          {Array.from({ length: Math.min(11, (max - min) / step + 1) }, (_, i) => {
            const tickStep = Math.max(1, Math.floor((max - min) / step / 10))
            if (i % tickStep !== 0 && i !== (max - min) / step) return null
            const pct = (i * step / (max - min)) * 100
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: `${pct}%`,
                  top: 0,
                  width: 1.5,
                  height: '100%',
                  background: 'rgba(0,0,0,0.08)',
                }}
              />
            )
          })}
        </div>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.85 }}
          onClick={increment}
          disabled={value >= max || submitted}
          style={{
            width: 48,
            height: 48,
            borderRadius: 14,
            border: 'none',
            background: value >= max ? '#F0F0F0' : '#E8F5E9',
            fontSize: 24,
            fontWeight: 800,
            color: value >= max ? '#CCC' : '#6BCB77',
            cursor: value >= max ? 'default' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          +
        </motion.button>
      </div>

      {/* Submit button */}
      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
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
          boxShadow: submitted
            ? 'none'
            : '0 4px 15px rgba(255,140,66,0.3)',
        }}
      >
        {submitted ? '✓ Submitted!' : 'Lock it in! 🔒'}
      </motion.button>
    </motion.div>
  )
}

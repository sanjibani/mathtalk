import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function HintButton({ hints, onUseHint }) {
  const [hintLevel, setHintLevel] = useState(0)
  const [showHint, setShowHint] = useState(false)

  if (!hints || hints.length === 0) return null

  const handleHint = () => {
    if (!showHint) {
      setShowHint(true)
      if (onUseHint) onUseHint()
    } else if (hintLevel < hints.length - 1) {
      setHintLevel(prev => prev + 1)
    }
  }

  const hintColors = ['#FFD93D', '#FF8C42', '#6BCB77']

  return (
    <div style={{ marginBottom: 8 }}>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleHint}
        style={{
          padding: '8px 16px',
          borderRadius: 20,
          border: '2px dashed ' + hintColors[hintLevel],
          background: 'transparent',
          color: '#666',
          fontSize: 14,
          fontWeight: 600,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: 6,
        }}
      >
        💡 {!showHint ? 'Need a hint?' : hintLevel < hints.length - 1 ? 'More help?' : 'Full answer'}
        <span style={{ fontSize: 11, opacity: 0.6 }}>
          ({hintLevel + 1}/{hints.length})
        </span>
      </motion.button>

      <AnimatePresence>
        {showHint && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              marginTop: 8,
              padding: '12px 16px',
              borderRadius: 16,
              background: hintColors[hintLevel] + '22',
              border: '1px solid ' + hintColors[hintLevel] + '44',
              fontSize: 14,
              color: '#555',
              lineHeight: 1.5,
            }}
          >
            💡 {hints[hintLevel]}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

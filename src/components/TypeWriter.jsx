import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function TypeWriter({ text, speed = 25, onComplete, motuSize = 44 }) {
  const [displayedText, setDisplayedText] = useState('')
  const [isComplete, setIsComplete] = useState(false)
  const [showCursor, setShowCursor] = useState(true)

  useEffect(() => {
    setDisplayedText('')
    setIsComplete(false)
    setShowCursor(true)
    let i = 0
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayedText(text.slice(0, i + 1))
        i++
      } else {
        clearInterval(interval)
        setIsComplete(true)
        setShowCursor(false)
        if (onComplete) onComplete()
      }
    }, speed)

    return () => clearInterval(interval)
  }, [text, speed])

  // Allow tapping to skip
  const handleSkip = () => {
    if (!isComplete) {
      setDisplayedText(text)
      setIsComplete(true)
      setShowCursor(false)
      if (onComplete) onComplete()
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      onClick={handleSkip}
      style={{
        background: 'white',
        borderRadius: 20,
        padding: '18px 20px',
        boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
        cursor: isComplete ? 'default' : 'pointer',
        position: 'relative',
      }}
    >
      {/* Motu avatar */}
      <div style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 12,
      }}>
        <motion.div
          style={{
            width: motuSize,
            height: motuSize,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #FFD93D, #FFB800)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: motuSize * 0.55,
            flexShrink: 0,
            boxShadow: '0 3px 12px rgba(255,217,61,0.4)',
          }}
          animate={!isComplete ? { scale: [1, 1.05, 1] } : {}}
          transition={{ duration: 0.8, repeat: Infinity }}
        >
          🍋
        </motion.div>
        <div style={{ flex: 1 }}>
          <div style={{
            fontSize: 13,
            fontWeight: 800,
            color: '#FFB800',
            marginBottom: 4,
            textTransform: 'uppercase',
            letterSpacing: 0.5,
          }}>
            Motu
          </div>
          <div style={{
            fontSize: 16,
            lineHeight: 1.6,
            color: '#2D2D2D',
            fontWeight: 500,
            whiteSpace: 'pre-line',
          }}>
            {displayedText}
            {showCursor && (
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                style={{ color: '#FFB800', fontWeight: 800 }}
              >
                |
              </motion.span>
            )}
          </div>
        </div>
      </div>

      {/* Tap to skip hint */}
      {!isComplete && displayedText.length > 20 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 1 }}
          style={{
            position: 'absolute',
            bottom: 6,
            right: 12,
            fontSize: 10,
            color: '#BBB',
            fontWeight: 600,
          }}
        >
          tap to skip
        </motion.div>
      )}
    </motion.div>
  )
}

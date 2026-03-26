import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function DragAddPuzzle({ items, onSubmit, disabled }) {
  const [added, setAdded] = useState([])
  const [total, setTotal] = useState(0)
  const [submitted, setSubmitted] = useState(false)

  const handleTapItem = (item, index) => {
    if (disabled || submitted || added.includes(index)) return
    const newAdded = [...added, index]
    const newTotal = total + item.value
    setAdded(newAdded)
    setTotal(newTotal)

    // Auto submit when all items are added
    if (newAdded.length === items.length) {
      setTimeout(() => {
        setSubmitted(true)
        onSubmit(String(newTotal))
      }, 600)
    }
  }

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
      {/* Running total */}
      <div style={{
        textAlign: 'center',
        marginBottom: 16,
        padding: '12px 0',
        background: '#FAFAFA',
        borderRadius: 16,
      }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: '#999', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>
          Running Total
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={total}
            initial={{ opacity: 0, scale: 1.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 300 }}
            style={{
              fontSize: 36,
              fontWeight: 900,
              background: total > 0
                ? 'linear-gradient(135deg, #6BCB77, #4D96FF)'
                : '#DDD',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            ₹{total}
          </motion.div>
        </AnimatePresence>
        {added.length > 0 && added.length < items.length && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ fontSize: 12, color: '#999', marginTop: 4 }}
          >
            Tap the next item to add it!
          </motion.div>
        )}
      </div>

      {/* Items to add */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {items.map((item, i) => {
          const isAdded = added.includes(i)
          const isNext = !isAdded && (added.length === 0 || added.length === i)

          return (
            <motion.button
              key={i}
              initial={{ opacity: 0, x: -30 }}
              animate={{
                opacity: 1,
                x: 0,
                scale: isAdded ? 0.95 : isNext ? 1.02 : 1,
              }}
              transition={{
                opacity: { delay: i * 0.1 },
                x: { delay: i * 0.1, type: 'spring' },
              }}
              whileHover={!isAdded && !submitted ? { scale: 1.03 } : {}}
              whileTap={!isAdded && !submitted ? { scale: 0.97 } : {}}
              onClick={() => handleTapItem(item, i)}
              disabled={isAdded || submitted}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '14px 16px',
                borderRadius: 16,
                border: `2px solid ${isAdded ? item.color + '60' : isNext ? item.color : '#F0F0F0'}`,
                background: isAdded ? item.color + '15' : 'white',
                cursor: isAdded || submitted ? 'default' : 'pointer',
                opacity: isAdded ? 0.7 : 1,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <span style={{ fontSize: 28 }}>{item.icon}</span>
              <div style={{ flex: 1, textAlign: 'left' }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: '#444' }}>
                  {item.label}
                </div>
                <div style={{ fontSize: 18, fontWeight: 800, color: item.color }}>
                  ₹{item.value}
                </div>
              </div>

              {isAdded ? (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    background: item.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: 14,
                    fontWeight: 800,
                  }}
                >
                  ✓
                </motion.div>
              ) : isNext ? (
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  style={{ fontSize: 20, color: item.color }}
                >
                  +
                </motion.div>
              ) : null}

              {/* Added flash effect */}
              {isAdded && (
                <motion.div
                  initial={{ opacity: 0.5, scale: 0 }}
                  animate={{ opacity: 0, scale: 3 }}
                  transition={{ duration: 0.6 }}
                  style={{
                    position: 'absolute',
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    background: item.color,
                    left: '50%',
                    top: '50%',
                    transform: 'translate(-50%, -50%)',
                    pointerEvents: 'none',
                  }}
                />
              )}
            </motion.button>
          )
        })}
      </div>

      {/* Equation display */}
      {added.length > 0 && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          style={{
            marginTop: 12,
            padding: '10px 16px',
            borderRadius: 12,
            background: '#F8F6F0',
            textAlign: 'center',
            fontSize: 16,
            fontWeight: 700,
            color: '#666',
          }}
        >
          {added.map((idx, i) => (
            <span key={idx}>
              {i > 0 && ' + '}
              <span style={{ color: items[idx].color }}>₹{items[idx].value}</span>
            </span>
          ))}
          {added.length === items.length && (
            <span> = <span style={{ color: '#2D2D2D' }}>₹{total}</span></span>
          )}
        </motion.div>
      )}
    </motion.div>
  )
}

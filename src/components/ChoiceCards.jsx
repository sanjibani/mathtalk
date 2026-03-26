import { useState } from 'react'
import { motion } from 'framer-motion'

export default function ChoiceCards({ choices, onSelect, disabled }) {
  const [selected, setSelected] = useState(null)
  const [shaking, setShaking] = useState(null)

  const handleSelect = (choice, index) => {
    if (disabled || selected !== null) return
    setSelected(index)

    // Small delay before submitting for visual feedback
    setTimeout(() => {
      onSelect(choice.value)
    }, 400)
  }

  const handleWrong = (index) => {
    setShaking(index)
    setTimeout(() => {
      setShaking(null)
      setSelected(null)
    }, 600)
  }

  const colors = [
    { bg: '#FFF3E0', border: '#FF8C42', text: '#E65100' },
    { bg: '#E8F5E9', border: '#6BCB77', text: '#2E7D32' },
    { bg: '#E3F2FD', border: '#4D96FF', text: '#1565C0' },
    { bg: '#F3E5F5', border: '#9B59B6', text: '#6A1B9A' },
  ]

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: choices.length <= 3 ? '1fr' : '1fr 1fr',
      gap: 10,
      padding: '4px 0',
    }}>
      {choices.map((choice, i) => {
        const color = colors[i % colors.length]
        const isSelected = selected === i
        const isShaking = shaking === i

        return (
          <motion.button
            key={i}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: isSelected ? 1.05 : 1,
              x: isShaking ? [0, -8, 8, -8, 8, 0] : 0,
            }}
            transition={{
              opacity: { delay: i * 0.08, duration: 0.3 },
              y: { delay: i * 0.08, duration: 0.3, type: 'spring' },
              scale: { duration: 0.2 },
              x: { duration: 0.4 },
            }}
            whileHover={!disabled && selected === null ? { scale: 1.04, y: -3 } : {}}
            whileTap={!disabled && selected === null ? { scale: 0.96 } : {}}
            onClick={() => handleSelect(choice, i)}
            disabled={disabled || selected !== null}
            style={{
              padding: '14px 16px',
              borderRadius: 16,
              border: `2.5px solid ${isSelected ? color.border : 'transparent'}`,
              background: isSelected
                ? `linear-gradient(135deg, ${color.bg}, white)`
                : 'white',
              cursor: disabled || selected !== null ? 'default' : 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 6,
              boxShadow: isSelected
                ? `0 4px 20px ${color.border}40`
                : '0 2px 12px rgba(0,0,0,0.06)',
              transition: 'background 0.2s, box-shadow 0.2s',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Visual representation */}
            <span style={{
              fontSize: 20,
              lineHeight: 1.2,
              opacity: 0.9,
              letterSpacing: 2,
            }}>
              {choice.visual}
            </span>

            {/* Label */}
            <span style={{
              fontSize: 16,
              fontWeight: 700,
              color: isSelected ? color.text : '#444',
            }}>
              {choice.label}
            </span>

            {/* Selection indicator */}
            {isSelected && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                style={{
                  position: 'absolute',
                  top: 6,
                  right: 6,
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  background: color.border,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: 13,
                  fontWeight: 800,
                }}
              >
                ✓
              </motion.div>
            )}
          </motion.button>
        )
      })}
    </div>
  )
}

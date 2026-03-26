import { motion } from 'framer-motion'

export default function ContinueButton({ onContinue, label = 'Continue', visual }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, type: 'spring' }}
    >
      {/* Visual items animation */}
      {visual && (
        <motion.div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 16,
            marginBottom: 16,
            fontSize: 36,
          }}
        >
          {visual.items.map((item, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20, scale: 0 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                delay: 0.4 + i * 0.15,
                type: 'spring',
                stiffness: 300,
              }}
            >
              {item}
            </motion.span>
          ))}
        </motion.div>
      )}

      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={onContinue}
        style={{
          width: '100%',
          padding: '16px 24px',
          borderRadius: 16,
          border: 'none',
          background: 'linear-gradient(135deg, #FFD93D 0%, #FFB800 100%)',
          color: '#6B4400',
          fontSize: 17,
          fontWeight: 800,
          cursor: 'pointer',
          boxShadow: '0 4px 20px rgba(255,184,0,0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
        }}
      >
        {label}
        <motion.span
          animate={{ x: [0, 5, 0] }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          →
        </motion.span>
      </motion.button>
    </motion.div>
  )
}

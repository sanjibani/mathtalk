import { motion } from 'framer-motion'

export default function Motu({ size = 80, speaking = false, happy = false }) {
  return (
    <motion.div
      style={{
        width: size,
        height: size,
        fontSize: size * 0.65,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #FFD93D 0%, #FFB800 100%)',
        borderRadius: '50%',
        boxShadow: speaking
          ? '0 0 30px rgba(255,217,61,0.6), 0 4px 15px rgba(0,0,0,0.1)'
          : '0 4px 15px rgba(0,0,0,0.1)',
        position: 'relative',
        flexShrink: 0,
      }}
      animate={
        speaking
          ? { scale: [1, 1.05, 1], rotate: [0, -3, 3, 0] }
          : happy
            ? { scale: [1, 1.1, 1] }
            : { y: [0, -5, 0] }
      }
      transition={
        speaking
          ? { duration: 0.6, repeat: Infinity, ease: 'easeInOut' }
          : happy
            ? { duration: 0.5, repeat: 2 }
            : { duration: 2, repeat: Infinity, ease: 'easeInOut' }
      }
    >
      🍋
      {speaking && (
        <>
          <motion.div
            style={{
              position: 'absolute', top: -4, right: -4,
              width: 12, height: 12, borderRadius: '50%',
              background: '#FF8C42',
            }}
            animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0 }}
          />
          <motion.div
            style={{
              position: 'absolute', bottom: -2, left: -6,
              width: 8, height: 8, borderRadius: '50%',
              background: '#6BCB77',
            }}
            animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0.3 }}
          />
          <motion.div
            style={{
              position: 'absolute', top: -8, left: 10,
              width: 10, height: 10, borderRadius: '50%',
              background: '#4D96FF',
            }}
            animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0.6 }}
          />
        </>
      )}
    </motion.div>
  )
}

import { motion } from 'framer-motion'

export default function StarBurst({ show }) {
  if (!show) return null

  const stars = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    angle: (i / 12) * 360,
    delay: i * 0.05,
    size: 10 + Math.random() * 15,
    distance: 40 + Math.random() * 60,
  }))

  return (
    <div style={{
      position: 'fixed', inset: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      pointerEvents: 'none', zIndex: 1000,
    }}>
      {stars.map(star => (
        <motion.div
          key={star.id}
          initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
          animate={{
            opacity: [0, 1, 1, 0],
            scale: [0, 1.2, 1, 0],
            x: Math.cos(star.angle * Math.PI / 180) * star.distance,
            y: Math.sin(star.angle * Math.PI / 180) * star.distance,
          }}
          transition={{
            duration: 1,
            delay: star.delay,
            ease: 'easeOut',
          }}
          style={{
            position: 'absolute',
            fontSize: star.size,
          }}
        >
          ⭐
        </motion.div>
      ))}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [0, 1.3, 1], opacity: [0, 1, 1] }}
        transition={{ duration: 0.5, delay: 0.2 }}
        style={{ fontSize: 48 }}
      >
        🌟
      </motion.div>
    </div>
  )
}

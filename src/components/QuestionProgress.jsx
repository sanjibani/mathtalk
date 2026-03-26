import { motion } from 'framer-motion'

export default function QuestionProgress({ current, total, color }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      padding: '0 4px',
    }}>
      {Array.from({ length: total }, (_, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: i * 0.05 }}
          style={{
            flex: 1,
            height: 4,
            borderRadius: 2,
            background: i < current
              ? color
              : i === current
                ? color + '60'
                : '#E8E8E8',
            transition: 'background 0.3s',
          }}
        />
      ))}
    </div>
  )
}

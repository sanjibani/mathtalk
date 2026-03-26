import { motion } from 'framer-motion'

export default function ChatBubble({ message, isUser, isNew = true }) {
  return (
    <motion.div
      initial={isNew ? { opacity: 0, y: 20, scale: 0.95 } : false}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      style={{
        display: 'flex',
        justifyContent: isUser ? 'flex-end' : 'flex-start',
        marginBottom: 12,
        paddingInline: 4,
      }}
    >
      <div
        style={{
          maxWidth: '85%',
          padding: '14px 18px',
          borderRadius: isUser
            ? '20px 20px 6px 20px'
            : '20px 20px 20px 6px',
          background: isUser
            ? 'linear-gradient(135deg, #4D96FF 0%, #3B7FE3 100%)'
            : '#FFFFFF',
          color: isUser ? '#FFFFFF' : '#2D2D2D',
          fontSize: 16,
          lineHeight: 1.5,
          boxShadow: isUser
            ? '0 2px 12px rgba(77,150,255,0.3)'
            : '0 2px 12px rgba(0,0,0,0.06)',
          whiteSpace: 'pre-line',
          wordBreak: 'break-word',
        }}
      >
        {message}
      </div>
    </motion.div>
  )
}

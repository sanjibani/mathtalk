import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Motu from '../components/Motu'

export default function Landing({ gameState, setPlayerName }) {
  const [name, setName] = useState(gameState.playerName || '')
  const navigate = useNavigate()

  const handleStart = () => {
    if (name.trim()) {
      setPlayerName(name.trim())
      navigate('/map')
    }
  }

  const floatingItems = [
    { emoji: '🍋', x: '10%', y: '15%', delay: 0, size: 36 },
    { emoji: '➕', x: '85%', y: '20%', delay: 0.5, size: 28 },
    { emoji: '🧮', x: '5%', y: '70%', delay: 1, size: 32 },
    { emoji: '💰', x: '90%', y: '65%', delay: 1.5, size: 30 },
    { emoji: '📊', x: '15%', y: '85%', delay: 0.8, size: 26 },
    { emoji: '⭐', x: '80%', y: '80%', delay: 0.3, size: 34 },
    { emoji: '🎯', x: '75%', y: '10%', delay: 1.2, size: 28 },
    { emoji: '✨', x: '50%', y: '5%', delay: 0.7, size: 24 },
  ]

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
      background: 'linear-gradient(180deg, #FFFBF0 0%, #FFF3B0 50%, #FFE082 100%)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Floating background elements */}
      {floatingItems.map((item, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            left: item.x,
            top: item.y,
            fontSize: item.size,
            opacity: 0.15,
            pointerEvents: 'none',
          }}
          animate={{ y: [0, -15, 0], rotate: [0, 10, -10, 0] }}
          transition={{
            duration: 3 + i * 0.5,
            repeat: Infinity,
            delay: item.delay,
            ease: 'easeInOut',
          }}
        >
          {item.emoji}
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 20,
          maxWidth: 440,
          width: '100%',
          zIndex: 1,
        }}
      >
        {/* Motu mascot */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.2, stiffness: 200 }}
        >
          <Motu size={100} />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          style={{
            fontSize: 48,
            fontWeight: 900,
            background: 'linear-gradient(135deg, #FF8C42, #FF6B8A, #9B59B6)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: -8,
            letterSpacing: -1,
          }}
        >
          MathTalk
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          style={{
            fontSize: 18,
            color: '#666',
            fontWeight: 600,
            textAlign: 'center',
          }}
        >
          Math you <em>use</em>, not math you <em>memorize</em>
        </motion.p>

        {/* Name input card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          style={{
            background: '#FFFFFF',
            borderRadius: 24,
            padding: '32px 28px',
            width: '100%',
            boxShadow: '0 8px 40px rgba(0,0,0,0.08)',
          }}
        >
          <div style={{ marginBottom: 20 }}>
            <label style={{
              fontSize: 14,
              fontWeight: 700,
              color: '#999',
              textTransform: 'uppercase',
              letterSpacing: 1,
              display: 'block',
              marginBottom: 8,
            }}>
              What's your name?
            </label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleStart()}
              placeholder="Type your name..."
              autoFocus
              style={{
                width: '100%',
                padding: '14px 18px',
                fontSize: 18,
                border: '2px solid #F0F0F0',
                borderRadius: 16,
                background: '#FAFAFA',
                transition: 'border-color 0.2s, box-shadow 0.2s',
              }}
              onFocus={e => {
                e.target.style.borderColor = '#FFD93D'
                e.target.style.boxShadow = '0 0 0 4px rgba(255,217,61,0.15)'
              }}
              onBlur={e => {
                e.target.style.borderColor = '#F0F0F0'
                e.target.style.boxShadow = 'none'
              }}
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleStart}
            disabled={!name.trim()}
            style={{
              width: '100%',
              padding: '16px 24px',
              fontSize: 18,
              fontWeight: 800,
              color: '#FFF',
              background: name.trim()
                ? 'linear-gradient(135deg, #FF8C42 0%, #FF6B8A 100%)'
                : '#DDD',
              borderRadius: 16,
              border: 'none',
              cursor: name.trim() ? 'pointer' : 'default',
              boxShadow: name.trim()
                ? '0 4px 20px rgba(255,140,66,0.4)'
                : 'none',
              transition: 'background 0.3s, box-shadow 0.3s',
            }}
          >
            Start Adventure! 🚀
          </motion.button>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          style={{
            display: 'flex',
            gap: 16,
            flexWrap: 'wrap',
            justifyContent: 'center',
            marginTop: 8,
          }}
        >
          {['No wrong answers', 'Real-world math', 'Story-driven'].map((tag, i) => (
            <span
              key={i}
              style={{
                padding: '6px 14px',
                borderRadius: 20,
                background: 'rgba(255,255,255,0.7)',
                fontSize: 13,
                fontWeight: 600,
                color: '#888',
                backdropFilter: 'blur(10px)',
              }}
            >
              ✓ {tag}
            </span>
          ))}
        </motion.div>
      </motion.div>
    </div>
  )
}

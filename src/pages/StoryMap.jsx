import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { scenarios } from '../data/scenarios'
import Motu from '../components/Motu'

export default function StoryMap({ gameState }) {
  const navigate = useNavigate()

  const isUnlocked = (day) => {
    if (day === 1) return true
    return gameState.completedDays.includes(day - 1)
  }

  const isCompleted = (day) => gameState.completedDays.includes(day)

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #FFFBF0 0%, #FFF8E7 100%)',
      padding: '24px 16px',
    }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          maxWidth: 600,
          margin: '0 auto 24px',
          padding: '0 8px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Motu size={44} />
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 800, margin: 0 }}>
              {gameState.playerName || 'Friend'}'s Journey
            </h2>
            <p style={{ fontSize: 13, color: '#999', margin: 0, fontWeight: 600 }}>
              🍋 Aarav's Lemonade Stand
            </p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div style={{
            padding: '6px 14px',
            borderRadius: 20,
            background: '#FFD93D22',
            fontSize: 14,
            fontWeight: 700,
            color: '#CC8800',
          }}>
            ⭐ {gameState.stars}
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/dashboard')}
            style={{
              padding: '6px 14px',
              borderRadius: 20,
              background: '#F0F0F0',
              fontSize: 13,
              fontWeight: 700,
              color: '#888',
              cursor: 'pointer',
            }}
          >
            👨‍👩‍👧 Parent
          </motion.button>
        </div>
      </motion.div>

      {/* Journey Path */}
      <div style={{
        maxWidth: 600,
        margin: '0 auto',
        position: 'relative',
      }}>
        {/* Path line */}
        <div style={{
          position: 'absolute',
          left: '50%',
          top: 60,
          bottom: 60,
          width: 4,
          background: 'linear-gradient(180deg, #FFD93D, #FF8C42, #6BCB77, #4D96FF, #9B59B6, #FF6B8A, #FFD93D)',
          borderRadius: 2,
          transform: 'translateX(-50%)',
          opacity: 0.2,
        }} />

        {scenarios.map((scenario, i) => {
          const unlocked = isUnlocked(scenario.day)
          const completed = isCompleted(scenario.day)
          const isEven = i % 2 === 0

          return (
            <motion.div
              key={scenario.day}
              initial={{ opacity: 0, x: isEven ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              style={{
                display: 'flex',
                justifyContent: isEven ? 'flex-start' : 'flex-end',
                padding: '8px 0',
                position: 'relative',
              }}
            >
              {/* Connector dot */}
              <div style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                width: 16,
                height: 16,
                borderRadius: '50%',
                background: completed ? scenario.color : unlocked ? '#DDD' : '#EEE',
                border: '3px solid #FFFBF0',
                zIndex: 2,
              }} />

              <motion.button
                whileHover={unlocked ? { scale: 1.03, y: -3 } : {}}
                whileTap={unlocked ? { scale: 0.98 } : {}}
                onClick={() => unlocked && navigate(`/play/${scenario.day}`)}
                style={{
                  width: '44%',
                  padding: '20px',
                  borderRadius: 20,
                  border: completed ? `2px solid ${scenario.color}` : '2px solid transparent',
                  background: unlocked ? '#FFFFFF' : '#F8F8F8',
                  cursor: unlocked ? 'pointer' : 'default',
                  opacity: unlocked ? 1 : 0.5,
                  boxShadow: unlocked ? '0 4px 20px rgba(0,0,0,0.06)' : 'none',
                  textAlign: 'left',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Color accent */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 4,
                  background: scenario.color,
                  opacity: unlocked ? 1 : 0.3,
                }} />

                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                  <span style={{ fontSize: 32 }}>{scenario.icon}</span>
                  <div>
                    <div style={{
                      fontSize: 11,
                      fontWeight: 700,
                      color: scenario.color,
                      textTransform: 'uppercase',
                      letterSpacing: 1,
                    }}>
                      Day {scenario.day}
                    </div>
                    <div style={{
                      fontSize: 16,
                      fontWeight: 800,
                      color: unlocked ? '#2D2D2D' : '#AAA',
                    }}>
                      {scenario.title}
                    </div>
                  </div>
                  {completed && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      style={{ marginLeft: 'auto', fontSize: 20 }}
                    >
                      ✅
                    </motion.span>
                  )}
                  {!unlocked && (
                    <span style={{ marginLeft: 'auto', fontSize: 20, opacity: 0.4 }}>🔒</span>
                  )}
                </div>

                <p style={{
                  fontSize: 13,
                  color: unlocked ? '#888' : '#BBB',
                  margin: 0,
                  lineHeight: 1.4,
                }}>
                  {scenario.subtitle}
                </p>

                {unlocked && !completed && (
                  <div style={{
                    display: 'flex',
                    gap: 6,
                    marginTop: 10,
                    flexWrap: 'wrap',
                  }}>
                    {scenario.concepts.map((c, j) => (
                      <span key={j} style={{
                        padding: '3px 10px',
                        borderRadius: 12,
                        background: scenario.color + '18',
                        fontSize: 11,
                        fontWeight: 600,
                        color: scenario.color,
                      }}>
                        {c}
                      </span>
                    ))}
                  </div>
                )}
              </motion.button>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

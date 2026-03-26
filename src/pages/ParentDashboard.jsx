import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { scenarios } from '../data/scenarios'

export default function ParentDashboard({ gameState, resetGame }) {
  const navigate = useNavigate()

  const totalDays = scenarios.length
  const completedDays = gameState.completedDays.length
  const progressPct = Math.round((completedDays / totalDays) * 100)

  const accuracy = gameState.totalAttempts > 0
    ? Math.round((gameState.totalCorrect / gameState.totalAttempts) * 100)
    : 0

  const conceptEntries = Object.entries(gameState.conceptMastery)
  const strongConcepts = conceptEntries.filter(([, v]) => v.total > 0 && (v.correct / v.total) >= 0.7)
  const weakConcepts = conceptEntries.filter(([, v]) => v.total > 0 && (v.correct / v.total) < 0.7)

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #F8F6FF 0%, #FFFBF0 100%)',
      padding: '24px 16px',
    }}>
      <div style={{ maxWidth: 600, margin: '0 auto' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            marginBottom: 24,
          }}
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate('/map')}
            style={{
              width: 36, height: 36,
              borderRadius: 12,
              background: '#F5F5F5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 18,
              cursor: 'pointer',
            }}
          >
            ←
          </motion.button>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 900, margin: 0 }}>
              👨‍👩‍👧 Parent Dashboard
            </h1>
            <p style={{ fontSize: 13, color: '#999', margin: 0, fontWeight: 600 }}>
              {gameState.playerName || 'Your child'}'s progress
            </p>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 12,
          marginBottom: 24,
        }}>
          {[
            { label: 'Days Completed', value: `${completedDays}/${totalDays}`, icon: '📅', color: '#4D96FF' },
            { label: 'Stars Earned', value: gameState.stars, icon: '⭐', color: '#FFB800' },
            { label: 'Accuracy', value: `${accuracy}%`, icon: '🎯', color: '#6BCB77' },
            { label: 'Hints Used', value: gameState.hintsUsed, icon: '💡', color: '#FF8C42' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              style={{
                background: '#FFF',
                borderRadius: 20,
                padding: '20px 16px',
                boxShadow: '0 2px 15px rgba(0,0,0,0.04)',
              }}
            >
              <div style={{ fontSize: 28, marginBottom: 8 }}>{stat.icon}</div>
              <div style={{
                fontSize: 28,
                fontWeight: 900,
                color: stat.color,
                marginBottom: 4,
              }}>
                {stat.value}
              </div>
              <div style={{
                fontSize: 12,
                fontWeight: 600,
                color: '#AAA',
                textTransform: 'uppercase',
                letterSpacing: 0.5,
              }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          style={{
            background: '#FFF',
            borderRadius: 20,
            padding: 20,
            marginBottom: 16,
            boxShadow: '0 2px 15px rgba(0,0,0,0.04)',
          }}
        >
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: 12,
          }}>
            <span style={{ fontSize: 15, fontWeight: 700 }}>Story Progress</span>
            <span style={{ fontSize: 15, fontWeight: 700, color: '#4D96FF' }}>
              {progressPct}%
            </span>
          </div>
          <div style={{
            height: 12,
            background: '#F0F0F0',
            borderRadius: 6,
            overflow: 'hidden',
          }}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 1, delay: 0.5 }}
              style={{
                height: '100%',
                background: 'linear-gradient(90deg, #4D96FF, #6BCB77)',
                borderRadius: 6,
              }}
            />
          </div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: 8,
            fontSize: 11,
            color: '#CCC',
            fontWeight: 600,
          }}>
            {scenarios.map(s => (
              <span
                key={s.day}
                style={{
                  color: gameState.completedDays.includes(s.day)
                    ? s.color
                    : '#DDD',
                }}
              >
                {s.icon}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Concept Mastery */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          style={{
            background: '#FFF',
            borderRadius: 20,
            padding: 20,
            marginBottom: 16,
            boxShadow: '0 2px 15px rgba(0,0,0,0.04)',
          }}
        >
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>
            📊 Concept Mastery
          </h3>

          {conceptEntries.length === 0 ? (
            <p style={{ color: '#CCC', fontSize: 14, textAlign: 'center', padding: 20 }}>
              Start playing to see concept mastery! 🍋
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {conceptEntries.map(([concept, data]) => {
                const pct = Math.round((data.correct / data.total) * 100)
                const color = pct >= 70 ? '#6BCB77' : pct >= 40 ? '#FFB800' : '#FF6B6B'
                return (
                  <div key={concept}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: 6,
                    }}>
                      <span style={{ fontSize: 14, fontWeight: 600 }}>{concept}</span>
                      <span style={{ fontSize: 13, fontWeight: 700, color }}>
                        {data.correct}/{data.total} ({pct}%)
                      </span>
                    </div>
                    <div style={{
                      height: 8,
                      background: '#F0F0F0',
                      borderRadius: 4,
                      overflow: 'hidden',
                    }}>
                      <div style={{
                        height: '100%',
                        width: `${pct}%`,
                        background: color,
                        borderRadius: 4,
                        transition: 'width 0.5s ease',
                      }} />
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </motion.div>

        {/* Strengths & Areas to Revisit */}
        {conceptEntries.length > 0 && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 12,
            marginBottom: 16,
          }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              style={{
                background: '#FFF',
                borderRadius: 20,
                padding: 16,
                boxShadow: '0 2px 15px rgba(0,0,0,0.04)',
              }}
            >
              <h4 style={{ fontSize: 13, fontWeight: 700, color: '#6BCB77', marginBottom: 8 }}>
                💪 Strengths
              </h4>
              {strongConcepts.length > 0 ? strongConcepts.map(([c]) => (
                <div key={c} style={{
                  fontSize: 13,
                  padding: '4px 0',
                  color: '#666',
                }}>
                  ✅ {c}
                </div>
              )) : (
                <p style={{ fontSize: 12, color: '#CCC' }}>Keep going!</p>
              )}
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              style={{
                background: '#FFF',
                borderRadius: 20,
                padding: 16,
                boxShadow: '0 2px 15px rgba(0,0,0,0.04)',
              }}
            >
              <h4 style={{ fontSize: 13, fontWeight: 700, color: '#FF8C42', marginBottom: 8 }}>
                🔄 Areas to Revisit
              </h4>
              {weakConcepts.length > 0 ? weakConcepts.map(([c]) => (
                <div key={c} style={{
                  fontSize: 13,
                  padding: '4px 0',
                  color: '#666',
                }}>
                  📝 {c}
                </div>
              )) : (
                <p style={{ fontSize: 12, color: '#CCC' }}>All good so far!</p>
              )}
            </motion.div>
          </div>
        )}

        {/* TEFL Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          style={{
            background: 'linear-gradient(135deg, #4D96FF18 0%, #9B59B618 100%)',
            borderRadius: 20,
            padding: 20,
            marginBottom: 16,
            border: '1px solid #4D96FF22',
          }}
        >
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>
            🧠 Learning Approach
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { icon: '💬', title: 'Communicative', desc: 'Math through real conversations, not drills' },
              { icon: '🎯', title: 'Scaffolded', desc: '3-tier hints: nudge → visual → walkthrough' },
              { icon: '💚', title: 'Encouraging', desc: 'No wrong answers — just different paths to understanding' },
              { icon: '📈', title: 'Adaptive', desc: 'Difficulty adjusts based on your child\'s responses' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <span style={{ fontSize: 18 }}>{item.icon}</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#444' }}>{item.title}</div>
                  <div style={{ fontSize: 12, color: '#888' }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Reset button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            if (window.confirm('Are you sure? This will reset all progress.')) {
              resetGame()
              navigate('/')
            }
          }}
          style={{
            width: '100%',
            padding: '14px',
            borderRadius: 16,
            background: '#FFF',
            border: '2px solid #FF6B6B22',
            fontSize: 14,
            fontWeight: 600,
            color: '#FF6B6B',
            cursor: 'pointer',
            marginBottom: 40,
          }}
        >
          Reset All Progress
        </motion.button>
      </div>
    </div>
  )
}

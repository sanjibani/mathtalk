import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function VisualProblem({ problem, onReady }) {
  const { intro, facts, question, equation } = problem
  const [revealedFacts, setRevealedFacts] = useState(0)
  const [showQuestion, setShowQuestion] = useState(false)
  const [allReady, setAllReady] = useState(false)

  useEffect(() => {
    setRevealedFacts(0)
    setShowQuestion(false)
    setAllReady(false)

    // Reveal facts one by one
    const timers = []
    facts.forEach((_, i) => {
      timers.push(setTimeout(() => {
        setRevealedFacts(i + 1)
      }, 600 + i * 700))
    })

    // Show question after all facts
    timers.push(setTimeout(() => {
      setShowQuestion(true)
    }, 600 + facts.length * 700 + 400))

    // Signal ready for interaction
    timers.push(setTimeout(() => {
      setAllReady(true)
      if (onReady) onReady()
    }, 600 + facts.length * 700 + 800))

    return () => timers.forEach(clearTimeout)
  }, [problem])

  // Allow tap to skip animation
  const handleSkip = () => {
    if (!allReady) {
      setRevealedFacts(facts.length)
      setShowQuestion(true)
      setAllReady(true)
      if (onReady) onReady()
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onClick={handleSkip}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        cursor: allReady ? 'default' : 'pointer',
      }}
    >
      {/* Motu intro line */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          marginBottom: 2,
        }}
      >
        <motion.div
          style={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #FFD93D, #FFB800)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 22,
            flexShrink: 0,
            boxShadow: '0 3px 12px rgba(255,217,61,0.4)',
          }}
          animate={!allReady ? { scale: [1, 1.05, 1] } : {}}
          transition={{ duration: 0.8, repeat: Infinity }}
        >
          🍋
        </motion.div>
        <div style={{
          background: 'white',
          borderRadius: '16px 16px 16px 4px',
          padding: '10px 16px',
          fontSize: 15,
          fontWeight: 600,
          color: '#555',
          boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
        }}>
          {intro}
        </div>
      </motion.div>

      {/* Fact cards */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        padding: '0 4px',
      }}>
        <AnimatePresence>
          {facts.slice(0, revealedFacts).map((fact, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 20,
              }}
            >
              {fact.type === 'equation' ? (
                /* Equation-style fact: icon × count = result */
                <div style={{
                  background: 'white',
                  borderRadius: 16,
                  padding: '14px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  boxShadow: '0 2px 16px rgba(0,0,0,0.06)',
                  border: `2px solid ${fact.color}25`,
                }}>
                  {fact.parts.map((part, j) => (
                    <span key={j} style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                    }}>
                      {part.type === 'icon' && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.1 * j, type: 'spring' }}
                          style={{ fontSize: 28 }}
                        >
                          {part.value}
                        </motion.span>
                      )}
                      {part.type === 'number' && (
                        <span style={{
                          fontSize: 22,
                          fontWeight: 900,
                          color: fact.color || '#2D2D2D',
                        }}>
                          {part.value}
                        </span>
                      )}
                      {part.type === 'operator' && (
                        <span style={{
                          fontSize: 18,
                          fontWeight: 700,
                          color: '#BBB',
                          padding: '0 2px',
                        }}>
                          {part.value}
                        </span>
                      )}
                      {part.type === 'label' && (
                        <span style={{
                          fontSize: 14,
                          fontWeight: 600,
                          color: '#888',
                        }}>
                          {part.value}
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              ) : fact.type === 'info' ? (
                /* Info card: icon + label + value */
                <div style={{
                  background: 'white',
                  borderRadius: 16,
                  padding: '12px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  boxShadow: '0 2px 16px rgba(0,0,0,0.06)',
                  borderLeft: `4px solid ${fact.color}`,
                }}>
                  <motion.span
                    initial={{ rotate: -20 }}
                    animate={{ rotate: 0 }}
                    transition={{ type: 'spring' }}
                    style={{ fontSize: 28 }}
                  >
                    {fact.icon}
                  </motion.span>
                  <div style={{ flex: 1 }}>
                    <div style={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: '#AAA',
                      textTransform: 'uppercase',
                      letterSpacing: 0.5,
                    }}>
                      {fact.label}
                    </div>
                    <div style={{
                      fontSize: 18,
                      fontWeight: 800,
                      color: fact.color,
                    }}>
                      {fact.value}
                    </div>
                  </div>
                </div>
              ) : fact.type === 'visual_equation' ? (
                /* Visual equation: show repeated icons */
                <div style={{
                  background: 'white',
                  borderRadius: 16,
                  padding: '14px 16px',
                  boxShadow: '0 2px 16px rgba(0,0,0,0.06)',
                  border: `2px solid ${fact.color}20`,
                }}>
                  {/* Label */}
                  <div style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: '#AAA',
                    textTransform: 'uppercase',
                    letterSpacing: 0.5,
                    marginBottom: fact.details ? 10 : 8,
                    textAlign: 'center',
                  }}>
                    {fact.label}
                  </div>

                  {/* Detail lines: mix of text + inline highlights */}
                  {fact.details && (
                    <div style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 6,
                      marginBottom: 12,
                      paddingBottom: 12,
                      borderBottom: `1px solid ${fact.color}20`,
                    }}>
                      {fact.details.map((line, di) => (
                        <motion.div
                          key={di}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: di * 0.15 }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            fontSize: 14,
                            color: '#666',
                            fontWeight: 500,
                            lineHeight: 1.4,
                          }}
                        >
                          {/* Leading dot */}
                          <span style={{
                            width: 6,
                            height: 6,
                            borderRadius: '50%',
                            background: fact.color,
                            flexShrink: 0,
                          }} />
                          {/* Text with inline highlights for numbers/values */}
                          <span>
                            {line.text.split(/(\*[^*]+\*)/g).map((part, pi) =>
                              part.startsWith('*') && part.endsWith('*') ? (
                                <span key={pi} style={{
                                  fontWeight: 800,
                                  color: fact.color,
                                  background: fact.color + '15',
                                  padding: '1px 6px',
                                  borderRadius: 6,
                                  fontSize: 14,
                                }}>
                                  {part.slice(1, -1)}
                                </span>
                              ) : (
                                <span key={pi}>{part}</span>
                              )
                            )}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  )}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 6,
                    flexWrap: 'wrap',
                  }}>
                    <span style={{
                      fontSize: 20,
                      fontWeight: 900,
                      color: fact.color,
                    }}>
                      {fact.count}
                    </span>
                    <span style={{
                      fontSize: 16,
                      fontWeight: 700,
                      color: '#CCC',
                    }}>
                      ×
                    </span>
                    <span style={{ fontSize: 26 }}>{fact.icon}</span>
                    <span style={{
                      fontSize: 16,
                      fontWeight: 700,
                      color: '#CCC',
                    }}>
                      =
                    </span>
                    <span style={{
                      fontSize: 20,
                      fontWeight: 900,
                      color: fact.resultColor || fact.color,
                      background: (fact.resultColor || fact.color) + '15',
                      padding: '4px 12px',
                      borderRadius: 10,
                    }}>
                      {fact.result}
                    </span>
                  </div>
                  {/* Icon row */}
                  {fact.showIcons && (
                    <div style={{
                      display: 'flex',
                      justifyContent: 'center',
                      gap: 3,
                      marginTop: 8,
                      flexWrap: 'wrap',
                    }}>
                      {Array.from({ length: Math.min(fact.count, 15) }, (_, k) => (
                        <motion.span
                          key={k}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: k * 0.04 }}
                          style={{ fontSize: 16 }}
                        >
                          {fact.icon}
                        </motion.span>
                      ))}
                      {fact.count > 15 && (
                        <span style={{ fontSize: 13, color: '#AAA', fontWeight: 600, alignSelf: 'center' }}>
                          +{fact.count - 15} more
                        </span>
                      )}
                    </div>
                  )}
                </div>
              ) : fact.type === 'comparison' ? (
                /* Side-by-side comparison */
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 8,
                }}>
                  {fact.items.map((item, k) => (
                    <div key={k} style={{
                      background: 'white',
                      borderRadius: 14,
                      padding: '12px',
                      textAlign: 'center',
                      boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
                      borderTop: `3px solid ${item.color}`,
                    }}>
                      <span style={{ fontSize: 24 }}>{item.icon}</span>
                      <div style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: '#AAA',
                        marginTop: 4,
                      }}>
                        {item.label}
                      </div>
                      <div style={{
                        fontSize: 20,
                        fontWeight: 900,
                        color: item.color,
                      }}>
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Question */}
      <AnimatePresence>
        {showQuestion && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 300 }}
            style={{
              background: 'linear-gradient(135deg, #FFF8E1, #FFFDE7)',
              borderRadius: 16,
              padding: '16px 20px',
              textAlign: 'center',
              border: '2px solid #FFD93D',
              boxShadow: '0 4px 20px rgba(255,217,61,0.2)',
            }}
          >
            <motion.span
              animate={{ rotate: [0, -5, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              style={{ fontSize: 24, display: 'inline-block', marginBottom: 4 }}
            >
              🤔
            </motion.span>
            <div style={{
              fontSize: 17,
              fontWeight: 800,
              color: '#5D4037',
              lineHeight: 1.4,
            }}>
              {question}
            </div>
            {equation && (
              <div style={{
                marginTop: 8,
                padding: '6px 14px',
                background: 'rgba(255,255,255,0.7)',
                borderRadius: 10,
                display: 'inline-block',
                fontSize: 15,
                fontWeight: 700,
                color: '#999',
                fontFamily: 'monospace',
              }}>
                {equation}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tap to skip */}
      {!allReady && revealedFacts > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 1 }}
          style={{
            textAlign: 'center',
            fontSize: 11,
            color: '#BBB',
            fontWeight: 600,
          }}
        >
          tap to skip
        </motion.div>
      )}
    </motion.div>
  )
}

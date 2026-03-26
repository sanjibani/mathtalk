import { useState, useRef, useEffect, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { getScenario, getNextConversation } from '../data/scenarios'
import TypeWriter from '../components/TypeWriter'
import VisualProblem from '../components/VisualProblem'
import MotuIntro from '../components/MotuIntro'
import ChoiceCards from '../components/ChoiceCards'
import NumberStepper from '../components/NumberStepper'
import SliderInput from '../components/SliderInput'
import DragAddPuzzle from '../components/DragAddPuzzle'
import ContinueButton from '../components/ContinueButton'
import HintButton from '../components/HintButton'
import QuestionProgress from '../components/QuestionProgress'
import StarBurst from '../components/StarBurst'

export default function ChatPlay({ gameState, recordAnswer, updateConceptMastery, completeDay }) {
  const { day } = useParams()
  const dayNum = parseInt(day)
  const navigate = useNavigate()
  const scenario = getScenario(dayNum)

  const [currentConvo, setCurrentConvo] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [phase, setPhase] = useState('typing') // typing | interactive | feedback | transition
  const [attempts, setAttempts] = useState(0)
  const [usedHint, setUsedHint] = useState(false)
  const [showStars, setShowStars] = useState(false)
  const [dayComplete, setDayComplete] = useState(false)
  const [feedbackMessage, setFeedbackMessage] = useState('')
  const [feedbackType, setFeedbackType] = useState('') // success | retry
  const [textInput, setTextInput] = useState('')
  const initialized = useRef(false)
  const containerRef = useRef(null)

  // Initialize first conversation
  useEffect(() => {
    if (scenario && !initialized.current) {
      initialized.current = true
      const first = scenario.conversations[0]
      setCurrentConvo(first)
      setCurrentIndex(0)
      setPhase('typing')
    }
  }, [scenario])

  const handleTypingComplete = () => {
    setPhase('interactive')
  }

  const handleAnswer = useCallback((answer) => {
    if (!currentConvo) return

    // Accept-any questions
    if (currentConvo.acceptAny) {
      handleContinue()
      return
    }

    const trimmed = String(answer).trim().toLowerCase()
    const isCorrect = currentConvo.acceptableAnswers?.some(ans => {
      const ansStr = String(ans).toLowerCase()
      return trimmed === ansStr || trimmed.includes(ansStr)
    })

    if (isCorrect) {
      handleCorrect()
    } else {
      handleIncorrect()
    }
  }, [currentConvo, attempts, usedHint])

  const handleCorrect = () => {
    setShowStars(true)
    setTimeout(() => setShowStars(false), 1500)

    recordAnswer(dayNum, currentConvo.id, true, usedHint)
    if (currentConvo.concept) {
      updateConceptMastery(currentConvo.concept, true)
    }

    setFeedbackMessage(currentConvo.successMessage)
    setFeedbackType('success')
    setPhase('feedback')
  }

  const handleIncorrect = () => {
    setAttempts(prev => prev + 1)
    recordAnswer(dayNum, currentConvo.id, false, usedHint)
    if (currentConvo.concept) {
      updateConceptMastery(currentConvo.concept, false)
    }

    const recastMsg = attempts >= 1 && currentConvo.hints?.length > 0
      ? currentConvo.hints[Math.min(attempts - 1, currentConvo.hints.length - 1)]
      : currentConvo.recast

    setFeedbackMessage(recastMsg)
    setFeedbackType('retry')
    setPhase('feedback')
  }

  const handleContinue = () => {
    if (currentConvo.isEnding) {
      setDayComplete(true)
      completeDay(dayNum)
      return
    }
    moveToNext()
  }

  const handleRetry = () => {
    setFeedbackMessage('')
    setFeedbackType('')
    setPhase('interactive')
  }

  const handleFeedbackContinue = () => {
    if (feedbackType === 'retry') {
      handleRetry()
      return
    }
    moveToNext()
  }

  const moveToNext = () => {
    const next = getNextConversation(dayNum, currentConvo.id)
    if (next) {
      setPhase('transition')
      setTimeout(() => {
        setCurrentConvo(next)
        setCurrentIndex(prev => prev + 1)
        setAttempts(0)
        setUsedHint(false)
        setFeedbackMessage('')
        setFeedbackType('')
        setTextInput('')
        setPhase('typing')
      }, 300)
    }
  }

  const handleTextSubmit = () => {
    if (!textInput.trim()) return
    handleAnswer(textInput.trim())
  }

  if (!scenario) {
    return (
      <div style={{ padding: 40, textAlign: 'center' }}>
        <p>Scenario not found!</p>
        <button onClick={() => navigate('/map')}>Back to Map</button>
      </div>
    )
  }

  const totalQuestions = scenario.conversations.length

  return (
    <div
      ref={containerRef}
      style={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background: `linear-gradient(180deg, ${scenario.color}08 0%, ${scenario.color}15 50%, #F8F6F0 100%)`,
        overflow: 'hidden',
      }}
    >
      <StarBurst show={showStars} />

      {/* Header */}
      <motion.div
        initial={{ y: -60 }}
        animate={{ y: 0 }}
        style={{
          padding: '10px 16px 8px',
          background: 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(0,0,0,0.05)',
          zIndex: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate('/map')}
            style={{
              width: 34, height: 34,
              borderRadius: 10,
              background: '#F5F5F5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 16,
              cursor: 'pointer',
              border: 'none',
            }}
          >
            ←
          </motion.button>

          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: '#2D2D2D' }}>
              {scenario.icon} Day {scenario.day}: {scenario.title}
            </div>
          </div>

          <div style={{
            padding: '3px 10px',
            borderRadius: 8,
            background: scenario.color + '18',
            fontSize: 11,
            fontWeight: 700,
            color: scenario.color,
          }}>
            Grade {scenario.gradeRange}
          </div>
        </div>

        {/* Progress bar */}
        <QuestionProgress
          current={currentIndex}
          total={totalQuestions}
          color={scenario.color}
        />
      </motion.div>

      {/* Main content area */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        padding: '16px 14px',
        gap: 14,
      }}>
        <AnimatePresence mode="wait">
          {phase !== 'transition' && (
            <motion.div
              key={currentConvo?.id + phase}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
                flex: 1,
              }}
            >
              {/* Motu's question — intro character / visual problem / typewriter */}
              {(phase === 'typing' || phase === 'interactive') && currentConvo && (
                currentConvo.id === 'intro' ? (
                  <MotuIntro
                    key={currentConvo.id}
                    message={currentConvo.motu}
                    onComplete={handleTypingComplete}
                  />
                ) : currentConvo.visualProblem ? (
                  <VisualProblem
                    key={currentConvo.id}
                    problem={currentConvo.visualProblem}
                    onReady={handleTypingComplete}
                  />
                ) : (
                  <TypeWriter
                    key={currentConvo.id}
                    text={currentConvo.motu}
                    speed={20}
                    onComplete={handleTypingComplete}
                  />
                )
              )}

              {/* Interactive area */}
              {phase === 'interactive' && currentConvo && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.3 }}
                >
                  {/* Render the right interaction type */}
                  {currentConvo.interactionType === 'continue' && (
                    <ContinueButton
                      onContinue={() => handleAnswer('continue')}
                      label={currentConvo.isEnding ? "Complete Day! 🎉" : "Let's go! 🚀"}
                      visual={currentConvo.visual}
                    />
                  )}

                  {currentConvo.interactionType === 'choice' && (
                    <ChoiceCards
                      choices={currentConvo.choices}
                      onSelect={handleAnswer}
                      disabled={false}
                    />
                  )}

                  {currentConvo.interactionType === 'number' && (
                    <NumberStepper
                      config={currentConvo.numberConfig}
                      onSubmit={handleAnswer}
                      disabled={false}
                    />
                  )}

                  {currentConvo.interactionType === 'slider' && (
                    <SliderInput
                      config={currentConvo.sliderConfig}
                      onSubmit={handleAnswer}
                      disabled={false}
                    />
                  )}

                  {currentConvo.interactionType === 'drag_add' && (
                    <DragAddPuzzle
                      items={currentConvo.dragItems}
                      onSubmit={handleAnswer}
                      disabled={false}
                    />
                  )}

                  {/* Fallback text input for any type not covered */}
                  {!['continue', 'choice', 'number', 'slider', 'drag_add'].includes(currentConvo.interactionType) && !currentConvo.acceptAny && (
                    <div style={{
                      display: 'flex',
                      gap: 8,
                      marginTop: 4,
                    }}>
                      <input
                        type="text"
                        value={textInput}
                        onChange={e => setTextInput(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && handleTextSubmit()}
                        placeholder="Type your answer..."
                        style={{
                          flex: 1,
                          padding: '14px 18px',
                          fontSize: 16,
                          border: '2px solid #F0F0F0',
                          borderRadius: 16,
                          background: '#FFF',
                        }}
                      />
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={handleTextSubmit}
                        style={{
                          width: 48, height: 48,
                          borderRadius: 14,
                          background: 'linear-gradient(135deg, #FF8C42, #FF6B8A)',
                          color: '#FFF',
                          fontSize: 20,
                          border: 'none',
                          cursor: 'pointer',
                        }}
                      >
                        ↑
                      </motion.button>
                    </div>
                  )}

                  {/* Hint button */}
                  {currentConvo && !currentConvo.acceptAny && currentConvo.hints?.length > 0 && (
                    <div style={{ marginTop: 8 }}>
                      <HintButton
                        hints={currentConvo.hints}
                        onUseHint={() => setUsedHint(true)}
                      />
                    </div>
                  )}
                </motion.div>
              )}

              {/* Feedback phase */}
              {phase === 'feedback' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: 'spring' }}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 14,
                  }}
                >
                  {/* Feedback card */}
                  <motion.div
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    style={{
                      background: feedbackType === 'success'
                        ? 'linear-gradient(135deg, #E8F5E9, #C8E6C9)'
                        : 'linear-gradient(135deg, #FFF3E0, #FFE0B2)',
                      borderRadius: 20,
                      padding: '20px',
                      border: feedbackType === 'success'
                        ? '2px solid #A5D6A7'
                        : '2px solid #FFCC80',
                    }}
                  >
                    {/* Status icon */}
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: '50%',
                        background: feedbackType === 'success' ? '#6BCB77' : '#FF8C42',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 24,
                        margin: '0 auto 12px',
                        boxShadow: feedbackType === 'success'
                          ? '0 4px 20px rgba(107,203,119,0.4)'
                          : '0 4px 20px rgba(255,140,66,0.4)',
                      }}
                    >
                      {feedbackType === 'success' ? '🌟' : '💡'}
                    </motion.div>

                    <div style={{
                      fontSize: 16,
                      lineHeight: 1.6,
                      color: '#2D2D2D',
                      textAlign: 'center',
                      fontWeight: 500,
                    }}>
                      {feedbackMessage}
                    </div>
                  </motion.div>

                  {/* Action button */}
                  <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleFeedbackContinue}
                    style={{
                      width: '100%',
                      padding: '16px 24px',
                      borderRadius: 16,
                      border: 'none',
                      background: feedbackType === 'success'
                        ? 'linear-gradient(135deg, #6BCB77 0%, #4CAF50 100%)'
                        : 'linear-gradient(135deg, #FF8C42 0%, #FF6B8A 100%)',
                      color: '#FFF',
                      fontSize: 17,
                      fontWeight: 800,
                      cursor: 'pointer',
                      boxShadow: feedbackType === 'success'
                        ? '0 4px 20px rgba(107,203,119,0.4)'
                        : '0 4px 20px rgba(255,140,66,0.4)',
                    }}
                  >
                    {feedbackType === 'success' ? 'Continue →' : 'Try Again 💪'}
                  </motion.button>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Day Complete Overlay */}
      <AnimatePresence>
        {dayComplete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed', inset: 0,
              background: 'rgba(0,0,0,0.6)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 100,
              padding: 20,
            }}
          >
            <motion.div
              initial={{ scale: 0.7, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              style={{
                background: 'white',
                borderRadius: 28,
                padding: '36px 28px',
                maxWidth: 380,
                width: '100%',
                textAlign: 'center',
                boxShadow: '0 24px 80px rgba(0,0,0,0.25)',
              }}
            >
              {/* Trophy animation */}
              <motion.div
                animate={{ rotate: [0, -10, 10, -10, 10, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 1, delay: 0.3 }}
                style={{ fontSize: 64, marginBottom: 12 }}
              >
                🎉
              </motion.div>

              <h2 style={{
                fontSize: 26,
                fontWeight: 900,
                marginBottom: 4,
                background: 'linear-gradient(135deg, #FF8C42, #FF6B8A)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                Day {dayNum} Complete!
              </h2>

              <p style={{ color: '#888', fontSize: 15, marginBottom: 12 }}>
                You earned <span style={{ color: '#CC8800', fontWeight: 700 }}>⭐ 3 stars</span>
              </p>

              {/* Stars animation */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 20 }}>
                {[0, 1, 2].map(i => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0, rotate: -180 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ delay: 0.5 + i * 0.2, type: 'spring' }}
                    style={{ fontSize: 36 }}
                  >
                    ⭐
                  </motion.div>
                ))}
              </div>

              {/* Concepts learned */}
              <div style={{
                display: 'flex',
                gap: 6,
                justifyContent: 'center',
                flexWrap: 'wrap',
                marginBottom: 24,
              }}>
                {scenario.concepts.map((c, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 + i * 0.1 }}
                    style={{
                      padding: '4px 12px',
                      borderRadius: 12,
                      background: scenario.color + '18',
                      fontSize: 12,
                      fontWeight: 700,
                      color: scenario.color,
                    }}
                  >
                    ✓ {c}
                  </motion.span>
                ))}
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: 10 }}>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate('/map')}
                  style={{
                    flex: 1,
                    padding: '14px 16px',
                    borderRadius: 14,
                    background: '#F5F5F5',
                    fontSize: 14,
                    fontWeight: 700,
                    color: '#666',
                    cursor: 'pointer',
                    border: 'none',
                  }}
                >
                  Map
                </motion.button>
                {dayNum < 7 && (
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => {
                      initialized.current = false
                      setDayComplete(false)
                      setCurrentConvo(null)
                      setCurrentIndex(0)
                      setPhase('typing')
                      navigate(`/play/${dayNum + 1}`)
                    }}
                    style={{
                      flex: 2,
                      padding: '14px 16px',
                      borderRadius: 14,
                      background: 'linear-gradient(135deg, #FF8C42, #FF6B8A)',
                      fontSize: 14,
                      fontWeight: 700,
                      color: '#FFF',
                      cursor: 'pointer',
                      border: 'none',
                      boxShadow: '0 4px 15px rgba(255,140,66,0.3)',
                    }}
                  >
                    Next Day →
                  </motion.button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

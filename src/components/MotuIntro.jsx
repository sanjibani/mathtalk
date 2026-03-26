import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function MotuIntro({ message, onComplete }) {
  const [step, setStep] = useState(0)
  // step 0 = motu slides in
  // step 1 = comic bubble "HI! I'M MOTU!" pops
  // step 2 = message bubble appears
  // step 3 = done / button visible

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 600)
    const t2 = setTimeout(() => setStep(2), 1400)
    const t3 = setTimeout(() => { setStep(3); onComplete?.() }, 2400)
    return () => [t1, t2, t3].forEach(clearTimeout)
  }, [])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}>

      {/* ── Character + comic bubble row ── */}
      <div style={{
        display: 'flex',
        alignItems: 'flex-end',
        gap: 12,
        width: '100%',
        padding: '0 8px',
      }}>

        {/* Motu character */}
        <AnimatePresence>
          {step >= 0 && (
            <motion.div
              initial={{ y: 80, opacity: 0, rotate: -15 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              style={{ flexShrink: 0, position: 'relative' }}
            >
              {/* Body */}
              <motion.div
                animate={{ y: [0, -6, 0], rotate: [0, -4, 4, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, repeatType: 'loop', ease: 'easeInOut' }}
                style={{
                  width: 80,
                  height: 90,
                  background: 'linear-gradient(145deg, #FFE047, #FFB800)',
                  borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
                  boxShadow: '0 8px 24px rgba(255,184,0,0.45), inset 0 -6px 12px rgba(0,0,0,0.08)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  border: '3px solid #E6A000',
                }}
              >
                {/* Shine */}
                <div style={{
                  position: 'absolute', top: 10, left: 16,
                  width: 14, height: 22,
                  background: 'rgba(255,255,255,0.45)',
                  borderRadius: '50%',
                  transform: 'rotate(-20deg)',
                }} />

                {/* Eyes */}
                <div style={{ display: 'flex', gap: 14, marginBottom: 4, marginTop: -4 }}>
                  <MotuEye />
                  <MotuEye />
                </div>

                {/* Mouth – big smile */}
                <div style={{
                  width: 30, height: 14,
                  border: '3px solid #7A5200',
                  borderTop: 'none',
                  borderRadius: '0 0 20px 20px',
                  marginTop: 2,
                }} />

                {/* Cheek blush */}
                <div style={{
                  position: 'absolute', bottom: 20, left: 8,
                  width: 14, height: 8,
                  background: 'rgba(255,120,80,0.35)',
                  borderRadius: '50%',
                }} />
                <div style={{
                  position: 'absolute', bottom: 20, right: 8,
                  width: 14, height: 8,
                  background: 'rgba(255,120,80,0.35)',
                  borderRadius: '50%',
                }} />

                {/* Leaf on top */}
                <div style={{
                  position: 'absolute', top: -14, left: '50%',
                  transform: 'translateX(-50%)',
                  fontSize: 18,
                }}>🌿</div>
              </motion.div>

              {/* Shadow */}
              <div style={{
                width: 60, height: 10,
                background: 'rgba(0,0,0,0.10)',
                borderRadius: '50%',
                margin: '4px auto 0',
                filter: 'blur(3px)',
              }} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Comic speech bubble "HI! I'M MOTU!" */}
        <AnimatePresence>
          {step >= 1 && (
            <motion.div
              initial={{ scale: 0, opacity: 0, originX: 0, originY: 1 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 16 }}
              style={{ flex: 1, position: 'relative', marginBottom: 14 }}
            >
              {/* Bubble tail (pointing left toward Motu) */}
              <div style={{
                position: 'absolute',
                bottom: -10, left: 18,
                width: 0, height: 0,
                borderLeft: '12px solid transparent',
                borderRight: '12px solid transparent',
                borderTop: '12px solid #222',
              }} />
              <div style={{
                position: 'absolute',
                bottom: -7, left: 20,
                width: 0, height: 0,
                borderLeft: '10px solid transparent',
                borderRight: '10px solid transparent',
                borderTop: '10px solid #FFFDE7',
              }} />

              {/* Bubble body */}
              <div style={{
                background: '#FFFDE7',
                border: '3px solid #222',
                borderRadius: 16,
                padding: '10px 16px',
                boxShadow: '4px 4px 0px #222',
              }}>
                <motion.div
                  animate={{ rotate: [0, -1, 1, 0] }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  style={{
                    fontFamily: '"Fredoka One", "Nunito", sans-serif',
                    fontSize: 22,
                    fontWeight: 900,
                    color: '#1A1A1A',
                    lineHeight: 1.2,
                    letterSpacing: 0.5,
                  }}
                >
                  HI! I'M
                  <span style={{
                    color: '#FFB800',
                    WebkitTextStroke: '1.5px #7A5200',
                    display: 'inline-block',
                    marginLeft: 6,
                  }}>
                    MOTU!
                  </span>
                  <span style={{ marginLeft: 4 }}>🍋</span>
                </motion.div>
                <div style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: '#888',
                  marginTop: 2,
                  fontStyle: 'italic',
                }}>
                  your lemonade buddy
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Regular message bubble ── */}
      <AnimatePresence>
        {step >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 280, damping: 22 }}
            style={{
              alignSelf: 'flex-start',
              marginLeft: 12,
              marginTop: 8,
              background: 'white',
              borderRadius: '6px 18px 18px 18px',
              padding: '14px 18px',
              boxShadow: '0 3px 16px rgba(0,0,0,0.07)',
              maxWidth: '90%',
              fontSize: 15,
              color: '#444',
              lineHeight: 1.6,
              fontWeight: 500,
            }}
          >
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* Blinking eye sub-component */
function MotuEye() {
  const [blink, setBlink] = useState(false)

  useEffect(() => {
    const schedule = () => {
      const delay = 2500 + Math.random() * 3000
      return setTimeout(() => {
        setBlink(true)
        setTimeout(() => { setBlink(false); schedule() }, 150)
      }, delay)
    }
    const t = schedule()
    return () => clearTimeout(t)
  }, [])

  return (
    <div style={{
      width: blink ? 12 : 12,
      height: blink ? 2 : 12,
      background: '#3A2800',
      borderRadius: blink ? 2 : '50%',
      transition: 'height 0.08s ease',
      marginTop: blink ? 5 : 0,
    }} />
  )
}

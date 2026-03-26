import { useState, useCallback } from 'react'

const STORAGE_KEY = 'mathtalk_state'

const defaultState = {
  playerName: '',
  currentDay: 1,
  completedDays: [],
  dayProgress: {},
  stars: 0,
  hintsUsed: 0,
  totalCorrect: 0,
  totalAttempts: 0,
  conceptMastery: {},
  sessionHistory: [],
  streakDays: 0,
  lastPlayDate: null,
}

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) return { ...defaultState, ...JSON.parse(saved) }
  } catch {}
  return { ...defaultState }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {}
}

export function useGameState() {
  const [state, setState] = useState(loadState)

  const update = useCallback((changes) => {
    setState(prev => {
      const next = typeof changes === 'function' ? changes(prev) : { ...prev, ...changes }
      saveState(next)
      return next
    })
  }, [])

  const setPlayerName = useCallback((name) => {
    update({ playerName: name })
  }, [update])

  const completeDay = useCallback((day) => {
    update(prev => {
      const completedDays = prev.completedDays.includes(day)
        ? prev.completedDays
        : [...prev.completedDays, day]
      const today = new Date().toDateString()
      const isConsecutive = prev.lastPlayDate === new Date(Date.now() - 86400000).toDateString()
      return {
        ...prev,
        completedDays,
        currentDay: Math.max(prev.currentDay, day + 1),
        stars: prev.stars + 3,
        streakDays: isConsecutive ? prev.streakDays + 1 : 1,
        lastPlayDate: today,
      }
    })
  }, [update])

  const recordAnswer = useCallback((day, questionId, correct, usedHint) => {
    update(prev => ({
      ...prev,
      totalCorrect: prev.totalCorrect + (correct ? 1 : 0),
      totalAttempts: prev.totalAttempts + 1,
      hintsUsed: prev.hintsUsed + (usedHint ? 1 : 0),
      dayProgress: {
        ...prev.dayProgress,
        [day]: {
          ...(prev.dayProgress[day] || {}),
          [questionId]: { correct, usedHint, attempts: ((prev.dayProgress[day]?.[questionId]?.attempts) || 0) + 1 }
        }
      }
    }))
  }, [update])

  const updateConceptMastery = useCallback((concept, correct) => {
    update(prev => {
      const current = prev.conceptMastery[concept] || { correct: 0, total: 0 }
      return {
        ...prev,
        conceptMastery: {
          ...prev.conceptMastery,
          [concept]: {
            correct: current.correct + (correct ? 1 : 0),
            total: current.total + 1
          }
        }
      }
    })
  }, [update])

  const resetGame = useCallback(() => {
    const fresh = { ...defaultState }
    saveState(fresh)
    setState(fresh)
  }, [])

  return {
    state,
    setPlayerName,
    completeDay,
    recordAnswer,
    updateConceptMastery,
    resetGame,
  }
}

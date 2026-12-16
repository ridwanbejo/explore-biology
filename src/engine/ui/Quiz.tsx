import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { drawRound, type QuizQuestion, type RoundQuestion } from '../quiz'
import { explorerStore, useExplorerStore } from '../store'
import type { ExplorerConfig, PartInfo, Source } from '../types'
import { SourceLink } from './SourceLink'

interface Answer {
  rq: RoundQuestion
  picked: number
}

interface Spark {
  id: number
  dx: number
  dy: number
  rot: number
  size: number
  delay: number
  color: string
}

const SPARK_COLORS = ['#7ef0a4', '#8fdcff', '#ffe27a', '#c8a6ff', '#ff9fc4']
const LETTERS = ['A', 'B', 'C', 'D']

function makeSparks(count: number): Spark[] {
  return Array.from({ length: count }, (_, id) => {
    const angle = Math.random() * Math.PI * 2
    const dist = 90 + Math.random() * 150
    return {
      id,
      dx: Math.cos(angle) * dist,
      dy: Math.sin(angle) * dist - 40,
      rot: (Math.random() - 0.5) * 720,
      size: 6 + Math.random() * 6,
      delay: Math.random() * 80,
      color: SPARK_COLORS[id % SPARK_COLORS.length],
    }
  })
}

function sourcesFor(question: QuizQuestion, part: PartInfo | undefined): Source[] {
  if (!part) return []
  return question.fun ? [part.funFactSource] : part.sources
}

function verdict(score: number, total: number): { title: string; line: string } {
  const ratio = total === 0 ? 0 : score / total
  if (ratio === 1) return { title: 'Perfect score!', line: 'You got every question right.' }
  if (ratio >= 0.8) return { title: 'Excellent', line: 'You know this one very well.' }
  if (ratio >= 0.6) return { title: 'Good work', line: 'A few facts to revisit below.' }
  if (ratio >= 0.4) return { title: 'Getting there', line: 'Explore the missed parts in 3D, then try again.' }
  return { title: 'Keep exploring', line: 'Click around the model and read the info panel, then try again.' }
}

/** The quiz popup: 10 random questions from the app's bank, instant feedback, and a summary. */
export function Quiz({ config }: { config: ExplorerConfig }) {
  const open = useExplorerStore((s) => s.quizOpen)
  if (!open || !config.quiz || config.quiz.length === 0) return null
  return <QuizDialog config={config} bank={config.quiz} />
}

function QuizDialog({ config, bank }: { config: ExplorerConfig; bank: QuizQuestion[] }) {
  const [round, setRound] = useState<RoundQuestion[]>(() => drawRound(bank))
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [answers, setAnswers] = useState<Answer[]>([])
  const [done, setDone] = useState(false)
  const [sparks, setSparks] = useState<Spark[]>([])
  const [streak, setStreak] = useState(0)
  const dialogRef = useRef<HTMLDivElement>(null)
  const nextRef = useRef<HTMLButtonElement>(null)

  const parts = useMemo(() => new Map(config.parts.map((p) => [p.id, p])), [config.parts])
  const current = round[index]
  const answered = picked !== null
  const isCorrect = answered && picked === current.answerIndex
  const score = answers.filter((a) => a.picked === a.rq.answerIndex).length

  const close = useCallback(() => explorerStore.set({ quizOpen: false }), [])
  const showInModel = useCallback((partId: string) => explorerStore.set({ quizOpen: false, selected: partId }), [])

  const choose = useCallback(
    (i: number) => {
      if (picked !== null || done) return
      const ok = i === current.answerIndex
      setPicked(i)
      setAnswers((a) => [...a, { rq: current, picked: i }])
      setStreak((s) => (ok ? s + 1 : 0))
      setSparks(ok ? makeSparks(24) : [])
    },
    [picked, done, current],
  )

  const next = useCallback(() => {
    if (picked === null) return
    setSparks([])
    if (index + 1 >= round.length) {
      setDone(true)
      // A strong finish gets a small celebration too.
      if (score / round.length >= 0.8) setSparks(makeSparks(30))
    } else {
      setIndex(index + 1)
      setPicked(null)
    }
  }, [picked, index, round.length, score])

  const restart = useCallback(() => {
    setRound(drawRound(bank, undefined, new Set(round.map((r) => r.question.id))))
    setIndex(0)
    setPicked(null)
    setAnswers([])
    setDone(false)
    setSparks([])
    setStreak(0)
  }, [bank, round])

  // Keyboard: 1-4 or A-D answer, Enter continues, Esc closes.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        close()
        return
      }
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const onButton = (e.target as HTMLElement | null)?.tagName === 'BUTTON'
      if (done) return
      const n = '1234'.indexOf(e.key)
      const l = 'abcd'.indexOf(e.key.toLowerCase())
      const i = n >= 0 ? n : e.key.length === 1 ? l : -1
      if (i >= 0 && i < (current?.options.length ?? 0)) {
        e.preventDefault()
        choose(i)
      } else if (e.key === 'Enter' && !onButton && picked !== null) {
        e.preventDefault()
        next()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [close, choose, next, done, picked, current])

  // Focus management: the dialog on open, the Continue button once a question is answered.
  useEffect(() => dialogRef.current?.focus(), [])
  useEffect(() => {
    if (answered) nextRef.current?.focus()
  }, [answered])

  const part = current ? parts.get(current.question.part) : undefined
  const result = verdict(score, round.length)
  const percent = round.length === 0 ? 0 : Math.round((score / round.length) * 100)
  const missed = answers.filter((a) => a.picked !== a.rq.answerIndex)

  return (
    <div className="quiz-backdrop" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      {answered && !isCorrect && <div key={`flash-${index}`} className="quiz-flash" aria-hidden="true" />}
      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="quiz-title"
        className={`quiz-card${answered ? (isCorrect ? ' is-correct' : ' is-wrong') : ''}`}
        key={done ? 'summary' : `q-${index}`}
      >
        <button type="button" className="quiz-close" onClick={close} aria-label="Close quiz">
          ×
        </button>

        {!done && current && (
          <>
            <div className="quiz-head">
              <p className="eyebrow" id="quiz-title">
                Quiz · {config.title}
              </p>
              <div className="quiz-progress" aria-hidden="true">
                <span style={{ width: `${((index + (answered ? 1 : 0)) / round.length) * 100}%` }} />
              </div>
              <div className="quiz-meta">
                <span>
                  Question {index + 1} of {round.length}
                </span>
                <span>
                  Score {score}
                  {streak >= 2 && <b className="quiz-streak"> · {streak} in a row</b>}
                </span>
              </div>
            </div>

            <div className="quiz-tags">
              {part && (
                <span className="quiz-chip">
                  <span className="swatch" style={{ background: part.color }} />
                  {part.name}
                </span>
              )}
              {current.question.fun && <span className="quiz-chip quiz-chip-fun">Did you know?</span>}
            </div>
            <h2 className="quiz-question">{current.question.question}</h2>

            <div className="quiz-options" role="group" aria-label="Answers">
              {current.options.map((option, i) => {
                const state = !answered
                  ? ''
                  : i === current.answerIndex
                    ? ' correct'
                    : i === picked
                      ? ' wrong'
                      : ' dim'
                return (
                  <button
                    key={option}
                    type="button"
                    className={`quiz-option${state}`}
                    disabled={answered}
                    onClick={() => choose(i)}
                  >
                    <span className="quiz-letter">{answered && i === current.answerIndex ? '✓' : answered && i === picked ? '✕' : LETTERS[i]}</span>
                    <span>{option}</span>
                  </button>
                )
              })}
            </div>

            {answered && (
              <div className={`quiz-feedback ${isCorrect ? 'good' : 'bad'}`} role="status" aria-live="polite">
                <p className="quiz-verdict">
                  <span className="quiz-badge" aria-hidden="true">
                    {isCorrect ? '✓' : '✕'}
                  </span>
                  {isCorrect ? 'Correct!' : 'Not quite'}
                  {!isCorrect && (
                    <span className="quiz-answer-line">
                      {' '}
                      The answer is <strong>{current.question.correct}</strong>.
                    </span>
                  )}
                </p>
                <p className="quiz-explain">{current.question.explanation}</p>
                {sourcesFor(current.question, part).length > 0 && (
                  <p className="quiz-sources">
                    Source{sourcesFor(current.question, part).length > 1 ? 's' : ''}:{' '}
                    {sourcesFor(current.question, part).map((s, i) => (
                      <span key={s.url}>
                        {i > 0 && ' · '}
                        <SourceLink source={s} />
                      </span>
                    ))}
                  </p>
                )}
                <div className="quiz-actions">
                  <button type="button" className="quiz-secondary" onClick={() => showInModel(current.question.part)}>
                    Show in 3D
                  </button>
                  <button ref={nextRef} type="button" className="quiz-primary" onClick={next}>
                    {index + 1 >= round.length ? 'See results' : 'Next question'} <kbd>Enter</kbd>
                  </button>
                </div>
              </div>
            )}
            {!answered && <p className="quiz-hint">Pick an answer, or press 1–4.</p>}
          </>
        )}

        {done && (
          <>
            <p className="eyebrow" id="quiz-title">
              Quiz results · {config.title}
            </p>
            <div className="quiz-summary-top">
              <div className="quiz-ring" style={{ ['--pct' as string]: `${percent}%` }} role="img" aria-label={`${score} out of ${round.length}`}>
                <span>
                  {score}
                  <small>/{round.length}</small>
                </span>
              </div>
              <div>
                <h2 className="quiz-question">{result.title}</h2>
                <p className="quiz-explain">
                  {percent}% correct. {result.line}
                </p>
              </div>
            </div>
            <div className="quiz-dots" aria-label="Question results">
              {answers.map((a, i) => (
                <span key={i} className={a.picked === a.rq.answerIndex ? 'ok' : 'no'} title={`Question ${i + 1}: ${a.picked === a.rq.answerIndex ? 'correct' : 'missed'}`}>
                  {i + 1}
                </span>
              ))}
            </div>
            {missed.length > 0 ? (
              <div className="quiz-missed">
                <h3>Review ({missed.length} missed)</h3>
                <ul>
                  {missed.map((a) => {
                    const p = parts.get(a.rq.question.part)
                    return (
                      <li key={a.rq.question.id}>
                        <p className="quiz-missed-q">{a.rq.question.question}</p>
                        <p className="quiz-missed-a">
                          You answered: <s>{a.rq.options[a.picked]}</s>
                        </p>
                        <p className="quiz-missed-a good">Correct: {a.rq.question.correct}</p>
                        <p className="quiz-missed-links">
                          {sourcesFor(a.rq.question, p).map((s, i) => (
                            <span key={s.url}>
                              {i > 0 && ' · '}
                              <SourceLink source={s} />
                            </span>
                          ))}
                          {p && (
                            <button type="button" className="quiz-link" onClick={() => showInModel(p.id)}>
                              Show {p.name} in 3D
                            </button>
                          )}
                        </p>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ) : (
              <p className="quiz-explain">No mistakes to review.</p>
            )}
            <div className="quiz-actions">
              <button type="button" className="quiz-secondary" onClick={close}>
                Back to the model
              </button>
              <button type="button" className="quiz-primary" onClick={restart} autoFocus>
                New quiz (10 new questions)
              </button>
            </div>
            <p className="quiz-hint">Results are not saved anywhere.</p>
          </>
        )}

        {sparks.length > 0 && (
          <div className="quiz-sparks" aria-hidden="true">
            {sparks.map((s) => (
              <span
                key={s.id}
                style={{
                  ['--dx' as string]: `${s.dx}px`,
                  ['--dy' as string]: `${s.dy}px`,
                  ['--rot' as string]: `${s.rot}deg`,
                  width: s.size,
                  height: s.size * 0.6,
                  background: s.color,
                  animationDelay: `${s.delay}ms`,
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

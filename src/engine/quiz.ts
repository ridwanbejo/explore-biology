/**
 * Quiz bank types and the logic that draws a round.
 *
 * Every sub-app ships a static bank of questions written from the facts in its own part data,
 * so each answer can be checked against the same references shown in the info panel. A question
 * names the part it comes from; the quiz looks up that part's sources (or, for "Did you know?"
 * questions, the fun fact's own source) and shows them with the explanation.
 */

export interface QuizQuestion {
  id: string
  /** Id of the part (in the app's config) the question is about. */
  part: string
  question: string
  correct: string
  /** Exactly three plausible but wrong answers. */
  wrong: readonly [string, string, string]
  /** One or two sentences restating the fact, shown after answering. */
  explanation: string
  /** The fact comes from the part's "Did you know?" text, so cite that source instead. */
  fun: boolean
}

/** [part, question, correct answer, three wrong answers, explanation, fun?] */
export type QuizRow = readonly [
  part: string,
  question: string,
  correct: string,
  wrong: readonly [string, string, string],
  explanation: string,
  fun?: true,
]

/** Build a bank from compact rows, numbering the questions `<prefix>-1`, `<prefix>-2`… */
export function quizBank(prefix: string, rows: readonly QuizRow[]): QuizQuestion[] {
  return rows.map(([part, question, correct, wrong, explanation, fun], i) => ({
    id: `${prefix}-${i + 1}`,
    part,
    question,
    correct,
    wrong,
    explanation,
    fun: fun === true,
  }))
}

/** A question as shown in one round: options already shuffled. */
export interface RoundQuestion {
  question: QuizQuestion
  options: string[]
  answerIndex: number
}

export const ROUND_SIZE = 10
const MAX_PER_PART = 2

function shuffle<T>(items: readonly T[]): T[] {
  const a = items.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/**
 * Draw `count` random questions. Questions in `avoid` (the previous round) are only used if the
 * bank has too few others, and no more than two questions come from the same part so a round
 * covers the whole model.
 */
export function drawRound(bank: readonly QuizQuestion[], count = ROUND_SIZE, avoid: ReadonlySet<string> = new Set()): RoundQuestion[] {
  const fresh = shuffle(bank.filter((q) => !avoid.has(q.id)))
  const seen = shuffle(bank.filter((q) => avoid.has(q.id)))
  const picked: QuizQuestion[] = []
  const perPart = new Map<string, number>()
  for (const pool of [fresh, seen]) {
    for (const q of pool) {
      if (picked.length >= count) break
      if ((perPart.get(q.part) ?? 0) >= MAX_PER_PART) continue
      picked.push(q)
      perPart.set(q.part, (perPart.get(q.part) ?? 0) + 1)
    }
  }
  // Tiny banks: relax the per-part limit rather than ask fewer questions.
  for (const q of [...fresh, ...seen]) {
    if (picked.length >= count) break
    if (!picked.includes(q)) picked.push(q)
  }
  return shuffle(picked).map((question) => {
    const options = shuffle([question.correct, ...question.wrong])
    return { question, options, answerIndex: options.indexOf(question.correct) }
  })
}

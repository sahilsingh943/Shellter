export interface Calculator {
  display: string
  stored: number | null
  operator: string | null
  /** The next digit starts a new number. */
  fresh: boolean
}

export const cleared: Calculator = { display: '0', stored: null, operator: null, fresh: true }
export const divideError = 'Cannot divide by zero'

/** Keys in the order of the keypad, four in a row. */
export const calculatorKeys = ['C', '±', '%', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '⌫', '0', '.', '='] as const

const maxDigits = 12

function solve(a: number, operator: string, b: number) {
  if (operator === '+') return a + b
  if (operator === '−') return a - b
  if (operator === '×') return a * b
  return a / b
}

/** Hides floating point leftovers, so 0.1 + 0.2 shows 0.3. */
const show = (value: number) => Number.isFinite(value) ? String(Number(value.toPrecision(maxDigits))) : divideError

export function press(state: Calculator, key: string): Calculator {
  const { display, stored, operator, fresh } = state
  if (key === 'C') return cleared
  if (display === divideError) return /^\d$/.test(key) ? { ...cleared, display: key, fresh: key === '0' } : state
  if (/^\d$/.test(key)) {
    if (fresh || display === '0') return { ...state, display: key, fresh: false }
    return display.replace(/\D/g, '').length < maxDigits ? { ...state, display: display + key } : state
  }
  if (key === '.') {
    if (fresh) return { ...state, display: '0.', fresh: false }
    return display.includes('.') ? state : { ...state, display: `${display}.` }
  }
  if (key === '⌫') return fresh ? state : { ...state, display: /^-?\d$/.test(display) ? '0' : display.slice(0, -1) }
  if (key === '±') return display === '0' ? state : { ...state, display: display.startsWith('-') ? display.slice(1) : `-${display}` }
  if (key === '%') return { ...state, display: show(Number(display) / 100), fresh: true }

  // An operator or "=". Pressing two operators in a row only changes the operator.
  const waiting = operator !== null && stored !== null
  const result = waiting && !(fresh && key !== '=') ? show(solve(stored, operator, Number(display))) : display
  if (result === divideError) return { ...cleared, display: divideError }
  return key === '='
    ? { display: result, stored: null, operator: null, fresh: true }
    : { display: result, stored: Number(result), operator: key, fresh: true }
}

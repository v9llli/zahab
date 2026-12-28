const KEY = 'zahab-plan'

// { answers, days: [[صباح, ظهر, مساء], ...] } — المعرّفات فقط.
export function loadPlan() {
  try {
    return JSON.parse(localStorage.getItem(KEY))
  } catch {
    return null
  }
}

export const isValidPlan = (plan) =>
  Boolean(plan?.answers && Array.isArray(plan.days) && plan.days.length && plan.days.every(Array.isArray))

export function savePlan(plan) {
  try {
    localStorage.setItem(KEY, JSON.stringify(plan))
    return true
  } catch {
    return false
  }
}

const LAST_VISIT_KEY = 'lastVisitAt'

export function getLastVisit() {
  return Number(localStorage.getItem(LAST_VISIT_KEY)) || 0
}

export function setLastVisitNow() {
  localStorage.setItem(LAST_VISIT_KEY, Date.now())
}

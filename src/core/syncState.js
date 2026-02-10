const LAST_SYNC_KEY = 'lastSuccessfulSyncAt'

export function getLastSync() {
  return Number(localStorage.getItem(LAST_SYNC_KEY)) || null
}

export function setLastSyncNow() {
  localStorage.setItem(LAST_SYNC_KEY, Date.now())
}

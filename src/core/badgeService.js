import { countUnreadSinceLastVisit } from './newsBadge'

export async function updateBadge() {
  if (!('setAppBadge' in navigator)){
    console.log('setAppBadge not available.')
    return
  }

  const count = await countUnreadSinceLastVisit()

  if (count > 0) {
    console.log('Badge updated:', count)
    await navigator.setAppBadge(count)
  } else {
    await navigator.clearAppBadge()
  }
}

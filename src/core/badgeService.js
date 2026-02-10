import { countUnreadSinceLastVisit } from './newsBadge'

export async function updateBadge() {
  const count = await countUnreadSinceLastVisit()
  //  console.log((new Date()).toLocaleString(),'News since last visit:', count)
  if (!('setAppBadge' in navigator)) {
    //  console.log('setAppBadge not available.')
    return
  }

  if (count > 0) {
    //    console.log('Badge updated:', count)
    await navigator.setAppBadge(count)
  } else {
    await navigator.clearAppBadge()
  }
}

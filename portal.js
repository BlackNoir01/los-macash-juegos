const shelf = document.querySelector('main')
const player = document.querySelector('#player')
const statusText = player.querySelector('[role="status"]')

function showGame() {
  const game = [...shelf.querySelectorAll('a[id]')].find(link => location.hash === '#jugar/' + link.id)
  player.querySelector('iframe')?.remove()
  if (!game) {
    player.close()
    return
  }

  const frame = document.createElement('iframe')
  frame.title = game.querySelector('strong').textContent
  player.querySelector('#gameName').textContent = frame.title
  statusText.textContent = 'Cargando…'
  if (game.origin === location.origin) {
    frame.allow = 'accelerometer; gyroscope; screen-wake-lock; clipboard-write; camera'
  }
  frame.allowFullscreen = true
  frame.src = game.href
  frame.addEventListener('load', () => {
    // Las páginas de error de red no exponen un documento del mismo origen.
    const failed = game.origin === location.origin && !frame.contentDocument
    frame.hidden = failed
    statusText.textContent = failed ? 'No se pudo abrir el juego. Revisa tu conexión y vuelve a intentarlo.' : ''
  })
  player.append(frame)
  if (!player.open) player.showModal()
}

shelf.addEventListener('click', event => {
  const game = event.target.closest('a[id]')
  if (!game || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  history.pushState({fromShelf: true}, '', '#jugar/' + game.id)
  showGame()
})

function returnHome() {
  // Descarta también las pantallas que el juego añadió a su propio historial.
  player.querySelector('iframe')?.remove()
  player.close()
  if (history.state?.fromShelf && window.navigation?.canGoBack) {
    // Navigation vuelve a la entrada del portal, sin recorrer el historial del iframe.
    window.navigation.back()
  } else if (history.state?.fromShelf) {
    history.back()
  } else {
    history.replaceState(null, '', location.pathname + location.search)
  }
}

player.querySelector('button').addEventListener('click', returnHome)
player.addEventListener('cancel', event => {
  event.preventDefault()
  returnHome()
})
window.addEventListener('popstate', showGame)
showGame()

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('./sw.js', {updateViaCache: 'none'}).catch(error => {
    console.warn('No se pudo guardar el inicio sin conexión.', error)
  })
}

const shelf = document.querySelector('main')
const player = document.querySelector('#player')
const statusText = player.querySelector('[role="status"]')
const installButton = document.querySelector('#install')
const installHelp = document.querySelector('#installHelp')
let installPrompt

installButton.hidden = matchMedia('(display-mode: standalone)').matches || !!navigator.standalone

window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault()
  installPrompt = event
})

window.addEventListener('appinstalled', () => {
  installButton.hidden = true
  installPrompt = null
  installHelp.close()
})

installButton.addEventListener('click', async () => {
  if (installPrompt) {
    const prompt = installPrompt
    installPrompt = null
    try {
      await prompt.prompt()
      return
    } catch {
      // Si el navegador descarta la solicitud, queda la opción del menú.
    }
  }

  const appleMobile = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  installHelp.querySelector('p').textContent = appleMobile
    ? 'Abre el portal en Safari, toca Compartir y elige Añadir a pantalla de inicio. Activa Abrir como app web si aparece y toca Añadir.'
    : 'Busca Instalar aplicación o Añadir a pantalla de inicio en el menú de tu navegador. Si no aparece ninguna opción, comprueba si ya tienes Juegos Macash instalado o abre el portal en Chrome o Edge.'
  installHelp.showModal()
})

function showGame() {
  const game = [...shelf.querySelectorAll('a[id]')].find(link => location.hash === '#jugar/' + link.id)
  player.querySelector('iframe')?.remove()
  if (!game) {
    player.close()
    return
  }

  const frame = document.createElement('iframe')
  frame.title = game.querySelector('strong').textContent
  player.setAttribute('aria-label', frame.title)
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

const sources = {
  impostor: ['index.html', /<title>Impostor\s+(v[\d.]+)<\/title>/i],
  pulso: ['README.md', /^#\s+Pulso\s+(v[\d.]+)/im],
  charadas: ['docs/index.html', /<title>Charadas\s+(v[\d.]+)<\/title>/i]
}

async function refresh(id) {
  const [path, pattern] = sources[id]
  const label = document.querySelector('#' + id + ' small')
  const key = 'version-' + id
  try {
    label.textContent ||= localStorage.getItem(key)
  } catch {}
  try {
    const url = 'https://raw.githubusercontent.com/BlackNoir01/' + id + '/main/' + path + '?minute=' + Math.floor(Date.now() / 60000)
    const response = await fetch(url, {cache: 'no-cache', signal: AbortSignal.timeout(10000)})
    if (!response.ok) throw Error(response.status)
    const version = (await response.text()).match(pattern)?.[1]
    if (!version) throw Error('Versión no encontrada')
    label.textContent = version
    label.title = 'Versión del repositorio'
    localStorage.setItem(key, version)
  } catch {
    label.title = 'Última versión conocida. Sin verificar.'
  }
}

function update() {
  if (!document.hidden) Object.keys(sources).forEach(refresh)
}
update()
document.addEventListener('visibilitychange', update)
setInterval(update, 60000)


// La URL del script identifica la edición publicada de la biblioteca.
const script = document.currentScript.getAttribute('src')
const page = new URL(location.href)
if (page.searchParams.has('_macash')) {
  page.searchParams.delete('_macash')
  history.replaceState(history.state, '', page)
}
page.hash = ''

function canUpdatePage() {
  return !document.hidden && !document.querySelector('#player[open]') && location.protocol !== 'file:'
}

async function checkPage() {
  if (!canUpdatePage()) return
  const url = new URL(page)
  url.searchParams.set('_macash', Math.floor(Date.now() / 60000))
  try {
    const response = await fetch(url, {cache:'no-store', signal:AbortSignal.timeout(10000)})
    if (!response.ok) return
    const html = await response.text()
    const next = html.match(/src="(versions\.js\?v=[\d.]+)"/)?.[1]
    if (canUpdatePage() && next && next.localeCompare(script, 'en', {numeric:true}) > 0) location.replace(url)
  } catch {
    // Mantener la biblioteca disponible si se pierde la conexión.
  }
}
checkPage()
document.addEventListener('visibilitychange', checkPage)
setInterval(checkPage, 60000)

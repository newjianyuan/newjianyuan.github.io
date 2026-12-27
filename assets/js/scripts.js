const toggle = document.querySelector('#toggle')
const nav = document.querySelector('#nav')
function menu(open) {
  nav.classList.toggle('open', open)
  toggle.setAttribute('aria-expanded', String(open))
}
toggle.onclick = () => menu(!nav.classList.contains('open'))
document.addEventListener('click', e => {
  if (!toggle.contains(e.target)) menu(false)
})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    menu(false)
    toggle.focus()
  }
})
const dialog = document.querySelector('dialog')
document.querySelectorAll('[data-photo]').forEach(button => {
  button.onclick = () => {
    const photo = button.querySelector('img')
    dialog.querySelector('img').src = photo.src
    dialog.querySelector('img').alt = photo.alt
    dialog.querySelector('p').textContent = button.nextElementSibling.innerText.replace('\n',' · ')
    dialog.showModal()
  }
})
dialog.onclick = () => dialog.close()

const filters = document.querySelectorAll('[data-filter]')
const cases = document.querySelectorAll('[data-category]')
for (const filter of filters) {
  filter.onclick = () => {
    const category = filter.dataset.filter
    for (const button of filters) button.setAttribute('aria-pressed', String(filter === button))
    let visible = 0
    for (const item of cases) {
      item.hidden = !!category && item.dataset.category !== category
      if (!item.hidden) visible++
    }
    const output = document.querySelector('output')
    output.textContent = visible + ' ' + (visible === 1 ? output.dataset.singular : output.dataset.many)
  }
}

const language = document.querySelector('.language')
if (language) {
  const syncSection = () => {
    language.hash = location.hash
  }
  syncSection()
  window.addEventListener('hashchange', syncSection)
}

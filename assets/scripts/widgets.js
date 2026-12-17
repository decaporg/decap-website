// Widgets Navigation Script
// Handles tabbed widget interface with hash-based navigation

document.addEventListener('DOMContentLoaded', function () {
  const nav = document.querySelector('.widgets-nav')
  const buttons = Array.from(document.querySelectorAll('.widgets-nav .button'))
  const widgets = Array.from(document.querySelectorAll('.widgets-content__item'))

  if (!buttons.length || !widgets.length) {
    return
  }

  // "Markdown (deprecated)" -> "markdown", so #Markdown, #markdown and
  // #Markdown%20(deprecated) all find the same tab.
  const normalize = (value) =>
    value
      .toLowerCase()
      .replace(/\(.*?\)/g, '')
      .replace(/[^a-z0-9]/g, '')

  // Accepts #Relation, #relation and #widget-Relation (the form search results link to).
  const widgetFromHash = () => {
    let hash = window.location.hash.slice(1)

    try {
      hash = decodeURIComponent(hash)
    } catch (e) {
      // keep the raw hash
    }

    hash = normalize(hash.replace(/^widget-/i, ''))

    if (!hash) {
      return null
    }

    const match = buttons.find((button) => normalize(button.getAttribute('data-widget') || '') === hash)

    return match ? match.getAttribute('data-widget') : null
  }

  const showWidget = (widgetTitle, historyMode) => {
    widgets.forEach((widget) => {
      widget.style.display = widget.id === `widget-${widgetTitle}` ? 'block' : 'none'
    })

    buttons.forEach((button) => {
      const isActive = button.getAttribute('data-widget') === widgetTitle

      button.classList.toggle('button--active', isActive)
      button.classList.toggle('button--primary', isActive)
      button.classList.toggle('button--grey', !isActive)
    })

    if (historyMode === 'push') {
      window.history.pushState(null, '', `#${widgetTitle}`)
    } else if (historyMode === 'replace') {
      window.history.replaceState(null, '', `#${widgetTitle}`)
    }
  }

  buttons.forEach((button) => {
    button.addEventListener('click', function () {
      const widgetTitle = this.getAttribute('data-widget')

      if (widgetTitle) {
        showWidget(widgetTitle, 'push')
      }
    })
  })

  // On load: open the widget named in the hash, normalizing the URL to #Title,
  // or the first widget without touching the URL.
  const initialWidget = widgetFromHash()

  if (initialWidget) {
    showWidget(initialWidget, 'replace')

    if (nav) {
      nav.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  } else {
    showWidget(buttons[0].getAttribute('data-widget'))
  }

  // Back/forward and links to #Title. Other anchors (headings, skip link) are left alone.
  window.addEventListener('hashchange', function () {
    const widgetTitle = widgetFromHash()

    if (widgetTitle) {
      showWidget(widgetTitle)
    }
  })
})

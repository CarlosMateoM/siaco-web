import type { Directive } from 'vue'

// v-reveal="retraso"  →  el elemento aparece con un desvanecido al entrar en pantalla.
// El valor opcional es el retraso en milisegundos (útil para escalonar tarjetas).
type Retraso = number | undefined

interface ElementoReveal extends HTMLElement {
  _observador?: IntersectionObserver
}

const reveal: Directive<HTMLElement, Retraso> = {
  mounted(el: ElementoReveal, binding) {
    el.classList.add('reveal')
    el.style.setProperty('--reveal-delay', `${binding.value ?? 0}ms`)

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('is-visible')
      return
    }

    const observador = new IntersectionObserver(([entrada]) => {
      if (entrada?.isIntersecting) {
        el.classList.add('is-visible')
        observador.disconnect()
      }
    }, { threshold: 0.15 })

    observador.observe(el)
    el._observador = observador
  },
  unmounted(el: ElementoReveal) {
    el._observador?.disconnect()
  },
}

export default reveal

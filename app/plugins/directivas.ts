import reveal from '~/directives/reveal'
import tilt from '~/directives/tilt'
import parallax from '~/directives/parallax'

// Registra las directivas de animación (v-reveal, v-tilt, v-parallax) en toda la aplicación.
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', reveal)
  nuxtApp.vueApp.directive('tilt', tilt)
  nuxtApp.vueApp.directive('parallax', parallax)
})

// WhatsApp oficial da Sublime-se Soluções. Trocar o número só aqui.
export const WA_NUMBER = '5521998564773'
export const WA_DISPLAY = '+55 21 99856-4773'

export const waLink = (text) =>
  text ? `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}` : `https://wa.me/${WA_NUMBER}`

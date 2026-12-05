// Node 19+ global used by cac (Vite CLI arg parsing).
if (typeof globalThis.CustomEvent === 'undefined') {
  class CustomEvent extends Event {
    constructor(type, options = {}) {
      super(type, options)
      this.detail = options.detail
    }
  }
  globalThis.CustomEvent = CustomEvent
}

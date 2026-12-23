// Safari 14 (unupdated macOS Big Sur) WebKit lacks these; the desk window uses the system WebKit.
if (!Array.prototype.at) {
  Object.defineProperty(Array.prototype, "at", {
    configurable: true,
    writable: true,
    value: function at<T>(this: T[], index: number) {
      const i = Math.trunc(index) || 0
      return this[i < 0 ? this.length + i : i]
    },
  })
}

if (!String.prototype.at) {
  Object.defineProperty(String.prototype, "at", {
    configurable: true,
    writable: true,
    value: function at(this: string, index: number) {
      const i = Math.trunc(index) || 0
      return this.charAt(i < 0 ? this.length + i : i) || undefined
    },
  })
}

if (!Object.hasOwn) {
  Object.defineProperty(Object, "hasOwn", {
    configurable: true,
    writable: true,
    value: (target: object, key: PropertyKey) => Object.prototype.hasOwnProperty.call(target, key),
  })
}

if (typeof globalThis.structuredClone !== "function") {
  globalThis.structuredClone = (<T,>(value: T) => (value === undefined ? value : JSON.parse(JSON.stringify(value)))) as typeof structuredClone
}

export {}

(function () {
  function mounted() {
    return document.documentElement.getAttribute("data-desk-ready") === "1"
  }

  function unsupported() {
    return document.documentElement.hasAttribute("data-desk-unsupported")
  }

  function supports(test) {
    try {
      return !!(window.CSS && CSS.supports && test())
    } catch (error) {
      return false
    }
  }

  function message(lines) {
    var root = document.getElementById("root")
    if (!root) return
    while (root.firstChild) root.removeChild(root.firstChild)
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i]
      var node = document.createElement(line.mono ? "pre" : "p")
      node.style.cssText = line.mono
        ? "margin:0 2rem 2rem;white-space:pre-wrap;font:13px/1.4 ui-monospace,monospace;color:#5c564c"
        : "margin:" + (i === 0 ? "2rem" : "0") + " 2rem 0.75rem;font:16px/1.45 system-ui,sans-serif;color:#26251e"
      node.textContent = line.text
      root.appendChild(node)
    }
  }

  function fail(detail) {
    if (mounted() || unsupported()) return
    var lines = [{ text: "Anointed Staff could not start the desk. Close this window and open the app again." }]
    if (detail) lines.push({ text: String(detail), mono: true })
    message(lines)
  }

  var modernWebKit =
    supports(function () { return CSS.supports("selector(:has(*))") }) ||
    supports(function () { return CSS.supports("color", "oklch(0 0 0)") })

  if (!modernWebKit) {
    document.documentElement.setAttribute("data-desk-unsupported", "1")
    var mac = /Mac/i.test(navigator.platform || navigator.userAgent)
    var advice = mac
      ? "Open System Preferences, then Software Update, install the latest Safari (15.4 or newer) or macOS 12 or newer, then reopen Anointed Staff."
      : "Update your system's WebKit (webkit2gtk 4.1, version 2.36 or newer) through your package manager, then reopen Anointed Staff."
    var show = function () {
      message([
        { text: mac ? "This Mac's Safari/WebKit is too old." : "This system's WebKit is too old." },
        { text: advice },
      ])
    }
    if (document.getElementById("root")) show()
    else document.addEventListener("DOMContentLoaded", show)
    return
  }

  window.addEventListener("error", function (event) {
    fail(event && event.message ? event.message : "Script error")
  })
  window.addEventListener("unhandledrejection", function (event) {
    var reason = event && event.reason
    fail(reason && reason.message ? reason.message : reason)
  })
  window.setTimeout(function () {
    if (!mounted()) fail("The desk script did not finish loading.")
  }, 5000)
})()

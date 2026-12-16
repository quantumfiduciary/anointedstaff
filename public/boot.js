(function () {
  function mounted() {
    return document.documentElement.getAttribute("data-desk-ready") === "1"
  }

  function fail(detail) {
    if (mounted()) return
    var root = document.getElementById("root")
    if (!root) return
    root.replaceChildren()
    var title = document.createElement("p")
    title.style.cssText = "margin:2rem 2rem 0.75rem;font:16px/1.45 system-ui,sans-serif;color:#26251e"
    title.textContent = "Anointed Staff could not start the desk. Close this window and open the app again."
    root.appendChild(title)
    if (detail) {
      var note = document.createElement("pre")
      note.style.cssText = "margin:0 2rem 2rem;white-space:pre-wrap;font:13px/1.4 ui-monospace,monospace;color:#5c564c"
      note.textContent = String(detail)
      root.appendChild(note)
    }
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

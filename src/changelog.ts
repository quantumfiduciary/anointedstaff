export type ChangeEntry = {
  date: string
  title: string
  /** Brief user-facing notes only (What's New + Settings → About). Not a development log. */
  items: string[]
}

/**
 * What's New for readers of the desk.
 * Keep entries short and about what they can do or notice.
 * Do not list source materials, ingest/rights work, packaging, or backend chores —
 * those belong in git history and docs/developer.md.
 */
export const changeLog: ChangeEntry[] = [
  {
    date: "2026-12-23",
    title: "Older Macs (v0.2.5)",
    items: [
      "The desk no longer opens blank on Macs with an older Safari.",
      "If this Mac's Safari is too old for the desk, the window says so and points to Software Update (Safari 15.4 or newer, or macOS 12 or newer).",
    ],
  },
  {
    date: "2026-12-16",
    title: "Mac and Linux desk window (v0.2.4)",
    items: [
      "The Mac and Linux desk now loads the study window after install, instead of opening blank.",
      "If the desk cannot start, the window shows a short error instead of staying empty.",
    ],
  },
  {
    date: "2026-12-15",
    title: "macOS first launch (v0.2.3)",
    items: [
      "The Mac disk image includes a Terminal installer that copies the desk to Applications and opens it.",
      "If macOS says Apple cannot check the app, do not launch it from the disk image — use the installer notes on the Release page.",
    ],
  },
  {
    date: "2026-11-14",
    title: "macOS · Linux installers (v0.2.2)",
    items: [
      "macOS builds are ad-hoc signed and ship as a universal DMG (Apple Silicon and Intel).",
      "If macOS still says the app is damaged, clear quarantine with xattr — see the Release notes.",
      "Linux AppImage needs chmod +x; .deb needs WebKitGTK 4.1.",
    ],
  },
  {
    date: "2026-11-13",
    title: "Phone desk · share sheet",
    items: [
      "Narrow phone layout uses larger taps and safe-area insets; the dock stays the study switcher.",
      "On phone, Settings guides you toward cloud AI and remote search; exports can use the share sheet.",
      "The drawing board asks before loading on small screens so notebooks stay light.",
    ],
  },
  {
    date: "2026-11-11",
    title: "Desktop builds · Windows · Linux · macOS",
    items: [
      "Installers for Windows, Linux, and macOS are on GitHub Releases — pick the build for your machine.",
      "Notes, charts, and API keys still stay on this device by default.",
    ],
  },
  {
    date: "2026-11-09",
    title: "Five looks · quieter Practice",
    items: [
      "New desk looks: Parchment and Ink, alongside Light, Dark, and Mystic. Pick one in Settings → Desk or the View menu.",
      "Practice opens on Temple with a spoken walk. Quiet music can play under Meditate, Listen, and Extra-canon.",
      "Hebrew Hear plays offline letter and name clips in Gematria and Roots when available.",
    ],
  },
  {
    date: "2026-11-09",
    title: "Extra-canon shelf · private by default",
    items: [
      "Extra-canon again opens a wide public-domain shelf beside Scripture, with a credit on each work.",
      "API keys stay in this session unless you choose to remember them. Place search and cloud model tests ask before leaving the machine.",
    ],
  },
  {
    date: "2026-11-01",
    title: "Heavens studies · smarter chat",
    items: [
      "Heavens adds Decans and related sky studies beside Scripture. Cast and Witness stay clocks — not fortunes.",
      "Chat can pack the open passage and stream replies; press Stop anytime.",
    ],
  },
  {
    date: "2026-10-30",
    title: "Practice hub · chart library",
    items: [
      "Practice gathers Temple, Drill, Cards, Meditate, and Journal in one place.",
      "Heavens Cast can save and switch charts; the wheel zooms for a closer look.",
    ],
  },
  {
    date: "2026-10-29",
    title: "Compare · Listen · Draw",
    items: [
      "Compare adds more public-domain witnesses. Listen reads the open chapter aloud.",
      "Notes → Board includes Draw for sketches that stay with your notebook.",
    ],
  },
]

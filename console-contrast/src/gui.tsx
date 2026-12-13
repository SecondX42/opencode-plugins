import { Plugin, Style } from "@opencode/plugin/gui"
import css from "./console-contrast.css?inline"

/**
 * `./gui-experimental` entry: runs in every OpenCode Desktop window.
 *
 * The terminal UI colors markdown elements separately (headings, bold text,
 * inline code, links), while the desktop transcript paints them with a single
 * text token. This contribution puts the terminal colors back on top of the
 * desktop markdown renderer.
 */

/**
 * File and diff cards render inside a `diffs-container` shadow root, so page
 * CSS cannot reach them. The terminal never soft-wraps code, but the viewer
 * defaults to the wrapped layout when the app asks for it. Flip the shadow
 * `pre` back to `data-overflow=scroll`, which is the viewer's own sideways
 * scrolling layout, and re-apply it if a render resets the attribute.
 */
const SCROLL_OVERFLOW = "scroll"

const unwrap = (root: ShadowRoot) => {
  for (const pre of root.querySelectorAll<HTMLElement>("pre[data-overflow=wrap]")) {
    pre.dataset.overflow = SCROLL_OVERFLOW
  }
}

export default Plugin.define({
  setup(ctx) {
    ctx.add(Style, css)

    const watching = new WeakSet<ShadowRoot>()
    const observers: MutationObserver[] = []

    const watch = (root: ShadowRoot) => {
      if (watching.has(root)) return
      watching.add(root)
      const observer = new MutationObserver(() => unwrap(root))
      observer.observe(root, {
        subtree: true,
        childList: true,
        attributes: true,
        attributeFilter: ["data-overflow"],
      })
      observers.push(observer)
      unwrap(root)
    }

    const adopt = (node: Element) => {
      if (node.localName !== "diffs-container") return
      const root = (node as HTMLElement).shadowRoot
      if (root) watch(root)
    }

    const scan = (scope: ParentNode) => {
      for (const node of scope.querySelectorAll("diffs-container")) adopt(node)
    }

    scan(document)
    const observer = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node.nodeType !== Node.ELEMENT_NODE) continue
          const element = node as Element
          adopt(element)
          scan(element)
        }
      }
    })
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      for (const item of observers) item.disconnect()
    }
  },
})

import { useEffect } from 'react'
import { nbsp } from '@/lib/nbsp.js'

const SKIP = 'script,style,textarea,input,code,pre,[data-no-nbsp]'

function fix(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  const nodes = []
  while (walker.nextNode()) nodes.push(walker.currentNode)
  for (const node of nodes) {
    if (node.parentElement?.closest(SKIP)) continue
    const next = nbsp(node.nodeValue)
    if (next !== node.nodeValue) node.nodeValue = next
  }
}

/**
 * The single place for non-breaking spaces across the site (content from JSX and data files): processes text nodes
 * on start and after every DOM change. React compares its own values, so it does not overwrite the corrected text.
 */
export function useNbsp() {
  useEffect(() => {
    let frame = 0
    const pending = new Set()
    const run = () => {
      frame = 0
      for (const node of pending) if (node.isConnected) fix(node)
      pending.clear()
    }
    const observer = new MutationObserver((records) => {
      for (const record of records) {
        if (record.type === 'characterData') pending.add(record.target.parentElement ?? record.target)
        else for (const added of record.addedNodes) pending.add(added.nodeType === 1 ? added : added.parentElement)
      }
      pending.delete(null)
      if (!frame) frame = requestAnimationFrame(run)
    })
    fix(document.body)
    observer.observe(document.body, { childList: true, subtree: true, characterData: true })
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [])
}

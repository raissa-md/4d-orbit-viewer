// src/mcp-main.jsx
// Reconstructed from the deployed dist-mcp bundle, with the MCP-parameter fix applied.
// Lines marked "KEEP" should match whatever your current file has (import paths / names).

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  App,
  PostMessageTransport,          // KEEP: whatever transport you pass to app.connect() today
  applyDocumentTheme,            // KEEP: your current theme/style/font helpers
  applyHostStyleVariables,
  applyHostFonts,
} from '@modelcontextprotocol/ext-apps'
import Root from './App.jsx'     // KEEP: your current root component import

/* global __MCP_APP__ */
// CHANGED: was `window.location.origin === "null"`, which is false in Claude
// (the frame origin is https://<hash>.claudemcpcontent.com).
// __MCP_APP__ is defined only in vite.config.mcp.js.
const isMcpApp = typeof __MCP_APP__ !== 'undefined' && __MCP_APP__

// NEW: convert ISO "2026-12-01T00:00:00Z" to the compact "20261201T000000Z" your date parser expects
const isoToCompact = (s) =>
  s && s.includes('-') ? s.replace(/[-:]/g, '').replace(/\.\d+/, '') : s

// NEW: map tool arguments / structuredContent to the keys the viewer already reads
function normalize(p = {}) {
  const obs = p.observatories ?? p.spacecraft
  return {
    start: isoToCompact(p.start),
    stop: isoToCompact(p.stop ?? p.end),
    spacecraft: Array.isArray(obs) ? obs.join(';') : obs,
  }
}

// CHANGED: wait for the tool result before returning,
// instead of returning {} immediately after connect()
async function initMcpApp() {
  const app = new App({ name: '4D Orbit Viewer', version: '1.0.1' }, {}, { autoResize: false })

  let fromInput = null
  const fromResult = new Promise((resolve) => {
    app.ontoolinput = (n) => {
      console.log('MCP App: Received tool input', n)
      fromInput = normalize(n.arguments)
    }
    app.ontoolresult = (n) => {
      console.log('MCP App: Received tool result', n)
      let sc = n.structuredContent ?? {}
      if (sc.structuredContent) sc = sc.structuredContent   // tolerate a double-wrapped result
      resolve(normalize(n.structuredContent ?? {}))
    }
  })

  // KEEP: unchanged from your current file
  app.onhostcontextchanged = (n) => {
    console.log('MCP App: Host context changed', n)
/*
    if (n.theme) applyDocumentTheme(n.theme)
    if (n.styles?.variables) applyHostStyleVariables(n.styles.variables)
    if (n.styles?.css?.fonts) applyHostFonts(n.styles.css.fonts)
    if (n.safeAreaInsets) {
      const { top, right, bottom, left } = n.safeAreaInsets
      document.body.style.padding = `${top}px ${right}px ${bottom}px ${left}px`
    }
*/
  }
  app.onteardown = async () => {
    console.log('MCP App: Teardown requested')
    return {}
  }

  await app.connect(new PostMessageTransport())   // KEEP: your existing connect line
  window.mcpApp = app

  // Use the tool result; fall back to the tool input if no result arrives within 5 seconds
  const timeout = new Promise((r) => setTimeout(() => r(fromInput ?? {}), 5000))
  return Promise.race([fromResult, timeout])
}

// KEEP: non-MCP path (unchanged)
async function getUrlParams() {
  return Object.fromEntries(new URL(location.href).searchParams)
}

async function init() {
  try {
    console.log('4D Orbit Viewer initializing...', { isMcpApp })
    const params = isMcpApp ? await initMcpApp() : await getUrlParams()
    window.orbitViewerParams = params
    window.isMcpApp = isMcpApp
    console.log('4D Orbit Viewer initialized with params:', params)
    createRoot(document.getElementById('root')).render(
      <StrictMode>
        <Root />
      </StrictMode>
    )
  } catch (err) {
    console.error('Failed to initialize 4D Orbit Viewer:', err)
  }
}

init().catch(console.error)

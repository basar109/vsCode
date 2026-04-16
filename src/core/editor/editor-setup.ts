import { EditorView, basicSetup } from "codemirror"
import { javascript } from "@codemirror/lang-javascript"
import { python } from "@codemirror/lang-python"
import { html } from "@codemirror/lang-html"
import { cpp } from "@codemirror/lang-cpp"
import { java } from "@codemirror/lang-java"
import { oneDark } from "@codemirror/theme-one-dark"
import { EditorState, Compartment } from "@codemirror/state"

let language = new Compartment()
let themeCompartment = new Compartment()

function getLanguage(lang: string) {
  switch (lang) {
    case 'javascript':
    case 'typescript':
      return javascript({ typescript: lang === 'typescript' })
    case 'python':
      return python()
    case 'html':
      return html()
    case 'cpp':
      return cpp()
    case 'java':
      return java()
    default:
      return javascript()
  }
}

const view = new EditorView({
  doc: "",
  extensions: [
    basicSetup,
    language.of(javascript()),
    themeCompartment.of(oneDark),
    EditorView.updateListener.of((update) => {
      if (update.docChanged) {
        // @ts-ignore
        window.ReactNativeWebView.postMessage(JSON.stringify({
          type: 'change',
          content: update.state.doc.toString()
        }))
      }
    })
  ],
  parent: document.body
})

// @ts-ignore
window.editor = {
  setContent: (content: string) => {
    view.dispatch({
      changes: { from: 0, to: view.state.doc.length, insert: content }
    })
  },
  setLanguage: (lang: string) => {
    view.dispatch({
      effects: language.reconfigure(getLanguage(lang))
    })
  },
  setTheme: (theme: 'light' | 'dark') => {
      // For now we use oneDark as default, could add more themes
      // view.dispatch({ effects: themeCompartment.reconfigure(theme === 'dark' ? oneDark : []) })
  }
}

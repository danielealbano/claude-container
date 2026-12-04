import {
  HighlightStyle,
  LanguageDescription,
  syntaxHighlighting,
} from '@codemirror/language'
import { languages } from '@codemirror/language-data'
import {
  Compartment,
  countColumn,
  EditorState,
  RangeSetBuilder,
} from '@codemirror/state'
import {
  Decoration,
  type DecorationSet,
  EditorView,
  highlightSpecialChars,
  lineNumbers,
} from '@codemirror/view'
import { tags } from '@lezer/highlight'

const look = EditorView.theme({
  '&': { color: 'var(--ink)', backgroundColor: 'transparent' },
  '.cm-scroller': { fontFamily: 'inherit', lineHeight: 'inherit' },
  '.cm-content': { padding: '0.75rem 0' },
  '.cm-line': { padding: '0 0.75rem' },
  '.cm-gutters': {
    color: 'var(--ink-3)',
    backgroundColor: 'transparent',
    borderRight: '1px solid var(--line)',
  },
  '.cm-lineNumbers .cm-gutterElement': { padding: '0 0.5rem 0 0.75rem' },
  '.cm-specialChar': { color: 'var(--danger)' },
})

const colours = HighlightStyle.define([
  { tag: tags.comment, color: 'var(--ink-3)' },
  { tag: [tags.keyword, tags.tagName], color: 'var(--code-keyword)' },
  {
    tag: [
      tags.string,
      tags.character,
      tags.regexp,
      tags.escape,
      tags.attributeValue,
      tags.inserted,
    ],
    color: 'var(--code-string)',
  },
  {
    tag: [
      tags.number,
      tags.bool,
      tags.null,
      tags.atom,
      tags.unit,
      tags.color,
      tags.typeName,
      tags.className,
      tags.namespace,
    ],
    color: 'var(--code-value)',
  },
  {
    tag: [
      tags.operator,
      tags.punctuation,
      tags.meta,
      tags.processingInstruction,
    ],
    color: 'var(--ink-2)',
  },
  {
    tag: [tags.url, tags.link],
    color: 'var(--code-keyword)',
    textDecoration: 'underline',
  },
  { tag: [tags.deleted, tags.invalid], color: 'var(--danger)' },
  { tag: [tags.heading, tags.strong], fontWeight: '600' },
])

const language = new Compartment()

function hung(columns: number): Decoration {
  return Decoration.line({
    attributes: {
      style: `text-indent:-${columns}ch;padding-left:calc(0.75rem + ${columns}ch)`,
    },
  })
}

function hangingIndents(state: EditorState): DecorationSet {
  const marks = new RangeSetBuilder<Decoration>()
  const known = new Map<number, Decoration>()
  let from = 0
  for (const text of state.doc.iterLines()) {
    const columns = countColumn(text, state.tabSize, text.search(/\S|$/))
    if (columns > 0) {
      const mark = known.get(columns) ?? hung(columns)
      known.set(columns, mark)
      marks.add(from, from, mark)
    }
    from += text.length + 1
  }
  return marks.finish()
}

export function openCode(host: HTMLElement, text: string, name: string) {
  const view = new EditorView({
    parent: host,
    state: EditorState.create({
      doc: text,
      extensions: [
        EditorState.readOnly.of(true),
        EditorView.editable.of(false),
        EditorView.lineWrapping,
        EditorView.decorations.compute([], hangingIndents),
        lineNumbers(),
        highlightSpecialChars(),
        look,
        syntaxHighlighting(colours),
        language.of([]),
      ],
    }),
  })
  let open = true
  LanguageDescription.matchFilename(languages, name)
    ?.load()
    .then(
      (support) => {
        if (open) view.dispatch({ effects: language.reconfigure(support) })
      },
      () => undefined,
    )
  return () => {
    open = false
    view.destroy()
  }
}

"use client";

import { useEffect } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

interface Props {
  value: string;
  onChange: (html: string) => void;
  id?: string;
}

const btn = (active: boolean) =>
  `px-2.5 py-1 rounded-lg text-sm font-semibold transition-colors ${
    active
      ? "bg-myth-600 text-white dark:bg-night-500"
      : "bg-parchment-100 text-parchment-800 hover:bg-parchment-200 dark:bg-night-700 dark:text-night-100 dark:hover:bg-night-600"
  }`;

/** Editor de texto enriquecido con solo lo que admite la web: negrita, cursiva, H2, H3, listas y enlaces. */
export default function RichTextEditor({ value, onChange, id }: Props) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        link: { openOnClick: false, autolink: true, protocols: ["https"], HTMLAttributes: { rel: "noopener noreferrer" } },
        blockquote: false,
        code: false,
        codeBlock: false,
        horizontalRule: false,
        strike: false,
        underline: false,
      }),
    ],
    content: value,
    editorProps: {
      attributes: {
        ...(id ? { id } : {}),
        class:
          "rich-text min-h-[10rem] max-h-[24rem] overflow-y-auto px-4 py-3 outline-none text-sm leading-relaxed text-parchment-900 dark:text-night-100",
      },
    },
    onUpdate: ({ editor }) => onChange(editor.isEmpty ? "" : editor.getHTML()),
  });

  // Si el valor cambia desde fuera (p. ej. al abrir otro elemento), se refleja en el editor.
  useEffect(() => {
    if (editor && value !== (editor.isEmpty ? "" : editor.getHTML())) {
      editor.commands.setContent(value, { emitUpdate: false });
    }
  }, [value, editor]);

  if (!editor) {
    return <div className="min-h-[10rem] rounded-xl border border-parchment-300 dark:border-night-600" />;
  }

  function setLink() {
    if (!editor) return;
    const previous = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt("Dirección del enlace (https://… o /ruta)", previous ?? "https://");
    if (url === null) return;
    if (url.trim() === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange("link").setLink({ href: url.trim() }).run();
  }

  return (
    <div className="rounded-xl border border-parchment-300 dark:border-night-600 bg-white dark:bg-night-800 overflow-hidden focus-within:ring-2 focus-within:ring-myth-400/30 dark:focus-within:ring-night-400/30">
      <div className="flex flex-wrap gap-1.5 p-2 border-b border-parchment-200 dark:border-night-700" role="toolbar" aria-label="Formato del texto">
        <button type="button" className={btn(editor.isActive("bold"))} onClick={() => editor.chain().focus().toggleBold().run()} aria-label="Negrita" aria-pressed={editor.isActive("bold")}>
          <strong>N</strong>
        </button>
        <button type="button" className={btn(editor.isActive("italic"))} onClick={() => editor.chain().focus().toggleItalic().run()} aria-label="Cursiva" aria-pressed={editor.isActive("italic")}>
          <em>C</em>
        </button>
        <button type="button" className={btn(editor.isActive("heading", { level: 2 }))} onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} aria-label="Título grande" aria-pressed={editor.isActive("heading", { level: 2 })}>
          H2
        </button>
        <button type="button" className={btn(editor.isActive("heading", { level: 3 }))} onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} aria-label="Título mediano" aria-pressed={editor.isActive("heading", { level: 3 })}>
          H3
        </button>
        <button type="button" className={btn(editor.isActive("bulletList"))} onClick={() => editor.chain().focus().toggleBulletList().run()} aria-label="Lista con viñetas" aria-pressed={editor.isActive("bulletList")}>
          • Lista
        </button>
        <button type="button" className={btn(editor.isActive("orderedList"))} onClick={() => editor.chain().focus().toggleOrderedList().run()} aria-label="Lista numerada" aria-pressed={editor.isActive("orderedList")}>
          1. Lista
        </button>
        <button type="button" className={btn(editor.isActive("link"))} onClick={setLink} aria-label="Enlace" aria-pressed={editor.isActive("link")}>
          Enlace
        </button>
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}

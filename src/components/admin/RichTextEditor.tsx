'use client'
import { useEffect, useRef, useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import { Table } from "@tiptap/extension-table";
import { TableRow } from "@tiptap/extension-table-row";
import { TableHeader } from "@tiptap/extension-table-header";
import { TableCell } from "@tiptap/extension-table-cell";
import MediaPickerModal from "./MediaPickerModal";
import styles from "./admin.module.css";

interface RichTextEditorProps {
    value: string;
    onChange: (html: string) => void;
    placeholder?: string;
}

function cleanPastedHtml(html: string): string {
    return html
        .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "")
        .replace(/\s+(?:style|class|bgcolor|width|height|border|cellpadding|cellspacing|align|valign|data-[a-z0-9-]+)\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "");
}

export default function RichTextEditor({ value, onChange, placeholder }: RichTextEditorProps) {
    const [mediaOpen, setMediaOpen] = useState(false);
    const [tableMenuOpen, setTableMenuOpen] = useState(false);
    const [tableRows, setTableRows] = useState(3);
    const [tableCols, setTableCols] = useState(3);
    const [withHeaderRow, setWithHeaderRow] = useState(true);
    const [selectedImgAlt, setSelectedImgAlt] = useState<string | null>(null);
    const [uploadingInline, setUploadingInline] = useState(false);
    const [inlineError, setInlineError] = useState("");
    const tableWrapRef = useRef<HTMLDivElement>(null);
    const inlineFileRef = useRef<HTMLInputElement>(null);

    const editor = useEditor({
        immediatelyRender: false,
        extensions: [
            StarterKit.configure({
                heading: { levels: [2, 3, 4] },
                link: false,
                underline: false,
            }),
            Underline,
            Link.configure({
                openOnClick: false,
                HTMLAttributes: { rel: "noopener noreferrer" },
            }),
            Image.configure({
                HTMLAttributes: { class: "blog-inline-image" },
            }),
            Placeholder.configure({
                placeholder: placeholder || "Write your article content here...",
            }),
            Table.configure({
                resizable: true,
            }),
            TableRow,
            TableHeader,
            TableCell,
        ],
        editorProps: {
            transformPastedHTML(html) {
                return cleanPastedHtml(html);
            },
        },
        content: value || "",
        onUpdate: ({ editor: ed }) => {
            onChange(ed.getHTML());
        },
        onSelectionUpdate: ({ editor: ed }) => {
            if (ed.isActive("image")) {
                setSelectedImgAlt(ed.getAttributes("image").alt || "");
            } else {
                setSelectedImgAlt(null);
            }
        },
    });

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (tableWrapRef.current && !tableWrapRef.current.contains(e.target as Node)) {
                setTableMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    if (!editor) {
        return (
            <div className={styles.editorBox} style={{ borderRadius: 10, color: "#777", fontSize: 14 }}>
                Loading rich text editor...
            </div>
        );
    }

    const addLink = () => {
        const previousUrl = editor.getAttributes("link").href || "";
        const url = window.prompt("Enter link URL (https://... or /...):", previousUrl);
        if (url === null) return;
        if (url.trim() === "") {
            editor.chain().focus().extendMarkRange("link").unsetLink().run();
            return;
        }
        editor.chain().focus().extendMarkRange("link").setLink({ href: url.trim() }).run();
    };

    const handleDirectInlineUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setInlineError("");
        setUploadingInline(true);
        try {
            const fd = new FormData();
            fd.append("file", file);
            const res = await fetch("/api/admin/media", { method: "POST", body: fd });
            const data = await res.json();
            if (!res.ok) {
                setInlineError(data?.error || "Failed to upload image.");
            } else if (data?.asset?.url) {
                const defaultAlt = data.asset.altText || file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
                const alt = window.prompt("Enter image alt text (for accessibility & SEO):", defaultAlt);
                editor
                    .chain()
                    .focus()
                    .setImage({ src: data.asset.url, alt: alt !== null ? alt.trim() : defaultAlt })
                    .run();
            }
        } catch {
            setInlineError("Network error while uploading image.");
        } finally {
            setUploadingInline(false);
            e.target.value = "";
        }
    };

    const insertTable = () => {
        const r = Math.max(1, Math.min(20, Number(tableRows) || 3));
        const c = Math.max(1, Math.min(12, Number(tableCols) || 3));
        editor.chain().focus().insertTable({ rows: r, cols: c, withHeaderRow }).run();
        setTableMenuOpen(false);
    };

    const inTable = editor.isActive("table");

    return (
        <div>
            <div className={styles.editorToolbar} role="toolbar" aria-label="Formatting toolbar">
                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                    className={`${styles.toolbarBtn} ${editor.isActive("heading", { level: 2 }) ? styles.toolbarBtnActive : ""}`}
                    title="Heading 2"
                >
                    H2
                </button>
                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
                    className={`${styles.toolbarBtn} ${editor.isActive("heading", { level: 3 }) ? styles.toolbarBtnActive : ""}`}
                    title="Heading 3"
                >
                    H3
                </button>
                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleHeading({ level: 4 }).run()}
                    className={`${styles.toolbarBtn} ${editor.isActive("heading", { level: 4 }) ? styles.toolbarBtnActive : ""}`}
                    title="Heading 4"
                >
                    H4
                </button>

                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleBold().run()}
                    className={`${styles.toolbarBtn} ${editor.isActive("bold") ? styles.toolbarBtnActive : ""}`}
                    title="Bold"
                >
                    <strong>B</strong>
                </button>
                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                    className={`${styles.toolbarBtn} ${editor.isActive("italic") ? styles.toolbarBtnActive : ""}`}
                    title="Italic"
                >
                    <em>I</em>
                </button>
                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleUnderline().run()}
                    className={`${styles.toolbarBtn} ${editor.isActive("underline") ? styles.toolbarBtnActive : ""}`}
                    title="Underline"
                >
                    <u>U</u>
                </button>
                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleStrike().run()}
                    className={`${styles.toolbarBtn} ${editor.isActive("strike") ? styles.toolbarBtnActive : ""}`}
                    title="Strikethrough"
                >
                    <s>S</s>
                </button>

                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleBulletList().run()}
                    className={`${styles.toolbarBtn} ${editor.isActive("bulletList") ? styles.toolbarBtnActive : ""}`}
                    title="Bullet List"
                >
                    • List
                </button>
                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleOrderedList().run()}
                    className={`${styles.toolbarBtn} ${editor.isActive("orderedList") ? styles.toolbarBtnActive : ""}`}
                    title="Numbered List"
                >
                    1. List
                </button>
                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleBlockquote().run()}
                    className={`${styles.toolbarBtn} ${editor.isActive("blockquote") ? styles.toolbarBtnActive : ""}`}
                    title="Blockquote"
                >
                    Quote
                </button>
                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleCodeBlock().run()}
                    className={`${styles.toolbarBtn} ${editor.isActive("codeBlock") ? styles.toolbarBtnActive : ""}`}
                    title="Code Block"
                >
                    {"</>"} Code
                </button>
                <button
                    type="button"
                    onClick={addLink}
                    className={`${styles.toolbarBtn} ${editor.isActive("link") ? styles.toolbarBtnActive : ""}`}
                    title="Insert or Edit Link"
                >
                    Link
                </button>

                {/* Tables Dropdown */}
                <div className={styles.tableDropdown} ref={tableWrapRef}>
                    <button
                        type="button"
                        onClick={() => setTableMenuOpen((o) => !o)}
                        className={`${styles.toolbarBtn} ${inTable ? styles.toolbarBtnActive : ""}`}
                        aria-expanded={tableMenuOpen}
                        title="Tables Menu"
                    >
                        Table ▾
                    </button>
                    {tableMenuOpen && (
                        <div className={styles.tableMenu}>
                            <div style={{ fontSize: 12, fontWeight: 700, color: "#444" }}>Insert Table</div>
                            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                                <label style={{ fontSize: 12, flex: 1 }}>
                                    Rows
                                    <input
                                        type="number"
                                        min={1}
                                        max={20}
                                        value={tableRows}
                                        onChange={(e) => setTableRows(Number(e.target.value))}
                                        className={styles.fieldInput}
                                        style={{ padding: "5px 8px", marginTop: 2 }}
                                    />
                                </label>
                                <label style={{ fontSize: 12, flex: 1 }}>
                                    Cols
                                    <input
                                        type="number"
                                        min={1}
                                        max={12}
                                        value={tableCols}
                                        onChange={(e) => setTableCols(Number(e.target.value))}
                                        className={styles.fieldInput}
                                        style={{ padding: "5px 8px", marginTop: 2 }}
                                    />
                                </label>
                            </div>
                            <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, cursor: "pointer" }}>
                                <input
                                    type="checkbox"
                                    checked={withHeaderRow}
                                    onChange={(e) => setWithHeaderRow(e.target.checked)}
                                />
                                Include header row
                            </label>
                            <button type="button" onClick={insertTable} className={styles.btnPrimary} style={{ padding: "7px 12px", fontSize: 12, justifyContent: "center" }}>
                                Insert Table
                            </button>

                            <hr style={{ border: 0, borderTop: "1px solid #eee", margin: "2px 0" }} />
                            <div style={{ fontSize: 12, fontWeight: 700, color: "#444" }}>Edit Current Table</div>
                            <button type="button" className={styles.tableMenuBtn} disabled={!inTable} onClick={() => editor.chain().focus().toggleHeaderRow().run()}>
                                Toggle Header Row
                            </button>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
                                <button type="button" className={styles.tableMenuBtn} disabled={!inTable} onClick={() => editor.chain().focus().addRowBefore().run()}>
                                    + Row Above
                                </button>
                                <button type="button" className={styles.tableMenuBtn} disabled={!inTable} onClick={() => editor.chain().focus().addRowAfter().run()}>
                                    + Row Below
                                </button>
                                <button type="button" className={styles.tableMenuBtn} disabled={!inTable} onClick={() => editor.chain().focus().addColumnBefore().run()}>
                                    + Col Left
                                </button>
                                <button type="button" className={styles.tableMenuBtn} disabled={!inTable} onClick={() => editor.chain().focus().addColumnAfter().run()}>
                                    + Col Right
                                </button>
                                <button type="button" className={styles.tableMenuBtn} disabled={!inTable} onClick={() => editor.chain().focus().deleteRow().run()}>
                                    Delete Row
                                </button>
                                <button type="button" className={styles.tableMenuBtn} disabled={!inTable} onClick={() => editor.chain().focus().deleteColumn().run()}>
                                    Delete Col
                                </button>
                                <button type="button" className={styles.tableMenuBtn} disabled={!editor.can().mergeCells()} onClick={() => editor.chain().focus().mergeCells().run()}>
                                    Merge Cells
                                </button>
                                <button type="button" className={styles.tableMenuBtn} disabled={!editor.can().splitCell()} onClick={() => editor.chain().focus().splitCell().run()}>
                                    Split Cell
                                </button>
                            </div>
                            <button
                                type="button"
                                className={styles.btnDanger}
                                style={{ justifyContent: "center" }}
                                disabled={!inTable}
                                onClick={() => { editor.chain().focus().deleteTable().run(); setTableMenuOpen(false); }}
                            >
                                Delete Table
                            </button>
                        </div>
                    )}
                </div>

                {/* Insert Image: Direct Upload + Media Library */}
                <button
                    type="button"
                    onClick={() => setMediaOpen(true)}
                    className={styles.toolbarBtn}
                    title="Insert Image from Media Library"
                >
                    Media Library
                </button>
                <label
                    className={styles.toolbarBtn}
                    style={{ cursor: uploadingInline ? "wait" : "pointer", margin: 0 }}
                    title="Upload image directly from your PC to database"
                >
                    {uploadingInline ? "Uploading..." : "↑ Upload Image"}
                    <input
                        ref={inlineFileRef}
                        type="file"
                        accept="image/*"
                        onChange={handleDirectInlineUpload}
                        style={{ display: "none" }}
                        disabled={uploadingInline}
                    />
                </label>

                <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
                    <button
                        type="button"
                        onClick={() => editor.chain().focus().undo().run()}
                        disabled={!editor.can().undo()}
                        className={styles.toolbarBtn}
                        title="Undo"
                    >
                        ↶ Undo
                    </button>
                    <button
                        type="button"
                        onClick={() => editor.chain().focus().redo().run()}
                        disabled={!editor.can().redo()}
                        className={styles.toolbarBtn}
                        title="Redo"
                    >
                        ↷ Redo
                    </button>
                </div>
            </div>

            {inlineError && (
                <div style={{ background: "#fff1f0", borderLeft: "1.5px solid #e2ddd3", borderRight: "1.5px solid #e2ddd3", padding: "8px 12px", fontSize: 12.5, color: "#c0392b" }}>
                    {inlineError}
                </div>
            )}

            {/* Selected image alt text editor */}
            {selectedImgAlt !== null && (
                <div style={{ background: "#faf7f2", borderLeft: "1.5px solid #e2ddd3", borderRight: "1.5px solid #e2ddd3", padding: "8px 12px", display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                    <span style={{ fontSize: 12.5, fontWeight: 700, color: "#333" }}>Selected Image Alt Text:</span>
                    <input
                        type="text"
                        className={styles.fieldInput}
                        style={{ flex: 1, minWidth: 200, padding: "5px 10px", fontSize: 13 }}
                        value={selectedImgAlt}
                        onChange={(e) => {
                            const val = e.target.value;
                            setSelectedImgAlt(val);
                            editor.chain().updateAttributes("image", { alt: val }).run();
                        }}
                        placeholder="Describe this image for accessibility and SEO"
                    />
                </div>
            )}

            <div
                className={styles.editorBox}
                style={{ cursor: "text" }}
                onClick={() => {
                    if (!editor.isFocused) editor.chain().focus().run();
                }}
            >
                <EditorContent editor={editor} />
            </div>

            <MediaPickerModal
                open={mediaOpen}
                onClose={() => setMediaOpen(false)}
                onSelect={({ url, altText }) => {
                    const alt = window.prompt("Confirm or edit image alt text:", altText || "");
                    editor
                        .chain()
                        .focus()
                        .setImage({ src: url, alt: alt !== null ? alt.trim() : altText })
                        .run();
                }}
            />
        </div>
    );
}

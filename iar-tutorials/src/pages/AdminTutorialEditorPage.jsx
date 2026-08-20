import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../components/ui/Button";
import VisualFrame from "../components/shared/VisualFrame";
import { useMessageBox } from "../context/MessageBoxContext";
import {
  getTutorialOnce,
  updateTutorial,
  deleteTutorial,
  makeChapterId,
} from "../firebase/tutorials";
import "./admin-editor-page.css";

const DEFAULT_CHAPTER = () => ({
  id: makeChapterId(),
  title: "New Chapter",
  content: '# New Chapter\n\nStart writing your content here...\n\n```javascript\nconsole.log("Hello");\n```',
  visual: {
    html: '<div class="box"></div>',
    css: ".box { width: 50px; height: 50px; background: #1a73e8; border-radius: 8px; animation: spin 2s infinite; } @keyframes spin { 100% { transform: rotate(360deg); } }",
    js: "",
  },
});

export default function AdminTutorialEditorPage() {
  const { tutorialId } = useParams();
  const navigate = useNavigate();
  const { showMessage, showConfirm } = useMessageBox();

  const [draft, setDraft] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeChapterIndex, setActiveChapterIndex] = useState(-1);
  const [visualTab, setVisualTab] = useState("html");
  const [saving, setSaving] = useState(false);
  const [previewVisual, setPreviewVisual] = useState(null);
  const [previewKey, setPreviewKey] = useState(0);

  useEffect(() => {
    let active = true;
    getTutorialOnce(tutorialId).then((tutorial) => {
      if (!active) return;
      setDraft(tutorial);
      setActiveChapterIndex(tutorial?.chapters?.length ? 0 : -1);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [tutorialId]);

  const chapter = activeChapterIndex >= 0 ? draft?.chapters?.[activeChapterIndex] : null;

  useEffect(() => {
    const timer = setTimeout(() => {
      setPreviewVisual(chapter?.visual || null);
    }, 300);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapter?.visual?.html, chapter?.visual?.css, chapter?.visual?.js, activeChapterIndex]);

  function updateField(key, value) {
    setDraft((prev) => ({ ...prev, [key]: value }));
  }

  function updateChapterField(key, value) {
    setDraft((prev) => {
      const chapters = [...prev.chapters];
      chapters[activeChapterIndex] = { ...chapters[activeChapterIndex], [key]: value };
      return { ...prev, chapters };
    });
  }

  function updateVisualField(tab, value) {
    setDraft((prev) => {
      const chapters = [...prev.chapters];
      const target = chapters[activeChapterIndex];
      chapters[activeChapterIndex] = { ...target, visual: { ...target.visual, [tab]: value } };
      return { ...prev, chapters };
    });
  }

  function addChapter() {
    setDraft((prev) => {
      const chapters = [...(prev.chapters || []), DEFAULT_CHAPTER()];
      setActiveChapterIndex(chapters.length - 1);
      return { ...prev, chapters };
    });
  }

  function deleteChapter(index) {
    showConfirm({
      title: "Delete Chapter",
      body: `Are you sure you want to delete "${draft.chapters[index].title}"?`,
      confirmLabel: "Delete",
      danger: true,
      onConfirm: () => {
        setDraft((prev) => {
          const chapters = prev.chapters.filter((_, i) => i !== index);
          setActiveChapterIndex((current) => {
            if (chapters.length === 0) return -1;
            return Math.min(current, chapters.length - 1);
          });
          return { ...prev, chapters };
        });
      },
    });
  }

  function moveChapter(index, direction) {
    const newIndex = index + direction;
    setDraft((prev) => {
      if (newIndex < 0 || newIndex >= prev.chapters.length) return prev;
      const chapters = [...prev.chapters];
      [chapters[index], chapters[newIndex]] = [chapters[newIndex], chapters[index]];
      return { ...prev, chapters };
    });
    setActiveChapterIndex(newIndex);
  }

  async function handleSave() {
    setSaving(true);
    try {
      await updateTutorial(tutorialId, {
        title: draft.title,
        description: draft.description,
        status: draft.status,
        icon: draft.icon || "fa-solid fa-code",
        chapters: draft.chapters,
      });
      showMessage({ title: "Saved", body: "Tutorial saved successfully." });
    } catch {
      showMessage({ title: "Save failed", body: "Something went wrong while saving. Try again." });
    } finally {
      setSaving(false);
    }
  }

  function handleDeleteTutorial() {
    showConfirm({
      title: "Delete Tutorial",
      body: "Are you sure you want to delete this entire tutorial? This cannot be undone.",
      confirmLabel: "Delete",
      danger: true,
      onConfirm: async () => {
        await deleteTutorial(tutorialId);
        navigate("/admin");
      },
    });
  }

  if (loading) return null;
  if (!draft) {
    return (
      <main className="editor-page">
        <p>Tutorial not found.</p>
      </main>
    );
  }

  return (
    <main className="editor-page">
      <div className="editor-header">
        <div className="editor-header-left">
          <Button variant="secondary" onClick={() => navigate("/admin")}>
            <i className="fas fa-arrow-left"></i> Back
          </Button>
          <h2>{draft.title}</h2>
        </div>
        <div style={{ display: "flex", gap: "var(--spacing-sm)", flexWrap: "wrap" }}>
          <Button variant="danger" onClick={handleDeleteTutorial}>
            Delete Tutorial
          </Button>
          <Button variant="primary" onClick={handleSave} disabled={saving}>
            <i className="fas fa-save"></i> {saving ? "Saving..." : "Save Tutorial"}
          </Button>
        </div>
      </div>

      <div className="editor-layout">
        <div className="editor-sidebar">
          <div className="form-group">
            <label className="form-label">Tutorial Title</label>
            <input
              className="form-input"
              value={draft.title}
              onChange={(e) => updateField("title", e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Tutorial Description</label>
            <textarea
              className="form-textarea"
              value={draft.description}
              onChange={(e) => updateField("description", e.target.value)}
            />
          </div>
          <div className="editor-grid-2">
            <div className="form-group">
              <label className="form-label">Status</label>
              <select
                className="form-select"
                value={draft.status}
                onChange={(e) => updateField("status", e.target.value)}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Icon class</label>
              <input
                className="form-input"
                placeholder="devicon-react-original"
                value={draft.icon || ""}
                onChange={(e) => updateField("icon", e.target.value)}
              />
            </div>
          </div>

          <Button variant="secondary" className="add-chapter-btn" onClick={addChapter}>
            <i className="fas fa-plus"></i> Add Chapter
          </Button>

          <hr className="editor-divider" />
          <label className="form-label">Chapters</label>
          <div className="chapter-list">
            {draft.chapters.map((ch, idx) => (
              <div
                key={ch.id}
                className={`chapter-item ${idx === activeChapterIndex ? "active" : ""}`}
                onClick={() => setActiveChapterIndex(idx)}
              >
                <span style={{ fontWeight: 500 }}>{ch.title}</span>
                <div className="item-actions">
                  <button
                    className="icon-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      moveChapter(idx, -1);
                    }}
                  >
                    <i className="fas fa-arrow-up"></i>
                  </button>
                  <button
                    className="icon-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      moveChapter(idx, 1);
                    }}
                  >
                    <i className="fas fa-arrow-down"></i>
                  </button>
                  <button
                    className="icon-btn"
                    style={{ color: "var(--color-error)" }}
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteChapter(idx);
                    }}
                  >
                    <i className="fas fa-trash"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {chapter ? (
            <>
              <hr className="editor-divider" />
              <div className="form-group">
                <label className="form-label">Chapter Title</label>
                <input
                  className="form-input"
                  value={chapter.title}
                  onChange={(e) => updateChapterField("title", e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Chapter Content (Markdown)</label>
                <textarea
                  className="form-textarea chapter-content-textarea"
                  value={chapter.content}
                  onChange={(e) => updateChapterField("content", e.target.value)}
                />
              </div>

              <label className="form-label" style={{ display: "block", marginBottom: "var(--spacing-xs)" }}>
                Visual Illustration
              </label>
              <div className="visual-editor-tabs">
                {["html", "css", "js"].map((tab) => (
                  <button
                    key={tab}
                    className={visualTab === tab ? "active" : ""}
                    onClick={() => setVisualTab(tab)}
                  >
                    {tab.toUpperCase()}
                  </button>
                ))}
              </div>
              <textarea
                className="form-textarea visual-code-textarea"
                value={chapter.visual[visualTab] || ""}
                onChange={(e) => updateVisualField(visualTab, e.target.value)}
              />
            </>
          ) : (
            <div className="chapter-empty">
              <i className="fas fa-book-open"></i>
              No chapters yet. Click &quot;Add Chapter&quot; to begin.
            </div>
          )}
        </div>

        <div className="preview-container">
          <div className="preview-header">
            <span>Live Preview</span>
            <div className="preview-controls">
              <button onClick={() => setPreviewKey((k) => k + 1)}>
                <i className="fas fa-redo"></i> Restart
              </button>
            </div>
          </div>
          {previewVisual ? (
            <VisualFrame
              key={previewKey}
              className="preview-iframe"
              html={previewVisual.html}
              css={previewVisual.css}
              js={previewVisual.js}
            />
          ) : (
            <div className="preview-placeholder">Select a chapter to see the visual preview</div>
          )}
        </div>
      </div>
    </main>
  );
}

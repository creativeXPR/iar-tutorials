import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import VisualFrame from "../components/shared/VisualFrame";
import MarkdownContent from "../components/shared/MarkdownContent";
import InquiryPanel from "../components/inquiries/InquiryPanel";
import Button from "../components/ui/Button";
import { subscribeTutorial } from "../firebase/tutorials";
import "./tutorial-page.css";

export default function TutorialPage() {
  const { tutorialId } = useParams();
  // Remounted whenever the tutorial changes so chapter/nav state resets for free.
  return <TutorialView key={tutorialId} tutorialId={tutorialId} />;
}

function TutorialView({ tutorialId }) {
  const [tutorial, setTutorial] = useState(null);
  const [loading, setLoading] = useState(true);
  const [chapterIndex, setChapterIndex] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);
  const [inquiriesOpen, setInquiriesOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeTutorial(tutorialId, (data) => {
      setTutorial(data);
      setLoading(false);
    });
    return unsubscribe;
  }, [tutorialId]);

  const chapters = tutorial?.chapters || [];
  const chapter = chapters[chapterIndex];

  function goToChapter(index) {
    if (index < 0 || index >= chapters.length || fadeOut) return;
    setFadeOut(true);
    setTimeout(() => {
      setChapterIndex(index);
      setFadeOut(false);
    }, 250);
  }

  useEffect(() => {
    function handleKeyDown(event) {
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (event.key === "ArrowLeft") goToChapter(chapterIndex - 1);
      if (event.key === "ArrowRight") goToChapter(chapterIndex + 1);
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapterIndex, chapters.length, fadeOut]);

  if (loading) return null;

  if (!tutorial) {
    return (
      <main className="tutorial-page">
        <p className="tutorial-not-found">Tutorial not found.</p>
      </main>
    );
  }

  return (
    <main className="tutorial-page">
      {chapter ? (
        <div className={`tutorial-chapter ${fadeOut ? "fade-out" : ""}`}>
          <section className="chapter-visual">
            <div className="visual-scene">
              <VisualFrame
                className="visual-iframe"
                html={chapter.visual?.html}
                css={chapter.visual?.css}
                js={chapter.visual?.js}
              />
            </div>
          </section>

          <article className="chapter-content">
            <div className="chapter-label">
              Chapter {String(chapterIndex + 1).padStart(2, "0")}
            </div>
            <h1 className="chapter-title">{chapter.title}</h1>
            <MarkdownContent content={chapter.content} />

            <div className="chapter-navigation">
              <button
                className="nav-btn"
                onClick={() => goToChapter(chapterIndex - 1)}
                disabled={chapterIndex === 0}
              >
                <i className="fas fa-arrow-left"></i> Previous
              </button>
              <button
                className="nav-btn"
                onClick={() => goToChapter(chapterIndex + 1)}
                disabled={chapterIndex === chapters.length - 1}
              >
                Next <i className="fas fa-arrow-right"></i>
              </button>
            </div>
          </article>
        </div>
      ) : (
        <p className="tutorial-not-found">This tutorial has no chapters yet.</p>
      )}

      <Button
        variant="primary"
        className="inquiries-fab"
        onClick={() => setInquiriesOpen(true)}
      >
        <i className="fas fa-comment-dots"></i> Inquiries
      </Button>

      <InquiryPanel
        tutorialId={tutorialId}
        tutorialTitle={tutorial.title}
        open={inquiriesOpen}
        onClose={() => setInquiriesOpen(false)}
      />
    </main>
  );
}

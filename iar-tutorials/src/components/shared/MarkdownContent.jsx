import { renderMarkdown, handleCodeCopyClick } from "../../utils/markdown";
import "./markdown-content.css";

export default function MarkdownContent({ content, className = "" }) {
  return (
    <div
      className={`markdown-content ${className}`.trim()}
      onClick={handleCodeCopyClick}
      dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }}
    />
  );
}

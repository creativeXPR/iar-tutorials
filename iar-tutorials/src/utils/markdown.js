import { Marked } from "marked";
import DOMPurify from "dompurify";
import hljs from "highlight.js";
import "highlight.js/styles/vs2015.css";

const marked = new Marked({
  breaks: true,
  renderer: {
    code({ text, lang }) {
      const language = hljs.getLanguage(lang) ? lang : undefined;
      const highlighted = language
        ? hljs.highlight(text, { language }).value
        : hljs.highlightAuto(text).value;

      return (
        `<div class="code-block-wrapper">` +
        `<button type="button" class="code-copy-btn">Copy</button>` +
        `<pre class="code-block-content"><code class="hljs${language ? ` language-${language}` : ""}">` +
        `${highlighted}</code></pre>` +
        `</div>`
      );
    },
  },
});

const SANITIZE_OPTIONS = {
  ADD_ATTR: ["target"],
};

export function renderMarkdown(markdownText) {
  if (!markdownText) return "";
  const rawHtml = marked.parse(markdownText);
  return DOMPurify.sanitize(rawHtml, SANITIZE_OPTIONS);
}

export function handleCodeCopyClick(event) {
  const button = event.target.closest(".code-copy-btn");
  if (!button) return;

  const code = button.parentElement?.querySelector("code");
  if (!code) return;

  navigator.clipboard.writeText(code.textContent || "").then(
    () => {
      const original = button.textContent;
      button.textContent = "Copied!";
      button.classList.add("copied");
      setTimeout(() => {
        button.textContent = original;
        button.classList.remove("copied");
      }, 2000);
    },
    () => {
      button.textContent = "Error";
      setTimeout(() => (button.textContent = "Copy"), 2000);
    }
  );
}

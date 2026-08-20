function buildSrcDoc({ html = "", css = "", js = "" }) {
  return `<!DOCTYPE html>
<html>
<head>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css">
<style>
  body { margin:0; padding:20px; background:transparent; display:flex; justify-content:center; align-items:center; min-height:100vh; box-sizing:border-box; font-family: sans-serif; }
  .visual-scene { width:100%; display:flex; flex-direction:column; align-items:center; }
  ${css}
</style>
</head>
<body>
  <div class="visual-scene">${html}</div>
  <script>
    try { ${js} } catch (e) { console.error(e); }
  </script>
</body>
</html>`;
}

export default function VisualFrame({ html, css, js, className = "" }) {
  return (
    <iframe
      className={className}
      title="Visual preview"
      srcDoc={buildSrcDoc({ html, css, js })}
      sandbox="allow-scripts"
    />
  );
}

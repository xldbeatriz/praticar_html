const htmlCode = document.getElementById("html-code");
const cssCode = document.getElementById("css-code");
const jsCode = document.getElementById("js-code");
const previewFrame = document.getElementById("preview");

function updatePreview() {
  const preview = previewFrame.contentDocument || previewFrame.contentWindow.document;
  preview.open();
  preview.write(`
    ${htmlCode.value}
    <style>${cssCode.value}</style>
    <script>${jsCode.value}<\/script>
  `);
  preview.close();
}

// Atualiza em tempo real
[htmlCode, cssCode, jsCode].forEach(editor => {
  editor.addEventListener("input", updatePreview);
});

// Render inicial
updatePreview();

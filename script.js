const editor = document.getElementById("editor");

// Ladda dokument från localStorage
window.onload = () => {
  const saved = localStorage.getItem("docContent");
  if (saved) editor.innerHTML = saved;
};

function format(command, value = null) {
  document.execCommand(command, false, value);
}

function saveDoc() {
  localStorage.setItem("docContent", editor.innerHTML);
  alert("Dokument sparat!");
}

function clearDoc() {
  if (confirm("Är du säker på att du vill rensa dokumentet?")) {
    editor.innerHTML = "";
    localStorage.removeItem("docContent");
  }
}

// Adds a small "Copy" button to every code block (used mainly for BibTeX citations).
document.querySelectorAll(".post-content pre").forEach(function (pre) {
  var wrap = document.createElement("div");
  wrap.className = "code-wrap";
  pre.parentNode.insertBefore(wrap, pre);
  wrap.appendChild(pre);

  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "copy-btn";
  btn.textContent = "Copy";
  btn.addEventListener("click", function () {
    var text = pre.innerText.replace(/\n$/, "");
    navigator.clipboard.writeText(text).then(function () {
      btn.textContent = "Copied";
      setTimeout(function () { btn.textContent = "Copy"; }, 1500);
    });
  });
  wrap.appendChild(btn);
});

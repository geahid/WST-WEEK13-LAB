var box = document.getElementById("search");
var figures = document.querySelectorAll(".gallery figure");
var message = document.getElementById("noResults");

box.addEventListener("input", function () {
  var term = box.value.trim().toLowerCase();
  var shown = 0;

  figures.forEach(function (fig) {
    var caption = fig.querySelector("figcaption").textContent.toLowerCase();
    var match = caption.includes(term);
    fig.hidden = !match;
    if (match) shown++;
  });

  message.style.display = shown === 0 ? "block" : "none";
});

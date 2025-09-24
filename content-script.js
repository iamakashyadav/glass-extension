
function removeHardsellOverlay() {
  const HardsellOverlay = document.getElementById("HardsellOverlay");
  if (HardsellOverlay) {
    console.log("Removing Hardsell overlay");
    HardsellOverlay.remove();
  }
}

function allowBodyScroll() {
  const body = document.getElementsByClassName("main")[0];
  console.log("fsljf", body);
  body.style.overflow = "auto";
  body.style.position = "relative";
}

(function () {
  console.log(`Extension running on: ${window.location.hostname}`);

  setTimeout(() => {
    removeHardsellOverlay();
    allowBodyScroll();
  }, 5000);
})();

const body = document.body;
const popUp = document.createElement("div");
Object.assign(popUp.style, {
  height: "100vh",
  width: "100vw",
  position: "fixed",
  backgroundColor: "red"
});
body.appendChild(popUp);

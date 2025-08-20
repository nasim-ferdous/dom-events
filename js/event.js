console.log("events");
//  Option 2 for click Event handler
function makeYellow() {
  document.body.style.backgroundColor = "yellow";
}
function makeRed() {
  document.body.style.backgroundColor = "red";
}

// Option 3: get element by id and then set onclick
const btnMakeBlue = document.getElementById("btn-make-blue");
btnMakeBlue.onclick = function makeBlue() {
  document.body.style.backgroundColor = "blue";
};

// option 3: slight different version
const btnMakePurple = document.getElementById("btn-make-purple");
btnMakePurple.onclick = makePurple; // ekhane () diya jabe na. dile
// function call kore dibe diye auto purple hobe.click kora lagbe na
function makePurple() {
  document.body.style.backgroundColor = "purple";
}

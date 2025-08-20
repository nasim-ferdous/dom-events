// console.log("handler");
document.getElementById("title-btn").addEventListener("click", function () {
  const pageTitle = document.getElementById("page-title");
  pageTitle.innerText = "Updated Title";
});

document.getElementById("user-btn").addEventListener("click", function () {
  const userInfoEl = document.getElementById("user-info");
  userInfoEl.innerText = "User LOgged is successfully";
});

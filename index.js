let darkMode = document.getElementById("darkMode");

darkMode.addEventListener("click", function () {
  document.body.classList.toggle("dark-theme");
  if (document.body.classList.contains("dark-theme")) {
    darkMode.classList.replace("fa-moon", "fa-sun");
  } else {
    darkMode.classList.replace("fa-sun", " fa-moon");
  }
});

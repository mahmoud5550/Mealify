let darkMode = document.getElementById("darkMode");

darkMode.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");
  if (document.body.classList.contains("dark-mode")) {
    darkMode.classList.replace("fa-moon", "fa-sun");
  } else {
    darkMode.classList.replace("fa-sun", "fa-moon");
  }
});
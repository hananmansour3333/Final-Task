const welcomeButton = document.getElementById("welcomeBtn");
const themeButton = document.getElementById("themeBtn");
const welcomeMessage = document.getElementById("welcomeMessage");

welcomeButton.addEventListener("click", function () {
    welcomeMessage.textContent = "أهلاً بكِ! نتمنى لكِ قراءة ممتعة ورحلة تعلم مفيدة.";
});

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
});

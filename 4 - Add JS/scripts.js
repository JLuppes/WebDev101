let darkModeButton = document.getElementById("dark-mode-button");
let body = document.body;

darkModeButton.onclick = function(){
    body.classList.toggle('dark-mode')
};

const containerSizeNumber = document.getElementById("container-size");
const slider = document.getElementById("flexslider");
const dataForm = document.getElementById("data-form");

let containerWidth = slider.value;

function updateContainerSize(){
    containerWidth = slider.value;
    containerSizeNumber.textContent = containerWidth;
    dataForm.style.maxWidth = containerWidth+"px";
};

slider.oninput = updateContainerSize;

updateContainerSize();

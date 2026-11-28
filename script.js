"use strict";

let avatar = document.getElementById("avatar");
let name = document.getElementById("name");
let description = document.getElementById("description");
let toggleBtn = document.getElementById("toggle-btn");

toggleBtn.addEventListener("click", function(){
/*
name.textContent = "mikel jordin";
description.textContent = "born a hero, hero?";
avatar.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBzvQ2yQhOYIhAn5R85ZJAvZNEBQiqusXAReiURGS0-2rXFvuGtKnHeiM&s=10";
document.body.classList.remove("hero")
document.body.classList.add("villain")
*/
let isHero = document.body.classList.contains("hero")
if (isHero) {
    document.body.classList.replace("hero", "villain")
    name.textContent = "mikel jordin";
description.textContent = "born a hero, hero?";
avatar.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBzvQ2yQhOYIhAn5R85ZJAvZNEBQiqusXAReiURGS0-2rXFvuGtKnHeiM&s=10";
} else {
    document.body.classList.replace("villain", "hero")
    name.textContent = "John Pork";
description.textContent = "IS calling";
avatar.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYtx2B4Aa32rFv08fQVwVkm0Zw7qJqI2NWBlvJz-9tnPb_cZ1QbWHD12Ef&s=10";
}

});

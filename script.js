const wrapper = document.querySelector('.wrapper');
const loginLink = document.querySelector('.login-link');
const registerLink = document.querySelector('.register-link');
const btnPopup = document.querySelector('.btnLogin-popup');
const close = document.querySelector('.close');

registerLink.addEventListener('click', ()=>{
    wrapper.classList.add('active');
}) 

loginLink.addEventListener('click', ()=>{
    wrapper.classList.remove('active');
}) 

btnPopup.addEventListener('click', ()=>{
    wrapper.classList.add('active-popup');
}) 

close.addEventListener('click', ()=>{
    wrapper.classList.remove('active-popup');
}) 

document.getElementById("frm").addEventListener("keydown", (event) => {
    let elements = [...document.querySelectorAll("#frm input")];
    let activeElementIndex = elements.indexOf(document.activeElement);
    activeElementIndex += {38: -1, 40: 1}[event.keyCode] || 0;
    if (activeElementIndex < 0) activeElementIndex = elements.length -1;
    if (activeElementIndex >= elements.length) activeElementIndex = 0;
    elements[activeElementIndex].focus();
});

document.getElementById("frm-1").addEventListener("keydown", (event) => {
    let elements = [...document.querySelectorAll("#frm-1 input")];
    let activeElementIndex = elements.indexOf(document.activeElement);
    activeElementIndex += {38: -1, 40: 1}[event.keyCode] || 0;
    if (activeElementIndex < 0) activeElementIndex = elements.length -1;
    if (activeElementIndex >= elements.length) activeElementIndex = 0;
    elements[activeElementIndex].focus();
});
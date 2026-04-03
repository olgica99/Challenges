let allLetters = document.querySelectorAll('.keyboard button');
let position = document.querySelector('p');
let spaceButton = document.querySelector('.space-button button');
let inputText = '';

for (let i = 0; i < allLetters.length; i++){
  allLetters[i].classList.add('btn', 'btn-outline-dark', 'text-light', 'px-5', 'mt-3', 'mx-2'); 
}
spaceButton.classList.add('btn', 'btn-outline-dark', 'text-light', 'px-5', 'mt-3', 'mx-2');

allLetters.forEach(el => {
  el.addEventListener('click', HandleClick);
});

spaceButton.addEventListener('click', HandleSpaceButton);

function HandleClick(button) {
  let buttonValue = button.currentTarget.innerText
  inputText += buttonValue
  position.innerText = inputText
};

function HandleSpaceButton() {
  let spaceValue = spaceButton.value
  inputText += spaceValue
  position.innerText = inputText
};


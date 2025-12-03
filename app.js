// computer store random number
let randomNum = Math.floor(Math.random() * 100)  + 1; 

// variable are linked with html 
let guessInput =  document.getElementById('guessInput');
let checkButton = document.getElementById('checkButton');
let result = document.getElementById('result');
let restartButton = document.getElementById('restartButton');

checkButton.onclick = () => {
    let userGuess = Number(guessInput.value);

    if(userGuess === randomNum) {
        result.textContent = "Congratulations! You guessed the correct number.";
        result.style.color = "green";
        checkButton.disabled = true;
        restartButton.style.display = "block";
    } else if(userGuess < randomNum) {
        result.textContent = "Too low! Try again.";
        result.style.color = "red";
    } else if(userGuess > randomNum) {
        result.textContent = "Too high! Try again.";
    } else {
        result.textContent = "Please enter a valid number between 1 and 100.";
    }
}

guessInput.value = '';  //clear input
guessInput.focus(); //refocus input


restartButton.onclick = () => {
    randomNum = Math.floor(Math.random() * 100) + 1; 
    result.textContent = '';
    checkButton.disabled = false;
    restartButton.style.display = "none";
    guessInput.value = '';
    guessInput.focus();
}   
/* const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"];
 */
const letters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"]
const symbols = ["~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"]
const numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]

const pwBtnEl = document.getElementById("pw-btn")
const pwOneEl = document.getElementById("pw1")
const pwTwoEl = document.getElementById("pw2")
const passwordLengthEl = document.getElementById("password-length")
const symbolsEl = document.getElementById("symbols-checkbox")
const numbersEl = document.getElementById("numbers-checkbox")


function generatePassword() {
    let result = ''
    let characters = [...letters]

    if (symbolsEl.checked) {
        characters = characters.concat(symbols)
    }

    if (numbersEl.checked) {
        characters = characters.concat(numbers)
    }
 
    for (let i = 0; i < passwordLengthEl.value; i++) {
        result += characters[Math.floor(Math.random() * characters.length)]
    }
    return result
}

function generateRandomPassword() {
    pwOneEl.textContent = generatePassword()
    pwTwoEl.textContent = generatePassword()
}

pwBtnEl.addEventListener("click", generateRandomPassword);
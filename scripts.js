function begingame() {
let secretNumber = 56;
let userInput = prompt("Guess the number between 0 and 100")

while (userInput != secretNumber){
    if (userInput >= 0 && userInput <= 100){
        if (userInput > secretNumber){
            alert("Guess is too high");
        } else if (userInput < secretNumber){
            alert("Guess is too low");
        }
    }
    userInput = Number(prompt("Guess a number between 0 and 100"));
}
alert("Guess is correct");
}
  
    
    


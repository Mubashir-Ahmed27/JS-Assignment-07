// Chapter: 26-30

// Chapter: 26-30 / (Q:1)
var number = prompt("Enter a Positive Integer:");
var roundOff = Math.round(number);
var floorValue = Math.floor(number);
var ceilValue = Math.ceil(number);
document.write("number: " + number + "<br>");
document.write("round off value: " + roundOff + "<br>");
document.write("floor value: " + floorValue + "<br>");
document.write("ceil value: " + ceilValue + "<br><br>");

// Chapter: 26-30 / (Q:2)
var number = prompt("Enter a Negative Floating Point:");
var roundOff = Math.round(number);
var floorValue = Math.floor(number);
var ceilValue = Math.ceil(number);
document.write("number: " + number + "<br>");
document.write("round off value: " + roundOff + "<br>");
document.write("floor value: " + floorValue + "<br>");
document.write("ceil value: " + ceilValue + "<br><br>");

// Chapter: 26-30 / (Q:3)
let num = -4; 

    let absoluteValue = Math.abs(num);

    document.write("Absolute value of " + num + " is " + absoluteValue + "<br><br>");

// Chapter: 26-30 / (Q:4)
 function rollDice() {
      // Generate random number between 1 and 6
      let dice = Math.floor(Math.random() * 6) + 1;

      // Display dice value
      document.getElementById("diceValue").innerText = dice;
    }

// Chapter: 26-30 / (Q:5)
    function tossCoin() {
      // Generate random number between 1 and 2
      let coin = Math.floor(Math.random() * 2) + 1;
        let result = (coin === 1) ? "Heads" : "Tails";
        // Display coin toss result
        document.getElementById("coinValue").innerText = result;
    }

// Chapter: 26-30 / (Q:6)
    
    function generateRandomNumber() {
      // Generate random number between 1 and 100
      let randomNumber = Math.floor(Math.random() * 100) + 1;

      // Display random number
      document.getElementById("randomNumber").innerText = randomNumber;
    }

// Chapter: 26-30 / (Q:7)
// Ask user for weight
    let input = prompt("Enter your weight (e.g. 50, 50kgs, 50.2kgs, 50.2kilograms)");

    // Parse numeric value
    let weight = parseFloat(input);

    // Display result
    document.write("Your weight is: " + weight + " kgs");

// Chapter: 26-30 / (Q:8)
// Generate secret number (1 to 10)
    let secretNumber = Math.floor(Math.random() * 10) + 1;

    // Ask user for input
    let userGuess = parseInt(prompt("Guess a number between 1 and 10"));

    // Check result
    if (userGuess === secretNumber) {
      document.write("🎉 Congratulations! You guessed it right.");
    } else {
      document.write("❌ Oops! The secret number was " + secretNumber);
    }
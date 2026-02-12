let number = prompt("Enter a number:");
let shift = +prompt("How many digits to shift?");

let length = number.length;

shift = shift % length;

for (let i = 0; i < shift; i++) {
    let first = number[0];  
    let temp = "";

    for (let j = 1; j < length; j++) {
        temp += number[j];
    }

    number = temp + first;
}

alert("Result: " + number);
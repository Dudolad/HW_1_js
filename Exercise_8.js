let min = 0;
let max = 100;
let answer;

alert("Think of a number from 0 to 100.");

while (true) 
{
    let N = Math.floor((min + max) / 2);

    answer = prompt("Is your number > " + N + ", < " + N + ", or == " + N + " ?");

    if (answer == "==") {
        alert("I guessed your number! It is " + N);
        break;
    }
    else if (answer == ">") {
        min = N + 1;
    }
    else if (answer == "<") {
        max = N - 1;
    }
}
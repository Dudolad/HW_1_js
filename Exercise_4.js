let score = 0;

let q1 = prompt("What is the capital of France?\nA) Berlin\nB) Paris\nC) Rome");
if (q1 === "B") 
{
    score = score + 2;
}

let q2 = prompt("How many days are there in a week?\nA) 5\nB) 6\nC) 7");
if (q2 === "C") 
{
    score = score + 2;
}

let q3 = prompt("Which language runs in a browser?\nA) Java\nB) Python\nC) JavaScript");
if (q3 === "C") 
{
    score = score + 2;
}

alert("Your score is: " + score);
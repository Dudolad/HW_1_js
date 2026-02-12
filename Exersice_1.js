let number = prompt("Enter a three-digit number: ");

if(number.length == 3)
{
    let a = number[0];
    let b = number[1];
    let c = number[2];

    if(a == b || a == c || b == c)
    {
        alert("The number has identical digits");
    } 
    else
    {
        alert("All the numbers are different");
    } 
}
else 
{
    alert("You entered a number that isn`t three digits");
}
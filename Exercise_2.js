let year = prompt("Enter year: ");

if(year%400 == 0 || year%4 == 0 && year%100 != 0)
{
    alert("The year is a leap year");
}
else
{
    alert("The year isn`t a leap year");
}
let usd = prompt("Enter the amount of USD: ");
let currency = prompt("Which currency should I convert to? (EUR, UAN, AZN)");
let result;

if (currency === "EUR") 
{
    result = usd * 0.9;
    alert(usd + " USD = " + result + " EUR");
} 
else if (currency === "UAN") 
{
    result = usd * 6;
    alert(usd + " USD = " + result + " UAN");
} 
else if (currency === "AZN")
{
    result = usd * 1.7;
    alert(usd + " USD = " + result + " AZN");
} 
else 
{
    alert("Incorrectly selected currency!");
}

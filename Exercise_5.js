let day = parseInt(prompt("Enter day:"));
let month = parseInt(prompt("Enter month:"));
let year = parseInt(prompt("Enter year:"));

let isLeap = (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);

let daysInMonth = {
    1: 31,
    2: isLeap ? 29 : 28,
    3: 31,
    4: 30,
    5: 31,
    6: 30,
    7: 31,
    8: 31,
    9: 30,
    10: 31,
    11: 30,
    12: 31
};

day++;

if (day > daysInMonth[month]) {
    day = 1;
    month++;

    if (month > 12) {
        month = 1;
        year++;
    }
}

alert(`Next date: ${day}.${month}.${year}`);

function compareNumbers(a, b) {
    if (a < b) return -1;
    if (a > b) return 1;
    return 0;
}

function factorial(n) {
    if (n < 0) return undefined;
    let res = 1;
    for (let i = 2; i <= n; i++) res *= i;
    return res;
}


function digitsToNumber(a, b, c) {
    return a * 100 + b * 10 + c;
}

function area(l, w = l) {
    return l * w;
}

function isPerfect(num) {
    let sum = 0;
    for (let i = 1; i <= num / 2; i++) {
        if (num % i === 0) sum += i;
    }
    return sum === num && num !== 0;
}

function perfectNumbersInRange(min, max) {
    let res = [];
    for (let i = min; i <= max; i++) {
        if (isPerfect(i)) res.push(i);
    }
    return res;
}

function formatTime(hours, minutes = 0, seconds = 0) {
    const pad = n => String(n).padStart(2, '0');
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

function timeToSeconds(hours, minutes = 0, seconds = 0) {
    return hours * 3600 + minutes * 60 + seconds;
}

function secondsToTime(sec) {
    let hours = Math.floor(sec / 3600);
    let minutes = Math.floor((sec % 3600) / 60);
    let seconds = sec % 60;
    return formatTime(hours, minutes, seconds);
}

function dateDifference(h1, m1, s1, h2, m2, s2) {
    let t1 = timeToSeconds(h1, m1, s1);
    let t2 = timeToSeconds(h2, m2, s2);
    let diff = Math.abs(t1 - t2);
    return secondsToTime(diff);
}


console.log(compareNumbers(5, 7)); 
console.log(factorial(5));
console.log(digitsToNumber(1,4,9)); 
console.log(area(5)); 
console.log(area(5,3)); 
console.log(isPerfect(28)); 
console.log(perfectNumbersInRange(1, 1000));
console.log(formatTime(9, 5, 3)); 
console.log(timeToSeconds(1, 1, 1)); 
console.log(secondsToTime(3661)); 
console.log(dateDifference(1, 0, 0, 2, 30, 0)); 

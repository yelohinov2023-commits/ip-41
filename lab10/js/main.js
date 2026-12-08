function readSize(message) {
    let value;
    do {
        const input = prompt(message);
        if (input === null) {
            return null;
        }
        value = Number(input);
    } while (!Number.isInteger(value) || value < 1);
    return value;
}

// Завдання 1: ромб із цифр
function printDiamond() {
    const n = readSize("Введіть розмір ромба n:");
    if (n === null) {
        return;
    }
    let result = "";
    for (let i = 1 - n; i <= n - 1; i++) {
        const k = n - Math.abs(i);
        let row = " ".repeat(n - k);
        for (let j = 1; j <= k; j++) {
            row += j;
        }
        for (let j = k - 1; j >= 1; j--) {
            row += j;
        }
        result += row + "\n";
    }
    console.log(result);
}

// Завдання 2: сума ряду 1 + 1/2 + 1/3 + ... + 1/n
function printSeries() {
    const n = readSize("Введіть кількість членів ряду n:");
    if (n === null) {
        return;
    }
    const terms = [];
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        terms.push(i === 1 ? "1" : "1/" + i);
        sum += 1 / i;
    }
    console.log("S = " + terms.join(" + ") + " = " + sum);
}

// Завдання 3: вгадай число від 1 до 20
function guessNumber() {
    const secret = Math.floor(Math.random() * 20) + 1;
    let guess;
    do {
        const input = prompt("Вгадайте число від 1 до 20:");
        if (input === null) {
            return;
        }
        guess = Number(input);
        if (!Number.isInteger(guess) || guess < 1 || guess > 20) {
            alert("Введіть ціле число від 1 до 20");
        } else if (guess < secret) {
            alert("Більше");
        } else if (guess > secret) {
            alert("Менше");
        }
    } while (guess !== secret);
    alert("Ви вгадали! Це число " + secret);
}

printDiamond();
printSeries();
guessNumber();

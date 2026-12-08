// Завдання 1
console.log("Завдання 1");
{
    console.log(a); // undefined: оголошення var піднімається, значення ще не присвоєне
    var a = 10;
}
try {
    console.log(b); // ReferenceError: let недоступна до ініціалізації
    let b = 20;
} catch (error) {
    console.log(error.message);
}
try {
    console.log(c); // ReferenceError: const недоступна до ініціалізації
    const c = 30;
} catch (error) {
    console.log(error.message);
}

// Завдання 2
console.log("Завдання 2");
function testScope() {
    if (true) {
        var x = 5;
        let y = 10;
        const z = 15;
    }
    console.log(x); // 5: var має функціональну область видимості
    try {
        console.log(y); // ReferenceError: let існує лише всередині блоку
    } catch (error) {
        console.log(error.message);
    }
    try {
        console.log(z); // ReferenceError: const існує лише всередині блоку
    } catch (error) {
        console.log(error.message);
    }
}
testScope();

// Завдання 3
console.log("Завдання 3");
console.log(5 + "5"); // "55": число перетворюється на рядок
console.log("5" - 2); // 3: рядок перетворюється на число
console.log(true + false); // 1: true стає 1, false стає 0
console.log(null + 1); // 1: null стає 0
console.log(undefined + 1); // NaN: undefined стає NaN
console.log(0 == false); // true: порівняння з приведенням типів
console.log(0 === false); // false: різні типи

// Завдання 4
console.log("Завдання 4");
const person = {
    name: "John",
    age: 30
};

person.age = 31; // працює: const не забороняє змінювати властивості
person.city = "New York"; // працює: можна додати нову властивість

console.log(person); // {name: "John", age: 31, city: "New York"}

try {
    person = { name: "Alice", age: 25 }; // не спрацює: TypeError, const не можна переприсвоїти
} catch (error) {
    console.log(error.message);
}

Object.freeze(person);
person.age = 40; // ігнорується: об'єкт заморожений
console.log(person.age); // 31

// Завдання 5
console.log("Завдання 5");
function checkType(value) {
    return typeof value;
}

console.log(checkType(10)); // "number"
console.log(checkType("Hello")); // "string"
console.log(checkType(null)); // "object"

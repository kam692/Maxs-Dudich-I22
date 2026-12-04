//====Завдання 1 Створення масиву ====//
{
 console.log("--- Завдання 1 ---");
 let colors = ["red", "green", "blue", "yellow","purple" ]
 console.log("Весь масив:",colors);
 console.log("Перший: ",colors[0]);
 console.log("Третій: ",colors[2]);
 console.log("Останній: ",colors[colors.length - 1]);
 console.log("Декілька елементів: ",colors.length);
}

//==== Завдання 2 Зміна елементів масиву ====//
{
 console.log("--- Завдання 2 ---");
  let numbers = [10, 20, 30, 40, 50];
  numbers[0] = 100;
  numbers[2] = 300;
  console.log(numbers);
}


//==== Завдання 3 Додавання та видалення елементів====//
{
    console.log("--- Завдання 3 ---");
    let fruits = ["Apple", "Banana", "Orange"];

    fruits.push("Kiwi");
    console.log(fruits.join(", "));

    fruits.unshift("Mango");
    console.log(fruits.join(", "));

    fruits.pop();
    console.log(fruits.join(", "));

    fruits.shift();
    console.log(fruits.join(", "));
}

// Завдання 4. Перебір масиву
{
    console.log("--- Завдання 4 ---");
    let numbers = [5, 10, 15, 20, 25];
    let sum = 0;

    for (let num of numbers) {
        console.log(num);
        sum += num;
    }

    console.log("Сума: " + sum);
}

// Завдання 5. Створення об’єкта
{
    console.log("--- Завдання 5 ---");
    let student = {
        name: "Іван",
        surname: "Іваненко",
        age: 16,
        group: "ІТ-31",
        isStudent: true
    };

    console.log("Весь об'єкт:", student);
    console.log("Ім'я:", student.name);
    console.log("Прізвище:", student.surname);
    console.log("Вік:", student.age);
    console.log("Група:", student.group);
    console.log("Чи є студентом:", student.isStudent);
}

// Завдання 6. Робота з властивостями об’єкта
{
    console.log("--- Завдання 6 ---");
    let phone = {
        brand: "Apple",
        model: "iPhone 15",
        price: 30000
    };

    phone.model = "iPhone 16";
    phone.price = 35000;
    phone.color = "Black";
    phone.memory = 256;
    delete phone.price;

    console.log(phone);
}

// Завдання 7. Масив об’єктів
{
    console.log("--- Завдання 7 ---");
    let products = [
        { name: "Laptop", price: 25000 },
        { name: "Phone", price: 15000 },
        { name: "Monitor", price: 8000 }
    ];

    for (let product of products) {
        console.log(`${product.name} — ${product.price} грн`);
    }
}
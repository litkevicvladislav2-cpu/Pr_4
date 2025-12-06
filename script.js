// Завдання 1
// 1) Створення масиву студентів
let students = ["Анна", "Петро", "Марія", "Іван", "Олена"];

// 2) Пошук студента за ім’ям (функція)
function findStudent(name) {
    return students.includes(name)
        ? `${name} є у списку`
        : `${name} НЕ знайдено`;
}

// 3) Функція додавання студента з перевіркою
function addStudent(name) {
    if (students.includes(name)) {
        console.log(`Студент ${name} вже існує!`);
    } else {
        students.push(name);
        console.log(`Студента ${name} додано`);
    }
}

// 4) Сортування студентів
students.sort();

// Перевірка
addStudent("Світлана");
addStudent("Петро"); // вже є
console.log(findStudent("Марія"));
console.log("Відсортований список:", students);

// Завдання 2
let grades = [85, 92, 78, 96, 88, 73, 91];

// Середня оцінка
let avg = grades.reduce((t, g) => t + g, 0) / grades.length;

// 1) Підрахунок категорій
let categories = {
    excellent: grades.filter(g => g >= 90).length,
    good: grades.filter(g => g >= 80 && g < 90).length,
    average: grades.filter(g => g >= 70 && g < 80).length
};

// 2) Функція бонусу
function addBonus(points) {
    grades = grades.map(g => g + points);
}

// 3) Студенти які потребують покращення
let needHelp = grades.filter(g => g < 70);

console.log("Категорії:", categories);
console.log("Потребують покращення:", needHelp);

addBonus(5); // додаємо бонус
console.log("Після бонусу:", grades);


// Завдання 3
let student = {
    name: "Олексій",
    age: 20,
    course: "JavaScript",
    grades: [85, 92, 78, 96],
    isActive: true,

    // 1) Метод виведення інформації
    showInfo() {
        console.log(`
            Ім'я: ${this.name}
            Вік: ${this.age}
            Курс: ${this.course}
            Середня оцінка: ${this.getAverage().toFixed(2)}
            Статус: ${this.isActive ? "Активний" : "Неактивний"}
        `);
    },

    // Обчислення середньої у методі
    getAverage() {
        return this.grades.reduce((s, g) => s + g, 0) / this.grades.length;
    },

    // 2) Додавання предмету
    addSubject(subjectName) {
        console.log(`Новий предмет додано: ${subjectName}`);
        this.course = subjectName;
    },

    // 3) Чи відмінник?
    isExcellent() {
        return this.getAverage() >= 90;
    }
};

// Тест
student.showInfo();
console.log("Чи відмінник?", student.isExcellent());
student.addSubject("React");


// Завдання 4
let studentsArr = [
    { name: "Анна", age: 19, course: "JavaScript", grade: 85 },
    { name: "Петро", age: 21, course: "Python", grade: 92 },
    { name: "Марія", age: 20, course: "JavaScript", grade: 78 },
    { name: "Іван", age: 22, course: "Java", grade: 96 },
    { name: "Олена", age: 19, course: "JavaScript", grade: 88 }
];

// 1) Середній вік по курсу
function averageAgeByCourse(course) {
    let group = studentsArr.filter(s => s.course === course);
    return group.reduce((s, st) => s + st.age, 0) / group.length;
}

// 2) Студенти з оцінкою > 85
let topStudents = studentsArr.filter(s => s.grade > 85);

// 3) Функція знаходження найстаршого і наймолодшого
function findAgeExtremes() {
    return {
        youngest: studentsArr.reduce((a, b) => a.age < b.age ? a : b),
        oldest: studentsArr.reduce((a, b) => a.age > b.age ? a : b)
    };
}

console.log("Середній вік JS:", averageAgeByCourse("JavaScript"));
console.log("Топ студенти:", topStudents);
console.log("Найстарший/Наймолодший:", findAgeExtremes());


// Завдання 5
let products = [
    { name: "Яблуко", category: "Фрукти", price: 25 },
    { name: "Банан", category: "Фрукти", price: 30 },
    { name: "Морква", category: "Овочі", price: 20 },
    { name: "Картопля", category: "Овочі", price: 15 },
    { name: "Апельсин", category: "Фрукти", price: 35 }
];

// Групування + підрахунки
let grouped = products.reduce((groups, product) => {
    if (!groups[product.category]) groups[product.category] = [];
    groups[product.category].push(product);
    return groups;
}, {});

// 1) Дешевий і дорогий товар
let limits = {};
for (let c in grouped) {
    limits[c] = {
        cheapest: grouped[c].reduce((a, b) => a.price < b.price ? a : b),
        expensive: grouped[c].reduce((a, b) => a.price > b.price ? a : b),
        count: grouped[c].length // 2) кількість товарів
    };
}

// 3) Програма додавання
function addProduct(name, category, price) {
    products.push({ name, category, price });
    console.log(`Додано товар: ${name}`);
}

console.log("Товари за категоріями:", grouped);
console.log("Інформація:", limits);

addProduct("Груша", "Фрукти", 40);


// Завдання 6
// 1) Пропуск елементів
let colors = ["червоний", "зелений", "синій", "жовтий"];
let [, , thirdColor] = colors;
console.log("Третій колір:", thirdColor);

// 2) Значення за замовчуванням
let nums = [10];
let [x = 0, y = 5] = nums;
console.log("x:", x, "y:", y);

// 3) Функція з деструктуризацією
function getPerson({ firstName, lastName, city = "Невідомо" }) {
    return `${firstName} ${lastName}, місто: ${city}`;
}

let person = { firstName: "Іван", lastName: "Петренко", age: 25 };
console.log(getPerson(person));

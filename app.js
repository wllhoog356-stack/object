
const student1 = {
    name: "Ali",
    age: 20,
    major: "Computer Science",
    grade: "B"
};
console.log(student1);
// 2. Car Object - Dot Notation

const car = {
    brand: "Toyota",
    model: "Corolla",
    color: "Blue",
    year: 2023
};
console.log(car.brand);
console.log(car.model);
// 3. Book Object - Bracket Notation
const book = {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    pages: 180,
    genre: "Fiction"
};
console.log(book["title"]);
console.log(book["author"]);
// 4. Update Student
;

let student2 = {
    name: "Ali",
    age: 20,
    major: "Computer Science",
    grade: "B"
};
student2.age = 21;
student2.grade = "A";
console.log(student2);
// 5. Update Customer City
const customer = {
    name: "Hodan",
    phone: "0612345678",
    city: "Mogadishu"
};
customer["city"] = "Hargeisa";
console.log(customer);
// 6 Add Student Properties
 student3 = {
    name: "Amina",
    major: "Data Science"
};
student3.nationality = "Somali";
student3["phoneNumber"] = "0615555555";
console.log(student3);
// 7. Greet Method
 student4 = {
    name: "Ahmed",
    age: 22,
    major: "Information Technology",
    greet: function () {
        console.log("Hello, my name is " + this.name);
    }
};

student4.greet();
// 8. Bank Account
let bankAccount = {
    holderName: "Mohamed",
    balance: 2500,
    showBalance: function () {
        console.log(this.holderName);
        console.log(this.balance);
    }
};
bankAccount.showBalance();
// 9. Calculate Total
let product1 = {
    name: "Laptop",
    price: 750,
    quantity: 10,
    calculateTotal: function () {
        return this.price * this.quantity;
    }
};
console.log(product1.calculateTotal());
// 10. For In Loop
 employee1 = {
    name: "Fatima",
    position: "Developer",
    department: "IT",
    salary: 900
};

for (let key in employee1) {
    console.log(key, employee1[key]);
}
// 11. Object.keys()
let studentt = {
    name: "Hassan",
    age: 21,
    major: "Computer Science",
    grade: "A"
};
console.log(Object.keys(studentt));
// 12. Object.values()
let studennt = {
    name: "Maryan",
    age: 20,
    major: "Data Science",
    grade: "B"
};

console.log(Object.values(studennt));
// 13. Object.entries()


const product2 = {
    name: "Phone",
    price: 350,
    category: "Electronics",
    stock: 20
};

console.log(Object.entries(product2));


// 14. Student Courses
let students = {
    name: "Ahmed",
    age: 21,
    major: "Computer Science",
    courses: ["JavaScript", "Python", "SQL"]
};
console.log(students.name);
console.log(students.courses);
// 15. Employee Skills
console.log("15. Employee Skills");
let employeee = {
    name: "Hodan",
    position: "Data Analyst",
    skills: ["Python", "SQL", "Excel", "Power BI"]
};
console.log(employeee.name);
console.log(employeee.skills);
// 16. Restaurant Menu
let restaurant = {
    name: "Hodan Restaurant",
    location: "Mogadishu",
    menu: ["Rice", "Pasta", "Chicken", "Fish"]
};
console.log(restaurant.name);
console.log(restaurant.menu[0]);
console.log(restaurant.menu[restaurant.menu.length - 1]);
// 17. Update Courses
const studenttt = {
    name: "Amina",
    courses: [
        "Statistics",
        "Python",
        "Machine Learning",
        "Database"
    ]
};

studenttt.courses.push("NLP");

studenttt.courses[
    student8.courses.indexOf("Database")
] = "SQL";
console.log(studenttt);
// 18. Nested Address Object
const student9 = {
    name: "Abdullahi",
    address: {
        city: "Mogadishu",
        district: "Hodan",
        street: "Makaar"
    }
};
console.log(student9.name);
console.log(student9.address.city);
// 19. Nested Account Object
const customer2 = {
    name: "Khadra",

    account: {
        accountNumber: "ACC5001",
        accountType: "Savings",
        balance: 3200
    }
};
console.log(customer2.name);
console.log(customer2.account.balance);
// 20. Update Contact
const employee3 = {
    name: "Hassan",
    position: "IT Manager",

    contact: {
        phone: "0611122334",
        email: "hassan@company.com"
    }
};

employee3.contact.phone = "0619999999";

console.log(employee3.contact);
// 21. Student Nested Data
const student10 = {
    name: "Mohamed",
    studentId: "S001",
    courses: [
        "JavaScript",
        "Database",
        "Networking"
    ],

    address: {
        city: "Mogadishu",
        district: "Wadajir"
    }
};

console.log(student10.name);
console.log(student10.courses[1]);
console.log(student10.address.city);


// 22. Product Features and Supplier


const product3 = {
    name: "Laptop",
    price: 900,

    features: [
        "8GB RAM",
        "256GB SSD",
        "Core i5"
    ],

    supplier: {
        name: "SomTech",
        country: "Somalia"
    }
};
console.log(product3.name);
console.log(product3.features);
console.log(product3.supplier.name);
// 23. Constructor Function
function Student(name, age, major) {
    this.name = name;
    this.age = age;
    this.major = major;
}
const student11 = new Student(
    "Ali",
    20,
    "Computer Science"
);
const student12 = new Student(
    "Amina",
    22,
    "Data Science"
);
console.log(student11);
console.log(student12);
// 24. JavaScript Class
class Car {
    constructor(brand, year) {
        this.brand = brand;
        this.year = year;
    }

    showInfo() {
        console.log(this.brand);
        console.log(this.year);
    }
}
const car1 = new Car("Toyota", 2022);
const car2 = new Car("BMW", 2024);
car1.showInfo();
car2.showInfo();
// 25. JSON Parse and Stringify
const studentJSON = `{
    "name": "Ahmed",
    "age": 21,
    "major": "Computer Science",
    "courses": ["JavaScript", "Python", "SQL"]
}`;

const student13 = JSON.parse(studentJSON);

console.log(student13.name);
console.log(student13.courses);

student13.university = "Jamhuriya University";

const updatedJSON = JSON.stringify(student13);

console.log(updatedJSON);



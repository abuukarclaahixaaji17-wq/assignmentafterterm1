// 1.
const createStudentRecord = {
    name: "Ali",
    age: 20,
    major: "Computer Science",
    grade: "B"
};
console.log(createStudentRecord);


// 2. 
const car = {
    brand: "Toyota",
    model: "Corolla",
    color: "Blue",
    year: 2023
};
console.log(car.brand);
console.log(car.model);


// 3. 
const book = {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    pages: 180,
    genre: "Fiction"
};
console.log(book["title"]);
console.log(book["author"]);


// 4. 
const updateStudentGrade = {
    name: "Ali",
    age: 20,
    major: "Computer Science",
    grade: "B"
};
updateStudentGrade.age = 21;
updateStudentGrade.grade = "A";
console.log(updateStudentGrade);


// 5. 
const customer = {
    name: "Hodan",
    phone: "0612345678",
    city: "Mogadishu"
};
customer["city"] = "Hargeisa";
console.log(customer);


// 6. 
const addStudentDetails = {
    name: "Amina",
    major: "Data Science"
};
addStudentDetails.nationality = "Somali";
addStudentDetails["phoneNumber"] = "0615555555";
console.log(addStudentDetails);


// 7. 
const greetStudent = {
    name: "Ahmed",
    age: 22,
    major: "Information Technology",

    greet: function() {
        console.log("Hello, my name is " + this.name);
    }
};
greetStudent.greet();


// 8. 
const bankAccount = {
    holderName: "Mohamed",
    balance: 2500,

    showBalance: function() {
        console.log(this.holderName);
        console.log(this.balance);
    }
};
bankAccount.showBalance();


// 9. 
const computeLaptopCost = {
    name: "Laptop",
    price: 750,
    quantity: 10,

    calculateTotal: function() {
        return this.price * this.quantity;
    }
};
console.log(computeLaptopCost.calculateTotal());


// 10. 
const inspectEmployee = {
    name: "Fatima",
    position: "Developer",
    department: "IT",
    salary: 900
};

for (let key in inspectEmployee) {
    console.log(key + ": " + inspectEmployee[key]);
}


// 11. 
const listStudentKeys = {
    name: "Hassan",
    age: 21,
    major: "Computer Science",
    grade: "A"
};
console.log(Object.keys(listStudentKeys));


// 12. 
const readStudentValues = {
    name: "Maryan",
    age: 20,
    major: "Data Science",
    grade: "B"
};
console.log(Object.values(readStudentValues));


// 13. 
const pairPhoneData = {
    name: "Phone",
    price: 350,
    category: "Electronics",
    stock: 20
};
console.log(Object.entries(pairPhoneData));


// 14. 
const enrollStudent = {
    name: "Ahmed",
    age: 21,
    major: "Computer Science",
    courses: ["JavaScript", "Python", "SQL"]
};
console.log(enrollStudent.name);
console.log(enrollStudent.courses);


// 15. 
const trackAnalystSkills = {
    name: "Hodan",
    position: "Data Analyst",
    skills: ["Python", "SQL", "Excel", "Power BI"]
};
console.log(trackAnalystSkills.name);
console.log(trackAnalystSkills.skills);


// 16. 
const restaurant = {
    name: "Hodan Restaurant",
    location: "Mogadishu",
    menu: ["Rice", "Pasta", "Chicken", "Fish"]
};
console.log(restaurant.name);
console.log(restaurant.menu[0]);
console.log(restaurant.menu[restaurant.menu.length - 1]);


// 17. 
const reviseCourseList = {
    name: "Amina",
    courses: ["Statistics", "Python", "Machine Learning", "Database"]
};

reviseCourseList.courses.push("NLP");
reviseCourseList.courses[3] = "SQL";

console.log(reviseCourseList);


// 18. 
const locateStudent = {
    name: "Abdullahi",
    address: {
        city: "Mogadishu",
        district: "Hodan",
        street: "Makaar"
    }
};
console.log(locateStudent.name);
console.log(locateStudent.address.city);


// 19. 
const checkSavings = {
    name: "Khadra",
    account: {
        accountNumber: "ACC5001",
        accountType: "Savings",
        balance: 3200
    }
};
console.log(checkSavings.name);
console.log(checkSavings.account.balance);


// 20. 
const updateManagerPhone = {
    name: "Hassan",
    position: "IT Manager",
    contact: {
        phone: "0611122334",
        email: "hassan@company.com"
    }
};

updateManagerPhone.contact.phone = "0619999999";

console.log(updateManagerPhone.contact);


// 21. 
const mapStudentProfile = {
    name: "Mohamed",
    studentId: "S001",
    courses: ["JavaScript", "Database", "Networking"],
    address: {
        city: "Mogadishu",
        district: "Wadajir"
    }
};

console.log(mapStudentProfile.name);
console.log(mapStudentProfile.courses[1]);
console.log(mapStudentProfile.address.city);


// 22. 
const inspectHardware = {
    name: "Laptop",
    price: 900,
    features: ["8GB RAM", "256GB SSD", "Core i5"],
    supplier: {
        name: "SomTech",
        country: "Somalia"
    }
};

console.log(inspectHardware.name);
console.log(inspectHardware.features);
console.log(inspectHardware.supplier.name);


// 23. 
function Student(name, age, major) {
    this.name = name;
    this.age = age;
    this.major = major;
}

const buildFirstLearner = new Student("Ali", 20, "Computer Science");
const buildSecondLearner = new Student("Amina", 22, "Data Science");

console.log(buildFirstLearner);
console.log(buildSecondLearner);


// 24. 
class Car {
    constructor(brand, year) {
        this.brand = brand;
        this.year = year;
    }

    showInfo() {
        console.log(this.brand + " - " + this.year);
    }
}

const driveSedan = new Car("Toyota", 2022);
const driveCoupe = new Car("BMW", 2024);

driveSedan.showInfo();
driveCoupe.showInfo();


// 25.
const jsonData = '{"name":"Ahmed","age":21,"major":"Computer Science","courses":["JavaScript","Python","SQL"]}';

const parseStudentJson = JSON.parse(jsonData);

console.log(parseStudentJson.name);
console.log(parseStudentJson.courses);

parseStudentJson.university = "Jamhuriya University";

const updatedJSON = JSON.stringify(parseStudentJson);

console.log(updatedJSON);
// OBJECT MANIPULATION ASSIGNMENT
// Each question is placed in its own block to avoid variable-name conflicts.

// Q1. Create and Display an Object
{
    const student = { name: "Ram", age: 20, section: "A", course: "JavaScript" };
    console.log("Q1 - Student Details:", student);
}

// Q2. Access Object Properties
{
    const employee = { name: "John", age: 25, salary: 30000, department: "IT" };
    console.log("Q2 - Employee Name:", employee.name);
    console.log("Q2 - Employee Salary:", employee.salary);
}

// Q3. Add New Properties to an Object
{
    const book = { title: "JavaScript Basics", author: "David", price: 500 };
    book.publisher = "ABC Publication";
    book.pages = 250;
    console.log("Q3 - Complete Book:", book);
}

// Q4. Update Object Properties
{
    const mobile = { brand: "Samsung", model: "Galaxy A15", price: 25000, color: "Black" };
    mobile.price = 30000;
    mobile.color = "Blue";
    console.log("Q4 - Updated Mobile:", mobile);
}

// Q5. Delete a Property from an Object
{
    const car = { brand: "Toyota", model: "Corolla", year: 2022, color: "White" };
    delete car.color;
    console.log("Q5 - Updated Car:", car);
}

// Q6. Check Whether a Property Exists
{
    const user = { username: "admin", email: "admin@gmail.com", password: "12345" };
    if ("email" in user) {
        console.log("Q6 - Email property exists");
    } else {
        console.log("Q6 - Email property does not exist");
    }
}

// Q7. Loop Through an Object
{
    const product = { name: "Laptop", brand: "Dell", price: 80000, quantity: 5 };
    console.log("Q7 - Product Details:");
    for (const key in product) {
        console.log(key + ": " + product[key]);
    }
}

// Q8. Calculate Total Price of Products
{
    const shoppingCart = { laptop: 80000, mouse: 1500, keyboard: 2500, headphones: 3000 };
    let total = 0;
    for (const key in shoppingCart) {
        total += shoppingCart[key];
    }
    console.log("Q8 - Total Price:", total);
}

// Q9. Update Object Property Using User Input
{
    const student = { name: "Ram", age: 20, section: "A", address: "Kathmandu" };
    const newAddress = prompt("Q9 - Enter the student's new address:");
    if (newAddress !== null && newAddress.trim() !== "") {
        student.address = newAddress.trim();
    }
    console.log("Q9 - Updated Student:", student);
}

// Q10. Find a Specific Value in an Object
{
    const student = { name: "Hari", age: 21, section: "B", marks: 85 };
    if (student.marks >= 40) {
        console.log("Q10 - Student Passed");
    } else {
        console.log("Q10 - Student Failed");
    }
}

// Q11. BONUS - Student Management System Using Objects
{
    const student = {
        name: "Ram",
        rollNumber: 101,
        section: "A",
        age: 20,
        marks: 75,
        address: "Kathmandu"
    };

    console.log("Q11 BONUS - Original Student:", student);

    const phoneNumber = prompt("BONUS - Enter the student's phone number:");
    if (phoneNumber !== null && phoneNumber.trim() !== "") {
        student.phoneNumber = phoneNumber.trim();
    }

    const address = prompt("BONUS - Enter the student's new address:");
    if (address !== null && address.trim() !== "") {
        student.address = address.trim();
    }

    const newMarks = prompt("BONUS - Enter the student's updated marks:");
    if (newMarks !== null && newMarks.trim() !== "" && Number.isFinite(Number(newMarks))) {
        student.marks = Number(newMarks);
    }

    console.log(student.marks >= 40 ? "Student Passed" : "Student Failed");
    student.college = "PCPS College";
    delete student.age;

    if ("rollNumber" in student) {
        console.log("Roll Number property exists");
    } else {
        console.log("Roll Number property does not exist");
    }

    console.log("Q11 BONUS - Student Properties:");
    for (const key in student) {
        console.log(key + ": " + student[key]);
    }
    console.log("Final Student Object:", student);
}

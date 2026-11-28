// DOM MANIPULATION ASSIGNMENT
// Q1. Change Text Using JavaScript
document.getElementById("changeTextBtn").addEventListener("click", function () {
    document.getElementById("welcomeHeading").textContent = "Welcome to JavaScript DOM!";
});

// Q2. Change Background Color
document.querySelectorAll("[data-color]").forEach(function (button) {
    button.addEventListener("click", function () {
        document.getElementById("colorParagraph").style.backgroundColor = button.dataset.color;
    });
});

// Q3. Show and Hide Password
document.getElementById("togglePasswordBtn").addEventListener("click", function () {
    const passwordInput = document.getElementById("loginPassword");
    const isHidden = passwordInput.type === "password";

    passwordInput.type = isHidden ? "text" : "password";
    this.textContent = isHidden ? "Hide Password" : "Show Password";
});

// Q4. Display User Input
document.getElementById("submitNameBtn").addEventListener("click", function () {
    const name = document.getElementById("studentNameInput").value.trim();
    const result = document.getElementById("nameResult");
    result.textContent = name ? `Hello, ${name}! Welcome to the class.` : "Please enter your name.";
});

// Q5. Simple Counter Application
let count = 0;
const counterValue = document.getElementById("counterValue");

function updateCounter() {
    counterValue.textContent = count;
}

document.getElementById("incrementBtn").addEventListener("click", function () {
    count++;
    updateCounter();
});

document.getElementById("decrementBtn").addEventListener("click", function () {
    count--;
    updateCounter();
});

document.getElementById("resetBtn").addEventListener("click", function () {
    count = 0;
    updateCounter();
});

// Q6. Change Image Using DOM
document.getElementById("changeImageBtn").addEventListener("click", function () {
    const image = document.getElementById("animalImage");
    const showingCat = image.dataset.animal !== "dog";

    if (showingCat) {
        image.src = "https://images.unsplash.com/photo-1552053831-71594a27632d?w=600";
        image.alt = "A dog sitting";
        image.dataset.animal = "dog";
    } else {
        image.src = "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600";
        image.alt = "A cat sitting";
        image.dataset.animal = "cat";
    }
});

// Q7. Add New Items to a List
document.getElementById("addItemBtn").addEventListener("click", function () {
    const input = document.getElementById("newItemInput");
    const itemText = input.value.trim();

    if (itemText === "") {
        input.focus();
        return;
    }

    const listItem = document.createElement("li");
    listItem.textContent = itemText;
    document.getElementById("itemList").appendChild(listItem);
    input.value = "";
    input.focus();
});

// Q8. Remove an Element from a List
document.getElementById("removeStudentBtn").addEventListener("click", function () {
    const list = document.getElementById("studentList");
    const message = document.getElementById("listMessage");

    if (list.lastElementChild) {
        list.lastElementChild.remove();
        message.textContent = "Last student removed.";
    } else {
        message.textContent = "The student list is already empty.";
    }
});

// Q9. Simple Form Validation Using DOM
document.getElementById("registrationForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPassword").value;
    const message = document.getElementById("validationMessage");

    if (!name || !email || !password) {
        message.textContent = "Error: All fields must be filled.";
    } else if (name.length < 3) {
        message.textContent = "Error: Name must contain at least 3 characters.";
    } else if (!email.includes("@")) {
        message.textContent = "Error: Email must contain @.";
    } else if (password.length < 6) {
        message.textContent = "Error: Password must contain at least 6 characters.";
    } else {
        message.textContent = "Registration Successful!";
    }
});

// Q10. Change CSS Class Using DOM
document.getElementById("applyStyleBtn").addEventListener("click", function () {
    const heading = document.getElementById("styleHeading");
    const paragraph = document.getElementById("styleParagraph");

    heading.style.color = "blue";
    paragraph.style.backgroundColor = "lightgray";
    paragraph.style.fontSize = "20px";
    paragraph.style.fontWeight = "bold";
});

// Q11. BONUS - Student Management System Using JavaScript DOM
const studentForm = document.getElementById("studentForm");
const studentTableBody = document.getElementById("studentTableBody");
const studentMessage = document.getElementById("studentMessage");

studentForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const student = {
        name: document.getElementById("recordName").value.trim(),
        roll: document.getElementById("recordRoll").value.trim(),
        section: document.getElementById("recordSection").value.trim(),
        age: Number(document.getElementById("recordAge").value),
        address: document.getElementById("recordAddress").value.trim(),
        phone: document.getElementById("recordPhone").value.trim()
    };

    if (!student.name || !student.roll || !student.section ||
        !document.getElementById("recordAge").value ||
        !student.address || !student.phone) {
        studentMessage.textContent = "Error: Please fill in all fields.";
        return;
    }

    if (!Number.isFinite(student.age) || student.age <= 0) {
        studentMessage.textContent = "Error: Age must be greater than 0.";
        return;
    }

    const row = document.createElement("tr");
    const values = [student.roll, student.name, student.section, student.age, student.address, student.phone];

    values.forEach(function (value) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
    });

    const actionCell = document.createElement("td");
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";
    deleteButton.addEventListener("click", function () {
        row.remove();
        studentMessage.textContent = "Student record deleted.";
    });

    actionCell.appendChild(deleteButton);
    row.appendChild(actionCell);
    studentTableBody.appendChild(row);

    studentMessage.textContent = "Student added successfully!";
    studentForm.reset();
});

// Clear Form button
document.getElementById("clearFormBtn").addEventListener("click", function () {
    studentForm.reset();
    studentMessage.textContent = "Form cleared.";
});

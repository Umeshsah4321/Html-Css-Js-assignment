// ARRAY MANIPULATION ASSIGNMENT
// Run one question at a time if you want to test each exercise separately.

// Q1. Create and Display an Array
{
    const students = ["Ram", "Sita", "Hari", "Gita", "Asha"];
    console.log("Q1 - Student Names:");
    for (let i = 0; i < students.length; i++) {
        console.log(students[i]);
    }
}

// Q2. Add Elements to an Array
{
    const fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];
    const newFruit = prompt("Q2 - Enter a new fruit name:");
    if (newFruit !== null && newFruit.trim() !== "") {
        fruits.push(newFruit.trim());
    }
    console.log("Q2 - Updated fruits:", fruits);
}

// Q3. Remove the Last Element
{
    const numbers = [10, 20, 30, 40, 50, 60];
    numbers.pop();
    console.log("Q3 - After removing the last number:", numbers);
}

// Q4. Remove the First Element
{
    const cities = ["Kathmandu", "Pokhara", "Lalitpur", "Biratnagar", "Butwal"];
    cities.shift();
    console.log("Q4 - Remaining cities:", cities);
}

// Q5. Add an Element at the Beginning
{
    const languages = ["Python", "Java", "C++", "JavaScript"];
    languages.unshift("HTML");
    console.log("Q5 - Updated languages:", languages);
}

// Q6. Search for an Element
{
    const students = ["Ram", "Sita", "Hari", "Gita", "Asha", "Ravi", "Nisha", "Kiran"];
    const searchName = prompt("Q6 - Enter a student name to search:");
    if (searchName !== null && students.includes(searchName.trim())) {
        console.log("Q6 - Student Found");
    } else {
        console.log("Q6 - Student Not Found");
    }
}

// Q7. Find the Sum of Array Elements
{
    const numbers = [10, 20, 30, 40, 50];
    let sum = 0;
    for (let i = 0; i < numbers.length; i++) {
        sum += numbers[i];
    }
    console.log("Q7 - Total Sum:", sum);
}

// Q8. Find the Largest Number
{
    const numbers = [12, 45, 7, 89, 23, 56, 10];
    let largest = numbers[0];
    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] > largest) {
            largest = numbers[i];
        }
    }
    console.log("Q8 - Largest Number:", largest);
}

// Q9. Update an Array Element
{
    const subjects = ["Mathematics", "English", "Science", "Computer", "Social Studies"];
    subjects[2] = "JavaScript";
    console.log("Q9 - Updated subjects:", subjects);
}

// Q10. Reverse an Array
{
    const numbers = [10, 20, 30, 40, 50];
    numbers.reverse();
    console.log("Q10 - Reversed array:", numbers);
}

// Q11. BONUS - Student Marks Management System
{
    const marks = [75, 45, 90, 32, 60];

    console.log("Q11 BONUS - Original marks:");
    for (let i = 0; i < marks.length; i++) {
        console.log(marks[i]);
    }

    marks.push(85); // Add a new student's mark.
    marks.pop();    // Remove the last student's mark.

    let total = 0;
    let highest = marks[0];
    let lowest = marks[0];
    let passedCount = 0;
    const passedMarks = [];

    for (let i = 0; i < marks.length; i++) {
        total += marks[i];

        if (marks[i] > highest) highest = marks[i];
        if (marks[i] < lowest) lowest = marks[i];

        if (marks[i] >= 40) {
            passedCount++;
            passedMarks.push(marks[i]);
        }
    }

    const average = total / marks.length;
    console.log("Total Marks:", total);
    console.log("Average Marks:", average.toFixed(2));
    console.log("Highest Mark:", highest);
    console.log("Lowest Mark:", lowest);
    console.log("Number of students passed:", passedCount);
    console.log("Students who passed:", passedMarks);
    console.log("Updated marks:", marks);
}

// FUNCTIONS ASSIGNMENT
// Each question is placed in its own block to avoid variable-name conflicts.

// Q1. Create and Call a Function
{
    function greet() {
        console.log("Welcome to JavaScript Programming!");
    }
    greet();
}

// Q2. Function with Parameters
{
    function displayName(name) {
        console.log(`Hello, ${name}! Welcome to the class.`);
    }
    displayName("Ram");
}

// Q3. Add Two Numbers Using a Function
{
    function addNumbers(a, b) {
        console.log("Sum:", a + b);
    }
    addNumbers(10, 20);
}

// Q4. Find the Square of a Number
{
    function findSquare(number) {
        console.log("Square:", number * number);
    }
    findSquare(5);
}

// Q5. Function with Return Value
{
    function calculateArea(length, width) {
        return length * width;
    }
    const area = calculateArea(10, 5);
    console.log("Q5 - Area:", area);
}

// Q6. Check Even or Odd Using a Function
{
    function checkEvenOdd(number) {
        if (number % 2 === 0) {
            console.log("Even Number");
        } else {
            console.log("Odd Number");
        }
    }
    checkEvenOdd(8);
}

// Q7. Find the Largest of Two Numbers
{
    function findLargest(a, b) {
        if (a > b) {
            console.log("Largest Number:", a);
        } else if (b > a) {
            console.log("Largest Number:", b);
        } else {
            console.log("Both numbers are equal.");
        }
    }
    findLargest(25, 40);
}

// Q8. Calculate the Sum of Array Elements Using a Function
{
    function calculateSum(numbers) {
        let sum = 0;
        for (let i = 0; i < numbers.length; i++) {
            sum += numbers[i];
        }
        return sum;
    }

    const numbers = [10, 20, 30, 40, 50];
    const result = calculateSum(numbers);
    console.log("Q8 - Total Sum:", result);
}

// Q9. Create a Function to Calculate Student Grades
{
    function calculateGrade(marks) {
        if (marks < 0 || marks > 100) return "Invalid marks";
        if (marks >= 90) return "A+";
        else if (marks >= 80) return "A";
        else if (marks >= 70) return "B";
        else if (marks >= 60) return "C";
        else if (marks >= 50) return "D";
        else return "F";
    }

    console.log("Q9 - Student Grade:", calculateGrade(85));
    console.log("Grade for 95:", calculateGrade(95));
    console.log("Grade for 45:", calculateGrade(45));
}

// Q10. Create an Arrow Function
{
    const multiplyNumbers = (a, b) => {
        return a * b;
    };
    const result = multiplyNumbers(5, 4);
    console.log("Q10 - Multiplication:", result);
}

// Q11. BONUS - Student Result Management System Using Functions
{
    function getStudentName() {
        return prompt("BONUS - Enter student name:")?.trim() || "Unknown";
    }

    function getMarks() {
        const subject1 = Number(prompt("Enter marks for Subject 1 (0-100):"));
        const subject2 = Number(prompt("Enter marks for Subject 2 (0-100):"));
        const subject3 = Number(prompt("Enter marks for Subject 3 (0-100):"));
        return [subject1, subject2, subject3];
    }

    function calculateTotal(mark1, mark2, mark3) {
        return mark1 + mark2 + mark3;
    }

    function calculatePercentage(total) {
        return (total / 300) * 100;
    }

    function calculateGrade(percentage) {
        if (percentage < 0 || percentage > 100) return "Invalid";
        if (percentage >= 90) return "A+";
        if (percentage >= 80) return "A";
        if (percentage >= 70) return "B";
        if (percentage >= 60) return "C";
        if (percentage >= 50) return "D";
        return "F";
    }

    function checkResult(marks) {
        return marks.every(mark => mark >= 40 && mark <= 100) ? "PASS" : "FAIL";
    }

    function displayResult() {
        const name = getStudentName();
        const marks = getMarks();

        if (marks.some(mark => !Number.isFinite(mark) || mark < 0 || mark > 100)) {
            console.log("Invalid marks. Enter a number from 0 to 100 for every subject.");
            return;
        }

        const total = calculateTotal(marks[0], marks[1], marks[2]);
        const percentage = calculatePercentage(total);
        const grade = calculateGrade(percentage);
        const result = checkResult(marks);

        console.log("Student Name:", name);
        console.log("Subject 1:", marks[0]);
        console.log("Subject 2:", marks[1]);
        console.log("Subject 3:", marks[2]);
        console.log("Total Marks:", total);
        console.log("Percentage:", percentage.toFixed(2) + "%");
        console.log("Grade:", grade);
        console.log("Result:", result);
    }

    displayResult();
}

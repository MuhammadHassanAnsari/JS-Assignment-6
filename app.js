let userName = prompt("Enter Your Name");
let lastName = prompt("Enter Your Name");
let total = 0;

for (let i = 0; i < 5; i++) {
    let marks = +prompt("Enter Marks");
    total = total + marks;
}

function totalMarks(marks) {
    return marks;
}

let a = totalMarks(total);
// console.log(a);



function percentage(percent) {
    return (percent / 500) * 100;

}

let b = percentage(total);
// console.log(b);


function calculateGrade(grade) {
    if (grade >= 90) {
        return "A+";
    } else if (grade >= 80) {
        return "A";
    } else if (grade >= 70) {
        return "B";
    } else if (grade >= 60) {
        return "C";
    } else if (grade >= 50) {
        return "D";
    } else {
        return "Fail";
    }
}

let c = calculateGrade(b);
// console.log(c);


function checkResult(result) {
    if (result > 50) {
        return "Pass";
    } else {
        return "Fail";
    }
}

let d = checkResult(b);
// console.log(d);



let finalDisplay =
    function (displayname, displaylastname, displayMarks, displayper, displaygrad, displaysta) {
        console.log("------ STUDENT NAME ----");
        console.log("Student Name = " + displayname + " " + displaylastname);
        console.log("Total Marks = " + displayMarks);
        console.log("Percentage = " + displayper);
        console.log("Grade = " + displaygrad);
        console.log("Result Status = " + displaysta);

    }

finalDisplay(userName, lastName, a, b, c, d);


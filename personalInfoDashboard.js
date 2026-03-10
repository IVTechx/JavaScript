//making only currectYear and student status and contact let, as they are more changeable than others variables
const firstName = "Inessa";
const lastName = "Voskanyan";
const birthYear = 2000;
let currentYear = 2026;
let isStudent = false;
const hobbies = ["reading", "piano", "overthinking"];
const contact = {
    email: "inessa.voskanyan.techx@gmail.com",
    phone: "010-28-88-88",
    city: "Yerevan"
};

console.log(`Hi, my name is ${firstName} ${lastName}. I live in ${contact.city}.`);
console.log(`I am ${currentYear - birthYear} years old and currently ${isStudent ? "a student" : "not a student"}.\n`);

//Comparison - strict, not strict
let ageString = "25";
let ageNumber = 25;

console.log(`Not strict comparison is ${ageString == ageNumber} \nStrict comparison is ${ageString === ageNumber}\n`);
console.log(`Data type of variable ageString is ${typeof ageString} \nData type of variable ageNumber is ${typeof ageNumber}\n`);

//If else statment practice
let score = 79;
let yourGrade;
if (score >= 90 && score <= 100)
    yourGrade = "A";
else if (score >= 80 && score <= 89)
    yourGrade = "B";
else if (score >= 70 && score <= 79)
    yourGrade = "C";
else if (score >= 60 && score <= 69)
    yourGrade = "D";
else if (score >= 0 && score <= 59)
    yourGrade = "F";
else
    yourGrade = "Invalid";

console.log("Your Grade is " + yourGrade);
//Score range of the grade
// const grade = {
//     A: "90-100",
//     B: "80-89",
//     C: "70-79",
//     D: "60-69",
//     F: "below 60"
// }
// console.log("Score range: " + grade[yourGrade] + "\n");

//Switch use
switch (yourGrade) {
    case "A":
        console.log("Excellent work!");
        break;
    case "B":
        console.log("Good job!");
        break;
    case "C":
        console.log("Keep improving.");``
        break;
    case "D":
        console.log("Try harder.");
        break;
    case "F":
        console.log("Needs serious effort.");
        break;
    case "Invalid":
        console.log("Invalid grade");
        break;
}

//Teranary operator 
console.log((yourGrade === 'C' || yourGrade === 'B' || yourGrade === 'A') ? "You passed" : "You failed");

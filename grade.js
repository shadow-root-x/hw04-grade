// grade.js - შეფასება 0-დან 100-მდე ქულისთვის
const score = 100;
let grade;

// ჯაჭვი უმაღლესი შეფასებიდან ქვემოთ
if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 61) {
  grade = "D";
} else if (score >= 51) {
  grade = "E";
} else {
  grade = "F";
}

// ternary: გამსვლელი ქულაა 51
const result = score >= 51 ? "passed" : "not passed";

let message;
switch (grade) {
  case "A":
    message = "Excellent!";
    break;
  case "B":
    message = "Very good!";
    break;
  case "C":
    message = "Good.";
    break;
  case "D":
    message = "Satisfactory.";
    break;
  case "E":
    message = "You passed, keep practicing.";
    break;
  default:
    message = "Try again.";
    break;
}

console.log("Score:", score);
console.log("Grade:", grade);
console.log("Result:", result);
console.log("Message:", message);
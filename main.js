// ==========================================
// Assignment 1 - Complete JavaScript Solutions
// ==========================================

// 1- Print entered number
function question1() {
  let num = Number(window.prompt("Q1: Enter a number:"));
  console.log("Output:", num);
}

// 2- Check if divisible by 3 and 4
function question2() {
  let num = Number(window.prompt("Q2: Enter a number:"));
  if (num % 3 === 0 && num % 4 === 0) {
    console.log("Output: Yes");
  } else {
    console.log("Output: No");
  }
}

// 3- Max of 2 integers
function question3() {
  let num1 = Number(window.prompt("Q3: Enter first integer:"));
  let num2 = Number(window.prompt("Q3: Enter second integer:"));
  if (num1 > num2) {
    console.log("Output:", num1);
  } else {
    console.log("Output:", num2);
  }
}

// 4- Negative or Positive
function question4() {
  let num = Number(window.prompt("Q4: Enter an integer:"));
  if (num < 0) {
    console.log("Output: negative");
  } else {
    console.log("Output: positive");
  }
}

// 5- Max and Min of 3 integers
function question5() {
  let num1 = Number(window.prompt("Q5: Enter first integer:"));
  let num2 = Number(window.prompt("Q5: Enter second integer:"));
  let num3 = Number(window.prompt("Q5: Enter third integer:"));

  let max = num1;
  if (num2 > max) max = num2;
  if (num3 > max) max = num3;

  let min = num1;
  if (num2 < min) min = num2;
  if (num3 < min) min = num3;

  console.log("max element =", max);
  console.log("min element =", min);
}

// 6- Even or Odd (Note: Q7 in PDF is the example for Q6)
function question6() {
  let num = Number(window.prompt("Q6: Enter an integer:"));
  if (num % 2 === 0) {
    console.log("Output: even");
  } else {
    console.log("Output: odd");
  }
}

// 8- Vowel or Consonant
function question8() {
  let char = window.prompt("Q8: Enter a character:").toLowerCase();
  if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
    console.log("Output: vowel");
  } else {
    console.log("Output: Consonant");
  }
}

// 9- Print all numbers from 1 to N
function question9() {
  let num = Number(window.prompt("Q9: Enter an integer:"));
  let output = "";
  for (let i = 1; i <= num; i++) {
    output += i + (i < num ? ", " : "");
  }
  console.log("Output:", output);
}

// 10- Multiplication table up to 12
function question10() {
  let num = Number(window.prompt("Q10: Enter an integer:"));
  let output = "";
  for (let i = 1; i <= 12; i++) {
    output += num * i + " ";
  }
  console.log("Outputs:", output.trim());
}

// 11- Print all even numbers between 1 and N
function question11() {
  let num = Number(window.prompt("Q11: Enter a number:"));
  let output = "";
  for (let i = 2; i <= num; i += 2) {
    output += i + " ";
  }
  console.log("Output:", output.trim());
}

// 12 (Part A)- Power calculation (base ^ exponent)
function question12A() {
  let base = Number(window.prompt("Q12a: Enter base integer:"));
  let exponent = Number(window.prompt("Q12a: Enter exponent integer:"));
  let result = 1;
  for (let i = 0; i < exponent; i++) {
    result *= base;
  }
  console.log("Output:", result);
}

// 12 (Part B)- Marks of 5 subjects (Total, Average, Percentage)
function question12B() {
  let m1 = Number(window.prompt("Q12b: Enter mark 1:"));
  let m2 = Number(window.prompt("Q12b: Enter mark 2:"));
  let m3 = Number(window.prompt("Q12b: Enter mark 3:"));
  let m4 = Number(window.prompt("Q12b: Enter mark 4:"));
  let m5 = Number(window.prompt("Q12b: Enter mark 5:"));

  let total = m1 + m2 + m3 + m4 + m5;
  let average = total / 5;
  let percentage = (total / 500) * 100;

  console.log("Total marks =", total);
  console.log("Average Marks =", average);
  console.log("Percentage =", percentage);
}

// 13- Number of days in a month (using if-else)
function question13() {
  let month = Number(window.prompt("Q13: Enter Month Number (1-12):"));
  if (month === 2) {
    console.log("Days in Month: 28 or 29");
  } else if (month === 4 || month === 6 || month === 9 || month === 11) {
    console.log("Days in Month: 30");
  } else if (month >= 1 && month <= 12) {
    console.log("Days in Month: 31");
  } else {
    console.log("Invalid Month Number");
  }
}

// 14- 5 Subjects Percentage and Grade
function question14() {
  let physics = Number(window.prompt("Q14: Enter Physics mark:"));
  let chemistry = Number(window.prompt("Q14: Enter Chemistry mark:"));
  let biology = Number(window.prompt("Q14: Enter Biology mark:"));
  let math = Number(window.prompt("Q14: Enter Mathematics mark:"));
  let computer = Number(window.prompt("Q14: Enter Computer mark:"));

  let percentage = ((physics + chemistry + biology + math + computer) / 500) * 100;
  let grade = "";

  if (percentage >= 90) {
    grade = "Grad A";
  } else if (percentage >= 80) {
    grade = "Grad B";
  } else if (percentage >= 70) {
    grade = "Grad C";
  } else if (percentage >= 60) {
    grade = "Grad D";
  } else if (percentage >= 40) {
    grade = "Grad E";
  } else {
    grade = "Grad F";
  }

  console.log("Percentage =", percentage + "%");
  console.log(grade);
}

// ==========================================
// Using switch case (Questions 15 to 20)
// ==========================================

// 15- Total number of days in month
function question15() {
  let month = Number(window.prompt("Q15: Enter Month Number (1-12):"));
  switch (month) {
    case 1:
    case 3:
    case 5:
    case 7:
    case 8:
    case 10:
    case 12:
      console.log("Days in Month: 31");
      break;
    case 4:
    case 6:
    case 9:
    case 11:
      console.log("Days in Month: 30");
      break;
    case 2:
      console.log("Days in Month: 28 or 29");
      break;
    default:
      console.log("Invalid Month Number");
  }
}

// 16- Vowel or Consonant
function question16() {
  let char = window.prompt("Q16: Enter an alphabet:").toLowerCase();
  switch (char) {
    case "a":
    case "e":
    case "i":
    case "o":
    case "u":
      console.log("vowel");
      break;
    default:
      console.log("consonant");
  }
}

// 17- Maximum between two numbers
function question17() {
  let num1 = Number(window.prompt("Q17: Enter first number:"));
  let num2 = Number(window.prompt("Q17: Enter second number:"));
  switch (true) {
    case num1 > num2:
      console.log("Max:", num1);
      break;
    case num2 > num1:
      console.log("Max:", num2);
      break;
    default:
      console.log("Both numbers are equal");
  }
}

// 18- Even or Odd
function question18() {
  let num = Number(window.prompt("Q18: Enter a number:"));
  switch (num % 2) {
    case 0:
      console.log("even");
      break;
    default:
      console.log("odd");
  }
}

// 19- Positive, Negative, or Zero
function question19() {
  let num = Number(window.prompt("Q19: Enter a number:"));
  switch (true) {
    case num > 0:
      console.log("positive");
      break;
    case num < 0:
      console.log("negative");
      break;
    default:
      console.log("zero");
  }
}

// 20- Simple Calculator
function question20() {
  let num1 = Number(window.prompt("Q20: Enter first number:"));
  let operator = window.prompt("Q20: Enter operator (+, -, *, /):");
  let num2 = Number(window.prompt("Q20: Enter second number:"));

  switch (operator) {
    case "+":
      console.log(`${num1} + ${num2} = ${num1 + num2}`);
      break;
    case "-":
      console.log(`${num1} - ${num2} = ${num1 - num2}`);
      break;
    case "*":
      console.log(`${num1} * ${num2} = ${num1 * num2}`);
      break;
    case "/":
      if (num2 !== 0) {
        console.log(`${num1} / ${num2} = ${num1 / num2}`);
      } else {
        console.log("Cannot divide by zero");
      }
      break;
    default:
      console.log("Invalid operator");
  }
}


question1();
 question2();
question3();
question4();
question5();
question6();
question8();
question9();
question10();
question11();
question12A();
question12B();
question13();
question14();
question15();
question16();
question17();
question18();
question19();
question20();


// Q1
function q1(){

let states = ["Andhra Pradesh","Bihar","Odisha","Uttar Pradesh","Maharashtra","Assam","Kerala"];

let result = states.filter(state => 
!["a","e","i","o","u"].includes(state[0].toLowerCase())
);

document.getElementById("q1").innerText = result;

}


// Q2
function q2(){

let str = "I love my India";

let result = str.split(" ").reverse().join(" ");

document.getElementById("q2").innerText = result;

}


// Q3
function q3(){

let string = "INDIA".split("");

string.splice(3,0,"O","N","E","S");

let result = string.join("");

document.getElementById("q3").innerText = result;

}


// Q4
function q4(){

let text = "This is a simple javascript example";

let vowels = 0;
let consonants = 0;

for(let char of text.toLowerCase()){

if("aeiou".includes(char)){
vowels++;
}
else if(char >= "a" && char <= "z"){
consonants++;
}

}

document.getElementById("q4").innerText =
"Vowels: "+vowels+" Consonants: "+consonants;

}


// Q5
function correctfn(string, wrong, correct){

return string.replace(wrong,correct);

}

function q5(){

let sentence = "I love Javscript";

let result = correctfn(sentence,"Javscript","JavaScript");

document.getElementById("q5").innerText = result;

}


// Q6
function q6(){

let inputArr = [1,2,3,9,10,7,5,4,3];

let result = inputArr.filter(num => num > 5);

document.getElementById("q6").innerText = result;

}


// Q7
function q7(){

const students = [
{ name: "Ram", scores: [80,70,60]},
{ name: "Mohan", scores: [80,70,90]},
{ name: "Sai", scores: [60,70,80]},
{ name: "Hemang", scores: [90,90,80,80]}
];

let result = students.map(student => {

let total = student.scores.reduce((a,b)=>a+b,0);

let avg = total / student.scores.length;

return {name:student.name , average:avg};

});

document.getElementById("q7").innerText = JSON.stringify(result);

}


// Q8
function digitSum(num){

while(num >= 10){

num = num.toString().split("").reduce((a,b)=>a+Number(b),0);

}

return num;

}

function q8(){

let result = digitSum(456);

document.getElementById("q8").innerText = result;

}


// Q9
function q9(){

let paragraph = "JavaScript is a powerful programming language used for web development.";

let words = paragraph.trim().split(" ").length;

document.getElementById("q9").innerText = words;

}


// Q10
function q10(){

let str = "Hello";

let result = str.split("").reverse().join("");

document.getElementById("q10").innerText = result;

}


// Q11
function q11(){

let students = {

student1:{subject1:44,subject2:56,subject3:87,subject4:97,subject5:37},
student2:{subject1:44,subject2:56,subject3:87,subject4:97,subject5:37},
student3:{subject1:44,subject2:56,subject3:87,subject4:97,subject5:37}

};

let result = {};

for(let key in students){

let marks = Object.values(students[key]);

let avg = marks.reduce((a,b)=>a+b,0) / marks.length;

result[key] = {average: Math.round(avg)};

}

document.getElementById("q11").innerText = JSON.stringify(result);

}

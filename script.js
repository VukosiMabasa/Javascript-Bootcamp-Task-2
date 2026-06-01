//4.2.1 Select elements using getElementById()

const nameInput = document.getElementById("studentName");
const markInput = document.getElementById("studentMark");
const submitBtn = document.getElementById("submitBtn");
const resultDiv = document.getElementById("result");
const studentList = document.getElementById("studentList");

submitBtn.addEventListener("click", function() {

    //4.2.2 Read values and parse number

    let name = nameInput.value.trim();
    let mark = parseInt(markInput.value);

    //4.2.3 Validate inputs
    if(name === ""){

        resultDiv.textContent = "Please enter a student name.";
        return;

    }

    if(isNaN(mark) || mark < 0 || mark > 100){

        resultDiv.textContent = "Please enter a mark between 0 and 100.";
        return;

    }

    //4.2.4 Determine grade using if-else statement

    let result = "";
    let grade = "";

    if(mark >= 80){

        result = "PASS";
        grade = "Distinction";

    }else if(mark >= 65){

        result = "PASS";
        grade = "Merit";

    }else if(mark >= 50){

        result = "PASS";
        grade = "Pass";

    }else{

        result = "FAIL";
        grade = "Fail";
        
    }

    //4.2.5 Update result area

    resultDiv.textContent = `${name} scored ${mark}% - ${result} (${grade})`;

    //4.2.6 Add result to list

    const list = document.createElement("li");

    list.textContent = `${name} - ${mark}% - ${result} (${grade})`;

    studentList.appendChild(list);

})

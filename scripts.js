function checkScore() {
   
    const scoreInput = document.getElementById("scoreInput").value;
    const resultDisplay = document.getElementById("result-text");

   
    if (scoreInput === "") {
        resultDisplay.innerText = "გთხოვთ, ჩაწეროთ ქულა!";
        resultDisplay.style.color = "orange";
        return;
    }

    const score = Number(scoreInput);
    let message = "";
    let color = "";

    
    if (score > 90) {
        message = "შესანიშნავი შედეგია! A";
        color = "green";
    } else if (score >= 70 && score <= 90) {
        message = "კარგია! B";
        color = "#28a745"; 
    } else if (score >= 50 && score < 70) {
        message = "დამაკმაყოფილებელია. C";
        color = "#ffc107"; 
    } else {
        message = "სამწუხაროდ, ვერ ჩააბარე.";
        color = "red";
    }


    resultDisplay.innerText = message;
    resultDisplay.style.color = color;
}
function showData(name, roll_no) {
    if (roll_no > 100) {
        console.log("Roll No:", roll_no);
    } else {
        console.log("Name:", name);
    }
}

showData("Arthi", 13);  


window.onload = function () {
    alert("Welcome to Arthi Bhowmick’s Portfolio!");
};


function showDateTime() {
    const now = new Date();
    alert("Current Time: " + now.toLocaleTimeString());
}

setTimeout(() => {
    const heading = document.getElementById("main-heading");
    heading.textContent = "Welcome to My Portfolio!";
}, 2000);

// Assignment 1 - Show More / Show Less
function toggleText() {
    var dots = document.getElementById("dots");
    var moreText = document.getElementById("more");
    var btn = document.getElementById("btn");

    if (dots.style.display === "none") {
        dots.style.display = "inline";
        btn.innerHTML = "Show More";
        moreText.style.display = "none";
    } else {
        dots.style.display = "none";
        btn.innerHTML = "Show Less";
        moreText.style.display = "inline";
    }
}

// Assignment 2 - Check Name and Email
function checkFields() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;

    if (name === "") {
        alert("Please enter your name!");
        return false;
    }
    if (email === "") {
        alert("Please enter your email!");
        return false;
    }
    alert("Form submitted successfully!");
    return true;
}

// Assignment 3 - Check Student Name and Campus
function checkCampus() {
    var name = document.getElementById("sname").value;
    var campus = document.getElementById("campus").value;

    if (name === "" || campus === "") {
        alert("Both fields are required!");
        return false;
    }

    alert("Student: " + name + "\nCampus: " + campus);
    return true;
}

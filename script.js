var form = document.getElementById("registerForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    var name = document.getElementById("studentName").value;
    var registerNumber = document.getElementById("registerNumber").value;
    var email = document.getElementById("email").value;
    var phone = document.getElementById("phone").value;
    var selectedEvent = document.getElementById("event").value;

    if (name == "" || registerNumber == "" || email == "" || phone == "" || selectedEvent == "") {
        document.getElementById("message").innerHTML = "Please fill all the details.";
    }
    else {
        document.getElementById("message").innerHTML =
            "Registration successful! Thank you, " + name + ".";

        form.reset();
    }
});

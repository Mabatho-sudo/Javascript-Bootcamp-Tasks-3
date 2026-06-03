/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/JSP_Servlet/JavaScript.js to edit this template
 */


const form = document.getElementById("signupForm");

form.addEventListener("submit", function(event){

    event.preventDefault();

    let username =
        document.getElementById("username");

    let email =
        document.getElementById("email");

    let password =
        document.getElementById("password");

    let terms =
        document.getElementById("terms");

    let valid = true;

    document.getElementById("usernameError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("passwordError").innerHTML = "";
    document.getElementById("termsError").innerHTML = "";

    username.classList.remove("invalid");
    email.classList.remove("invalid");
    password.classList.remove("invalid");

    if(username.value.trim() === ""){

        document.getElementById("usernameError")
                .innerHTML = "Username required";

        username.classList.add("invalid");

        valid = false;
    }

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email.value)){

        document.getElementById("emailError")
                .innerHTML = "Invalid email";

        email.classList.add("invalid");

        valid = false;
    }

    if(password.value.length < 8){

        document.getElementById("passwordError")
                .innerHTML = "Minimum 8 characters";

        password.classList.add("invalid");

        valid = false;
    }

    if(!terms.checked){

        document.getElementById("termsError")
                .innerHTML = "Accept terms";

        valid = false;
    }

    if(valid){

        alert("Signup Successful");
    }

});
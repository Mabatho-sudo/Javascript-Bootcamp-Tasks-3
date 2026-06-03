/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/JSP_Servlet/JavaScript.js to edit this template
 */


const resendBtn =
    document.getElementById("resendBtn");

let seconds = 10;

const timer = setInterval(function(){

    resendBtn.innerHTML =
        "Resend Verification (" +
        seconds + ")";

    seconds--;

    if(seconds < 0){

        clearInterval(timer);

        resendBtn.disabled = false;

        resendBtn.innerHTML =
            "Resend Verification";
    }

},1000);
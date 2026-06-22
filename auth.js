function togglePassword(){

let password =
document.getElementById("password");

if(password.type === "password"){
password.type = "text";
}
else{
password.type = "password";
}

}

const loginForm =
document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener(
"submit",
function(e){

e.preventDefault();

alert("Login Successful!");

window.location.href =
"dashboard.html";

});

}

const registerForm =
document.getElementById("registerForm");

if(registerForm){

registerForm.addEventListener(
"submit",
function(e){

e.preventDefault();

alert(
"Account Created Successfully!"
);

window.location.href =
"login.html";

});

}
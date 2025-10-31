function validateForm() {

document. getElementById(`fnameError`).innerHTML="";
document.getElementById(`lnameError`).innerHTML="";
document.getElementById(`emailError`).innerHTML="";
document.getElementById(`passError`).innerHTML="";
document.getElementById(`genError`).innerHTML="";
document.getElementById(`skillsError`).innerHTML="";
document.getElementById(`skillsError`).innerHTML="";
document.getElementById(`cityError`).innerHTML="";

const fname = document.getElementById(`fname`).value;
const lname = document.getElementById(`lname`).value;
const email = document.getElementById("email").value;
const pass= document.getElementById("pass").value;
const gender = document.querySelector(`input[name="gen"]:checked`);
const skills = document.querySelectorAll(`input[name="skills]:checked`);
const city =document.getElementById("city").value;

if(fname==""){
    document.getElementById(`fnameError`).innerHTML="FirstName is required";
    return false;
}
if(lname==""){
    document.getElementById(`lnameError`).innerHTML="LastName is required";
return false;
}
if(email==""){
    document.getElementById(`emailError`).innerHTML="Email is required";
    return false;
}
if(pass==""){
    document.getElementById(`passError`).innerHTML="Password is required";
    return false;
}
if(!gender){
    document.getElementById(`genError`).innerHTML="Select Your gender";
    return false;
}
if(skills.length==0){
    document.getElementById(`skillsError`).innerHTML="select al last one skill";
    return false;
}
if(city==""){
    document.getElementById(`cityError`).innerHTML="Select your city";
    return false;
}
return true;}

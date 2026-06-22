const resumeFile =
document.getElementById("resumeFile");

resumeFile.addEventListener(
"change",
function(){

const score =
Math.floor(Math.random()*25)+70;

document.getElementById("score")
.innerText = score + "%";

const feedback =
document.getElementById("feedbackList");

feedback.innerHTML = "";

const suggestions = [

"Add more technical skills.",
"Improve project descriptions.",
"Use measurable achievements.",
"Add industry keywords.",
"Optimize ATS formatting."

];

suggestions.forEach(item=>{

let li =
document.createElement("li");

li.textContent = item;

feedback.appendChild(li);

});

});
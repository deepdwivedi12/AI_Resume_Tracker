let xp = 80;

function gainXP(){

xp += 10;

document.getElementById("xp").innerText = xp;

if(xp >= 500){

alert("🎉 Level Up!");

}

}
const password = document.getElementById("password");

const length = document.getElementById("length");

const lengthValue = document.getElementById("lengthValue");

const uppercase = document.getElementById("uppercase");

const lowercase = document.getElementById("lowercase");

const numbers = document.getElementById("numbers");

const symbols = document.getElementById("symbols");

const generate = document.getElementById("generate");

const copyBtn = document.getElementById("copyBtn");

const strengthText = document.getElementById("strengthText");

const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const lowerChars = "abcdefghijklmnopqrstuvwxyz";

const numberChars = "0123456789";

const symbolChars = "!@#$%^&*()_+[]{}<>?/";

length.addEventListener("input",()=>{

lengthValue.innerText = length.value;

});

generate.addEventListener("click",()=>{

let characters="";

if(uppercase.checked) characters+=upperChars;

if(lowercase.checked) characters+=lowerChars;

if(numbers.checked) characters+=numberChars;

if(symbols.checked) characters+=symbolChars;

if(characters===""){

alert("Select at least one option");

return;

}

let pass="";

for(let i=0;i<length.value;i++){

pass+=characters.charAt(Math.floor(Math.random()*characters.length));

}

password.value=pass;

checkStrength();

});

copyBtn.addEventListener("click",()=>{

navigator.clipboard.writeText(password.value);

copyBtn.innerText="Copied!";

setTimeout(()=>{

copyBtn.innerText="Copy";

},1500);

});

function checkStrength(){

let score=0;

if(uppercase.checked) score++;

if(lowercase.checked) score++;

if(numbers.checked) score++;

if(symbols.checked) score++;

if(length.value>=12) score++;

if(score<=2){

strengthText.innerText="Weak";

strengthText.style.color="red";

}

else if(score<=4){

strengthText.innerText="Medium";

strengthText.style.color="orange";

}

else{

strengthText.innerText="Strong";

strengthText.style.color="lime";

}

}
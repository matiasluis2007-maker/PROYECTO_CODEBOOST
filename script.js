
const form = document.getElementById("form");
const inputs = form.querySelectorAll("input");

function showError(input, message){
const error = input.nextElementSibling;
error.textContent = message;
}

function clearError(input){
const error = input.nextElementSibling;
error.textContent = "";
}

inputs.forEach(input=>{
input.addEventListener("blur",()=>{
if(input.type==="email" && !input.value.includes("@")){
showError(input,"Email inválido");
}else if(input.required && input.value===""){
showError(input,"Campo obligatorio");
}else{
clearError(input);
}
});
});

form.addEventListener("submit",(e)=>{
let valid=true;

inputs.forEach(input=>{
if(input.required && input.value===""){
showError(input,"Campo obligatorio");
valid=false;
}
});

const terms=document.getElementById("terminos");

if(!terms.checked){
showError(terms.parentElement,"Debes aceptar términos");
valid=false;
}

if(!valid){
e.preventDefault();
}
});

const observer=new IntersectionObserver(entries=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.classList.add("show");
}
});
});

document.querySelectorAll(".animate-on-scroll").forEach(el=>observer.observe(el));

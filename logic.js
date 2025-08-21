

function addform() {
  let form = document.createElement("div");
  let img = document.getElementsByClassName("carousel-item")[0];
  img.appendChild(form);


  form.style.width = "500px";
  form.style.backgroundColor = "black";
  form.style.zIndex = "50";
  form.style.position = "absolute";
  form.style.top = "50%";
  form.style.left = "50%";
  form.style.transform = "translate(-50%, -50%)";
  form.style.border = "3px solid red";
  form.style.padding = "20px";

  
  form.style.display = "flex";
  form.style.flexDirection = "column";
  form.style.alignItems = "center";
  form.style.justifyContent = "space-between";
  form.style.gap = "10px";


  const inputbox = document.createElement("input");
  const inputboxtwo = document.createElement("input");
  const inputboxthree = document.createElement("input");
  const inputboxfour = document.createElement("input");
  const submitbtn = document.createElement("button");


  inputbox.placeholder = "Enter your name";
  inputboxtwo.placeholder = "Your Gender";
  inputboxthree.placeholder = "Your Age";
  inputboxfour.placeholder = "Your Weight";


  const inputs = [inputbox, inputboxtwo, inputboxthree, inputboxfour];
  inputs.forEach(input => {
    input.style.width = "300px";
    input.style.height = "30px";
    input.style.fontSize = "16px";
  });

  // Button styling
  submitbtn.textContent = "Submit";
  submitbtn.style.backgroundColor = "red";
  submitbtn.style.color = "white";
  submitbtn.style.padding = "10px 20px";
  submitbtn.style.border = "none";
  submitbtn.style.fontSize = "16px";
  submitbtn.style.cursor = "pointer";


  submitbtn.addEventListener("click", function () {
    form.remove();
  });


  form.appendChild(inputbox);
  form.appendChild(inputboxtwo);
  form.appendChild(inputboxthree);
  form.appendChild(inputboxfour);
  form.appendChild(submitbtn);
}






// Data Counter

let valuesDisplay = document.querySelectorAll(".nums")
let interval = 8000;
valuesDisplay.forEach((valuesDisplay)=>{
   let startValue =0;
   let endValue=parseInt(valuesDisplay.getAttribute("data-val"));
   let duration = Math.floor(interval/endValue);
   let counter = setInterval(function(){
      startValue+=1;
   valuesDisplay.textContent=startValue
   if(startValue==endValue){
      clearInterval(counter);
   }
   },duration)
})




let facebook=document.getElementById("facebook");
facebook.addEventListener("click",function(){
  window.location="https://www.facebook.com/"
})



let instagram=document.getElementById("instagram");
facebook.addEventListener("click",function(){
  window.location="https://www.facebook.com/"
})






// Classes hovering

let classImg=document.querySelectorAll(".imgbox");
let imgText=document.querySelectorAll(".imgtext");
      let price=document.createElement("div")


classImg.forEach((box,index)=>{
   box.addEventListener("mouseover",()=>{
      imgText[index].style.backgroundColor = "blue";


      price.style.width="80px"
      price.style.color="white"
      price.style.height="50px"
       price.style.display = "flex";
    price.style.justifyContent = "center";
    price.style.alignItems = "center";
    price.style.marginTop = "10px";

      price.textContent="$100"
      price.style.backgroundColor="red"
       price.style.clipPath = "polygon(0% 0%, 85% 0%, 100% 50%, 85% 100%, 0% 100%)";
      box.appendChild(price);
   });

     box.addEventListener("mouseout", () => {
    imgText[index].style.backgroundColor = "black"; 


    price.remove();
    
  });
})
  




const resultBmi = ()=>{

  let height = parseInt(document.getElementById("height").value)/100;
let weight = parseInt(document.getElementById("weight").value);
let result = document.getElementById("result");

 
let bmi = weight / (height * height);
  result.innerHTML=bmi.toFixed(1);

  if(bmi<18.5){
    document.getElementById("messege").innerHTML="You are Underweight"
    document.getElementById("message").style.color="wheat"

}
else if(bmi>18.5 && bmi<24.4){
    document.getElementById("messege").innerHTML="You have Normal Weight"
    document.getElementById("messege").style.color="lightgreen"

}
else if(bmi>24.4 && bmi<29.9){
    document.getElementById("messege").innerHTML="You are Over weight"
    document.getElementById("messege").style.color="red"

}
else if(bmi>29.9){
    document.getElementById("messege").innerHTML="You are Obese"
    document.getElementById("messege").style.color="red"

}
else{
    document.getElementById("messege").innerHTML="Enter Your Height Weight"
    document.getElementById("messege").style.color="red"

}
}



let footerbtn=document.getElementById("footerbtn");
footerbtn.addEventListener("click",function(){
  alert("Subscribed !");
})



const reload=()=>{
  
  let height = document.getElementsByClassName("heightclass")[0].value=""
let weight = document.getElementsByClassName("weightclass")[0].value=""
let message = document.getElementsByClassName("messegeclass")[0].innerHTML=""
let result=document.getElementsByClassName("resultclass")[0].innerHTML=""

}
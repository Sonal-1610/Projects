let counter=0;
let p=document.querySelector(".count")
let increase=document.querySelector(".increment")
let decrease=document.querySelector(".decrement")

increase.addEventListener("click",()=>{
    console.log("increase");
    p.innerHTML= ++counter;
})


decrease.addEventListener("click",()=>{
     if(counter>0){
    console.log("decrease")
   
    p.innerHTML=--counter;}
})

let reset=document.createElement("button")
reset.innerText="Reset Count";
let body=document.querySelector("body")
body.append(reset);
reset.addEventListener("click",()=>{
    console.log("reset");
    counter=0;
    p.innerText=counter;
})

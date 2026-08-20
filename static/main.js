const choice = ["🎰", "🎲", "🤑"];
const form = document.querySelector("#form1");
const headerx1 = document.querySelector("#headerx1")
const headerx2 = document.querySelector("#headerx2")
const headerx3 = document.querySelector("#headerx3")
const header = document.querySelector("#header2")
const formx = document.querySelector("#formx")
form.addEventListener("submit", function(event){
event.preventDefault();
 let p = 0
 const interval = setInterval(function() {
 const choices =  {
  "c1": choice[Math.floor(Math.random() * 3)],
  "c2": choice[Math.floor(Math.random() * 3)],
  "c3": choice[Math.floor(Math.random() * 3)]};
   headerx1.textContent = choices["c1"]
   headerx2.textContent = choices["c2"]  
   headerx3.textContent = choices["c3"]   
   p += 1
   if (p > 50) { 
    clearInterval(interval)
   
   fetch("/result", {
   method: "POST",
   headers: {
    "Content-Type": "Application/json" 
   }, 
   body: JSON.stringify({
   c1: choices["c1"],
   c2: choices["c2"],
   c3: choices["c3"]
   


   })
  })
   .then(function(response){
    return response.json();
   }) 
   .then(function(data){
    header.textContent = data["Result"]
   

   });
   } 
 }, 100);
});
formx.addEventListener("submit", function(event){
event.preventDefault();
 const interval = setInterval(function() {
 const choices =  {
  "c1": choice[Math.floor(Math.random() * 3)],
  "c2": choice[Math.floor(Math.random() * 3)],
  "c3": choice[Math.floor(Math.random() * 3)]};
   headerx1.textContent = choices["c1"]
   headerx2.textContent = choices["c2"]  
   headerx3.textContent = choices["c3"]   
   if (choices["c1"] === choices["c2"] && choices["c2"] === choices["c3"]) { 
    clearInterval(interval)
   
   fetch("/result", {
   method: "POST",
   headers: {
    "Content-Type": "Application/json" 
   }, 
   body: JSON.stringify({
   c1: choices["c1"],
   c2: choices["c2"],
   c3: choices["c3"]
   


   })
  })
   .then(function(response){
    return response.json();
   }) 
   .then(function(data){
    header.textContent = data["Result"]
   

   });
   }
 }, 100);
});











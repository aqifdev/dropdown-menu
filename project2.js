// 1. 
let select_btn = document.querySelector(".select-btn");
let options_show = document.querySelector(".options");
let selector = document.querySelector(".selector");
let li = document.querySelectorAll("li"); 
let dropdown = document.querySelector(".dropdown");
let arrow = document.querySelector(".arrow")

//1 . 
select_btn.addEventListener("click",function(){
    options_show.classList.toggle("show")
    arrow.classList.toggle("rotate")
})
// 2. 
li.forEach(function(item){
item.addEventListener("click", function(){
    // console.log(item.textContent)
    selector.textContent = item.textContent;
arrow.classList.remove("rotate")
    options_show.classList.remove("show")
})  
})

// 3. 
document.addEventListener("click", function(evt){
// console.log(evt.target)
// console.log(dropdown.contains(evt.target))
if(!dropdown.contains(evt.target)){
 options_show.classList.remove("show")
 arrow.classList.remove("rotate")
}
})
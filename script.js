// box1
const box1 = document.getElementById("box-1");
box1.addEventListener("click",()=>{
    box1.style.backgroundColor="red"
})
//box2
const box2 = document.getElementById("box-2");
box2.addEventListener("click",()=>{
    box2.style.backgroundColor="green"
})
//box3
const box3 = document.getElementById("box-3");
box3.addEventListener("click",()=>{
    box3.style.backgroundColor="blue"
})
//box4
const box4 = document.getElementById("box-4");
box4.addEventListener("click",()=>{
    box4.style.backgroundColor="yellow"
})
// for greet mechanism
const heading = document.getElementById("heading");
const input = document.getElementById("int");
const button = document.getElementById("btn");

button.addEventListener("click", () => {
  const name = input.value.trim();

  if (name === "") {
    heading.innerText = "hello,";
  } else {
    heading.innerText = "hello, " + name;
  }
});



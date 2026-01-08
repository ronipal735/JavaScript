let btn = document.querySelector("#btn");

btn.onclick = (evt) => {
  console.log(evt);                               //  Event Object
  console.log(evt.type);
  console.log(evt.target);
  console.log(evt.clientX,evt.clientY);
  console.log("button was clicked.");
};


let btn1 = document.querySelector("#btn1");

btn1.ondblclick = () => {
  console.log("button was clicked twice.");
};

let div = document.querySelector("#box");
 
// div.onmouseover = () => {
//   console.log("you are inside the div")
// };

// Or
 




// Event Listener Method

// Add
div.addEventListener("mouseover", (evt)=>{
  console.log("you are inside the div1");
  console.log(evt.type);
  console.log(evt.target);
  console.log(evt.clientX,evt.clientY);
});

const abc = ()=>{
  console.log("you are inside the div2");              //
};

div.addEventListener("mouseover",abc);


div.addEventListener("mouseover", ()=>{
  console.log("you are inside the div3");
});

// To remove the event we need to first add the function to some variable for reference so that later it can be easily removed.

div.removeEventListener("mouseover",abc);       // by this div2 is removed.

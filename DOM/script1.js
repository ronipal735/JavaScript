let newButton = document.createElement("button");                         // Here the button element is created and then further used.
newButton.innerText = "Click me";
console.log(newButton);

let newButton1 = document.createElement("button");
newButton1.innerText = "Click me-1";
console.log(newButton1);

let newButton2 = document.createElement("button");
newButton2.innerText = "Click me-2";
console.log(newButton2);

let newButton3 = document.createElement("button");
newButton3.innerText = "Click me-3";
console.log(newButton3);




let div = document.querySelector("div");                     // add at the end of the node  (inside of the container)
div.append(newButton);

let div1 = document.querySelector("div");                    //add at the start of the node  (inside)
div1.prepend(newButton1);

let div2 = document.querySelector("div");                    // adds before the node (outside the container)
div2.before(newButton2);

let div3 = document.querySelector("div");                    //adds after the node  (outside thye container)
div3.after(newButton3);




let newHeading = document.createElement("h1");
newHeading.innerText = "Dom Manipulation";
console.log(newHeading);

// let heading = document.querySelector("body");
// heading.prepend(newHeading);

// Or it can be written directly as

document.querySelector("body").prepend(newHeading);



let para = document.querySelector("p");                           // this remove the node.
para.remove();
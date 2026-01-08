console.log("hello!");

alert("Welcome to this page!");

for(let i=1;i<=5;i++){
  console.dir(document.body.childNodes[i]);
  };



  let heading = document.getElementById("heading");          // id
  console.dir(heading);


  let headings = document.getElementsByClassName("heading");      //class
  console.dir(headings);
  console.log(headings);


  let para = document.getElementsByTagName("p");           //tag
  console.dir(para);

  // This all can be done by one method document.querySelector("").     It will return only the first element.

  // And if document.querySelectorAll("") applied  it will return all the elements.

  // for id we use '#', for class '.'  


  let head = document.querySelectorAll(".heading");
  


  let parah = document.querySelectorAll("p");
  let index=1;
  for(para of parah){
    para.innerText = `Paragraph ${index}.`;
    index++;
  }


  
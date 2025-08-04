let btn1=document.querySelector("#btn1");

// btn1.onclick = () => {
//     console.log("HANDLER1");
//     let a=25;
//     a++;
//     console.log(a);
// };


btn1.onclick = (evt) => {
    console.log(evt);
    console.log(evt.type);
    console.log(evt.target);
    console.log(evt.clientx,evt.clienty);
};

let div=document.querySelector("div");
div.onmouseover = () => {
    console.log("you are inside div");
};





// const product = {
//     name : "Ball Pen",
//     rating : "4",
//     offer : "5%",
//     price : "270",
// };
// console.log(product);



// const profile = {
//     name:"Shradha Khapra",
//     isFollow:"follow",
//     SendMsg : "Message",
//     post:"195 posts",
//     Followers: "569k followers",
//     Following : "4 following",
//     name : "Shradha Khapra",
//     threats : "@shradhakhapra",
//     proffesion:"Enterpreneur",
//     caption : "Apna College | Ex-Microsoft,DRDOTo education someone is the highest privilege",
// };
// console.log(profile);




//Arrays in JS
// let hero=["aman","nikhil","Rahul"];
// console.log(hero);
// let marks_student1=97;
// let marks_student2=98;
// let marks = {
//     stud1 : 97,
//     stud2 :82,
// }
// console.log(marks); 
// console.log(hero.length);
// console.log(typeof marks);
// console.log(typeof hero);




//looping over an Array
 //let heroes=["salman","shahrukh","Rocy","varun","naga"];
// for(let idx=0; idx<heroes.length; idx++) {
//     console.log(heroes[idx]);
// }


//for of
// for(let hero of heroes) {
//     console.log(hero);
// }


// let cities = ["delhi","hydrabad","pune","kolkata","chennai"];
// for(let city of cities) {
//     console.log(city.toUpperCase());
// }


// let marks=[85,97,44,37,76,60];
// let sum=0;
// for(let i=0; i< marks.length; i++) {
//     sum += marks[i];
// }
// let ans = sum/marks.length;
// console.log(`avg marks of the students = ${ans}`);




// let prices=[250,645,300,900,50];
// for(let i=0; i<prices[i]; i++) {
//     prices[i] -= prices[i]/10;
// }
// console.log(prices);



// let veggies=["potato","Onion","tomato","ladyfinger","ginger"];
// console.log(veggies.push("litchi"));
// console.log(veggies);
// veggies.pop();
// console.log(veggies);



// let marvel_heroes = ["thor","spiderman","ironman"];
// let dcHeroes=["superman","batman"];
// let heroes = marvel_heroes.concat(dcHeroes);
// console.log(heroes);



// let arr=["mohan","karan","krishna","Rohit","Raju"];
// let ans = arr.slice(2,5);
// console.log(ans);


//ADD ELEMENT
// let arr=[1,2,3,4,5,6,7];
// arr.splice(2,2,101,102);
// console.log(arr);


// //DELETE ELEMENT
// arr.splice(3,1);

// //REPLACE ELEMENT
// arr.splice(3,1,101);



// let arr = ["Bloomberg","Microsoft","Uber","Google","IBM","Netflix"];
// console.log(arr);
// arr.splice(0,1);
// console.log(arr);
// arr.splice(1,1,"Ola");
// console.log(arr);
// arr.push("Amazon");
// console.log(arr);



//Function in JS
// console.log("Apna College");
// "abc".toUpperCase();



// function myFunction() {
//     console.log("Welcome to Apna College");
//     console.log("We are learning from apna college");
// }
// myFunction();


// function myFunction(msg,n) {
//     console.log(msg*n);
// }                                      //error-type:Nan(Not a Number)
// myFunction("I love Js",100);



// function myFunction(a,b) {
//     console.log(a+b);
// }
// myFunction(2,5);



// function sum(a,b) {
//     return a+b;
// }
// function mul(a,b) {
//     return a*b;
// }


//Arrow-Function
// const arrowsum = (a,b) => {
//     console.log(a+b);
// }

// const arrowmul = (a,b) => {
//     console.log(a*b);
// }



// function countvowels(str) {
//     let count=0;
//     for(let i=0; i<str.length; i++) {
//         if(str[i] == "a" || str[i] == "e" || str[i] == "i" || str[i] == "o" || str[i] == "u") {
//             count++;
//         }
//     }
//     return count;
// }




//by using arrow function
// const countvowels = (str) => {
//     let count=0;
//     for(let i=0; i<str.length; i++) {
//         if(str[i] == "a" || str[i] == "e" || str[i] == "i" || str[i] == "o" || str[i] == "u") {
//             count++;
//         }
//     }
//     return count;
// }
 
 
// function abc() {
//     console.log("hello");
// }
// function myFunction(abc) {
//     return abc;
// }




// // FOR EACH LOOP 
// let arr=[1,2,3,4,5];
// arr.forEach(function printVal(val) {
//     console.log(val); 
// });



// let arr = ["pune","delhi","mumbai"];
// arr.forEach((val,idx,air) => {
//     console.log(val.toUpperCase,idx,arr);
// });



// let nums=[2,3,4,5,6];
// nums.forEach((num) => {
//     console.log(num*num);
// });



// let nums=[67,52,39];
// let newArr = nums.map((val) => {
//     return val*val;
// });
// console.log(newArr);

// nums.forEach((num) => {
//     console.log(num*num);
// });




/////FILTER
// let arr = [1,2,3,4,5,6,7];
// let oddArr = arr.filter((val) => {
//     return val%2 != 0;
// });
// console.log(oddArr); 




///REDUCE
// let arr = [1,2,3,4];
// const output = arr.reduce((res,curr) => {
//     return res+curr;
// });
// console.log(output);

// let arr=[5,6,2,1,3];
// const output = arr.reduce((prev,curr) => {
//     return prev>curr ? prev : curr;
// });
// console.log(output);




////5:32:14
// let arr=[87,90,97,76,89,93,77];
// let output = arr.filter((val) => {
//     return  val>=90;
// });
// console.log(output);


//5:33:58
// let n=prompt("enter a number : ");
// let arr = [];
// for(let i=1; i<=n; i++) {
//     arr[i-1]=i;
// }
// console.log(arr);      
// let output = arr.reduce((prev,curr) => {
//     return prev+curr;
// });
// console.log(output);        
// let ans=arr.reduce((prev,curr) => {
//     return prev*curr;
// });
// console.log(ans);





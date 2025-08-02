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
let arr=[1,2,3,4,5,6,7];
arr.splice(2,2,101,102);
console.log(arr);


//DELETE ELEMENT
arr.splice(3,1);

//REPLACE ELEMENT
arr.splice(3,1,101);
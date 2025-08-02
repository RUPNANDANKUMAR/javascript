// console.log("Apna College");

// // let name="Tony Stark";
// // console.log(name);

// age=24;
// price=99.99;
// x=null;
// y=undefined;
// console.log(price);


// // isFollow=true;
// // console.log(isfollow); 

// let name="tony stark";
// console.log(name);


// let  age1=24;
// console.log(age1);

// let fullName = "tony stark";
// console.log(fullName);


// var age=24;
// var age=59;
// var age=86;
// console.log(age);



// const PI=3.14;
// console.log(PI);


// let a;
// a=10;
// console.log(a);


// // const a;
// // a=10;             //variable cann't be initialize after initialization
// // console.log(a);



// {
//     let a=5;
//     console.log(a);
// }
// {
//     let a=10;
//     console.log(a);
// }



// let ag=24;
// console.log(typeof ag);



// const student = {
//     fullName : "Rahul Kumar",
//     age : 20,
//     cgpa : 8.2,
//     isPass : true,
// };
// console.log(student);
// console.log(typeof student);
// console.log(student.age);
// student["age"]=student["age"]+1;
// console.log(student);


// console.log("Hello World !"); 


// //Arithmetic Operators
// let y=5;
// let z=2;
// console.log("y+z = ",y+z);
// console.log("y-z = ",y-z);
// console.log("y*z = ",y*z);
// console.log("y%z = ",y%z);
// console.log("y**z = ",y**z);
// console.log("y++"); 


//Unary Operator
// let a=5;
// let b=2;
// console.log("a = ", a, "& b=",b );
// a++;
// console.log("a=",a);
// console.log("++a=",++a);


//Assignment Operators
// let a=5;
// let b=2;
// a += b;
// console.log("a = ",a);
// a -= b;
// console.log("a = ",a);




//Comparison operators
// let a=6;
// let b=5;
// let cond1=a>b;
// let cond2=a==b;
// //console.log("5 == 5",a == b);
// console.log("cond1 && cond2 = ",cond1 && cond2);
// console.log("cond1 || cond2 = ",cond1 || cond2); 



// //Conditional Statement
// let age=24;
// if(age > 18) {
//     console.log("Can Vote");
// }
// if(age < 18) {
//     console.log("cann't vote");
// }



// let mode = "dark";
// let color;
// if(mode == "dark") {
//     color="black"; 
// }
// if(mode == "light") { 
//     color="white";
// }
// console.log(color);



// let num=11;
// if(num%2 == 0) {
//     console.log("even");
// }
// else {
//     console.log("odd");
// }



// let mode="dark";
// let color;
// if(mode === "dark") {
//     color="black";
// } else if(mode === "blue") {
//     color="blue";
// } else if(mode === "pink") {
//     color:"pink";
// }else {
//     color ="white";
// }
// console.log(color);


// if(mode === "dark") console.log(mode);


// let age=16;
// age >= 18 ? "adult" : "not adult"; //simpler,



//2:25:00
// let a=prompt("Enter a number:");
// if(a%5 == 0) {
//     console.log("a is multiple of 5");
// }
// else {
//     console.log("a is not multiple of 5");
// }



// let num=prompt("Enter a number : ");
// if(num>= 80 && num<=100) {
//     console.log("A");
// }else if(num>=70 && num<=89) {
//     console.log("B");
// }else if(num>=60 && num<=69) {
//     console.log("C");
// }else if(num>=50 && num<=59) {
//     console.log("D");
// }else {
//     console.log("F");
// }




//Loops in JS 
// for(let i=1; i<=5; i++) {
//     console.log("Apna College");
// }
// for(let i=1; i<=5; i++) {
//     console.log(i);
// }


// let sum=0;
// for(let i=0; i<=5; i++) {
//     sum += i;
// }
// console.log("sum = ",sum);



//while Loop
// let i=1;
// while(i<5) {
//     console.log("Apna College");
//     i++;
// }



// //do while loop
// let i=1;
// do {
//     console.log("Apna College");   //do while loop run atleast one time
//     i++;
// } while(i<=5);


// //for-of loop
// let str = "ApnaCollege";
// let size=0;
// for(let i of str) {
//     console.log("i=",i);
//     size++;
// }
// console.log("string size = ",size);



//for-in-loop
// let student = {
//     name : "Rahul Kumar",
//     age : 20,
//     cgpa : 7.5,
//     isPass : true
// };
// console.log(student);



// for(let i=0; i<=100; i++) {
//     if(i%2 == 0) {
//         console.log(i);
//     }
// }



//3:04:50 
// let gameNumber=24;
// let number=prompt("Enter a number : ");
// while(number != gameNumber) {
//     number=prompt("you entered wrong number . Guess again:");
// } 
// console.log("you Finish this game !");





//STRING 
// let str1 = "Apna College";
// let str2 = "Shradha Khapra";
// console.log(str1.length);
// console.log(str2.length);
// console.log(str1[8]);


//Template Literals
// let obj = {
//     item : "pen",
//     price : 10,
// };
// let output = `the cost of ${obj.item} rupees`;
// console.log(output);
// let specialString = `This is a template literal`;
// console.log(typeof specialString);


// console.log("Apna \n College");     //Moving to next line


// let str="Apna College";
// console.log(str.toUpperCase()); //conversion in uppercase
// console.log(str.toLowerCase()); //conversion in lowercase



// let str="   Apna   College   ";
// console.log(str.trim());        //starting aur endng space khtm krta hai.


// let str="ApnaCollege";
// console.log(str.slice(3,6));  



// let str1="Apna";
// let str2="College";
// //console.log(str1+str2);
// let res=str1.concat(str2);
// console.log(res);


// let ans="hello"+123;
// console.log(ans);



// console.log("Apna College");
// console.log("Apna College");
// console.log("Apna College");
// console.log("Apna College");

// for(let count=1; count<=5; count++) {
//     console.log("Apna College");
// }




// let str="hello";
// console.log(str.replace("lo","p"));


// let str1="IloveJS";
// str1[0]="S";
// console.log(str1);
 

// let user=prompt("Enter you full name");
// let count=1;
// for(let i=0; i<user.length; i++) {
//     count++;
// }
// console.log(count);
// console.log("@"+user+count);


//2nd method :
// let user=prompt("Enter your full Name without any spacing");
// let ans="@"+user+user.length;
// console.log(ans);
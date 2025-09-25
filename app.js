// chap 35-38

// function times(){
//     var date=new Date;
//      console.log(date);
     

      
// }
// times()

// 2)

// function greet(a,b){
// console.log("Welcome ",a , b);
// return greet

// }
// var a=prompt("enter ur first name");
// var b=prompt("enter ur last name");
// greet(a,b)


// 3)
// function sum(a,b){
// console.log(a + b);
// return sum

// }
// var a= +prompt("enter ur first num");
// var b= +prompt("enter ur second num");
// sum(a,b)

// 4)

// function calc(a,b,operator){
// if(operator==="+"){
// console.log(a+b);

// }
// }

// var a = +prompt("enter ur first num")
// var b = +prompt("enter ur last num")
// var operator = "+";
// calc(a,b,operator)

// 5)

// function square(a){
// console.log(a*a);
// return square



// }
// var a = +prompt("enter number");
// square(a);

// 6)



// function facts(a,b){
// for(var i=1;i<=a;i++){
//    b =b*i
//    console.log(b);
   
   

// }
// }
// facts( a = +prompt("enter num") ,b =1
// );



// 7)

// function count(a){


// for(var i =0;i<=a;i++){
// console.log(i);

// }

// }

// count(a = prompt("enter num of your choice"))



// 8)



// function inner(){
// var a = +prompt("enterb number for base");
// var b =+prompt("enterb number for perpendicular");

// calc = a*a + b*b
// console.log(calc);  

// function outer(){
// var hypo =Math.sqrt(calc)
// console.log(hypo);
// }
// outer()
// }


// inner()

// 9)

// function area(width, height) {
//     return width * height;
// }

// console.log( area(5, 10));


// var width = 5;
// var height = 10;
// console.log( area(width, height));


// 10)


// var user = prompt("enter name for palindrome");
// len =user.length
// var reverse =""

// for(var i =len-1;i>=0;i--){
//    var reverse =reverse + user[i];
   

// }


// if(user===reverse){
// console.log("palindrome found");

// }
// else{
//     console.log("not found");
    
// }

// 11)

// function caWords(str) {
//     var words = str.split(" ");

//     for (var i = 0; i < words.length; i++) {
//         words[i] = words[i][0].toUpperCase() + words[i].slice(1).toLowerCase();
//     }

//     return words.join(" ");
// }

// var sentence = "the quick brown fox jumps over the lazy dog";
// console.log(caWords(sentence));




// var sentence="web development tutorial"
// var splits=sentence.split(" ")
// var longest ="";
   
// for(var i =0;i<splits.length;i++){
// if(splits[i].length>longest.length){
// longest=splits[i]
// }
// }

// console.log(longest);

    
// 14)



// function calcCirumference(  ){
//     circum = 2 *Math.PI*radius
//     console.log(circum);
    

// }
// calcCirumference(var radius=prompt("enter radius "))

// function area(a){
//      var a =Math.PI*radius*radius
//      console.log(a);
     
// }
// area(a=prompt("enter area "))

// function calcCircumference(radius) {
//     var circum = 2 * Math.PI * radius;
//     console.log( circum);
// }

// function calcArea(radius) {
//     var area = Math.PI * radius * radius;
//     console.log( area);
// }

// var radius = +prompt("Enter radius");

// calcCircumference(radius);
// calcArea(radius);


// function power(a, b) {
//     var result = 1;
//     for (var i = 1; i <= b; i++) {
//         result = a * result ;
//     }
//     return result;
// }

// console.log(power(2, 3));



// leap year after 4 years

// var year = +prompt("Enter a year");

// if (year % 4 === 0) {
//     console.log(" is a leap year");
// } else {
//     console.log( "  not a leap year");
// }



// function triangle(base,height){
//    var  area = 1/2 * base *height;
//    console.log(area);
   

// }
// triangle( base= +prompt("enter base of triangle"), height= +prompt("enter height of triangle")
// )



// var sentence= "atir is a good boy"
//  var  final= sentence.replace(/[aeiouAEIOU]/g, "");
//  console.log(final);
 

//  end
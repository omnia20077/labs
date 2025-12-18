/*document.writeln("java scribt")
var temp=30;
if(temp>=100){
    document.writeln("boiling");
}else if(temp>30 && temp<50){
    document.writeln("cool");
}else{
    document.writeln("cold");
}
    
var s;
if(temp>=100){
    s="boiling"
    document.writeln(s);

}else {
    s="not"
    document.writeln(s);
}
var s =(temp>=100)?"boiling":"not boiling";
document.writeln(s);


var day =2;

switch(day){
    case 1:
        document.writeln("sunday");
        break;

    case 2:
    
        document.writeln("monday");
        break;
    default:
        
        document.writeln("unknown");

}
for (var c=1; c<4;c++){
    document.writeln(c);
}
var w=0;
while(w<4){
    document.writeln(w);
    w++;
}
do {
    document.writeln(w);
    w++;
}
while(w<4);*/
let mark=30;
if ( mark >=50){
    console.log("pass")
}else{
    console.log ("not")
}
let age=40;
let stats=(age>=20?"adult" :"young")
console.log(stats)

let x=0;
while (x<=10){
    console.log(x)
    x++
}



function welcome(){
    console.log("welcome")
}
welcome();
function add(n1=3,n2=3)/*default*/{
    var resalt =n1+n2 
    return resalt /*there is no console .log()so there will not be a result*/
    /*console.log(resalt)*/
}
console.log(add(2,2))
var y=function (){
    console.log("anonymous function")
   /* var x=2/*var not block scope but function scope ,let also function scope and block*/
   
}
y()

function callanotherfn(fn){
    console.log("call another function")
    fn()
}
callanotherfn(function(){
    console.log("hi")
})
/*callanotherfn(y) another solution*/
var arr =[1000,12.4,6,"omnia"]
console.log(arr[3])
console.log(arr.push(5))
arr[3]=500
console.log(arr)
console.log(arr.length)
arr.pop()
console.log(arr)
arr.push(600)
console.log(arr)
arr.splice(2)
console.log(arr)
/*arr.splice(2,3)*/
arr.splice(2,1,5)
console.log(arr)
arr.splice(2,0,"omnia")
console.log(arr)

function greet(name="omnia"){
    console.log("hello",name);
}
greet()
greet("tamer")

function add(a, b) {
      return a + b;
}
let sum = add(5, 3);
console.log(sum);

const square=function(number){
        return number * number
}
var result =square(2)
console.log(result)

const factorial = function fac(n) {
return n < 2 ? 1 : n * fac(n - 1);
};
console.log(factorial(3))



const functionName =number => number * 2;
console.log(functionName(2))

let myarray =[1,3,"omnia",5];
myarray[2]="yassen"
console.log(myarray)
myarray.push(9,4);
console.log(myarray)
myarray.pop()
console.log(myarray)
myarray.shift();//remove  the firt element
myarray.unshift(9,0);//add elements to the beginning
console.log(myarray)
myarray.splice(1,2,11);
console.log(myarray)


const colors = ["red", "green", "blue"];
/*for(let value of colors){
    console.log(value)
}*/
function loop(x){
    console.log(x)
}
colors.forEach(loop)

let i=0;
do{
    console.log(i)
    i++;
}while(i<9);

let arr1=[1,2,3];
let arr2=[4,5,6];
let newarr=arr1.concat(arr2)
console.log(newarr)


let arr3=["Omnia","Tamer","Hassan"]
let str= arr3.join(" ")
console.log(str)

let strarr=["menna" ,"anna","oassen"]
strarr.sort()
console.log(strarr)

let arr5=[10,5,9]
arr5.sort((a,b)=>a-b)
console.log(arr5)


/*for(var l=0 ;l=strarr.length;l=2*l){
    console.log(strarr[l])

}*/
var obj2 =document.getElementsByClassName("child1")[2]
console.log(obj2)

var obi3 = document.getElementsByTagName("input")[1]
console.log(obi3)

var obj4=document.querySelector("#id3")

// obj2.innerHTML ="first"

var obj6=document.getElementsByTagName("input")[0]
obj6.setAttribute("placeholder","name")
obj6.setAttribute("value","sare")
/*new lab*/

let person={
    name:"omnia",
    age:"19",
    welcome:function(){
        console.log("welcome"+ this.name)/*this because iam inside the object*/
    }
}
person.welcome()
console.log(person.name)
person.age=20
console.log(person.age)

person.major="cyber"
console.log(person)
delete person.age
console.log(person)

console.log(Object.keys(person))
console.log(Object.values(person))
console.log(Object.entries(person))

let person2={}
Object.assign(person2,person,{department:"iT"})
console.log(person2)

function Person(name,age){        /*this is a constructor*/
    this.name=name
    this.age=age

}
/*creat object from this instructor*/
let p1 =new Person("Menna",25)
console.log(p1.name)
let p2 =new Person("Aya",16)

let a =new Array(1,2,3)
console.log(Array.prototype)


function Animal(name){
    this.name=name
}
Animal.prototype.sound=function(){
    console.log(this.name + "makes a sound")
}

console.log (Animal.prototype)

function Dog(name){
    Animal.call(this,name)
}

Dog.prototype =Object.create(Animal.prototype)/*prototy for animal has animal functions so dog will inherite functions from animal*/
let d=new Dog("puppy")
d.sound()

class Animal2{
    constructor(name){
        this.name=name
    }
    sound(){
         console.log(this.name + "makes a sound")
    }
}
class Dog1 extends Animal2{
    constructor(neme ,type){
        super(neme)
        this.type=type
    }

    sound(){
        console.log(this.name +"barks")}

    getinfo(){
        console.log(this.name +this.type)}
    
}
    
        

let d1 = new Dog1("poppy","dog type")
d1.sound()
d1.getinfo()


let st=JSON.stringify(person)
console.log(st)


let s =JSON.parse(st)
console.log(s)




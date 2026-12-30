//## function expression
//agr ham kisi function ko kisi variable ke andr store krte h a to vo function expression hota ha
//syntax
const variabl_name=function funcname(){
    console.log("happy new year");
}
variabl_name();
//----------------------------------------------------------------------------
//anonymous function-esa function jisko bamate samay(during declaration ) ham koi naam nahih dete
//jab ham normal anonymous function ko banane ke liye ek variable me function ko assign krna hi padt ha
const heee=function(){

    console.log("hyyyy");
}
heee();
//------------------------------------------------------------------------------
//fat arrow function es6 version function
const ek_variable=()=>{
    console.log("devu baby");
}
ek_variable();
//---------------------------------------------------------------------
//default funtion-
//agr hum kisi bhi parameter ko koi bhi value as a arguement pass na kare aur hum value ke parameter me hi assign kr de to parametr default
// apne kiye gaye assign value ko hi consider kr lega

const naam=(a="hello")=>{
    console.log("dekho yaha kya aaya ha",a);
}
naam();//when defailt function
naam("jai shree raam");//when an arguement is passes by function call; 
//-------------------------------------------------------------------------
//types of scope
//global scope=agr hum let var const ka use  krke variable banay aur function ke bahr banay to vo global varible bn
//function scope=agr hum let, var ko function ke ang=der banay to to vo sirf vo function ke ander hi access ho sakta ha, by default vo function scope bn jata h
//block scope
let a=623;
const lala=()=>{//isme koi bhi variable pass nahi kr sake error dega
   
    if(1){//block scope
        let b=2;//ye block ke bahar accesv hi nahi hoga
        var c=3;
      //  let b=3;//let same namm se variable nahi banata ha
        var c=3;//var me same naam se ek se jyada varible bana sakte ha
        console.log(b);
    }
    console.log(a);
  //  console.log(b);
    console.log(c);
}
lala();//ye funtion call kiya ha
console.log(a);

//var ek global scope ha 
//let ek block scope ha
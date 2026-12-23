console.log("hello");
let response: number|String=989;
console.log(response);

let response2:unknown="djfjf";
console.log(response2);

let arr:number[]=[12,34,4,56];
console.log(arr);

let sarr:String[]=[
    "djfjf",
    "raja",
    "email2"
];
console.log(sarr);

for(let i=0;i<sarr.length;i++){
    console.log(` data = ${sarr[i]} `)
}

const discounted=arr.map((p)=>(p-(p/100*10)));
console.log(discounted);

const lessthen=arr.filter((p)=>p<20);
console.log(lessthen)

const find=arr.find((p)=>p==34);
console.log(find);

const finalprice=arr.reduce((total,price)=>{
 return total=price+total
},0);

console.log(finalprice);

arr.forEach((p)=>console.log(p));

//tupples
//Topalene type script is used to define array of fixed types of data and with a fixed length.
//  It defines a strict structure for array which is necessary to be followed while storing data

let tuple:[number,String]=[233,"datanumber"];

console.log(tuple);

tuple[0]=tuple[0]+1;
tuple[1]=tuple[1]+"fjf";

//deallocation of tupple 

let  [var11,var22]=tuple;
console.log(var11);
console.log(var22);


//object litersls

let students={
    name:"ajju",
    class :12,
    roll:99,
    ispassed:true
};

console.log(students);

//typealisas
//You can enforce a strict structure
//  on an object literal using inline annotations, type aliases, or interface declarations:
//A type alias in TypeScript creates a reusable name for any type—primitives, unions, tuples, functions, or object shapes—using 
// the type keyword. It's strictly a compile-time label, not a brand-new runtime type.
type Products={
    name:string,
    quantity:number,
    isAvailable:boolean
};

let shoes:Products={
    name:"shoes",
    quantity:99,
    isAvailable:true
}

console.log(shoes);

let product:Products[]=[
    {
    name:"shoes",
    quantity:99,
    isAvailable:true
},
{
    name:"purse",
    quantity:19,
    isAvailable:true
},
 {
    name:"pants",
    quantity:69,
    isAvailable:true
}
]

console.log(product);
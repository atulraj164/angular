"use strict";
let response = 989;
console.log(response);
let response2 = "djfjf";
console.log(response2);
let arr = [12, 34, 4, 56];
console.log(arr);
let sarr = [
    "djfjf",
    "raja",
    "email2"
];
console.log(sarr);
for (let i = 0; i < sarr.length; i++) {
    console.log(` data = ${sarr[i]} `);
}
const discounted = arr.map((p) => (p - (p / 100 * 10)));
console.log(discounted);
const lessthen = arr.filter((p) => p < 20);
console.log(lessthen);
const find = arr.find((p) => p == 34);
console.log(find);
const finalprice = arr.reduce((total, price) => {
    return total = price + total;
}, 0);
console.log(finalprice);
arr.forEach((p) => console.log(p));
//tupples
//Topalene type script is used to define array of fixed types of data and with a fixed length.
//  It defines a strict structure for array which is necessary to be followed while storing data
let tuple = [233, "datanumber"];
console.log(tuple);
tuple[0] = tuple[0] + 1;
tuple[1] = tuple[1] + "fjf";
//deallocation of tupple 
let [var11, var22] = tuple;
console.log(var11);
console.log(var22);
//object litersls
let students = {
    name: "ajju",
    class: 12,
    roll: 99,
    ispassed: true
};
console.log(students);
let shoes = {
    name: "shoes",
    quantity: 99,
    isAvailable: true
};
console.log(shoes);
let product = [
    {
        name: "shoes",
        quantity: 99,
        isAvailable: false
    },
    {
        name: "purse",
        quantity: 19,
        isAvailable: true
    },
    {
        name: "pants",
        quantity: 69,
        isAvailable: true
    }
];
console.log(product);
//function
function caluclateDiscount(price, discount) {
    let dis = price / 100 * discount;
    return price - discount;
}
;
let discountedPrice = caluclateDiscount(100, 10);
console.log(discountedPrice);
//arrow function
let calculatetax = ((a, b) => {
    return a + (a / 100 * b);
});
let taxscc = calculatetax(12, 2);
console.log(taxscc);
//array destructuring
let destarr = ["vickky", 45, "difj"];
let [personaname, age, city] = destarr;
console.log(personaname, age, city);
//rest operator to storeALL LEFTVALUES
destarr = [12, "dknf", "sflkn", 3];
let [ag, ...rest] = destarr;
console.log(ag);
console.log(rest);
//object destructuring
let book = {
    bookname: "bookofwisdom",
    pages: 34,
    isAvailable: true
};
//withought object destructuring
let bname = book.bookname;
let bpages = book.pages;
let bavaibaility = book.isAvailable;
console.log(bname, bpages, bavaibaility);
//with object destructuring
let { bookname, pages, isAvailable } = book;
console.log(bookname, pages, isAvailable);
//defaultvalues
let { category, discount = 0 } = { category: "books" };
console.log(category, discount);
//nested destructuring
let userdetail = {
    userid: 1,
    username: "raj",
    userAddress: {
        seher: "darbhanga",
        society: "gokuldham"
    }
};
let { userid, username, userAddress: { seher, society } } = userdetail;
console.log(userid, username, seher, society);

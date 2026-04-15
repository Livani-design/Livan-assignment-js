// conversoins
// string to number
// let currentStock = 1000;
// let newEntry = "2000"; //from html input
// let finalTotal = currentStock + newEntry
// consollete.log(finalTotal); // there will be input bug // output "1000200"
//  strcurrentStock = 1000;
// let newEntry = "2000";
// newEntry = parseInt(newEntry);
// let finalTotal = currentStock + newEntry;
// console.log(finalTotal);
// //converting ing to number
/*to fix the above we must explicitly convert the string to a numbrer type  we use;
-parseInt()
-parseFloat()
-Number()
*/
// let newsale = "1000";
// newsale = parseInt(newsale);
// let currentInventory = 550;
// const totalInventory = newsale + currentInventory;
// console.log(totalInventory);

//if a value being assigned a decimal convert to a number
let newEntry = "1000.50";
// newEntry = parseFloat(newEntry);
newEntry = parseInt(newEntry)
newEntry = Number(newEntry);
let currentInventory = 550;
const totalInventory = newEntry + currentInventory;
console.log(totalInventory);


//number to string
/*some times we need to do the reverse; turn a calculated number back into text
to display on a receipt
-using string()constructor
-using.toString method
*/
// let age = 45;
// age = String(age);
// console.log(age);
let age = 45;
age = age.toString();
console.log(age);
let phoneNumber = 77488956
phoneNumber = phoneNumber.toString()
console.log(phoneNumber);



//converting to lowerCase or upperCase
let text = "hello";
text = text.toUpperCase(text);
console.log(text);
let newMaterial = "ORANGE";
newMaterial = newMaterial.toLowerCase(newMaterial)
console.log(newMaterial);

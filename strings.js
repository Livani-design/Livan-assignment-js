//strings are text data enclosed in quotwes
// console.log("The product of 100 and 6 is", 100 * 6);
// console.log(true);let lastName = "Livani"//livani is a string
// console.log(lastName);
// console.log("The sum of 10 and 4 is", 10 + 4);
// console.log("The difference of 19 and 7 is", 19-7);
// console.log(true);
// console.log(false);
//string concatenation
//concatenation is the programming term for joing two  or more strings
//together end to end using addition(+) operator
// let firstName = "Thembo";
// let lastName = "Livani";
// let fullName = firstName + lastName;
// console.log("My full name is", fullName);
// console.log("I have one name" , "which is", firstName + " " + " " + lastName);
// console.log("His name is", firstName , + "" + lastName);
// let greetings = "Hello"+ " " + "student";
// console.log(greetings);
// //string length.
/*How do we know how many characters are in a string
*we use the built-in .length property
*which is usefull for validating your inputs
*/
// let yourFullName = "Thembo Livani";
// let countryOrigin = "uganda";
// let countryCity = "Kampala";
// let yourPlaceOfOrigin = countryCity + countryOrigin;
// console.log("your place of origin is", yourPlaceOfOrigin + " " + "and" + " " + "your fullname is" + " "+ yourFullName);

/* Accessing the length
*/
let phoneNumber = "o781732855"
console.log(phoneNumber.length);
// ACCESSING CHARACTERS
/*strings are index based .this means every character has a specific numerical position
we can extract specific letters
*/
// let firstName = "Muhindo";
// let lastName = "Ray";
// let yourFullName = "The well formated fullname is;" + firstName + " " + lastName ;
// console.log(yourFullName);
// console.log(yourFullName.length);
// console.log("The length of your your fullname is ${fullName.length");
// /*Find last character
/*Because we start at 0 the last character is always the totalLength - 1
*/
let word = " Hardware";
let lastChar = word[word.length-1];
console.log(lastChar);
//we want to get the initials of the user
console.log(word.length);



//.substring() concept.
/*extract parts of a string between a start index and an end index
-synthax: str.substring(starIndex,endIndex)
-it stops before endIndex
*/
let transactionID = "TXN23456789FSDF435";
console.log(transactionID.substring(0,5));
let NIN = "CF2324232e6r8";
console.log(NIN.substring(1,3));



//.split() concept
/* it is used for spliting a string into an array basing on a specific seperator
useful for for breaking sentences into words
useful for parting CSV data
*/
let firstName = "Masika";
let lastName = "Hellah";
let fullName = firstName + lastName;
console.log(fullName.split("e"));
let email = "thembolivan123@gmail.com";
console.log(email.split("n"));


//.strim() concept





let length = 10;
console.log(length);
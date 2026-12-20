
let myname = "Gio"
let mysurname = "Dolidze"
let myage = "15"
let mycity = "Batumi"


console.log(`hello my name is ${myname}, my surname is ${mysurname}, my age is ${myage} and my city is ${mycity}.`);

let club = "  manchester united  ";

console.log(club.toUpperCase());          
console.log(club.trim());                 
console.log(club.trim().startsWith("m")); 



// Math.random() — აბრუნებს შემთხვევით ათწილად რიცხვს 0-დან (ჩათვლით) 1-მდე (გამოკლებით).
// Math.ceil() — ამრგვალებს რიცხვს ზემოთ (ყველაზე პატარა მთელ რიცხვამდე, რომელიც >= მოცემულ რიცხვზე).
// Math.floor() — ამრგვალებს რიცხვს ქვემოთ (ყველაზე დიდ მთელ რიცხვამდე, რომელიც <= მოცემულ რიცხვზე).
// Number.isInteger() — ამოწმებს, არის თუ არა მნიშვნელობა მთელი რიცხვი (აბრუნებს true ან false).

let rand = Math.random();          
let up = Math.ceil(4.1);             
let down = Math.floor(4.9);          
let checkInt = Number.isInteger(15); 

console.log(rand, up, down, checkInt);










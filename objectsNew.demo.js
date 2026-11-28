const person = require('./class-demo');

let person1={

    firstName:"Prathap",
    lastName:"Poola",
    fullName:function(){
        console.log(this.firstName+this.lastName);
    },
    age:30,
    gender:"Male",
    city:"Hyderabad",
    country:"India",
    
}

console.log(person.fullName()); //function call
console.log(person.firstName);
console.log(person['gender']); //array notation
person.city="Bangalore"; //Changing the value of the object property
console.log(person.city);
person.role="Automation Engineer"; //Adding new property to the object
console.log(person);
delete person.age; //Deleting the property from the object
console.log(person);

console.log('age' in person); //
//print all the values of object properties using for in loop
for (let key in person) {
    console.log(key + " : " + person[key]);
}

let NewPerson=new person("John", "Paul");
console.log(NewPerson.fullName());



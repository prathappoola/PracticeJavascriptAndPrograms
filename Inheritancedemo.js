// Inheritance is the Main Pillar in Object Oriented Programming
// One class can inherit/acquire the properties and methods of another class.
// The class which inherits the properties of another is known as a subclass (derived class, child class).
// The class whose properties are inherited is known as a superclass (base class, parent class).

let Person = require('./class-demo');
class pet extends Person {


    get location() {
        return "Bluecross"
    }

constructor(firstName, lastName) {

        super(firstName, lastName);

}
}

let petObj=new pet("san", "doe");
console.log(petObj.fullName());
console.log(petObj.location)

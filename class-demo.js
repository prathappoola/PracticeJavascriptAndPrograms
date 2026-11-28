module.exports = class person {

     name="Prathap";
     age=30;    
     Role="Automation Engineer";
     city="Hyderabad";


    //  get location(){
    //     return "Canada"
    //  }

     constructor(firstName, lastName){
        this.firstName=firstName;
        this.lastName=lastName;
     }


    fullName(){
        console.log (this.firstName + this.lastName);
    }
}

// let newPerson = new person("John", "Doe");
// console.log(newPerson.name);
// console.log(newPerson.location);
// newPerson.fullName();
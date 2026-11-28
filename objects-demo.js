
const person = require('./class-demo');

let car = {

     carName: "BMW",
     carModel: "X5",
     carColor: "Black",
     carPrice: 50000,
   
     carstart : function(){
      console.log(this.carName + "Car is starting");
     },

     carStop : function(){
        console.log(this.carName + "Car is stopping");
     },

     carDetails : function() {
       
        console.log("Name of the car is " + this.carName);
        console.log("Model of the car is " + this.carModel);
        console.log("Color of the car is " + this.carColor);
        console.log("Price of the car is " + this.carPrice);

     }

    }

//     car.type = "SUV";
//    // delete car.carPrice;
//     car.carPrice= 60000;


    // console.log(car.carName);
    // console.log(car.carModel);
    // console.log(car.carColor);
    // console.log(car.carPrice);
    // car.carstart();
    // car.carStop();
    // car.carDetails();

// console.log(car);

// console.log(car.carName);
// console.log(car.carModel);
// console.log(car.carColor);
// console.log(car.carPrice);
// car.carstart();
// car.carStop();
// car.carDetails();

for (let key in car) {
    console.log(key + " : " + car[key]);
}


let newPerson=new person("John", "Paul");
console.log(newPerson.fullName());


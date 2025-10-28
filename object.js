// OOP(OBJECT ORIENTED PROGRAMMING)
// Object literal method
export let car = {
  id: 1,
  model: 2025,
  color: "blue",
  engine: 112234,
  description: "Great car with Great speed",
};

// console.log(car.model);
// console.log(car.description);
// console.log(car.engine);
// console.log(car.id);

//Instance of object method
// let car = new Object();
// car.id = 1;
// car.model = 2025;
// car.color = "blue";
// car.engine = 123444;
// car.description = "Super cool sport car";

// console.log(car.model);
// console.log(car.description);
// console.log(car.engine);
// console.log(car.id);

//Object constructor function method
// function cars(id, model, color, engine, description){
//     this.id = id;
//     this.model = model;
//     this.color = color;
//     this.engine = engine;
//     this.description = description;
// }

// let toyota = new cars(1, "toyota", 2024, "brown", 123555, "Real sturdy toyota")
// let benz = new cars(2, "benz", 2023, "black", 123344, "I mean it's benz, shii")
// let lexus = new cars(3, "lexus", 2005, "green", 44555, "Great ahh lexus")

// console.log(benz.model);
// console.log(lexus.model);
// console.log(toyota.model);

//Classes in javascript & Class inheritance
// class employees {
//   constructor(id, name, address, position, role) {
//     this.id = id;
//     this.name = name;
//     this.address = address;
//     this.position = position;
//     this.role = role;
//   }
// }

// class employeesX extends employees {
//   constructor(id, name, address, position, role, dob, gender) {
//     super(id, name, address, position, role);
//     this.dob = dob;
//     this.gender = gender;
//   }
// }

// let chinaka = new employees(1,"chinaka","imo","instructor","instructor for web dev");
// let praise = new employeesX(2,"praise","benue","student","student for web dev",2006,"male");

// console.log(chinaka.position);
// console.log(praise.gender);

//javascript modules
export default car;
class Car {
  // Encapsulation (private property)
  #year;

  constructor(brand, year) {
    this.brand = brand;
    this.#year = year;
  }

  // Abstraction
  displayInfo() {
    return `${this.brand} was made in ${this.#year}`;
  }

  // Getter
  get year() {
    return this.#year;
  }

  // Setter
  set year(newYear) {
    if (newYear > 2000) {
      this.#year = newYear;
    } else {
      console.log("Invalid year");
    }
  }

  // Static Method
  static compareCars(car1, car2) {
    return car1.year > car2.year
      ? `${car1.brand} is newer`
      : `${car2.brand} is newer`;
  }
}

// Inheritance
class ElectricCar extends Car {
  constructor(brand, year, battery) {
    super(brand, year);
    this.battery = battery;
  }

  // Polymorphism (method overriding)
  displayInfo() {
    return `${this.brand} is an electric car with ${this.battery}kWh battery`;
  }
}

// Object Creation
const car1 = new Car("Toyota", 2021);

console.log(car1.displayInfo());

car1.year = 2023;

console.log(car1.year);

// Child Object
const tesla = new ElectricCar("Tesla", 2024, 100);

console.log(tesla.displayInfo());

// Static Method Usage
console.log(Car.compareCars(car1, tesla));
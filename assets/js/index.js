'use strict'

/**
 * base class Vehicle
 */
class Vehicle {
  /**
   * @param {{length: number, width: number, height: number}} dimension
   * @param {string} brand
   * @param {string} model
   * @param {number} manufactureYear   // тепер просто рік
   */
  constructor(dimension, brand, model, manufactureYear) {
    this.dimensions = dimension
    this.brand = brand
    this.model = model
    this.manufactureYear = manufactureYear
  }

  /**
   * info about vehicle
   * @returns {string}
   */
  getFullInfo() {
    return `Vehicle info: ${this.brand} ${this.model}, age: ${this.age} years`
  }

  /**
   * vehicle age
   * @returns {number}
   */
  get age() {
    return new Date().getFullYear() - this.manufactureYear
  }
}

/**
 * class PassengerTransport
 */
class PassengerTransport extends Vehicle {
  /**
   *
   * @param {{length: number, width: number, height: number}} dimension
   * @param {string} brand
   * @param {string} model
   * @param {number} manufactureYear
   * @param {number} passengerLimit
   * @param {number} passengerCount
   */
  constructor(
    dimension,
    brand,
    model,
    manufactureYear,
    passengerLimit,
    passengerCount = 0
  ) {
    super(dimension, brand, model, manufactureYear)
    this.passengerLimit = passengerLimit
    this.passengerCount = passengerCount
  }

  /**
   * add passenger if free seats
   * @returns {boolean}
   */
  addPassenger() {
    return this.passengerCount < this.passengerLimit
      ? (this.passengerCount++, true)
      : false
  }

  /**
   * full info with seats
   * @returns {string}
   */
  getFullInfo() {
    return `${super.getFullInfo()}, seats: ${this.passengerLimit}`
  }
}

/**
 * class FreightTransport
 */
class FreightTransport extends Vehicle {
  /**
   *
   * @param {{length: number, width: number, height: number}} dimension
   * @param {string} brand
   * @param {string} model
   * @param {number} manufactureYear
   * @param {number} capacity
   */
  constructor(dimension, brand, model, manufactureYear, capacity) {
    super(dimension, brand, model, manufactureYear)
    this.capacity = capacity
  }

  /**
   * check if weight can be loaded
   * @param {number} weight
   * @returns {boolean}
   */
  checkLoadingPossibility(weight) {
    return weight <= this.capacity
  }

  /**
   * info with capacity
   * @returns {string}
   */
  getFullInfo() {
    return `${super.getFullInfo()}, capacity: ${this.capacity}kg`
  }
}

const car = new PassengerTransport(
  { length: 5, width: 4, height: 3 },
  'BMW',
  'v550',
  2021,
  8,
  7
)

console.log(car.getFullInfo())
console.log(car.addPassenger())
console.log(car.addPassenger())

const truck = new FreightTransport(
  { length: 8, width: 3, height: 3 },
  'MAN',
  'TGX',
  2022,
  20000
)

console.log(truck.getFullInfo())
console.log(truck.checkLoadingPossibility(15000))
console.log(truck.checkLoadingPossibility(25000))

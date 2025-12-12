const Car = require("../models/car.model");

class CarService {
  async addCar(body) {
    try {
      return await Car.create(body);

    } catch (err) {
      console.log(err); // Log for server-side debugging
      throw err; // Throw for controller handling
    }
  } async fetchAllCars() {
    try {
      return await Car.find({});
    } catch (err) {
      console.log(err);
      // Propagate error to controller for proper response
      throw err;
    }
  }

  async updateCar(id, body) {
    try {
      return await Car.findByIdAndUpdate(id, body, { new: true });
    } catch (err) {
      console.log(err);
      // Propagate error to controller for proper response
      throw err;
    }
  }

  async deleteCar(id) {
    try {
      return await Car.findByIdAndDelete(id);
    } catch (err) {
      console.log(err);
      // Propagate error to controller for proper response
      throw err;
    }
  }
}

module.exports = new CarService();
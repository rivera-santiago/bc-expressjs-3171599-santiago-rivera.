"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VehicleService = void 0;
const vehicles_repository_1 = require("../repositories/vehicles.repository");
class VehicleService {
    constructor() { this.repository = new vehicles_repository_1.VehicleRepository(); }
    async getAll() { return await this.repository.findAll(); }
}
exports.VehicleService = VehicleService;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VehicleRepository = void 0;
class VehicleRepository {
    constructor() {
        this.vehicles = [
            {
                id: 1,
                plate: 'ABC-123',
                model: 'Mercedes-Benz Sprinter',
                capacity: 15,
                driverId: 10,
                status: 'operational',
                createdAt: new Date().toISOString(),
            }
        ];
    }
    async findAll() {
        return this.vehicles.map(v => ({ ...v }));
    }
}
exports.VehicleRepository = VehicleRepository;

import { VehicleRepository } from '../repositories/vehicles.repository';
import { Vehicle } from '../types';

export class VehicleService {
  private repository: VehicleRepository;
  constructor() { this.repository = new VehicleRepository(); }
  async getAll(): Promise<Vehicle[]> { return await this.repository.findAll(); }
}

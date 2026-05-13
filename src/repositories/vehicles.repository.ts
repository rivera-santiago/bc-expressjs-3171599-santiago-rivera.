import { Vehicle } from '../types';

export class VehicleRepository {
  private vehicles: Vehicle[] = [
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

  async findAll(): Promise<Vehicle[]> {
    return this.vehicles.map(v => ({ ...v }));
  }
}

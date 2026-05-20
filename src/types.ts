// Entidades principales de la Empresa de Transporte Escolar
export interface Student {
  id: number;
  name: string;
  grade: string;
  parentContact: string;
  status: 'active' | 'inactive';
  routeId: number;
  createdAt: string;
}

export interface Vehicle {
  id: number;
  plate: string;
  model: string;
  capacity: number;
  driverId: number;
  status: 'operational' | 'maintenance';
  createdAt: string;
}

export interface Driver {
  id: number;
  name: string;
  licenseNumber: string;
  phone: string;
  status: 'active' | 'suspended';
  createdAt: string;
}

export interface Route {
  id: number;
  name: string;
  origin: string;
  destination: string;
  vehicleId: number;
  createdAt: string;
}

// Estructuras de Paginación y Respuestas de la API
export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: PaginationMeta;
}

export interface SuccessResponse<T> {
  success: boolean;
  data: T;
}

export interface ErrorResponse {
  success: boolean;
  error: {
    message: string;
    code?: string;
    details?: any;
  };
}

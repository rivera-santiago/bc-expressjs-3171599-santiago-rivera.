// Entidades principales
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

// DTOs para Estudiantes
export interface CreateStudentDTO {
  name: string;
  grade: string;
  parentContact: string;
  routeId: number;
  status?: 'active' | 'inactive';
}

export interface UpdateStudentDTO {
  name?: string;
  grade?: string;
  parentContact?: string;
  routeId?: number;
  status?: 'active' | 'inactive';
}

// Estructura de respuesta genérica
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

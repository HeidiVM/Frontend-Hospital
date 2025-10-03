// Mock data for the hospital system

// In-memory storage
let nextCentroId = 4;
let nextUsuarioId = 6;
let nextEmpleadoId = 4;
let nextMedicoId = 4;
let nextEspecialidadId = 6;
let nextConsultaId = 6;

// Centros
export const mockCentros = [
  {
    id: 1,
    nombre: "Hospital Central",
    direccion: "Calle 123 #45-67",
    ciudad: "Bogotá",
    telefono: "3011234567"
  },
  {
    id: 2,
    nombre: "Clínica del Norte",
    direccion: "Carrera 15 #89-12",
    ciudad: "Medellín",
    telefono: "3012345678"
  },
  {
    id: 3,
    nombre: "Centro Médico Sur",
    direccion: "Avenida 30 #56-78",
    ciudad: "Cali",
    telefono: "3013456789"
  }
];

// Especialidades
export const mockEspecialidades = [
  {
    id: 1,
    nombre: "Medicina General",
    descripcion: "Atención médica general y de prevención"
  },
  {
    id: 2,
    nombre: "Cardiología",
    descripcion: "Especialidad en enfermedades del corazón"
  },
  {
    id: 3,
    nombre: "Pediatría",
    descripcion: "Atención médica para niños y adolescentes"
  },
  {
    id: 4,
    nombre: "Ginecología",
    descripcion: "Especialidad en salud femenina"
  },
  {
    id: 5,
    nombre: "Dermatología",
    descripcion: "Especialidad en enfermedades de la piel"
  }
];

// Usuarios
export const mockUsuarios = [
  {
    id: 1,
    username: "admin",
    role: "admin",
    centroId: null
  },
  {
    id: 2,
    username: "doctor1",
    role: "medico",
    centroId: 1
  },
  {
    id: 3,
    username: "doctor2",
    role: "medico",
    centroId: 2
  },
  {
    id: 4,
    username: "empleado1",
    role: "empleado",
    centroId: 1
  },
  {
    id: 5,
    username: "empleado2",
    role: "empleado",
    centroId: 3
  }
];

// Empleados
export const mockEmpleados = [
  {
    id: 1,
    nombre: "Ana María García",
    cedula: "12345678",
    cargo: "Enfermera",
    centro: { id: 1, nombre: "Hospital Central" }
  },
  {
    id: 2,
    nombre: "Luis Fernando López",
    cedula: "23456789",
    cargo: "Administrativo",
    centro: { id: 2, nombre: "Clínica del Norte" }
  },
  {
    id: 3,
    nombre: "Patricia Rodríguez",
    cedula: "34567890",
    cargo: "Laboratorista",
    centro: { id: 3, nombre: "Centro Médico Sur" }
  }
];

// Médicos
export const mockMedicos = [
  {
    id: 1,
    nombre: "Dr. Carlos Mendoza",
    cedula: "45678901",
    correo: "carlos.mendoza@hospital.com",
    telefono: "3201234567",
    especialidad: { id: 1, nombre: "Medicina General" },
    centro: { id: 1, nombre: "Hospital Central" }
  },
  {
    id: 2,
    nombre: "Dra. María Fernández",
    cedula: "56789012",
    correo: "maria.fernandez@clinica.com",
    telefono: "3212345678",
    especialidad: { id: 2, nombre: "Cardiología" },
    centro: { id: 2, nombre: "Clínica del Norte" }
  },
  {
    id: 3,
    nombre: "Dr. Juan Pérez",
    cedula: "67890123",
    correo: "juan.perez@centro.com",
    telefono: "3223456789",
    especialidad: { id: 3, nombre: "Pediatría" },
    centro: { id: 3, nombre: "Centro Médico Sur" }
  }
];

// Consultas
export const mockConsultas = [
  {
    id: 1,
    paciente: "Ana Rodríguez",
    doctorId: 1,
    centroId: 1,
    fecha: "2025-01-02T09:00:00.000Z",
    notas: "Consulta de control general",
    estado: "programada"
  },
  {
    id: 2,
    paciente: "Carlos Silva",
    doctorId: 2,
    centroId: 2,
    fecha: "2025-01-02T10:30:00.000Z",
    notas: "Seguimiento cardiológico",
    estado: "completada"
  },
  {
    id: 3,
    paciente: "María González",
    doctorId: 3,
    centroId: 3,
    fecha: "2025-01-02T14:00:00.000Z",
    notas: "Control pediátrico",
    estado: "programada"
  },
  {
    id: 4,
    paciente: "Pedro Martínez",
    doctorId: 1,
    centroId: 1,
    fecha: "2025-01-03T11:00:00.000Z",
    notas: "Examen médico preventivo",
    estado: "pendiente"
  },
  {
    id: 5,
    paciente: "Lucia Herrera",
    doctorId: 2,
    centroId: 2,
    fecha: "2025-01-01T08:30:00.000Z",
    notas: "Electrocardiograma",
    estado: "completada"
  }
];

// Helper functions to get next IDs
export const getNextCentroId = () => nextCentroId++;
export const getNextUsuarioId = () => nextUsuarioId++;
export const getNextEmpleadoId = () => nextEmpleadoId++;
export const getNextMedicoId = () => nextMedicoId++;
export const getNextEspecialidadId = () => nextEspecialidadId++;
export const getNextConsultaId = () => nextConsultaId++;
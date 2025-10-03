import {
  mockCentros,
  mockUsuarios,
  mockEmpleados,
  mockMedicos,
  mockEspecialidades,
  mockConsultas,
  getNextCentroId,
  getNextUsuarioId,
  getNextEmpleadoId,
  getNextMedicoId,
  getNextEspecialidadId,
  getNextConsultaId
} from './mockData';

// Mock delay to simulate network requests
const delay = (ms: number = 300) => new Promise(resolve => setTimeout(resolve, ms));

// Mock response structure
const createMockResponse = (data: any) => ({
  data,
  status: 200,
  statusText: 'OK'
});

// Mock user credentials for authentication
const mockCredentials = {
  admin: { password: 'admin123', role: 'admin', id: 1, centroId: null },
  doctor1: { password: 'doctor123', role: 'medico', id: 2, centroId: 1 },
  doctor2: { password: 'doctor123', role: 'medico', id: 3, centroId: 2 },
  empleado1: { password: 'emp123', role: 'empleado', id: 4, centroId: 1 },
  empleado2: { password: 'emp123', role: 'empleado', id: 5, centroId: 3 }
};

export const authAPI = {
  login: async (username: string, password: string) => {
    await delay();
    const user = mockCredentials[username as keyof typeof mockCredentials];
    
    if (user && user.password === password) {
      const token = `mock-token-${username}-${Date.now()}`;
      return createMockResponse({
        token,
        user: {
          id: user.id,
          username,
          role: user.role,
          centroId: user.centroId
        }
      });
    } else {
      throw { response: { status: 401, data: { message: 'Credenciales inválidas' } } };
    }
  },
  
  validate: async (token: string) => {
    await delay(100);
    if (token.startsWith('mock-token-')) {
      const username = token.split('-')[2];
      const user = mockCredentials[username as keyof typeof mockCredentials];
      if (user) {
        return createMockResponse({
          valid: true,
          user: {
            id: user.id,
            username,
            role: user.role,
            centroId: user.centroId
          }
        });
      }
    }
    throw { response: { status: 401, data: { message: 'Token inválido' } } };
  },
    
  validateDirect: async (username: string, password: string) => {
    await delay();
    const user = mockCredentials[username as keyof typeof mockCredentials];
    
    if (user && user.password === password) {
      return createMockResponse({
        valid: true,
        user: {
          id: user.id,
          username,
          role: user.role,
          centroId: user.centroId
        }
      });
    } else {
      throw { response: { status: 401, data: { message: 'Credenciales inválidas' } } };
    }
  },
};

export const adminAPI = {
  // Centros
  getCentros: async () => {
    await delay();
    return createMockResponse([...mockCentros]);
  },
  
  getCentro: async (id: number) => {
    await delay();
    const centro = mockCentros.find(c => c.id === id);
    if (!centro) {
      throw { response: { status: 404, data: { message: 'Centro no encontrado' } } };
    }
    return createMockResponse(centro);
  },
  
  createCentro: async (data: any) => {
    await delay();
    const newCentro = {
      id: getNextCentroId(),
      nombre: data.nombre,
      direccion: data.direccion,
      ciudad: data.ciudad,
      telefono: data.telefono
    };
    mockCentros.push(newCentro);
    return createMockResponse(newCentro);
  },
  
  updateCentro: async (id: number, data: any) => {
    await delay();
    const index = mockCentros.findIndex(c => c.id === id);
    if (index === -1) {
      throw { response: { status: 404, data: { message: 'Centro no encontrado' } } };
    }
    mockCentros[index] = { ...mockCentros[index], ...data };
    return createMockResponse(mockCentros[index]);
  },
  
  deleteCentro: async (id: number) => {
    await delay();
    const index = mockCentros.findIndex(c => c.id === id);
    if (index === -1) {
      throw { response: { status: 404, data: { message: 'Centro no encontrado' } } };
    }
    mockCentros.splice(index, 1);
    return createMockResponse({ message: 'Centro eliminado' });
  },
  
  // Usuarios
  getUsuarios: async () => {
    await delay();
    return createMockResponse([...mockUsuarios]);
  },
  
  getUsuario: async (id: number) => {
    await delay();
    const usuario = mockUsuarios.find(u => u.id === id);
    if (!usuario) {
      throw { response: { status: 404, data: { message: 'Usuario no encontrado' } } };
    }
    return createMockResponse(usuario);
  },
  
  createUsuario: async (data: any) => {
    await delay();
    const newUsuario = {
      id: getNextUsuarioId(),
      username: data.username,
      role: data.role,
      centroId: data.centroId
    };
    mockUsuarios.push(newUsuario);
    return createMockResponse(newUsuario);
  },
  
  updateUsuario: async (id: number, data: any) => {
    await delay();
    const index = mockUsuarios.findIndex(u => u.id === id);
    if (index === -1) {
      throw { response: { status: 404, data: { message: 'Usuario no encontrado' } } };
    }
    mockUsuarios[index] = { ...mockUsuarios[index], ...data };
    return createMockResponse(mockUsuarios[index]);
  },
  
  deleteUsuario: async (id: number) => {
    await delay();
    const index = mockUsuarios.findIndex(u => u.id === id);
    if (index === -1) {
      throw { response: { status: 404, data: { message: 'Usuario no encontrado' } } };
    }
    mockUsuarios.splice(index, 1);
    return createMockResponse({ message: 'Usuario eliminado' });
  },
  
  // Empleados
  getEmpleados: async () => {
    await delay();
    return createMockResponse([...mockEmpleados]);
  },
  
  getEmpleado: async (id: number) => {
    await delay();
    const empleado = mockEmpleados.find(e => e.id === id);
    if (!empleado) {
      throw { response: { status: 404, data: { message: 'Empleado no encontrado' } } };
    }
    return createMockResponse(empleado);
  },
  
  createEmpleado: async (data: any) => {
    await delay();
    const centro = mockCentros.find(c => c.id === data.centro.id);
    if (!centro) {
      throw { response: { status: 400, data: { message: 'Centro no válido' } } };
    }
    const newEmpleado = {
      id: getNextEmpleadoId(),
      nombre: data.nombre,
      cedula: data.cedula,
      cargo: data.cargo,
      centro: { id: centro.id, nombre: centro.nombre }
    };
    mockEmpleados.push(newEmpleado);
    return createMockResponse(newEmpleado);
  },
  
  updateEmpleado: async (id: number, data: any) => {
    await delay();
    const index = mockEmpleados.findIndex(e => e.id === id);
    if (index === -1) {
      throw { response: { status: 404, data: { message: 'Empleado no encontrado' } } };
    }
    if (data.centro) {
      const centro = mockCentros.find(c => c.id === data.centro.id);
      if (centro) {
        data.centro = { id: centro.id, nombre: centro.nombre };
      }
    }
    mockEmpleados[index] = { ...mockEmpleados[index], ...data };
    return createMockResponse(mockEmpleados[index]);
  },
  
  deleteEmpleado: async (id: number) => {
    await delay();
    const index = mockEmpleados.findIndex(e => e.id === id);
    if (index === -1) {
      throw { response: { status: 404, data: { message: 'Empleado no encontrado' } } };
    }
    mockEmpleados.splice(index, 1);
    return createMockResponse({ message: 'Empleado eliminado' });
  },
  
  // Médicos
  getMedicos: async () => {
    await delay();
    return createMockResponse([...mockMedicos]);
  },
  
  getMedico: async (id: number) => {
    await delay();
    const medico = mockMedicos.find(m => m.id === id);
    if (!medico) {
      throw { response: { status: 404, data: { message: 'Médico no encontrado' } } };
    }
    return createMockResponse(medico);
  },
  
  createMedico: async (data: any) => {
    await delay();
    const centro = mockCentros.find(c => c.id === data.centro.id);
    const especialidad = mockEspecialidades.find(e => e.id === data.especialidad.id);
    
    if (!centro || !especialidad) {
      throw { response: { status: 400, data: { message: 'Centro o especialidad no válidos' } } };
    }
    
    const newMedico = {
      id: getNextMedicoId(),
      nombre: data.nombre,
      cedula: data.cedula,
      correo: data.correo,
      telefono: data.telefono,
      especialidad: { id: especialidad.id, nombre: especialidad.nombre },
      centro: { id: centro.id, nombre: centro.nombre }
    };
    mockMedicos.push(newMedico);
    return createMockResponse(newMedico);
  },
  
  updateMedico: async (id: number, data: any) => {
    await delay();
    const index = mockMedicos.findIndex(m => m.id === id);
    if (index === -1) {
      throw { response: { status: 404, data: { message: 'Médico no encontrado' } } };
    }
    
    if (data.centro) {
      const centro = mockCentros.find(c => c.id === data.centro.id);
      if (centro) {
        data.centro = { id: centro.id, nombre: centro.nombre };
      }
    }
    
    if (data.especialidad) {
      const especialidad = mockEspecialidades.find(e => e.id === data.especialidad.id);
      if (especialidad) {
        data.especialidad = { id: especialidad.id, nombre: especialidad.nombre };
      }
    }
    
    mockMedicos[index] = { ...mockMedicos[index], ...data };
    return createMockResponse(mockMedicos[index]);
  },
  
  deleteMedico: async (id: number) => {
    await delay();
    const index = mockMedicos.findIndex(m => m.id === id);
    if (index === -1) {
      throw { response: { status: 404, data: { message: 'Médico no encontrado' } } };
    }
    mockMedicos.splice(index, 1);
    return createMockResponse({ message: 'Médico eliminado' });
  },
  
  // Especialidades
  getEspecialidades: async () => {
    await delay();
    return createMockResponse([...mockEspecialidades]);
  },
  
  getEspecialidad: async (id: number) => {
    await delay();
    const especialidad = mockEspecialidades.find(e => e.id === id);
    if (!especialidad) {
      throw { response: { status: 404, data: { message: 'Especialidad no encontrada' } } };
    }
    return createMockResponse(especialidad);
  },
  
  createEspecialidad: async (data: any) => {
    await delay();
    const newEspecialidad = {
      id: getNextEspecialidadId(),
      nombre: data.nombre,
      descripcion: data.descripcion
    };
    mockEspecialidades.push(newEspecialidad);
    return createMockResponse(newEspecialidad);
  },
  
  updateEspecialidad: async (id: number, data: any) => {
    await delay();
    const index = mockEspecialidades.findIndex(e => e.id === id);
    if (index === -1) {
      throw { response: { status: 404, data: { message: 'Especialidad no encontrada' } } };
    }
    mockEspecialidades[index] = { ...mockEspecialidades[index], ...data };
    return createMockResponse(mockEspecialidades[index]);
  },
  
  deleteEspecialidad: async (id: number) => {
    await delay();
    const index = mockEspecialidades.findIndex(e => e.id === id);
    if (index === -1) {
      throw { response: { status: 404, data: { message: 'Especialidad no encontrada' } } };
    }
    mockEspecialidades.splice(index, 1);
    return createMockResponse({ message: 'Especialidad eliminada' });
  },
};

export const consultasAPI = {
  getConsultas: async () => {
    await delay();
    return createMockResponse([...mockConsultas]);
  },
    
  getConsulta: async (id: number) => {
    await delay();
    const consulta = mockConsultas.find(c => c.id === id);
    if (!consulta) {
      throw { response: { status: 404, data: { message: 'Consulta no encontrada' } } };
    }
    return createMockResponse(consulta);
  },
    
  createConsulta: async (data: any) => {
    await delay();
    const newConsulta = {
      id: getNextConsultaId(),
      paciente: data.paciente,
      doctorId: data.doctorId,
      centroId: data.centroId,
      fecha: data.fecha,
      notas: data.notas || '',
      estado: data.estado || 'programada'
    };
    mockConsultas.push(newConsulta);
    return createMockResponse(newConsulta);
  },
    
  updateConsulta: async (id: number, data: any) => {
    await delay();
    const index = mockConsultas.findIndex(c => c.id === id);
    if (index === -1) {
      throw { response: { status: 404, data: { message: 'Consulta no encontrada' } } };
    }
    mockConsultas[index] = { ...mockConsultas[index], ...data };
    return createMockResponse(mockConsultas[index]);
  },
    
  deleteConsulta: async (id: number) => {
    await delay();
    const index = mockConsultas.findIndex(c => c.id === id);
    if (index === -1) {
      throw { response: { status: 404, data: { message: 'Consulta no encontrada' } } };
    }
    mockConsultas.splice(index, 1);
    return createMockResponse({ message: 'Consulta eliminada' });
  },
    
  getReportByDoctor: async (doctorId: number, from?: string, to?: string) => {
    await delay();
    let consultasFiltered = mockConsultas.filter(c => c.doctorId === doctorId);
    
    if (from) {
      const fromDate = new Date(from);
      consultasFiltered = consultasFiltered.filter(c => new Date(c.fecha) >= fromDate);
    }
    
    if (to) {
      const toDate = new Date(to);
      consultasFiltered = consultasFiltered.filter(c => new Date(c.fecha) <= toDate);
    }
    
    return createMockResponse({
      consultas: consultasFiltered,
      doctor: mockMedicos.find(m => m.id === doctorId),
      total: consultasFiltered.length
    });
  },
};

export const setupAPI = {
  createInitialAdmin: async (data: any) => {
    await delay();
    const newAdmin = {
      id: getNextUsuarioId(),
      username: data.username,
      role: 'admin',
      centroId: null
    };
    mockUsuarios.push(newAdmin);
    return createMockResponse(newAdmin);
  },
};

// Export default (empty object for compatibility)
export default {};
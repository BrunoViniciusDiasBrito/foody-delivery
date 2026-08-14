import type { Client } from '@/entities/client';

export const clients: Client[] = [
  {
    userId: "U-0100",
    clientId: "AX-001",
    name: "Maria Slava",
    acronym: "MS",
    address: {
      street: "Rua das Flores",
      number: 123,
      code: "01234-567",
      state: "SP",
      city: "São Paulo",
      country: "Brasil",
      neighborhood: "Jardim Primavera"
    }
  },
  {
    userId: "U-0100",
    clientId: "AX-002",
    name: "João Costa",
    acronym: "JC",
    address: {
      street: "Rua das Cartas",
      number: 890,
      code: "01234-567",
      state: "SP",
      city: "Campinas",
      country: "Brasil",
      neighborhood: "Alto dos Carteiros"
    }
  },
  {
    userId: "U-0100",
    clientId: "AX-003",
    name: "Ana Pereira",
    acronym: "AP",
    address: {
      street: "Rua das Anedota",
      number: 324,
      code: "01234-567",
      state: "SP",
      city: "Paulinia",
      country: "Brasil",
      neighborhood: "Antono vieira pinto"
    }
  }
]
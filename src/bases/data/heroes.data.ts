// Se puede exportar una interface
export interface Hero {
    id: number;
    name: string;
    owner: Owner;
}

// Crear Tipos de datos cuando tengo valores especificos
// type Owner = 'DC' | 'Marvel';

// Enumeraciones
export enum Owner {
    DC = 'DC',
    Marvel = 'Marvel',
}

export const heroes: Hero[] = [
  {
    id: 1,
    name: 'Batman',
    owner: Owner.DC,
  },
  {
    id: 2,
    name: 'Spiderman',
    owner: Owner.Marvel,
  },
  {
    id: 3,
    name: 'Superman',
    owner: Owner.DC,
  },
  {
    id: 4,
    name: 'Flash',
    owner: Owner.DC,
  },
  {
    id: 5,
    name: 'Wolverine',
    owner: Owner.Marvel,
  },
  {
    id: 6,
    name: 'Deep Pool',
    owner: Owner.Marvel
  }
];


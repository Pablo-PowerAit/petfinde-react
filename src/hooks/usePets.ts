import { useAtom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';

export interface Location {
  label: string;
  x: number;
  y: number;
}

export interface Pet {
  id: string;
  name: string;
  type: 'Perro' | 'Gato' | 'Otro';
  breed: string;
  description: string;
  imageUrl: string;
  location: Location;
  date: string;
  ownerEmail: string;
  contactPhone: string;
}

export type PetInput = Omit<Pet, 'id' | 'date'>;

const initialPets: Pet[] = [
  {
    id: 'luna', name: 'Luna', type: 'Perro', breed: 'Mestiza',
    description: 'Es muy cariñosa y lleva un collar rojo. Se asusta con los ruidos fuertes.',
    imageUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=900&q=85',
    location: { label: 'Palermo, Buenos Aires', x: 34, y: 35 },
    date: '2026-12-17', ownerEmail: 'demo@petfinder.com', contactPhone: '11 5555-0101',
  },
  {
    id: 'milo', name: 'Milo', type: 'Gato', breed: 'Atigrado',
    description: 'Tiene ojos verdes y una pequeña manchita blanca en el pecho.',
    imageUrl: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=900&q=85',
    location: { label: 'Belgrano, Buenos Aires', x: 62, y: 28 },
    date: '2026-12-16', ownerEmail: 'demo@petfinder.com', contactPhone: '11 5555-0102',
  },
  {
    id: 'coco', name: 'Coco', type: 'Perro', breed: 'Caniche',
    description: 'Es pequeño, de pelo claro y responde a su nombre.',
    imageUrl: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=900&q=85',
    location: { label: 'Caballito, Buenos Aires', x: 48, y: 68 },
    date: '2026-12-15', ownerEmail: 'demo@petfinder.com', contactPhone: '11 5555-0103',
  },
];

const petsAtom = atomWithStorage<Pet[]>('petfinder:pets', initialPets);

export function usePets() {
  const [pets, setPets] = useAtom(petsAtom);

  return {
    pets,
    addPet: (input: PetInput) => {
      const pet: Pet = { ...input, id: crypto.randomUUID(), date: new Date().toISOString().slice(0, 10) };
      setPets((current) => [pet, ...current]);
      return pet;
    },
    editPet: (id: string, input: PetInput) => {
      setPets((current) => current.map((pet) => pet.id === id ? { ...pet, ...input } : pet));
    },
    updateOwnerEmail: (previousEmail: string, nextEmail: string) => {
      setPets((current) => current.map((pet) => pet.ownerEmail === previousEmail ? { ...pet, ownerEmail: nextEmail } : pet));
    },
    getPet: (id: string) => pets.find((pet) => pet.id === id),
  };
}

// Se puede renombrar aun cuando el objeto sea exportado como no default
// import { heroes as misSuperHeroesFavoritos } from "./data/heroes.data"
// El "type" Hero se coloca para utilizar el tipo de dato y no otra cosa
import { heroes, Owner, type Hero } from "./data/heroes.data";

const getByHero = (id: number): Hero | undefined => {
  const hero = heroes.find((hero) => {
    return hero.id === id;
  });

  // if (!hero) {
  //     throw new Error(`No existe un heroe con el id ${id}`);
  // }

  return hero;
};

console.log(getByHero(6));

// Esta es una forma de resolver:
export const getHeroesByOwner = (owner: Owner) => {
  const heroesByOwner = heroes.filter((hero) => hero.owner === owner);
  return heroesByOwner;
};

// Optimizando codigo de otra forma
// export const getHeroesByOwner = (owner: Owner) => heroes.filter((hero) => hero.owner === owner)

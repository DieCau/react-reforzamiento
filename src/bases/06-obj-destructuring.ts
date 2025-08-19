const person = {
  name: "Tony",
  age: 45,
  key: "Ironman",
};

const { name: ironmanName, age, key } = person;

console.log({ ironmanName, key, age });

interface Hero {
  name: string;
  age: number;
  key: string;
  rank?: string;
}

const useContext = ({ name, key, age, rank = "sin rango" }: Hero) => {
  return {
    keyName: key,
    user: {
      name,
      age,
    },
    rank: rank,
  };
};

// 1º Desestructurar la property raíz
const {
  rank,
  keyName,
  //user: { name },
  user,
} = useContext(person);

// 2º Volver a desestructurar
const { name } = user;

console.log({ rank, keyName, name });

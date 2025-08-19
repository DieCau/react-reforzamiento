const characterNames = ["Goku", "Vegeta", "Trunks"];

const [, , trunks] = characterNames;

console.log({ trunks });

const returnArrayFn = () => {
  // as const le dará el tipado estricto
  return ["ABC", 123] as const;
};

const [letters, numbers] = returnArrayFn();

console.log(letters + 100, numbers + 100);

const useState = (value: string) => {
  return [
    value,
    (newValue: string) => {
      console.log(newValue);
    },
  ] as const;
};

const [name, setName] = useState("Goku");

console.log(name);
setName('Vegeta');

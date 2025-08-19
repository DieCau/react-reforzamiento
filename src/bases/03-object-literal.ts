interface Person {
    firstName: string;
    lastName: string;
    age: number;
    address: Address
}

interface Address {
    postalCode: string;
    city: string;
}

const ironman: Person = {
    firstName: "Tony",
    lastName: "Parker",
    age: 45,
    address: {
        postalCode: 'ABC-123',
        city: "New York",
    }
}

console.log(ironman)





// const superman = {...ironman};

// superman.firstName = "Clark";
// superman.lastName = "Kent";
// superman.age = 25;

// console.log(ironman, superman)
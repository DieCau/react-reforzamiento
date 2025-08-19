// Funcion tradicional
function greet(name: string):string {
    return `Hola ${name}`
}


// Funcion Flecha
const greet2 = (name: string) => `Hola ${name}`

const message = greet('Diego')
const message2 = greet2('David')

console.log(message, message2)
function getUser() {
    return {
        uid: 'ABC-123',
        username: 'yoelmejor',        
    }
}


interface User {
    uid: string,
    username: string,
}


// Funcion de Flecha lleva ( ) sin "return"
const getUser2 = ():User => ({
    uid: 'XYZ-456',
    username: 'morita25',   
})


const user = getUser();
const user2 = getUser2()
console.log({user, user2})

const myNumbers: number[] = [1,2,3,4,5]
console.log(myNumbers)

// myNumbers.forEach( function(value) {
//     console.log({ value })
// })

// myNumbers.forEach( (value)=>{
//     console.log({ value })
// });

// Si son las mismas referencias a pasar puedo mandar el console.log solo  
myNumbers.forEach(console.log)


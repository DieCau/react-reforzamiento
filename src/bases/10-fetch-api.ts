// Lleva el "type" solo para usarlo como tipo de datos 
import type { GiphyRandomResponse } from "./data/giphy.response";

const API_KEY = "B6ZR4HBAkoZQ3bSUe5lLwz9iJXeDt5Mx";

const myRequest = fetch(
  `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`
);

// No se hace así
// myRequest
//   .then((response) => {
//     response.json().then( (data)=>{
//         console.log(data)
//     })
//   })
//   .catch((err) => {
//     console.error(err);
//   });


const createImgInsideDOM = (url: string) => {
    const imgElement = document.createElement('img')
    imgElement.src = url
    document.body.append(imgElement)
}



// Se puede hacer así
myRequest
.then((response)=>response.json())
.then(({ data }: GiphyRandomResponse)=>{
    const imageUrl = data.images.original.url;
    // Llamo a la funcion y paso parametro 
    createImgInsideDOM(imageUrl);    
})
.catch((err)=>{console.log(err)})


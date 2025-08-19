// Lleva el "type" solo para usarlo como tipo de datos
import type { GiphyRandomResponse } from "./data/giphy.response";

const API_KEY = "B6ZR4HBAkoZQ3bSUe5lLwz9iJXeDt5Mx";

const createImgInsideDOM = (url: string) => {
  const imgElement = document.createElement("img");
  imgElement.src = url;
  document.body.append(imgElement);
};


const getRandomGifUrl = async () => {
    // Para que el await funcione se tiene que estar en la funcion Asíncrona
    const response = await fetch(
      `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`
    );

    const { data }: GiphyRandomResponse = await response.json()
    return data.images.original.url
}

getRandomGifUrl().then((url)=>createImgInsideDOM(url))


// No se hace así
// myRequest
//   .then((response) => response.json())
//   .then(({ data }: GiphyRandomResponse) => {
//     const imageUrl = data.images.original.url;
//     createImgInsideDOM(imageUrl);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

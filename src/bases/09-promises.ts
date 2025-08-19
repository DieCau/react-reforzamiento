const myPromise = new Promise<number>((resolve) => {
  setTimeout(() => {
    //! Yo quiero mi dinero
    resolve(100);
    // reject('Mi amigo se perdio')
  }, 2000); // 2 segundos
});

myPromise.then(
    (myMoney) => {
        console.log(`Tengo mis ${ myMoney } dolaritos`);
    }).catch( (reason)=>{
        console.log(reason)
    }).finally( ()=>{
        console.log("A seguir con mi vida!")
    })
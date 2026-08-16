import { trades } from "./trades.js";

export let analyzetrades = (trade) => {
    let c = trade.reduce((add,current) => {
     return add + current.amount
    },0);
    let b = trade.reduce((acc,curent) => {
        return curent.amount > acc ? curent.amount : acc;
    }, -Infinity)
    let a = trade.filter(i =>{
        return i.amount >=700
    })
    return {
      c,
      b,
      a
    }
}

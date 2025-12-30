const car: {name: string, model:string, year:number} = {
    name: "McLaren", 
    model: "750S",
    year: 2025
};

const keypair:{[index:string]:number}={
    "apple": 1,
    "banana": 2
}

const val:readonly [number, string, boolean]= [1, "KNR", false];

console.log(val);

console.log(keypair)

console.log(car.name);
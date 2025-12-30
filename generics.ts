function createPair<S, T>(v:S, s:T):[S, T]{
    return [v, s];
}

let arr:[string, number] = createPair<string, number>("Hundered", 100);
console.log(arr)
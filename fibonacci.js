function iterativeFibonacci(num) {

    if (num === 0) return [0]
    if (num === 1) return [0,1]

    let a = 0;
    let b = 1;
    let total= 0;

    let fib = [a,b]

    for (let i = 2; i <= num; i++) {
        total = a + b
        fib.push(total)
        a = b;
        b = total;
        
    }
    
    return fib;
}

function recursiveFib(num) {
    if (num === 0) return [0]
    if (num === 1) return [0,1]

    const arr = recursiveFib(num - 1)
    return [...arr, arr[arr.length - 1] + arr[arr.length - 2]]
}
console.log(iterativeFibonacci(8))

console.log(recursiveFib(8))
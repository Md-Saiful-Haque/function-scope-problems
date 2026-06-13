// Day 5 — Functions & Scope

// Problem 1: Factorial (Recursive)

function factorial(n) {
    if (n === 0) {
        return 1
    }

    return n * factorial(n - 1)
}

console.log(factorial(5));

// Problem 2: Fibonacci Sequence 

// iterative approaches

function fibonacci(n) {
    let a = 0;
    let b = 1;

    for (let i = 0; i < n; i++) {
        let tempValue = a;
        a = b;
        b = tempValue + b;
    }

    return a;
}

console.log(fibonacci(3));

// recursive approaches

function fibonacci(n) {
    if (n <= 1) {
        return n
    }

    return fibonacci(n - 1) + fibonacci(n - 2)
}

console.log(fibonacci(6));


// Problem 3: Create a Counter with Closure

function createCounter() {
    let count = 0;

    return {
        increment() {
            count++
        },
        decrement() {
            count--
        },
        getCount() {
            return count;
        }
    };
}

const c = createCounter();
c.increment();
c.increment();

console.log(c.getCount());


// Problem 4: Curry a Function

function curry(fn) {
    return function(a) {
        return function(b) {
            return fn(a,b);
        }
    }
}

const add = curry((a,b) => a+b);add(2)(3);

console.log(add(2)(3));


// Problem 5: Memoize a Function

function memorize(fn) {
    const cache = {};

    return function(n) {
        if (cache[n] !== undefined) {
            console.log("From Cache");
            return cache[n]
        }

        console.log("Computed");

        const result  = fn(n);

        cache[n] = result;

        return result;
    }
}

const memoAdd = memorize(n => n + 10);

console.log(memoAdd(5));
console.log(memoAdd(5));
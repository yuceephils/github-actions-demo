function add(a, b) {
    return a + b
}

function greet(name = "world") {
    return `Hello, ${name}`;
}

module.exports = { add, greet };

if (require.main === module) {
    console.log(greet());
    console.log("2 + 6 =", add(2, 6));
}
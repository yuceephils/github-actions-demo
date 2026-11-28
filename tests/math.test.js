const { test, describe } = require("node:test");
const assert = require("node:assert");
const { add, greet } = require("../src/index.js");

describe("math helpers", () => {
    test("add returns the sum of two numbers", () => {
        assert.strictEqual(add(2, 6), 8);
        assert.strictEqual(add(-1, 1), 0);
    });

    test("greet returns a greeting string", () => {
        assert.strictEqual(greet("Github"), "Hello, Github");
        assert.strictEqual(greet(), "Hello, world")
    })
})
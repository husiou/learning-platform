import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { createNetwork, forwardAll, gateData, gradients, loss, predict, rng, roundedOutputs, train } from "../src/sim/nn.js";

describe("neural network engine", () => {
    it("the random number generator is repeatable and stays in [0, 1)", () => {
        const a = rng(7), b = rng(7);
        for (let i = 0; i < 100; i++) {
            const x = a();
            expect(x).toBe(b());
            expect(x).toBeGreaterThanOrEqual(0);
            expect(x).toBeLessThan(1);
        }
    });

    it("a network has the right shapes, and the same seed gives the same weights", () => {
        const net = createNetwork([2, 3, 1], { seed: 5 });
        expect(net.layers[0].w).toHaveLength(3);
        expect(net.layers[0].w[0]).toHaveLength(2);
        expect(net.layers[1].w).toHaveLength(1);
        expect(net.layers[1].w[0]).toHaveLength(3);
        expect(createNetwork([2, 3, 1], { seed: 5 })).toEqual(net);
        expect(createNetwork([2, 3, 1], { seed: 6 })).not.toEqual(net);
    });

    it("a forward pass by hand: one neuron, weights 2 and -1, bias 0.5, linear", () => {
        const net = createNetwork([2, 1], { output: "linear" });
        net.layers[0].w = [[2, -1]];
        net.layers[0].b = [0.5];
        expect(predict(net, [3, 4])).toEqual([2 * 3 - 4 + 0.5]);
        expect(forwardAll(net, [3, 4])).toHaveLength(2); // the input and one layer's output
    });

    it("backpropagation agrees with a brute-force numerical gradient (property)", () => {
        fc.assert(fc.property(fc.integer({ min: 1, max: 1000 }), fc.double({ min: -2, max: 2, noNaN: true }), fc.double({ min: -2, max: 2, noNaN: true }), fc.double({ min: 0, max: 1, noNaN: true }), (seed, a, b, target) => {
            const net = createNetwork([2, 3, 2, 1], { seed });
            const x = [a, b], y = [target];
            const g = gradients(net, x, y);
            const eps = 1e-6;
            const one = (l, j, i) => {
                const old = net.layers[l].w[j][i];
                net.layers[l].w[j][i] = old + eps; const up = loss(net, [{ x, y }]);
                net.layers[l].w[j][i] = old - eps; const down = loss(net, [{ x, y }]);
                net.layers[l].w[j][i] = old;
                return (up - down) / (2 * eps);
            };
            for (let l = 0; l < net.layers.length; l++) {
                for (let j = 0; j < net.layers[l].w.length; j++) {
                    for (let i = 0; i < net.layers[l].w[j].length; i++) {
                        expect(g[l].w[j][i]).toBeCloseTo(one(l, j, i), 5);
                    }
                }
            }
        }), { numRuns: 25 });
    });

    it("the bias gradients match a numerical gradient too", () => {
        const net = createNetwork([2, 3, 1], { seed: 11 });
        const x = [0.3, -0.8], y = [1];
        const g = gradients(net, x, y);
        const eps = 1e-6;
        net.layers.forEach((layer, l) => layer.b.forEach((_, j) => {
            layer.b[j] += eps; const up = loss(net, [{ x, y }]);
            layer.b[j] -= 2 * eps; const down = loss(net, [{ x, y }]);
            layer.b[j] += eps;
            expect(g[l].b[j]).toBeCloseTo((up - down) / (2 * eps), 5);
        }));
    });

    it("training lowers the loss", () => {
        const net = createNetwork([2, 3, 1], { seed: 3 });
        const data = gateData("XOR");
        const history = train(net, data, { epochs: 300, learningRate: 0.5 });
        expect(history.at(-1)).toBeLessThan(history[0]);
    });

    it("a single neuron learns AND and OR", () => {
        for (const gate of ["AND", "OR"]) {
            const net = createNetwork([2, 1], { seed: 2 });
            const data = gateData(gate);
            train(net, data, { epochs: 2000, learningRate: 1 });
            expect(roundedOutputs(net, data)).toEqual(data.map((d) => d.y[0]));
        }
    });

    it("a single neuron cannot learn XOR, but one hidden layer can", () => {
        const data = gateData("XOR");
        const expected = data.map((d) => d.y[0]);
        for (const seed of [1, 2, 3]) {
            const flat = createNetwork([2, 1], { seed });
            train(flat, data, { epochs: 3000, learningRate: 1 });
            expect(roundedOutputs(flat, data)).not.toEqual(expected); // a straight line cannot separate XOR
        }
        const deep = createNetwork([2, 4, 1], { seed: 1 });
        train(deep, data, { epochs: 4000, learningRate: 0.8 });
        expect(roundedOutputs(deep, data)).toEqual(expected);
        expect(loss(deep, data)).toBeLessThan(0.01);
    });

    it("training is repeatable for the same seed", () => {
        const run = () => { const n = createNetwork([2, 3, 1], { seed: 9 }); train(n, gateData("XOR"), { epochs: 50 }); return n; };
        expect(run()).toEqual(run());
    });
});

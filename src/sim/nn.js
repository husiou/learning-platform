// A tiny neural network engine, written from scratch with no libraries.
// A network is a list of layers. Each layer computes  out = activation(W x + b).
// Training uses backpropagation: run forward, measure the error, then pass the
// error backwards through the layers to find how each weight should change.

// A small seeded random number generator, so that training is repeatable.
export function rng(seed) {
    let a = seed >>> 0;
    return () => {
        a = (a + 0x6d2b79f5) >>> 0;
        let t = a;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

export const ACTIVATIONS = {
    sigmoid: { f: (x) => 1 / (1 + Math.exp(-x)), df: (y) => y * (1 - y) }, // df takes the output y
    tanh: { f: Math.tanh, df: (y) => 1 - y * y },
    linear: { f: (x) => x, df: () => 1 }
};

// sizes, for example [2, 3, 1]: two inputs, a hidden layer of three, one output.
export function createNetwork(sizes, { seed = 1, hidden = "tanh", output = "sigmoid" } = {}) {
    const rand = rng(seed);
    const layers = [];
    for (let i = 1; i < sizes.length; i++) {
        const fanIn = sizes[i - 1];
        const scale = Math.sqrt(1 / fanIn); // keeps the first outputs a sensible size
        layers.push({
            activation: i === sizes.length - 1 ? output : hidden,
            w: Array.from({ length: sizes[i] }, () => Array.from({ length: fanIn }, () => (rand() * 2 - 1) * scale)),
            b: new Array(sizes[i]).fill(0)
        });
    }
    return { sizes, layers };
}

// Runs the network and returns the output of every layer (the first entry is the input).
export function forwardAll(net, input) {
    const outs = [input];
    for (const layer of net.layers) {
        const prev = outs[outs.length - 1];
        const act = ACTIVATIONS[layer.activation].f;
        outs.push(layer.w.map((row, j) => act(row.reduce((sum, wij, i) => sum + wij * prev[i], layer.b[j]))));
    }
    return outs;
}

export const predict = (net, input) => forwardAll(net, input).at(-1);

// Mean squared error over a data set of { x, y } pairs.
export function loss(net, data) {
    let total = 0;
    let count = 0;
    for (const { x, y } of data) {
        const out = predict(net, x);
        out.forEach((o, k) => { total += (o - y[k]) ** 2; count++; });
    }
    return total / count;
}

// The gradient of the loss for one example: the same shape as the weights and biases.
export function gradients(net, x, y) {
    const outs = forwardAll(net, x);
    const grads = net.layers.map((l) => ({ w: l.w.map((r) => r.map(() => 0)), b: l.b.map(() => 0) }));
    // d(loss)/d(output) for loss = sum of (out - y)^2
    let delta = outs.at(-1).map((o, k) => 2 * (o - y[k]));
    for (let li = net.layers.length - 1; li >= 0; li--) {
        const layer = net.layers[li];
        const df = ACTIVATIONS[layer.activation].df;
        const local = delta.map((d, j) => d * df(outs[li + 1][j])); // error at this layer's pre-activation
        local.forEach((d, j) => {
            grads[li].b[j] = d;
            layer.w[j].forEach((_, i) => { grads[li].w[j][i] = d * outs[li][i]; });
        });
        // pass the error back to the layer before this one
        delta = outs[li].map((_, i) => local.reduce((sum, d, j) => sum + d * layer.w[j][i], 0));
    }
    return grads;
}

// One pass over the data (one epoch) of plain stochastic gradient descent.
export function trainEpoch(net, data, learningRate) {
    for (const { x, y } of data) {
        const g = gradients(net, x, y);
        net.layers.forEach((layer, li) => {
            layer.w.forEach((row, j) => row.forEach((_, i) => { row[i] -= learningRate * g[li].w[j][i]; }));
            layer.b.forEach((_, j) => { layer.b[j] -= learningRate * g[li].b[j]; });
        });
    }
}

export function train(net, data, { epochs = 1000, learningRate = 0.5 } = {}) {
    const history = [];
    for (let e = 0; e < epochs; e++) {
        trainEpoch(net, data, learningRate);
        history.push(loss(net, data));
    }
    return history;
}

export const GATES = {
    AND: [[0, 0, 0], [0, 1, 0], [1, 0, 0], [1, 1, 1]],
    OR: [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 1]],
    XOR: [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]]
};
export const gateData = (name) => GATES[name].map(([a, b, out]) => ({ x: [a, b], y: [out] }));
export const roundedOutputs = (net, data) => data.map(({ x }) => Math.round(predict(net, x)[0]));

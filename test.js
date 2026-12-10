import assert from "node:assert/strict";
import { kontrol } from "./worker.js";
assert.equal(kontrol(5), "Normal");
assert.equal(kontrol(8), "Normal");
assert.equal(kontrol(12), "Riskli");
console.log("Tum testler basarili!");

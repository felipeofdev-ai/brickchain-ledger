import { createHash } from "node:crypto";

export function sha256(input) {
  return createHash("sha256").update(input).digest("hex");
}

export function mineBlock({ index, prevHash, data, difficulty = 2 }) {
  const prefix = "0".repeat(difficulty);
  let nonce = 0;
  let hash = "";
  const ts = Date.now();
  do {
    nonce += 1;
    hash = sha256(`${index}|${prevHash}|${ts}|${nonce}|${JSON.stringify(data)}`);
  } while (!hash.startsWith(prefix));
  return { index, prevHash, ts, nonce, data, hash };
}

export function createGenesis() {
  return mineBlock({
    index: 0,
    prevHash: "0".repeat(64),
    data: { genesis: true, player: "Felipe Quest" },
    difficulty: 2,
  });
}

export function appendBlock(chain, data, difficulty = 2) {
  const prev = chain[chain.length - 1];
  const block = mineBlock({
    index: prev.index + 1,
    prevHash: prev.hash,
    data,
    difficulty,
  });
  return [...chain, block];
}

export function verifyChain(chain) {
  for (let i = 1; i < chain.length; i++) {
    const cur = chain[i];
    const prev = chain[i - 1];
    if (cur.prevHash !== prev.hash) return false;
    const recalc = sha256(
      `${cur.index}|${cur.prevHash}|${cur.ts}|${cur.nonce}|${JSON.stringify(cur.data)}`,
    );
    if (recalc !== cur.hash) return false;
  }
  return true;
}

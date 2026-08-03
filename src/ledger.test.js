import test from "node:test";
import assert from "node:assert/strict";
import { createGenesis, appendBlock, verifyChain } from "./ledger.js";

test("chain verifies", () => {
  let chain = [createGenesis()];
  chain = appendBlock(chain, { ok: true });
  assert.equal(verifyChain(chain), true);
});

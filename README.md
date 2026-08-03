<div align="center">

# ⛓️ brickchain-ledger

### Minimal hash-linked ledger with lite proof-of-work

[![Node](https://img.shields.io/badge/node-22+-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org)
[![License](https://img.shields.io/badge/license-MIT-4DE8C2?style=for-the-badge)](./LICENSE)

Educational **blockchain-style** ledger: genesis → mine → append → verify.  
Pairs with [BridgeTrace-AI](https://github.com/felipeofdev-ai/BridgeTrace-AI) for recruiter demos on chain thinking.

[RPG Portfolio](https://felipeofdev-ai.github.io/) · [Author](https://github.com/felipeofdev-ai)

</div>

## Features

- SHA-256 hash-linked blocks
- Adjustable difficulty (PoW prefix)
- Chain integrity verification
- Zero deps beyond Node crypto
- Unit tests included

## Run

```bash
pnpm install   # or npm i
pnpm start     # demo mine + verify
pnpm test
```

## API sketch

```js
import { createGenesis, appendBlock, verifyChain } from "./src/ledger.js";

let chain = [createGenesis()];
chain = appendBlock(chain, { tx: "Felipe → TrustHire" }, 2);
console.log(verifyChain(chain)); // true
```

## What this is / isn’t

| Is | Isn’t |
|---|---|
| Clear teaching tool for ledgers | A production L1 |
| Demo for interviews | Fake “web3 startup” claim |
| Companion lore for BridgeTrace | A token or wallet |

## Author

**Felipe Oliveira Fernandes** — Systems & Agentic AI Engineer  
https://github.com/felipeofdev-ai

import { createGenesis, appendBlock, verifyChain } from "./ledger.js";

let chain = [createGenesis()];
chain = appendBlock(chain, { tx: "hire-felipe", amount: 1 });
chain = appendBlock(chain, { tx: "ship-philo-ai-os", amount: 2000 });

console.log(JSON.stringify(chain, null, 2));
console.log("valid:", verifyChain(chain));

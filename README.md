
# JSON-RPC Multi-Chain Library (TBL Native Edition)

A fully asynchronous, error-safe, multi-chain JSON-RPC interface built for TeleBotLang (TBL) environments.
It uses the native global HTTP and Bot objects directly — no imports, no dependencies, no file I/O.

---

## Features

* Native TeleBot Support – works directly with TBL’s HTTP.post and Bot.sendMessage
* Asynchronous JSON-RPC – all blockchain calls use async/await
* Built-in Error Handling – throws clear errors and logs to the bot console
* Multi-Chain Ready – supports Ethereum, BSC, Polygon, Avalanche, Optimism, Arbitrum, zkSync, Bitcoin, Solana, TON, and Tron
* Custom RPC Calls – run any JSON-RPC method on any supported network
* Undefined Response Protection – throws NotFound if a call returns no result
* Lightweight – no npm packages, pure HTTP

---

## Installation

Copy the module file into your bot project:

jsonrpcChains.js

Then require it in your bot script:

const Chains = require('./jsonrpcChains');

---

## Quick Start

1. List All Supported Chains

await Chains.getAllChains();
→ 🌍 Supported Chains: ETH, BSC, POL, AVAX, OPT, ARB, ZSYNC, BTC, SOL, TON, TRX

2. Get Ethereum Balance

await Chains.ETH.getBalance("0x742d35Cc6634C0532925a3b844Bc454e4438f44e");
→ 💰 Logs the ETH balance using Bot.sendMessage

3. Fetch Latest Block Number (Polygon)

await Chains.POL.getBlockByNumber("latest");

4. Custom RPC Request (Any Chain)

await Chains.custom("ETH", "eth_getTransactionByHash", ["0x1234..."]);
await Chains.custom("SOL", "getEpochInfo");
await Chains.custom("BTC", "getblockcount");

If the result is missing, the library throws:
Error: NotFound: eth_getTransactionByHash returned undefined

5. Solana Example

await Chains.SOL.getBalance("YourSolanaAddress");
await Chains.SOL.getSlot();

6. Bitcoin Example

await Chains.BTC.getBlockCount();
await Chains.BTC.getBlockHash(100000);

7. TON Example

await Chains.TON.getBalance("EQDTcYourAddressHere");
await Chains.TON.getTransactions("EQDTcYourAddressHere", 3);

8. Tron Example

await Chains.TRX.getBalance("TNDpN6...address...");
await Chains.TRX.getBlockNumber();

---

## Supported Chains and RPC URLs

ETH    → [https://rpc.ankr.com/eth](https://rpc.ankr.com/eth)
BSC    → [https://bsc-dataseed.binance.org](https://bsc-dataseed.binance.org)
POL    → [https://polygon-rpc.com](https://polygon-rpc.com)
AVAX   → [https://api.avax.network/ext/bc/C/rpc](https://api.avax.network/ext/bc/C/rpc)
OPT    → [https://mainnet.optimism.io](https://mainnet.optimism.io)
ARB    → [https://arb1.arbitrum.io/rpc](https://arb1.arbitrum.io/rpc)
ZSYNC  → [https://mainnet.era.zksync.io](https://mainnet.era.zksync.io)
BTC    → [https://btc.getblock.io/mainnet/](https://btc.getblock.io/mainnet/)
SOL    → [https://api.mainnet-beta.solana.com](https://api.mainnet-beta.solana.com)
TON    → [https://toncenter.com/api/v2/jsonRPC](https://toncenter.com/api/v2/jsonRPC)
TRX    → [https://api.trongrid.io/jsonrpc](https://api.trongrid.io/jsonrpc)

---

## Available Methods

## EVM Chains (ETH, BSC, POL, etc.)

chainId()
blockNumber()
gasPrice()
syncing()
getBalance(address)
getBlockByNumber(number)
getBlockByHash(hash)
getTransactionByHash(hash)
getTransactionReceipt(hash)
estimateGas(txObject)
call(txObject)
sendRawTransaction(rawTx)
netVersion()
custom(method, params)

## Bitcoin

getBlockCount()
getBlockHash(height)
getBlock(hash)
getTransaction(txid)
getBlockchainInfo()
custom(method, params)

## Solana

getBalance(address)
getBlock(slot)
getSlot()
getTransaction(signature)
custom(method, params)

## TON

getAddressInfo(address)
getBalance(address)
getTransactions(address, limit)
custom(method, params)

## Tron

getBalance(address)
getBlockNumber()
custom(method, params)

---

## Error Handling

Every method automatically logs to Bot.sendMessage and throws errors when appropriate.

Conditions:
HTTP Error → Throws “Error: HTTP 500: Bad Gateway”
RPC Error → Throws “Error: RPC Error: Method not found”
Undefined Result → Throws “Error: NotFound: <method> returned undefined”

Example:

try {
await Chains.custom("ETH", "eth_invalidMethod");
} catch (e) {
Bot.sendMessage("⚠️ Error: " + e.message);
}

---

## Developer Notes

* No dependencies — runs natively in TBL
* Works in both TeleBot Host and Node.js (if HTTP and Bot are available)
* All requests are asynchronous and logged automatically
* Easy to extend – add more chains in setupChains()

---

## Example Bot Commands

## Command: ethbalance

let addr = params || "0x742d35Cc6634C0532925a3b844Bc454e4438f44e";
await Chains.ETH.getBalance(addr);

## Command: block

await Chains.POL.getBlockByNumber("latest");

## Command: rpc

await Chains.custom("ETH", "eth_blockNumber");

---

## License

MIT License
Free for use in any TeleBotHost or blockchain integration project.
© 2025 Tkkytrs

---

Would you like me to generate a **compact header badge section** (GitHub style — e.g., version, license, language, supported chains) to put at the top for a more professional look?

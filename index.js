/* ==========================================================
   🔗 JSON-RPC Multi-Chain Library (TBL Native Edition)
   Uses global HTTP & Bot directly
   The comments are geerated by chatgpt
   ========================================================== */

class ChainManager {
  constructor() {
    this.log = (m) => Bot.sendMessage(m);
    this.setupChains();
  }

  /* ---------------------------------
   * Generic RPC Caller
   * --------------------------------- */
  async rpcCall(rpcUrl, method, params = [], id = 1) {
    try {
      const payload = { jsonrpc: "2.0", id, method, params };
      const res = await HTTP.post({
        url: rpcUrl,
        body: payload,
        headers: { "Content-Type": "application/json" }
      });

      if (!res || !res.ok) throw new Error(`HTTP ${res?.status || "?"}: ${res?.error || "Request failed"}`);
      if (res.data?.error) throw new Error(`RPC Error: ${res.data.error.message || "Unknown error"}`);
      if (res.data?.result === undefined) throw new Error(`NotFound: ${method} returned undefined`);

      this.log(`✅ ${method} executed successfully`);
      return res.data.result;
    } catch (err) {
      this.log(`❌ RPC ${method} failed → ${err.message}`);
      throw err;
    }
  }

  /* ---------------------------------
   * EVM Template Generator
   * --------------------------------- */
  evm(name, rpcUrl, divisor = 1e18) {
    const rpc = async (m, p = []) => await this.rpcCall(rpcUrl, m, p);

    return {
      name,
      rpcUrl,

      async rpcInfo() {
        Bot.sendMessage(`🌐 ${name} RPC: ${rpcUrl}`);
      },

      async chainId() { return await rpc("eth_chainId"); },
      async blockNumber() { return await rpc("eth_blockNumber"); },
      async gasPrice() { return await rpc("eth_gasPrice"); },
      async syncing() { return await rpc("eth_syncing"); },
      async getBalance(addr) {
        const res = await rpc("eth_getBalance", [addr, "latest"]);
        const bal = parseInt(res, 16) / divisor;
        Bot.sendMessage(`💰 ${addr} → ${bal} ${name}`);
        return res;
      },
      async getBlockByNumber(num = "latest") { return await rpc("eth_getBlockByNumber", [num, false]); },
      async getBlockByHash(hash) { return await rpc("eth_getBlockByHash", [hash, false]); },
      async getTransactionByHash(hash) { return await rpc("eth_getTransactionByHash", [hash]); },
      async getTransactionReceipt(hash) { return await rpc("eth_getTransactionReceipt", [hash]); },
      async estimateGas(tx) { return await rpc("eth_estimateGas", [tx]); },
      async call(tx) { return await rpc("eth_call", [tx, "latest"]); },
      async sendRawTransaction(raw) { return await rpc("eth_sendRawTransaction", [raw]); },
      async netVersion() { return await rpc("net_version"); },
      async custom(method, params = []) { return await rpc(method, params); }
    };
  }

  /* ---------------------------------
   * Chain Setup
   * --------------------------------- */
  setupChains() {
    this.ETH   = this.evm("ETH",   "https://rpc.ankr.com/eth");
    this.BSC   = this.evm("BNB",   "https://bsc-dataseed.binance.org");
    this.POL   = this.evm("POL",   "https://polygon-rpc.com");
    this.AVAX  = this.evm("AVAX",  "https://api.avax.network/ext/bc/C/rpc");
    this.ARB   = this.evm("ARB",   "https://arb1.arbitrum.io/rpc");
    this.OPT   = this.evm("OPT",   "https://mainnet.optimism.io");
    this.ZSYNC = this.evm("ZSYNC", "https://mainnet.era.zksync.io");

    this.SOL = {
      rpcUrl: "https://api.mainnet-beta.solana.com",
      getBalance: async (addr) => await this.rpcCall(this.SOL.rpcUrl, "getBalance", [addr]),
      getBlock: async (n) => await this.rpcCall(this.SOL.rpcUrl, "getBlock", [n]),
      getSlot: async () => await this.rpcCall(this.SOL.rpcUrl, "getSlot"),
      getTransaction: async (sig) => await this.rpcCall(this.SOL.rpcUrl, "getTransaction", [sig]),
      custom: async (m, p = []) => await this.rpcCall(this.SOL.rpcUrl, m, p)
    };

    this.TON = {
      rpcUrl: "https://toncenter.com/api/v2/jsonRPC",
      getAddressInfo: async (a) => await this.rpcCall(this.TON.rpcUrl, "getAddressInformation", { address: a }),
      getBalance: async (a) => await this.rpcCall(this.TON.rpcUrl, "getAddressBalance", { address: a }),
      getTransactions: async (a, l = 5) => await this.rpcCall(this.TON.rpcUrl, "getTransactions", { address: a, limit: l }),
      custom: async (m, p = []) => await this.rpcCall(this.TON.rpcUrl, m, p)
    };

    this.BTC = {
      rpcUrl: "https://btc.getblock.io/mainnet/",
      getBlockCount: async () => await this.rpcCall(this.BTC.rpcUrl, "getblockcount"),
      getBlockHash: async (h) => await this.rpcCall(this.BTC.rpcUrl, "getblockhash", [h]),
      getBlock: async (hash) => await this.rpcCall(this.BTC.rpcUrl, "getblock", [hash]),
      getTransaction: async (txid) => await this.rpcCall(this.BTC.rpcUrl, "getrawtransaction", [txid, true]),
      getBlockchainInfo: async () => await this.rpcCall(this.BTC.rpcUrl, "getblockchaininfo"),
      custom: async (m, p = []) => await this.rpcCall(this.BTC.rpcUrl, m, p)
    };

    this.TRX = {
      rpcUrl: "https://api.trongrid.io/jsonrpc",
      getBalance: async (a) => await this.rpcCall(this.TRX.rpcUrl, "eth_getBalance", [a, "latest"]),
      getBlockNumber: async () => await this.rpcCall(this.TRX.rpcUrl, "eth_blockNumber"),
      custom: async (m, p = []) => await this.rpcCall(this.TRX.rpcUrl, m, p)
    };
  }

  /* ---------------------------------
   * Global Helpers
   * --------------------------------- */
  async getAllChains() {
    const list = Object.keys(this).filter(k => typeof this[k] === "object" && this[k].rpcUrl);
    Bot.sendMessage("🌍 Supported Chains: " + list.join(", "));
    return list;
  }

  async custom(chain, method, params = []) {
    if (!this[chain] || !this[chain].rpcUrl)
      throw new Error(`NotFound: Chain '${chain}' is invalid`);
    Bot.sendMessage(`⚙️ Custom RPC → ${chain}.${method}`);
    return await this.rpcCall(this[chain].rpcUrl, method, params);
  }
}

/* ---------------------------------
 * Export as Module
 * --------------------------------- */
module.exports = new ChainManager();

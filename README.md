# Scout ↗
### Know the token before the trade.

**A clear view of what we know, what is missing, and where each claim came from.**

[Try Scout](https://precious-otter-408ed7.netlify.app/) · [Watch the demo](https://x.com/gekco_dev/status/2136228623569023205) · [Backup site](https://0xgekco.github.io/scout-token-desk/)

![Scout token desk on desktop](scout-desktop.jpg)

## What we built

Token names can be copied. Search results can be wrong. A pool price alone does not tell you what can go wrong.

Scout helps you check an **exact Solana token mint** before you put funds at risk. Our Steve workflow uses **Ace search and Ace model calls** to find sources, ask follow-up questions, and keep gaps in view. The web app turns that work into a desk you can explore.

## Try it in one minute

1. Open the demo and use the JUP sample.
2. View the live pool data and compare price and liquidity.
3. Open the findings. Read the source and the open questions.
4. View the Steve receipts and Ace usage traces.
5. Change the amount, then export the report as JSON.

Paste a new mint to fetch its public pool data and get five research prompts to run in Steve. **New tokens never inherit JUP's findings.**

## Where Ace adds value

| Step | What Ace does | What Scout keeps |
| --- | --- | --- |
| Find | Search for token identity, supply, audits, incidents and trade risks | Links to the sources |
| Follow up | Make a new search when a result is thin or off topic | The gaps, even if a search finds nothing |
| Explain | Use an Ace-hosted model in Steve to write the findings | Scope and limits of each claim |
| Prove | Record tool receipts and billed calls | A trail the judge can check |

The research runs **inside Steve**, through the saved Ace MCP connection `Scout`. Model calls use the custom endpoint `https://api.acedata.cloud/openai` with `gpt-4.1-mini`. The public web app holds no keys. Its live pool data comes from the public DEX Screener API.

## Real work, with proof

| Verified account snapshot | Result |
| --- | --- |
| Successful Ace searches in Steve | **18** |
| Successful Ace model billing records | **37** |
| Ace Credits consumed | **2.918930** |
| Steve wallet after the swap | **20 USDC + about 0.002356 SOL** |

[View the latest usage ledger](scout-latest-usage-evidence.json). Model-call counts include runtime discovery, including discovery during an aborted run; they are not 37 completed reports. The site and public post show the earlier **12-search / 14-model-call** snapshot. Six later searches added follow-up coverage. Both snapshots are real.

### A real Steve swap

The owner reviewed and signed a **0.10 USDC → SOL** swap in Steve. Steve Activity shows **Swap completed / SUCCESS / jupiter_swap**. Solana RPC confirms slot **485568837**, with no transaction error. The wallet still held **20 USDC** after the swap.

[View the confirmed swap on Solscan](https://solscan.io/tx/2WvMJBxWFCd5SSaNiPpmHrXNfuVrcYvSZDVSqrAttxDzcLSsaHmFWuA6Fbhaq4NThDLjo2c5U69E6whCLHsqeC9c) · [View the original 20.1 USDC funding](https://solscan.io/tx/313g7cyVwJcc5LMBQoRjmYE7JvvX3remYRLnYXBxCB9Qv6EJNUKAJcoXrudKHermg5NsPjKwHcuYKErKrsSVo1Bt)

Steve handle: **@gekco_trader**. Workflow: **Scout**. Agent wallet: `J8kKHETVx25Wtd6tpf9KcWR6amvVzM94G1b3mj4n6nFE`.

## Facts and gaps

For JUP, we checked original sources for identity, team vesting, audit scope, an old social-account incident and route expiry. A separate read-only Solana snapshot at finalized slot **485531975** shows **no mint authority and no freeze authority**.

The verdict is **NEEDS MORE EVIDENCE**. Holder share, incident response, live trade checks and token warnings remain open. An audit of one component is not a safety stamp for the token. The web app does not quote, sign or trade; the separate Steve swap was reviewed and signed by the owner. Agent registration and Arena XP remain subject to verification.

## Works on a phone, too

<img src="scout-mobile.jpg" alt="Scout on a phone" width="340" />

## Run it locally

Node.js 18 or newer. No install or key is needed.

```sh
node server.mjs
```

Open `http://127.0.0.1:8787`. For the saved research without a server, open `scout-standalone.html`. Live pool data needs the local server or HTTPS hosting.

## Checks we ran

Four tests pass: decoded mint checks, exact-mint pool matching, safe links, static file isolation and billing consistency. Browser checks covered sources, receipts, amount changes, invalid mints, new tokens and JSON export. Layout checks passed at 375, 768, 1024 and 1440 pixels.

```sh
npm test
```

Built for **Steve Capital × Ace Data Cloud**. Submitted on Superteam Earn before the deadline. The organizers decide eligibility and rewards.

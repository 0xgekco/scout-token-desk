# Scout — know the token before the trade

A token investigation desk built for Steve Capital × Ace Data Cloud. Scout turns token identity, project disclosures, audit scope, and execution risks into a source-backed research dossier.

## Run locally

Requires Node.js 18+; no dependencies or credentials are required for the public market interface.

```bash
node server.mjs
```

Open `http://127.0.0.1:8787`. The server binds only to localhost. Open `scout-standalone.html` for an offline version of the recorded research. Live market context requires the local server or HTTPS hosting. The normal `index.html` can be served directly on GitHub Pages; it requests the public DEX Screener endpoint using CORS and requires no backend or secret.

## Working features

- Validate a Solana mint and retrieve public DEX Screener pool data.
- Review a JUP research dossier produced through twelve Ace Search requests inside Steve, with original-source checks performed afterward.
- Show price/liquidity differences between pools, without pretending they are executable swap quotes.
- Change a proposed amount and see indicative token units. No wallet connection or signing exists in this app.
- Generate five focused research prompts for any supplied mint, ready to run in Steve's connected Ace tools.
- Inspect source scope, unresolved questions, twelve Steve receipts, and matching provider billing records.
- Export a report with the public market snapshot and recorded evidence.

## Where Ace runs

The twelve actual research requests ran through Steve's connected `ace-serp` MCP. The main Steve model used the owner's custom Ace endpoint with `gpt-4.1-mini`. Billing export records show twelve successful Google SERP calls and fourteen successful model calls, consuming approximately 0.406325 Credits in total for the recorded window.

The standalone frontend displays those recorded results. It does not extract Steve credentials or run a hidden bridge. New paid research runs must be performed inside Steve with the selected contest account. Public pool lookups are separate from Ace research.

## Limits

The dossier is an investigation, not an investment recommendation or security audit. A separate read-only mainnet RPC snapshot at finalized slot 485531975 shows null mint and freeze authorities for JUP. Holder concentration remains unchecked. The report has no current incident clearance, live swap quote, transaction simulation, or signing capability. Its verdict is **NEEDS MORE EVIDENCE**.

The project evidence establishes the recorded research and provider deductions. Agent registration, Arena activity and competition eligibility are verified separately by the organizers.

## Validation

`npm test` verifies decoded mint validation, exact-mint pool filtering, unknown numeric values, safe external links, static file isolation and recorded billing consistency. Four tests pass. Browser checks exercised JUP findings, source scope, receipt inspection, amount changes, invalid mint feedback, another token without inherited findings, and JSON export. Responsive overflow checks passed at 375, 768, 1024 and 1440 pixels.

A targeted follow-up found a third-party February 2025 social-account incident report and official route-expiry documentation. Both original pages were inspected. The social incident is not presented as a token-mint exploit or current incident clearance.

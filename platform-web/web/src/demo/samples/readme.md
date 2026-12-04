# billing-service

Invoices, payments and the ledger behind them.

## Getting started

1. Install the Go toolchain named in `api/go.mod`.
2. Run `make dev` in `api/`.
3. Run `npm run dev` in `web/`.

## Layout

| Folder | What it holds                           |
| ------ | --------------------------------------- |
| `api/` | The HTTP service and the invoice engine |
| `web/` | The client the finance team uses        |

## Invoice numbers

```go
func Next(year int, last int) string {
	return fmt.Sprintf("%d-%05d", year, last+1)
}
```

> A number is never reused, even when its invoice is voided.

## How an invoice moves

```mermaid
flowchart LR
    Draft[Draft] --> Issued[Issued]
    Issued -->|paid in full| Paid[Paid]
    Issued -->|30 days late| Reminder[Reminder sent]
    Reminder --> Paid
    Issued -->|cancelled| Voided[Voided]
```

## A payment arrives

```mermaid
sequenceDiagram
    participant Bank
    participant API as api
    participant Ledger
    Bank->>API: payment received
    API->>Ledger: match the invoice number
    Ledger-->>API: invoice 2026-00412
    Note over API,Ledger: rounding checked here
    API-->>Bank: accepted
```

## Before a release

- [x] Rounding checked against the ledger
- [ ] VAT rates for 2027 loaded
- [ ] Reminder emails proofread

More in the [handbook](https://example.com/handbook).

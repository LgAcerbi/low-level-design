# DDD domain practice — todo

Use this list to sharpen **entities**, **invariants**, **aggregates**, and **value objects**. For each item: name invariants, pick the aggregate root, model money/time as value objects where it matters, and add one “nasty” scenario (cancellation, overlap, mid-cycle change) so invalid states are impossible by construction.

**Order below: easiest → hardest** (roughly: less money/time coupling first; more temporal and financial complexity last).

---

## 1. Forum / moderation

- [ ] Model `Thread`, `Comment`; optional `UserReputation` (or separate BC)
- [ ] Rules: edit window, lock, soft delete, moderation state
- [ ] Exercise: post edited after reply; thread locked mid-compose

**Focus:** policies, specifications, separating moderation from core content.

---

## 2. Project / task management (lightweight)

- [ ] Model `Project`, `WorkItem`, optional `Sprint`
- [ ] Workflow: allowed status transitions, reordering, dependencies (or defer to domain service)
- [ ] Exercise: move item across projects; close sprint with open items

**Focus:** workflows, policies, where domain services help vs entity behavior.

---

## 3. Order / checkout (e-commerce)

- [ ] Model `Order` and `OrderLine` with identity, quantities, and price snapshots
- [ ] Separate concerns: optional `Shipment` aggregate vs order lines
- [ ] Define cancellation vs fulfillment rules and invalid transitions
- [ ] Exercise: cancel after partial ship, or idempotent “place order” edge cases

**Focus:** line items, totals, state machine, consistency boundary around the order.

---

## 4. Booking / reservation

- [ ] Model `Reservation` and `Resource` (or `Room`) with time-bounded validity
- [ ] Optional `Hold` with expiry (no double booking, holds that release)
- [ ] Invariants: no overlapping reservations for the same resource (or explicit rules if allowed)
- [ ] Exercise: concurrent booking attempts; hold expires while user pays

**Focus:** time ranges, concurrency, aggregate boundaries.

---

## 5. Inventory & warehouse

- [ ] Model `StockItem`, `StockMovement`, `Location` (or `Bin`)
- [ ] Decide: reserved vs on-hand vs available; transfers between locations
- [ ] Invariants: no negative stock (unless domain explicitly allows backorder rules)
- [ ] Exercise: reserve then ship; transfer in transit

**Focus:** movements as facts, consistency, optional event-friendly modeling.

---

## 6. Subscription & billing

- [ ] Model `Subscription` lifecycle (trial, active, past_due, canceled, …)
- [ ] Model `Invoice` / line items; decide what lives in billing vs payment gateway BC
- [ ] Rules: renewal, proration, upgrade/downgrade, dunning
- [ ] Exercise: downgrade mid-cycle; failed payment retry policy

**Focus:** temporal rules, billing periods, policies vs entity methods.

---

## Meta (all domains)

- [ ] For each entity, write invariants in one sentence each
- [ ] Document one aggregate root per consistency boundary and what must commit together
- [ ] Replace primitive obsession for money, periods, and quantities where rules exist

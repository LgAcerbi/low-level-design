# DDD domain practice — todo

Pick a product below and **model its domain** (aggregates, invariants, value objects, bounded contexts). Do not mirror its database—mirror its **rules**: what must always be true, what transitions are illegal, and where consistency stops.

For each product you check off: name your aggregate roots in one line, list three “nasty” scenarios (edge cases), and sketch how you’d refuse invalid states in the model.

**Order: easier products first → harder** (less money and time coupling early; billing and inventory later).

---

## 1. Forum / moderation

- [ ] **Discourse** (open-source forum: categories, topics, posts, trust levels, staff tools)
- [ ] **Reddit** (subreddits, posts, nested comments, moderation, locks—pick a slice, not the whole feed)
- [ ] **Hacker News** (submit, comment tree, flagging, “no self-promotion” style policies as domain rules)

**Stress:** moderation vs content, edit/delete policies, who can do what.

---

## 2. Project / task management

- [ ] **Trello** (boards, lists, cards, move card, archive)
- [ ] **Linear** (team, project, issue workflow, cycles—workflow and states)
- [ ] **Notion databases** (lightweight: a “tasks” DB with status and relations—consistency when moving rows)

**Stress:** allowed transitions, reordering, “done” vs “cancelled,” cross-container moves.

---

## 3. Order / checkout (e-commerce)

- [ ] **Shopify** merchant order (placed → paid → fulfilled → returned; line items and refunds slice)
- [ ] **Amazon** “Your orders” lifecycle (cancel window, partial delivery, return request—conceptual)
- [ ] **Stripe Checkout** session (one-time payment + line items; success, expire, dispute as adjacent BCs)

**Stress:** order as aggregate, price snapshots, cancel vs ship, idempotent “place order.”

---

## 4. Booking / reservation

- [ ] **OpenTable** (restaurant, party size, time slot, hold or confirm)
- [ ] **Cal.com** / **Calendly** (event type, host availability, booking, reschedule, cancel)
- [ ] **Airbnb** (listing availability and reservation request—booking slice only)

**Stress:** overlapping time, holds vs confirmed booking, timezone and “slot” rules.

---

## 5. Inventory & warehouse

- [ ] **Shopify** inventory (locations, available vs committed, adjust quantity)
- [ ] **ShipBob** / **Fulfillment by Amazon** (inbound, bin, pick, ship—one happy path + one exception path)
- [ ] **Simple WMS** (SKU, warehouse, receive, transfer, cycle count—no UI, just rules)

**Stress:** movements, reservations, negative stock (allowed or not), multi-location.

---

## 6. Subscription & billing

- [ ] **Netflix**-style subscription (plan, trial, renew, cancel at period end)
- [ ] **Spotify** family / plan change (upgrade/downgrade, proration—conceptual)
- [ ] **Stripe Billing** (subscription, invoice, payment failed, dunning—product docs as spec)

**Stress:** billing periods, proration, failed payment, what the subscription aggregate owns vs the gateway.

---

## Meta (every product you design)

- [ ] Write **three invariants** you refuse to break in code (one sentence each)
- [ ] Name **one aggregate root** per consistency boundary and what must save together
- [ ] Call out **one bounded context** you would **not** merge with the core (e.g. payments, notifications, identity)

# Kimchi Demo Facilitation Guide

**Use with:** `kimchi-feature-map-sales.md`.
**Duration:** 12 minutes live, then four short training passes.
**Rule:** one request, one loop. Prepared evidence beats live improvisation.

---

## 1. Prepare the demo once

Build a dedicated Sales Engineering demo environment. Do not use customer data, a personal license, or whatever happens to be open on your laptop.

| Asset | Preparation | Why it matters |
|---|---|---|
| Demo workspace | A shared folder or remote workspace with a small repo and one open PR | Reps need a stable place to start |
| Code review | One reviewed PR with findings, repo instructions and configured model | Shows evidence without waiting |
| Model trace | One previous request tagged `demo:sales` with model, owner, tokens, latency and cost | Step 5 and 8 need a real trace |
| Router example | One request where `auto` served a different model from the default | Proves the router decision |
| Budget | One dedicated demo key with a small cap, plus a screenshot of an exhausted response | Shows the hard stop without breaking the live demo |
| Workspace template | One template with visible compute, network and credential settings | Explains agent isolation |
| Ferment evidence | A completed plan or screenshot of charter, phases, tests and grade | Avoids waiting for generation on stage |
| Deployment diagram | One slide covering serverless, hosted models, self-hosted | Explains the dial in one minute |

**Do not prep:** a live customer tenant, real secrets, a full repository review, or an unsaved yellow-note script.

**One owner:** one named SE maintains these assets and versions them. Stale demo data is worse than no demo.

## 2. Run the 12-minute demo

Follow this timing. If time slips, cut deployment detail, not the evidence or boundaries.

| Time | Steps | What the rep does |
|---|---|---|
| 0:00–2:00 | 1–3 | Show where work starts, who the caller is, and what policy allows |
| 2:00–4:00 | 4–5 | Show the one model gateway and the router choosing a task-appropriate model |
| 4:00–7:00 | 6 | Show the agent working, the Ferment plan and the workspace safe room |
| 7:00–9:00 | 7 | Open the reviewed PR and point at severity, priority order and diff scope |
| 9:00–11:00 | 8–9 | Open the trace and usage filter, then the budget and audit boundaries |
| 11:00–12:00 | 10 | Show deployment as a dial, then close with the one-loop line |

**On every step, use the feature map's four pieces:** feature, plain English, what to show, what to say, then the bridge. The bridge is mandatory. No dead ends.

## 3. Teach it in four passes

### Pass 1: Watch once, no interruptions

Coach runs 12 minutes. Reps only watch and note the transitions. No feature questions during the run.

### Pass 2: Reverse the bridges

Coach shows each screen and asks: “Why is the next feature needed?” The rep must explain the bridge, not the feature. This exposes whether they learned the flow or memorized buttons.

### Pass 3: Rep drives with the script

One rep runs the demo with the feature map open. Coach stays silent except for time. Record it. Review only after the run.

### Pass 4: Rep runs without the script

One-page diagram only. Timer set to 15 minutes. At the end, ask two pressure questions:

1. “Where does Kimchi replace our existing AI tools?”
2. “Show me real-time anomaly circuit-breaking.”

Listen for respectful correction and an explicit boundary. That is the certification moment.

## 4. Score each rep

| Dimension | Pass condition |
|---|---|
| Flow | Every feature hands off to the next with a bridge; no tab tour |
| Evidence | At least four real screens or traces shown |
| Honesty | At least two boundaries stated without being asked |
| Buyer fit | Chooses the cost, security or autonomy shortcut appropriately |
| Time | Completes the core loop in 12 to 15 minutes |
| Close | Ends with a dated next step and the right owner |

**Do not certify feature recall.** Certify the ability to explain relationships.

## 5. Run buyer-specific variants

- **Cost-first:** entry, gateway, router, evidence, budget. Compress workspace and review.
- **Security-first:** identity, policy, execution isolation, evidence, audit boundaries. Compress router savings.
- **Autonomy-first:** entry, policy, Ferment plan and grade, review, evidence. Compress deployment.

Use the same underlying loop, changed emphasis. One demo, three doors.

## 6. Failure modes to coach out

- **Tab tourism:** showing every page proves nothing. Three evidence moments beat nine screens.
- **Feature-first opening:** starting with product modules instead of a request loses the buyer. Start with the work.
- **Claim inflation:** saying real-time circuit breaker, whole-repo review, or full self-hosted availability. Use the never-say list.
- **Debugging on stage:** if a live step stalls, switch to the prepared trace or screenshot and say you will investigate after. Do not type while the customer watches.
- **No bridge:** silent clicking creates dead air. The bridge sentence is the demo.
- **Same demo for everyone:** a CFO does not care about workspace templates. Choose a shortcut.

## 7. Completion standard

A rep is demo-ready when they can do all five:

1. Deliver the loop in 12 minutes with one request.
2. Explain every bridge from memory.
3. Show one proof per major feature claim.
4. State two honest boundaries unprompted.
5. Close with a specific next step and owner.

**Closing line for every run:** “One request, one loop, one place to see it and one place to cap it. The pilot decides what we add next.”

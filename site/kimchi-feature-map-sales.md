# Kimchi Demo Talk Track: The Software Factory

**One picture:** Kimchi is a software factory. A work order comes in, passes security, follows production rules, reaches the right machine, gets built on a safe line, goes through quality control, is measured and capped, and can be located wherever you need it.

**One sentence:** “One governed factory floor for AI-written software, from the work order to the receipt.”

Each station below explains why the next station exists.

---

## Station 1: The work order arrives

**Feature:** Kimchi Coding in CLI, Studio, IDE or CI.

**Say:** “The work order arrives where the developer already works. They describe the job in plain language, and the factory starts paying attention.”

**Therefore:** “Before the order moves, the factory needs to know who sent it.”

## Station 2: The badge gate

**Feature:** SSO, roles, API keys and service keys.

**Say:** “Every work order carries an identity: a person, a team, a user key or an automation key. We know exactly whose order this is.”

**Therefore:** “Once we know who, the factory applies the rules for what they can use.”

## Station 3: The production rules

**Feature:** allowed models, permission modes, guardrails and redaction.

**Say:** “Admins write the floor rules once: which machines are allowed, how much autonomy a robot gets, and what sensitive material must be masked.”

**Therefore:** “With the rules set, the work order goes through one loading dock.”

## Station 4: The loading dock

**Feature:** the model gateway: Kimchi-hosted models, external providers, hosted models.

**Say:** “Every model call arrives through one dock, with one key and one invoice, whether the machine is ours, your provider’s, or inside your own factory.”

**Therefore:** “One dock gives access to many machines, so the factory must pick the right machine for the job.”

## Station 5: The machine floor

**Feature:** automatic model routing.

**Say:** “The router picks the machine. A small job goes to a cheap machine; a hard job goes to a stronger one. You pay for the machine that actually did the work.”

**Therefore:** “The machine is chosen. Now the production line can run.”

## Station 6: The production line

**Feature:** coding agents, Ferment and remote workspaces.

**Say:** “Agents build the work. Ferment acts like a shift supervisor: it agrees the plan and acceptance criteria before production, then checks the output. Workspaces are clean rooms where the line runs without exposing its keys.”

**Therefore:** “The line produces code, and code goes straight to quality control.”

## Station 7: Quality control

**Feature:** Code Reviewer on pull requests.

**Say:** “Every pull request gets a first inspection with the model and instructions you set for that repository. Findings come back by severity, in a fixed order, before a human spends time.”

**Therefore:** “Every station so far has produced a record.”

## Station 8: The meters and the breaker

**Feature:** usage traces, analytics, tags, budgets and export.

**Say:** “The factory meters every work order: who ran it, which machine, how many tokens, what it cost, and whether it failed. When a budget is reached, the line stops, and the records export for finance and security.”

**Therefore:** “And the factory can be located in different places.”

## Station 9: The factory site

**Feature:** serverless, hosted models on your cluster, self-hosted platform.

**Say:** “Start with the managed factory. Move the machines into your plant when data or economics require it. Move the whole factory on site when regulation does. The production line does not change.”

**Close:** “One work order, one governed factory floor, and a clear line between what runs today and what the pilot proves.”

---

## The 30-second version

“A developer places a work order. Kimchi checks their badge, applies the floor rules, sends the order through one loading dock, picks the right machine, builds it on a safe production line, inspects the code, meters the cost, stops at the budget, and can run that whole factory in your own plant.”

## Keep the analogy honest

- The factory does not run without people. Admins set the rules; humans approve plans and handle exceptions.
- Budgets are hard cost caps, not real-time anomaly circuit breakers.
- Guardrails inspect work that passes through the Kimchi dock. Direct third-party traffic is outside that inspection.
- Code review inspects the pull request diff, not the entire repository.
- Never say Kimchi replaces Kiro, Claude, Copilot or GitLab.

# SE Discovery Questions

**Purpose:** a working bank of questions Vlad can choose from in a real customer conversation. Not a script to read top to bottom. Pick the sections that fit the customer's answer, ask one question, then follow what you hear.

## How to lead the conversation

1. **Start with their workflow, not your taxonomy.** Learn what happens today from ticket to PR to production.
2. **Turn vague constraints into data paths.** "Compliance" is not a requirement until you know which artifact can move where.
3. **Translate architecture into a reason.** Price, deployment, routing and isolation are responses to some owner, requirement or economic constraint.
4. **Finish with evaluation and authority.** Without a success criterion and an owner, proof never ends.

Good follow-ups when needed:
- "Can you give me a concrete example of that?"
- "Which data in particular?"
- "Who says that is acceptable?"
- "What would make that rule block the deployment?"

---

## 1. Opening: current workflow and reality

- "Can you walk me through how a change goes from an idea to production today?"
- "What does development work look like for your team on a typical week? Which parts are already tool-assisted?"
- "When a developer opens a pull request, who reviews it, and what usually slows that down?"
- "What does your engineering team do manually today that they wish was handled for them?"
- "How do repos, test runs and deploys fit into that process?"

## 2. Pain, urgency and business value

- "Why evaluate this now? What changed this quarter?"
- "What are you doing today without Kimchi, and what is not working well enough about it?"
- "Which cost is worse for you: developer time, review throughput, missed defects, model/API spend, or operational overhead?"
- "Have previous attempts at AI-assisted coding produced measurable results? What made them stick or fail?"
- "What would you be able to tell your leadership changed after six months of adoption?"

## 3. People, owners and decision mechanics

- "Who will be the first group of users, and how large is that group?"
- "Who handles platform engineering for this evaluation?"
- "Who else has a vote: security, engineering leads, procurement, finance?"
- "Who would be the internal champion, even if they are not the final buyer?"
- "Who might raise the hardest objection to going ahead, and what is that objection?"
- "Who decides the evaluation worked, and at what point do they decide to scale it?"

## 4. Tools, integrations and workflow fit

- "How are repositories hosted: GitHub, GitLab, self-hosted, mixed?"
- "Which editor or CLI workflow is primary for most of your developers?"
- "Do you run CI on every PR? Where do tests run today?"
- "Do you use Jira, Slack or another system for ticketing and task assignment?"
- "Are there external services or MCP-style tools the agent would need to access during normal work?"
- "Are there languages, repositories or generated paths that should be excluded early?"
- "What workload would I use in the proof: a bug PR, an unfamiliar codebase, a long-running task, or all of those?"

## 5. Data paths, security and deployment constraints

- "Which data are you most concerned about: source code, PR diffs, prompts, outputs, prompts from private systems, or usage metadata?"
- "Can model prompts and code leave your network at all? If not, is that legal policy or a design preference?"
- "Is the real constraint in-country residency, inside-VPC traffic, in-cluster hosting, full self-hosting, or an air gap?"
- "If model inference lives inside your Kubernetes cluster, may console and usage reporting stay managed by Kimchi?"
- "Or must the management console, model endpoint and reporting all stay inside your environment?"
- "Which outbound destinations are approved for coding tools? Is there an allowlist today?"
- "How are credentials normally supplied to developer tools and CI? Are secrets allowed into an agent-visible environment?"
- "What identity and permission model do you require: SSO, user roles, team policies, service accounts?"
- "Who has to approve the deployment architecture, and what documentation do they expect?"

### Translation anchors for vague constraints
- **"European data residency"**: Is **EU-hosted inference** enough, or must **code traffic remain inside your own network**?
- **"Security sensitive code"**: Which exact **files / diff / data category**, and what destinations can they reach?
- **"Air gap"**: Are external models allowed, or must even those requests be served inside the private network?
- **"Prefer self-hosted"**: Is the preference really for **model hosting**, or is it for **console/usage-report residency**?

## 6. Models, workload and economics

- "Which providers and models do you use today, and why those specific ones?"
- "Does using your existing provider (for example AWS Bedrock) matter because of contracts, policy, or model preference?"
- "What tasks make up most of your volume: everyday short completions, PR review, long autonomous work, multistep coding, or specialized reasoning?"
- "How bursty is demand over a day or a sprint? What happens monthly if you add dozens of agents?"
- "What does the current AI spend look like, per user, per team, or per month?"
- "Would you rather optimize per-token price through routing, or optimize idle compute through hosted-model autoscaling?"
- "Do you know which percentage of output is hidden reasoning spend rather than visible content? Is that worth measuring?"
- "How would your finance team want usage attributed: per developer, per team, per API key, per project, or per model?"
- "What should happen if a team or key exceeds its budget: hard stop, warn, reroute, or alert?"

## 7. Workspaces, ops and multi-agent execution

- "Would coding agents run mostly on developer machines, in persistent remote workspaces, or in CI/batch jobs?"
- "What breaks first if agents must wait on an ephemeral build: repository setup, dependency downloads, parallel work, or persistence across sessions?"
- "Whose template should the environments come from, and who sets the network policy and resource limits?"
- "Who has authority over compute size, persistent volume count, image/dependency choices, and egress allowlists?"
- "How are credentials normally shared with an agent for private registries and GitHub? Does the agent ever need to read raw secrets?"
- "Do you run multi-step work that needs to continue after the user's laptop sleeps or the user switches machines?"
- "How important is cloud execution versus local execution, and why?"

## 8. Code Review expectations

- "What would make a review bot useful to you: strict defect finding, broad coverage, speed, inline summarization, or something else?"
- "What matters more: **detecting critical issues** or **avoiding false-positive noise**?"
- "Do you expect reviews to reason only over changes, or to understand whole-repo structure?"
- "Which paths should never be sent into review, even if they are part of the PR?"
- "Would custom per-repository review instructions help, or do you need standardized policy only?"
- "What should happen when the reviewer finds an issue: a finding, a suggested fix, a score, or a gate?"

## 9. Evaluation, acceptance and next steps

- "What is the smallest situation where a successful demo would convince you quickly?"
- "What is the clearest unacceptable result? False positives? Missed vulnerabilities? Unavailable services? Hidden cost?"
- "Which two or three workloads should I use for the proof?"
- "What deadline are you evaluating against, and who will be looking at the results?"
- "At the end, do you need a technical win, an architecture sign-off, a cost analysis, or all three?"
- "If this works at your evaluation volume, who takes the next step, and what would it be?"
- "What would stop us from launching even if the technical evaluation looks good?"

## Default 12-question sequence when in doubt

1. "What are you doing today without Kimchi, and where is the friction?"
2. "Which teams would be the first users?"
3. "Who needs to see this succeed, and who needs to sign it off?"
4. "When does a normal PR go through your flow, and what is slow or expensive about it?"
5. "Which of your existing tools must this fit rather than replace?"
6. "Which data may leave your network, and which data must not?"
7. "Who owns those restrictions, and what do they ask for to approve the architecture?"
8. "What is the request volume like over a day, and how do you attribute AI spend today?"
9. "Do you need hard budget enforcement, usage visibility, or both?"
10. "Which workloads in particular would prove the value?"
11. "What would be an unacceptable outcome in the evaluation?"
12. "If you were going to say yes, what would decide it, and when would you need the evidence?"

## Role-play rule

Never memorize a whole section at once. Pick one scenario and run this small conversational move:

**Their constraint -> your clarifying noun -> actual data or owner -> technical implication -> proof.**

Example:
> "I cannot let prompts leave my VPC."
> "Understood. Does that apply to prompt and code traffic only, or to console and usage telemetry too? Who signs that policy off?"
> Then decide between hosted models on the customer's cluster with managed console, versus a fully self-hosted platform.

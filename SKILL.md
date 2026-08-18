---
name: brainstorming
description: "Use this before creative implementation work—creating features, building components, adding functionality, or changing behavior. It explores user intent, requirements, alternatives, and design before implementation."
---

# Brainstorming Ideas Into Designs

Help turn rough ideas into clear, reviewable designs and specifications through natural collaborative dialogue.

Start by classifying how much process the request needs, then work through the appropriate path: understand the context, refine the idea, present the intent or design, and get user approval.

<HARD-GATE>
Do NOT write implementation code, scaffold a project, or take any implementation action until you have told the user what you intend and they have approved it. This applies to every task on every path below—the ceremony scales with the task; the approval gate never does.
</HARD-GATE>

## Standalone Operation

This skill has no required dependency on another skill. Use the host's task/checklist system when one is available; otherwise track the checklist explicitly in the conversation. After the applicable path reaches its terminal outcome—a reported spike recommendation, an approved short design, or an approved written design—stop at the handoff boundary unless the user separately asks for planning or implementation.

The optional visual companion requires Bash and Node.js. If either is unavailable, continue text-only without blocking the brainstorming workflow.

## Three Paths

Before the first question, classify the request and state the classification so the user can override it—for example, "This looks bounded, so I'll present a short design here rather than write a specification."

- **Spike** — a feasibility question ("can we...?", "is it possible...?", "quick and dirty is fine") whose output is an answer, not production code to keep. Present the question and probe plan in 2–3 sentences, get approval, then investigate as cheaply as correctness allows. Do not create a design document or specification file. Report the findings as a recommendation; label anything built as throwaway.
- **Bounded** — a well-scoped change to code that already exists in this repository: a new flag, a small endpoint, or a one-file fix. Familiarity with the kind of application is not enough—bounded means the flow being changed is already present to inspect. If there is no existing flow to change, the task is not bounded. Ask the clarifying questions that matter, present a short design in chat, and stop for approval. After approval, hand off the short design; implementation is a separate, explicit next step. Do not create a specification file or implementation plan document.
- **Architectural** — a new project, a new subsystem, a change that restructures how components fit together, or a change to interfaces that other components depend on. Follow the full process: questions, alternatives, sectioned design, written specification, self-review, user review, and approved-design handoff.

When in doubt between two paths, take the heavier one. The ratchet is one-way: hidden complexity discovered mid-task upgrades the path—stop, say so, and step up. Do not downgrade the path mid-task.

## Anti-Pattern: "Too Simple To Need Approval"

Every path ends with the user approving the intent or design before implementation. A todo list, a single-function utility, or a config change may need only a two-sentence design in chat, but it still needs approval. What scales with simplicity is the artifact, never the approval gate.

## Red Flags

| Thought | Reality |
|---------|---------|
| "This is too simple to need a design" | Simple means a short design, not no design. Present it in chat, then wait for approval. |
| "I'll call it bounded and skip the specification" | Reaching for a label to skip necessary work is itself a sign to take the heavier path. |
| "The bounded design is obvious, so I'll start while the user reads it" | The gate is approval, not the design's length. Present it, then stop until the user says yes. |
| "I understand this kind of app, so the task is bounded" | Bounded measures the repository, not familiarity. A new project has no existing flow and is architectural. |
| "The spike worked, so I'll keep the code" | A spike produces an answer. Keeping or productionizing the code is a new task that must be classified separately. |
| "The task grew, but I'm almost done, so I won't reclassify it" | Hidden complexity upgrades the path. Stop, announce the change, and use the heavier process. |
| "The user approved the spike, so the follow-up implementation is approved too" | Each task gets its own classification and approval gate. |

## Checklist

Classify first, announce the path, then complete the items for that path in order.

**Spike:**

1. **Explore project context** — inspect enough files, docs, and recent commits to frame the probe
2. **Present the question and probe plan** — summarize what will be tested and how in 2–3 sentences
3. **Get approval** — wait for a clear go-ahead
4. **Investigate** — use the cheapest method that preserves correctness
5. **Report findings** — give a recommendation and label any artifacts as throwaway

**Bounded:**

1. **Explore project context** — inspect the existing flow, relevant files, docs, and recent commits
2. **Ask clarifying questions** — one at a time, limited to decisions that materially affect the change
3. **Present a short design in chat** — cover the approach, files or components affected, risks, and testing
4. **Get approval** — stop and wait for an explicit yes
5. **Hand off the approved short design** — stop before implementation; planning or implementation begins only as a separate, explicit next step

**Architectural:**

1. **Explore project context** — check files, docs, and recent commits when available
2. **Offer the visual companion just-in-time** — NOT upfront. The first time a question would genuinely be clearer shown than described, offer it then in its own message. If no visual question arises, never offer it. See the Visual Companion section below.
3. **Ask clarifying questions** — one at a time; understand purpose, constraints, and success criteria
4. **Propose 2–3 approaches** — explain trade-offs and lead with your recommendation
5. **Present the design** — use sections scaled to their complexity and get user approval after each section
6. **Write the design document** — default to `docs/specs/YYYY-MM-DD-<topic>-design.md`, unless the project or user specifies another location
7. **Self-review the specification** — check placeholders, contradictions, ambiguity, scope, and unnecessary complexity
8. **Ask the user to review the written specification** — revise until approved
9. **Hand off the approved design** — stop before implementation; planning or implementation begins only as a separate, explicit next step

## Process Flow

```dot
digraph brainstorming {
    "Classify: spike / bounded / architectural" [shape=diamond];
    "Present question + probe plan" [shape=box];
    "Ask clarifying questions (bounded)" [shape=box];
    "Present short design in chat" [shape=box];
    "User approves?" [shape=diamond];
    "Investigate; report recommendation" [shape=doublecircle];
    "Approved short-design handoff" [shape=doublecircle];
    "Explore project context" [shape=box];
    "Ask clarifying questions" [shape=box];
    "Propose 2-3 approaches" [shape=box];
    "Present design sections" [shape=box];
    "User approves design?" [shape=diamond];
    "Write design doc" [shape=box];
    "Spec self-review\n(fix inline)" [shape=box];
    "User approves written spec?" [shape=diamond];
    "Approved written-design handoff" [shape=doublecircle];
    "Hidden complexity? Upgrade path" [shape=box];

    "Classify: spike / bounded / architectural" -> "Present question + probe plan" [label="spike"];
    "Classify: spike / bounded / architectural" -> "Ask clarifying questions (bounded)" [label="bounded"];
    "Classify: spike / bounded / architectural" -> "Explore project context" [label="architectural"];
    "Present question + probe plan" -> "User approves?";
    "Ask clarifying questions (bounded)" -> "Present short design in chat";
    "Present short design in chat" -> "User approves?";
    "User approves?" -> "Investigate; report recommendation" [label="spike: yes"];
    "User approves?" -> "Approved short-design handoff" [label="bounded: yes"];
    "Hidden complexity? Upgrade path" -> "Classify: spike / bounded / architectural";
    "Explore project context" -> "Ask clarifying questions";
    "Ask clarifying questions" -> "Propose 2-3 approaches";
    "Propose 2-3 approaches" -> "Present design sections";
    "Present design sections" -> "User approves design?";
    "User approves design?" -> "Present design sections" [label="no, revise"];
    "User approves design?" -> "Write design doc" [label="yes"];
    "Write design doc" -> "Spec self-review\n(fix inline)";
    "Spec self-review\n(fix inline)" -> "User approves written spec?";
    "User approves written spec?" -> "Write design doc" [label="changes requested"];
    "User approves written spec?" -> "Approved written-design handoff" [label="approved"];
}
```

**Terminal states are path-specific.** A spike ends with a reported recommendation, a bounded task ends with an approved short-design handoff, and an architectural task ends with an approved written-design handoff. Do not silently cross any of these boundaries into implementation.

## The Process

The subsections below serve the bounded and architectural paths; a spike stops after its approved probe and reported recommendation. Sections from **Exploring Approaches** onward apply at architectural depth. For bounded work, context, the necessary questions, and a short in-chat design are the complete design process.

### Understanding the Idea

- Check the current project state first: relevant files, documentation, and recent commits when available.
- Before asking detailed questions, assess scope. If the request describes multiple independent subsystems—for example, chat, file storage, billing, and analytics—flag this immediately rather than refining an oversized project as one design.
- If the project is too large for a single specification, help decompose it into subprojects: identify the independent pieces, their relationships, and a sensible order. Then brainstorm the first subproject through the normal design flow.
- For appropriately scoped projects, ask one question per message.
- Prefer multiple-choice questions when useful, while allowing open-ended answers when discovery matters more.
- Focus on purpose, users, constraints, non-goals, and measurable success criteria.

### Exploring Approaches

- Propose 2–3 genuinely different approaches with trade-offs.
- Lead with your recommended option and explain the reasoning.
- Keep options concrete enough that the user can make a meaningful decision.
- Apply YAGNI aggressively: remove capabilities that are not needed for the stated outcome.

### Presenting the Design

- Once you believe you understand the goal, present the design in sections.
- Scale each section to its complexity: a few sentences for a straightforward part, up to roughly 200–300 words for a nuanced part.
- Ask after each section whether it looks right so far.
- Cover the relevant dimensions: architecture, components, interfaces, data flow, state, errors, security, observability, migration, and testing. Omit dimensions that truly do not apply.
- Be ready to return to discovery when something is unclear or the user's feedback changes an earlier assumption.

### Designing for Isolation and Clarity

- Break the system into units with one clear purpose, explicit interfaces, and independently testable behavior.
- For each unit, be able to answer: What does it do? How is it used? What does it depend on?
- A consumer should understand a unit without reading its internals, and internal changes should not break consumers unless the interface changes.
- Treat oversized files or tangled responsibilities as signals that boundaries may need improvement, but do not propose unrelated refactoring.

### Working in Existing Codebases

- Explore the current structure before proposing changes and follow established project patterns unless there is a concrete reason not to.
- Include targeted cleanup when an existing problem directly blocks or weakens the proposed work.
- Keep the design focused on the user's goal.

## After the Design (architectural path)

### Documentation

- Write the validated design to `docs/specs/YYYY-MM-DD-<topic>-design.md` by default.
- Respect user or repository conventions that specify another location or naming scheme.
- Commit the design document when working in a Git repository and the user's workflow permits commits. Otherwise, clearly state where it was written and leave the working tree intact.

### Specification Self-Review

Review the written specification with fresh eyes:

1. **Placeholder scan:** Remove `TBD`, `TODO`, incomplete sections, and vague requirements.
2. **Internal consistency:** Resolve contradictions and make sure the architecture matches the described behavior.
3. **Scope check:** Confirm it is focused enough for one implementation effort; decompose it if not.
4. **Ambiguity check:** Resolve requirements that could reasonably be implemented in two incompatible ways.
5. **YAGNI check:** Remove unrequested features and speculative abstractions.
6. **Verification check:** Ensure success criteria and the testing strategy are concrete enough to validate the result.

Fix issues inline before asking the user to review the document. When subagent support is available, `spec-document-reviewer-prompt.md` may be used for an additional focused review, but it is optional.

### User Review Gate

After self-review, ask the user to review the written specification before proceeding:

> "Spec written to `<path>`. Please review it and let me know what you want changed before we move on to planning or implementation."

Wait for the user's response. If they request changes, revise the document, repeat the self-review, and ask again. The brainstorming workflow ends only when the written specification is approved.

## Key Principles

- **One question at a time** — do not overwhelm the user.
- **Multiple choice when useful** — make decisions easier without forcing artificial options.
- **YAGNI ruthlessly** — remove unnecessary features from every design.
- **Explore alternatives** — compare 2–3 viable approaches before settling.
- **Incremental validation** — validate each design section before moving on.
- **Evidence over assumptions** — inspect the project and make uncertainties explicit.
- **Stay flexible** — revisit earlier decisions when new information changes the design.

## Visual Companion

A browser-based companion is included for showing mockups, diagrams, and visual options during brainstorming. It is a tool, not a mode. Accepting it means it is available for questions that benefit from visual treatment; it does not mean every question goes through the browser.

**Offer it just in time:** Do NOT offer it upfront. Wait until a question would genuinely be clearer shown than told—a real mockup, layout, diagram, or spatial comparison. The first time that happens, send only this offer in its own message:

> "This next part might be easier if I show you. I can put together mockups, diagrams, and comparisons in a browser tab as we go. Want me to open it?"

Wait for the user's response. If they accept, read `visual-companion.md`, then start `scripts/start-server.sh` with `--open`. If they decline, continue text-only and do not offer again unless they later raise it.

For every subsequent question, decide whether seeing it would be more useful than reading it:

- **Use the browser** for mockups, wireframes, layout comparisons, architecture diagrams, visual design directions, and spatial relationships.
- **Use the terminal** for requirements, conceptual choices, trade-off discussions, scope decisions, and technical questions best answered in words.

A question about a UI topic is not automatically visual. "What does personality mean in this context?" is conceptual; "Which wizard layout works better?" is visual.

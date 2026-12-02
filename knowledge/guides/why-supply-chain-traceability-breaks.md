# Why Supply-Chain Traceability Breaks

Source: https://activatedigital.ai/knowledge/guides/why-supply-chain-traceability-breaks
Last verified: 10 September 2026
Summary: Diagnose supply-chain traceability failures by identity, scope, transformation, semantics, version, evidence, access or conflict before choosing the repair.

## In 60 seconds

The fastest way to repair a broken traceability chain is to classify the failure before changing the system.

- There are eight failure classes: identity, scope, transformation, semantic, version, evidence, access and conflict.
- Do not resolve a conflict until you have proved it is a conflict. Many disappear once records are shown to describe different variants, batches, facilities, dates or methods.
- EPCIS can record that an event occurred. It does not independently prove every physical or commercial assertion carried by that event.
- This is an operational diagnostic, not a universal legal taxonomy. It is not a claim about how often each failure occurs.
- A clean traceability chain does not prove every product fact is true or that a legal due-diligence process has been completed.
Traceability chains rarely fail for one generic reason called “missing data”. They usually fail at a join: the wrong object, the wrong scope, a lost transformation, incompatible meaning, a stale version, weak evidence, blocked access or two genuinely conflicting values.

Ask eight questions in order: **Are we referring to the same object? Is the fact at the same scope? Did a split, merge or transformation break lineage? Do the fields mean the same thing? Is one record stale? Is there evidence for the assertion? Can the right party access it? Or do two valid sources genuinely disagree?**

Those are different problems. Treating all eight as a data-quality issue usually creates more reconciliation work and can hide the real break.

This is an operational diagnostic, not a universal legal taxonomy and not a claim about how often each failure occurs. For the terms themselves, see [mapping, traceability and chain of custody compared](https://activatedigital.ai/knowledge/guides/supply-chain-mapping-traceability-chain-of-custody).

## The eight failure classes

| Failure | What it looks like | First check | Right repair |
|---|---|---|---|
| **Identity** | Records cannot be joined reliably to the same product, lot, serialised item, facility or party | Compare identifiers and the object each identifier actually names | Repair the identity join or choose the correct operational granularity |
| **Scope** | Two plausible values disagree because one is model-level, another batch-level or they refer to different sites, dates or processes | Compare subject, granularity, facility, time period and method boundary | Keep the scopes separate or transform them only under an explicit rule |
| **Transformation** | Input lineage disappears after cutting, blending, assembly, repacking, splitting or merging | Look for a parent-child or input-output relationship across the change | Restore explicit transformation lineage rather than copying attributes silently |
| **Semantic** | Two systems exchange a field successfully but mean different things by it | Compare definition, unit, method, vocabulary and business context | Map semantics explicitly or reject the join |
| **Version** | The right fact is attached to the wrong revision or an obsolete evidence object | Compare effective dates, revision identifiers and supersession state | Bind the current value to the correct version and retain the history |
| **Evidence** | A value exists but its basis, issuer or supporting document is missing or too weak for the decision | Ask what supports the assertion and at what scope | Reconnect or re-establish the evidence, without inventing a value |
| **Access** | The evidence exists but the receiver cannot retrieve, verify or use it | Check permissions, confidentiality rules, expiry and technical availability | Repair the authorised handoff rather than duplicating the fact elsewhere |
| **Conflict** | Two sources support different values for what appears to be the same fact and scope | First eliminate identity, scope, semantic and version mismatches | Escalate to a governed conflict-resolution process |

The rule: **do not resolve a conflict until you have proved it is a conflict**. Many “conflicts” disappear once the two records are shown to describe different variants, batches, facilities, dates or methods.

## 1. Start with identity, because every later test depends on it

A traceability record is only useful if the identifiers bind it to the intended object. A model number, SKU, GTIN, lot number, serial number, logistics identifier and facility identifier can all be legitimate references, but they are not interchangeable.

A common failure pattern is a technically valid join to the wrong level. A batch certificate may be attached to every item in a product family. A retailer SKU may be treated as if it were a manufacturer model identifier. A serialised lifecycle event may be joined only to the model and lose the individual unit.

If the failure is about **which level of identity the use case needs**, move to the specialist guide on [lot, serial and item operational identity](https://activatedigital.ai/knowledge/product-data/lot-serial-item-operational-identity). This page diagnoses the failure; it does not redesign the identity architecture. You can [check where your own product data breaks](https://activatedigital.ai/dpp-readiness-checker), one product at a time.

## 2. Separate scope failures from value failures

Two records can contain different values and both be correct.

Suppose one source states a product weight for the packaged sellable unit and another states net product weight. Or one environmental value describes a factory average while another is specific to one production batch. The visible values disagree, but the underlying problem is scope.

Before choosing a winner, compare:

- the exact subject of the assertion
- model, variant, batch, item or consignment level
- facility or geography
- measurement or reporting period
- unit and method
- effective date and revision.
If those dimensions differ, preserve the distinction. Do not collapse them merely because the field labels look compatible.

## 3. Treat transformation as a lineage event, not an attribute copy

Traceability becomes harder when a material or product changes identity.

Cutting, splitting, blending, refining, assembly, repacking and other transformations can create new output objects from one or more inputs. The critical question is no longer just “what is this?” but “which inputs contributed to this output, under what transformation and at what scope?”

GS1 EPCIS includes transformation events as one technical way to relate inputs and outputs. NIST’s manufacturing traceability meta-framework likewise focuses on linking provenance records across disparate systems. Those are technical capabilities, not proof that every supply chain implements complete event-level lineage.

When the failure occurs specifically after split, merge or transformation, the next job belongs with [material lineage after cutting, splitting and transformation](https://activatedigital.ai/knowledge/product-data/material-lineage-after-cutting-splitting-transformation). The repair should preserve the parent-child relationship rather than silently inheriting every upstream attribute.

## 4. A successful data transfer can still be a semantic failure

Moving a value from system A to system B proves very little about whether the two systems mean the same thing.

“Origin”, “batch”, “recycled content”, “manufacturer” and even “weight” can carry different definitions depending on the business process, regulation, method or system. Units can match while boundaries differ. Codes can look similar while referring to different controlled vocabularies.

If the join works technically but the meaning does not, use the semantic owner on [why product data does not map cleanly between systems](https://activatedigital.ai/knowledge/guides/what-does-not-map). Do not solve a semantic mismatch by adding another copy of the field.

## 5. Version failures are often invisible

A traceability chain can remain fully connected and still be wrong because one node is stale.

The product may have changed formulation, supplier, factory, bill of materials or technical documentation while the downstream record still points to the previous revision. A certificate may have expired or been superseded. An event history may be correct for an earlier version but not for the object now being assessed.

The repair is explicit version control: identify what changed, when it became effective, which objects it applies to and which previous assertion it supersedes. Keep history where it matters instead of overwriting the record without context.

## 6. Distinguish a fact from the evidence that supports it

A value in a database is not automatically evidence for the value.

Evidence may be a test report, certificate, declaration, production record, controlled specification, transaction record or another source appropriate to the claim. The questions are who issued it, what it supports, which object or scope it applies to, which version is current and whether the receiver can verify it.

EPCIS can record that an event occurred in an event system. It does not independently prove every physical or commercial assertion carried by that event. The same principle applies to a DPP or any other machine-readable record: representation and evidence are related, but they are not the same layer.

Whether a DPP itself requires complete end-to-end event traceability is a separate legal and architectural question, covered by [the DPP supply-chain traceability guide](https://activatedigital.ai/knowledge/regulation/dpp-supply-chain-traceability).

## 7. Access failure is not evidence failure

Sometimes the evidence is good and the join is correct, but the authorised receiver cannot get to it.

The blockage may be contractual confidentiality, role-based access, an expired link, an unavailable API, a credential-status problem or a supplier system that cannot expose the evidence downstream. Recreating the fact in another spreadsheet may appear to solve the problem, but it creates a new provenance and version-control risk.

The repair is to make the evidence retrievable under the appropriate access conditions and keep the reference bound to the same product scope and version.

## 8. Resolve real conflicts only after the false ones are removed

A genuine conflict remains after identity, scope, semantics and version have been aligned.

At that point, two credible sources may support incompatible values for the same assertion. The answer is not to average them, silently pick the newest-looking number or preserve whichever source arrived first. The conflict needs a governed decision based on source authority, evidence quality, applicability and change history.

For that specialist process, use [how to resolve conflicting product values](https://activatedigital.ai/knowledge/evidence/conflicting-values).

## A practical decision tree

When a chain breaks, use this order:

- **Identity:** Can both records be bound to the same intended object?
- **Scope:** Do they describe the same granularity, site, period and method boundary?
- **Transformation:** Did the object split, merge or change identity between the two points?
- **Semantics:** Do the field definitions, units and controlled vocabularies mean the same thing?
- **Version:** Are both records current for the same revision and effective period?
- **Evidence:** Is the assertion supported by an evidence object appropriate to the decision?
- **Access:** Can the authorised receiver retrieve and verify that evidence?
- **Conflict:** After all seven checks, do credible sources still disagree?
That sequence prevents a team from escalating every mismatch as a source conflict when the real problem is a broken join.

## What this diagnostic does not prove

A clean traceability chain does not prove that every underlying product fact is true. It does not prove that every supplier acted responsibly. It does not prove that a particular legal due-diligence process has been completed. It shows that the relevant identities, relationships, assertions, events and evidence can be connected with fewer unresolved breaks.

No single architecture is required across all supply chains. OECD’s 2026 critical-minerals work describes partial and heterogeneous traceability in practice, while NIST’s 2026 framework is explicitly designed to connect data across disparate ecosystems rather than require one central repository.

## What would change this page

This diagnostic should be reviewed if a widely adopted cross-sector diagnostic standard supersedes these categories, if major traceability standards materially change their identity/event models or if product-specific DPP rules establish a materially different mandatory failure-handling architecture.

## Sources

- [OECD, (9 September 2026)](https://www.oecd.org/en/publications/enhancing-resilience-through-traceability_a898687d-en.html)
- [NIST IR 8536, (final, September 2026)](https://csrc.nist.gov/pubs/ir/8536/final)
- [GS1, EPCIS / CBV 2.0.1](https://ref.gs1.org/standards/epcis/artefacts)
- [GS1, Global Traceability Standard](https://ref.gs1.org/standards/global-traceability/)

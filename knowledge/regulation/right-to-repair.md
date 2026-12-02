# EU Right to Repair Directive: What Businesses Need to Do After 31 July 2026

Source: https://activatedigital.ai/knowledge/regulation/right-to-repair
Last verified: 3 September 2026
Summary: The Right to Repair transposition deadline has passed. See which products are covered, what businesses must do and why national implementation still matters.

## In 60 seconds

The EU Right to Repair Directive has moved past the “future law” stage. **Directive (EU) 2024/1799 required Member States to transpose it by [31 July 2026](https://activatedigital.ai/knowledge/data) and to apply their measures from the same date.** The EU-level repair obligation is not a blanket duty to repair every consumer product.

- Directive (EU) 2024/1799, in force. Member States had to transpose it by **31 July 2026** and apply their measures from the same date.
- National implementation has to be checked Member State by Member State. The EU-level duty is not a blanket duty to repair every consumer product.
- Scope is goods covered by repairability requirements in the Union acts listed in Annex II.
- Annex II can move. Commission Delegated Directive (EU) 2026/74 added domestic local space heaters.
It applies to goods for which Union law already lays down repairability requirements and which are listed in Annex II, with the list capable of changing. Businesses need two answers: whether the product is in the covered repairability universe and what the national implementing law says in the Member State concerned. EUR-Lex's national-transposition collection already shows uneven notification across Member States, so “the EU deadline passed” is not a substitute for the country check.

## Legal status

| Question | Current answer |
|---|---|
| Instrument | Directive (EU) 2024/1799 on common rules promoting the repair of goods |
| EU status | **IN FORCE** |
| Transposition deadline | **31 July 2026** |
| Member States apply measures | **31 July 2026** |
| Implementation reality | **TRANSPOSITION / NATIONAL IMPLEMENTATION** must be checked by Member State |
| Product scope | Goods covered by repairability requirements in Union acts listed in Annex II |
| Scope can move | Yes. Annex II can be updated; Commission Delegated Directive (EU) 2026/74 added domestic local space heaters |

Primary law: [Directive (EU) 2024/1799](https://eur-lex.europa.eu/eli/dir/2024/1799/oj). Current national notifications: [EUR-Lex national transposition collection](https://eur-lex.europa.eu/legal-content/EN/NIM/?uri=CELEX:32024L1799).

## Start with product scope, not a generic repair policy

The Directive's central post-sale repair obligation is tied to products for which Union legislation establishes repairability requirements and which are referenced in Annex II.

That currently reaches categories through the underlying Union acts such as certain household washing machines and washer-dryers, dishwashers, refrigerating appliances, electronic displays, vacuum cleaners, servers and data-storage products, mobile and cordless phones and slate tablets, household tumble dryers and other listed categories. Annex II has already been amended in 2026 to add domestic local space heaters.

Don't memorise a static list. Build a scope test that reads the current Annex II and the underlying product act.

A clothing brand does not become subject to the manufacturer repair obligation merely because “right to repair” is now live. A phone manufacturer may.

## What the repair obligation means for a covered product

For covered goods, Article 5 requires the manufacturer to repair at the consumer's request where the conditions in the relevant Union product act are met. Repair can be free or for a reasonable price and must happen within a reasonable time. The manufacturer can subcontract the repair.

The Directive also prevents a manufacturer from refusing repair for the sole reason that a previous repair was carried out by another repairer or person.

Where the manufacturer is established outside the Union, the directive has a responsibility chain that can move the obligation to an authorised representative, importer or, in defined circumstances, distributor. That role test should be read against the current national implementation rather than copied from a generic DPP role model.

This is one reason [Who Carries the Digital Product Passport Obligation?](https://activatedigital.ai/knowledge/regulation/who-carries-the-obligation) must not be reused as a universal “who is responsible under EU product law” table. Different regimes define their own actors.

## What businesses should do

| Action | What it means in practice |
|---|---|
| **DO NOW** | Classify products against the current Annex II and the underlying Union repairability acts. |
| **DO NOW** | For covered products, map manufacturer, authorised representative, importer and distributor roles in each selling model. |
| **DO NOW** | Check the national implementing law in each Member State where the repair duty is relevant. |
| **DO NOW** | Make repair-service information easy to find and ensure the operational team can honour the applicable terms. |
| **PREPARE** | Connect model identifiers, spare-part references, repair documentation, service routes and repair-history evidence. |
| **WATCH** | Annex II amendments, national implementing measures and Commission repair-platform implementation. |
| **DO NOT HARD-CODE** | “Right to Repair applies to every product sold to consumers.” The product-scope test is narrower. |

## The European Repair Information Form is not a universal mandatory form

The Directive introduces a European Repair Information Form that a repairer **may** provide to the consumer. Where it is used, it standardises information such as the repairer, the good, the defect, price or calculation method and expected time.

That is useful, but it should not be turned into a statement that every repair must begin with this form. The Directive's structure distinguishes the optional form from the manufacturer repair obligation.

## Product data that becomes operational

Right to Repair turns several ordinary product facts into service infrastructure:

- model and product identifier;
- repairability scope/category;
- responsible legal entity;
- spare-part identifiers and availability;
- repair instructions and access conditions;
- service contact details;
- price and lead-time logic;
- repair request and outcome;
- national market and applicable implementation.
Those facts may already exist in product, service, ERP and support systems. The job is to govern their ownership rather than duplicate them into a separate “repair database”. Use [Which System Should Own Each Product Fact?](https://activatedigital.ai/knowledge/product-data/which-system-owns-each-fact) for the architecture layer.

## Repair choice can move the legal guarantee, so record the state

One consequence of that list is easy to miss when the facts are wired into a service system. Under Directive (EU) 2024/1799, choosing repair rather than replacement can change the guarantee position that applies afterwards, so the legal state of a product isn't fixed at sale. It moves when a repair decision is taken.

Two things follow for anything that orchestrates repair automatically.

**Snapshot the jurisdiction and the effective date with the decision.** The rule that applied when the repair was chosen is the rule that governs what happens next. A system that stores only the current rule cannot answer a question about a repair made eighteen months ago, and the sale-of-goods baseline in Directive (EU) 2019/771 is transposed nationally, so the applicable position varies by market as well as by date.

**Do not collapse a statutory right into a commercial warranty flag.** They are different objects with different durations, different remedies and different parties owing them. A single boolean covering both is the failure mode: it produces a system that can tell you a product is *in warranty* and cannot tell you what the buyer is actually entitled to.

How one product identity can carry that across warranty, repair and returns without flattening it is [a separate operational question](https://activatedigital.ai/knowledge/guides/product-identity-warranty-repair-returns-orchestration).

## What this does not mean

**It is not a universal EU repairability score.** The Directive is about common repair rules and obligations. Product-specific ecodesign measures and other acts still determine many technical repairability requirements.

**It is not direct proof that every Member State implemented perfectly by 31 July 2026.** EUR-Lex's national-measures collection is updated weekly and explicitly says Member States are responsible for the information they notify; Commission verification of completeness and correctness is separate.

**It is not a DPP rule.** A future product passport may carry or link repair information for some categories, but the repair duty has its own legal basis and its own role/scope test.

## What would change this page

Recheck when:

- Annex II is amended again;
- a Member State publishes or materially amends its implementing law;
- Commission guidance changes the practical interpretation;
- the EU repair platform reaches a new implementation stage;
- product-specific ecodesign legislation changes the repairability requirements that bring a product into scope.
Track wider current changes on the [EU Product Regulation Action Radar](https://activatedigital.ai/knowledge/regulation/what-applies-today).

## Keep exploring

**Next question:** does another current EU rule change what you must publish, register or evidence for this product?

- [CompareNext questionEU Product Regulation Action Radar→](https://activatedigital.ai/knowledge/regulation/what-applies-today)
- [Another angleNext questionWhich System Should Own Each Product Fact?→](https://activatedigital.ai/knowledge/product-data/which-system-owns-each-fact)
- [Evidence behind thisNext questionPassport Evidence: How We Know, and What a Blank Means→](https://activatedigital.ai/knowledge/evidence)

## Related

- [What Repair Information Can a Digital Product Passport Actually Provide?](https://activatedigital.ai/knowledge/evidence/repairers): how that operational repair data differs from DPP access

## Primary sources

- [Directive (EU) 2024/1799](https://eur-lex.europa.eu/eli/dir/2024/1799/oj) EU law
- [National transposition measures for Directive (EU) 2024/1799](https://eur-lex.europa.eu/legal-content/EN/NIM/?uri=CELEX:32024L1799)
- [Commission Delegated Directive (EU) 2026/74](https://eur-lex.europa.eu/eli/dir_del/2026/74/oj) Delegated or implementing act

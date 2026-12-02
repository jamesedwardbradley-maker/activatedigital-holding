# How Do You Prepare a Battery Passport for February 2027 While Rules Move?

Source: https://activatedigital.ai/knowledge/digital-product-passport/batteries/2027-readiness
Last verified: 7 November 2026
Summary: A dated September 2026 guide to Battery Passport readiness for 18 February 2027: what is fixed, what can be tested now and what should remain configurable.

## In 60 seconds

Prepare for **18 February 2027** by identifying your in-scope products, assigning the responsible operator, connecting model and individual-battery records to their evidence, then testing the passport and Registry workflows separately. Article 77 applies to light means of transport (LMT) batteries, industrial batteries with a capacity greater than 2 kWh and electric vehicle (EV) batteries placed on the EU market or put into service within the Regulation's scope.1

- Confirm category, capacity where relevant, market timing and responsibility.
- Establish the product, model, item and operator identities.
- Map applicable information to its source, owner, access rule and update trigger.
Build a traceable record for each covered battery, establish who is responsible for it and test the data, access and registration processes separately. This guide sets out what an operator can prepare now, what the October sources establish and which dependencies need a controlled follow-up.

The practical order is:

- Confirm category, capacity where relevant, market timing and responsibility.
- Establish the product, model, item and operator identities.
- Map applicable information to its source, owner, access rule and update trigger.
- Resolve and review the evidence, keeping unknown, not applicable and not yet due distinct.
- Test Registry onboarding and available registration behaviour separately from the passport schema and Lifecycle API.
- Retain results, fix failures and assign owners to unresolved dependencies.
**Source position: 28 October 2026.** The passport date is adopted law. Commission guidance v3.2, dated 19 October, explains data applicability. BatteryPass-Ready's 16 October release uses schema v2.0.1 for industry testing. Neither changes the statutory start.1910

The EU DPP Registry has been operational since 20 July 2026. However, the September user guide still available from the Commission warns that successful battery registrations depend on an unfinished semantic catalogue. Prepare and test the available processes, but confirm the current battery-registration capability before promising a completed production registration.1112

For the field-by-field decision, use [which of the 71 Battery Passport data points apply](https://activatedigital.ai/knowledge/digital-product-passport/batteries/71-data-points). Then follow the process below to turn that decision into a working passport and maintenance process.

## What is already fixed?

Article 77(1) sets the passport start and covered categories. An industrial battery must have capacity **greater than 2 kWh** to fall within that passport category; the same capacity threshold is not attached to the EV or LMT categories. The scope decision concerns batteries placed on the market or put into service, not a blanket requirement to create passports for every battery already in use.1

The law also requires model and individual-battery information, accurate and current records, differentiated access, interoperable data and lifecycle continuity. Article 77(4) makes the economic operator placing the battery on the market responsible for the passport information. Written authorisation can assign practical work to another operator without removing that responsibility.111

If your organisation has not yet established the category, transaction or responsible party, resolve that first using [Battery Digital Product Passport requirements](https://activatedigital.ai/knowledge/digital-product-passport/batteries).

## What changed during 2026

The legal framework, official guidance and technical test resources have moved at different speeds. The following is the source position checked on 28 October 2026.

| Development | Dated status | Consequence for preparation |
|---|---|---|
| EU DPP Registry | Operational from 20 July 2026; Implementing Regulation (EU) 2026/1778 is adopted | Prepare verification and Registry integration. Operational service status does not establish that every product-specific registration can complete. |
| Registry user guide | September edition; retrieved cover says 16 September 2026, v1.03 | Follow the documented onboarding process and its battery-registration limitation. Recheck the current service before production submission. |
| Six horizontal DPP standards | Cited by Implementing Decision (EU) 2026/1736 in July | Map the relevant technical requirements to the system and its interfaces. |
| Commission battery guidance | Inspected v3.2, 19 October 2026 | Update the applicability mapping with edition-controlled point references. |
| BatteryPass-Ready longlist and model | V2.0 release, 27 August 2026 | Use as versioned implementation resources. |
| BatteryPass-Ready test environment | 16 October release introduces schema v2.0.1 and profile-dependent tests | Pin the profile, system role, schema and API behaviour for each run. |
| Restricted-access implementing act | Draft published 19 October 2026; feedback open until 16 November; not adopted as of 28 October. [Commission consultation and draft (19 October 2026)](https://ec.europa.eu/info/law/better-regulation/have-your-say/initiatives/16473-Commission-Implementing-Regulation-on-access-rights-to-certain-parts-of-the-battery-passport_en). | Keep actor, purpose and permission rules configurable until final adoption. |
| Remaining two horizontal DPP standards | Commission portal now gives November 2026 as indicative timing for a decision | Monitor the actual publication; do not treat the roadmap date as an adopted requirement. |

Sources: adopted acts, Commission documentation and programme releases.24569101112

## The implementation stack has four different authorities

### 1. Regulation and adopted Commission acts

The Batteries Regulation and applicable adopted acts control the legal duties. The Registry implementing regulation belongs here. Record the provision, category, application date and any condition, rather than a document title alone.15

### 2. Cited technical standards

The July standards decision gives a formal reference point for horizontal DPP capabilities. Standards support implementation of areas such as identifiers, carriers, data exchange, storage and interfaces. Their role must be read within the applicable legal framework; they do not replace the product-specific information requirements.4

### 3. Commission guidance

The October guidance and the Battery Passport FAQ explain applicability and practical questions. They are valuable implementation material, but they do not amend the law. Keep the guidance edition alongside the underlying legal reference.3911

### 4. Programme models and test resources

BatteryPass-Ready provides a longlist, data model, technical user stories and a test environment. The longlist can include technical and recommended attributes beyond an individual statutory data-point list. Its profile and validation requirements are versioned industry resources.6810

ActivateDigital's own source resolution sits in a separate evidence layer. It can help establish a value and expose gaps, but an engine-generated candidate is not an operator-certified declaration, a test-profile pass or a Registry receipt. Keep those outcomes distinct throughout the project.

## Which data obligations start later?

The Commission FAQ says carbon-footprint, recycled-content and due-diligence information is not required in the passport at the February 2027 start. The underlying obligations retain their separate application rules. Prepare the evidence pathways now, then apply each rule to the batteries and operators it actually covers.11

**Carbon footprint.** Article 7 distinguishes declarations from performance-class labels and maximum thresholds. For declarations, the category dates are subject to the specified interval after the relevant delegated and implementing measures enter into force, whichever date is latest.1

| Declaration category | Article 7(1) calendar date | Additional timing dependency |
|---|---|---|
| EV batteries | 18 February 2025 | 12 months after the relevant acts enter into force, if later |
| Rechargeable industrial batteries greater than 2 kWh, except exclusively external storage | 18 February 2026 | 18 months after the relevant acts enter into force, if later |
| LMT batteries | 18 August 2028 | 18 months after the relevant acts enter into force, if later |
| Rechargeable industrial batteries greater than 2 kWh with external storage | 18 August 2030 | 18 months after the relevant acts enter into force, if later |

These calendar dates alone are not a completed commencement calculation. The declaration and label have separate provisions, and a published guidance format is not an implementing act. Confirm the relevant measures and the later-of calculation for the category before setting a production deadline.

**Recycled content.** Article 8(1) places the relevant documentation requirement for covered EV and industrial batteries greater than 2 kWh, excluding exclusively external storage, at the later of **18 August 2028** and **24 months after the relevant delegated act enters into force**. The paragraph also covers SLI batteries, although SLI batteries are outside Article 77's passport categories. Its extension to LMT batteries is **18 August 2033**. Material-content conditions apply. Reporting and later minimum recycled-content targets are separate requirements.1

**Battery due diligence.** Regulation (EU) 2025/1561 moved the Article 48(1) application date to **18 August 2027**. Check the Chapter VII scope, exemptions and relevant materials before deciding that an operator must comply. Annex XIII point 1(d) refers to the public due-diligence report under Article 52(3), rather than every confidential supply-chain record.113

For the project plan, keep a later-data register with the legal provision, affected category, evidence owner, commencement dependency and review date. Do not mark a later requirement as permanently not applicable or treat its absence as a failed February passport build.

## What you can implement now

Start with one representative battery in each materially different category or subcategory. A real product and a named owner make missing decisions visible much sooner than an empty universal template.

### Confirm the responsible operator and authorisations

Record who places the finished battery on the EU market or puts it into service, who creates the passport, who approves its information and who will maintain it. A component supplier is not automatically the passport-responsible operator for the finished battery. The Commission FAQ gives a useful distinction: supplying an already complete battery to a vehicle manufacturer differs from supplying components that the vehicle manufacturer completes into the battery.11

Keep written authorisations with their permitted actions. Passport creation and updating under Article 77(4) are distinct from Registry access and registration permissions under the Registry rules. Name the people responsible for credentials, renewal and changes of legal representative.15

### Establish battery and passport identity

Define the relationships between model, batch where relevant and individual battery before attaching values. A model specification can support many units; a measured state of health belongs to the identified unit at a stated time.

Keep these identifiers distinguishable:

| Identifier or reference | What it identifies |
|---|---|
| Model, batch and item identifiers | The product objects to which information applies |
| Unique product identifier | The identified product and its resolution relationship in the DPP framework |
| Digital product passport ID | The passport record, including version behaviour where the technical implementation uses it |
| Economic-operator identifier | The responsible or participating operator in the relevant system |
| Registry unique registration identifier | The central registration result returned on successful registration |
| Submission correlation ID | A request to track, including one still processing or rejected |

Do not use a correlation ID as proof of successful registration. Do not substitute the operator's trading name for a verified system identifier. A QR carrier should resolve into this architecture; it should not become the only record of identity.512

### Govern the data before publishing it

Create an evidence inventory across enterprise resource planning (ERP) or product lifecycle management (PLM) systems, supplier records, bills of materials, test reports, declarations, manufacturing records and battery management system (BMS) or service records. A small operator can begin with a controlled register and named owners; the requirement is to govern the facts, not to buy a particular enterprise system.

For each relevant information item, record its applicability, legal/guidance reference, model or item level, source owner, evidence location, unit, access basis and update trigger. The [battery data-origins guide](https://activatedigital.ai/knowledge/digital-product-passport/batteries/data-origins) provides the deeper source map.

Then review values through a visible sequence: candidate, supported, reconciled or derived where appropriate, operator-reviewed and ready for the intended use. Keep unresolved conflicts and missing evidence visible. Record not applicable and not yet due separately from those evidence states.

Source resolution can extract a rated value from a matching manufacturer document, reconcile contradictory units or derive a result from supported inputs. It cannot authorise the operator's declaration or observe a future event. Manufacturing month and year should stay at that precision unless a source establishes the day. A schema error is a reason to inspect the mapping, not to invent a date.

### Implement Registry integration

Prepare organisation enrolment and identity verification using the current official guidance. EU Login authenticates a user; organisation verification establishes the economic operator's status. The Registry implementing regulation sets permitted verification means, while the September guide describes the available declaration and qualified-signature/seal workflow.512

The downloaded guide's printed pages **48 and 54** warn that successful battery registration was not yet available because the semantic catalogue or content was under development. That is a dated service limitation, not a postponement of Article 77 and not evidence that operator identity cannot be established. Confirm the current catalogue and service status before expecting a successful submission.12

The Registry records identifiers and registration information. The operator or its service provider hosts the full passport content. Prepare a resolvable product identifier, the required registration information, error handling and a place to retain the actual outcome. A document uploaded to your own platform is not thereby registered with the Commission.512

Use [Registry enrolment guidance](https://activatedigital.ai/knowledge/regulation/enrolling-in-the-registry) for the organisation step and [how to register a DPP in the EU Registry](https://activatedigital.ai/knowledge/regulation/how-to-register-a-dpp-eu-registry) for the registration process. Recheck those steps against the current official guide when the battery submission path becomes available to you.

### Implement version and lifecycle handling

Define how a correction, updated measurement, change of status and transfer of responsibility affect the record. Preserve earlier values and their evidence rather than overwriting the history needed to explain them.

Article 77(7) requires a new passport, linked to the original passport or passports, after preparation for re-use, preparation for repurposing, repurposing or remanufacturing. Ordinary repair and simple reuse should not be casually treated as the same event. The [battery second-life guide](https://activatedigital.ai/knowledge/digital-product-passport/batteries/second-life) explains the detailed legal distinctions.1

Plan who will supply individual-battery updates, how information reaches the passport and how the responsible operator reviews failures or gaps. Include continuity and recovery arrangements if a provider or operator stops supporting the record, consistent with Article 78.1

### Keep evidence with the value

Retain the source, responsible owner, identity, unit, effective date, last update and supporting record. Derived values also need their method and inputs. Observations need their measurement time and originating battery or service event.

For a representative product, trace at least one fact from source to passport, one restricted record to an authorised read and one correction through its retained history. These are practical acceptance checks: they show whether the team's design works on its own evidence.

## What should exist at the start of life?

Separate initial status and applicable performance/durability values from information that can arise only through use. Mark a starting specification as rated, declared, measured or modelled as appropriate. Do not describe a calculated starting condition as an in-service observation.

For example, an unused stationary battery can have a manufacturer-supported rated capacity and an original status. It does not yet have a history of operating temperatures or charging events. Once use begins, the process needs an identified source and update method for the relevant history.

BMS conditions are field-specific. In the October guidance, industrial performance points 51–60 concern rechargeable batteries with further qualifications, while industrial health points 62–66 concern stationary storage systems with a BMS. Do not extend the latter condition to every lifecycle value. The FAQ expressly distinguishes the treatment of state of health from the use information in Annex XIII point 4(d).911

A practical update policy should distinguish material changes, service events and use histories. The FAQ describes updates around status changes and does not demand a universal real-time feed. This is guidance for designing a proportionate process, not a reason to discard applicable information.11

## What should stay configurable

Keep the decisions that depend on a changing source separate from the underlying evidence. A new policy should not require reconstructing the source record.

### Access and authorisation policy

Article 77 establishes differentiated access. The Commission FAQ checked on 28 October still describes the detailed restricted-access act as being developed. Keep actor qualification, role-to-field rules, permitted actions, credential mapping and policy versions reviewable.111

Build and test access controls now, using an explicit provisional test policy where a detail remains unresolved. Do not treat a selectable test role as a legal entitlement. The [battery access-rights guide](https://activatedigital.ai/knowledge/digital-product-passport/batteries/access-rights) provides the specialist analysis.

### Dependency-sensitive schema validation

Pin the exact schema and profile used for a test. Record the download location, version and file hash. Keep the distinction between a data attribute longlist, a machine-readable model and the deployed validator: their version labels need not be identical.6810

An empty required property, an invalid format and an unsupported factual value are different defects. A local schema pass establishes structural acceptance by that validator. It does not establish that the source is correct or the applicable legal duties are fulfilled.

### Standards-dependent interfaces

Keep dependencies on evolving standards, Registry semantics and industry API profiles replaceable. Record what would trigger a migration and which scenarios must be rerun. If a source changes, retain the earlier mapping and test outcome so the team can explain the difference.

## The two test environments test different things

Run distinct tests for the Registry relationship and the passport implementation. Their outcomes answer different questions.

| Test surface | What to test | What to retain | What the result does not establish |
|---|---|---|---|
| EU DPP Registry test environment | Enrolment, verification and available identifier/submission workflows, including service limitations | Environment, correlation IDs, errors and documented outcomes | Production registration, complete factual accuracy or full legal compliance |
| BatteryPass-Ready | Selected schema/profile, system role, access controls and Lifecycle API scenarios | Profile, schema version/hash, configuration, logs and any programme confirmation | EU approval, operator approval or successful production Registry registration |

The Registry guide says test operations are separate from production and are not migrated into it. It also describes a separate EU Login for testing and the use of valid organisation data and required signatures/seals for verification. Follow the current guide rather than assuming the sandbox accepts invented legal identities.12

Use the [Registry test-environment guide](https://activatedigital.ai/knowledge/regulation/registry-test-environment) for the current route and limitations. Test availability is an observation to record, not a reason to classify an unexecuted case as passed.

### What changed in the BatteryPass-Ready October tests?

For the **16 October 2026 v2.0.1** release, check these technical expectations against your selected profile and role.10

| Test area | Expected behaviour in this industry release |
|---|---|
| Routes | Select versioned /v1/ routes or supported draft routes; the base URL has no query or fragment. |
| Invalid or ineffective update | Invalid updates return 400; no-change updates return 409. |
| Permissions | Unverifiable credentials return 401; denied role or cross-operator access returns 403. |
| Reads and history | Public reads work without credentials. Reading by DPP ID can retrieve older states; product-ID reads return the active passport. |
| Version/deletion behaviour | The documented non-stable-element update creates a new DPP ID and archives the previous record. Active-record deletion is rejected with 409. |
| Registration payload | Use uniqueProductIdentifier, digitalProductPassportId, uniqueEconomicOperatorIdentifier, uniqueEOIdentifierBackupOperator and dppApiEndpoint. The endpoint is an absolute URI. |

These are test-release behaviours. They must not be promoted into universal legal rules about when every correction creates a new statutory passport. The programme's confirmation run is also distinct from a local JSON check and from government registration.

## Use the user stories as test hypotheses

BatteryPass-Ready's Technical User Stories v1.0, published in June 2026, cover registration, reading, updating, maintenance and end-of-life processes. Use their actors, interactions and failure scenarios to make requirements testable, while checking the current release and unresolved legal dependencies.8

For each scenario, ask who initiates it, which identity is needed, which system responds, what permission applies and what evidence establishes the result. Then test at least these practical situations:

- A public reader sees public information without receiving restricted records.
- An authenticated actor without permission is refused.
- A supplier correction is assessed and applied without losing the previous evidence.
- An individual-battery observation reaches the correct unit and retains its timestamp.
- A lifecycle operation follows the applicable passport-lineage rule.
- A Registry rejection or unavailable semantic check leaves an explicit unresolved outcome.
The original launch described 11 scenarios across three use cases. That is historical launch context, not a fixed count of the current suite. Use the cases actually included in the selected release and system role.710

## What evidence should you keep from readiness testing?

Keep a test record that another person can reproduce. It should identify the environment, date, system role, profile, schema/model version and hash, input dataset and battery identity, scenario, expected result and actual result.

We tested this on [public maker data against BatteryPass-Ready v2.0](https://activatedigital.ai/knowledge/digital-product-passport/batteries/batterypass-ready-schema-test-2027).

Attach the relevant validation or access errors, corrective action and retest. Preserve assumptions linked to pending acts or standards. Record service unavailability as a dependency, and keep it separate from an input-data defect or an application failure.

For Registry interactions, distinguish the submission correlation ID, any failure report and a successful registration identifier. Retain actual [proof of registration](https://activatedigital.ai/knowledge/evidence/proof-of-registration) when it is available for the relevant production record. A simulated receipt or a test-environment success cannot substitute for it.5

Keep four outcomes visible in the project record: supported information, local schema validation, external API/profile testing and production registration. A positive result in one does not silently promote the others.

## A practical readiness sequence

Use this sequence as a handover between the people doing the work. Each step needs an output and a named owner.

| Step | Owner to assign | Evidence of completion |
|---|---|---|
| 1. Confirm scope and timing | Product and compliance lead | Category, industrial capacity where relevant, intended market/service date and legal basis |
| 2. Confirm responsibility | Responsible economic operator | Accountable entity, approvals and written authorisations |
| 3. Establish identity | Product-data or engineering lead | Model/item relationships, identifier mapping and a tested resolution path |
| 4. Inventory evidence | Manufacturer, supplier, laboratory and data owners | Evidence list covering the applicable information and known gaps |
| 5. Decide applicability and review values | Compliance and responsible operator | Field decisions, provenance, conflicts, approvals and later-data dependencies |
| 6. Prepare Registry onboarding | Authorised Registry administrator | Verification preparation or result, credential owner and service constraints |
| 7. Test the passport and available Registry workflows | Engineering and test lead | Separate schema, role/API and Registry outcomes with failures and retests |
| 8. Rehearse maintenance and recovery | Operations and service owners | Update triggers, lineage, continuity, corrective-change and rollback procedure |
| 9. Confirm production readiness | Responsible operator with legal and technical owners | Applicable information approved, access and availability checked, registration status evidenced and unresolved dependencies explicitly decided |

Where an external dependency prevents a step from completing, give it an owner, a source to monitor and a retest trigger. Do not mark the whole programme ready because the interface looks complete.

ActivateDigital's source-governed workflow can help organise existing records, documents, proposed values and the questions that need an owner. Bring a representative battery and its evidence to [explore the battery passport software](https://activatedigital.ai/battery-passport-software). The product page describes a live beta; agree the supported workflow and acceptance evidence for your case rather than assuming a guaranteed field-completion rate.14

## Dated watchlist

As checked on **28 October 2026**:

- **Adopted start:** 18 February 2027 for Article 77's covered battery categories.1
- **Operational Registry:** service launched on 20 July 2026. The September user guide's product-specific registration limitation requires a current service check.1112
- **Available guidance:** inspected Commission v3.2, 19 October 2026.9
- **Available industry tests:** BatteryPass-Ready's 16 October release and schema v2.0.1, with selected profiles and roles.10
- **Access rules to monitor:** the Commission opened public feedback on a **draft restricted-access act on 19 October 2026**, closing **16 November**. The Commission FAQ remains behind that publication; Q4 adoption is indicative, and the draft is not binding. See [Commission consultation and draft (19 October 2026)](https://ec.europa.eu/info/law/better-regulation/have-your-say/initiatives/16473-Commission-Implementing-Regulation-on-access-rights-to-certain-parts-of-the-battery-passport_en).211
- **Standards to monitor:** the remaining two horizontal DPP standards have an indicative November 2026 decision date on the portal.2
- **Later obligations:** keep separate category-specific carbon-footprint and recycled-content dependencies, and the 18 August 2027 battery due-diligence start where applicable.113
For the wider sequence of product-group dates, use the [cross-category DPP timeline](https://activatedigital.ai/knowledge/digital-product-passport/timeline). A timetable entry and an adopted application date should remain visibly different.

## What would change this page

Review the affected sections when the Commission adopts the restricted-access act, changes the battery guidance or semantic catalogue, updates the Registry guide, publishes the remaining standards decision or adopts measures that change the later-data timetable. A material BatteryPass-Ready schema/profile/API release requires a separate test-plan review.

Recheck the programme before the first in-scope market placement or putting into service from 18 February 2027. The release decision should use the applicable law and actual operating evidence at that point.

## Keep exploring

The questions this page usually raises next.

- [Next questionBatteries Knowledge HubThe next question depends on what remains open: field applicability, source ownership, restricted access or Registry testing. The links alongside those decisions take you to their dedicated guides. The Batteries Knowledge Hub provides optional navigation across the collection.→](https://activatedigital.ai/knowledge/category/batteries)

## Related

- [What Does EN 18060:2025 Change for the EU Battery Passport?](https://activatedigital.ai/knowledge/digital-product-passport/batteries/en-18060-2025): EN 18060:2025 for EV battery performance evidence

## Sources

Sources checked on **28 October 2026** unless identified as historical. Current editions and historical references are identified below.

- [Regulation (EU) 2023/1542, consolidated reference dated 13 August 2026, particularly Articles 3, 7, 8, 14, 47–52, 77 and 78 and Annexes VI, VII and XIII. Official Journal acts are authoritative; consolidation is a reading aid. The original article's 18 July 2024 consolidated reference is retained as historical provenance.](https://eur-lex.europa.eu/eli/reg/2023/1542/2026-08-13/eng)
[https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02023R1542-20240718](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02023R1542-20240718)

- [European Commission, Digital Product Passport implementation page, checked **28 October 2026**. The remaining-standards and access-act roadmap dates are indicative.](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport_en) European Commission
- [European Commission, Guidance to support preparations for the Digital Batteries Passport, **21 August 2026**. Historical release; use source 9 for the inspected current edition.](https://single-market-economy.ec.europa.eu/news/guidance-support-preparations-digital-batteries-passport-2026-08-21_en) European Commission
- [Commission Implementing Decision (EU) 2026/1736, adopted **14 July 2026**, published **15 July 2026**, on harmonised DPP standards.](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32026D1736) Delegated or implementing act
- [Commission Implementing Regulation (EU) 2026/1778, adopted **16 July 2026**, published **17 July 2026**. Registry arrangements, particularly Articles 4 and 6–9 on verification, responsibilities, registration and proof.](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32026R1778) Delegated or implementing act
- [BatteryPass-Ready, Data Attribute Longlist v2.0 and Data Model v2.0 release, **27 August 2026**. Industry implementation resources.](https://thebatterypass.eu/news/now-published-data-attribute-longlist-v2-0-and-data-model-v2-0/)
- [BatteryPass-Ready, test-environment launch, **24 June 2026**, checked 28 October. Its scenario count is not used as the October suite total; the current release is source 10.](https://thebatterypass.eu/press-release/batterypass-ready-launches-test-environment-for-digital-battery-passport/)
- [BatteryPass-Ready, resources and Technical User Stories, checked **28 October 2026**: longlist v2.0, August 2026; Technical User Stories v1.0, June 2026. Versioned industry resources, not legislation.](https://thebatterypass.eu/battery-pass-ready/resources/)
- [European Commission, Digital Batteries Passport data-point guidance, **v3.2, 19 October 2026**, cover and table inspected. See the current resources index for edition changes.](https://single-market-economy.ec.europa.eu/document/download/cd1e5e6c-4a4a-4b99-995a-49eb6916187e_en?filename=Digital+Batteries+Passport+-+data+point+by+category.pdf) Official guidance
[https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/resources-documentation_en](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/resources-documentation_en)

- [GEFEG, BatteryPass-Ready changelog, **16 October 2026** release, schema v2.0.1. Technical expectations in this article describe that release; no test run or confirmation is claimed here.](https://batterypass-ready.gefeg.com/changelog)
- [European Commission, EU Digital Product Passport FAQ for Batteries, **first edition, manuscript completed September 2026**, checked 28 October. Relevant sections: 1, 2, 6, 7, 8 and 11. Official explanatory guidance.](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/eu-digital-product-passport-faq-batteries_en)
- [European Commission, DPP Registry User Guide for Economic Operators, downloaded 28 October 2026. Cover: **Last Published 2026-09-16 v1.03**; resources index labels the September update “V3”. Printed pp. 3–7 and 19–43 cover onboarding; pp. 46–56 distinguish passport data, registration and outcomes; pp. 48 and 54 flag battery semantic-catalogue limitations; p. 58 explains the test environment. The dated guide is not a live production-service test.](https://single-market-economy.ec.europa.eu/document/download/a71b5d30-ed8b-4c27-809d-757cf5e6030f_en?filename=dpp_registry_user_guide_for_economic_operators.pdf)
- [Regulation (EU) 2025/1561, adopted **18 July 2025**, published **30 July 2025**, Article 1(a), changing Article 48(1)'s date to 18 August 2027.](https://eur-lex.europa.eu/eli/reg/2025/1561/oj) EU law
- ActivateDigital, [Battery Passport software](https://activatedigital.ai/battery-passport-software), checked **28 October 2026**. First-party product description and live-beta status; the authenticated build, export and registration workflow was not independently exercised for this article.

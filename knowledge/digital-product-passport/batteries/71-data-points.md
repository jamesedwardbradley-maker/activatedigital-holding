# What Are the 71 Battery Passport Data Points, and Which Are Actually Required?

Source: https://activatedigital.ai/knowledge/digital-product-passport/batteries/71-data-points
Last verified: 2 December 2026
Summary: Which of the 71 Battery Passport guidance rows apply? Check category, legal conditions, timing, repeated information, model or individual level and supporting evidence.

## In 60 seconds

The Commission’s **71 guidance rows** are not 71 identical duties. For each battery, establish its category, the condition and application date behind each requirement, its evidence and whether the information describes the model or an individual battery. Guidance rows, operational field groups and nested schema leaves count different things.

- **A model specification and a measurement from a battery in use are different facts.** Keep their identity, source and timing separate.
Keep the mapping product-specific: the required information, its source, its owner and the decisions still needed.

- **Article 77 starts on 18 February 2027** for LMT batteries, EV batteries and industrial batteries greater than 2 kWh placed on the EU market or put into service. Start with [which batteries need a passport and who must provide it](https://activatedigital.ai/knowledge/digital-product-passport/batteries).
- **The current guidance is Version 4, dated 19 November 2026.** It includes mandatory, conditional, optional, deferred and repeated information. The law controls applicability.
- **A populated field, an operator's declaration and a successful technical test are different kinds of evidence.** None should be substituted for another.
The law establishes duties, Commission guidance helps map them and a versioned BatteryPass-Ready profile tests a technical representation. ActivateDigital’s document workflow helps assemble supported values for review; it does not replace operator declarations or future observations.

The useful result is a product-specific applicability record: what is required, what supports it, who must supply or approve it and what remains open. Once that record is clear, the [February 2027 readiness guide](https://activatedigital.ai/knowledge/digital-product-passport/batteries/2027-readiness) explains how to build and test the workflow.

## What is a Battery Passport?

Article 77 requires an electronic record for each covered battery from 18 February 2027. It combines information about the battery model with information specific to the individual battery, including information resulting from its use. The industrial threshold is **greater than 2 kWh**. That threshold is not a general minimum for EV or LMT passports.

A model's chemistry can be shared across many individual records. A particular battery's status, service history or state of health must stay attached to that battery. A flat spreadsheet can contain both, but it needs explicit relationships between them.

The passport is accessed through the QR code specified in Article 13(6), linked to a unique identifier under Article 77(3). A QR code is the [data carrier](https://activatedigital.ai/knowledge/passport/choosing-a-carrier-that-still-works). It is not the passport, and a model-level GTIN alone does not establish which physical battery generated a measurement.

If the category or responsible party is unclear, start with [which batteries need a Battery Passport](https://activatedigital.ai/knowledge/digital-product-passport/batteries#which-batteries-need-a-battery-passport). This guide assumes that scope decision has been made.

## Where does the number 71 come from?

The number comes from the Commission’s *Digital Batteries Passport: data points by category*. The current edition in this review is **Version 4, dated 19 November 2026**. The original article used v2.0 of 15 August 2026 and was later updated to v3.2 of 19 October 2026. Keep those editions with historical point references.

The document brings requirements from several legal provisions into numbered rows. Each row provides a data-point description, legal reference, information-access classification and separate EV, LMT and industrial applicability columns. The square brackets in the current descriptions also identify formats such as percentages, free text, lists and links.

Use the [Commission resources page](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/resources-documentation_en) to find the current edition, then check the PDF cover. A familiar download address is not an edition identifier: the document served at that address can change.

**Keep the edition with the point number.** An earlier reference to point 44 cannot safely be read as point 44 in every later edition. Historical research records should retain the numbering used when that research was performed.

## Is the 71-point document legally binding?

No. The document supports preparation and a common understanding of the information requirements. It says that it does not add legal requirements or provide an authoritative interpretation of the legislation. It must be read with the Regulation and relevant delegated or implementing acts.

The distinction matters whenever a row has a condition, an implementation dependency or a future application date.

| Question | What controls the answer? |
|---|---|
| Does this battery need a passport? | Article 77(1), the Article 3 category definitions and the Regulation's scope |
| What information belongs in it? | Article 77(2), Annex XIII and the provisions incorporated there, including Annexes VI and VII where relevant |
| How does a guidance row apply to EV, LMT or industrial batteries? | The dated Commission guidance, checked against the underlying law |
| Does an industry schema accept this representation? | The selected schema and profile version |
| Is this value supported and approved? | Its source evidence and the responsible operator's process |

A guidance update can improve the mapping without creating a new statutory duty. Equally, an existing duty does not disappear because a software profile does not yet represent it.

## Where BatteryPass-Ready v2 fits

BatteryPass-Ready's Data Attribute Longlist v2.0 and Data Model v2.0 were released on 27 August 2026. They translate regulatory and standards material into implementation resources. The release also identifies draft dependencies and says that the resources will evolve. Version 3.0 of both followed on 30 November 2026, aligned with the Commission's DPP Registry semantic data artefacts v1.0.0. See our [field-by-field test of the BatteryPass-Ready v2.0 schema](https://activatedigital.ai/knowledge/digital-product-passport/batteries/batterypass-ready-schema-test-2027) on public maker data.

The test environment's 16 October 2026 changelog introduces **schema v2.0.1**, selected battery profiles and role-dependent testing. A profile selects a schema, sample data and access settings. Those settings are useful test inputs; they are not an independent grant of legal access.

Keep four references separate: the legal provision, the Commission guidance edition and point, the industry schema/profile version and your own value with its evidence. A schema can have nested properties and technical identifiers that do not correspond one-for-one with the Commission's 71 rows. Counting JSON leaves does not count legal obligations.

Check [which DPP standards are published and cited](https://activatedigital.ai/knowledge/status/standards) separately. A guidance row or test profile is not an Official Journal citation.

## Are all 71 data points mandatory for every covered battery?

No. Five distinctions explain why a row may require a value for one battery, a different treatment for another or no display at the February start.

### 1. Battery category

The Regulation distinguishes EV, LMT and industrial batteries. Annex XIII point 1(k), for example, identifies the capacity threshold for exhaustion for EV batteries. In **Version 4, row 33**, this is required for EV batteries, with no February display for LMT or industrial batteries.

Industrial batteries also need a subcategory assessment. Rechargeability, stationary energy storage, the presence of a battery management system (BMS) and whether a parameter makes technical sense affect different rows. They are not interchangeable tests.

### 2. A legal condition has to be true

The commercial-warranty period is relevant where a commercial warranty is envisaged. Cadmium or lead marking depends on the substance-marking provisions. A conditional requirement becomes applicable when its trigger is satisfied; it is not an invitation to choose whether to comply.

Optional information is different. The guidance treats manufacturer web and email addresses at row 5 as optional where available. Row 40, introduced in the October mapping, records the discharge C-rate of the relevant cycle-life test and remains optional across all three category columns. Its legal reference is Annex XIII point 1(p).

### 3. The underlying obligation starts later or depends on another act

Version 4 marks carbon-footprint rows **17–18** and recycled-content rows **20–23** as not to be filled or displayed at the February 2027 passport start. Their underlying Article 7 and Article 8 scopes, application rules and secondary-act dependencies must be checked separately.

Battery due-diligence obligations under amended Article 48(1) start on **18 August 2027** for operators within Chapter VII. Annex XIII point 1(d) refers to the annual public report under Article 52(3). V4 row 19 and the Commission’s September FAQ give different first-report years, so this guide does not select a first-report calendar year. Duty commencement and first public reporting remain separate questions.

Do not extend that deferral to every sustainability-related fact. The **share of renewable content**, guidance point 24 and Annex XIII point 1(f), remains separately identified. Renewable content and recycled content are different information requirements.

What a passport should show in those rows while they are deferred, and which can carry an estimate, is covered in [what goes in a battery passport when the manufacturer hasn’t published the data](https://activatedigital.ai/knowledge/digital-product-passport/batteries/fields-no-maker-publishes-yet).

### 4. The row may organise or de-duplicate information

The guidance still treats material-composition point 16 as an organising repetition of earlier information. It treats rated-capacity point 25 as repeating capacity at point 11. These treatments do not remove the underlying composition or capacity facts.

A count of rows is therefore not a count of independent facts to collect.

### 5. Some information is dynamic individual-battery information

Annex XIII point 4 covers performance, state of health, status and information resulting from use. The law explicitly connects performance and durability values to market placement and changes of status.

A newly supplied battery can have a declared or measured starting performance and an original status without yet having operational history. The Commission FAQ permits initially empty use-generated fields where that information does not yet exist. It does not extend that treatment to the battery's status or its applicable initial performance and durability values.

## How do you decide which points apply?

For each proposed field, record the following decisions in order. This is a practical mapping method, not another statutory checklist.

| Decision | What to establish | What the record should show |
|---|---|---|
| Category | Article 3 category, industrial capacity and relevant subcategory | The category decision and supporting product specification |
| Date | Market-placement or service date, plus any later legal trigger | The applicable legal date and dependency |
| Condition | Whether the field's factual or legal trigger is satisfied | Required, conditional, optional, later or not applicable, with a reason |
| Source owner | Who can establish the fact | Manufacturer, responsible operator, supplier, laboratory, service provider or BMS |
| Access | Who may see or act on the information | Legal access basis, permission policy and any unresolved dependency |
| Identity | Whether the fact belongs to a model, batch or individual battery | The relevant identifier and relationship to the passport |
| Evidence | What supports the value | Source version, location, unit, method, observation time and any conflict |
| Status | Whether the value is ready to use | Candidate, supported, derived, awaiting approval, unresolved or not applicable |

Keep applicability and evidence status in separate fields. A required value can be missing. A conditional value can be supported but irrelevant to this battery. An optional value still needs evidence. A value that is not yet due is not an extraction failure.

## How are the 71 points structured?

The following ranges describe the **Version 4** guidance. They are editorial navigation groups, not additional legal categories or a universal list of independent duties. Apply each row with its legal reference, category and conditions.

| V4 rows | Main information | How to use the group |
|---|---|---|
| 1–16 | Identity, responsible party, contacts, category, manufacturing, technical characteristics and composition | Establish identity and source ownership. Row 8 uses locality; row 12 allows Other with free text. Row 5 is optional where available and row 16 organises earlier composition information. |
| 17–24 | Carbon footprint, responsible sourcing, recycled content and renewable content | Keep the Article 7, 8 and 48 timing decisions separate. Rows 17–23 have deferred treatments; row 19 has a first-report-year source conflict. Renewable-content row 24 remains a mandatory requirement for the covered categories. |
| 25–45 | Performance, durability, markings, conformity, waste information and electronic instructions | Apply category and factual conditions. Row 25 repeats capacity at row 11; row 40 is optional. Row 43 uses a declaration link and integrity information. Row 45 retains its proposal/application dependency. |
| 46–49 | Detailed composition, components and spares, dismantling and safety measures | Govern restricted model information under Annex XIII part 2. Rows 47–49 use document links with integrity information. |
| 50 | Compliance test-report results | Use linked documents and integrity information. Keep the Annex XIII part 3 regulatory/notified-body route distinct from public or general legitimate-interest access. |
| 51–71 | Individual performance, health, status and use history | Preserve category conditions, identity and lifecycle timing. Applicable starting performance and status differ from observations that arise through use. |

The October mapping moved electronic instructions from point 44 to point 45 and began the restricted composition group at 46, while retaining the headline total of 71. Preserve that dated numbering when interpreting older mappings.

### What does Version 4 change?

V4’s own change log identifies the following changes from version 3. Retained requirements are listed separately from those declared changes.

| V4 reference | Change or retained rule | Practical consequence |
|---|---|---|
| 8: manufacturing plant | Declared wording change | Use locality, region and country or jurisdiction. An operator’s office address does not establish the manufacturing plant. |
| 12: chemistry | Declared format change | Keep the controlled chemistry code and the Other/free-text route. A chemistry label is not a complete composition finding. |
| 17–23: timing | Declared timing clarifications | Check the separate legal triggers. Keep the row 19 first-report conflict distinct from Article 48 duty commencement. |
| 43 and 47–50: documents | Declared representation changes | Retain the document link, version and corresponding integrity information, with the correct public or restricted access. Integrity does not prove a document’s factual or legal sufficiency. |
| 24 and 25 | Retained rules | Renewable-content share remains mandatory for the covered categories. Repeated capacity at 25 does not remove capacity at 11. |
| Model/unit and 51–71 | Retained identity and lifecycle rules | Reuse model facts where applicable, keep individual identity and distinguish starting values from use history. Preserve row-specific performance/BMS conditions and histogram representations. |

The format clarifications also matter independently of numbering. For example, manufacturing date at point 9 is month and year. Do not invent a day to satisfy a downstream date type. Preserve the source precision and resolve any schema mismatch explicitly.

## The electronic-instructions example: point 44 becomes point 45

**Electronic instructions appeared at point 44 in the August v2.0 mapping. They are row 45 in Version 4, following the October renumbering. Current row 44 concerns waste-prevention and management information.**

The earlier example examined a guidance reference to proposed Annex XIII point 1(t) against an earlier consolidated Annex XIII that ended at point 1(s). Its purpose was to show why a proposed legal change should not become a mandatory field merely because guidance anticipates it.

V4 retains the treatment that row 45 is not to be filled or displayed for February 2027 pending the relevant Omnibus application provisions. The European Parliament’s [first-reading position of 24 November 2026](https://data.europarl.europa.eu/distribution/doc/TA-10-2026-0385_en.pdf) proposes the Annex XIII instructions and safety-information addition for **stationary battery energy storage systems**, with the Annex V amendment applying **30 months after entry into force**. That parliamentary position is not evidence of final enactment or of a settled calendar application date.

Keep this entry as a tracked dependency. Do not use its reference to Annex XIII point 1(t) as proof that an adopted, applicable passport duty already exists. Equally, do not read the passport-row treatment as permission to disregard any separate instructions or safety-information duties that apply to the battery.

## Which points are model-level and which are about the individual battery?

Article 77(2) expressly includes both. The model is the reference for shared characteristics; the individual record carries the facts that identify and describe the physical battery over time.

### Model-level information

Annex XIII points 1, 2 and 3 principally concern the model: manufacturer and product information, chemistry and composition, technical characteristics, applicable sustainability information, dismantling and safety information, spare sources and conformity test results.

That does not mean every passport identity or manufacturing fact can be copied indiscriminately across a model. Plant, production date, batch and serial information must still match the battery being described. Reuse a governed model fact where it applies, with a deliberate link to the relevant unit or batch.

### Individual-battery and lifecycle information

Annex XIII point 4 covers performance and durability values, state of health under Article 14, battery status and use information such as cycles, negative events, operating conditions and state of charge. The status list includes original, repurposed, re-used, remanufactured and waste. Article 14 and Annex VII provide the specific BMS health and expected-lifetime context.

Version 4 retains the following industrial distinctions. Apply these guidance classifications with the governing provisions; they are not a general exemption for batteries without connectivity.

| V4 rows | EV and LMT treatment | Industrial treatment |
|---|---|---|
| 51–56: capacity, power and resistance-related values | Point 51 refers back to capacity at 11; 52–56 are marked mandatory. | Rechargeable batteries; point 51 also refers back to capacity at 11. |
| 57–58: round-trip efficiency and its fade | If applicable. | Rechargeable batteries, if applicable. |
| 59–60: expected lifetime | Marked mandatory, retaining the field descriptions' reference conditions. | Rechargeable batteries; cycle lifetime at 59 excludes non-cycle applications. |
| 61: state of certified energy | EV: mandatory. LMT: not displayed. | Not displayed. |
| 62–66: remaining capacity and other health measures | EV: not displayed. LMT: marked mandatory, with the descriptions' “where possible” qualifications for 63–66. | Stationary battery energy storage systems with a BMS, retaining the same “where possible” qualifications. |
| 67: battery status | Mandatory. | Mandatory. |
| 68–71: use history | Applicable once use begins. | Applicable once use begins. |

The BMS condition for industrial health points 62–66 must not be extended to all industrial performance or use-history information. The Commission FAQ specifically says that Annex XIII point 4(d) does not contain the same no-BMS exemption. Nor does an absent BMS settle whether the product complies with Article 14's separate requirements.

Keep rated or modelled starting values distinguishable from observations. A test-derived expected lifetime is not the same as elapsed cycles, and an initial condition is not a fabricated history. The guidance's note on points 51–60 connects their dynamic dimension to changes of status, such as repurposing or remanufacturing.

Article 77(7) requires a new, linked passport after preparation for re-use, preparation for repurposing, repurposing or remanufacturing. Record the actual operation and the responsibility transfer; a vague “second life” label cannot establish which legal trigger occurred.

## What does that mean for an EV and an industrial battery?

Consider two illustrative products placed on the market after the passport start. The examples show the decision method, not a complete field count or a determination about a real product.

**An EV traction battery.** The passport includes applicable public model information and an individual identity. The EV-specific exhaustion threshold and state-of-certified-energy treatment matter. Operator identity, manufacturing records and conformity evidence come from their authorised owners. Operational history accumulates through use; it cannot be established by extracting a sales datasheet.

**A rechargeable 10 kWh stationary storage battery with a BMS.** It is within the industrial capacity scope. Rechargeability matters for points 51–60; stationary storage and the BMS condition matter for industrial health points 62–66. Industrial guidance does not require the EV-specific exhaustion threshold at 33 or SOCE at 61. Warranty, efficiency and other conditional parameters still need their own assessment.

For another industrial product without a BMS, assess its actual category and legal duties before marking fields not applicable. Record why a particular health field does not apply, while keeping the separate decisions about performance, status and use history. “No BMS” is not a valid blanket answer for the whole lifecycle group.

## Model and item points need different identifiers

Give the model and the individual battery explicit identities in your own records, then map each fact to the right object. The identifiers used for a product, a passport version, an economic operator and a Registry registration serve different purposes.

[Your first product identifier](https://activatedigital.ai/knowledge/guides/first-product-identifier-small-business) explains the initial identity decision. For the model, batch and item distinction, see the [granularity guide](https://activatedigital.ai/knowledge/guides/granularity). Its textile examples illustrate the identity principle; the battery-specific requirement still comes from Article 77.

## Which of the 71 points are public and which are restricted?

Article 77(2) and Annex XIII divide access by information and purpose. Annex XIII point 1 is public model information. Point 2 covers detailed composition, components, dismantling and safety information. Article 77(2)(b) provides regulatory-actor access to points 2 and 3; Article 77(2)(c) provides legitimate-interest access to points 2 and 4 for its stated purposes. Point 3 covers conformity test-report results.

The guidance’s representation of access does not create new statutory rights. V4’s document links and integrity information at rows 43 and 47–50 also do not determine who is entitled to read a record or whether its contents are true. Apply Article 77 and Annex XIII together.

Article 77(9) set **18 August 2026** as the adoption deadline for the legitimate-interest implementing rules. The Commission roadmap checked on **29 November 2026** indicates **Q1 2027** for the act. That milestone is indicative, not evidence of final adoption, and it does not change the **18 February 2027** passport date.

The [battery access-rights guide](https://activatedigital.ai/knowledge/digital-product-passport/batteries/access-rights) explains the developing rules in more detail. Record an access basis alongside the field and preserve unresolved policy decisions for review.

## What should businesses map now?

Build a mapping that can explain each value, its applicability and its owner. You should be able to answer “why is this here?” as readily as “is this populated?”

### Definitely map now

Identify the sources for core identity, manufacturer contacts, category, manufacturing location and date, weight, capacity, chemistry, hazardous substances, critical raw materials and the extinguishing agent. Add applicable technical values, declarations, markings, waste information, restricted composition and service records, spare sources, safety information, conformity evidence and individual-battery information.

Then assign ownership. ERP or PLM may hold a product record; a laboratory may substantiate a performance result; a supplier may provide composition evidence; the responsible operator controls its declarations and authorisations; a BMS or service process supplies observations. The [battery data-origins guide](https://activatedigital.ai/knowledge/digital-product-passport/batteries/data-origins) explains those source relationships.

### Map conditionally

Keep a separate applicability state: **required but unresolved**, **not yet required**, **not applicable with an established reason** or **voluntary**. Record the trigger and evidence for that decision. A reasoned blank explains a gap; it does not satisfy an applicable mandatory value.

### Map access separately

Apply access policy to the governed information object. Keep public data, restricted model information, authority evidence, individual-battery information and internal supporting records distinguishable. Collecting evidence does not automatically authorise its publication.

### Track implementation dependencies

Record the legal trigger, guidance edition and technical-profile version separately. A later requirement can remain in the internal evidence plan without being exposed as a currently required public field. When a source changes, review the affected mapping and permissions before changing a published record.

### Keep provenance

For a material fact, retain its source system or document, page or location, owner, model or item identity, unit, method, effective date, observation time where relevant, last update and requirement/access mapping.

Source-governed resolution makes that work practical. ActivateDigital's approach connects product records and supporting documents to structured values, preserves the evidence and exposes what still needs confirmation. A derived value should retain its inputs and method; conflicting sources should remain visible until reconciled. Operator identity, declarations and future BMS observations need their respective owners.

The commercial value is a clearer evidence trail and a smaller, better-directed set of questions for the business. It is not a claim that every passport field can be inferred from public documents. Explore the [battery passport software](https://activatedigital.ai/battery-passport-software) with a representative product and its evidence to discuss that workflow.

For the wider source-inventory method, [what product data businesses should prepare now](https://activatedigital.ai/knowledge/guides/the-data-you-already-have) remains useful. The battery-specific applicability decision comes first.

## Common misreadings of the 71-point list

### “There are 71 mandatory fields from February 2027”

The applicability sequence resolves the count, condition and timing questions. Count the requirements that apply to this battery, then assess the evidence for each value.

### “All 71 points are public”

The Regulation sets different audiences and purposes. A public identifier or QR code does not make every linked record public.

### “All 71 points are product-master data”

Annex XIII point 4 contains individual-battery information. Shared product specifications cannot stand in for a particular battery's observed history.

### “The guidance can change the Regulation”

A guidance update can clarify a mapping. It does not enact the proposed electronic-instructions addition. Final law and its application provisions control the duty.

## How this differs from a universal DPP field list

The Battery Passport's information structure belongs to the battery regime. Other product laws can set different information requirements, identity levels, access rights, carriers and dates. The battery list is therefore not a universal template for textiles, toys, detergents or construction products.

[Digital Product Passport requirements by product category](https://activatedigital.ai/knowledge/digital-product-passport) explains the wider position. [Product identifiers and carriers](https://activatedigital.ai/knowledge/fields/identifiers) covers UPI, GTIN, QR codes and GS1 Digital Link without making them interchangeable.

## High-value questions

### Are all 71 Battery Passport data points mandatory?

No. The applicable subset depends on category, subcategory, legal date and conditions. Use the inspected guidance edition with the law, rather than treating 71 as a required-field total.

### Is the 71-point list legally binding?

No. It is nonbinding implementation guidance and does not add requirements to the legislation.

### Does every battery need a Battery Passport?

No. Article 77(1) covers LMT, EV and industrial batteries greater than 2 kWh placed on the market or put into service from 18 February 2027, within the Regulation's scope.

### Are Battery Passport data points model-level or item-level?

Both. Shared model information and the individual battery's identity, status and use information need explicit relationships.

### Which Battery Passport fields are public?

Annex XIII part 1 covers public model information. Other parts have restricted audiences and purposes. Use the access explanation and the battery access-rights guide to check the relevant entitlement.

### When must Battery Passport information be available?

The passport duty starts on 18 February 2027 for covered batteries. Later legal obligations and use-generated information have their own triggers. Distinguish a later requirement from a missing value that is already due.

### What should companies prepare before February 2027?

An applicability map with named owners, evidence, identity levels, access rules and update triggers. The operational sequence is set out in the readiness guide linked at the start of this article.

## What would change this page?

Review the affected mapping when the Commission revises its guidance, an access act is adopted, Annex XIII changes or a relevant underlying requirement becomes applicable. The first public due-diligence report year needs source reconciliation; the access roadmap remains indicative; the electronic-instructions addition remains a proposed legislative change in this review. A new technical-profile version requires its own comparison, not automatic renumbering of the legal map.

## Also worth reading

[What happens after reuse, repurposing or remanufacturing?](https://activatedigital.ai/knowledge/digital-product-passport/batteries/second-life) explains the lifecycle events that can change the passport and its responsible operator.

## Keep exploring

The questions this page usually raises next.

- [Next questionBatteries Knowledge HubChoose the next question that remains open: preparing the workflow, identifying the source of a value or deciding who can access it. The links beside those decisions lead to the relevant guides. For an overview of the wider collection, browse the Batteries Knowledge Hub.→](https://activatedigital.ai/knowledge/category/batteries)
- [Related readingWhat Goes in a Battery Passport When the Manufacturer Hasn't Published the Data?→](https://activatedigital.ai/knowledge/digital-product-passport/batteries/fields-no-maker-publishes-yet)

## Related

- [DPP Data Requirements: Mandatory, Conditional and Voluntary Information](https://activatedigital.ai/knowledge/passport/mandatory-conditional-voluntary-data): Conditional and optional, in the horizontal model

## Sources and legal basis

This editorial revision uses the source review completed on **29 November 2026**. Version 4’s edition date is **19 November 2026**; it is not a legal application date. Earlier article checks and editions are retained as history.

- [European Commission, *Digital Batteries Passport: data points by category*, **Version 4, 19 November 2026**. Cover and non-binding status; printed p. 4 change log; rows 1–71 and closing remarks. The change log compares with version 3. Earlier article editions used v2.0 of 15 August and v3.2 of 19 October 2026. Summaries are adapted.](https://single-market-economy.ec.europa.eu/document/download/cd1e5e6c-4a4a-4b99-995a-49eb6916187e_en)
- [European Commission, Guidance to support preparations for the Digital Batteries Passport, **21 August 2026**. Historical announcement and explanation of the guidance's nonbinding role.](https://single-market-economy.ec.europa.eu/news/guidance-support-preparations-digital-batteries-passport-2026-08-21_en) European Commission
- [Regulation (EU) 2023/1542, consolidated reference dated 13 August 2026, especially Articles 3, 7, 8, 10, 13, 14, 48, 52, 77 and 78 and Annexes VI, VII and XIII. The acts published in the Official Journal are authoritative; the consolidation is a reading aid. The original article used the 31 July 2025 consolidation, retained here as historical provenance.](https://eur-lex.europa.eu/eli/reg/2023/1542/2026-08-13/eng)
[https://eur-lex.europa.eu/eli/reg/2023/1542/2025-07-31/eng](https://eur-lex.europa.eu/eli/reg/2023/1542/2025-07-31/eng)

- [Regulation (EU) 2023/1542, Annex XIII in the 31 July 2025 consolidated PDF. Historical source retained for the original point-44 comparison; use source 3 for the current legal reference.](https://eur-lex.europa.eu/eli/reg/2023/1542/2025-07-31/eng/pdf) EU law
- [Regulation (EU) 2025/1561, adopted **18 July 2025**, published **30 July 2025**, Article 1(a), amending the Article 48(1) due-diligence date to 18 August 2027.](https://eur-lex.europa.eu/eli/reg/2025/1561/oj) EU law
- [European Commission, COM(2025) 504: digitalisation and alignment of common specifications, **21 May 2025**. Proposal retained for legislative history, not cited as adopted law.](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52025PC0504) European Commission
- [European Parliament, **P10_TA(2026)0385, first-reading position of 24 November 2026**, opening resolution, Article 8 and Annex V(3). Proposed stationary-BESS instructions/safety addition and 30-month application delay. Final enactment and its calendar application date are not established by this position. The earlier Commission simplification-tracker check of 28 October 2026 recorded provisional agreement and remains legislative history.](https://data.europarl.europa.eu/distribution/doc/TA-10-2026-0385_en.pdf)
[https://commission.europa.eu/law/law-making-process/better-regulation/simplification-implementation-and-enforcement/simplification_en](https://commission.europa.eu/law/law-making-process/better-regulation/simplification-implementation-and-enforcement/simplification_en)

- [European Commission, Digital Product Passport portal and implementation timeline, checked **29 November 2026**. Battery access act: indicative Q1 2027 milestone; passport application: 18 February 2027. A roadmap is not an adopted act.](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport_en) European Commission
- [European Commission, DPP resources and documentation, used to locate **Version 4, 19 November 2026**. Record the PDF edition as well as its download address.](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/resources-documentation_en)
- [European Commission, EU Digital Product Passport FAQ for Batteries, **first edition, manuscript completed September 2026**; relevant questions 1.4, 2.1, 6.3, 7.1–7.3 and 8.1–8.7. Retained in the 29 November source review as official explanatory guidance. Its first public due-diligence report year conflicts with V4 row 19; neither source amends the Regulation.](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/eu-digital-product-passport-faq-batteries_en)
- [BatteryPass-Ready, Data Attribute Longlist v2.0 and Data Model v2.0 release, **27 August 2026**. Industry implementation resources.](https://thebatterypass.eu/news/now-published-data-attribute-longlist-v2-0-and-data-model-v2-0/)
- [GEFEG, BatteryPass-Ready test-environment changelog, **16 October 2026** release. Industry schema/profile and API test behaviour, not EU legal certification.](https://batterypass-ready.gefeg.com/changelog)
- ActivateDigital, [Battery Passport software](https://activatedigital.ai/battery-passport-software), checked **28 October 2026**. First-party description of the evidence-mapping and review workflow; not independent performance or compliance certification.
- [European Commission, Digital Product Passport for Batteries. The **19 October 2026 update, checked 28 October**, is retained as historical numbering provenance. Current row descriptions use source 1, Version 4.](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/batteries_en) European Commission
For the evidence hierarchy behind this article, see [how ActivateDigital determines regulatory status and uses sources](https://activatedigital.ai/knowledge/digital-product-passport/methodology). This article explains the regulatory position and implementation evidence; it is not personalised legal advice.

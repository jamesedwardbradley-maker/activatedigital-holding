# Where Do Battery Passport Data Points Actually Come From?

Source: https://activatedigital.ai/knowledge/digital-product-passport/batteries/data-origins
Last verified: 25 September 2026
Summary: Battery Passport data comes from multiple evidence families, not one database. Map each fact to its origin, evidence, governed record and update path.

## In 60 seconds

Start with the evidence you already hold. A datasheet may state rated capacity, a production record establishes where and when a battery was made, and a BMS supplies specified observations about an individual battery. They answer different questions.

- Capture the source and its supporting passage or record, then extract a candidate value. Retain the identity, units, method, date and scope.
- Check applicability and conflicts. A calculation needs its inputs and method; an estimate needs its assumptions.
- The responsible owner accepts the value before it becomes a governed passport fact. Operator identity, declarations and private manufacturing evidence require authorised input.
Battery Passport data comes from multiple evidence families, not one database. Map each fact to its origin, evidence, governed record and update path. Battery Passport facts originate in manufacturer documents, controlled product records, supplier evidence, laboratory testing, operator declarations and, once the battery is used, BMS and service records. The useful work is to connect that existing evidence to the right battery, establish what it supports and put each accepted value under a named owner's control.

- Test the resulting data against the relevant schema and permission rules. A valid JSON file alone does not establish legal compliance.
- Maintain individual-battery facts as the battery changes. A starting specification is not an observed in-service state of health.
The responsible economic operator must ensure that passport information is accurate, complete and current. It can authorise another operator in writing to act on its behalf.

The working chain is:

**Source → captured evidence → candidate or derived value → applicability and conflict review → owner approval → governed fact → validation → controlled publication and update.**

A supplier declaration can support a composition fact without becoming the approved value. A laboratory can create a test result without owning the product master. A PLM or PIM can govern an approved value without being where the fact originated. A passport service can publish the value without becoming its evidence authority.

The Commission's preparation guidance is **Version 4, dated 19 November 2026**. It organises 71 data points with category and timing conditions. It does not add legal requirements or provide an authoritative interpretation of the law. Its rows are not 71 universal duties due on 18 February 2027.

If you first need to confirm scope, use [Battery Digital Product Passport requirements](https://activatedigital.ai/knowledge/digital-product-passport/batteries). For the fields and conditions relevant to a particular battery, use [the 71 Battery Passport data points and their applicability](https://activatedigital.ai/knowledge/digital-product-passport/batteries/71-data-points). This page answers the next question: where does an applicable fact come from and how does it become reliable enough to use?

## Four layers behind one Battery Passport value

The easiest way to avoid bad data architecture is to stop using the word “source” for four different jobs.

| Layer | What it means | Battery example |
|---|---|---|
| Fact origin | Where a fact is assigned, measured, observed or calculated | An authorised process assigns a model identifier; a laboratory measures capacity; a BMS records a health parameter. |
| Evidence object | The artefact that supports the assertion | Controlled product master, BOM, test report, supplier declaration, calculation file, conformity record or BMS record. |
| Governed record | Where an accepted value and its provenance are controlled for reuse | A controlled record in PLM, ERP, PIM, QMS, LIMS, an evidence repository or a lifecycle store, chosen for that fact. |
| Passport publication or update | How the approved information is exposed and maintained | The responsible operator, directly or through an authorised operator, publishes the appropriate view and manages changes. |

The layers often sit with different people. A supplier portal may provide a chemistry declaration without becoming your governed passport record. A value in ERP does not prove that ERP created or verified it. Publishing a value does not make a platform the origin of the underlying battery fact.

For the cross-category evidence question, see [where product facts become true](https://activatedigital.ai/knowledge/evidence/where-product-facts-become-true). The internal ownership decision is addressed later in this guide.

### Make the evidence state visible

Receiving a file, finding a value and approving that value are different events. Use clear states so the next person knows what has actually been established. The labels below are **editorial examples**, not a claim about the literal field names or automated controls in ActivateDigital's software.

| Example state | What it tells the next person | What still needs attention |
|---|---|---|
| `SOURCE_STATED` | The identified source explicitly makes this assertion. | Check its authority, scope and effective version. |
| `EXTRACTED` | A candidate has been read from the source into a field. | Confirm transcription, units, meaning and the represented battery. |
| `RULE_DERIVED` | A reproducible rule, conversion or calculation produced the value. | Retain inputs, formula, rounding and the method's suitability for that field. |
| `MODELLED_WITH_ASSUMPTIONS` | The value depends on estimates or assumptions. | Keep assumptions visible; establish whether the intended use permits a modelled value. |
| `CONFLICTING` | Credible evidence appears to disagree. | Resolve the difference or keep the proposed value out of the approved record. |
| `NOT_APPLICABLE` | A documented applicability rule excludes the field for this case. | Record the rule and review trigger. Missing evidence is not enough. |
| `OPERATOR_ONLY` | An authorised business owner must supply or confirm the information. | Request the particular document, declaration or identity evidence. |
| `BMS_IN_SERVICE` | The input is an individual-battery observation or lifecycle record. | Preserve battery identity, parameter meaning, timestamp and update authority. |
| `CONFIRMED` | The designated owner has accepted the value for a defined scope and use. | Retain approval, provenance, version and future update triggers. |
| `UNRESOLVED` | The evidence does not yet establish an acceptable answer. | Name the missing evidence, decision and owner. |

These are not ten mutually exclusive steps. A value can be extracted and conflicting. An operator-only declaration can subsequently be confirmed. Applicability, evidence strength, approval and validation are separate attributes. Owner confirmation does not turn a modelled estimate into a measurement or certify the whole passport.

## The main source families behind Battery Passport data

The passport draws on several evidence families. No single database or enterprise application legitimately originates all of them. The systems below are operational examples, not storage products prescribed by EU law. Article 14 is a specific case where the Regulation does name the BMS.

| Source family | Typical Battery Passport facts | Primary origin and supporting evidence | Typical governed record |
|---|---|---|---|
| Assigned identity and manufacturing data | Model identity, serial or batch identity, place and date of manufacture | Authorised identity assignment, controlled product master, production or release records | MDM, ERP, serialisation or controlled production record |
| Responsible operator and business declarations | Responsible entity, manufacturer information, authority to act | Verified company information, the applicable registration evidence, written mandates and approved declarations | Operator account record, compliance register and controlled document store |
| Engineering, BOM and supplier evidence | Chemistry, substances, critical raw materials, detailed composition, parts and dismantling information | Engineering BOM, material records, supplier declarations and analytical evidence where needed | PLM, material-compliance system or supplier-evidence repository |
| Technical testing and measurement | Capacity, power capability, resistance, efficiency, expected life and compliance test results | Controlled test or measurement process, report and method record | QMS, LIMS, test-data repository and controlled product record |
| Regulated calculations and sustainability methods | Carbon footprint, recycled-content shares and other applicable sustainability outputs | Applicable method, scoped inputs, calculation file and required verification | Calculation system with controlled declaration or technical file |
| Conformity and compliance records | Declaration of conformity, marking, safety and waste information | Approved declarations, technical file, labels, test reports and compliance records | QMS or conformity repository |
| Article 14 BMS data | Specified health and expected-lifetime parameters for covered categories | BMS output with the correct parameter meaning and battery identity | BMS and governed lifecycle data store |
| Lifecycle and use records | Battery status, cycles, negative events, operating conditions and state of charge | Timestamped service, event or telemetry records for the individual battery | Lifecycle, service, vehicle, device or cloud data store |

Where V4 represents information through linked documents, retain the exact document, its version and corresponding integrity information. This includes the public declaration of conformity in row 43, the separately restricted parts, dismantling and safety documents in rows 47–49 and compliance test-report results in row 50. Keep each document’s audience separate from its evidence role: an integrity value does not establish truth, legal sufficiency or permission to read.

An externally published datasheet can be a useful acquisition route. A controlled internal catalogue may contain the same value with better revision control. A confidential supplier pack may establish a fact that neither public source contains. Treat these as different evidence routes, with an owner and an approval decision for each. Our [historical BatteryPass-Ready v2.0 test on public maker data](https://activatedigital.ai/knowledge/digital-product-passport/batteries/batterypass-ready-schema-test-2027) compares what public documents offer with the records a maker holds.

## Identity and manufacturing facts start with assignment or production, not inference

Some Battery Passport facts exist because an authorised process assigns them. Others become true when a production event occurs.

A model identifier should come from the controlled identity for that model. A serial or batch identifier should stay attached to the battery or production population it actually represents. Place and date of manufacture should be supported by the production or release record for the relevant battery, batch or item.

A manufacturer's registered address is not evidence of the factory that made the battery. The date printed on a PDF is not the manufacture date. A similar SKU is not the represented battery. A newly generated identifier is not a substitute for one already assigned.

Preserve the source's precision. If the evidence establishes only a manufacturing month and year, do not invent a day to satisfy an export format. Resolve the representation with the applicable schema owner while retaining the true source value. Annex VI Part A distinguishes manufacturer information, manufacturing location and manufacturing month/year.

### What the responsible operator normally supplies

The economic operator's identity and authority are business facts to establish through the appropriate records. They should not be predicted from a brand name or inferred from a product image. Registry verification and permission to update the hosted passport are also separate matters.

| Needed input | Practical request | Owner to involve |
|---|---|---|
| Responsible operator identity | Confirm the legal entity placing the finished battery on the market or putting it into service, with its correct identity and applicable verification record. | Responsible operator's legal or compliance lead |
| Manufacturer-specific declaration | Supply the approved declaration covering this model and revision, with issuer and date. | Manufacturer or authorised signatory |
| Manufacturing facility or production facts | Supply the relevant production, release or lot-genealogy record and identify the manufacturing site. | Manufacturer's production or quality owner |
| Controlled composition | Provide the applicable BOM, material declarations and any restricted supporting evidence for the specified revision. | Engineering and supplier-quality owners |
| Authority for a publisher to act | Provide written authorisation defining the practical passport work delegated to another operator. | Responsible operator |
| Approval of a disputed value | Identify the owner who can accept the evidence or commission the missing test. | Owner of the particular fact, with operator oversight |

A document may be confidential even where a particular fact drawn from it must be public. Keep evidence access and passport-field access separate. These owner inputs are part of a credible operating process, not a failure to extract public data.

## Engineering and supplier evidence is useful input, not automatic governed truth

Composition data often starts upstream. Engineering teams may hold a BOM or material specification while suppliers hold declarations, substance information or component-level evidence.

A supplier assertion needs to be checked before it becomes a governed fact. Confirm the material, component, model or production state it covers. Check its semantic scope, units or concentration, effective date and issuing actor. A declaration for the right chemistry family can still concern a different formulation, concentration range, component or revision.

Keep the source wording alongside the normalised value where interpretation matters. “LFP” can establish a stated chemistry description; it does not by itself establish the detailed composition of the cathode, anode and electrolyte required in Annex XIII point 2(a).

A useful request names the fact, the represented battery and the smallest document that would establish it. [Getting evidence out of suppliers](https://activatedigital.ai/knowledge/evidence/supplier-evidence) explains the request and response record. For turning technical documentation into controlled values, see [technical file to governed product data](https://activatedigital.ai/knowledge/product-data/technical-file-to-governed-product-data).

## Test results need the method and represented battery, not just the number

Performance and durability information comes from controlled testing, measurement or a calculation permitted for the intended purpose. For a test-derived value, retain enough evidence to answer:

- Which battery, model, variant or sample did the test represent?
- What parameter was actually measured?
- Which method or standard and edition were used?
- What were the test conditions and units?
- What was the result?
- Who approved or issued the record?
- Which governed passport value does the result support?
A specification-sheet number is not interchangeable with a measured result simply because both use the same unit. “Rated capacity”, “capacity measured on this sample” and “remaining capacity of this used battery” are distinct assertions.

The same discipline applies to regulated calculations. A mathematically plausible formula is not automatically a permitted regulatory method. Where legislation controls a sustainability calculation, retain the method, scoped inputs, calculation output and any required verification together. Article 7 and Article 8 have their own conditions and application dates; collecting evidence does not make every associated passport field immediately due.

For the wider document-evidence model, see [documents as product-data evidence](https://activatedigital.ai/knowledge/evidence/documents).

## Which Battery Passport data actually comes from the BMS?

Specified health and expected-lifetime parameters do. The Battery Passport as a whole does not.

Article 14(1) requires up-to-date data for the Annex VII parameters in the BMS of stationary battery energy storage systems, LMT batteries and EV batteries from 18 August 2024. For EV batteries, the Annex VII health parameter is **state of certified energy, or SOCE**. The parameter set for stationary storage and LMT batteries is different. That duty must not be extended to every industrial battery by assumption.

Identity, manufacturer information, composition, supplier evidence, conformity records, regulated calculations and baseline test evidence do not become BMS facts merely because the battery has a BMS.

Cycles, negative events, operating conditions and state of charge may be collected through a BMS, vehicle, device or service architecture. Annex XIII point 4(d) does not prescribe one universal telemetry platform. Each record still needs the individual battery's identity, a defined parameter, a timestamp and provenance.

### Starting values and observations during use

Annex XIII distinguishes performance and durability values at market placement and status changes, health information under Article 14, battery status and data generated through use. A new battery therefore needs the applicable starting information; it does not need a fictional service history.

The Commission FAQ clarifies that use-generated fields may initially be empty, while status and applicable performance/durability values are needed. It associates health information with BMS-equipped batteries and gives no equivalent blanket exemption for point 4(d) use data. Its update guidance calls for relevant dynamic information at status changes or when such changes are considered, with more frequent updates where needed, feasible and proportionate. It does not prescribe continuous connectivity or a universal weekly interval.

Define the actual process: which device or service visit supplies the observation, who checks its identity and meaning, who is authorised to accept it and which event updates the passport. Never fill an unobserved health field with “100%” merely because the battery is new.

The V4 guidance retains category-specific conditions for individual-battery fields. Use the field-applicability guide linked above for the detailed mapping; retain the underlying legal clause and source version in your own record.

## Model information and individual-battery information cannot be mixed

A Battery Passport combines information that can be stable at model level with information that belongs to one battery and changes through use. That structure comes directly from Article 77(2) and Annex XIII.

Model or baseline information can include manufacturer identity, approved specifications, model-level composition, conformity documentation and baseline test values where their scope supports reuse. Individual information can include current performance, health, status, cycle history, negative events, operating conditions and state of charge.

The danger is copying a model average into an individual field because the names look similar. A baseline capacity does not establish current capacity after use. Expected model performance does not prove one unit's health. A fleet average does not replace an individual observation.

For every changing value, retain the item identity, effective time, baseline reference and update history. Keep the original baseline when a later observation arrives. The practical design question is [when lifecycle data needs to follow the individual product](https://activatedigital.ai/knowledge/guides/when-lifecycle-data-needs-item-level-identity).

## ERP, PLM, PIM, QMS and LIMS are mappings, not legal answers

EU battery law generally defines the information, responsibility and evidence semantics. It does not usually tell a company to store a particular field in ERP, PLM, PIM, QMS or LIMS.

Those systems can still be the right operational home for an approved value.

A PLM may govern engineering composition. A QMS or LIMS may control test evidence. ERP may hold production or commercial master data. PIM may distribute an approved customer-facing subset. A lifecycle platform may hold individual-battery events.

The right question is not “Which system is the Battery Passport source of truth?”

It is:

**For this fact, where did it originate, what evidence establishes it, which controlled record owns the approved value and what event should update it?**

If you are designing the enterprise architecture behind that answer, use [which system owns each fact](https://activatedigital.ai/knowledge/product-data/which-system-owns-each-fact) and [how ERP, PIM and PLM connect to a DPP](https://activatedigital.ai/knowledge/guides/dpp-erp-pim-plm-integration).

## The DPP Registry is not the source of the battery fact

The DPP architecture is decentralised. The operator responsible under Article 77, or an operator authorised to act on its behalf, stores the passport data. The Registry provides identifiers, registration information and the indexing layer; it does not centrally host every detailed passport fact.

The Registry matters for identity, registration and discovery. It is not the origin of chemistry, capacity tests, health observations or supplier evidence. A registration response cannot establish whether a source document describes the correct battery. Regulation (EU) 2026/1778 itself distinguishes automated registration checks from substantive compliance verification.

For the architecture, see [what the EU DPP Registry stores and where passport data lives](https://activatedigital.ai/knowledge/regulation/where-passport-data-lives). For the separate question of who may read or update the governed value, use [Battery Passport access rights](https://activatedigital.ai/knowledge/digital-product-passport/batteries/access-rights).

## One evidence object can support several fields

Preparation becomes more manageable when you collect evidence objects rather than asking people to retype fields one by one. A controlled object can support several facts if it actually contains evidence for each of them.

Useful examples include:

- A product identity and manufacturing record supporting several assigned or production facts.
- An engineering BOM and material-compliance pack supporting multiple composition facts.
- A performance and durability test pack supporting several measured parameters.
- A controlled carbon-footprint study supporting the relevant result when its method and scope apply.
- A conformity technical file supporting declaration, marking and test-report evidence.
- A BMS or lifecycle record supporting several individual parameters that it actually records.
One test report supporting capacity and resistance does not mean capacity proves resistance. One BOM containing chemistry and part numbers does not mean either field proves the other. Every extracted value retains its own definition, scope, method and provenance.

Store the document once, then link each supported fact to the relevant page, table or record. Keep the issuer, evidence holder, version, effective date and access conditions with it. That also makes [the downstream evidence handoff](https://activatedigital.ai/knowledge/evidence/how-product-evidence-travels-downstream) more useful than sending an unexplained number to the next operator.

## When evidence is missing, ask for the smallest useful evidence object

A precise request gives the recipient a fact to establish and a document to find. It also makes clear which part can be reused from existing evidence.

| If you cannot establish… | Ask for… | Do not substitute… |
|---|---|---|
| Responsible operator identity or authority | Verified legal-entity information and the relevant written mandate or registration evidence | A guessed entity or a brand name alone |
| Place or date of manufacture | Production, release or lot-genealogy record for the represented battery or batch | Company address, document date or invented manufacturing day |
| Chemistry or detailed composition | Applicable engineering BOM/material record plus the supplier declaration or analytical evidence needed | Chemistry family, marketing name or neighbouring SKU |
| A test-derived performance value | Report or diagnostic record for the represented model or battery, with method, units and conditions | A catalogue value from another variant |
| A regulated sustainability result | Applicable calculation or declaration pack, scoped inputs and required verification | Generic industry average or an undocumented formula |
| A current Article 14 health parameter | BMS output for the identified battery with parameter meaning and timestamp | Model average, design target or assumed starting observation |
| Lifecycle status or use event | Timestamped work order, event record or telemetry linked to the individual battery and responsible actor or device | An inference from age or missing data |

For example: “Please provide the released capacity test report for model X, revision B, covering the stated test conditions and identify the person who can approve it for the passport.” This is an illustrative request, not a claim about a real manufacturer.

Log what was requested, from whom, when and what would close the gap. A supplier's silence does not prove zero content, non-applicability or the absence of an internal record.

When public manufacturer information leaves a field unanswered, use [what goes in a battery passport when the manufacturer hasn't published the data](https://activatedigital.ai/knowledge/digital-product-passport/batteries/fields-no-maker-publishes-yet) to identify the next useful evidence request.

## What to do when two sources disagree

There is no safe universal rule that says “ERP wins”, “the latest file wins” or “the supplier certificate wins”. Check apparent conflicts in this order:

- Are both records about the same battery, model, variant, batch or item?
- [**Commission index:** Digital Product Passport for Batteries. Category and preparation guidance, including the V4 update dated 19 November 2026. Research check: 29 November 2026.](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/batteries_en)
- [**Official nonbinding guidance:** Digital Batteries Passport: data points by category, Version 4, 19 November 2026. Cover, change log and relevant rows, including 43 and 47–50. Use this edition alongside the applicable law. Research check: 29 November 2026.](https://single-market-economy.ec.europa.eu/document/download/cd1e5e6c-4a4a-4b99-995a-49eb6916187e_en?filename=Digital+Batteries+Passport+-+data+point+by+category.pdf)
- Are units, conditions and methods comparable?
- Which record was effective for the relevant date or lifecycle state?
- Which actor had authority to establish or approve the value?
- Can the difference be resolved from evidence without guessing?
If it cannot, keep the affected value **CHECK/UNKNOWN** and obtain the missing evidence. Retain both records and the decision. Absence of evidence is not zero, not “not applicable” and not permission to copy a nearby value.

### Worked example: three capacity values for one battery model

**Illustrative example only.** The values below are fictional and extend the distinction between model capacity, a test result and an individual observation. They are not manufacturer measurements or ActivateDigital performance results. Assume a rechargeable stationary industrial battery above 2 kWh, with a BMS.

| Record | What it supports | Candidate and approval treatment |
|---|---|---|
| Manufacturer datasheet, model X revision B: rated capacity 100 Ah and nominal voltage 51.2 V | Stated model ratings | Extract with document version and model identity. Engineering confirms the applicable released specification. |
| Laboratory report for one sample: measured capacity 98 Ah under its recorded conditions | A sample-specific measurement | Retain method, conditions and sample identity. Quality reviews its relationship to the rating; do not silently replace the rating. |
| BMS record for serial X-017 during service: remaining capacity 83 Ah at a recorded time | An observation concerning that individual battery | Keep the parameter definition and timestamp. The authorised lifecycle process governs the accepted update. |

The three numbers do not yet establish a contradiction. They describe different assertions. If the report's test conditions should establish the same rated value and expose a material discrepancy, that becomes an engineering issue to resolve rather than a reason to select the most convenient number.

Multiplying the stated ratings gives **51.2 V × 100 Ah ÷ 1,000 = 5.12 kWh**. That is a reproducible engineering estimate from rated inputs. Label it `RULE_DERIVED`, with the formula and assumptions. It does not establish measured usable energy, remaining energy or a legally accepted calculation for another field. Nor does dividing 83 by 100 establish every category's legally required health parameter: EV SOCE, for example, has its own meaning.

Once the relevant owners accept the supported facts, the governed record can retain the model rating, the sample test and the individual observation separately. The export can then be tested without losing why each value exists.

ActivateDigital's battery workflow starts from product identity and existing documents, so useful evidence can be reused and the remaining questions directed to their owners. [See Battery Passport software](https://activatedigital.ai/battery-passport-software) to assess the current beta workflow with your own evidence. The software's current offer is distinct from approval of your facts or proof that a live passport meets every obligation.

## A practical Battery Passport data-origin workflow

Start with one representative battery and make each handoff reviewable.

- **Establish identity and applicability.** Confirm the finished battery, category, model and individual identity. Record the legal clause, relevant date and guidance version for each field.
- **Acquire the best available evidence.** Reuse public manufacturer documents and controlled internal records. Request private evidence only where it adds something necessary.
- **Extract candidates with provenance.** Retain the original value and passage. Normalise units carefully. Record calculations separately from direct assertions.
- **Resolve differences.** Check meaning, scope, method, dates and authority. Leave unresolved candidates visibly unresolved.
- **Obtain the relevant approvals.** Assign the technical or business owner for each fact and the responsible operator for the passport. Record written delegation where another operator acts on its behalf. See [who approves the battery passport and may act on the operator’s behalf](https://activatedigital.ai/knowledge/digital-product-passport/batteries/passport-data-responsibility).
- **Maintain the governed record.** Store the accepted value with its evidence, approval, access class, effective version and update trigger.
- **Test the intended representation and service.** Record schema/profile version, input and result. Test permissions and lifecycle behaviour separately. A local structural check, an external API/profile test and EU Registry registration answer different questions.
- **Check readiness for lawful publication and continued use.** Confirm applicable content, accuracy, identity, permitted access and the operating arrangements for updates. Publish the appropriate view and retain change history.
A rejected JSON export may reveal a missing required property, an incorrect type or a profile mismatch. It does not by itself show that extraction failed. Equally, a structurally valid export does not demonstrate source truth, legal completeness, live authorisation or successful production registration.

This is where the commercial value becomes practical: less duplicate entry, clearer supplier requests and a known owner for the unresolved work. Reuse what the evidence supports, then ask for the specific private declaration or in-service input that only the responsible actor can provide.

For implementation sequencing, use [Battery Passport 2027 readiness](https://activatedigital.ai/knowledge/digital-product-passport/batteries/2027-readiness). To choose a different battery question, return to the [Battery Passport category hub](https://activatedigital.ai/knowledge/category/batteries).

## What would change this page

This page reflects the Commission's **V4 guidance dated 19 November 2026**, with a research review on **29 November 2026**. Review the source and ownership model when:

- The Batteries Regulation or Annex XIII changes the required information or its model/individual scope.
- Article 14 or Annex VII changes the specified BMS parameters.
- A delegated or implementing measure changes a calculation method, application date or required representation.
- New official technical rules prescribe a source or update mechanism that is currently an operational choice.
- The Article 77(9) instrument changes restricted-access implementation. Access entitlement must remain separate from evidence authority.
- New guidance or a revised technical profile changes the assumptions used in an export or test.
The August guidance launch remains historical context. Current field decisions should use V4 alongside the applicable law, keeping the source version with each mapping.

## Keep exploring

The questions this page usually raises next.

- [Next questionHow Do You Prepare a Battery Passport for February 2027 While Rules Move?Prepare for February 2027: establish scope, identity and evidence, then test access, lifecycle and Registry workflows with clear…→](https://activatedigital.ai/knowledge/digital-product-passport/batteries/2027-readiness)
- [Next questionWhich System Should Own Each Product Fact?Learn how to choose the authoritative source for each product fact, separate system of record from evidence and resolve conflicts…→](https://activatedigital.ai/knowledge/product-data/which-system-owns-each-fact)
- [Next questionWhat Does EN 18060:2025 Change for the EU Battery Passport?What EN 18060:2025 changed on 16 September 2026 for EV battery conformity evidence, and what it did not change for the EU Battery…→](https://activatedigital.ai/knowledge/digital-product-passport/batteries/en-18060-2025)
- [Next questionWhich Battery Passport Data Is Public, Restricted or Limited to Legitimate-Interest Users?Battery Passport access has three broad statutory routes across four Annex XIII information parts.→](https://activatedigital.ai/knowledge/digital-product-passport/batteries/access-rights)
- [Related readingWhat Goes in a Battery Passport When the Manufacturer Hasn't Published the Data?→](https://activatedigital.ai/knowledge/digital-product-passport/batteries/fields-no-maker-publishes-yet)

## Sources

- [**Binding law:** Regulation (EU) 2023/1542, consolidated text dated 13 August 2026. Articles 7, 8, 14, 77 and 78; Annex VI Part A, Annex VII and Annex XIII. Legal clauses take precedence over guidance and test profiles.](https://eur-lex.europa.eu/eli/reg/2023/1542/2026-08-13/eng)
- [**Commission index:** Digital Product Passport for Batteries, checked 28 October 2026. Records the 19 October guidance update.](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/batteries_en) European Commission
- [**Official nonbinding guidance:** Digital Batteries Passport: data points by category, v3.2, 19 October 2026. Cover and relevant tables checked against the downloaded PDF. Use this edition alongside the applicable law for current field decisions.](https://single-market-economy.ec.europa.eu/document/download/cd1e5e6c-4a4a-4b99-995a-49eb6916187e_en?filename=Digital+Batteries+Passport+-+data+point+by+category.pdf) Official guidance
- [**Historical context:** Commission guidance launch announcement, 21 August 2026. Retained as source history, not as the current field map.](https://single-market-economy.ec.europa.eu/news/guidance-support-preparations-digital-batteries-passport-2026-08-21_en) European Commission
- [**Binding Registry framework:** Commission Implementing Regulation (EU) 2026/1778, especially Article 8 and recital 16 on registration checks and substantive compliance.](https://eur-lex.europa.eu/eli/reg_impl/2026/1778/oj) Delegated or implementing act
- [**Official nonbinding clarification:** Commission Battery Passport FAQ, first edition, manuscript completed September 2026, checked 28 October 2026. Sections 2, 6 and 8. The dynamic-data discussion above is an editorial paraphrase, not the legal text.](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/eu-digital-product-passport-faq-batteries_en)
- [**Official operational description:** The DPP Registry, checked 28 October 2026. Indexing and decentralised hosting.](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/dpp-registry_en) European Commission
- [**Industry technical testing:** BatteryPass-Ready changelog, 16 October 2026, schema v2.0.1 and profile/API testing. This is a non-government technical source.](https://batterypass-ready.gefeg.com/changelog)
- **Product offer:** [ActivateDigital Battery Passport software](https://activatedigital.ai/battery-passport-software), public beta description checked 28 October 2026. Cited for the offered workflow, not as independent certification or a verified completion-rate benchmark.

# Battery Passport document and schema tests: October 2026

Source: https://activatedigital.ai/knowledge/digital-product-passport/batteries/batterypass-ready-schema-test-2027
Last verified: 2 November 2026
Summary: **Short answer:** Our October 2026 work showed how existing battery documents can supply useful facts and expose the next evidence requests. The first-party study used public documents for 20 industrial batteries and a separate controlled test of five author-written maker-style packs. Its coverage and agreement measures are distinct from the historical schema checks below; none establishes a finished or compliant passport. For current scope and obligations, see [Battery Passport requirements](https://activatedigital.ai/knowledge/digital-product-passport/batteries).

- EU battery passports become mandatory on **18 February 2027** for industrial batteries over 2 kWh, electric vehicle batteries and light means of transport batteries.
- Public documents answered a real share of it, mostly identity and basic product data. They were never going to answer all of it.
- Adding the kinds of records a maker already keeps closed most of the rest in our tests.

## Test dates, versions and legal context

BatteryPass-Ready announced its [v2.0 longlist and data model on 27 August 2026](https://thebatterypass.eu/news/now-published-data-attribute-longlist-v2-0-and-data-model-v2-0/). Our public documents were collected on 24 and 25 October; the controlled maker-pack run was on 26 October. The separate export record dated 26 October identifies **data model v2.0.1** and the stationary and other-industrial **February 2027 profiles**. February 2027 names the target profile, not the test date or a certification.

Context checked to 29 November 2026: the Commission's data-point guidance is [Version 4, dated 19 November 2026](https://activatedigital.ai/knowledge/digital-product-passport/batteries/71-data-points). It is non-binding guidance and is distinct from the BatteryPass-Ready schema. Use [Battery Passport requirements](https://activatedigital.ai/knowledge/digital-product-passport/batteries) for scope and obligations and [access rights](https://activatedigital.ai/knowledge/digital-product-passport/batteries/access-rights) for the current access position.

[EN 18060:2025 concerns battery performance and durability](https://activatedigital.ai/knowledge/digital-product-passport/batteries/en-18060-2025). It is separate from the horizontal DPP architecture standards mentioned in the v2.0 announcement.

## What we tested, and why on public data

We wanted to answer one question. Can a resolver work through the BatteryPass-Ready schema field by field and say, for each field, where the value should come from and whether it was found?

We used public maker documents so readers could inspect the source material and challenge our interpretation. A business preparing its passport will also need controlled internal records and the relevant approvals. The responsible economic operator must ensure that the passport information is accurate, complete and up to date under [Article 77(4)](https://eur-lex.europa.eu/eli/reg/2023/1542/oj). An exact repeat of our historical results would need the matching inputs, schema version, outputs and comparison ledger; the available records do not establish an independent rerun.

So this is an open test of the approach, not a claim that public data is enough. Here's what it showed.

## What did the test find?

**Existing documents supplied useful facts and made the remaining work more specific.** Public documents helped establish identity and basic product data. In the separate controlled test, five authored maker-style packs supported 224 of 260 rows marked ready or proposed, about 86%. Proposed values still needed review, and the run found errors and open items. The two exercises used different required sets, so they do not form a single completion funnel.

The remaining work needs a named owner and a specific request: confirm the responsible operator, obtain the relevant production and test records, resolve conflicts, review proposed values and arrange applicable individual-battery observations. Our test does not show that every remaining value is already held.

The public-document study found supporting wording for 341 of 805 assessed values; after the weakest evidence group was excluded, the figure was 265 of 685. An earlier actual-fill run reached 206 of 805. In the authored maker-pack test, 180 of 200 held rows matched the inputs, 90% agreement on those held rows. Dividing the same 180 matches by all 260 maker-test rows gives about 69.2%: derived arithmetic, not another measured accuracy result. The method and limits below explain the different denominators.

- Every field we tested could be traced to a type of evidence: a public document, a record the maker holds, a business decision or a reading from the battery in use.
- Public documents answered a real share of it, mostly identity and basic product data. They were never going to answer all of it.
- The authored maker-style packs supplied additional evidence in a controlled test; their ready or proposed coverage still needed review.
- Open work included operator confirmation, production evidence, applicable readings from use and errors in our own extraction or interpretation.
- Running the schema end to end also showed a few places where the schema itself could be tightened. We've shared those with its authors.

## What do battery makers already publish?

We reviewed public documents for 20 real industrial batteries over 2 kWh: datasheets, manuals and safety information. The strongest public starting point was product identity: who made the battery, how the model is identified and its chemistry.

Technical specifications helped too, but coverage varied. A document could give capacity or nominal voltage without the test conditions another requirement needs. A product family table could hold useful numbers without making clear which value belongs to the battery in question.

The pattern across passport sections was more useful than any ranking of makers.

| Passport section | What the public documents offered | What still needed attention |
|---|---|---|
| Identity and product data | Manufacturer and model information were widely available | Manufacturing location and production date were much less visible |
| Performance and durability | Capacity, voltage and some lifetime information gave a starting point | Test conditions, resistance and efficiency later in life were less consistently documented |
| Materials and composition | Chemistry was commonly stated and some safety documents listed substances | Detailed composition needed more specific evidence |
| Circularity and dismantling | Manuals sometimes covered dismantling, disposal or recycling | Spares contacts and evidence for some circularity values were less visible |
| Safety | Some documents described extinguishing agents and handling precautions | Each statement still had to match the battery and the information requested |
| Labels and declarations | Some public sets included declarations or marking information | A general document did not necessarily establish the required declaration or marking |
| Data from use | Documents described a model's rated or starting performance | They could not show the later history or condition of an individual battery |

These are findings about the documents in our sample. A missing public document doesn't mean a maker lacks the information internally. Nor should every part of a passport be open to every visitor: the regulation gives some data to the public and some only to people with a legitimate interest. See [who can see battery passport data, and which parts](https://activatedigital.ai/knowledge/digital-product-passport/batteries/access-rights).

## Who is public battery data useful for?

For a maker, public documents are a quick inventory: what's already written down, and what has to come from inside the business. For others in the chain, public data is the only starting point they have:

- **Importers and distributors** who place batteries on the EU market but don't hold the maker's production records.
- **Retailers and marketplace sellers** who need to know what a passport will contain before they list a product.
- **Buyers** checking a supplier's readiness before they sign.
For all of them, knowing which facts are public and which must be requested is the first practical step.

## Why isn't a datasheet enough for a battery passport?

A datasheet is written to help someone choose and use a product. A passport brings together facts from across the product's life, so the evidence naturally sits in several places.

Production holds the batch record. Engineering holds material specifications. The test team holds the report behind a performance claim. Whoever owns product documentation holds the declaration and label artwork. Service records show what happened after the battery went into use.

The scope of each record matters. A document revision date isn't a manufacture date. An office address isn't the factory location. A result for one variant doesn't automatically apply to another in the same range.

For more on these distinctions, see [where battery passport data comes from](https://activatedigital.ai/knowledge/digital-product-passport/batteries/data-origins).

## What changes when a maker's own records are added?

To see how much the records a maker already keeps would add, we built test packs containing the kinds of documents used in industry: manufacturing information, composition details, performance evidence and safety or end-of-life information. We wrote these packs ourselves to represent real records. They weren't supplied or endorsed by any manufacturer.

Across five test batteries, with the packs available, 224 of 260 required rows were marked ready or proposed, about 86%. That's coverage, not accuracy: a proposed value still needs review. Checked against the values we had placed in the packs, 180 of 200 held rows matched, 90%. The run also found real errors and some blank proposals, which we've since worked on.

The conclusion is specific. Adding the records a maker normally holds brings most of the passport into reach. It doesn't tell us what happens with every maker's real technical file. That's the next test, and it needs a maker willing to run it with us.

## What did testing the BatteryPass-Ready schema teach us?

Working through the BatteryPass-Ready data model and schema exposed questions about how evidence is represented. We shared feedback with its authors to help the model develop.

Starting evidence belongs in the preparation plan. For an applicable capacity, resistance or health value, establish the battery category, information level and required test or measurement method. End-of-line or other controlled test records may be needed; a datasheet rating does not establish an individual battery's observed condition. The [Commission battery FAQ, questions 8.5 and 8.6](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/eu-digital-product-passport-faq-batteries_en), distinguishes initial status and applicable performance and durability information from values generated through use. Plan those records using [the data-origins guide](https://activatedigital.ai/knowledge/digital-product-passport/batteries/data-origins) and [the readiness guide](https://activatedigital.ai/knowledge/digital-product-passport/batteries/2027-readiness).

Other findings were about how the schema handles values that legitimately don't exist yet for a new battery, and how a passport records a change after it is first published. We've shared the detail, with suggested changes, directly with the schema's authors so it can feed into a future version.

### Historical validation record: 26 October 2026

The separate ActivateDigital export README and local validation report record **eight selected files: three public-document examples and five authored maker-style examples**. The three public examples were deliberately selected from the 20-battery study for their higher required-value coverage. None of the eight passed the reported local check against the v2.0.1 February 2027 profiles. The recorded method used JSON Schema Draft 2020-12, jsonschema 4.25 and format checks. The BatteryPass-Ready web checker had not been run.

Missing fields and validator errors are different counts. For example, Test battery B had 31 of 110 required leaves present and 79 missing. The report lists 36 required-error objects plus one other error for joined contact values. The resulting 37 error objects are not 37 missing leaves.

These are reported historical outcomes for the selected exports. The exact old schemas and complete run ledger are unavailable for independent reproduction, and no schema check was rerun for this account. The record does not establish current production performance or the outcome for every battery in the study. The document-coverage results remain separate.

## What's still missing once the documents are in?

The remainder isn't one pile of missing PDFs.

Some information belongs to the responsible business. The operator placing the battery on the market can't safely be inferred from the manufacturer's name on a datasheet. The business has to confirm its own role and details.

Some belongs to production. Where a model is made at more than one site, a general description can't say where a particular batch was made. The record has to follow the battery.

Some belongs to the battery in use. A model's expected lifetime isn't an individual battery's history. Rated capacity isn't capacity after use. Starting values have to stay distinguishable from later readings, and each later reading needs its date and its source. Article 77(7) specifies a new passport linked to the original following preparation for re-use, preparation for repurposing, repurposing or remanufacturing. Ordinary reuse or repair does not automatically trigger that rule: see [battery passport after reuse, repurposing or remanufacturing](https://activatedigital.ai/knowledge/digital-product-passport/batteries/second-life).

And some gaps were our own: information present in a pack that our engine left unresolved or read wrongly. Those are ours to fix, and we report them as such rather than blaming missing maker data.

## What should makers do before 18 February 2027?

From **18 February 2027**, Article 77 requires a passport for each EV battery, each LMT battery and each industrial battery above 2 kWh placed on the market or put into service. The capacity threshold applies to industrial batteries. Our study concerned industrial batteries, so its figures should not be carried across to EV or LMT batteries. See [Regulation (EU) 2023/1542, Article 77 and Annex XIII](https://eur-lex.europa.eu/eli/reg/2023/1542/oj).

For a business preparing for that date, the passport is an evidence and ownership task as much as a publishing one. A useful order:

- Confirm the category and intended use of the battery.
- Collect its public documents and the internal records behind them, including end-of-line test results.
- Check which facts apply to the model, the batch and the individual battery.
- Give each open fact an owner and a specific evidence request.
- Review the resulting record, including proposed values and conflicts.
- Plan how readings from use will be added over the battery's life.
Our [battery passport 2027 readiness guide](https://activatedigital.ai/knowledge/digital-product-passport/batteries/2027-readiness) covers the wider preparation.

## How we ran the test, and its limits

The public-document study covered 20 real industrial batteries, mostly stationary storage, so the sample doesn't represent the whole industrial market. Documents were collected on 24 and 25 October 2026.

The study found supporting wording for 341 of 805 assessed values, about 42%. That's an upper bound: a keyword match can exist without the exact usable fact. Removing the weakest evidence group left 265 of 685, about 39%. An earlier run that actually filled values reached 206 of 805, about 26%. That gap is why we separate information found in documents from information successfully filled.

The public-document figures exclude operator information and values that only arise in use. The maker-pack test used a different required set and counts proposed values, so its result isn't directly comparable with the public figures. The maker-pack run, on 26 October, built records but didn't publish them. These are our own tests, not an independent assessment of any manufacturer and not a guarantee of a finished passport.

### How to read the counts

| Count | What it measures |
|---|---|
| 32 | ActivateDigital's operational product field groups. |
| 71 | Numbered rows in Commission guidance Version 4, with category and timing conditions. |
| 110 / 101 | Required nested leaves reported for the historical stationary / other-industrial v2.0.1 profiles. |
| 28 / 21 | The report's live-use subsets, already included within those 110 / 101 leaves. |

These counting units are not interchangeable, and no complete versioned mapping between them is established here. The live-use labels are not a blanket exemption for a new battery's applicable starting information. The eight selected exports are not the whole 20-battery study, and the separate 27-battery missing-information review is a different population. The earlier 206/805 fill run has no established exact timestamp in the available record.

Readers can examine the public source documents and ask us about the method. Exact reproduction would require the matching source packs, schema files and hashes, output versions and row-by-row comparison ledger. The available historical records do not supply that complete chain, so the results here remain dated first-party reports.

## Frequently asked questions

### When does the EU battery passport become mandatory?

From 18 February 2027, for each EV battery, each LMT battery and each industrial battery above 2 kWh placed on the market or put into service. The threshold belongs to the industrial category. See [Battery Passport requirements](https://activatedigital.ai/knowledge/digital-product-passport/batteries) for the scope and separate obligation dates.

### Which version did the historical export check use?

The 26 October 2026 export README identifies BatteryPass-Ready data model v2.0.1 and its February 2027 stationary and other-industrial profiles. The project had announced v2.0 on 27 August 2026. February 2027 is the target profile label; it is not a later test date or a certification.

### Can public data supply a whole battery passport?

No, and that wasn't the aim. Public documents were the test bench because anyone can check them. They gave a useful start, mostly identity and basic product data. Production records, test evidence and readings from use have to come from the business and the battery itself.

### Why test on public data at all?

Public documents let readers inspect the evidence and challenge our interpretation. Reproducing the reported numbers also needs the exact historical inputs, schema, outputs and comparison ledger. Those complete run records are not supplied here, so this account does not claim an independent rerun.

### Does around 86% coverage mean a passport is ready to publish?

No. It includes proposed values that need review, it came from packs we wrote ourselves and the run found errors as well as open items. A business still has to check its own battery, evidence and requirements.

### What should I prepare for an industrial battery over 2 kWh?

Start with the exact model, its datasheet and manual, then gather the production, safety, composition and performance records your business already holds, especially end-of-line test results. Name an owner for each open fact and decide who will supply readings once the battery is in use.

No code? [Request access](https://activatedigital.ai/about#contact)

## Get a free passport check

Bring one battery model and the documents you already hold. We'll show what your evidence covers, what's still open and which records or decisions come next. [Request a free passport check](https://activatedigital.ai/about#contact).

[Assess the current Battery Passport software workflow](https://activatedigital.ai/battery-passport-software) to see how the beta uses existing documents, supported values and review. Your result depends on the battery and its evidence. You can also read [how a value is decided](https://activatedigital.ai/about#proof).

## Keep exploring

The questions this page usually raises next.

- [Next questionHow Do You Prepare a Battery Passport for February 2027 While Rules Move?Prepare for February 2027: establish scope, identity and evidence, then test access, lifecycle and Registry workflows with clear…→](https://activatedigital.ai/knowledge/digital-product-passport/batteries/2027-readiness)
- [Next questionWhere Do Battery Passport Data Points Actually Come From?Battery Passport data comes from multiple evidence families, not one database.→](https://activatedigital.ai/knowledge/digital-product-passport/batteries/data-origins)
- [Next questionWhat Are the 71 Battery Passport Data Points, and Which Are Actually Required?Which of the 71 Battery Passport guidance rows apply? Check category, legal conditions, timing, repeated information, model or…→](https://activatedigital.ai/knowledge/digital-product-passport/batteries/71-data-points)
- [Related readingWhat Goes in a Battery Passport When the Manufacturer Hasn't Published the Data?→](https://activatedigital.ai/knowledge/digital-product-passport/batteries/fields-no-maker-publishes-yet)

## Primary sources

- [Regulation (EU) 2023/1542, Article 77 and Annex XIII. EU law.](https://eur-lex.europa.eu/eli/reg/2023/1542/oj) EU law
- [BatteryPass-Ready, data attribute longlist v2.0 and data model v2.0, 27 August 2026.](https://thebatterypass.eu/news/now-published-data-attribute-longlist-v2-0-and-data-model-v2-0/)
- ActivateDigital, battery export README and local validation report, 26 October 2026. Historical first-party records for eight selected exports; reported local checks, with no web-check result or independent rerun.
- [European Commission, EU Digital Product Passport FAQ for Batteries. Non-binding guidance: questions 8.5–8.6 on starting information and section 9 on lifecycle changes.](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/eu-digital-product-passport-faq-batteries_en)
- [European Commission, Digital Batteries Passport: data points by category, Version 4, 19 November 2026. Non-binding guidance; 71 numbered rows with applicability conditions.](https://single-market-economy.ec.europa.eu/document/download/cd1e5e6c-4a4a-4b99-995a-49eb6916187e_en)
- [European Commission, harmonised standards under the EU Battery Regulation. EN 18060 performance and durability context. The specialist article explains the limits of its cited role.](https://single-market-economy.ec.europa.eu/single-market/goods/european-standards/harmonised-standards/eu-battery-regulation_en)

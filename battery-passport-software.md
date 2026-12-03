# EU Battery Passport software

Your battery documents, mapped for review across 32 operational field groups.

Start with a product number and a name, then add the documents you hold. From 18 February 2027, Article 77 requires a passport for each EV battery, each LMT battery and each industrial battery above 2 kWh placed on the EU market or put into service. [Article 77 and what it requires](/knowledge/digital-product-passport/batteries)

Last verified: 1 October 2026
Canonical: https://activatedigital.ai/battery-passport-software

Action: Build a Battery Passport (https://activatedigital.ai/workspace?create=batteries)

## Proof

- **32** fields in our operational battery model, each mapped to its source in Regulation (EU) 2023/1542. Not every field applies to every battery.
- **18 Feb 2027** statutory for the Article 77 categories. Adopted law, not a proposal. The date and its scope (https://activatedigital.ai/knowledge/digital-product-passport/batteries/2027-readiness)
- **4** information parts in Annex XIII. Access depends on the information, the reader and the permitted purpose. Public, restricted or limited (https://activatedigital.ai/knowledge/digital-product-passport/batteries/access-rights)

**No GTIN yet?** GS1 UK issues GTINs in the UK, with the barcodes that carry them. Your own GTINs are recognised by retailers and marketplaces worldwide, and they're what the GS1 Digital Link on a passport is built from. [Get one from GS1 UK](https://www.gs1uk.org/about-us/membership/get-a-barcode)

## From a product number to a reviewed battery record

Start with the least you have. Reuse the battery evidence you already hold (https://activatedigital.ai/knowledge/digital-product-passport/batteries/data-origins), review the mapped values and identify the remaining requests. What can be established depends on the battery, its category and the documents supplied.

- **01 Connect: A product number and a name** That's enough to start. A bill of materials, a cell datasheet, a test report or the conformity file take it further.
- **02 Build: Mapped to source, category and access** Each field to its legal source, battery category, applicability, access class and owner. You review, approve and add what's missing.
- **03 Activate: Prepare for publication** Take approved information into the next step. Publication also depends on the individual battery identity, applicable information and access arrangements.

**Put it to work.** The beta brings existing documents, supported values and owner review together. For a battery covered by Article 77 (https://activatedigital.aihttps://eur-lex.europa.eu/eli/reg/2023/1542/oj), the passport must identify the individual battery, while reusing model information where applicable. Richer telemetry, health monitoring and collision detection are separate capabilities. Publishing a record does not by itself establish that every applicable duty has been met. Protect (coming) finds codes that have been copied, and isn't live yet.

See also: The whole journey on the homepage (https://activatedigital.ai/#how-it-works)

## What the Batteries Regulation fixes, and what it doesn't

Regulation (EU) 2023/1542 is adopted. From 18 February 2027 each light means of transport battery, each industrial battery with a capacity greater than 2 kWh and each electric-vehicle battery placed on the EU market or put into service must have an electronic battery passport. Portable cells aren't in that list.

What's still arriving is implementation detail. Dates, delegated acts and current status (https://activatedigital.ai/knowledge/digital-product-passport/timeline) live in Knowledge and are kept current there.

See also: (EU) 2023/1542 requirements, status and scope (https://activatedigital.ai/knowledge/category/batteries)
See also: EN 18060:2025 and the battery passport (https://activatedigital.ai/knowledge/digital-product-passport/batteries/en-18060-2025)

### A date you can build against

18 February 2027 is the passport date for the Article 77 categories. Begin with the evidence in your existing files and identify what your battery still needs.

## The 32 fields, in full

The 32 groups below organise the information the engine builds and you review. The law determines which information is required for the battery and when; the operational model is not a complete statutory checklist.

- **Identity and operator** The unique identifier, the passport registrant or responsible party, the manufacturer's name or registered trade name, and a postal address with a single contact point.
- **The battery and where it was made** Battery category, model identification with batch, serial or product number, manufacturing plant location, manufacturing month and year, weight, capacity and chemistry.
- **Materials, substances and safety** Hazardous substances other than mercury, cadmium or lead, the usable extinguishing agent, critical raw materials above 0.1 per cent by weight, and renewable content share.
- **Performance and limits** Minimum, nominal and maximum voltage each with its temperature range, original power capability, power limits, storage temperature range with its reference test, and internal cell and pack resistance.
- **Lifecycle, service and conformity** Separate-collection marking, the EU declaration of conformity, waste prevention and management information, detailed cathode, anode and electrolyte composition, component part numbers, replacement-spares contact details, dismantling information with cell count and layout, safety measures, compliance test report results and whether the battery is original, repurposed, re-used, remanufactured or waste.

Article 77 includes this information to the extent applicable to the battery category and subcategory, so applicability is part of the mapping rather than an afterthought. We call the 32 our operational model for that reason, not because the law is vague.

The 32 operational groups organise our workflow; the Commission's 71 guidance rows have different applicability and timing. For the separate nested-value counts, see the October 2026 schema tests (https://activatedigital.ai/knowledge/digital-product-passport/batteries/batterypass-ready-schema-test-2027#how-to-read-the-counts).

## Why this rather than a field list in a spreadsheet

ActivateDigital brings your existing battery documents into one review workflow: map supported information, see its source, approve what is usable and request what is missing. See what the source-coverage and schema tests actually found (https://activatedigital.ai/knowledge/digital-product-passport/batteries/batterypass-ready-schema-test-2027) for the dated evidence and its limits.

- **71 is a map, not a checklist** The Commission's Version 4 guidance, dated 19 November 2026 (https://activatedigital.aihttps://single-market-economy.ec.europa.eu/document/download/cd1e5e6c-4a4a-4b99-995a-49eb6916187e_en), organises information into 71 numbered rows. Their applicability and timing differ; they are not 71 identical duties for every battery. Other side: The guidance says itself that it doesn't extend the obligations created by legislation. What the 71 are (https://activatedigital.ai/knowledge/digital-product-passport/batteries/71-data-points)
- **Model facts and battery facts are different jobs** Article 77 carries information about the battery model and information specific to the individual battery, including data produced by its use. One is stable. The other changes over the battery's life. Other side: A flat field list hides that exactly where per-unit data starts to matter. When lifecycle data needs item-level identity (https://activatedigital.ai/knowledge/guides/when-lifecycle-data-needs-item-level-identity)
- **Access class is a property of the field** Annex XIII splits the passport across four points. Point 1 is public. Point 2 is restricted model information. Point 3 is compliance test results for notified bodies, market surveillance and the Commission. Point 4 is individual performance, state of health, status and use. Other side: The record carries the access class from the start rather than bolting permissions on at publication.
- **A second life gets its own passport** Article 77(7) requires a new passport, linked to the original, once a battery has been prepared for re-use, prepared for repurposing, repurposed or remanufactured. Responsibility moves to the operator placing it on the market. Other side: Simple re-use isn't in that trigger list, so the record keeps the operation rather than one word. What happens after reuse (https://activatedigital.ai/knowledge/digital-product-passport/batteries/second-life)

## Where the individual battery is the commercial question

For covered batteries, individual identity is the starting point. Reusable model information and battery-specific observations have different roles. A governed record can organise that evidence; it does not establish battery condition without suitable measurements.

- **One identity per unit** The passport identifies one physical battery. A product-level GTIN alone does not do that. Model facts can be reused where applicable; state of health and use information stay linked to that battery.
- **Protect (coming)** finds codes that have been copied. Not live yet. How Activate&Track works (https://activatedigital.ai/activate-track)
- **Keep successor passports linked** For the operations listed in Article 77(7), the new passport must link to the original. Record the operation explicitly. Ordinary resale, repair or reuse does not automatically trigger that rule.

## What we will and won't call these

The 32 are ActivateDigital's operational model: the fields the engine builds against, each mapped to its legal source in Regulation (EU) 2023/1542. The legal anchor is Article 77 with Annex XIII, and Article 78 sets the technical design and operation requirements.

**What we won't claim** Not that all 32 apply to every battery, and not that the 32 are a statutory list. Review proposed values against their evidence and keep unsupported values unresolved.

## Bring one battery

Batteries is live in the Workspace today. Start from a product number and a name, and see how much of the 32 is already answered. When it's built, see how registration in the EU Registry works (https://activatedigital.ai/knowledge/regulation/how-to-register-a-dpp-eu-registry). Battery preparation is in beta. Bring a bill of materials, datasheets or test reports and agree readiness and acceptance criteria for your battery (https://activatedigital.ai/knowledge/digital-product-passport/batteries/2027-readiness) before publication.

# EU Battery Passport software

32 fields. One battery. 18 February 2027 is already law.

Regulation (EU) 2023/1542 is adopted. From 18 February 2027 each LMT battery, each industrial battery above 2 kWh and each EV battery needs a passport. [Article 77 and what it requires](/knowledge/digital-product-passport/batteries)

Last verified: 1 October 2026
Canonical: https://activatedigital.ai/battery-passport-software

Action: Build a Battery Passport (https://activatedigital.ai/workspace?create=batteries)

## Proof

- **32** fields in our operational battery model, each mapped to its source in Regulation (EU) 2023/1542. Not every field applies to every battery.
- **18 Feb 2027** statutory for the Article 77 categories. Adopted law, not a proposal. The date and its scope (https://activatedigital.ai/knowledge/digital-product-passport/batteries/2027-readiness)
- **4** access points in Annex XIII. Who may read a field is a property of the field. Public, restricted or limited (https://activatedigital.ai/knowledge/digital-product-passport/batteries/access-rights)

**No GTIN yet?** GS1 UK issues GTINs in the UK, with the barcodes that carry them. Your own GTINs are recognised by retailers and marketplaces worldwide, and they're what the GS1 Digital Link on a passport is built from. [Get one from GS1 UK](https://www.gs1uk.org/about-us/membership/get-a-barcode)

## From a product number to a live battery passport

Start with the least you have. Every one of the 32 is discoverable from something a battery maker already holds (https://activatedigital.ai/knowledge/digital-product-passport/batteries/data-origins), so a blank is a gap to close rather than a fact about the future.

- **01 Connect: A product number and a name** That's enough to start. A bill of materials, a cell datasheet, a test report or the conformity file take it further.
- **02 Build: Mapped to source, category and access** Each field to its legal source, battery category, applicability, access class and owner. You review, approve and add what's missing.
- **03 Activate: Live in one click** Click Print and the passport goes live on dppcode.org at its GS1 Digital Link, with access classes carried from the start.

**Put it to work.** A live battery passport is a complete result. If you need it, the same identity can go down to each battery, with state of health and use data attached. That part is in beta. Protect (coming) finds codes that have been copied, and isn't live yet.

See also: The whole journey on the homepage (https://activatedigital.ai/#how)

## What the Batteries Regulation fixes, and what it doesn't

Regulation (EU) 2023/1542 is adopted. From 18 February 2027 each light means of transport battery, each industrial battery with a capacity greater than 2 kWh and each electric-vehicle battery placed on the EU market or put into service must have an electronic battery passport. Portable cells aren't in that list.

What's still arriving is implementation detail. Dates, delegated acts and current status (https://activatedigital.ai/knowledge/digital-product-passport/timeline) live in Knowledge and are kept current there.

See also: (EU) 2023/1542 requirements, status and scope (https://activatedigital.ai/knowledge/category/batteries)
See also: EN 18060:2025 and the battery passport (https://activatedigital.ai/knowledge/digital-product-passport/batteries/en-18060-2025)

### A date you can build against

18 February 2027 isn't a consultation. The evidence for most of these fields is already sitting in the files on that bench.

## The 32 fields, in full

For a battery, the field set is already settled in law rather than proposed. These are what the engine builds and you review against.

- **Identity and operator** The unique identifier, the passport registrant or responsible party, the manufacturer's name or registered trade name, and a postal address with a single contact point.
- **The battery and where it was made** Battery category, model identification with batch, serial or product number, manufacturing plant location, manufacturing month and year, weight, capacity and chemistry.
- **Materials, substances and safety** Hazardous substances other than mercury, cadmium or lead, the usable extinguishing agent, critical raw materials above 0.1 per cent by weight, and renewable content share.
- **Performance and limits** Minimum, nominal and maximum voltage each with its temperature range, original power capability, power limits, storage temperature range with its reference test, and internal cell and pack resistance.
- **Lifecycle, service and conformity** Separate-collection marking, the EU declaration of conformity, waste prevention and management information, detailed cathode, anode and electrolyte composition, component part numbers, replacement-spares contact details, dismantling information with cell count and layout, safety measures, compliance test report results and whether the battery is original, repurposed, re-used, remanufactured or waste.

Article 77 includes this information to the extent applicable to the battery category and subcategory, so applicability is part of the mapping rather than an afterthought. We call the 32 our operational model for that reason, not because the law is vague.

## Why this rather than a field list in a spreadsheet

Most battery passport tooling starts from the Commission's 71 rows and gives you 71 empty boxes. Ours starts from what you already hold and fills them for you.

- **71 is a map, not a checklist** The Commission's August 2026 guidance breaks the requirements into 71 numbered implementation rows. Some are mandatory, some optional, some apply only in particular circumstances and some aren't filled as of February 2027. Other side: The guidance says itself that it doesn't extend the obligations created by legislation. What the 71 are (https://activatedigital.ai/knowledge/digital-product-passport/batteries/71-data-points)
- **Model facts and battery facts are different jobs** Article 77 carries information about the battery model and information specific to the individual battery, including data produced by its use. One is stable. The other changes over the battery's life. Other side: A flat field list hides that exactly where per-unit data starts to matter. When lifecycle data needs item-level identity (https://activatedigital.ai/knowledge/guides/when-lifecycle-data-needs-item-level-identity)
- **Access class is a property of the field** Annex XIII splits the passport across four points. Point 1 is public. Point 2 is restricted model information. Point 3 is compliance test results for notified bodies, market surveillance and the Commission. Point 4 is individual performance, state of health, status and use. Other side: The record carries the access class from the start rather than bolting permissions on at publication.
- **A second life gets its own passport** Article 77(7) requires a new passport, linked to the original, once a battery has been prepared for re-use, prepared for repurposing, repurposed or remanufactured. Responsibility moves to the operator placing it on the market. Other side: Simple re-use isn't in that trigger list, so the record keeps the operation rather than one word. What happens after reuse (https://activatedigital.ai/knowledge/digital-product-passport/batteries/second-life)

## Where the individual battery is the commercial question

Once per-unit data matters, identity stops being a labelling detail. The same record can carry one identity per physical battery and make reuse of that identity visible.

- **One identity per unit** issued and resolvable, so state of health and use data attach to a battery rather than to a model.
- **Protect (coming)** finds codes that have been copied. Not live yet. How Activate&Track works (https://activatedigital.ai/activate-track)
- **The passport keeps the chain** original and second-life passports stay linked, with the operation that created the new one recorded.

## What we will and won't call these

The 32 are ActivateDigital's operational model: the fields the engine builds against, each mapped to its legal source in Regulation (EU) 2023/1542. The legal anchor is Article 77 with Annex XIII, and Article 78 sets the technical design and operation requirements.

**What we won't claim** Not that all 32 apply to every battery, and not that the 32 are a statutory list. Whatever the engine can't prove is flagged for you to confirm, never invented.

## Bring one battery

Batteries is live in the Workspace today. Start from a product number and a name, and see how much of the 32 is already answered. When it's built, see how registration in the EU Registry works (https://activatedigital.ai/knowledge/regulation/how-to-register-a-dpp-eu-registry).

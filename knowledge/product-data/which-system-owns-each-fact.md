# Which System Should Own Each Product Fact?

Source: https://activatedigital.ai/knowledge/product-data/which-system-owns-each-fact
Last verified: 3 December 2026
Summary: Learn how to choose the authoritative source for each product fact, separate system of record from evidence and resolve conflicts between ERP, PIM and suppliers.

## In 60 seconds

Do not choose one system to be the source of truth for every product fact.

- For each fact define the scope, system of record, source of evidence, business owner and published representation.
- A PIM can be the controlled publishing layer without being the original authority for every fact. It can publish a claim without proving it.
- A destination is not automatically the authority. A marketplace showing the wrong weight does not become authoritative because customers can see it.
- Resolve conflicts on definition, scope, evidence, freshness and nominated authority, not system rank. Keep the losing evidence.
- A DPP platform should not automatically become the master product database merely because it exposes product information.
Choose an **authoritative source by fact**.

For each important fact, define:

- **fact scope**: model, variant, SKU, batch or item
- **system of record**: where the governed value is maintained
- **source of evidence**: what supports the value
- **business owner**: who is accountable for resolving it
- **published representation**: which controlled value is sent to ecommerce, retailers, labels, compliance outputs or passports.
A PIM can be the controlled publishing layer without being the original authority for every fact. An ERP can hold the commercial master record without proving a product claim. A supplier portal can contribute evidence without automatically winning a conflict.

The useful architecture is not "one database owns everything".

It is:

**one governed answer for each fact, with authority and evidence made explicit.**

## One more ownership question appears when regulation is involved

This page answers **where the business should govern a fact internally**. A second question starts when the same value has to appear in an EU regulatory system: *which legal record is using it, and for what purpose?*

Those are not the same ownership decision. A PIM or PLM can be the controlled source for an identifier or composition while SCIP, EPREL, EUDR, an EPR register or a DPP each creates its own legal or operational record around that fact.

Do not solve that by making the authority database your universal master system. Keep the governed business fact, its evidence, the system-specific record ID and the published representation distinct. The cross-system equivalence test and living matrix are on [Product Data Across EU Systems](https://activatedigital.ai/knowledge/product-data/eu-product-data-systems).

## Why one master system is not the whole answer

Product information is created for different reasons.

Engineering creates technical specifications.

Suppliers provide declarations.

Laboratories produce test results.

ERP manages commercial and operational records.

PIM manages structured product content.

DAM manages media assets.

Commerce platforms manage sellable listings.

Compliance systems manage regulatory status and evidence.

WMS manages stock and movement.

Trying to make one of these systems the original authority for every field usually confuses two different jobs:

- **where the organisation wants to publish a controlled value**
- **where the truth for that value originates**
A governed product layer can still be useful. The mistake is assuming that the layer itself proves every fact inside it.

### Four roles can sit behind one governed value

For a single product fact, four roles can all be legitimate without being interchangeable:

- **originator:** the actor or process at which the fact first becomes true
- **current holder:** the organisation that has the value or evidence now
- **internal system of record:** the controlled place where your organisation maintains its approved answer
- **downstream publisher:** the system or channel that exposes the approved representation
NIST’s manufacturing traceability meta-framework is explicitly designed for verifiable data linked across disparate manufacturing ecosystems without requiring one central repository. That matches the practical architecture here: finding a value in a supplier portal, PIM or ERP does not by itself tell you where the fact originated.

This page covers the third role, the internal system-of-record decision. For the cross-company question, use the separate guide to [where the fact becomes true, who holds it and what evidence establishes it](https://activatedigital.ai/knowledge/evidence/where-product-facts-become-true).

## System of record

A **system of record** is the governed place where the organisation maintains the approved value for a defined purpose.

Examples might include:

- ERP for legal entity or commercial master data
- PLM for an approved product specification
- PIM for controlled product content
- compliance system for certificate status
- DAM for approved product imagery
- WMS or ERP for stock.
These are examples, not universal assignments.

The right system depends on the organisation, process and fact.

## Source of evidence

A **source of evidence** is what establishes why a factual claim should be trusted.

That can be different from the system of record.

Example:

`recycled_content = 35%`

The PIM may store and distribute the value.

But the PIM does not itself prove the 35%.

Evidence may be:

- supplier certificate
- chain-of-custody record
- bill of materials
- test result
- approved calculation
- regulatory declaration.
**A database can store a claim. Evidence is what supports the claim.**

W3C's PROV model is useful background here because it treats provenance as information about the entities, activities and agents involved in producing data. It supports the general discipline of retaining origins, derivations and versions.

## Business owner

Systems do not resolve every ambiguity by themselves.

An important fact should normally have an accountable owner or owning function.

That does not mean adding a committee to every field.

For a material fact, the minimum useful ownership might be:

- accountable function
- approved system of record
- evidence source
- escalation route when evidence conflicts.
Examples:

- composition: product development or technical/compliance
- price: commercial or finance
- inventory: supply chain
- certification status: compliance or quality
- product imagery: brand/content operations.
The function names will differ by organisation.

## Publication destination

The same governed fact may be sent to several destinations:

- ecommerce
- marketplace
- retailer feed
- printed label
- product specification
- customs or trade process
- compliance system
- Digital Product Passport
- customer service
- internal analytics.
A destination is not automatically the authority.

If a marketplace has the wrong weight, the marketplace should not become authoritative merely because customers can see it.

The organisation needs a controlled published representation generated from the approved fact.

## Representation and exchange layers do not have to become the source of truth

Adding a DPP, digital twin, AAS or data-space connector does not require the organisation to move authority for every fact into the new layer.

A common pattern is the opposite:

- ERP, PIM, PLM, quality or compliance systems remain authoritative for the facts they already govern;
- evidence systems continue to hold the documents or observations that support those facts;
- an AAS or digital twin represents selected information in a reusable industrial form;
- a DPP publication layer assembles the regulated view;
- a data-space connector exchanges an authorised subset with another organisation.
So the same value may appear in several places without several competing owners.

The control that matters is provenance. Each representation should be able to point back to the governed source, scope, evidence and effective version rather than quietly becoming a fresh master copy. If a composition value changes in PLM, for example, the architecture should define how the AAS, DPP and exchange views are refreshed. It should not require three independent teams to decide the composition again.

"Single source of truth" is most useful at fact level, not system level. An organisation can have several authoritative systems as long as each important fact has a defined owner and downstream representations do not overwrite that authority by accident.

For the difference between representation layers, see [DPP vs digital twin vs AAS](https://activatedigital.ai/knowledge/product-data/dpp-vs-digital-twin-aas). For cross-company exchange, see [what a data space is and how Catena-X fits DPP architecture](https://activatedigital.ai/knowledge/product-data/data-spaces-catena-x).

## A practical authority matrix

This is an example framework, not a universal architecture.

| Product fact | Likely system of record | Likely evidence source | Typical business owner | Common consumers | Common conflict |
|---|---|---|---|---|---|
| Legal entity name | ERP/master data | corporate/legal records | Finance/legal | invoices, labels, compliance | old trading name in PIM |
| Model/style name | PIM/PLM | approved product master | Product/content | ecommerce, catalogues | marketing rename not reflected in ERP |
| Composition | PLM/PIM/compliance layer | supplier declaration, BOM, test | Product technical/compliance | label, ecommerce, DPP | supplier declaration differs from test |
| Dimensions | PLM/PIM | CAD/specification or controlled measurement | Product development | ecommerce, logistics | shipping dimension mixed with product dimension |
| Weight | ERP/PIM/PLM depending purpose | specification or measurement | Product/supply chain | ecommerce, freight, compliance | net and gross weight conflated |
| Country of manufacture | ERP/compliance/supply-chain master | manufacturing record, supplier evidence | Supply chain/compliance | customs, labels, product pages | supplier HQ mistaken for factory country |
| Supplier | ERP/procurement | approved supplier record, PO, contract | Procurement | planning, traceability | historic supplier overwrites current lot supplier |
| Certification status | Compliance/QMS | certificate and scope | Compliance/quality | product claims, DPP, retailer | certificate expired but PIM still says certified |
| Product image | DAM | approved asset and usage rights | Brand/content | ecommerce, retail | outdated pack image |
| Inventory | ERP/WMS | physical receipts and movements | Supply chain | ecommerce availability, planning | PIM quantity copied manually |
| Price | ERP/commerce/pricing engine | approved price rule/list | Commercial/finance | channels, customers | local market price mistaken for base price |
| Carbon figure | sustainability/compliance calculation layer | method, input evidence, calculation | Sustainability/product | reports, product page, DPP | old result remains after method change |
| GTIN/barcode value | ERP/PIM/master data | GS1 allocation record | Master data/supply chain | retail, logistics | SKU copied into barcode field |
| Batch/lot | MES/ERP/traceability system | production event | Manufacturing/quality | recall, traceability | batch number treated as product identity |
| Care instruction | PLM/PIM | specification, test or approved rule | Product technical | label, ecommerce | marketing copy differs from technical instruction |

## One "single source of truth" can still be useful

The phrase is useful when it means:

Everyone consuming product data receives one governed current representation.

It becomes misleading when it means:

One application is the original authority and proof for every attribute.

A good pattern is:

**distributed authority at source** → **governed product-information layer** → **controlled outputs**

For example:

- PLM owns approved dimensions
- compliance system owns certificate status
- ERP owns legal entity record
- DAM owns approved images
- PIM assembles the controlled sellable product representation
- channels consume the approved output.
So the PIM can be central without pretending that every fact originated there.

## What happens when systems disagree?

Suppose:

- ERP weight: 510 g
- PIM weight: 495 g
- supplier portal: 500 g.
Do not choose the answer by system rank alone.

Use a conflict process.

### 1. Confirm the fact definition

Are all three values measuring the same thing?

- net product weight
- packaged weight
- nominal specification
- measured sample?
A large share of "conflicts" are actually different facts with similar names.

### 2. Confirm scope

Are the values for:

- model
- one SKU
- one market
- one batch?
A correct batch value can look like a conflict with a correct model value.

### 3. Check evidence

What supports each value?

A recent controlled measurement may be stronger for actual net weight than an old supplier spreadsheet.

For another fact, an approved engineering specification may be the appropriate authority.

### 4. Check freshness and effective date

A value can be historically correct and currently obsolete.

### 5. Check nominated authority

The organisation should define which function can approve the resolved value for that fact type.

### 6. Preserve the conflict and resolution

For important facts, keep:

- conflicting values
- sources
- decision
- approver
- date
- reason.
Do not silently delete the losing evidence.

**When a Test Contradicts a [Supplier Declaration](https://activatedigital.ai/knowledge/evidence/supplier-evidence)** goes deeper on evidence conflicts.

## Authority is fact-specific

The strongest source depends on the question.

A supplier declaration may be authoritative evidence for a supplied material specification.

A laboratory result may be stronger evidence for a measured chemical or physical property.

A PLM record may be authoritative for the approved design.

An ERP record may be authoritative for the legal entity used in trade.

A DAM may be authoritative for the latest approved image.

There is no defensible universal rule such as:

Always trust ERP.

or:

PIM should own all product data.

The system should encode the authority policy **by fact class**.

## Evidence scope has to match fact scope

A certificate may cover:

- one model
- one factory
- one supplier
- one material
- one period.
It should not be stretched to prove a broader claim.

The same applies to tests, declarations and calculations.

If a supplier declaration proves composition for one variant, copying that value to all variants because they share a style ID isn't a system integration problem but a governance error.

So **Which Product Facts Belong at [Model, Variant and SKU](https://activatedigital.ai/knowledge/product-data/model-variant-sku-facts) Level?** comes before system ownership.

## Designing a governed product-information layer

A practical governed layer does not need to centralise every raw document.

It needs enough structure to answer five questions for important facts.

### What is the fact?

Use a controlled definition.

### Where is it true?

Model, variant, SKU, batch, item or another defined scope.

### What is the approved value?

The representation that downstream systems can use.

### Why should we trust it?

Evidence, provenance and authority.

### What happens when it changes?

Version, correction, new variant, batch event or new identity.

A useful minimum data contract might include:

- fact name
- value
- unit
- scope type
- scope identifier
- system of record
- source evidence reference
- owner
- effective date
- status
- last reviewed
- publication destinations.
This is an ActivateDigital governance recommendation, not a universal standard.

Whatever the authority matrix says, the layer has to [hold identity separately from the content under it](https://activatedigital.ai/#outputs), or every ownership decision has to be made again the next time a value changes.

## PIM, ERP, PLM, DAM and compliance systems: useful boundaries

### ERP

Often strong for:

- commercial master data
- legal entities
- inventory and operational records
- purchasing
- finance-linked data.
Not automatically the best home for rich product content or evidence.

### PIM

Often strong for:

- structured product attributes
- channel-ready content
- inherited product data
- enrichment
- controlled syndication.
Not automatically proof of a claim.

### PLM

Often strong for:

- product specification
- design
- engineering or development data
- BOM and approved technical changes.

### DAM

Often strong for:

- images
- video
- approved media versions
- rights and renditions.

### Compliance or QMS

Often strong for:

- certificates
- conformity status
- test evidence
- approval state
- regulatory scope.

### Ecommerce platform

Often strong for:

- channel listing
- merchandising
- channel price
- sellability state.
It is usually a publication destination for many facts rather than the original evidence source.

### DPP platform

A Digital Product Passport platform can assemble and publish regulated product information.

It should not automatically become the master product database merely because it exposes product information.

The correct role depends on architecture and the applicable regulation.

## Common mistakes

### Choosing one master system before defining the facts

You cannot decide authority well if "weight", "supplier" and "composition" are not precisely defined.

### Treating evidence documents as master data

A PDF certificate is evidence, not necessarily the controlled current product record.

### Treating the PIM as proof

The PIM can publish a claim without proving it.

### Letting the latest integration overwrite authority

A recently synced value is not automatically more trustworthy.

### Ignoring scope

A correct SKU value can conflict with an incorrectly inherited model value.

### No owner for conflicts

If no function can approve a resolution, duplicate systems become competing truths.

### Publishing before resolving material conflict

If the value matters to safety, compliance, claims or traceability, unresolved conflict should be visible internally rather than silently flattened.

## Direct questions

### Should ERP or PIM be the source of truth?

Not for everything. Assign authority by fact. ERP may be authoritative for some commercial or master data while PIM is the governed representation for structured product content.

### What is a system of record?

The governed system in which an approved value is maintained for a defined purpose.

### Can a PIM prove a product claim?

Not by itself. It can store and distribute the claim. Proof comes from the underlying evidence and controlled process.

### Who owns product composition?

There is no universal function. Product technical, compliance, sourcing or another accountable team may own it. Nominate the owner and evidence route.

### What if ERP and PIM disagree?

First confirm definition and scope, then compare evidence, freshness and nominated authority. Resolve deliberately and preserve the decision.

### Should compliance data live in the PIM?

Some controlled compliance attributes can be published through a PIM. Detailed evidence may remain in a compliance or document system. The architecture should connect them.

### Does every product fact need one owner?

Not every trivial field needs bureaucracy. Material product facts should have a clear accountable function and resolution route.

### Should DPP software become the master product database?

Not automatically. A DPP platform may be a regulated publication layer while authoritative facts continue to originate in ERP, PIM, PLM, compliance, supplier or evidence systems.

## Next question

Once fact scope and authority are defined, the next decision is:

**[When a Product Changes, Do You Overwrite the Fact, Version the Record or Create a New Product?](https://activatedigital.ai/knowledge/product-data/overwrite-version-or-new-product)**

## Keep exploring

The questions this page usually raises next.

- [CompareProduct data & architectureWhat happens when the authoritative fact changes?Next question→](https://activatedigital.ai/knowledge/product-data/overwrite-version-or-new-product)
- [CompareHow we knowWhat evidence supports the value your system publishes?Evidence / proof→](https://activatedigital.ai/knowledge/product-data/technical-file-to-governed-product-data)
- [Evidence behind thisRelated KnowledgeWhat should you do when two credible sources disagree?Deeper detail→](https://activatedigital.ai/knowledge/evidence/conflicting-values)
Also worth reading

- [CompareSmall businessHow to Organise Product Data Without a PIM: A Small-Business Operating ModelSee the small-business operating model for Shopify, spreadsheets and shared files.→](https://activatedigital.ai/knowledge/product-data/small-business-without-pim)

## Related

- [What Product Data Do AI Shopping Agents Need?](https://activatedigital.ai/knowledge/guides/ai-shopping-agents-product-data): what product data AI shopping agents need
- [Can One Product Identity Orchestrate Warranty, Repair and Returns?](https://activatedigital.ai/knowledge/guides/product-identity-warranty-repair-returns-orchestration):
- [EUDR: Dates, Geolocation Data and What Product Teams Actually Need](https://activatedigital.ai/knowledge/regulation/eudr): EUDR geolocation and due-diligence evidence
- [EU Textile EPR: Dates, Registration and the Product Data Behind Producer Fees](https://activatedigital.ai/knowledge/regulation/textile-epr): the product and market data behind textile EPR

## Sources and evidence basis

**Standards / authoritative references**

- [W3C PROV Overview](https://www.w3.org/TR/prov-overview/) and [PROV Primer](https://www.w3.org/TR/prov-primer/): provenance, entities, activities, agents, derivation and versioning
- [GS1 EPCIS](https://www.gs1.org/standards/epcis): distinction between master data and visibility event data and the use of event information for product movement/status
- [GS1 standards for identifiers and traceability](https://www.gs1.org/standards/id-keys/gtin)
**Documented system behaviour**

- [Shopify Help Centre: variants, SKUs, barcodes and variant-level attributes](https://help.shopify.com/en/manual/products/variants)
**Existing ActivateDigital Knowledge**

- [Passport Evidence: How We Know, and What a Blank Means](https://activatedigital.ai/knowledge/evidence)
- [When a Test Contradicts a Supplier Declaration](https://activatedigital.ai/knowledge/evidence/conflicting-values)
- [What You May Publish When You Do Not Know](https://activatedigital.ai/knowledge/evidence/stating-what-you-do-not-know)
- [Which Product Attributes Are Worth Fixing Once](https://activatedigital.ai/knowledge/guides/product-data-worth-fixing-once)
- Is Your Product Data Ready for a DPP?
The system ownership model in this article is an **ActivateDigital governance recommendation and synthesis**. It is not a mandated PIM/ERP architecture.

## For a small business

### What this looks like in a small business

You do not need a PIM team to separate system of record, evidence source, business owner and publication destination.

| Fact | Possible system of record | Evidence source | Publication destination | Human owner |
|---|---|---|---|---|
| GTIN / product identifier | controlled product master or identifier register | allocation record | ecommerce + channels | operations / product |
| Fibre composition | approved product specification | supplier specification or applicable evidence | ecommerce + labels | product / compliance |
| Country of origin | controlled product record | customs/origin documentation | channels where required | operations |
| Test-backed claim | governed fact register | test report scoped to the product | claims / passport where appropriate | compliance / responsible owner |

The examples are operating patterns, not universal assignments. The correct owner remains fact-specific.

A spreadsheet can be a controlled system of record if identifiers, definitions, ownership and change rules are explicit. A shared drive can hold evidence without becoming the system of record for the product fact. Shopify can be a publication destination without becoming the evidential owner.

### Suggested onward links

- [How to Organise Product Data Without a PIM](https://activatedigital.ai/knowledge/product-data/small-business-without-pim)
- [Digital Product Passport Readiness for Small Businesses](https://activatedigital.ai/knowledge/guides/small-business-dpp-readiness)
- [Which Product Facts Can a Small Business Verify Itself?](https://activatedigital.ai/knowledge/evidence/small-business-product-fact-observability)

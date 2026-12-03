# What is a textile Digital Product Passport?

Source: https://activatedigital.ai/knowledge/regulation/textile-product-passport
Last verified: 18 October 2026
Summary: A structured record of what a product is and what is known about it, reachable from the product itself through a code on the label. The mechanism is in force. The textile content rules are not, and the gap between those two sentences is where most of the confusion in this subject lives.

## In 60 seconds

A textile Digital Product Passport is a structured record of what a garment is and what is known about it. It is reachable from the garment itself through a code on the label. The mechanism is in force. The textile content rules are not.

- Article 9 of the Ecodesign for Sustainable Products Regulation establishes the passport. No delegated act for textiles has been adopted.
- The Registry implementing regulation governs registration for products whose applicable law requires it. The infrastructure does not itself create a textile passport duty.
- The registry portal has been operational since 20 July 2026.
- Adoption is not application. The eventual textile measure and its transition provisions will determine when its requirements apply.
- The rules on destroying unsold apparel and footwear concern unsold stock. They do not settle textile passport data requirements.
The Ecodesign for Sustainable Products Regulation creates the passport, the unique product identifier and the carrier, and it is in force. What a pair of jeans has to carry needs a textile delegated act, and none has been adopted.

## What the object is

A Digital Product Passport is a record attached to a product, holding structured information about that product, reachable by anyone who scans the code on it. For a garment that means a [data carrier](https://activatedigital.ai/knowledge/passport/choosing-a-carrier-that-still-works) on a swing tag or a sewn-in label, a unique identifier inside it and a service that answers when the identifier is presented.

The [Ecodesign for Sustainable Products Regulation](https://activatedigital.ai/knowledge/digital-product-passport) creates all three, and it is in force. Article 9 establishes the passport. Article 2(30) defines the [unique product identifier](https://activatedigital.ai/knowledge/fields/the-three-identifiers), Article 10 requires the passport to be connected through a data carrier to a persistent unique product identifier, Articles 9(2)(i) and 11(e) keep the passport available for at least the expected lifetime of the product, and Article 13 sets up the registry that stores the unique identifiers.

What the framework does not do is say what a pair of jeans has to carry. That comes from a [delegated act](https://activatedigital.ai/knowledge/regulation/what-a-delegated-act-decides) for textiles, and no such act has been adopted.

## What it connects to

The passport is the last link in a short chain, and each link is a different problem. The example below uses GS1 identification and a resolver. These are implementation choices, not universal mandates of the framework. The example below uses GS1 identification and a resolver. These are implementation choices, not universal mandates of the framework.

- **An identifier.** A GTIN is a common retail choice: the number behind a barcode. It identifies the trade item, rather than supplying the evidence about it.
- **An address.** A web address carries the identifier. GS1 Digital Link provides a structured way to write that address. Correct syntax alone does not show that the destination exists or that its product data is true.
- **A carrier.** The printed code itself, where error correction level, module size and quiet zone decide whether the thing still scans in five years on a garment that has been washed forty times.
- **A resolver, if used.** The service that directs a request to the relevant information. A GS1-conformant resolver distinguishes an invalid request from a valid request for an unknown identifier. A GS1 Digital Link URI can also lead directly to content without a resolver or a redirect.
What each layer does at the moment somebody scans, what a conformant resolver is required to do and the five things its standard does not specify at all are set out on [what happens when you scan](https://activatedigital.ai/knowledge/passport/what-happens-when-you-scan).

The reason the chain matters is permanence. A code printed into a garment in 2026 may still be used in 2032. The printed identifier and address stay with that garment, while a resolver can change where the request is sent. Replacing the physical label is a separate decision.

### Keep the identifier stable

For a GS1 implementation, use the [GTIN Management Standard](https://ref.gs1.org/standards/gtin-management/) to decide when a new trade item needs a distinct number. Its clothing example distinguishes style, colour and size. Keep the mapping between the identifier, its product scope and supporting evidence; a shared style does not establish shared material evidence for every variant.

## What is settled, and what is not

Three separate things get collapsed into one sentence constantly.

The three layers, and where each one currently stands.

| Layer | What it covers | Where it stands |
|---|---|---|
| The framework | That passports exist, what an identifier is, what a carrier has to do. | In force |
| The infrastructure | The registry, the portal that operates it and the standards work that supports it. | In force |
| The textile rules | Which attributes a textile passport carries, at what granularity, from when. | Indicative only |

For the next question, which textile products to prepare and what information to collect, see [textile DPP requirements and readiness](https://activatedigital.ai/knowledge/digital-product-passport/textiles).

Note the order of that table: the plumbing was legislated first.

### The Registry does not set a textile deadline

The Registry supports registration for products whose applicable law requires it. Its existence does not decide the textile dataset or create a textile application date.

The Registry portal became operational on [20 July 2026](https://activatedigital.ai/knowledge/digital-product-passport/timeline). Operational launch and the Registry implementing regulation's entry into force are separate events. Neither is the application date of a textile product rule.

The separate rules on [destroying unsold apparel and footwear](https://activatedigital.ai/knowledge/regulation/destroying-unsold-stock) concern unsold stock. Their scope and exceptions do not determine what belongs in a textile passport.

## When any of this applies

Use the [textile passport status page](https://activatedigital.ai/knowledge/status/textile-passport) for the maintained milestones, sources and distinction between current duties and planned rules.

Adoption is not application. The Commission's working plan gives an indicative adoption timetable. The eventual textile measure and its transition provisions will determine when requirements apply, separately from adoption and entry into force. A planning milestone is not a compliance deadline.

## What actually goes in one

Since the textile act does not exist, every published attribute set is an anticipation of it, including ours. The attributes we track were chosen from the framework, from the instruments that already apply to textiles and from what a passport has to hold to be useful to somebody other than the brand.

The evidence behind that set is unevenly distributed. Some fields are already in the business and need tidying. Some belong to a mill or a factory and cannot be produced by the brand alone. A few have no settled method behind them anywhere, and for those the correct behaviour today is to wait and record why.

The [field guide](https://activatedigital.ai/knowledge/fields) sets the whole set out with that difficulty on the face of the table.

## What a passport is not

It is not proof of compliance. A passport is a record of what is known about a product, and a complete-looking passport can sit on a product that meets nothing.

It is not a marketing surface. The audience includes a consumer, a recycler, a customs officer and a market surveillance authority. Three of those four have no interest at all in the brand story.

It is not a replacement for the label. Whether a passport eventually displaces any part of the sewn-in label is open, and nobody should be planning around an answer yet.

Nor is it the [AGEC product sheet in France](https://activatedigital.ai/knowledge/regulation/france-agec-product-sheet-vs-dpp), which is a separate national output.

And it is not an assertion that everything in it is true. The honest version distinguishes what resolved, what could not be established and what does not apply, which is the subject of the [evidence page](https://activatedigital.ai/knowledge/evidence).

## Keep exploring

The question this one usually raises next.

- [CompareGetting startedDoes this reach my business?Which economic operator role you occupy, and why that decides the duty rather than your size.→](https://activatedigital.ai/knowledge/regulation/who-carries-the-obligation)
Also worth reading

- [CompareGetting startedWhat already appliesThe duties that are live now under this framework and beside it, kept apart from the ones that are not.→](https://activatedigital.ai/knowledge/regulation/what-applies-today)
- [Another anglePassport technologyWhat does one look like?A worked passport, row by row, including the rows that stayed empty.→](https://activatedigital.ai/knowledge/passport)

## Sources

The legal framework, Commission planning pages and GS1 specifications support different parts of this explanation. The source notes identify their scope; a technical standard is not a universal textile mandate.

- [Ecodesign for Sustainable Products Regulation (EU) 2024/1781, consolidated text](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02024R1781-20240628) EU lawArt. 9, plus the identifier, carrier and registry provisionsCELEX 02024R1781-20240628In forceRelevant provisions reviewed
The EU framework law that creates the passport, the unique product identifier and the data carrier, read at the consolidated text. It says nothing about textile attributes. Article 9 establishes the passport, Article 2(30) defines the identifier, Article 10 sets the identifier and carrier requirements, Article 11(e) keeps the passport available and Article 13 sets up the registry.

- [Commission working plan COM(2025) 187 final, 16 April 2025](https://environment.ec.europa.eu/document/download/5f7ff5e2-ebe9-4bd4-a139-db881bd6398f_en?filename=FAQ-UPDATE-4th-Iteration_clean.pdf) Official guidanceIndicativeRelevant provisions reviewed
The ESPR and Energy Labelling Working Plan 2025–2030. Section 2.2.1 gives an indicative textile/apparel adoption year; it is a planning document, not an adopted textile product act. The later Commission textile page provides the more specific planning milestone.

- [Commission Implementing Regulation (EU) 2026/1778 establishing the Digital Product Passport registry](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32026R1778) Delegated or implementing actCELEX 32026R1778In forceRelevant provisions reviewed
The legal framework for Registry registration, including validation and record handling. Article 1 limits its scope to products whose applicable law requires registration. It does not itself set a textile product dataset or application date.

- [GS1 GTIN management standard](https://ref.gs1.org/standards/gtin-management/) StandardRelevant provisions reviewed
Release 1.1, September 2023, sections 1.1–1.4 and 2.1–2.2. Used for new-trade-item allocation and the style, colour and size example. These selected passages do not establish every identifier-reuse or resale rule.

- [GS1 Digital Link URI Syntax standard, release 1.7.0](https://ref.gs1.org/standards/digital-link/uri-syntax/1.7.0/) Standards bodyStandardRelevant provisions read
Release 1.7.0, ratified August 2026. The introduction, section 2 and selected syntax/example sections explain how GS1 identifiers are written in web addresses and distinguish that syntax from resolver behaviour. URI conformance does not establish the truth of product data.

- [GS1 conformant resolver standard, at the reference site](https://ref.gs1.org/standards/resolver/) Standards bodyStandardRelevant provisions reviewed
Release 1.2.1, ratified August 2026. Introduction 1.1 and sections 2.4.1 and 2.6.2–2.6.3 explain the optional resolver relationship and distinguish invalid requests from unknown identifiers. This is a standards reference, not a test of any provider's implementation.

- [European Commission: Textile apparel and the Digital Product Passport](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/textile-apparel_en)Official guidanceIndicative plan
Scope, key requirements and indicative timeline. The future delegated act will define the textile requirements. The planning timetable is not an application date.

- [European Commission: Digital Product Passport programme and timeline](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport_en)Official guidanceOperational milestone
The programme records the Registry becoming operational on 20 July 2026. That infrastructure milestone does not establish a textile product duty.

- [GS1 General Specifications, release 26.0](https://ref.gs1.org/standards/genspecs/) Standards bodyRelevant provisions read
GS1's core rules for its identifiers, release 26.0 of January 2026. Used here only for reuse: section 4.2.5 says an allocated GTIN must not be reallocated to another trade item, and section 4.16.1 keeps the older time-limited rules, 30 months for clothing, for numbers withdrawn before 1 January 2019.

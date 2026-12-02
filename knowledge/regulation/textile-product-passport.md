# What is a textile Digital Product Passport?

Source: https://activatedigital.ai/knowledge/regulation/textile-product-passport
Last verified: 18 October 2026
Summary: A structured record of what a product is and what is known about it, reachable from the product itself through a code on the label. The mechanism is in force. The textile content rules are not, and the gap between those two sentences is where most of the confusion in this subject lives.

## In 60 seconds

A textile Digital Product Passport is a structured record of what a garment is and what is known about it. It is reachable from the garment itself through a code on the label. The mechanism is in force. The textile content rules are not.

- Article 9 of the Ecodesign for Sustainable Products Regulation establishes the passport. No delegated act for textiles has been adopted.
- The registry implementing regulation was adopted on **16 July 2026** and entered into force on 6 August 2026. It sets no date by which a business must put anything in the registry; its one deadline is for Member States.
- The registry portal has been operational since 20 July 2026.
- Requirements apply no earlier than 18 months after a delegated act enters into force. That is a floor, not a schedule.
- The one delegated act adopted under the framework so far concerns destruction of unsold goods, not product data.
The Ecodesign for Sustainable Products Regulation creates the passport, the unique product identifier and the carrier, and it is in force. What a pair of jeans has to carry needs a textile delegated act, and none has been adopted.

## What the object is

A Digital Product Passport is a record attached to a product, holding structured information about that product, reachable by anyone who scans the code on it. For a garment that means a [data carrier](https://activatedigital.ai/knowledge/passport/choosing-a-carrier-that-still-works) on a swing tag or a sewn-in label, a unique identifier inside it and a service that answers when the identifier is presented.

The [Ecodesign for Sustainable Products Regulation](https://activatedigital.ai/knowledge/digital-product-passport) creates all three, and it is in force. Article 9 establishes the passport. Article 2(30) defines the [unique product identifier](https://activatedigital.ai/knowledge/fields/the-three-identifiers), Article 10 requires the passport to be connected through a data carrier to a persistent unique product identifier, Articles 9(2)(i) and 11(e) keep the passport available for at least the expected lifetime of the product, and Article 13 sets up the registry that stores the unique identifiers.

What the framework does not do is say what a pair of jeans has to carry. That comes from a [delegated act](https://activatedigital.ai/knowledge/regulation/what-a-delegated-act-decides) for textiles, and no such act has been adopted.

Which article does what

An article citation is the first thing a lawyer checks, so a wrong number costs more than a missing one. An earlier version of this page put the identifier and the registry at the wrong articles, and a separate reading attributed the passport itself to Article 8. The consolidated text settles it: Article 9 for the passport, Article 10 for the identifier and carrier requirements, Article 12 for operator and facility identifiers and Article 13 for the registry.

## What it connects to

The passport is the last link in a short chain, and each link is a different problem.

- **An identifier.** In practice a GTIN, the number behind a barcode. It identifies the product, and it goes onto goods that then stay in circulation for years.
- **An address.** A URL grammar that carries the identifier, so a code resolves to something specific rather than to a home page.
- **A carrier.** The printed code itself, where error correction level, module size and quiet zone decide whether the thing still scans in five years on a garment that has been washed forty times.
- **A resolver.** The service that answers. A well formed request for an identifier nobody holds should return a not-found, and a request that is malformed should say so instead. Conflating those two is the usual way a resolver stops being trustworthy.
What each layer does at the moment somebody scans, what a conformant resolver is required to do and the five things its standard does not specify at all are set out on [what happens when you scan](https://activatedigital.ai/knowledge/passport/what-happens-when-you-scan).

The reason the chain matters is permanence. A code printed into a garment in 2026 is in somebody's wardrobe in 2032, and none of the decisions above can be revised afterwards.

### One thing about the identifier that is not settled

This page used to say, in absolute terms, that an identifier cannot be reassigned once it is printed onto goods in circulation. That statement was never confirmed and it has been withdrawn. Reuse is governed by the numbering scheme's general specifications, which have historically permitted it after a defined period for some categories of identifier while prohibiting it outright for others. The current release (26.0, section 4.2.5) says an allocated GTIN must not be reallocated to another trade item, with narrow exceptions for numbers never published or shared only as drafts and for numbers withdrawn before 1 January 2019. That is a scheme rule rather than a legal one, so we still don't state it as law.

Permanence of identity is the assumption underneath a good deal of planning in this subject, some of it ours. For GTINs the scheme's own rules now support it. The law requires the identifier to be persistent (Article 10(1)(a) of the framework) and leaves the life cycle of identifiers to future delegated acts (Article 12(4)).

## What is settled, and what is not

Three separate things get collapsed into one sentence constantly.

The three layers, and where each one currently stands.

| Layer | What it covers | Where it stands |
|---|---|---|
| The framework | That passports exist, what an identifier is, what a carrier has to do. | In force |
| The infrastructure | The registry, the portal that operates it and the standards work that supports it. | In force |
| The textile rules | Which attributes a textile passport carries, at what granularity, from when. | Indicative only |

Note the order of that table: the plumbing was legislated first.

### The registry sets no date for businesses

The implementing regulation for the registry sets out how registration works and who answers for what. It does not create a duty for a textile business to register anything by any point, and a live registry with almost no mandatory users is not a countdown.

The rest is dates, and they are properties of the instrument rather than of an obligation. It was adopted on 16 July 2026 and entered into force on 6 August 2026. The registry portal it establishes has been operational since [20 July 2026](https://activatedigital.ai/knowledge/digital-product-passport/timeline).

One delegated act has been adopted under the framework so far, and it concerns the destruction of unsold goods rather than product data. It is regularly cited as evidence that product rules have begun to arrive. It is not that.

## When any of this applies

Not from this page. Which parts are in force, which are adopted and which have only been signalled is tracked row by row, with sources and verification dates, on the [status page](https://activatedigital.ai/knowledge/status/textile-passport). It is the only page here that states dates for the textile rules.

Adoption is not application. The Commission's working plan names textiles as a first priority with an indicative adoption year; an adopted act then has to enter into force, and requirements apply no earlier than 18 months after that, except in duly justified cases. An indication plus a floor gives no date your products must comply by, so this page publishes the working, not a result that would be read as a deadline.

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

Three of the sources below are published by the organisation that runs a numbering scheme. The page states how far each was read rather than leaning on the fact of citation.

- [Ecodesign for Sustainable Products Regulation (EU) 2024/1781, consolidated text](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02024R1781-20240628) EU lawArt. 9, plus the identifier, carrier and registry provisionsCELEX 02024R1781-20240628In forceRelevant provisions reviewed
The EU framework law that creates the passport, the unique product identifier and the data carrier, read at the consolidated text. It says nothing about textile attributes. Article 9 establishes the passport, Article 2(30) defines the identifier, Article 10 sets the identifier and carrier requirements, Article 11(e) keeps the passport available and Article 13 sets up the registry.

- [Commission working plan COM(2025) 187](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A52025DC0187) Official guidanceIndicativeRelevant provisions reviewed
The Commission's ESPR working plan for 2025 to 2030. It ranks textiles and apparel first among new final products and gives an indicative adoption year, which is an indication in a plan rather than an adopted act. The year is stated on the status page, the only page here that carries one.

- [Commission Implementing Regulation (EU) 2026/1778 establishing the Digital Product Passport registry](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32026R1778) Delegated or implementing actCELEX 32026R1778In forceRelevant provisions reviewed
The Commission implementing regulation of 16 July 2026 that lays down how the passport registry works, published on 17 July 2026 and in force from 6 August 2026. Article 1 limits its rules to products whose own law requires a passport in the registry, so it sets no date for a textile business. Its one deadline is for Member States, which must appoint a national administrator by 18 February 2027 (Article 7).

- [GS1 GTIN management standard](https://ref.gs1.org/standards/gtin-management/) StandardRelevant provisions reviewed
GS1's standard on when a product needs a new GTIN, release 1.1 of September 2023, read for its allocation rules. Reuse of a GTIN is governed by GS1's General Specifications rather than by this document.

- [GS1 Digital Link URI Syntax standard](https://ref.gs1.org/standards/digital-link/uri-syntax/) Standards bodyStandardRelevant provisions read
GS1's standard for writing a GS1 identifier inside a web address, release 1.7.0 of August 2026, read at GS1's reference site. Used here only to tell the address layer apart from the resolver layer.

- [GS1 conformant resolver standard, at the reference site](https://ref.gs1.org/standards/resolver/) Standards bodyStandardRelevant provisions reviewed
GS1's standard for resolvers, release 1.2.1 of August 2026, read at GS1's reference site. Used here for one thing: a malformed request gets a 400 error and a well formed request for an identifier nobody holds gets a 404.

- [GS1 General Specifications, release 26.0](https://ref.gs1.org/standards/genspecs/) Standards bodyRelevant provisions read
GS1's core rules for its identifiers, release 26.0 of January 2026. Used here only for reuse: section 4.2.5 says an allocated GTIN must not be reallocated to another trade item, and section 4.16.1 keeps the older time-limited rules, 30 months for clothing, for numbers withdrawn before 1 January 2019.

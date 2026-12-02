# Product identifiers: how many you need, what they cost and which rules are law

Source: https://activatedigital.ai/knowledge/fields/identifiers
Last verified: 18 October 2026
Summary: A passport is reached through a code on the garment, and the code carries an identifier. The framework asks for a string that identifies the product and lets a link reach its passport, carried by something a device can read, and it names no numbering scheme in the articles we were able to read. How many identifiers you need is settled by the numbering scheme's own management standard rather than by the law, and what they cost depends on which country allocated them.

## In 60 seconds

If you use the GS1 GTIN system, product variations can require distinct GTINs under the scheme's own management rules. The worked example used on this page treats style, colour and size variations as distinct trade items. That is a scheme rule, not a universal legal rule.

- Regulation (EU) 2024/1781 asks for a persistent identifier and a carrier on the product, its packaging or accompanying documentation. No article names a numbering scheme; Annex III points to the ISO/IEC 15459 series and lists the GTIN as one item a product act may select.
- Commission Implementing Decision (EU) 2026/1736 of 14 July 2026 published references for **6 of 8** passport standards, including unique identifiers and data carriers.
- One shirt in five sizes and six colours is **30** identifiers under the GS1 management standard. A scheme rule, not a legal requirement.
- No universal GTIN mandate and no universal QR-only rule is established. The Battery Regulation's QR code applies in that regime only.
- Not established: which numbering schemes satisfy the European identifier standard. GS1's own rules have barred reallocating a GTIN to another trade item since 1 January 2019.
A SKU remains your own internal identifier and follows your own catalogue design. The numbering scheme's own management standard says so: its worked example treats each style, colour and size variation as a distinct identifier, and a major shopping surface applies the same rule in its own product data specification.

What the framework asks for is narrower than the trade vocabulary suggests. It wants a string that identifies the product and lets a link reach its passport, and a carrier on the product, its packaging or its accompanying documentation that a device can read. It does not name a scheme, a symbology or an issuing body in its articles; Annex III points to the ISO/IEC 15459 series and lists the GTIN only as one item a product act may select.

Three questions follow from that: how many identifiers a catalogue needs, what having them allocated costs and which of the rules people quote at you are rules of law rather than rules of a scheme. If you want to see where the identifier ends up, the [annotated passport](https://activatedigital.ai/knowledge/passport) puts it at the top of a worked record.

## A beginner crosswalk: identity, number, carrier and link

These terms sit in different layers. Keeping the layers separate prevents a catalogue field, a printed symbol and a web link from being treated as the same thing.

What each identifier word means, and what it does not

| Term | What it is | What it is not |
|---|---|---|
| SKU | Your internal stock-keeping code for a product or variant. Your business defines and governs it. | Not automatically a GTIN, and not automatically resolvable outside your systems. |
| GTIN | A GS1 product identifier used to identify a trade item. | Not the barcode symbol that carries it. |
| EAN / UPC | Common retail barcode and number terminology. EAN-13 is used with GTIN-13 and UPC-A with GTIN-12. | Not a SKU, and not a separate DPP requirement. |
| Barcode | A machine-readable [data carrier](https://activatedigital.ai/knowledge/passport/from-question-to-published-passport) that can encode an identifier and, depending on the symbology, other data. | Not the product identity itself. |
| QR Code | A two-dimensional barcode symbology. It can carry a normal web address, a GS1 Digital Link URI or other permitted data. | Not automatically GS1 Digital Link, and not automatically a Digital Product Passport. |
| GS1 Digital Link | A GS1 standard for expressing GS1 identifiers in a web URI so the identity can connect to online resources. | Not the GTIN itself, and not the physical barcode. |

A SKU is not a GTIN, a GTIN is not the barcode or QR carrier, and none of them is a GS1 Digital Link. One product record can use several of these together. The useful question is which job each layer is doing.

### Need your first identifier?

If you are still deciding what a new product needs, start with [Your first product identifier: GTIN, SKU, barcode, EAN and UPC](https://activatedigital.ai/knowledge/guides/first-product-identifier-small-business). That guide covers the action sequence. This page stays the technical dictionary.

## Five words people use, and what each one is

Most identifier confusion is vocabulary. A supplier, a platform and a piece of legislation will use different words for overlapping things, and the words are not interchangeable even where the numbers are.

Identifier vocabulary as merchants meet it, and what each term actually refers to.

| The word | What it refers to | Where it comes from |
|---|---|---|
| SKU | Your own internal code for a sellable item. It is yours, it means whatever you decided it means, and nobody outside your business can resolve it. | You. Nothing allocates it and nothing validates it. |
| Barcode | The printed symbol, not the number inside it. A field named barcode in a catalogue system usually holds the number rather than the symbol. | Whatever you print, from whatever number you hold. |
| EAN and UPC | Older regional names for the same family of trade numbers, still in daily use in supplier spreadsheets and marketplace forms. | The numbering organisation, under its earlier naming. |
| GTIN | The current name for that trade number. It is the value catalogue systems expect in a barcode field, and the value marketplaces ask for. | Allocated to a business by a national member organisation of GS1, which sets the rules for allocating them and the fee for doing it. |
| Unique product identifier | The framework's own term. A string that identifies the product and also lets a web link reach its passport. A trade number can carry that job. So can other things. | The framework defines the role. It leaves the scheme to standards. |

The last row is where most product pages in this category go wrong. The framework's term describes a job, and a trade number is one candidate for doing it, so a sentence claiming that the law requires a particular kind of number is a sentence about a scheme rather than about the law. Which attributes sit beside the identifier in a passport is set out across [the attributes we track](https://activatedigital.ai/knowledge/fields).

## Start here if nothing has been allocated to you

This page is written for a reader who has internal stock codes and no allocated identifier of any kind. That is the ordinary starting position for a brand selling through its own store, and it is not a failure. It does mean the first decision here is not which identifier goes where; it is whether to be allocated any at all, and from whom.

What you have today is a set of codes nobody outside your business can resolve. What the framework asks for is a persistent unique string that meets the ISO/IEC 15459 series named in Annex III, or equivalent European or international standards, and no article names a scheme. That silence is why there is more than one route, and why nobody can honestly tell you the route is settled.

- **Join a national member organisation of the numbering scheme.** You are allocated a prefix and form numbers under it, and the fee shape is the subject of the section below. This is the route most catalogue systems and marketplaces already assume.
- **Use a different scheme that conforms to a recognised standard.** The framework's silence makes this a route rather than a loophole. We cannot tell you which schemes satisfy the European standard on unique identifiers, because that standard is sold by national standards bodies and we have not read it.
- **Do not put an internal stock code into a barcode field.** It makes a form accept your listing today and it is the most common identity defect we meet, because the code then travels into artwork, into a feed and eventually onto a garment.
What this means for a brand that has never been allocated an identifier at all

You need

- An internal code that is stable and distinct inside your own systems
- A written definition of what counts as a variant in your business
You do not need yet

- Allocated identifiers for every variant
- bought before you know how many variants you have
- A carrier printed onto anything
Worth preparing

- Ask the national member organisation for your country which fee shape applies to you
- because the shape differs by country
- Ask any marketplace you sell on what it validates in an identifier field before you buy anything
Still unknown

- Which numbering schemes satisfy the European standard on unique identifiers
- because that standard is sold rather than published and we have not read it
SourceIdentifier issuer published fee, allocation and continuity materialChecked 28 August 2026

## What the framework asks, and which standards carry a presumption

Three provisions do the work. The identifier has to be persistent and the carrier has to be connected to it. The carrier has to be physically present on the product, its packaging or the documentation that accompanies it, which rules out a passport that exists only on a website. And carrier and identifier have to meet standards the framework cross-refers to, or equivalent European or international standards, until harmonised standard references are published in the Official Journal.

That last clause is the one that changed. A joint technical committee produced eight passport standards and a Commission implementing decision of July 2026 published the references for six of them, two of which are the standard on unique identifiers and the standard on data carriers. What those texts contain we cannot tell you, because they are sold by national standards bodies and we hold neither.

The two standards left without a published reference are not peripheral. One covers access rights management and information system security. The other covers data authentication, reliability and integrity. Those are precisely the properties an access-tiered, authenticating and long-lived passport leans on hardest. They are also the two currently outside the presumption. What a presumption of conformity is worth, and what it is not, is on [standards and conformity](https://activatedigital.ai/knowledge/status/standards).

A separate provision covers identifiers for operators and facilities, and it runs the other way round from what people expect. Where an operator identifier is not yet available, the business creating or updating the passport has to request one on behalf of that actor, after first checking that none already exists. It is an obligation to go and look before allocating, which is the same discipline this page recommends for products. Why the operator and facility identifiers behave nothing like a product number, and which of the three is the hard one, is on [the three identifiers a passport needs](https://activatedigital.ai/knowledge/fields/the-three-identifiers).

### A correction: a resolver standard is not a passport standard

This page has previously described a standard as a passport standard when it is nothing of the kind, and that deserves an open correction rather than a quiet one. The international standard on encoding and resolving identifiers over HTTP is a resolver and identifier-encoding standard. So is the conformant resolver standard published by the numbering organisation. Neither is a product passport standard, and neither carries a presumption of conformity under the framework.

The distinction is not pedantry, because the underlying claim survives it and gets better. What somebody is claiming when they invoke either of those documents is address or resolver conformance: under the GS1 standard, that the service answering the code behaves in specified ways, returns specified errors and publishes a description of itself. That is real, it is checkable from outside in about ten minutes and it is a good thing to claim. It is a different claim from conformance to a passport standard, and a procurement conversation that cannot tell the two apart will buy the wrong one. What a conformant resolver must do, and the five things it does not specify at all, is taken apart on [what happens when you scan](https://activatedigital.ai/knowledge/passport/what-happens-when-you-scan).

Does this product need an identifier of its own?

1Is it something a buyer chooses between, such as a size or a colour?

- YesTreat it as its own record. The numbering scheme's management standard makes each style, colour and size variation a distinct identifier, and a catalogue holds one identifier field per variant.
- No, it is the same thing to a buyerThen it is one product, and one identifier, however many rows your systems keep for it.
- Not sureThe test that works in practice is whether a buyer can end up holding a physically different thing.
SourceGS1 GTIN management standardChecked 28 August 2026

2Is the difference internal, such as a production run or a change of supplier, invisible at the point of sale?

- YesThat is a batch, not a new product identity. Whether a passport is held at model, batch or item level is a question a product-specific act decides, so it is not yours to settle in advance.
- NoThen you are back at the first question, and the answer there governs.
Source[Ecodesign for Sustainable Products Regulation (EU) 2024/1781, consolidated text](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02024R1781-20240628)Checked 28 August 2026

3Are you thinking of reusing an identifier that has already been printed onto goods in circulation?

- YesStop. The scheme's general specifications say an allocated GTIN must not be reallocated to another trade item. The only exceptions are numbers never published or shared only as drafts, and numbers withdrawn before 1 January 2019, which fall under older time-limited rules.
- NoThen nothing on this page blocks you.
SourceGS1 GTIN management standardChecked 28 August 2026

This sorts identity from variation. It does not tell you which numbering scheme to use, because the provisions we read name none.

## Where the identifier stack is worked through in detail

For the URI, resolver and domain-control decision, see [GS1 Digital Link for Digital Product Passports](https://activatedigital.ai/knowledge/fields/gs1-digital-link).

If the implementation uses GS1, the machine-readable distinction between GTIN, batch, expiry and serial is covered in [GS1 Application Identifiers for Digital Product Passports](https://activatedigital.ai/knowledge/fields/gs1-application-identifiers-dpp).

The complete standards-status question remains on [DPP Standards and Presumption of Conformity](https://activatedigital.ai/knowledge/status/standards). The three identifier classes are on [Product, Operator and Facility Identifiers for a DPP](https://activatedigital.ai/knowledge/fields/the-three-identifiers).

## The multiplication rule, and what multiplying costs

### One shirt, thirty identifiers

The arithmetic surprises people who have priced a passport programme per style. One shirt in five sizes and six colours is thirty sellable combinations. Under the numbering scheme's own management standard, whose worked example turns on exactly this case, that is thirty distinct identifiers rather than one.

It multiplies the identifiers and it does not multiply the evidence. Those thirty combinations share one [fibre composition](https://activatedigital.ai/knowledge/fields/fibre-composition), one [country of origin](https://activatedigital.ai/knowledge/fields/country-of-origin) and one set of supplier documents, because a composition does not change when a garment changes size. Catalogue systems have already made this decision for you by putting the identifier field on the variant and the descriptive fields on the product, so the shape is in your data whether or not you have thought about it.

Two things follow, and they pull in opposite directions. Counting variants when you estimate the evidence work inflates it badly. Counting products when you estimate the number of identifiers, or the number of passports, understates the output by the same factor. The level a passport is held at, being model, batch or item, is a question the framework leaves to a product-specific act, and [how many passports](https://activatedigital.ai/knowledge/guides/granularity) takes that apart.

### What allocation costs, and why the answer depends on your country

This page used to say it had not established what allocation costs. It has now read the published fee pages of three national member organisations, and the finding is not a number. It is that the three price the same thing in three structurally different ways, so a brand with a wide size matrix pays for the width of its catalogue in some countries and does not pay for it at all in others.

The asymmetry is the finding. Two brands with identical catalogues, identical turnover and identical size matrices can face materially different allocation costs because of where they happen to be incorporated, and the wider the size matrix the wider the gap. We looked for a vendor proposal or an industry cost model that prices that difference and did not find one, which is a statement about where we looked rather than a claim that none exists.

**Two disciplines go with this, and neither is optional.** Any total for a catalogue of a given size is derived from a fee shape rather than quoted from a price list, and it is labelled as derived wherever it appears, including in anything we publish later. And the cost of being allocated identifiers is kept apart from the cost of a code whose destination can be changed after printing. Those are two products with two bills, they are quoted together often enough to be worth separating in writing, and only the first of them is what this section is about.

One member organisation also publishes a continuity statement, and its condition is the part to read: product data remains linked for as long as membership is renewed annually. That is a persistence guarantee, and the conditional half is the half that decides what happens to a code printed on a garment somebody still owns in a decade. [When the link dies](https://activatedigital.ai/knowledge/passport/when-the-link-dies) works through what happens at that point.

Across eight mandatory product data systems we examined, item-level identity had one class of production payer rather than a shared one, and the engine underneath it was recoverable unit value destroyed by uncertainty about what a thing is. That covers the eight systems we looked at and says nothing about systems we did not examine.

## What the systems downstream actually check

Two very different regimes sit either side of your catalogue, and merchants routinely mistake one for the other. The catalogue you type into checks almost nothing. The surfaces you feed check a good deal, and they do it after the number has already been printed.

The platform documentation we read describes no check at all on that field. No test of the check digit, no format rule and no duplicate detection are documented for it. That is a statement about what the documentation says rather than a guarantee about what the platform does, and it is the sort of absence worth verifying in your own account rather than taking from us.

### Four kinds of check a shopping surface applies

The surfaces that do validate publish their rules in their own product data specifications. We have not cited those specifications as sources here, so this page names the four kinds of rule you will meet rather than reproducing values we have not transcribed. Go and read the specification for the surface you sell on; each of the four has a checkable answer in it.

- **Accepted lengths.** A small, closed set of digit lengths. A value of any other length is rejected rather than corrected, which is the right behaviour and an unhelpful error message.
- **Check digit validation.** The final digit is computed from the others, so a surface can tell a typo from a valid number without asking anybody. This is why recomputing check digits across your own catalogue is a morning's work with a real yield.
- **Restricted ranges.** Certain prefix ranges are reserved for uses that are not trade items sold to the public, and a listing carrying one is refused. A number that works perfectly inside a warehouse can be rejected the first time it meets a shopping surface.
- **A caution about certainty.** The specifications carry their own warning, and it is the useful part: supply an identifier only where you are confident it is the right one for that product. A confidently wrong identifier is worse than an absent one, because it matches you to somebody else's listing rather than to nothing.

### Two products, one number

Nothing happens at first. That is the problem. A duplicate identifier does not throw an error in the catalogue, does not stop a listing going live and does not prevent a passport being generated. It surfaces later, as a marketplace matching your garment to somebody else's listing, a returns process pulling the wrong record, or a scan that resolves to a product the customer is not holding.

So the checking has to happen before anything is published. Our own rule is that an identifier publishes only where two independent sources agree on it, and it exists because of what happened when we relied on one. Across thirty five live cases we looked at, a candidate identifier supported by a single source was right eight times and wrong eight times, which is a coin toss dressed as a data point.

A check digit is worth recomputing on every run and never worth silently correcting. A corrected identifier passes the arithmetic and may now identify somebody else's product, which is a worse outcome than one that is visibly wrong.

### The cheap barcode question

Identifiers allocated by a member organisation are allocated under terms that prohibit transferring or reselling them, so a number bought from a reseller was allocated to a different business and stays associated with that business as its licensee of record. Where a surface checks the licensee of record against the seller, a transferred number is exactly what that check is looking for.

We have not established which surfaces run that check, how often they run it or what happens when it fails, so treat this as a risk of unknown frequency rather than a certainty. What is certain is the term itself, which is published and which you agree to when you are allocated a prefix.

## The industry target for two dimensional codes at the till

You have probably been told that barcodes are changing and that there is a date attached. There is a target, an industry organisation set it for itself, and it is not a legal requirement: nothing in the framework provisions we read names a symbology, and nothing in them fixes a date for changing one.

The target, the point-of-sale capability threshold it is measured against and the condition that a linear barcode still accompanies the code are [worked through on the page that covers them](https://activatedigital.ai/knowledge/passport/ambition-2027-2d-barcodes). Treating the target as a deadline is the mistake; planning for it as a printing and artwork problem is not.

## What we have not established

Three questions. Two stay open, and the first has now been settled at source.

**Whether an identifier can ever be reused, which is now settled for GTINs.** The scheme's general specifications say an allocated GTIN must not be reallocated to another trade item, with narrow exceptions for numbers never published and for numbers withdrawn before 1 January 2019. How we handle a question that changes state is set out in [how we know](https://activatedigital.ai/knowledge/evidence).

**Which numbering schemes satisfy the European identifier standard.** The standard has a published reference and a presumption attaching to it, and its text is sold rather than published. We have not bought it, so we describe its citation status and never its content. Its published scope, and the scope of the other five, is on [what the six published standards cover](https://activatedigital.ai/knowledge/status/standards).

**Whether our own resolver behaves as any standard describes.** We make no conformance claim for it, on this page or anywhere else on this site.

## What to do first

- **Look at what is actually in your identifier field.** An internal stock code sitting in a barcode field is the most common identity defect we see, and it is cheap to fix now and expensive to fix after printing.
- **Check for duplicates across the whole catalogue.** One number appearing twice is worth finding before a marketplace finds it.
- **Recompute the check digits and leave the failures visible.** A list of broken identifiers is a morning's work. A silently corrected one is a defect with a plausible face.
- **Decide what a variant is in your business, and write it down.** The scheme's own rule already treats each style, colour and size variation as its own identifier, so what you are really writing down is where your definition differs from that and why.
- **Ask your national member organisation which fee shape applies to you.** The question to ask is whether the fee moves with the number of codes, because that single answer decides whether your size matrix is a cost or not.
Add two habits to that list rather than treating them as separate work. Keep the identity hierarchy mapped, so you know which identifier currently represents model, variant, batch, lot and item, and keep the carrier choice modular, so the product record is never coupled so tightly to one printed carrier that a category-specific requirement cannot be accommodated. A stable commercial identifier that already works is worth protecting: the warning against universalising it is not a reason to discard it.

What is worth watching is narrower than the noise around it: the remaining standards on the Commission's current roadmap, product-specific identifier and carrier rules in new delegated acts, the detailed detergent and toy carrier implementation, and any future facility-identifier requirement by category.

Only the last of the five steps requires talking to anybody outside your business. The rest is an afternoon with your own catalogue, and it makes every later decision cheaper and several of them reversible. The identifier outlives the mark that carries it, which is why [choosing a carrier is an architecture decision rather than a printing one](https://activatedigital.ai/knowledge/passport/choosing-a-carrier-that-still-works).

The outcome you are working towards is [one code, printed once, that keeps resolving](https://activatedigital.ai/#live-passport), whatever you point it at afterwards.

You can [check a GTIN's length and check digit](https://activatedigital.ai/gtin-checker) in your browser before you map it to anything. Nothing is uploaded.

## Which rules quoted at you are law

Three of the things most often quoted at a business here are scheme practice rather than law, and one is a category mistake. Each is stated once, with the adopted-regime exceptions that make the general answer honest.

- **No universal GTIN mandate is established.** ESPR Annex III refers to a GTIN under ISO/IEC 15459-6 or equivalent among the information a product-specific measure *can* select. That is not the same sentence as every passport must carry a GS1 GTIN. GTIN may be the right implementation where it already fits; the question is what the applicable product law and technical implementation require, and whether your existing architecture satisfies it.
- **No universal QR-only rule is established.** The framework requires a *data carrier* and leaves the carrier and its placement to product-specific measures. Some regimes are specific: the Battery Regulation uses a QR code for the Battery Passport, which is a real adopted legal requirement in that regime and not the universal carrier for every category. The adopted Detergents and Surfactants Regulation requires the passport to be connected through a data carrier and sets visibility and placement principles, with the detailed carrier rules to be fixed by technical implementing act. The Toy Safety Regulation uses the same data-carrier concept and gives the Commission powers over the detailed technical rules. So: say data carrier for the legal concept, and QR only where the applicable law requires QR.
- **No universal Digital Link mandate has been established.** GS1 Digital Link can express GS1 identifiers in web-enabled form and can be a valid implementation approach where it satisfies the applicable legal and technical requirements. Current primary law does not establish that every passport must use it, and we have not read the July 2026 referenced standards, which are sold rather than published. [Digital Link has its own page](https://activatedigital.ai/knowledge/fields/gs1-digital-link).
- **A SKU is not automatically a unique product identifier.** A SKU is normally an internal stock or commercial code whose uniqueness, persistence, namespace, granularity and governance depend on the company using it. Before reusing one, check whether it is unique in the required namespace, persists for the required period, identifies the correct model, batch or item, works with the prescribed carrier and Registry process, and is not displaced by a different identifier structure in the applicable law or standard.
For textiles and apparel the scheme and the carrier detail are not fixed, and study proposals are not adopted requirements. Nothing above should be hard-coded as an equivalence: not UPI means GTIN, not every passport uses Digital Link, not every passport uses QR, not one SKU equals one regulatory passport, and not one identifier representing product, operator and factory at once.

The carrier, the identifier, the encoded syntax and the resolver are four separable layers, and [the identity map compares them](https://activatedigital.ai/knowledge/passport/2d-product-identity-map); what a resolver actually does when the code is scanned is [worked through separately](https://activatedigital.ai/knowledge/passport/what-happens-when-you-scan).

The same four statements read as a comparison, one row per adopted regime. Every cell is a position this section already sets out.

| Adopted regime | What it settles about the identifier | What it settles about the carrier |
|---|---|---|
| ESPR, the horizontal framework | A unique product identifier is the legal concept. Annex III refers to a GTIN under ISO/IEC 15459-6 or equivalent among the information a product-specific measure **can** select. | A data carrier is required. Which carrier, and where it sits, is left to the product-specific measure. |
| Batteries | The framework concept applies. This regime does not make one identifier scheme the answer for every category. | A QR code, as a real adopted legal requirement in this regime and not the universal carrier for every category. |
| Detergents and surfactants | As above. | The passport must be connected through a data carrier, with visibility and placement principles set and the detailed carrier rules left to a technical implementing act. |
| Toys | As above. | The same data-carrier concept, with the Commission given powers over the detailed technical rules. |
| Textiles and apparel | Not fixed. Study proposals are not adopted requirements. | Not fixed, for the same reason. |

Read the table down the carrier column rather than across. The identifier column is thin on purpose: three of these five regimes settle a carrier and none of them settles an identifier scheme, which is the asymmetry the four statements above are describing.

## Keep exploring

The question this one usually raises next.

- [Related questionPassport technologyWhat answers the codeThe four layers between a scan and a record, what a conformant resolver must do, and the five things that standard does not specify at all.→](https://activatedigital.ai/knowledge/passport/what-happens-when-you-scan)
Also worth reading

- [Related questionPassport technologyWhat an identifier is worth once the service is goneAllocating one is a commitment, and this is what that commitment outlives.→](https://activatedigital.ai/knowledge/passport/when-the-link-dies)
- [Another angleRules & scopeWhat you have to be before you can registerIf you are allocating identifiers, the registry has conditions on who is allocating them.→](https://activatedigital.ai/knowledge/regulation/enrolling-in-the-registry)
- [Another angleNext questionDoes the GPSR require a GTIN?Article 9 asks for a type, batch or serial number or another element allowing identification. It names no scheme.→](https://activatedigital.ai/knowledge/regulation/gpsr-product-identifiers)

## Sources

Three of the sources below are published by the organisation that runs the numbering scheme this page keeps describing, so the page states how far each was read rather than resting on the fact of citation. The two standards among them were read at the organisation's reference site and never at its marketing site, because on the day of reading the marketing site was two ratifications behind the reference site on the same standard. The fee and allocation material was read at national member organisations' own published pages.

- [Ecodesign for Sustainable Products Regulation (EU) 2024/1781, consolidated text](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02024R1781-20240628) EU lawArts. 2, 9, 10, 12CELEX 02024R1781-20240628In forceRelevant provisions reviewed
The EU framework law for digital product passports, read at the consolidated text. Used for the definitions of a data carrier and a unique product identifier (Article 2), the identifier and carrier requirements (Article 10), operator and facility identifiers (Article 12) and Annex III, which points to the ISO/IEC 15459 series and lists the GTIN as one item a product act may select.

- [Commission Implementing Decision (EU) 2026/1736 of 14 July 2026 on harmonised standards for digital product passports drafted in support of Regulation (EU) 2024/1781](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ%3AL_202601736) Delegated or implementing actArt. 1, AnnexCELEX 32026D1736In forceReached through a secondary reproduction, primary text not read
The Commission decision of 14 July 2026, published in the Official Journal on 15 July 2026, that lists the references of six harmonised passport standards, EN 18216 and EN 18219 to EN 18223. It is on this page because two of them are the identifier standard (EN 18219) and the carrier standard (EN 18220).

- [EN 18219:2026, Digital product passport. Unique identifiers](https://www.cencenelec.eu/news-events/news/2026/en-in-the-spotlight/2026-07-15-dpp/) Standards bodyEuropean StandardBehind a purchase, not bought, not read
European Standard EN 18220:2026 on data carriers for digital product passports, one of the six whose references the Commission published in July 2026. It is sold through national standards bodies and we have not bought it, so this page names it and says nothing about what it requires.

- [EN 18220:2026, Digital product passport. Data carriers](https://www.cencenelec.eu/news-events/news/2026/en-in-the-spotlight/2026-07-15-dpp/) Standards bodyEuropean StandardBehind a purchase, not bought, not read
As above, for the carrier rather than the identifier.

- [ISO/IEC 15459, Information technology. Automatic identification and data capture techniques. Unique identification, parts 1 to 6](https://www.iso.org/standard/54782.html) Standards bodyInternational StandardPublished abstract read, full text behind a purchase
ISO sells the ISO/IEC 15459 series on unique identification, so we cite it for its public catalogue entries. Part 4, for example, covers a unique string identifying individual products and product packages, carried in a barcode or other machine readable medium. Annex III of the EU framework names parts 1 to 6 for passport identifiers and carriers.

- [ISO/IEC 18004:2024, Information technology. Automatic identification and data capture techniques. QR code bar code symbology specification](https://www.iso.org/standard/83389.html) Standards bodyInternational StandardPublished abstract read, full text behind a purchase
ISO sells the QR code specification, so we cite only its public catalogue entry. It shows the 2024 edition (edition 4) is marked to be revised, with a replacement under development, which matters when a code is about to be printed onto goods.

- [ISO/IEC 18975, encoding and resolving identifiers over HTTP](https://www.iso.org/standard/85540.html) International StandardRead from the public summary
ISO sells this standard, ISO/IEC 18975:2024, so we cite it for what its public catalogue entry says: it sets out ways to carry globally unique identifiers in web addresses and defines a basic common interface for asking online services about identified items. GS1's own address and resolver standards state that they conform to it. It is not a product passport standard.

- [GS1 conformant resolver standard, at the reference site](https://ref.gs1.org/standards/resolver/) Standards bodyStandardRelevant provisions reviewed
GS1's standard for resolvers, release 1.2.1 of August 2026, read at GS1's reference site. Used here only to show what a resolver standard governs, so that a claim about a resolver is not read as a claim about a passport.

- [GS1 GTIN management standard](https://ref.gs1.org/standards/gtin-management/) StandardRelevant provisions reviewed
GS1's standard on when a product needs a new GTIN, release 1.1 of September 2023. Used for its worked example in section 2.1, in which each style, colour and size of a jeans line is a unique product with its own GTIN. Whether a GTIN may be reused is set by GS1's General Specifications, not by this document.

- Identifier issuer published fee, allocation and continuity material Issuer termsRelevant provisions reviewed
The published fee, allocation and continuity pages of national member organisations. Read for three fee shapes, for the prohibition on transferring or reselling allocated identifiers, and for a continuity statement that is conditional on annual renewal. Fee variation beyond the organisations read is unknown, and no figures are transcribed on this page.

- [Shopify Admin API product and inventory item documentation](https://shopify.dev/docs/api/admin-graphql) Secondary sourcePlatform documentationRelevant provisions reviewed
A market participant rather than an authority, and evidence of how one catalogue system behaves rather than of what the law asks. Two claims rest on it here: that the identifier field sits on the variant, and that its documentation describes no validation of what is typed into that field.

- [GS1 General Specifications, release 26.0](https://ref.gs1.org/standards/genspecs/) Standards bodyRelevant provisions read
GS1's core rules for its identifiers, release 26.0 of January 2026. Used here only for reuse: section 4.2.5 says an allocated GTIN must not be reallocated to another trade item, and section 4.16.1 keeps the older time-limited rules, 30 months for clothing, for numbers withdrawn before 1 January 2019.

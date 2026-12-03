# An annotated textile Digital Product Passport

Source: https://activatedigital.ai/knowledge/passport
Last verified: 18 October 2026
Summary: One garment, one passport, with the rows that resolved and the rows that did not sitting next to each other. The garment and every value in it are invented. The row structure, the resolution states and the reasons written on the empty rows are the ones ActivateDigital ships, and every one of them is in the HTML this page serves rather than assembled afterwards by a script.

## In 60 seconds

This is an annotated example of a textile passport: one garment, the rows that resolved and the rows that did not, sitting next to each other. The merchant, the garment and every value in it are invented, including the identifier.

- The empty rows show different gaps: missing evidence, an unverified SCIP notification, an assessment without established inputs or method, an unconfirmed repair arrangement and an undecided market list.
- Composition and net product mass can be relevant inputs to modelled results. Each method needs its own input and scope checks.
- The displayed environmental numbers, including 7.72 kg CO2e, are invented illustrative values. They are not outputs from a reproduced calculation.
- The recyclability row is unpublished because this specimen lacks an established applicable method, scenario and the necessary inputs.
- This invented record establishes no scan rate, engagement, conversion, loyalty or revenue effect.
What is real is the shape: the five groups, the rows, the resolution states and the kinds of reason that sit on an empty row.

## What you are looking at, and what you are not

This illustration shows how identity, values, evidence and unknowns fit together in a textile passport. To [build this kind of passport from the data you already have](https://activatedigital.ai/knowledge/guides/the-data-you-already-have), start with the existing-data workflow. The details shown here are invented for explanation, not a measured test product or a live customer outcome.

Two reasons for the invented values, and neither is decorative. Published examples here use invented product details as a standing rule, because a worked example on somebody's real product is a statement about their product. And our own live passport service is not yet in a state we would offer as public proof, for reasons the next section sets out.

Real textile passports exist, ours and other people's. Several of them are reachable by URL today. This page doesn't compare them. It exists because a passport is easier to argue about than to picture, and the argument only becomes concrete when you can see which rows filled in, which did not and what the difference looks like.

## Every row here is in the page the server sends

The whole annotated record below is in the HTML this address returns. Every group heading, every row, every value, every state and every annotation under it is present before a single line of script runs. The script this site loads does navigation and nothing else: a disclosure control, the highlighting in the section rail and the share controls. Block it, remove it or let it fail, and this record is unchanged.

This destination is the one place on this site where the rule was recorded as broken. Server-rendered HTML is the precondition for everything else here. A record that only comes into existence after a browser has run a script is invisible to a crawler that does not run one, invisible to an archive, invisible to a reader with script disabled and awkward for anything that reads pages rather than looks at them. Nothing else on a passport matters if the passport cannot be read.

**What was actually wrong, and where.** Not this page. The annotated record you are about to read was already served as HTML, and it stays that way. The defect sits in the live passport service this page describes: it currently returns a shell that needs JavaScript before there is anything to read, and an identifier it does not hold does not yet answer with a not-found. Both are being fixed. Until they are, this record is written out here rather than embedded from that service, and the reason is printed here rather than left for a reader to discover.

The check, and it takes a minute

Fetch any passport address without a browser and read what comes back. If the answer is a page with no record in it, the record is not being served: it is being assembled afterwards on the reader's own device, and everything that reads the page without running scripts sees an empty room. Ask a vendor to show you the raw response rather than the rendered screen. It costs about a minute and it tells you more than the rendered view does.

## The record is the product. The page is the by-product.

The thing worth building is the record: a set of values, each with a stated provenance and a stated state, that somebody is prepared to be responsible for. This page is one rendering of such a record, and it is the least important thing the record does. Get the record right and a page like this falls out of it. Get the page right on top of a record nobody stands behind and you have a brochure with a barcode.

The framework points the same way. Its duty is that the information is reachable, connected to an identifier and carried on something physically present on the product, its packaging or the documents that come with it. It sets no target for how often anybody looks, and it provides for nobody to measure whether they do. Availability is the obligation. Attention is not.

The uses with the best evidence behind them on this site are machine reads rather than human ones. A validator checking the shape of a declared attribute before a listing goes live, an enforcement check run against a value somebody published, a partner asking for a file rather than a link: none of those needs a shopper to open this page, and each of them works better the more boring and correct the record is. That is a statement about where the evidence on this site sits rather than a claim that no consumer ever reads a passport.

**What this page is not evidence of.** This invented passport is not evidence that passports drive engagement, conversion or loyalty. It establishes no scan rate or revenue effect. For the separate evidence question, read [What a scan actually tells you](https://activatedigital.ai/knowledge/evidence/what-a-scan-tells-you).

So the question about a passport programme isn't how many people opened it. It's whether the values are correct, whether they are reachable and whether somebody named is answerable for each of them. All three are measurable by the party doing the work, which is the whole difference between a compliance record and a campaign.

ActivateDigital can [build that record from the textile data you already hold](https://activatedigital.ai/textile-digital-product-passport-software), with the provenance and state of every value kept beside it.

## How a scan gets here, and what the standard actually requires

The code on the garment carries an address, and the address carries the identifier. For our worked example that address reads:

dppcode.org/p/01/05012345678900

It is written here as text rather than as a link, deliberately. The identifier is invented, so it resolves to nothing. The shape is the real one. The `01` is the standard application identifier for a [product identifier](https://activatedigital.ai/knowledge/fields/identifiers), the number is a GTIN written in fourteen digit form, and the check digit at the end is part of the identifier rather than a formatting convenience. The grammar that packs an identifier into a URL like that is GS1's Digital Link URI Syntax standard, which expects a GTIN to be written in fourteen digits and allows a path of your own, such as /p, before the 01.

What answers that address is a resolver, and its behaviour is not a matter of opinion. A ratified standard sets it out, and we read it at the organisation's reference site. Three of its requirements decide whether an artefact like this one can be trusted by anything automated. A malformed address and a well formed address naming something nobody holds get two different answers, because a service that replies identically to both cannot be told apart from a template. An error is never dressed as a success, because a page reading nothing found served with a success code defeats every automated check downstream of it. And a link type the resolver holds nothing for comes back as a dead end rather than a redirect to whatever page happens to exist, because a recycler asking for end-of-life handling and quietly receiving a marketing page has no way of knowing there was nothing there.

### A resolver standard is not a passport standard

The standard behind that behaviour is a resolver standard, and the international standard often named beside it, on encoding and resolving identifiers over HTTP, covers addresses and resolution: neither is a product passport standard, and neither should be listed as one.

When a supplier says they conform to one of these, the accurate reading is that they are claiming their service behaves in specified ways when a client asks it something. That claim is real, it is checkable from outside and it is worth asking for by name. It is not a claim about the record, about the values in the record or about anybody's right to publish them. We make no claim on this page that our own resolver conforms to the standard, because we have not established it. The layer-by-layer version of all this is on [what actually happens when somebody scans the code](https://activatedigital.ai/knowledge/passport/what-happens-when-you-scan).

### One thing we used to state too strongly

An earlier version of this page said the identifier is permanent and a code printed into a garment cannot be reassigned, which stated as permanent what is a scheme rule with exceptions. Whether an identifier already printed onto goods may be reused is settled by the numbering scheme's general specifications: since 1 January 2019 an allocated GTIN must not be reallocated to another trade item, with narrow exceptions for numbers never published or shared only as drafts ([what happens when you scan](https://activatedigital.ai/knowledge/passport/what-happens-when-you-scan#layers) sets out the rule). A printed code still can't be edited, and a wrongly printed identifier is burned rather than corrected, because a corrected one passes the check and may name somebody else's product. [How we know](https://activatedigital.ai/knowledge/evidence) sets out how we handle a question in that state.

## The rows, annotated

Most rows carry an answer. The rest are empty, and the annotations under the empty ones are the point of the page. Read together they are a fair description of how much of this work is data engineering and how much of it is somebody else not having answered yet.

One convention before the rows. A row that is not shown has not been established, which is not the same as a statement that there is nothing to show. Nothing is hidden on this passport, so every attribute in the set appears, including the ones with nothing in them. The whole set, with what each attribute asks for and how hard it is to answer, is indexed under [the attributes we track](https://activatedigital.ai/knowledge/fields).

A second convention, about links. A row links out only where this site has a reference page for that attribute and the row's own annotation turns on what that page settles. Most of these attributes have no page of their own here, and those rows link to nothing rather than to something adjacent that would look like an answer. An annotation that ends without a link has ended.

Who is responsible

- Economic operatorResolved
Hartwell & Fold Ltd

Given by the merchant once, then corroborated against a public register. In this case the VAT registration returned the company name, which happens in some Member States and not in others. Where a register returns a validity flag without a name, the value stays as the merchant gave it and the corroboration is recorded as unavailable rather than as failed.

- Operator contactResolvedPartial
Unit 4, Bewley Yard, Leeds LS9

Permanently partial, on every product we have ever run. No public route corroborates a trading address, so the value is as good as the person who typed it and the passport says so rather than implying a check that did not happen.

What the product is

- Product identifierResolved
05012345678900

The check digit is recomputed on every run and never corrected. A corrected identifier passes the check and may identify somebody else's product, which is a worse outcome than an invalid one that is visibly invalid. The numbering scheme's rules say a GTIN, once allocated to a trade item, is not reallocated to another one.

- Model, style and variantResolved
Rye Overshirt, ecru, M

The selected options are kept as a structure rather than flattened into one string, because the colour option does real work further down this list.

- Commodity codeResolvedPartial
6203.32

Six digits, offered from a fetched nomenclature and checked against it. Never ten, because at ten digits one cotton garment has twenty candidate codes and choosing between them is a customs decision. A merchant's declared code is not a customs ruling and is never treated as one. The nomenclature is republished annually, so this row ages on a known cycle.

- Fibre compositionResolved
Cotton 100%

In this invented record, Cotton 100% comes from a structured composition field rather than descriptive copy. Ecru is the supplied colour, not an Annex I fibre name. Keep the stated component and fibre-mass basis with the composition; net garment mass is a separate input. See [fibre composition](https://activatedigital.ai/knowledge/fields/fibre-composition) for legal names, component scope and analytical tolerances.

- Country of originResolved
PT

Recorded from the store, never searched for and never adjudicated. Where variants of one product disagree, no product-level origin is produced at all, which is legitimate and more common than people expect.

- Product weightResolved
0.412 kg

The example's 0.412 kg is net product mass, excluding packaging. If a supplied weight includes packaging, obtain the net mass or an evidenced tare rather than inventing an adjustment. A calculation can use mass only on the basis its method requires; an invented tare can distort any result that uses that input.

- Care instructionsResolvedPartial
Machine wash 30, do not tumble dry, warm iron

Three of the five care dimensions, read from the merchant's own words. Bleaching and professional care were not stated and are not inferred. No care symbol is displayed anywhere, because the symbols are licensed and we do not hold a licence.

Supply chain

- Production facilitiesNot established
empty

The merchant has not named a facility, and nothing here searches for one. A supply chain assembled from a name match would look completely convincing and would sometimes be somebody else's factory. There are public records that would help, and confirming one of them anonymously and free of charge is not possible, which is an access problem rather than a claim that the data is missing from the world.

- Recycled contentNot established
empty

No recycled claim was made about this garment. That is not a finding of zero per cent, and virgin is never inferred from the absence of recycled. Silence is not zero, and publishing an unevidenced zero would be a sustainability claim rather than a blank.

- Safety certificatesNot established
empty

No certificate number was supplied. Having no certificate is entirely lawful, so this row never shares a visual treatment with a legal duty that has not been met. Where a number is supplied it is checked against the scheme's own register, and the answer recorded is that a certificate exists, who checked and when, rather than that the product is certified.

Modelled impact: illustrative values

- Carbon footprintIllustrativeModelled
7.72 kg CO2e (illustrative)

An invented value illustrating a modelled carbon footprint. It is not a measured impact or the output of a reproduced Ecobalyse run. A real result needs the complete inputs, calculation method and version, system boundary and calculation record.

- Water impactIllustrativeModelled
0.611 m³ eq (illustrative)

An invented example of a water-impact equivalent weighted for water scarcity, not litres withdrawn or consumed by this garment. For a real assessment, the relevant water-use locations and method inputs must be supported. The garment's [country of origin](https://activatedigital.ai/knowledge/fields/country-of-origin) does not establish where its fibre was grown.

- Durability coefficientIllustrativeModelled
0.93 (illustrative)

This dimensionless example represents a model coefficient, not measured physical garment life. The French environmental-cost method includes non-physical durability; a real coefficient needs its prescribed inputs and method version. This illustrative coefficient does not tell you how many wears or washes the garment will withstand.

- Microfibre sheddingIllustrativeModelled
72.8 impact points (illustrative)

An invented impact-point example, not a measurement of fibres shed, milligrams per wash or plastic released. The figure is not a reproduced reference result. An actual assessment needs the applicable method and all of its required inputs.

- Recyclability routeNot established
not published

No assessment is published for this specimen because an applicable method, scenario and the necessary inputs have not been established. A meaningful assessment needs a named method and version, the process and geographical scenario, material scope and stated evidence limits. This gap does not establish that textile assessment approaches are unavailable elsewhere.

Compliance

- Conformity declarationsNot applicable
No declaration required

Ordinary apparel falls outside the regimes that require a [declaration of conformity](https://activatedigital.ai/knowledge/evidence/documents). That reading is ours rather than a statement any instrument makes, and it is labelled as ours. Not applicable is a finished answer here rather than a gap, and the row leads with it and then says why.

- Substances of concernNot established
empty

No [supplier declaration](https://activatedigital.ai/knowledge/evidence/supplier-evidence) has been received. Nothing here turns that silence into a reassuring sentence about the garment. Absence of a word is not absence of a thing.

- SCIP referenceNot established
empty

ECHA's published [SCIP search help](https://echa.europa.eu/en/scip-database) describes article-identity searches and searches by a top-level product identifier. No SCIP reference was verified for this invented garment. Obtain the relevant notification or confirm a matching record and its scope. Searchability alone does not prove applicability, completeness or a current notification. See [SCIP reference](https://activatedigital.ai/knowledge/fields/scip-reference).

- Repair routeNot established
empty

Nothing could have answered this from data. It is a commercial arrangement that a business either has or does not have, and this one has not told us about one.

- Producer registrationNot established
empty

Waiting on a declared market list. Registration duties are per market and the registers are national, so the question of which markets is answered before any register is queried. Shipping settings are not treated as an answer to it.

## How to read a passport like this

Start with the empty rows rather than the full ones. They are empty for five distinct reasons and the annotation under each says which, which is a good deal more informative than the values that resolved.

Some rows lack supplier evidence. The SCIP reference has no verified notification or matching record. The recyclability assessment lacks an established applicable method, scenario and required inputs. The repair route needs the brand to confirm its commercial arrangement. Producer registration needs the intended markets to be stated first. Each gap therefore calls for a different next action.

For modelled results, check the required inputs and their scope before trusting the number. Composition and net product mass can matter where the chosen method uses them. The figures displayed here are illustrative values; they do not establish a completed calculation for the garment.

That is the honest shape of a textile passport today. Most of the difficulty is not in the technology, and most of the empty boxes are not defects.

Read any passport a vendor shows you the same way, ideally one built from your own product. For each row, ask what it describes, whether the value is declared, calculated or still open and, where it's open, the reason recorded against it. A demo that only shows filled rows hasn't shown you the record behind them. To test that properly, [run a representative-product pilot](https://activatedigital.ai/knowledge/guides/choose-digital-product-passport-software#representative-pilot).

## What to settle before you buy one of these

Most readers arrive here while deciding what to buy, and the questions that decide whether this was worth doing are not about the rows. They are about what happens to the record and to the printed address when the arrangement behind them ends. They're answered on [when the link dies](https://activatedigital.ai/knowledge/passport/when-the-link-dies), because they need a page rather than a paragraph.

In outline: what a full export contains and whether it can be read without the vendor's software; whose account the identifier licence sits on; whose domain is printed on the garment and who is the registrant of it; whether resolution continues when the contract ends, for how long and who pays; what happens if an administrator is appointed. Every persistence commitment we have read carries a condition, so ask for the commitment in full and then read the condition attached to it.

### Durability, as a fair objection

There is an objection to all of this that deserves a straight answer rather than a rebuttal, and a buyer should put it to any vendor including us. The framework expects the record to stay available for a period tied to the expected lifetime of the product, and to keep doing so after the business behind it stops. Garments last years. The objection is that connected functionality attached to physical goods does not reliably last that long, and that a service can be switched off while the product it was attached to is still in use and still working.

No named example is printed here: one is published only once somebody has verified it at source and none has been, so no candidate is named. The objection stands without one, and the answer to it is not a reassurance. It is an arrangement: an export you have actually produced, a domain you control, an identifier licence in your own name and a written commitment with its condition visible. A vendor who cannot describe that arrangement has not answered the objection, whatever they say about the technology.

### Passport guides

The other questions buyers ask about a passport, each answered on its own page:

- [QR Code vs Data Matrix vs GS1 DataMatrix](https://activatedigital.ai/knowledge/passport/2d-product-identity-map)
- [Choosing a carrier that still works](https://activatedigital.ai/knowledge/passport/choosing-a-carrier-that-still-works)
- [One 2D barcode for POS, packaging and a DPP](https://activatedigital.ai/knowledge/passport/one-2d-barcode-pos-ppwr-dpp)
- [What a DPP service provider is in law](https://activatedigital.ai/knowledge/passport/service-providers)
- [Vendor lock-in: what to ask](https://activatedigital.ai/knowledge/passport/what-you-can-take-with-you)
- [Mandatory, conditional and voluntary data](https://activatedigital.ai/knowledge/passport/mandatory-conditional-voluntary-data)
- [Personal data and GDPR in a passport](https://activatedigital.ai/knowledge/passport/personal-data-and-gdpr)
- [Does a passport prove a product is genuine](https://activatedigital.ai/knowledge/passport/identity-authentication-and-ownership)
- [What a signature on passport data proves](https://activatedigital.ai/knowledge/passport/signing-the-record)
- [Whether AI shopping agents read passport data](https://activatedigital.ai/knowledge/passport/who-decides-what-your-product-is-made-of)
- [Passports and circular supply chains](https://activatedigital.ai/knowledge/passport/what-changes-a-decision)
- [The five steps from question to published passport](https://activatedigital.ai/knowledge/passport/from-question-to-published-passport)

## What this page deliberately does not answer

This page shows a record and explains what each row means. It does not explain the machinery that puts the record in front of you, and it does not explain what keeps that machinery alive once somebody stops paying for it. Nor does it say who is entitled to see which of these rows, which is usually the first question a business asks.

## Keep exploring

The question this one usually raises next.

- [ComparePassport informationThe attributes in generalWhat each row asks for, how hard it is and how much of that difficulty is about being small.→](https://activatedigital.ai/knowledge/fields)
Also worth reading

- [CompareEvidence & suppliersThe vocabulary behind the statesResolved, not established, not applicable and conflicted, plus what a blank means.→](https://activatedigital.ai/knowledge/evidence)
- [Evidence behind thisPassport technologyWhat a scan actually evidencesThe field measurements that carry real populations, the spread between them and what a resolver log cannot produce.→](https://activatedigital.ai/knowledge/evidence/what-a-scan-tells-you)

## Related

- [GS1 Digital Link: What It Is, What Resolves It and How It Carries a Passport](https://activatedigital.ai/knowledge/fields/gs1-digital-link): GS1 Digital Link

## Sources

The sources below were read to different depths. The differences matter more than the list does. Two are standards published by the organisation that runs a numbering scheme. They appear because we say how far each was read, and the resolver standard was read at the organisation's reference site rather than at its marketing site. One further source, the international standard on encoding and resolving identifiers over HTTP, is sold by ISO and is named for its published scope only.

- [Ecodesign for Sustainable Products Regulation (EU) 2024/1781, consolidated text](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02024R1781-20240628) EU lawArts. 9 to 13CELEX 02024R1781-20240628In forceRelevant provisions reviewed
The EU framework law behind the passport, read at the consolidated text. Article 9 establishes the passport and requires it to stay available for at least the expected lifetime of the product, Article 10 connects it through a data carrier to a persistent unique product identifier, and Article 11 keeps it available after the business behind it stops.

- [GS1 conformant resolver standard, at the reference site](https://ref.gs1.org/standards/resolver/) Standards bodyRatified standardRelevant provisions reviewed
GS1's standard for resolvers, release 1.2.1 of August 2026, read at GS1's reference site. Used for three required behaviours: different errors for a malformed address and an unknown identifier, no success code for an error, and a not found answer for a link type the resolver does not hold. We make no claim that our own service conforms to it.

- [GS1 Digital Link URI Syntax standard](https://ref.gs1.org/standards/digital-link/uri-syntax/) Standards bodyStandardRelevant provisions read
GS1's standard for writing a GS1 identifier inside a web address, release 1.7.0 of August 2026, read at GS1's reference site. We use it for the shape of the worked address on this page: the 01 that marks a GTIN, the GTIN written in fourteen digits and the path of your own that may come before it.

- [ISO/IEC 18975, encoding and resolving identifiers over HTTP](https://www.iso.org/standard/85540.html) International StandardRead from the public summary
ISO sells this standard, ISO/IEC 18975:2024, so we cite it for what its public catalogue entry says: it sets out ways to carry globally unique identifiers in web addresses and defines a basic common interface for asking online services about identified items. GS1's own address and resolver standards state that they conform to it. It is not a product passport standard.

- [Ecobalyse, the French government textile environmental calculator](https://ecobalyse.beta.gouv.fr/) French method contextIllustrative figures onlyNo calculator run verified
The [French ministry's explanatory page](https://www.ecologie.gouv.fr/politiques-publiques/affichage-environnemental-vetements) describes the voluntary environmental-cost scheme. Section 07, printed pages 48–50 of its [method notice, version V0](https://www.ecologie.gouv.fr/sites/default/files/documents/2025%20_%2009_30%20Notice%20m%C3%A9thodologique%20r%C3%A9glementaire_V0.pdf), explains non-physical durability. These sources do not establish the values displayed in this invented specimen. The Ecobalyse application link is a tool reference, not evidence that a calculation was performed or reproduced.

- [GS1 General Specifications, release 26.0](https://ref.gs1.org/standards/genspecs/) Standards bodyRelevant provisions read
GS1's core rules for its identifiers, release 26.0 of January 2026. Used here only for reuse: section 4.2.5 says an allocated GTIN must not be reallocated to another trade item, and section 4.16.1 keeps the older time-limited rules, 30 months for clothing, for numbers withdrawn before 1 January 2019.

# What actually happens when somebody scans the code

Source: https://activatedigital.ai/knowledge/passport/what-happens-when-you-scan
Last verified: 18 October 2026
Summary: Four things happen, in a fixed order. A carrier is read, an address comes out of it, a service matches the identifier inside that address and a redirect is issued to a target somebody chose in advance. Only the last step is governed by a standard, and it is a resolver standard rather than a passport standard. The five things that standard does not specify are the more useful half of this page.

## In 60 seconds

Four things happen, in that order, every time. A device reads the carrier. The carrier yields an address. A service matches the identifier inside that address against something it holds and answers with a redirect to a target address that somebody chose in advance.

- The framework requires the identifier and the carrier to meet the ISO/IEC 15459 series listed in its Annex III, or equivalent European or international standards. No article names a numbering scheme.
- A conformant resolver must act on the requested link type, should take account of the requested language and may take account of the requested format. Anything else is optional and the standard does not define it.
- A malformed address and a well formed one naming an unheld identifier must get different errors. An error never gets a success response.
- The resolver standard specifies no trust model, no continuity or retirement protocol and no caching guidance.
- Under the scheme's current rules, a GTIN once allocated to a trade item must not be reallocated to another, with narrow exceptions.
Only the last of those is governed by a standard, and it is a resolver standard rather than a passport standard. Most people arguing about what the code does have not read it. It says what the service must do when it is asked, what it must say when it holds nothing and what it must never do. It says very little about what sits at the target address, and nothing whatever about whether the party answering is entitled to.

If a supplier has described a resolver as the intelligent part of a passport programme, read the section on the three context axes. A worked example of what a scan lands on, row by row, is on the [annotated passport](https://activatedigital.ai/knowledge/passport).

## Four layers, routinely collapsed into one

Almost every argument about this subject is conducted with a single noun. Somebody says the QR code and means four separable things at once, and a decision about one of them then gets made on the strength of a point about another. The four are an identifier, an address, a carrier and a resolver. They fail in different ways, cost different amounts and belong to different people.

Keeping the four apart matters because three of them cannot be revised. Ink, geometry and a printed number are fixed at the moment the label is made, and the garment carrying them is in somebody's wardrobe years later. Only the resolver can be changed afterwards, so it ends up absorbing every problem the other three created.

What an identifier has to do before any of this works, and how many of them a catalogue needs, is set out on [identifiers](https://activatedigital.ai/knowledge/fields/identifiers).

One question about that first layer has a settled answer, and a good deal of planning rests on it. The numbering scheme's general specifications settle it: since 1 January 2019 an allocated GTIN must not be reallocated to another trade item. The only exceptions are numbers never published or shared only as drafts, and numbers withdrawn before that date, which may be reused one final time under the older rules. How we handle a question in that state is set out in [how we know](https://activatedigital.ai/knowledge/evidence).

## Where the Registry sits relative to the scan

The Registry sits outside that scan path. [See how the resolver, hosted passport and EU registration layer fit together from a business point of view.](https://activatedigital.ai/knowledge/guides/eu-dpp-registry-what-businesses-still-need)

## Choosing the code itself

If the open question is **which physical 2D code and syntax to choose**, use the [2D Product Identity Map](https://activatedigital.ai/knowledge/passport/2d-product-identity-map). This page covers what happens after the scan, not the QR-versus-Data-Matrix selection itself.

The address is the part worth settling before the symbol, and it is easier to judge when you can see one. You can [build the address the scan resolves to](https://activatedigital.ai/gs1-digital-link-generator) and read what it encodes.

## What the framework asks, and what it does not name

The framework requires the identifier and the carrier to meet the ISO/IEC 15459 series named in Annex III, or equivalent European or international standards. It names no scheme in its articles or its definitions, and Annex III lists the GTIN only as one item a product act may select. That is a smaller statement than it sounds and a considerably more useful one.

A numbering scheme in wide commercial use is a strong candidate for satisfying a requirement written that way. Being a strong candidate is not the same as being named. Anybody telling you that the law requires a particular family of number is describing a market position as though it were a provision, and the correction is available in the text itself.

Nor does the framework specify the resolver at all. The obligation to keep the passport reachable falls on an [economic operator](https://activatedigital.ai/knowledge/regulation/who-carries-the-obligation), and how that reachability is engineered is left to standards and to whoever operates the service. What a claim of conformance to a published standard is worth, and what it is not, is set out on [standards and conformity](https://activatedigital.ai/knowledge/status/standards).

## The route that is not a scheme

Because the framework names no scheme, there is a route to an identifier that does not begin with joining one, though whether it satisfies the European identifier standard is something we cannot tell you. It is written about far less than it deserves.

An international standard already covers the encoding and resolution of identifiers over HTTP. Its published scope describes a structure that is simultaneously an address and a composition of identification properties, two ways of making an identifier unique (identifiers that do not depend on the domain name they are served from, or the domain name itself) and a common interface for querying online services about identified items. That is the same architectural pattern, lifted out of one organisation's governance and placed under a standards body.

We have confirmed that the standard exists and read its catalogue scope. We have not read the document. Nothing on this page describes a requirement inside it, and nothing here should be used to argue that it is equivalent to anything else until somebody has read both.

### A correction we owed our readers

That international standard is a resolver and identifier encoding standard, not a product passport standard, and it has been described as one on surfaces including our own. What somebody invoking it is claiming is resolver conformance, which is real, narrower and a perfectly good thing to claim. It's a different claim, and a procurement conversation ought to be able to survive the difference.

For a regulator-led example, see [scanning a medicine pack for authorised ePI](https://activatedigital.ai/knowledge/guides/medicine-package-regulator-authorised-epi).

## What a conformant resolver must do

The resolver standard sets out a short list of required behaviours. None of them is exotic. All of them are checkable from outside the service by somebody with a browser and ten minutes, which makes the list useful in a procurement conversation.

- **Secure transport.** The service must support HTTPS.
- **Cross origin support**, so that a client running in a browser can call the service rather than only a server being able to.
- **A defined set of HTTP methods**, rather than whatever the implementation happened to expose.
- **Two different errors for two different failures.** One response for an address that is malformed, and a different response for an address that is well formed but names an entity the resolver does not hold. A service that gives the same answer to both cannot be told apart from a template.
- **Never a success response for an error.** A page reading nothing found, served with a success status code, is a failure wearing the costume of an answer, and it defeats every automated check downstream of it.
- **A published description of itself at a well known location**, so that a client can discover what the service supports without asking anybody at the vendor.
Two smaller findings sit alongside those. The convenience path forms that once shortened an address have been deprecated and then removed, so an address that depends on one is depending on something the standard no longer carries. And the older general compression method is not approved for open supply chains: only the compressed form for EPC binary strings, meant mainly for NFC and RFID tags, is. A compressed address on a printed code is therefore a poor choice for a code that a stranger has to be able to read.

What this page is not doing

Everything above describes what the resolver standard requires of any conformant service. It is not a description of how this business resolves anything. We make no claim on this page or anywhere else on this site that our own resolver conforms to that standard, because we have not established it.

Both documents carry their own change logs. The resolver standard's latest release, 1.2.1 of August 2026, fixes errata only, and the address grammar's 1.7.0 of August 2026 adds data attributes for new application identifiers, a pattern for recognising compressed addresses and aligned terms. Anybody describing a recent release as a major architectural change should be asked to point to the entry in that log.

## The request still has identifier semantics

Resolution starts with a request whose identifiers and qualifiers must still mean something. Use [GS1 Application Identifiers for Digital Product Passports](https://activatedigital.ai/knowledge/fields/gs1-application-identifiers-dpp) for the GS1 syntax boundary; this page remains the owner of what the scan and resolver do at runtime.

## What a conformant resolver cannot do

Five things the resolver standard does not specify, each established by reading the standard rather than inferred from a summary that stayed quiet about them. They are stated here as absences, not as complaints.

Five things the conformant resolver standard does not specify, read at the reference site, with what each absence leaves to somebody else.

| The absence | What is not in the standard | What follows from it |
|---|---|---|
| No trust model | Nothing verifies that the party operating a resolver is the legitimate holder of the identifier it answers for. | A resolution is a redirect. It is not an assertion that the record at the far end is correct, and not an assertion that whoever serves it was entitled to. |
| No continuity or retirement protocol | There is no specified procedure for handing a resolver over, winding one down or retiring the addresses it used to answer. | When the operator stops, what happens is a contract question, not a standards one: [when the link dies](https://activatedigital.ai/knowledge/passport/when-the-link-dies) takes that apart. |
| No caching guidance at all | The standard offers none. Not a recommended lifetime, not a rule for intermediaries, not a statement that the question is out of scope. | A mechanism widely expected to convey something time sensitive, a recall state being the obvious case, has no specified answer to how long anything in the path may keep serving a previous redirect. |
| Query strings largely out of scope | The query string sits largely outside the standard's scope, and a conformant resolver must send the whole string on when it redirects. | Convenient where the string carries harmless context. Poor where the address carries a batch number or a serial, because that value then travels to the target and to anything sitting in between. |
| A dead end rather than a fallback | Where a client asks for a link type the resolver holds nothing for, the specified outcome is a 404 Not Found rather than a fallback to the default, though the resolver may list the links it does hold. | A recycler asking for end of life handling receives nothing rather than something irrelevant. That is the honest behaviour, and it means any fallback has to be designed by the operator rather than inherited from the standard. |

None of that is a criticism. A resolver standard that also tried to settle trust, continuity and caching would be a far larger document and probably an unusable one, and the drafters were plainly deciding where the boundary sat rather than overlooking five things.

These questions are open at the standard layer. They get answered by a contract, by an operator's published policy or not at all. A buyer who assumes a conformance claim has covered them is buying an assumption, and the five rows above are the cheapest way to find out which of the three applies.

## A GS1 Digital Link URI does not have to use a resolver

A GS1 Digital Link URI can identify a resource directly. GS1 explicitly says applications must not assume that a Digital Link URI identifies a GS1-Conformant Resolver. A resolver becomes useful when one product identity needs to expose or route to several resources, but the resolver is not mandatory simply because Digital Link syntax is used.

That creates two legitimate scan paths:

- carrier -> GS1 Digital Link URI -> direct resource
- carrier -> GS1 Digital Link URI -> resolver -> selected resource
The URI, domain-control and resolver decision now has its own canonical explanation at [GS1 Digital Link for Digital Product Passports](https://activatedigital.ai/knowledge/fields/gs1-digital-link).

## Three context axes, and everything sold beyond them

A conformant resolver must act on one thing a client asks for, the link type, meaning which kind of target the client wants. It should take account of the requested language and may take account of the requested format. Those are the three the standard names.

Anything beyond those three axes is a private convention between one resolver and one client. That is not a prohibition and it is not a defect. It is a description of what conformance covers, and it means two equally conformant resolvers can behave completely differently the moment a request carries anything else.

This finding does the most work in a sales meeting. A pitch built on resolution that varies by shopper, by store, by campaign or by time of day is a pitch about something the standard does not reach. It may still be a good product. The standard allows it but defines none of it, so it should not be sold as though the standard had blessed it.

We publish no claim that context varying resolution is happening in production anywhere. We have not identified any named and verified deployment doing it. The one live example we looked at is a demonstration rather than a shipped consumer path. That is a statement about what we found and where we looked, not a statement that none exists.

## Where dynamism actually belongs

The design intent is visible in the vocabulary itself. The thing the standard makes stable is the link type. The thing it leaves free is what sits behind the link type.

So the architecture that survives contact with a printed label pushes the changing part to the target rather than into the resolution. A resolver holds a small and stable map from an identifier and a link type to a target address. The target address then serves whatever the moment requires, and it can be rebuilt, relocated or rewritten without anybody touching the map.

That arrangement has two properties worth paying for. The redirect stays cacheable and testable, which is what you want from the one part of the chain that has been printed and cannot be changed. And every change of behaviour then happens inside a system you can deploy on a Tuesday, rather than inside a mapping that was fixed onto a garment years earlier.

The inverse arrangement, where the resolver itself decides what the shopper sees, moves the volatile logic into the layer with the longest life and the least tooling. It also makes the service harder to hand to anybody else, which is a problem that only becomes visible at exactly the wrong moment.

A resolver does produce a record of what was asked for, and that record is a good deal less informative than it looks in a proposal. What a scan does and does not evidence is taken apart on [what a scan tells you](https://activatedigital.ai/knowledge/evidence/what-a-scan-tells-you).

## Five questions to ask a vendor

Each of these has a checkable answer. Not a persuasive answer, a checkable one: you can verify four of the five yourself, from outside, before the second meeting.

- **Which release of the resolver standard do you implement, and where is your published description of the service?** The description belongs at a well known location. Go and fetch it. If there is nothing there, the answer to the first half of the question stops mattering.
- **What do you return for a well formed address naming an identifier you do not hold?** Ask them to demonstrate it live. You are looking for a not found, carried by a not found status code. A branded page served with a success code is a specific answer, and it is the wrong one.
- **What happens when a client asks for a link type you hold nothing for?** Checkable the same way, using a link type they do not carry. A redirect to whatever page exists is the failure mode that quietly hands a recycler a marketing page.
- **Which context axes do you act on beyond link type, language and format?** Any answer naming a fourth is describing behaviour the standard allows but does not define. That may be a fine product decision. Conformance tells you nothing about it, and the proposal should not present it as though it did.
- **Who operates the resolver and who owns the domain, and what happens to both if you stop trading?** The standard specifies nothing here, so the answer lives in a contract or nowhere. Get it in writing and keep it beside your exit clause.
A vendor who answers all five without reaching for a slide is worth taking seriously, whatever scheme they have chosen. A vendor whose answers arrive as adjectives is telling you something useful too. Two questions sit either side of this one: what a resolved code actually proves, which is [not the same as proving the object](https://activatedigital.ai/knowledge/passport/identity-authentication-and-ownership), and [which carrier still answers in five years](https://activatedigital.ai/knowledge/passport/choosing-a-carrier-that-still-works).

## Keep exploring

The question this one usually raises next.

- [ComparePassport technologyAnd when nothing answersA code printed today is still in somebody's wardrobe long after the contract behind it lapses. What the standard leaves open about continuity, and what a contract has to close.→](https://activatedigital.ai/knowledge/passport/when-the-link-dies)
Also worth reading

- [Broader questionPassport technologyWhat the scan lands onA worked passport, row by row, including the rows that stayed empty and the reasons written on them.→](https://activatedigital.ai/knowledge/passport)
- [Related questionRules & scopeWhat a standards claim is worthWhich passport standards carry a presumption and which do not, plus what conformance to one actually buys.→](https://activatedigital.ai/knowledge/status/standards)
- [What to do nextPassport technologyAccessible packaging codesHow an on-product code can route to accessible digital information while keeping packaging-law duties separate.→](https://activatedigital.ai/knowledge/guides/accessible-packaging-product-code)

## Related

- [What Can a Product Code Do After the Sale?](https://activatedigital.ai/knowledge/guides/product-code-after-sale-services): post-sale product-specific services after a scan
- [Can One Product Identity Orchestrate Warranty, Repair and Returns?](https://activatedigital.ai/knowledge/guides/product-identity-warranty-repair-returns-orchestration):

## Sources

Two of the standards below are published by the organisation that runs a numbering scheme. The page states how far each was read rather than leaning on the fact of citation. Both were read at the organisation's reference site and never at its marketing site, because on the day of reading the marketing site was two ratifications behind the reference site on the same standard.

- [GS1 conformant resolver standard, at the reference site](https://ref.gs1.org/standards/resolver/) Standards bodyStandardRelevant provisions reviewed
GS1's standard for resolvers, release 1.2.1 of August 2026, read at GS1's reference site. This page rests on it for what a conformant resolver must do, which request details it names and the five things it leaves out. Its change log is part of the document and was read.

- [GS1 Digital Link URI Syntax standard](https://ref.gs1.org/standards/digital-link/uri-syntax/) Standards bodyStandardRelevant provisions read
GS1's standard for writing a GS1 identifier inside a web address, release 1.7.0 of August 2026, read at GS1's reference site. Used here to keep the address apart from the resolver: it says software must not assume such an address points to a resolver, and it records the removal of the old shortened forms. We read the syntax sections, the examples and the change log.

- [ISO/IEC 18975, encoding and resolving identifiers over HTTP](https://www.iso.org/standard/85540.html) International StandardRead from the public summary
ISO sells this standard, ISO/IEC 18975:2024, so we cite it for what its public catalogue entry says: it sets out ways to carry globally unique identifiers in web addresses and defines a basic common interface for asking online services about identified items. GS1's own address and resolver standards state that they conform to it. It is not a product passport standard.

- [Ecodesign for Sustainable Products Regulation (EU) 2024/1781, consolidated text](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02024R1781-20240628) EU lawArts. 9, 10, 11, 12CELEX 02024R1781-20240628In forceRelevant provisions reviewed
The EU framework law for digital product passports, read at the consolidated text. Used here for one point: Article 10 requires the identifier and the carrier to meet the ISO/IEC 15459 series listed in Annex III, or equivalent European or international standards, and no article names a numbering scheme. Annex III lists the GTIN only as one item a product act may select.

- [GS1 General Specifications, release 26.0](https://ref.gs1.org/standards/genspecs/) Standards bodyRelevant provisions read
GS1's core rules for its identifiers, release 26.0 of January 2026. Used here only for reuse: section 4.2.5 says an allocated GTIN must not be reallocated to another trade item, and section 4.16.1 keeps the older time-limited rules, 30 months for clothing, for numbers withdrawn before 1 January 2019.

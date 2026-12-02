# What Is the UN Transparency Protocol (UNTP), and How Does It Work?

Source: https://activatedigital.ai/knowledge/product-data/untp
Last verified: 6 September 2026
Summary: What UNTP is, how its product, conformity, traceability and identity credentials work, and why the protocol remains emerging as of September 2026.

## In 60 seconds

The UN Transparency Protocol, or UNTP, is a UN/CEFACT-governed interoperability protocol. It is designed to let supply-chain systems publish, discover and verify structured credentials using open web standards. It defines patterns for digital product passports, facility records, traceability events, conformity credentials and identity information, while leaving organisations free to choose their own software and hosting.

- As of **6 September 2026** UNTP should still be treated as emerging. The maintained public technical release is v0.7.0.
- The project had stated an expectation of 1.0 by 1 September 2026. The official pages checked do not yet show a public 1.0 release artefact.
- UNECE Recommendation No. 49 is the adopted policy recommendation. That does not make UNTP a legal requirement or mean its technical components are finished.
- Most implementer register entries remained planned. Reeco was shown as active against UNTP 0.7.0, with no conformance observations recorded.
- UNTP is not a central database, not a software platform and does not require blockchain.
UNTP is an emerging way for organisations to exchange product, facility, traceability, conformity and identity data as machine-verifiable credentials. It's not a central database, not a software platform and not a replacement for the law that creates a Digital Product Passport obligation.

As of **6 September 2026**, UNTP should still be treated as **emerging**. The official documentation continues to describe the technical specification as work in progress and suitable for pre-production pilots. The maintained public technical release is v0.7.0. The project had stated an expectation of 1.0 by 1 September 2026, but the official pages checked for this article do not yet show a public 1.0 release artefact. Mature underlying standards such as W3C Verifiable Credentials and DIDs do not, by themselves, make the UNTP profile production-settled.

## UNTP in one sentence

UNTP is a common protocol for packaging and exchanging supply-chain facts so that one organisation can publish them and another can discover and verify them without both parties first agreeing a private point-to-point data format.

Product data usually crosses organisational boundaries. A brand might hold the product master. A factory holds production evidence. A certification body holds an assessment result. A logistics provider creates events. A regulator, customer or downstream business may need only part of that picture.

UNTP tries to make those exchanges more portable. The protocol is deliberately **protocol over platform**. It does not require every participant to join one vendor network or copy all of its data into one global database. Credentials can remain distributed and be retrieved through resolvable identifiers and service links.

This decentralised design is also why UNTP is better understood as an interoperability layer than as a new product-data system. A business can keep a governed internal product record and expose selected facts through UNTP credentials when there is a reason to exchange them.

## Recommendation 49 and the technical protocol are not the same thing

UNECE Recommendation No. 49, *Transparency at Scale*, is the adopted policy recommendation. It sets the broader direction for scalable, interoperable and trustworthy information exchange across value chains.

UNTP is the technical work that turns that direction into implementable data and credential patterns. Recommendation 49 being adopted doesn't mean every UNTP technical component is finished, nor does it turn an emerging protocol profile into a legal requirement.

A useful rule is:

- **Recommendation 49** provides the policy framework and rationale.
- **UNTP** provides the developing technical protocol and implementation patterns.
- **Jurisdictional law** still decides what information is legally required, by whom and for which products.

## The UNTP architecture: product, facility, event, conformity and identity

UNTP is easier to understand as a small set of related credential types rather than one giant passport schema.

| Component | What it is for | What it does not establish by itself |
|---|---|---|
| **Digital Product Passport (DPP)** | A verifiable credential carrying product information and claims | That a jurisdictional DPP law has been satisfied |
| **Digital Facility Record (DFR)** | Structured information about a facility involved in a value chain | That every product from the facility has a particular property |
| **Digital Traceability Event (DTE)** | Events that describe movement, transformation or custody | That the underlying event is factually true merely because it is signed |
| **Digital Conformity Credential (DCC)** | Structured conformity-assessment evidence against identified criteria | That cryptographic validity replaces competent assessment or testing |
| **Digital Identity Anchor (DIA)** | An emerging pattern for connecting digital identifiers to authoritative identity evidence | That control of an identifier alone proves legal identity |
| **Identity Resolver (IDR)** | A way to discover service links and credential locations from identifiers | That a discovered credential is valid or trustworthy |
| **Verifiable Credential profile** | The common machine-verifiable envelope used across UNTP credential types | That every claim inside the credential is true |

The components are designed to work together, but they do not have to collapse into one document. A product credential can point to conformity evidence. A traceability event can refer to a product identifier. A facility record can provide context without being copied into every product record.

This is one of UNTP's more useful architectural ideas: **the product record does not have to carry every piece of evidence inside itself**.

## What a Discover, Resolve, Verify flow actually does

UNTP separates three jobs that are often blurred together.

**Discover** starts with an identifier. The identifier tells software what it is dealing with and gives it a route towards relevant digital services or records.

**Resolve** follows that route. An Identity Resolver can return links to credentials or service endpoints associated with the identifier.

**Verify** is a separate act. The receiving system still has to check the credential's proof, issuer information, status and whatever trust policy applies to the claim.

Finding a credential doesn't prove it. A URL resolving successfully does not mean the issuer is authorised. A valid cryptographic proof does not prove the physical object in front of you is the object described by the record.

For the deeper trust boundary, see [what a verifiable credential actually proves](https://activatedigital.ai/knowledge/evidence/verifiable-credentials). For the identity and discovery side, see [how product identity can become an API endpoint](https://activatedigital.ai/knowledge/guides/product-identity-api-endpoint).

## UNTP reuses mature standards, but the profile is still emerging

UNTP is not trying to invent every technical layer from scratch. Its architecture builds on standards that already have their own maturity and adoption history.

| Layer | Current position | What that means |
|---|---|---|
| W3C Verifiable Credentials Data Model 2.0 | **Now** | Published W3C Recommendation for expressing verifiable credentials |
| W3C DID Core 1.0 | **Now** | Published W3C Recommendation for decentralised identifiers; blockchain is not required |
| GS1 EPCIS 2.0 | **Now** | Mature event-data standard that UNTP traceability patterns can profile rather than replace |
| UNTP credential profiles and architecture | **Emerging** | Concrete specification and pilots exist, but the protocol remains work in progress |
| UNTP graph validation | **Possible / draft** | Useful design direction, not a finished production conformance regime |

This mixed maturity is normal in standards work. A new profile can sit on mature foundations and still need time for its own release stability, conformance tooling and deployment evidence.

**UNTP does not require blockchain**. W3C DIDs can use different methods and underlying technologies. UNTP's architectural requirement is interoperability around identifiers, credentials and verification, not one ledger technology.

## What implementation evidence exists today

UNTP has moved beyond a purely conceptual paper exercise. The official software implementer register contains named implementers and records their stated development status.

At the 6 September 2026 check, most entries remained planned rather than evidenced as mature production implementations. One listed implementation, Reeco, was shown as active against UNTP 0.7.0, but the register recorded **no conformance observations** for it.

So the strongest defensible statement isn't “UNTP is already proven at scale” but that there is an active implementation community and pre-production work around a concrete protocol, while broad conformance and production evidence are still developing.

Register membership is not the same as observed conformance. A pilot is not the same as a durable production deployment. The protocol's own status language remains the better guide to maturity.

## Where UNTP fits beside existing standards and regulation

UNTP sits in a different layer from most of the rules it may interact with.

A regulation can say that a product must have a Digital Product Passport and define the information that must be available. A European standard can define horizontal technical requirements for parts of that system. A sector standard such as EPCIS can define how a particular kind of event data is represented. UNTP can then provide a common credential and discovery pattern for exchanging some of those facts across organisations and jurisdictions.

So coexistence is more plausible than replacement.

For example, UNTP Digital Traceability Events can work with established event models rather than forcing businesses to abandon them. See [EPCIS events versus product master data](https://activatedigital.ai/knowledge/product-data/epcis-events-vs-product-master-data) for the distinction. For the regulatory comparison, see [EU Digital Product Passport vs UNTP DPP](https://activatedigital.ai/knowledge/regulation/eu-dpp-vs-untp). For the status of the European horizontal DPP standards, use the [DPP standards status owner](https://activatedigital.ai/knowledge/status/standards).

## What should a company do now?

For most organisations, the sensible position is **learn and pilot, but do not make UNTP your only production truth layer yet**.

**Watch** the official version and implementation registers. The protocol is moving quickly enough that version assumptions should be dated and revisited.

**Pilot** if you have a real cross-company interoperability problem, especially where the same governed product or conformity facts need to be exchanged with several parties. A pilot can test identifier resolution, credential generation, verification and mapping without pretending the standard is settled.

**Keep your internal product record independent of the exchange profile.** Your source of truth should know which fact is current, what evidence supports it and at what granularity it applies. That makes it possible to publish the same governed fact through an EU DPP interface, UNTP credential or another channel without letting one emerging protocol become the master record.

**Do not treat technical verification as substantive assurance.** A signed credential is valuable, but it does not remove the need to know who made the claim, what evidence supports it and whether the claim applies to the physical product.

## What would change this page

This page should be rechecked when UN/CEFACT publishes a stable UNTP 1.0 release, changes the status language on the official specification, publishes formal conformance tooling or records credible conformance observations and sustained production deployments in the implementer register.

Those events could justify moving parts of UNTP from **emerging** towards **now**. Until then, the safest description is a concrete, actively implemented pre-production interoperability protocol built on several mature standards.

## Keep exploring

The questions this page usually raises next.

- [Another angleNext questionEU DPP vs UNTP DPP: What Is the Difference and Can They Work Together?Compare the EU Digital Product Passport with UNTP DPP, including law, registry, identity, data hosting and where UNTP can support…→](https://activatedigital.ai/knowledge/regulation/eu-dpp-vs-untp)
- [Evidence behind thisNext questionWhat Does a Verifiable Credential Actually Prove?Can a machine verify a product certificate? What verifiable credentials and Digital Conformity Credentials prove, and what they do…→](https://activatedigital.ai/knowledge/evidence/verifiable-credentials)
- [What to do nextNext questionProduct as an API Endpoint: Why Discovery Is Not PermissionProduct identity can make a service discoverable. It cannot make the call authorised.→](https://activatedigital.ai/knowledge/guides/product-identity-api-endpoint)

## Sources

- [UNTP Documentation Versions, UNECE / UN/CEFACT](https://untp.unece.org/versions/)
- [UNTP Technical Specifications, UNECE / UN/CEFACT](https://untp.unece.org/docs/specification/)
- [About UNTP, UNECE / UN/CEFACT](https://untp.unece.org/docs/about/)
- [UNTP Requirements, UNECE / UN/CEFACT](https://untp.unece.org/docs/about/Requirements/)
- [UNTP Architecture, UNECE / UN/CEFACT](https://untp.unece.org/docs/specification/Architecture/)
- [UNTP Digital Product Passport specification, UNECE / UN/CEFACT](https://untp.unece.org/docs/specification/DigitalProductPassport/)
- [UNTP Software Implementer Register, UNECE / UN/CEFACT](https://untp.unece.org/docs/implementations/swi/)
- [Recommendation No. 49: Transparency at Scale, UNECE](https://unece.org/trade/publications/recommendation-ndeg-49-ecetrade493-transparency-scale-fostering-sustainable)
- [Verifiable Credentials Data Model v2.0, W3C](https://www.w3.org/TR/vc-data-model-2.0/)

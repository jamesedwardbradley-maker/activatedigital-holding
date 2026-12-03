# What Is a Data Space, and How Does Catena-X Fit DPP Architecture?

Source: https://activatedigital.ai/knowledge/product-data/data-spaces-catena-x
Last verified: 3 December 2026
Summary: What a data space does, how Catena-X combines connectors, digital twins and contracts, plus why that stack is not required for every EU DPP.

## In 60 seconds

A data space is not the database where a Digital Product Passport lives. It is the environment around cross-company data exchange: who can participate, how data can be discovered, what policies apply, how agreements are made and how selected information moves between parties.

- EU law requires interoperable DPPs. It does not require Catena-X, Asset Administration Shells, Gaia-X or Eclipse Dataspace Components.
- Six DPP standards were cited as harmonised standards in **July 2026**. They create interoperability outcomes, not a universal implementation.
- The Catena-X Digital Twin Registry is not the EU DPP Registry. Joining Catena-X does not replace EU registration obligations.
- ISO/IEC 20151-1 on dataspaces was under publication (stage 60.00) as at 3 December 2026, with publication expected in December 2026.
- Not established: independent, market-wide proof of ROI or adoption for DPP data-space architectures.
Catena-X is a concrete automotive implementation of that idea, but neither Catena-X nor the wider data-space stack is a universal requirement for an EU Digital Product Passport.

Catena-X's architecture combines participant onboarding, EDC-based connectivity, catalogues and data contracts, Digital Twin Registries, AAS-aligned digital twins and shared semantic models. For its Digital Product Passport use case, those layers support controlled business-to-business exchange of DPP-related information.

EU law requires interoperable DPPs and open, interoperable data exchange. It does not require Catena-X, Asset Administration Shells, Gaia-X or Eclipse Dataspace Components. If your main requirement is a public or relatively simple passport reached from a persistent product identifier, a conventional web and resolver architecture can be enough. A data space earns its place when the harder problem is governed exchange across several independent organisations.

## Start with the jobs, not the acronyms

Most confusion comes from asking one component to do the job of another. A product-data architecture can contain several layers without turning them into one system.

| Layer | Main job | What it does not automatically become |
|---|---|---|
| ERP, PIM, PLM and evidence systems | Maintain approved facts, documents and operational records | A cross-company exchange environment |
| DPP publication layer | Assemble and expose the passport information required for the product | The EU Registry or a sector data space |
| EU DPP Registry | Register and validate defined DPP identifiers and metadata, with a semantic repository | The full passport-data store |
| Resolver | Route a persistent identifier or URI towards one or more resources | A permission, contract or trust decision |
| Digital Twin Registry | Register and discover digital twins and their aspects inside an ecosystem such as Catena-X | The EU statutory DPP Registry |
| Dataspace connector and protocol layer | Support catalogues, contract negotiation, policy and transfer processes | The whole data space or the source of product truth |
| EPCIS | Represent and exchange event and visibility data about identified objects | The DPP master record or the data space |

Adding a data space doesn't settle [which system should own each product fact](https://activatedigital.ai/knowledge/product-data/which-system-owns-each-fact): representation and exchange layers can publish or move governed information without becoming authoritative for every fact.

The same separation applies to the [EU DPP Registry](https://activatedigital.ai/knowledge/regulation/where-passport-data-lives). The Registry is a legal registration and validation layer. It is not the place where every complete DPP must be hosted and it is not a sector data space.

## What a data space actually is

A data space is a governed environment in which independent organisations can share selected data under agreed technical, organisational, legal and business rules.

That definition is broader than a connector or an API. The Data Spaces Support Centre separates the problem into business, governance, legal and technical building blocks. IDSA makes the same point from a different angle: controlled data sharing between participants, not one central database.

A real cross-company exchange has several questions to answer at once:

- **Business:** why would one participant share the data and another consume it?
- **Governance:** who may join, who sets rules and how disputes or policy breaches are handled?
- **Legal:** what agreement or permission governs the exchange?
- **Semantic:** do the parties mean the same thing by the data they exchange?
- **Technical:** how are datasets discovered, contracted for and transferred?
- **Operational:** how are identities, versions, logs and failures managed over time?
The emerging ISO terminology should not be overstated. As at 3 December 2026, ISO lists ISO/IEC 20151-1 on dataspaces as under publication (stage 60.00), with publication expected in December 2026. That makes the standards work real but not yet published. It's safer to describe the job the architecture performs than to imply that one final universal data-space model has already settled.

## IDSA, DSSC, Dataspace Protocol, EDC and Gaia-X are not synonyms

Several names appear together in data-space presentations, but they sit at different layers.

| Term | Practical role |
|---|---|
| Data space | The whole governed environment for cross-company data sharing |
| DSSC Blueprint | A reference framework for designing data spaces across business, governance, legal and technical layers |
| IDSA | An industry association and architecture/rulebook source for sovereign data-sharing concepts |
| Dataspace Protocol | A protocol for catalogue discovery, contract negotiation and transfer-process coordination |
| Eclipse Dataspace Components (EDC) | An implementation framework/toolkit for connectors, policies and data-exchange workflows |
| Gaia-X | A trust and compliance framework that can support ecosystem onboarding and governance |
| Catena-X | A sector ecosystem that combines several of these ideas into a concrete automotive data-sharing architecture |

The Dataspace Protocol does not define the complete data space. EDC does not define the complete data space either. Gaia-X is not another name for Catena-X. Each can contribute to a wider architecture without owning the whole problem.

This also explains why [discovery is not permission](https://activatedigital.ai/knowledge/guides/product-identity-api-endpoint). Finding a dataset, service or digital twin is one step. Being allowed to receive or act on it is another.

## How Catena-X composes the stack for DPP exchange

Catena-X is useful because it turns abstract data-space language into a visible sequence of jobs.

A simplified DPP-related flow looks like this:

- **A participant joins the ecosystem.** Identity, onboarding and ecosystem rules establish who is taking part.
- **A connector exposes discoverable assets and policies.** Catena-X uses EDC-based connectivity directly or through managed services.
- **Catalogue and contract processes establish the exchange.** The parties discover an offer, negotiate the relevant agreement and prepare the transfer process.
- **A Digital Twin Registry helps locate the relevant digital twin and aspects.** The DTR is an ecosystem discovery component, not the EU DPP Registry.
- **The twin exposes structured information.** Catena-X uses AAS-aligned digital twins and semantic aspect or submodel structures.
- **Selected DPP-related information is exchanged under the agreed conditions.** Catena-X's DPP use case is deliberately concerned with controlled business-to-business information rather than pretending every DPP resource is public.
The result is not one giant Catena-X database. The architecture is deliberately distributed. Product facts can still come from existing source systems, while the data-space layers control how selected representations are discovered and exchanged.

If you need the representation side rather than the exchange side, see [Digital Product Passport vs Digital Twin vs Asset Administration Shell](https://activatedigital.ai/knowledge/product-data/dpp-vs-digital-twin-aas).

## EU law does not require the Catena-X stack

Regulation (EU) 2024/1781 requires DPP data to use open standards and interoperable formats and requires technical, semantic and organisational end-to-end interoperability. Six DPP standards were cited as harmonised standards in July 2026. Those requirements create interoperability outcomes. They do not prescribe Catena-X, AAS, Gaia-X or EDC as the universal implementation.

The difference is practical as well as legal. A business can meet a public DPP publishing need with a much simpler architecture than a multinational supply network exchanging restricted engineering, lifecycle or traceability data between independent parties.

The [EU DPP Registry implementation](https://activatedigital.ai/knowledge/guides/eu-dpp-registry-what-businesses-still-need) is a separate workstream from joining a sector data space. Registering a passport does not onboard an organisation into Catena-X. Joining Catena-X does not replace the EU registration obligations that apply to an in-scope DPP.

## EU Registry, resolver, Digital Twin Registry and connector do four different jobs

These components are easy to collapse into one vague idea of "discovery". They should stay separate.

| Component | It helps answer | It does not by itself answer |
|---|---|---|
| EU DPP Registry | Has this DPP been registered with the EU system and does the submitted registration pass the specified checks? | Where all detailed passport payload data is hosted |
| Web resolver | Where should this product identifier lead for a particular resource or service? | Whether the caller may receive restricted data |
| Catena-X Digital Twin Registry | Which registered digital twin and aspects represent the asset inside the Catena-X ecosystem? | Whether the EU legal registration obligation is satisfied |
| Dataspace connector | What datasets or services are offered and what contract/policy/transfer process applies? | Whether the underlying product claim is factually true |

A [GS1 Digital Link URI and resolver](https://activatedigital.ai/knowledge/fields/gs1-digital-link) can be an elegant identity and web-routing layer. It is still solving a different problem from a sector Digital Twin Registry or a data-space connector.

## What data sovereignty means, and what it does not prove

Data-space programmes often use the term **data sovereignty**. The useful meaning is that a participant retains meaningful agency over how its data is offered and under which agreed conditions it is shared. Identity, contracts, policy expressions, connector controls and governance rules can all strengthen that position.

That is valuable, but it should not be described as an absolute technical guarantee. Once information has been disclosed to another party, contracts and technical controls can limit or deter misuse, but they do not make copying or misuse physically impossible in every architecture.

So a sound claim is: data-space mechanisms can improve controlled sharing and policy enforcement.

A claim we would not make is: a data space guarantees the recipient can never misuse the data.

## Where EPCIS and source systems still fit

A richer exchange architecture does not make event standards or master systems disappear.

[EPCIS remains the event and visibility layer](https://activatedigital.ai/knowledge/product-data/epcis-events-vs-product-master-data) when the business question is what happened to an identified object, where, when and in what business context. Those events can be referenced or exchanged through a wider data-space architecture without turning EPCIS into the DPP itself.

The same applies to master data. A connector can exchange a product composition, certificate status or part identifier, but the connector does not become authoritative merely because it moved the value. Provenance should continue to point back to the governed source and evidence.

## When a data space is justified

A data space becomes easier to justify when several of these conditions are true:

- many independent organisations need to exchange data repeatedly;
- much of the information is restricted rather than public;
- participants need common onboarding and trust rules;
- bilateral API agreements are becoming hard to govern;
- the same datasets or services need to be discoverable by many authorised partners;
- contract and policy conditions need to travel with the exchange process;
- digital twins, component hierarchies or lifecycle information already matter operationally;
- the sector has adopted a concrete ecosystem that trading partners actually use.
In that situation, the cost of the richer architecture is solving a real coordination problem.

## When a normal web DPP may be enough

Do not treat architectural complexity as a maturity score.

A simpler DPP can be the better design when the main job is to publish stable or slowly changing information to broad audiences. A persistent identifier, durable domain, web resource, governed product record and appropriate access controls may solve the requirement without a sector connector, DTR or full digital-twin stack.

CIRPASS-2 work has explicitly explored a "simplest possible" DPP architecture. That is useful counterevidence to the idea that every compliant passport must be built as an industrial data-space deployment.

The test: **what cross-company problem would the extra layer solve?** If the answer is unclear, adding it because the terminology sounds advanced is likely to create more governance than value.

## What is settled now and what is still moving

**NOW:** ESPR's interoperability requirements are law. Six DPP standards were cited as harmonised standards in July 2026. Catena-X, the Dataspace Protocol, EDC, Gaia-X and AAS all have current specifications or implementations that can be used today.

**EMERGING:** formal international data-space terminology is still settling. ISO/IEC 20151-1 was under publication (stage 60.00) on 3 December 2026, not yet published. Semantic convergence across different modelling approaches is also still developing.

**NOT ESTABLISHED:** public evidence is much stronger for specifications, products and pilots than for independent, market-wide proof of ROI or adoption for DPP data-space architectures. Vendor and ecosystem examples demonstrate capability. They should not be turned into universal economic claims.

## Practical questions before choosing a data space

Before adding Catena-X or another data-space architecture, answer these questions in order:

- Which product facts remain authoritative in existing systems?
- Which information is public and which needs controlled B2B exchange?
- Who are the participants and what shared governance do they need?
- What has to be discovered: a web resource, a digital twin, a dataset or an executable service?
- What contract, policy or entitlement must be checked before data moves?
- Which semantic model must the parties share?
- Do trading partners already use the chosen ecosystem and versions?
- What happens if the connector, service provider or ecosystem changes?
- Which obligations still sit outside the data space, including EU DPP registration?
If those questions point to repeated governed exchange across organisations, a data space can be a sensible architecture. If they point mainly to durable publication of passport information, start simpler.

## What would change this page

This answer would need material review if:

- ISO/IEC 20151-1 is published with materially different concepts;
- Catena-X materially changes its DPP, Digital Twin Registry or connector architecture;
- the Dataspace Protocol or EDC changes in a way that alters the role boundaries described here;
- EU DPP rules begin to prescribe an industrial data-space technology that the current framework does not require;
- independent evidence establishes materially different adoption or economic outcomes at scale.

## Where this connects

Related resources this page depends on.

- [CompareConnectedWhat Is Product Data Syndication? How Product Data Becomes Retailer Feedscontrolled B2B exchange versus retailer and marketplace syndication→](https://activatedigital.ai/knowledge/product-data/product-data-syndication)

## Sources

- [Regulation (EU) 2024/1781, ESPR](https://eur-lex.europa.eu/eli/reg/2024/1781/oj/eng) EU law
- [Commission Implementing Decision (EU) 2026/1736 on harmonised DPP standards](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32026D1736) Delegated or implementing act
- [Commission Implementing Regulation (EU) 2026/1778 on the DPP Registry](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32026R1778) Delegated or implementing act
- [Data Spaces Support Centre Blueprint v3.0](https://blueprint.dssc.eu/)
- [IDSA: What Is a Dataspace?](https://kb.internationaldataspaces.org/external/rulebook/003_WhatIsADataspace/)
- [ISO/IEC 20151-1 status page](https://www.iso.org/standard/86589.html)
- [Dataspace Protocol 2025-1](https://eclipse-dataspace-protocol-base.github.io/DataspaceProtocol/2025-1/)
- [Eclipse Dataspace Components Developer Handbook](https://github.com/eclipse-edc/docs/blob/main/developer/handbook.md)
- [Gaia-X Trust Framework Architecture](https://docs.gaia-x.eu/technical-committee/architecture-document/latest/trust_framework_architecture/)
- [Catena-X CX-0002 Digital Twins in Catena-X](https://catenax-ev.github.io/docs/standards/CX-0002-DigitalTwinsInCatenaX)
- [Catena-X CX-0143 Digital Product Passport use case standard](https://catenax-ev.github.io/docs/standards/CX-0143-UseCaseCircularEconomyDigitalProductPassportStandard/introduction)
- [GS1 Digital Link URI Syntax 1.7.0](https://ref.gs1.org/standards/digital-link/uri-syntax/1.7.0/) Standards body
- [GS1-Conformant Resolver Standard](https://ref.gs1.org/standards/resolver/) Standards body
- [GS1 EPCIS and CBV Standard](https://ref.gs1.org/standards/epcis/)
- [CIRPASS-2 / TNO: The simplest possible Digital Product Passport system](https://publications.tno.nl/publication/34644258/tsRVzgt8/tammet-2025-simplest.pdf)

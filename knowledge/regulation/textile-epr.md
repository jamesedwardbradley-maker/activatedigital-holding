# EU Textile EPR: Dates, Registration and the Product Data Behind Producer Fees

Source: https://activatedigital.ai/knowledge/regulation/textile-epr
Last verified: 3 September 2026
Summary: EU textile EPR now has a binding framework. See the 2027/2028 dates, Member-State registration model, producer fees and product data to prepare.

## In 60 seconds

**Directive (EU) 2025/1892 makes extended producer responsibility binding for textiles, textile-related products and footwear, but it creates no single EU registration and no single EU fee. Member States must transpose it by [17 June 2027](https://activatedigital.ai/knowledge/data), and textile EPR schemes must be established by 17 April 2028.**

- Directive (EU) 2025/1892 is adopted and amends the Waste Framework Directive. National transposition is required.
- Transposition deadline **17 June 2027**.
- EPR schemes established by **17 April 2028** at the latest.
- Harmonised producer-registration format: Commission implementing acts due **17 April 2027**.
- Articles 22a to 22d apply to qualifying microenterprises from **17 April 2029**.
Producers will register in each relevant Member State where they first make covered products available, normally work through a producer responsibility organisation and fund defined collection and waste-management costs. The fees are based on weight and, where appropriate, quantity, with modulation linked to adopted ecodesign criteria and other harmonised sustainability criteria.

So the preparation job is market-by-market registration readiness plus governed product and volume data, not guessing a single EU fee table.

## Legal status

| Question | Current answer |
|---|---|
| Instrument | Directive (EU) 2025/1892 amending the Waste Framework Directive |
| Status | **ADOPTED - NATIONAL TRANSPOSITION REQUIRED** |
| Transposition deadline | **17 June 2027** |
| EPR schemes established | **17 April 2028** at the latest |
| Harmonised producer-registration format | Commission implementing acts due **17 April 2027** |
| Microenterprise timing | Articles 22a to 22d apply to qualifying microenterprises from **17 April 2029** |
| Main scope | Textile, textile-related and footwear products listed in Annex IVc |
| Registration model | Member-State producer registers, not one EU register |

Primary source: [Directive (EU) 2025/1892](https://eur-lex.europa.eu/eli/dir/2025/1892/oj).

## The important distinction: EU framework, national execution

The Directive harmonises the shape of the system, but the operating layer is national.

Member States have to establish producer registers. A producer is to register in each Member State where it first makes covered Annex IVc products available on the market. The registration information includes identity and contact information, relevant national identifiers, product classification using CN codes and information about the producer responsibility organisation or mandate where applicable.

So a brand selling into five EU markets shouldn't model “EU textile EPR registration” as one Boolean field. It needs a market-aware record:

- market;
- producer role;
- registration status;
- registration number;
- producer responsibility organisation;
- product/CN scope;
- period;
- quantities or weight made available;
- fee basis and evidence.
This regulated fact needs a clear owner. See [Which System Should Own Each Product Fact?](https://activatedigital.ai/knowledge/product-data/which-system-owns-each-fact).

## What businesses should do

| Action | What it means in practice |
|---|---|
| **DO NOW** | Map every Member State in which you first make Annex IVc products available and identify the likely producer entity for that market. |
| **DO NOW** | Clean the product classification needed to determine whether the goods fall within Annex IVc. |
| **DO NOW** | Build a market-by-market ledger for registration number, responsible entity, PRO and reporting period. |
| **PREPARE** | Measure product weight and, where needed, quantity at a level that can support future EPR reporting and fee calculations. |
| **PREPARE** | Keep the product attributes that could feed future eco-modulation governed and evidence-backed, without inventing the final fee logic. |
| **WATCH** | National transposition, the Commission's harmonised registration format and any implementing act on fee-modulation criteria. |
| **DO NOT HARD-CODE** | One EU registration number, one fee schedule or one universal national launch date. |

The product record is the part that serves every one of these duties at once, and ActivateDigital will [get the textile product record in order first](https://activatedigital.ai/textile-digital-product-passport-software).

## What drives the producer contribution?

The directive says producer responsibility organisations must ensure financial contributions are based on **weight and, where appropriate, quantity** of the products concerned.

For covered textiles and footwear, contributions are also to be modulated using the ecodesign requirements adopted under Regulation (EU) 2024/1781 that are most relevant to waste prevention and treatment, or other Union law that establishes harmonised sustainability criteria and measurement methods.

There are two consequences.

First, the product-data problem is real before the final fee mechanics are known. Weight, quantity, product class, market and producer identity are not speculative fields.

Second, the **final eco-modulation formula is not something a business should invent now**. The directive allows implementing acts to lay down modulation criteria where necessary and explicitly says those acts do not set the precise level of contributions. National scheme economics still matter.

So the right preparation is to improve the evidence behind product facts, not publish a pretend 2028 fee calculator.

## Online marketplaces and fulfilment are part of the system

The directive also connects EPR registration to online-platform and fulfilment workflows.

Member States must ensure covered online platforms obtain producer registration information and a self-certification before allowing producers to offer the products to EU consumers. Producers offering the goods to end users must also provide specified information to fulfilment service providers when contracting for covered services.

That makes the registration number a commercial-access fact as well as a waste-compliance fact. It can become something a marketplace asks for before the product can be sold.

If your wider question is which rules attach to an online listing rather than to producer registration, keep the owner separate: [What Product Information Must an EU Online Listing Show Under the GPSR?](https://activatedigital.ai/knowledge/regulation/gpsr-online-listing-product-information).

## Does a small brand have to prepare now?

The directive includes later application for qualifying microenterprises, with Articles 22a to 22d applying from **17 April 2029**. That is not the same as saying small businesses can ignore the system until 2029.

A business still needs to know:

- whether it meets the legal microenterprise test;
- which entity is the producer in each Member State;
- which products are covered;
- whether a national scheme already exists under older national law;
- what a marketplace or fulfilment provider will require before sale.
The EU framework sets a floor. Existing national EPR arrangements can make the practical route earlier or different.

## What this does not mean

**It is not a Digital Product Passport.** Textile EPR is a waste and producer-responsibility regime. A future textile DPP is a product-information regime under ESPR. The same product facts may support both, but the legal objects are different. See [What Is a Textile Digital Product Passport?](https://activatedigital.ai/knowledge/digital-product-passport/textiles).

**It is not one EU register.** Registration is organised through Member-State registers.

**It is not one EU price per garment.** The directive harmonises core principles and allows harmonised fee-modulation criteria, but the precise contribution level is not set by the EU implementing act contemplated in the directive.

**It is not a reason to hard-code future textile ecodesign metrics.** Fee modulation can depend on ecodesign requirements once those requirements and measurement methods are adopted.

## The useful data model

A minimum future-proof EPR record should be able to connect:

**Product** → identifier, CN/product class, weight, quantity unit, relevant sustainability attributes

**Market** → Member State, first-made-available event, period

**Responsible entity** → producer legal entity, representative where relevant

**Registration** → authority/register, number, status, effective period

**PRO** → organisation, mandate, scheme

**Reporting** → weight/quantity placed on market, contribution basis, evidence and submission history

The design rule: don't make the DPP the system of record for all of this. The passport can publish or reference facts where law eventually requires it. The underlying governed records still need owners.

## What would change this page

Recheck when:

- a Member State publishes or amends its transposition measures;
- the Commission adopts the harmonised registration format due by 17 April 2027;
- the Commission adopts fee-modulation criteria;
- Annex IVc is amended;
- textile ecodesign requirements under ESPR are adopted and become a legal input to modulation.
Track those events on the [EU Product Regulation Action Radar](https://activatedigital.ai/knowledge/regulation/what-applies-today).

## Keep exploring

**Next question:** which obligations already affect unsold textile stock before the EPR schemes are fully established?

- [CompareNext questionEU Ban on Destroying Unsold Textiles→](https://activatedigital.ai/knowledge/regulation/destroying-unsold-stock)
- [Another angleNext questionWhat Is a Textile Digital Product Passport?→](https://activatedigital.ai/knowledge/digital-product-passport/textiles)
- [Another angleNext questionWhich System Should Own Each Product Fact?→](https://activatedigital.ai/knowledge/product-data/which-system-owns-each-fact)

## Primary sources

- [Directive (EU) 2025/1892](https://eur-lex.europa.eu/eli/dir/2025/1892/oj) EU law
- [Current consolidated Waste Framework Directive](https://eur-lex.europa.eu/eli/dir/2008/98) EU law

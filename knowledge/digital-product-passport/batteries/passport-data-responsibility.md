# Who Is Responsible for the Data in a Battery Passport and How Do You Show Where It Came From?

Source: https://activatedigital.ai/knowledge/digital-product-passport/batteries/passport-data-responsibility
Last verified: 7 November 2026
Summary: **Short answer:** The economic operator placing the battery on the EU market is responsible for accurate, complete and up-to-date passport information under Article 77(4). Written authorisation can delegate the work while that responsibility remains with the operator. A clear provenance display identifies the issuer, evidence and status of each value. Applicability, the required method and operator approval still need separate review.

- Article 77(4) makes the economic operator placing the battery on the market responsible for the passport being accurate, complete and up to date.
- A provenance display makes the issuer, supporting evidence and status of each value visible.
- Our proposed display uses three labels: declared by the operator, estimated by ActivateDigital or not stated. Applicability and approval remain separate decisions.

## What the law says about responsibility

Article 77(4) makes the economic operator placing the battery on the market responsible for accurate, complete and up-to-date passport information and permits written authorisation for another operator to act on its behalf ([Regulation (EU) 2023/1542, Article 77](https://eur-lex.europa.eu/eli/reg/2023/1542/oj/eng)). Article 3(1)(22) defines economic operator to include the manufacturer, authorised representative, importer, distributor and fulfilment service provider. For a home storage battery made in China and sold under a European brand, identify the entity that first places the finished battery on the EU market. Its actual role and transaction determine responsibility; the brand name or cell supplier alone does not settle it.

The Commission FAQ repeats the point twice: "The economic operator placing the battery on the market remains responsible for compliance and for the data included". A written authorisation to a service provider "does not transfer the ultimate legal responsibility" ([Commission FAQ on the battery passport](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/eu-digital-product-passport-faq-batteries_en)). Article 78 adds that the passport data "shall be stored by the economic operator responsible ... or by operators authorised to act on their behalf". It must remain available after that operator ceases to exist.

After preparation for re-use, preparation for repurposing, repurposing or remanufacturing, Article 77(7) transfers passport responsibility to the operator placing the resulting battery on the market or putting it into service. The new passport must link to the original passport or passports. Ordinary repair or simple reuse does not automatically trigger this rule. See [when a lifecycle operation transfers passport responsibility](https://activatedigital.ai/knowledge/digital-product-passport/batteries/second-life).

The passport does carry two pointers to responsibility already. Annex XIII point 1(r) is the EU declaration of conformity. Article 7(1)(g), when it applies, is a public link to the study behind the carbon footprint. Both point at other documents. Neither says, row by row, whether a value was declared by the operator or produced by someone else.

## Why we added a provenance statement

A useful provenance display tells the reader who supplied a value, which evidence supports it and what review it has passed. Our proposed statement brings that context alongside the public value. The [Catena-X PCF Rulebook v4](https://catenax-ev.github.io/assets/files/CX-NFR-PCF-Rulebook_v.4.0-760ee9e1d078f76317dc8e91f785d183.pdf) also includes method and data-quality context. Each implementation needs to preserve the meaning of its chosen evidence fields.

This distinction matters [when supporting battery information is missing](https://activatedigital.ai/knowledge/digital-product-passport/batteries/fields-no-maker-publishes-yet). A voluntary carbon-footprint estimate needs its method, inputs and limits beside it. Keep it visibly separate from an applicable Article 7 declaration so that readers can identify the evidence and the responsible operator's review.

## The rule: one of three states per row

| State | Who stands behind the value | What the row shows | What goes in the regulated field |
|---|---|---|---|
| Declared by the operator | The economic operator placing the battery on the market, or the manufacturer through it | The value, the operator's name, the date, the source document (study link, declaration, certificate) | The applicable declared value after checking the battery identity, period, required method and evidence and recording the responsible operator's approval. A supplier statement alone does not establish statutory fulfilment. |
| Estimated by ActivateDigital | Us, as a labelled estimate | A separate block: method name and version, the inputs used, the factor sources, the date, the central value and its range, plus a line saying it does not satisfy the legal requirement | The estimate stays outside the regulated property. Record why the declared value is absent and whether the applicable requirement remains unresolved. |
| Not stated | No supported value has been established for this display | The field-specific reason, responsible owner, applicable provision, timing dependency and review date | No value is supplied. An applicable mandatory field remains unresolved until its requirement is met. |

Keep an estimate visibly distinct, with its own heading, the word estimate, its method and version, inputs, factor sources, date and any justified range. In the data model, keep it in a separate extension so a reader or receiving system can distinguish it from the regulated declared property. Do not derive a statutory performance-class label from an estimate. These three display labels sit alongside the [data-origins evidence-state model](https://activatedigital.ai/knowledge/digital-product-passport/batteries/data-origins#make-the-evidence-state-visible): applicability, evidence strength, operator approval and validation remain separate dimensions.

## What the provenance statement contains

Name the economic operator placing the battery on the market, the EU declaration of conformity reference where held and the date of the legal-status review. For each public row, show the display state and its field-specific reason: a future requirement subject to conditions, required but unresolved, not applicable or voluntary. Carbon-footprint and recycled-content duties have their own timing conditions; the Commission's [Version 4 data-point guidance](https://single-market-economy.ec.europa.eu/document/download/cd1e5e6c-4a4a-4b99-995a-49eb6916187e_en) marks renewable-content share as mandatory for covered passport categories. The additional provenance display is voluntary. A visible reason explains an absence; it does not fulfil an applicable mandatory value.

Where ActivateDigital publishes a passport on an operator's behalf, the statement names the written authorisation under Article 77(4) and the rows the operator has confirmed.

## What turns an estimate or a blank into a declaration

Begin with the issuer's value, supporting document, relevant battery identity and period. Check the field's applicability, required method and evidence before the responsible operator approves publication. A supplier assertion does not automatically become a statutory declaration. Depending on the field, evidence may include the Article 7 study for [carbon footprint](https://activatedigital.ai/knowledge/digital-product-passport/batteries/carbon-footprint), chain-of-custody and accounting records for [recycled content](https://activatedigital.ai/knowledge/digital-product-passport/batteries/recycled-content) or a documented bill of materials and feedstock evidence for [renewable content](https://activatedigital.ai/knowledge/digital-product-passport/batteries/renewable-content). After review, a supported declaration can supersede the estimate in the current display. Retain the earlier estimate, source, assumptions, method, decision and date in the evidence history; do not average or merge it with the declared value.

For the rest of the passport, [where battery passport data comes from](https://activatedigital.ai/knowledge/digital-product-passport/batteries/data-origins) covers the evidence behind each row. [Who can see which parts of the passport](https://activatedigital.ai/knowledge/digital-product-passport/batteries/access-rights) covers the access tiers the Regulation sets.

## What would change this page

- Adoption of the implementing act on access rights under Article 77(9), which may add rules on who can download, share or re-use passport data.
- A change in the chosen data model's provenance or data-quality semantics that requires the evidence display or mapping to be reviewed.
- Adoption of the carbon footprint or recycled content acts, which would change the legal reason shown against those rows.

## Frequently asked questions

### Who is legally responsible for a battery passport?

The economic operator placing the finished battery on the EU market is responsible under Article 77(4). Identify the actual entity and transaction. Article 77(7) separately transfers responsibility after its specified lifecycle operations.

### Can a service provider take on that responsibility?

It can publish and maintain the passport under written authorisation. The Commission FAQ says that authorisation does not transfer the legal responsibility.

### Does the Regulation require a statement of who declared each value?

Our row-by-row display is a proposed presentation convention. The Regulation requires accurate, complete and up-to-date information and includes the EU declaration of conformity. Each displayed value still needs its own applicability, method, evidence and approval review.

### Why not just show the estimate in the carbon footprint row with a footnote?

Because readers and machines both take the regulated row for the declared value. A footnote does not survive a copy. A separate block with its own label does.

### What happens to the estimate when the maker declares?

After checking applicability, method and evidence and recording operator approval, the declaration can supersede the estimate in the current display. Retain the estimate and its source, assumptions, method and decision history. The values are never averaged or combined.

No code? [Request access](https://activatedigital.ai/about#contact)

## Get a free passport check

Bring one battery model and tell us who places it on the EU market. We'll show what its passport would say, row by row, about who stands behind each value. [Request a free passport check](https://activatedigital.ai/about#contact).

To organise the work before contacting us, [turn the responsibility decision into a readiness sequence](https://activatedigital.ai/knowledge/digital-product-passport/batteries/2027-readiness).

## Keep exploring

The questions this page usually raises next.

- [CompareNext questionWhat Goes in a Battery Passport When the Manufacturer Hasn't Published the Data?Separate future, inapplicable and unresolved battery passport requirements.→](https://activatedigital.ai/knowledge/digital-product-passport/batteries/fields-no-maker-publishes-yet)
- [CompareNext questionCan You Estimate a Battery's Carbon Footprint for the EU Battery Passport?Understand battery carbon declarations, voluntary studies and estimates: the documents, units and category-specific timing needed…→](https://activatedigital.ai/knowledge/digital-product-passport/batteries/carbon-footprint)
- [CompareNext questionWhere Do Battery Passport Data Points Actually Come From?Battery Passport data comes from multiple evidence families, not one database.→](https://activatedigital.ai/knowledge/digital-product-passport/batteries/data-origins)
- [CompareNext questionWhich Battery Passport Data Is Public, Restricted or Limited to Legitimate-Interest Users?Battery Passport access has three broad statutory routes across four Annex XIII information parts.→](https://activatedigital.ai/knowledge/digital-product-passport/batteries/access-rights)

## Primary sources

- [Regulation (EU) 2023/1542, Article 77](https://eur-lex.europa.eu/eli/reg/2023/1542/oj/eng) EU law
- [Commission FAQ on the battery passport](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/eu-digital-product-passport-faq-batteries_en)
- [Catena-X PCF Rulebook v4](https://catenax-ev.github.io/assets/files/CX-NFR-PCF-Rulebook_v.4.0-760ee9e1d078f76317dc8e91f785d183.pdf)
- [Version 4 data-point guidance](https://single-market-economy.ec.europa.eu/document/download/cd1e5e6c-4a4a-4b99-995a-49eb6916187e_en)

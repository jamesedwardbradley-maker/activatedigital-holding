# Country of Origin vs Country of Melt and Pour for Steel

Source: https://activatedigital.ai/knowledge/digital-product-passport/iron-steel/country-of-origin-vs-melt-and-pour
Last verified: 24 September 2026
Summary: Understand the difference between steel customs origin, country of melt and pour, finishing country and production facility, including the current EU melt-and-pour evidence route.

## In 60 seconds

**Customs origin, country of melt and pour, later processing, the production site and the producer's legal address are different facts, even when they happen to contain the same country name.**

- Article 4(1) of Regulation (EU) 2026/1384 applies from **1 October 2026**, adopted. Importers of covered products must evidence the country of melt and pour.
- Commission Implementing Regulation (EU) 2026/1963 makes a Mill Test Certificate with the country of melt and pour and the heat number the primary route.
- Without an MTC, listed alternative documents may be used on their own from 1 October 2026 to 30 September 2027.
- Country of melt and pour is where steel or iron was first made liquid in a furnace and cast into its first solid state. It includes remelting of scrap.
- This is steel trade law. The field list, granularity and application date of a future Steel DPP remain unsettled.
Five country-shaped values can sit in the same steel record and still answer five different questions. This page separates them, then shows the EU steel trade evidence route that **starts to apply on 1 October 2026**.

- **Customs country of origin** is a legal determination under the applicable rules of origin.
- **Country of melt and pour** identifies the country where the raw steel or iron was initially produced in liquid form in a steel- or iron-making furnace and then cast into its first solid state.
- **Finishing or rolling country** records where a later processing step happened.
- **Production facility** identifies a physical site.
- **Producer headquarters** identifies a legal entity's business location.
For products covered by Regulation (EU) 2026/1384, Article 4(1) **will apply from 1 October 2026**. Commission Implementing Regulation (EU) 2026/1963 also applies from that date and sets the documentary route for establishing country of melt and pour. The rules are adopted and in force, but on **24 September 2026** the importer evidence duty has **not yet started to apply**.

This is steel trade and import law. It is **not** the final product-specific ESPR Steel Digital Product Passport schema.

Keep the fact, the evidence object and the scope separate. A country on an MTC, a rolling-site address, a producer's headquarters and a customs-origin value cannot be substituted for one another just because each looks like a location field.

## The five country facts side by side

If the question is the generic legal customs-origin test, that belongs with [customs country of origin](https://activatedigital.ai/knowledge/fields/country-of-origin). The steel-specific problem begins when several other country or location values sit next to that customs answer and start to look interchangeable.

| Data object | What it answers | Typical scope | Evidence that may support it | Do not treat it as |
|---|---|---|---|---|
| Customs country of origin | Which country is legally attributed to the goods under the applicable rules of origin? | Goods and customs declaration context | Origin rules plus the evidence needed for the specific goods and processing history | Melt-and-pour country, factory address or finishing country |
| Country of melt and pour | Where was the raw steel or iron initially made liquid and then cast into its first solid state? | Imported steel linked to the relevant heat | Heat-linked MTC under the current EU route, with permitted complementary or temporary alternative evidence where the rule allows it | Customs origin, rolling country or producer headquarters |
| Finishing / rolling country | Where did a later rolling, coating, finishing or similar processing step happen? | Process step, batch, coil or product as the record establishes | Production, processing or delivery evidence for that step | Initial melt-and-pour location or a customs-origin determination |
| Production facility | Which physical plant carried out the relevant manufacturing step? | Facility plus the product, batch or process event it can be bound to | Plant identifier, address and production evidence | Producer legal entity, headquarters or legal customs origin |
| Producer legal entity / headquarters | Which company is the producer and where is that legal or business address? | Operator | Company, compliance or commercial records | The physical plant where a particular heat or product was made |

The same country can legitimately appear in several rows. If one integrated producer melts, casts and rolls steel at one site in the country where the company is headquartered, four values may coincide. That coincidence does not merge their definitions. On another product, the values may split across several countries.

## What country of melt and pour means

Regulation (EU) 2026/1384 defines the country of melt and pour by a specific production sequence. It is the country where raw steel or iron is **initially produced in liquid form within a steel- or iron-making furnace and subsequently cast into its first solid state**. Commission Implementing Regulation (EU) 2026/1963 uses the same concept and clarifies in its recitals that it includes remelting of scrap.

That definition fixes the question to an early steelmaking stage. It does not ask where the steel was last rolled, coated, cut, finished, warehoused or sold. It also does not ask where the producer is incorporated or where its head office sits.

A simple process view helps:

`melt in furnace -> first solid casting -> rolling / forming -> finishing / coating -> downstream processing`

For the current rule, the melt-and-pour country attaches to the first two linked stages in that sequence. A later operation may be commercially important and may have its own location evidence, but its country is not automatically the melt-and-pour country.

## The EU melt-and-pour evidence route from 1 October 2026

The requirement comes from steel trade law, not from a future product-specific ESPR Steel DPP act.

From **1 October 2026**, Article 4(1) of Regulation (EU) 2026/1384 requires the importer of covered products to provide evidence of the country where the steel or iron was melted and poured. Commission Implementing Regulation (EU) 2026/1963 sets the evidence hierarchy that will apply from the same date.

- **Primary route:** a Mill Test Certificate containing both the country of melt and pour and the heat number.
- **Complementary route:** where the MTC is missing either of those required facts, the permitted supporting documents may complement it as the implementing regulation allows.
- **Temporary standalone route where there is no MTC:** from **1 October 2026 to 30 September 2027**, the listed alternative documents may be used on their own where they establish both the country of melt and pour and the heat number.
The route is tied to customs documentary checks. The implementing regulation also provides the TARIC declaration mechanism used from 1 October 2026 and a consequence where the required evidence is not provided for covered imports.

For the evidence object itself, see [what a Mill Test Certificate can prove and how heat binding works](https://activatedigital.ai/knowledge/digital-product-passport/iron-steel/mill-test-certificate-evidence).

**Steel trade law, not future Steel DPP law:** these rules establish a melt-and-pour transparency and evidence requirement for covered imports from 1 October 2026. They do not, by themselves, make `country of melt and pour` a final field in a future ESPR Steel Digital Product Passport.

## What an MTC can establish here

The rule makes the MTC an evidence object. It does not make every country, address or number printed on an MTC interchangeable with the melt-and-pour fact.

For this particular requirement, the useful binding is **imported steel -> heat number -> evidence -> country of melt and pour**. The heat number matters because the production fact is not merely a document-level property. If one certificate covers more than one heat, each heat must remain distinct unless the document or another valid binding object shows that a shared value applies to all of them.

Our steel research contains a real historical multi-heat certificate case. It shows the danger: a document can be perfectly readable while header-level quantities, addresses or dates still do not become heat-level facts. Extraction is not the same as evidential binding.

The same distinction applies to the current import rule. An MTC is a way to support the underlying melt-and-pour assertion. The country of melt and pour is the fact. The MTC is the evidence object. The heat number is part of the binding. A TARIC document code records the declaration/evidence route. None of those four things is a substitute for the others.

## Why rolling country, factory location and headquarters are different

A steel company can have a registered office in one country, melt steel at a plant in another, roll it somewhere else and send it through a service centre in a fourth. Each location can be accurate because each describes a different object or event.

A **production facility** is a physical site. The useful question is not simply “where is the producer?” but “which site carried out the step this field is meant to describe, and what product, heat, batch or process record binds that site to the material?” The wider distinction between legal actors and physical sites belongs with [factory and production-site origin](https://activatedigital.ai/knowledge/digital-product-passport/factory-origin).

A **rolling or finishing country** is narrower again. It can establish where a later transformation took place if the evidence supports that step. It does not move the initial melt-and-pour event to the finishing site. Nor does the finishing site, by itself, decide customs country of origin. Customs origin remains a rules-of-origin question with its own legal test.

A **producer headquarters** is an operator fact. It can be essential for responsibility, contact and company identity. It is still not proof of where a particular heat was melted, where a coil was rolled or what customs origin applies to the goods.

## One shipment can carry several correct country values

Consider a hypothetical shipment where steel is melted and first cast in Country A, rolled and coated in Country B, sold by a producer headquartered in Country C and imported into the EU with a customs-origin determination of Country B under the applicable rules.

Nothing in that pattern is inherently contradictory. The record can contain:

- melt-and-pour country: Country A
- rolling / finishing country: Country B
- production facilities: identified sites in Countries A and B
- producer headquarters: Country C
- customs country of origin: Country B, if that is the result of the applicable customs-origin analysis
The control is not to force those values to agree. The control is to retain the definition, evidence, identity and scope for each one.

Recorded movement is not enough either. A traceability history can show that a coil moved from A to B and then to an EU importer. That history may be valuable evidence of custody or processing, but the movement record alone does not establish legal customs origin. Likewise, knowing the customs-origin country does not tell you which furnace or heat established the melt-and-pour fact. To see what your own records support, [check one steel product's data](https://activatedigital.ai/dpp-readiness-checker).

## Future Steel DPP boundary

The **adopted steel trade rule that starts applying on 1 October 2026** and a future product-specific ESPR Steel DPP act are different legal layers. The trade rule tells importers how to evidence melt and pour for covered imports. It does not settle the final field list, granularity, access model or application date of a future Steel Digital Product Passport.

Current JRC work and the Steel DPP development process may make origin, facility or melt-and-pour information relevant to future product-data design. That does not settle the final field list. Until a final applicable Steel DPP rule establishes the requirement, the correct status is that the future treatment remains unsettled.

For the broader question of what is adopted, proposed and safe to prepare for the category, use the [current Iron and Steel Digital Product Passport requirements](https://activatedigital.ai/knowledge/digital-product-passport/iron-steel). This page stays narrower: it separates the location facts and explains the current melt-and-pour trade evidence route.

The safest implementation pattern is to keep these objects separate in your data model now. If future Steel DPP law later reuses one of them, you have a governed fact with its original evidence and scope. If it defines a different field, you have not hard-coded an assumption into the record. For the rest of EU product law, see [which EU product rules apply now and which start later](https://activatedigital.ai/knowledge/regulation/what-applies-today).

## What would change this page

This answer should be rechecked if:

- Regulation (EU) 2026/1384 changes the scope or definition of the melt-and-pour requirement
- Commission Implementing Regulation (EU) 2026/1963 changes the evidence list, heat-number requirement, TARIC declaration route or temporary standalone period
- a final ESPR Steel DPP rule adopts an origin or melt-and-pour field with its own definition, granularity or evidence method
**Sources verified: 24 September 2026.**

## Sources

- [Regulation (EU) 2026/1384 of the European Parliament and of the Council, especially Articles 4 and 14.](https://eur-lex.europa.eu/eli/reg/2026/1384/oj/eng)
- [Commission Implementing Regulation (EU) 2026/1963, especially Articles 1 to 3.](https://eur-lex.europa.eu/eli/reg_impl/2026/1963/oj/eng)
- [European Commission: Non-preferential rules of origin.](https://taxation-customs.ec.europa.eu/customs/rules-origin-goods/non-preferential-rules-origin_en)

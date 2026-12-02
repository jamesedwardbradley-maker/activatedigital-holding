# Factory, Manufacturing Location and Country of Origin in Digital Product Passports

Source: https://activatedigital.ai/knowledge/digital-product-passport/factory-origin
Last verified: 1 September 2026
Summary: Does a DPP require factory or country-of-origin data? Separate manufacturer, plant, facility ID, country of manufacture, origin, provenance and supplier location by regime.

## In 60 seconds

A Digital Product Passport does **not** universally require factory information or [country of origin](https://activatedigital.ai/knowledge/fields/country-of-origin). Several concepts that are often grouped under “where was it made?” are legally and operationally different:

- Batteries: Annex XIII includes the geographical location of the battery manufacturing plant in the adopted Battery Passport.
- Textiles: the May 2026 JRC study explores production sites and processing locations. The delegated act is planned for **Q4 2027** and is not final law.
- Toys: Annex V technical documentation requires addresses of places of manufacture and storage. Annex VI Part I DPP information does not simply reproduce them.
- Facility identifiers are not universally mandatory. A DPP should not derive country of origin from factory country as a default rule.
- manufacturer legal entity
- manufacturer or operator address
- manufacturing facility
- factory or plant location
- facility identifier
- country of manufacture
- country of origin
- provenance
- supplier location
- upstream supply-chain information.
A reliable DPP data model keeps them separate. All categories: [Digital Product Passport Requirements by Product Category](https://activatedigital.ai/knowledge/digital-product-passport).

## The terms are not interchangeable

| Concept | What it describes | Do not confuse it with |
|---|---|---|
| **Manufacturer** | The legal/economic actor that has the manufacturer role under the relevant product law. | Brand name or factory. |
| **Operator address** | Legal/contact address of the responsible actor. | Place where the product was physically made. |
| **Manufacturing facility / factory / plant** | Physical production site. | Country of origin or operator address. |
| **Facility identifier** | Identifier assigned to a site/facility. | The product UPI or operator identifier. |
| **Country of manufacture** | Country where a defined manufacturing activity took place. | Legal customs origin in every case. |
| **Country of origin** | A legal origin concept determined under the applicable origin rules. | Factory location or supplier country. |
| **Provenance** | Broader source/origin context whose legal meaning depends on the regime. | One universal DPP field. |
| **Supplier location** | Location of a supplier in the upstream chain. | Factory that made the final product. |
| **Supply-chain information** | Potentially multiple upstream actors, sites and relationships. | A single origin country. |

## Does every DPP require factory information?

No.

The horizontal DPP architecture does not create a universal mandatory factory field for every passport.

Product-specific legislation decides whether a production location belongs in the passport.

The current cross-category evidence gives three examples:

- **Batteries:** manufacturing-plant location is part of the adopted Battery Passport information architecture.
- **Textiles:** production-site and processing-location concepts appear in official preparatory work, but final textile DPP law is not adopted.
- **Toys:** manufacture and storage addresses are required in technical documentation, but they are not simply mandatory DPP fields in Annex VI.
Those three positions should never be flattened into one yes/no rule.

## Does every DPP require country of origin?

No universal DPP country-of-origin requirement is established.

Country of origin can already be legally required in some sectors or customs/product contexts. That does not automatically make it DPP content.

The correct sequence is:

- determine whether origin is already legally required under another regime
- determine what the applicable DPP law says
- keep any adjacent-law origin fact labelled as adjacent law unless the DPP instrument selects it.
In textiles, “country of origin” is frequently presented online as if it were already a settled universal textile DPP field. Current primary evidence does not support that certainty.

## Manufacturer versus manufacturing facility

A manufacturer is a **legal actor**.

A manufacturing facility is a **physical location or site**.

One manufacturer can operate multiple factories. One factory can potentially manufacture goods for multiple legal entities or brands. The manufacturer's registered address can be in a different country from the plant.

A product-data model that stores all three in a single `manufacturer` text field will struggle to answer future regulatory questions accurately.

At minimum, separate:

- legal entity name
- legal role
- legal/contact address
- facility name
- facility address / geographic location
- facility identifier, if used
- relationship between product/batch and facility.

## Is country of manufacture the same as country of origin?

Not necessarily.

“Made in” language and customs origin depend on legal rules about how origin is determined, including the nature of production and, in some contexts, substantial transformation.

A company may know the final assembly factory without having enough information to determine a legally correct country of origin for every purpose.

So a DPP should not derive `country_of_origin = factory.country` as a default rule.

Origin should be a separately governed fact with its own legal/evidential basis.

## Batteries: manufacturing-plant location is adopted passport information

The Battery Regulation is the clearest current adopted DPP example for factory information.

Annex XIII includes the **geographical location of the battery manufacturing plant** in the passport information architecture.

This is a plant/location fact.

It should not be casually rewritten as:

- country of origin
- manufacturer registered address
- full battery supply chain
- a universal facility-ID requirement.
Battery law also contains separate product, manufacturer, composition, sourcing and lifecycle information. Those fields may interact, but they remain distinct concepts.

## Textiles: production-site concepts are in official development, not final law

The Commission currently plans the textile ESPR [delegated act](https://activatedigital.ai/knowledge/regulation/what-a-delegated-act-decides) for Q4 2027.

The May 2026 JRC supporting study explores candidate information including production sites and processing locations.

That is a strong signal that facility/location data may matter in the future textile DPP design.

It is **not** a final legal requirement.

The safe wording is:

**Official textile preparatory work considers production-site and processing-location information. The final textile delegated act will determine whether, how and at what access level those data become DPP requirements.**

A business can map its factories now without publicly labelling that exercise “mandatory textile DPP compliance”.

## Toys: factory addresses belong in technical documentation, not automatically the DPP

The Toy Safety Regulation provides a useful control against over-reading product law.

**Annex V**, on technical documentation, requires addresses of places of manufacture and storage, while **Annex VI Part I**, on mandatory Toy DPP information, carries the manufacturer address and does not simply reproduce those factory/storage-address fields ([the toy rule in full](https://activatedigital.ai/knowledge/digital-product-passport/toys#factory-and-storage-addresses-required-in-technical-document)).

So:

**Factory information can be legally required for compliance without being mandatory DPP content.**

## Detergents: operator address is not a factory field

The adopted detergent DPP includes manufacturer/operator identity and address information.

The Annex VI mandatory dataset does not establish a universal manufacturing-factory location field comparable to the Battery Passport plant location.

This is another reason not to treat “manufacturer address” as a synonym for “factory”.

## Food, cosmetics and other adjacent regimes

### Food

Food is outside ESPR.

Existing food law can require country-of-origin or place-of-provenance information in defined circumstances. That is **Required under other law**, not evidence of a generic food DPP.

### Cosmetics

No generic EU cosmetics DPP is established by current evidence. Cosmetics law contains structured product information and, for imported cosmetics, defined origin-related information.

Adjacent sector law is useful data. It is not a DPP field merely because it is structured.

### Jewellery & watches

No generic EU jewellery/watches DPP is established by current evidence. General product-safety, REACH and defined conflict-minerals obligations may create identity or upstream information in particular scopes. None creates one universal factory/origin DPP field for all jewellery.

## Are facility identifiers mandatory?

Not universally.

A unique facility identifier is a separate identity object that a product-specific act can require or make useful. Current horizontal EU DPP evidence does not establish that every DPP needs one.

If your business already has stable facility IDs, preserve them. They are useful for:

- connecting products or batches to production sites
- handling site name/address changes
- integrating supplier and manufacturing systems
- avoiding free-text factory duplication.
But do not present the existence of an internal facility ID as proof of a universal DPP legal requirement.

## Factory data also has a granularity problem

Even where facility information matters, a business still needs to know **what the site relationship applies to**.

A model may be produced in several factories. A single batch may come from one site. Different production stages may occur in different countries. Final assembly may happen somewhere different from dyeing, finishing, component manufacture or cell production.

Steel and aluminium show why “factory” is too coarse when several material stages matter. For steel, melt/pour, rolling or finishing and the manufacturer's or supplier's business location can be different facts. A producer address does not prove the plant that made a delivered batch, and a rolling location should not be silently substituted for a melt/pour location. The current steel-specific legal distinction is handled separately in [steel country of origin versus melt and pour](https://activatedigital.ai/knowledge/digital-product-passport/iron-steel/country-of-origin-vs-melt-and-pour).

Aluminium can have the same stage problem with a different production chain: smelter, casthouse, rolling mill, extrusion plant and later fabrication location may all be relevant. Speira's public record for one exact coil makes the distinction concrete by naming a casthouse and rolling mill separately for the same coil. That does not turn either location into the legal origin of the product.

Keep each production-stage location as its own product-to-facility relationship, with evidence for the stage it represents. Treat [customs country of origin](https://activatedigital.ai/knowledge/fields/country-of-origin) as a separately governed fact, and do not use company headquarters as a shortcut for any physical production site.

A single free-text field such as `factory = China` cannot represent those relationships reliably.

A more durable structure separates:

- facility identity
- process or production stage
- product/model relationship
- batch/lot relationship where relevant
- effective dates
- evidence supporting the relationship.
This does not predict what a future delegated act will demand. It avoids losing the distinctions needed to answer it.

See [Digital Product Passport Granularity: Model, Batch or Item?](https://activatedigital.ai/knowledge/guides/granularity) for the separate passport-level question.

## Collection is not the same as publication

A company may have good reasons to collect facility and supplier information before the law requires that information in a public DPP.

Internal collection can support:

- quality management
- supplier assurance
- customs/origin analysis
- product-safety investigations
- due diligence
- future regulatory readiness.
Publication is a different decision.

Knowing a factory address does not mean the address should automatically be visible to every consumer. The applicable product law and access architecture determine what belongs in the DPP and who may see it.

That matters especially for future textile requirements, where official preparatory work can justify internal readiness without establishing the final public-access treatment.

See [Who Can See What in a Digital Product Passport?](https://activatedigital.ai/knowledge/passport/who-sees-what).

## A practical field model

A cross-category product system can keep the concepts distinct using separate records such as:

| Object | Example fields | Evidence question |
|---|---|---|
| **Legal operator** | legal name, role, registered address, UOI | Which legal source or company record establishes the actor? |
| **Facility** | facility name, address, coordinates where justified, facility ID | Which source establishes that this site exists and is the correct site? |
| **Production relationship** | product/batch, facility, process, dates | What evidence shows this product or batch was made or processed there? |
| **Origin assertion** | country, origin rule/basis, scope, verification date | Which legal origin rule and evidence support the assertion? |
| **Supplier relationship** | supplier, supplied component/material, effective dates | Does this describe supplier identity, manufacturing location or both? |

Keeping these records separate makes later publication rules easier to apply and reduces the risk of turning a convenient internal shortcut into an incorrect legal statement.

## What product-data fields should companies distinguish now?

### PREPARE

Create separate governed objects for:

**Legal actor**

- manufacturer name
- manufacturer role
- registered/contact address
- operator identifier where applicable.
**Facility**

- facility name
- facility address
- country
- geographic location if needed
- internal or external facility identifier
- operator relationship.
**Product-to-facility relationship**

- product/model
- batch/lot if relevant
- process/stage
- valid-from / valid-to dates
- evidence source.
**Origin / provenance**

- asserted country of origin
- legal basis / rule used
- evidence
- date verified
- scope of the assertion.

### WATCH

- textile delegated act and its production-site/access rules
- iron and steel delegated act
- aluminium and tyre measures
- any product-specific facility-identifier requirements.

### DO NOT HARD-CODE

- factory country = country of origin
- manufacturer address = manufacturing plant
- supplier country = origin
- every DPP requires factory information
- every factory datum is public.

## Direct answers

### Does every DPP require factory information?

No. Battery law includes plant location; other categories differ or remain unresolved.

### Does every DPP require country of origin?

No universal requirement is established.

### Does the Battery Passport require plant location?

Yes. Battery manufacturing-plant geographic location is part of the adopted Battery Passport information architecture.

### Is factory information required in textile DPPs?

Not yet as final law. Official preparatory work considers it, but the delegated act is still future.

### Is factory information required in Toy DPPs?

Factory and storage addresses are required in Toy technical documentation, but they are not simply mandatory Toy DPP Annex VI fields.

### Are facility identifiers mandatory?

Not universally.

## Keep exploring

The questions this page usually raises next.

- [CompareCategory requirementsIs factory information final for textiles?Natural deeper or practical continuation.→](https://activatedigital.ai/knowledge/digital-product-passport/textiles)
- [CompareCategory requirementsWhere does manufacturing-plant information appear in Battery Passports?→](https://activatedigital.ai/knowledge/digital-product-passport/batteries)
- [Related questionSpecific questionHow should textile teams separate site, origin and product hierarchy now?→](https://activatedigital.ai/knowledge/digital-product-passport/textiles/product-variant-batch-item-data)
- [Related questionActivateDigitalBuild a textile passport with origin kept as declared or evidencedUpload the textile data you already have. The engine asks only for what it can't prove.→](https://activatedigital.ai/textile-digital-product-passport-software)

## Primary sources

- [Regulation (EU) 2024/1781 (ESPR), Articles 9–13 and Annex III](https://eur-lex.europa.eu/eli/reg/2024/1781/oj) EU law
- [Regulation (EU) 2023/1542 concerning batteries and waste batteries, Annex XIII](https://eur-lex.europa.eu/eli/reg/2023/1542/oj) EU law
- [JRC/Product Bureau, Study in support of the Digital Product Passport for textiles](https://susproc.jrc.ec.europa.eu/product-bureau/sites/default/files/2026-05/Textiles_DPP_20260513.pdf) Official study
- [Regulation (EU) 2025/2509 on toy safety, Annexes V–VI](https://eur-lex.europa.eu/eli/reg/2025/2509/oj) EU law
- [European Commission, Textile apparel and the Digital Product Passport](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/textile-apparel_en) European Commission
- [Regulation (EU) 2026/405 on detergents and surfactants, Annex VI](https://eur-lex.europa.eu/eli/reg/2026/405/oj) EU law
- [Regulation (EU) No 1169/2011 on food information, Article 26](https://eur-lex.europa.eu/eli/reg/2011/1169/oj) EU law
- [Regulation (EC) No 1223/2009 on cosmetic products](https://eur-lex.europa.eu/eli/reg/2009/1223/oj) EU law
- [Regulation (EU) 2023/988 on general product safety](https://eur-lex.europa.eu/eli/reg/2023/988/oj) EU law
- [Regulation (EU) 2017/821 on conflict-minerals due diligence:](https://eur-lex.europa.eu/eli/reg/2017/821/oj) EU law
*This resource explains regulatory distinctions around factory and origin information. It is not personalised legal advice.*

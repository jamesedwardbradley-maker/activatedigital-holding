# What Textile Product Data Can a Tech Pack Establish for DPP Readiness?

Source: https://activatedigital.ai/knowledge/digital-product-passport/textiles/tech-pack-dpp-readiness
Last verified: 25 September 2026
Summary: A tech pack can seed DPP readiness, but not every value is proof. See which textile facts can be governed, which need evidence and what to ask for next.

A textile tech pack can be one of the most useful starting evidence objects for Digital Product Passport readiness. It can hold product identity, materials, construction, measurements, care instructions, label content and other product-development facts in one place. The question is not simply whether a value can be extracted. It is whether that value can be accepted as a governed current fact for the right product, variant, component or production event.

## In 60 seconds

A tech pack can seed a strong textile DPP-readiness record, but it is not itself a Digital Product Passport and it is not proof of every downstream fact.

- As at **25 September 2026**, the final textile/apparel-specific statutory DPP field list has not been adopted.
- The Commission describes Q4 2027 as the planned adoption point for the textile delegated act. That is planning language, not an application date.
- The May 2026 JRC study on textile DPP content is preparatory. Its proposed data points and methods are not adopted requirements.
- Fibre-composition labelling is already regulated under Regulation (EU) No 1007/2011. That current law is not a final Textile DPP field requirement.
- 220 GSM describes fabric mass per unit area, not garment weight. A nominated factory is not proof the production run was made there.
Some values can become governed facts when the tech pack is the right authority for them and the document is approved, current and correctly scoped. Style and variant definitions, approved care instructions and some final specification facts can fall into this group.

Other values need more evidence. A recycled-content percentage may be a design requirement rather than chain-of-custody proof. A nominated factory is not proof that the production run was made there. Fabric GSM is not finished-product mass. BOM data can feed an environmental calculation without establishing the final carbon or water figure. A certificate number can point you to evidence without proving that the certificate is current or covers the product.

As at 25 September 2026, the final textile/apparel-specific statutory DPP field list has not been adopted. So the job today is evidence readiness: identify what the tech pack can establish, keep weaker values in the right evidence state and ask for the smallest additional evidence object that closes each gap.

## Why this is readiness, not a final Textile DPP checklist

The EU Ecodesign for Sustainable Products Regulation creates the horizontal Digital Product Passport framework, but product-specific delegated acts set the product-specific requirements. For textiles and apparel, no final statutory field list has yet been adopted.

Textiles/apparel are a priority product group in the 2025–2030 ESPR Working Plan. The Commission currently describes 2027 as indicative and Q4 2027 as the planned adoption point for the textile/apparel delegated act. That is planning language, not an application date or a current compliance deadline. The May 2026 JRC study on textile DPP content is preparatory and recommendatory. Its proposed data points and methods are not adopted requirements.

This page does not try to recreate the full legal picture. For the current status, timing and what can be prepared now, use the [Textile DPP requirements and timeline guide](https://activatedigital.ai/knowledge/digital-product-passport/textiles).

There are also textile facts governed by current law today. Fibre names and fibre-composition labelling are already regulated under Regulation (EU) No 1007/2011, for example. That current fibre-composition law should not be confused with a final Textile DPP field requirement. A brand can govern useful product facts now without pretending the future textile passport schema is already fixed.

ActivateDigital uses a [22-field textile readiness and evidence model](https://activatedigital.ai/knowledge/fields) to organise this preparation work. It is an internal readiness model, not a claim that the final statutory Textile DPP will contain exactly 22 fields.

Footwear is a separate product category under the same Working Plan, on its own study track, so a shoe does not inherit this schema or this timing. The tech-pack evidence logic on this page still holds there, but the component model does not: see [how footwear tech-pack and BOM readiness differs by component model](https://activatedigital.ai/knowledge/digital-product-passport/footwear/product-data-dpp-readiness).

## What useful product data can a tech pack contain?

In apparel product-development practice, tech packs commonly bring together several kinds of information: style identifiers, colourways, size ranges, bills of materials, fabric and trim specifications, measurements and tolerances, construction instructions, artwork, labels and packaging notes. Some also contain supplier, factory, compliance or certification references.

That makes the tech pack unusually useful because it connects facts that would otherwise sit across design files, spreadsheets, email, PLM and supplier documents. It also creates a risk. A single document can contain several evidence types side by side.

A style code may be an authoritative business definition. A fibre percentage may be a final approved specification or an earlier design intent. A factory name may be a nominated production site rather than the site that actually made the goods. A certificate number may be copied from another document. A weight may be a target, a sample measurement or fabric GSM.

So the tech pack needs to be treated as a versioned specification object, not as a flat bag of facts.

### Approval and revision state matter

Before accepting a value, keep the document context that tells you what the value belongs to: document owner, revision, approval state, effective date, style or model, colourway, size, component and any production order or batch reference that is actually present.

A correct value from the wrong revision is still the wrong value. The same is true for a correct fibre composition attached to the wrong component or a correct factory name attached to a pre-production plan instead of the finished production run.

For the deeper question of how facts should attach to product, variant, batch and item levels, use the [textile product, variant, batch and item structure guide](https://activatedigital.ai/knowledge/digital-product-passport/textiles/product-variant-batch-item-data).

## Extraction is only the first gate

An OCR tool, parser, AI model or person can read `95% cotton / 5% elastane` perfectly and still leave the important evidence questions unanswered.

Before a tech-pack value becomes governed reusable product data, five checks matter:

- **Identity:** which product, style or sellable configuration does the value describe?
- **Scope:** is it about the whole product, a component, a size, a variant, an order or a batch?
- **Revision and effective state:** was this the approved version for the product being assessed?
- **Authority:** was the tech-pack author in a position to establish this fact, or were they repeating a supplier, laboratory, registry or certificate source?
- **Corroboration and conflict:** is there later or stronger evidence closer to the actual event or product state?
This is the textile application of the broader [technical-file to governed-product-data method](https://activatedigital.ai/knowledge/product-data/technical-file-to-governed-product-data). Extraction quality and evidence sufficiency are different questions.

There is no sensible universal rule saying that one source type always wins. The stronger source depends on the fact. A product master may control identifier binding. A production weighing record is closer to as-made mass than a target weight. An issuer or scheme record is closer to certificate validity than a typed certificate number. Production and shipment evidence are closer to actual factory use than a nominated factory in a pre-production specification.

If two credible sources still disagree, keep the conflict visible rather than silently choosing one. The [conflicting-values guide](https://activatedigital.ai/knowledge/evidence/conflicting-values) covers the deeper reconciliation method.

## The five evidence roles a tech-pack value can play

The most useful way to read a tech pack is to classify each value by evidence role rather than by whether it happens to be present in the document.

| Evidence role | What the tech pack can do | Typical examples | What blocks automatic acceptance |
|---|---|---|---|
| **Direct or conditional specification fact** | Establish a business-authored fact when identity, scope, revision and authority are right | Style/model/variant, approved care instructions, some final composition or measured weight records | Stale revision, wrong variant, pre-production target, later contrary evidence |
| **Assertion** | Record what the business or supplier intends or states | Recycled-content percentage, intended factory, claimed operator role, origin text | Needs evidence tied to the actual product, lot, production history or legal role |
| **Method input** | Supply an input to a governed calculation, test or assessment | BOM composition, product mass, process notes, construction data | The method, boundary, activity data, factors or test output still has to be established |
| **External reference** | Point to another evidence object | Certificate number, declaration reference, SCIP reference, registration number | The underlying document or registry state must be checked for existence, scope and validity |
| **Discovery signal or unknown** | Tell you what to investigate next | A typed commodity code, `REACH compliant`, an unverified material claim or an empty field | The tech pack is not authoritative for the required fact, so unsupported values stay unknown |

These categories are not a ranking of documents. They describe what a particular value is doing in a particular context.

## Worked examples: where tech-pack data becomes strong, conditional or insufficient

### Model, style and variant can be strong business facts

A current approved tech pack can be authoritative for the organisation's own style, model, colourway and size definitions. Those are often among the cleanest facts to govern because the product-development process itself creates them.

The boundary is identity. A style number is not automatically a GTIN. A SKU is not automatically a batch identifier. A colourway definition does not tell you the final legal DPP granularity. If the downstream field needs an authoritative trade-item identifier, check the product master or allocation record rather than inferring it from a free-text header.

### Fibre composition is strong only when scope and production state line up

A tech pack might say `Shell: 95% cotton / 5% elastane`. That is useful, and Regulation (EU) No 1007/2011 already makes fibre-composition accuracy a real current-law concern for textile products in scope.

But the value still needs the right scope. Is it the shell only or the whole product? Is it the approved production composition or an earlier material specification? Does a final supplier declaration, compliant label record or later test agree with it?

If those checks line up, the tech pack can be a strong source for the governed composition fact. If later production or test evidence contradicts it, preserve the conflict. The full component, terminology and evidence treatment belongs in the [fibre-composition guide](https://activatedigital.ai/knowledge/fields/fibre-composition).

### Recycled content is usually a claim that needs provenance

`30% recycled polyester` in a tech pack is valuable because it tells you what the design or sourcing process intended. It does not, by itself, show that the actual material used in the garment carried that recycled input or that the relevant chain-of-custody method supports the claim.

The next step is normally a transaction, chain-of-custody or other claim-provenance record tied to the material, lot or order under the method being used. A generic facility certificate may show something useful about a supplier but still fail to establish the percentage in this product.

The [recycled-content evidence guide](https://activatedigital.ai/knowledge/fields/recycled-content) owns the deeper certificate and claim boundary.

### Factory location and country of origin are different facts

A tech pack can legitimately record an intended or approved factory. That is a useful sourcing fact. It is not proof that the bulk production run was actually made there.

For actual production facility, look for the smallest record tied to the event: a production order, inspection record, shipment record or other production evidence that identifies the facility and the relevant order or batch.

Country of origin is a separate determination. A factory address, fabric country or `Made in` line does not by itself establish non-preferential customs origin. That requires actual production history and the applicable customs rule. The [country-of-origin guide](https://activatedigital.ai/knowledge/fields/country-of-origin) covers that legal determination in more detail.

### Product weight is not the same thing as GSM

A tech pack may contain several numbers that look like weight. They are not interchangeable.

`220 GSM` describes fabric mass per unit area. `Target garment weight: 220 g` is a product specification. A finished-product QC weighing record can establish measured as-made mass for the defined product, size, variant or batch.

If the pack contains a final measured net product mass and the measurement, scope and approval state are clear, that may be governable. Otherwise, keep the number as a target or specification and ask for the finished-product measurement.

### Care instructions can be governed business instructions

Approved care-label text or symbols can be a direct brand-authored instruction when the current artwork is clearly approved for the product or variant.

The evidence question sits underneath the instruction. If a wash, shrinkage or colourfastness assumption is material to the care decision, retain the relevant test or validation evidence. A proposed care line in an early tech pack should not be promoted to final product truth simply because it was easy to extract.

### Carbon, water and other environmental figures are usually calculated outputs

A tech pack can hold useful inputs for environmental work: fibre percentages, product mass, component structure and sometimes process or facility notes. Those inputs do not automatically establish a carbon footprint, water-impact figure, durability result, microfibre-shedding result or recyclability assessment.

Those outputs depend on a defined method, the required scope and boundaries, the right activity data or tests and the version of the calculation. In the textile ESPR context, the JRC work on these data points remains preparatory. The [environmental-figures guide](https://activatedigital.ai/knowledge/evidence/environmental-figures) owns the deeper method and boundary questions.

### Substances, SCIP and certificates usually sit outside the tech pack

A BOM material name can help you discover where chemical evidence is needed. `REACH compliant` free text cannot establish the absence or presence of a substance of very high concern. That needs supplier chemical evidence, testing or another current compliance assessment at the correct article, component or material scope.

A SCIP reference is even clearer: it comes from the notification process where the duty applies. It is not something that can be discovered or created from a tech pack. See the [SCIP reference guide](https://activatedigital.ai/knowledge/fields/scip-reference) for that boundary.

Certificates and declarations work similarly. A logo, standard name or certificate number is a reference until the underlying document, issuer, scope and validity are verified. The [documents evidence guide](https://activatedigital.ai/knowledge/evidence/documents) explains what certificates, declarations and test reports can prove. When supplier evidence is missing, the [supplier-evidence guide](https://activatedigital.ai/knowledge/evidence/supplier-evidence) covers how to ask for it without treating silence as proof.

## What evidence do I ask for next?

Do not respond to an incomplete tech pack by asking for every document the supplier has. Ask for the smallest evidence object that resolves the specific gap.

| Gap | What the tech pack gives you | Smallest useful next evidence object | What that next object establishes |
|---|---|---|---|
| Product identifier | Style number, SKU or barcode text | Authoritative product-master or identifier-allocation record | Binding between the identifier and the exact sellable configuration |
| Fibre composition | BOM or fabric percentages | Final supplier composition declaration, or a finished-product test where the value is disputed | Actual supplied composition at the required component/product scope |
| Recycled content | Stated recycled percentage | Transaction or chain-of-custody evidence tied to the material lot or order | Provenance of the recycled-input claim under the chosen method |
| Actual production facility | Nominated or approved factory | Production order, inspection or shipment record tied to the facility and order/batch | Where the relevant goods were actually made |
| Country of origin | Factory/country references | Manufacturing record plus the origin determination record | Actual production history and the legal origin conclusion |
| Product weight | Target weight or GSM | Finished-product net-weight measurement or QC scale record | As-made mass at the required product/variant/size/batch scope |
| Carbon or water figure | BOM, mass and process inputs | Governed method output with calculation provenance and underlying activity data | The method-specific calculated result |
| Substances of concern | Material names or a generic compliance note | Supplier chemical declaration, test evidence or current compliance assessment | Substance status at the relevant material/component/article scope |
| SCIP reference | A typed or expected reference | Actual SCIP submission or notification record | The real database/notification reference where a duty applies |
| Certificate or declaration | Logo, number, standard name or document mention | The signed certificate/declaration plus issuer or scheme verification where relevant | Existence, scope, issuer and current validity |

This minimum-next-evidence approach keeps the request proportionate. It also makes missing data easier to govern: a value can remain an assertion, reference, method input or unknown until the right evidence arrives.

### Close the care and garment-weight gaps

Use this practical handoff when a tech pack contains a draft care line and fabric GSM but no confirmed finished-garment weight.

- **Identify the record.** Name the style, colour, size and relevant production order or batch. Record the tech-pack revision and target market. Do not assume another size or an earlier production run has the same weight or instructions.
- **Confirm the care instruction.** Ask the product technical owner for the current approved care-label text or artwork, its market and language scope, approval date and supporting validation where needed. Resolve any disagreement with the sewn label or production specification. A generic care default remains a proposal until that owner approves it for these goods.
- **Measure the finished garment.** Request a scoped QC weighing record or weigh identified finished samples on suitably checked scales. Tare any container and record grams or kilograms. Include the normal garment components and identify any removable items included; exclude packaging, hangers and detachable sale tags. Keep the sample identifiers, date, person taking the measurement, scale resolution and measurement conditions. Retain individual results and variation. Fabric GSM is grams per square metre; it cannot alone establish this finished-product mass.
- **Approve the use.** The technical owner approves care; the quality or product owner confirms the weight record and the products it represents. One person may perform both roles. Record any sampling limits, uncertainty or applicable QC tolerance without inventing a universal threshold. Missing approval, unsupported extrapolation and conflicting values stay open. A measurement of one sample does not automatically establish every variant's weight.
This is an ActivateDigital evidence workflow. The [European Commission confirms that Regulation (EU) No 1007/2011 does not cover wash or care labelling](https://single-market-economy.ec.europa.eu/sectors/textiles-ecosystem/textiles-leather-fur_en). Check applicable market requirements separately; this workflow does not assert final statutory textile DPP care or weight fields.

## Seven failure modes to catch before you publish or reuse the data

- **Stale revision:** the extracted value is correct, but the tech pack was superseded before production.
- **Wrong scope:** the value belongs to a shell, lining, colourway or size but is stored as a whole-product fact.
- **Intended becomes actual:** a nominated factory or target material is promoted to as-made truth without production evidence.
- **Reference becomes proof:** a certificate number, declaration reference or standard name is accepted without checking the underlying record.
- **Input becomes result:** BOM percentages or process notes are turned into carbon, water, durability or shedding outputs without the governed method.
- **High-confidence extraction becomes high-confidence evidence:** the system is certain it read the text correctly, but the source was never authoritative for the fact.
- **Conflict disappears:** a later test or supplier record disagrees with the tech pack and one value is silently overwritten instead of being reconciled.
The safer rule is that unsupported facts stay unknown. A blank is better than an invented compliance fact.

## A practical route from tech pack to governed reusable data

You do not need to wait for the final textile delegated act to improve the quality of the product data you already hold.

Start by preserving the source document and its revision state. Extract candidate values with their local context, then bind them to the right style, variant, size and component. Assign each value an evidence role. Accept direct business facts only when identity, scope, approval and authority line up. For the rest, request the smallest next evidence object, reconcile conflicts and retain provenance with the accepted fact.

That creates reusable governed product truth without pretending every readiness field is already a legal DPP requirement. It also means the same fact can later support more than one destination without losing where it came from or what it describes.

If the next question is which system should own each accepted fact, use the [system-of-record guide](https://activatedigital.ai/knowledge/product-data/which-system-owns-each-fact). If you need the broader textile readiness map, return to the [Textiles Knowledge hub](https://activatedigital.ai/knowledge/category/textiles).

ActivateDigital runs this route for you and will [turn tech pack values into governed reusable data](https://activatedigital.ai/textile-digital-product-passport-software), with the scope and evidence kept beside each one.

You can [turn tech-pack evidence and existing data into a textile passport](https://activatedigital.ai/knowledge/guides/the-data-you-already-have), with ActivateDigital resolving the record before asking for the missing facts.

## Four practical questions

### Can I create a Textile DPP from a tech pack?

You can use a tech pack to seed a readiness record or draft product-data set, but you should not treat the document as a complete Textile DPP. Some values can become governed facts. Others need supplier evidence, production records, tests, registry evidence or governed calculations. The final statutory textile-specific field list has not yet been adopted.

### Is data in a tech pack proof?

Sometimes. A current approved tech pack can be authoritative for business-authored specification facts such as a style definition or approved care instruction. It is weaker where the fact depends on what was actually produced, an external legal determination, a certificate, a registry or a calculation method. Always check identity, scope, revision, authority and conflicting evidence.

### Does accurate AI or OCR extraction make the value a governed fact?

No. Extraction accuracy answers whether the system read the source correctly. It does not answer whether the source was current, correctly scoped or authoritative for that fact. A perfectly extracted value can still be the wrong product fact if it came from a stale revision, the wrong component or a document that was never competent to establish the value.

### What should I ask my supplier or internal team for next?

Ask for the smallest evidence object that resolves the field-specific gap. For fibre composition that may be a final material declaration. For recycled content it may be lot-linked chain-of-custody evidence. For actual factory it may be a production record. For weight it may be a QC measurement. For a certificate it is the actual current document with the right scope.

## What would change this page

This answer should be reviewed if the EU publishes a textile/apparel-specific ESPR delegated act or formal draft that fixes material DPP requirements, if the Commission changes its planned textile adoption status, or if the JRC publishes a new textile DPP-content output that materially changes the preparatory recommendations.

The worked examples should also be reviewed if Regulation (EU) No 1007/2011 is materially amended or recast in a way that changes the fibre-composition example, or if ECHA/SCIP rules change in a way that alters the chemical or notification statements used here.

The evidence model itself would need additional validation before anyone publishes parser-accuracy figures, market-wide field prevalence, as-made divergence rates or a percentage of a future Textile DPP that can be completed from a tech pack. This article makes none of those claims.

## Keep exploring

The questions this page usually raises next.

- [Another angleNext questionWhich System Should Own Each Product Fact?Learn how to choose the authoritative source for each product fact, separate system of record from evidence and resolve conflicts…→](https://activatedigital.ai/knowledge/product-data/which-system-owns-each-fact)
- [Broader questionNext questionTextile and Apparel Digital Product Passport RequirementsWhat is actually known about EU textile Digital Product Passport requirements, what Q4 2027 means, which data are still developing…→](https://activatedigital.ai/knowledge/digital-product-passport/textiles)
- [Related questionNext questionTextile DPP Data: 22-Field GuideNot one of the twenty two attributes here is a statutory textile requirement yet.→](https://activatedigital.ai/knowledge/fields)

## Sources

- [Regulation (EU) 2024/1781, Ecodesign for Sustainable Products Regulation](https://eur-lex.europa.eu/eli/reg/2024/1781/eng)
- [Ecodesign for Sustainable Products and Energy Labelling Working Plan 2025–2030](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52025DC0187) Official guidance
- [European Commission: Textile Apparel and the Digital Product Passport](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/textile-apparel_en) European Commission
- [JRC: Study on DPP content for textile apparel products under ESPR, 13 May 2026](https://susproc.jrc.ec.europa.eu/product-bureau/sites/default/files/2026-05/Textiles_DPP_20260513.pdf) Official study
- [Regulation (EU) No 1007/2011 on textile fibre names and fibre composition](https://eur-lex.europa.eu/eli/reg/2011/1007/oj/eng) EU law
- [Regulation (EU) No 952/2013, Union Customs Code](https://eur-lex.europa.eu/eli/reg/2013/952/eng)
- [ECHA: Suppliers of articles, SCIP obligations](https://echa.europa.eu/scip-suppliers-of-articles)
- [ECHA: SCIP database](https://echa.europa.eu/scip-database) Official guidance
- [Techpacker: The Ultimate Guide to Tech Packs in Fashion](https://techpacker.com/blog/design/what-is-a-tech-pack/)

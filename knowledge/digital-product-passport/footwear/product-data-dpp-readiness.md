# What Product Data Should Footwear Brands Prepare for DPP Readiness?

Source: https://activatedigital.ai/knowledge/digital-product-passport/footwear/product-data-dpp-readiness
Last verified: 25 September 2026
Summary: No final Footwear DPP field list exists yet. See the product data and evidence footwear brands can govern now.

## In 60 seconds

Footwear brands do not yet have a final EU Footwear Digital Product Passport field list to work from. They can still make useful progress now by governing the product facts, evidence and methods that are most likely to matter across current obligations, future ecodesign work and downstream product-data use.

- The ESPR Working Plan 2025–2030 treats Footwear as separate from Textiles and calls for a footwear study by the end of 2027. That study is not a Footwear DPP deadline.
- Directive 94/11/EC already requires material labelling for three parts: upper, lining and sock and outer sole.
- It applies an **80%** material rule. Upper and lining-and-sock use surface area. The outer sole uses volume.
- ActivateDigital's footwear readiness view is a data-governance aid, not law and not a mandatory field count.
- Not settled: a final delegated act could change required data, access, granularity, methods and timing for any Footwear DPP.
As at 25 September 2026, no final statutory Footwear Digital Product Passport field list has been established. The EU's 2025–2030 Ecodesign for Sustainable Products Regulation (ESPR) Working Plan treats **Footwear as a separate product category from Textiles** and calls for a footwear sustainability study to be completed by the end of 2027. That study is preparatory work, not a Footwear DPP deadline or a final schema.

So the useful job now is not to guess the future passport. It is to govern the product facts you can support today, keep the evidence attached to them and leave unsupported values unresolved.

ActivateDigital's **footwear readiness view** helps with that job. It is a practical data-governance aid, **not law, not a mandatory field count and not a prediction of the final Footwear DPP schema**.

For the current legal position, timing and why Footwear should not simply inherit Textile rules, see [the current Footwear DPP status and timing guide](https://activatedigital.ai/knowledge/digital-product-passport/footwear).

The current [ActivateDigital Textile Digital Product Passport](https://activatedigital.ai/textile-digital-product-passport-software) is relevant as an example of reusable foundations: product identity, catalogue and document evidence and governed evidence states. Those foundations can carry across categories. Footwear still needs its own component, material, testing and regulatory logic, and no final statutory Footwear DPP schema has yet been established.

## What can a Footwear brand govern before a final DPP schema exists?

A useful readiness record starts with facts that already exist somewhere in the business or supply chain, then asks whether each fact is properly evidenced for the correct product and scope.

Keep a supported value apart from one that's only been stated, and leave a value unresolved rather than guess it when the evidence isn't there or two credible sources disagree.

The hard part is deciding what the evidence proves. A value being present in a catalogue, tech pack, BOM, declaration or test report does not automatically make it the current as-made truth.

## The legal footwear label and your internal BOM are two different views

Directive 94/11/EC already requires material labelling for footwear within its scope. It uses three product parts:

- **upper**
- **lining and sock**
- **outer sole**
The Directive applies an 80% material rule to those parts. For the upper and lining-and-sock, the calculation uses surface area. For the outer sole, it uses volume. Where no material reaches the 80% threshold, the two main materials are shown.

That is a current legal projection of footwear materials. It is **not** a future Footwear DPP schema.

A useful internal footwear model needs to be richer. A real shoe may need separate records for the vamp, quarters, tongue, collar, lining, sockliner, midsole, outsole, heel, toe structure, reinforcements, laces, eyelets, adhesives, coatings and finishes. Those components can have different suppliers, materials, recycled-content evidence, substance risks, durability behaviour and end-of-life routes.

The clean approach is to keep both views:

- **legal label view:** upper, lining and sock, outer sole
- **internal component view:** the detailed BOM and component graph needed to govern the actual product
The internal BOM can then project into the legal label where appropriate. It should not be flattened into the three legal parts and treated as if that were enough for every future data need.

## A readiness record, not a field list

A footwear readiness record is not a list of mandatory future DPP fields. For each fact you plan to hold, know where it comes from, which product or component it covers and when the evidence isn't good enough to use.

Scope is easiest to overstate for performance, repair and end-of-life facts, so the wider rules for [durability and repairability evidence](https://activatedigital.ai/knowledge/evidence/durability-and-repairability) apply to the footwear case too.

## Where can the facts come from?

Different records are strong for different facts. The useful question is not “Which document is best?” but “Which source is authoritative for this particular fact?”

### Catalogue and product-master data

Catalogue, PIM, ERP or identifier-assignment records can be strong sources for model/style, colourway, size, SKU structure and assigned identifiers. They can also hold brand and operator information.

But a catalogue title is not an identifier assignment record. A seller name is not automatically the manufacturer. A style code is not automatically a GTIN. For identity, [product identity foundations](https://activatedigital.ai/knowledge/product-identity) and the distinction between [model, variant and SKU facts](https://activatedigital.ai/knowledge/product-data/model-variant-sku-facts) matter because downstream evidence has to bind to the correct product level.

### Tech packs and BOMs

A current approved tech pack or BOM can be useful for product anatomy, component definitions, specified materials, construction, finishes, care and design-level variant facts.

The boundary is production truth. A tech pack can establish **design or specification intent**. It does not automatically prove that the finished production run used those materials, that the nominated factory made the goods or that the final measured weight matches the target.

This is the same evidence principle explored in the [Textile tech-pack readiness guide](https://activatedigital.ai/knowledge/digital-product-passport/textiles/tech-pack-dpp-readiness), but Footwear requires its own component model and should not inherit a Textile schema by analogy.

### Supplier declarations and production records

Supplier declarations, factory records, purchase records and traceability records can move a value closer to as-made truth when they are bound to the right component, supplier, facility, order, batch or production period.

They are especially relevant to material provenance, final assembly, component composition and some recycled-content or chemical assertions. The issuer, date, product scope and chain scope matter. A supplier address alone does not establish country of origin or material provenance.

For the broader method of turning documents into governed records, see [turning technical files into governed product data](https://activatedigital.ai/knowledge/product-data/technical-file-to-governed-product-data).

### Certificates and scheme evidence

Certificates can support a claim only within their scope. The useful record is not merely a certificate number. Keep the issuer, scheme, validity period, covered products or materials, sites and any chain-of-custody conditions needed to understand what the certificate supports.

If the certificate covers a material supplier, do not silently generalise it to every material in the shoe. If it has expired, keep the historical evidence but do not treat it as current.

### Test reports

A laboratory or QA report can strongly establish a tested result when the method, sample, component or product, date and test conditions are clear.

It does **not** automatically establish the same result for every colourway, size, supplier, production batch or later revision. A durability result for one tested configuration is a scoped result, not a universal property of the whole range.

The same principle applies to chemical evidence. REACH restrictions can be material, substance and use specific, so chemical evidence needs to remain bound to the relevant material, component, substance, method, sample and date. For the deeper evidence pattern, see [how chemical evidence should be scoped](https://activatedigital.ai/knowledge/evidence/chemical-data).

### Governed calculations and environmental methods

Some useful values are derived rather than directly observed. That is acceptable when the inputs and method are governed.

The Apparel & Footwear Product Environmental Footprint Category Rules (PEFCR) provide an official method for environmental-footprint work. Their existence does not make a PEF result a universal mandatory Footwear DPP field today. If you calculate an environmental result, keep the method and version, functional unit, system boundary, datasets, data-quality assumptions and input lineage with the result.

A generic average should not be silently promoted into a product-specific footprint. If an input or method changes, the result may need to be recalculated. See [how environmental figures should be governed](https://activatedigital.ai/knowledge/evidence/environmental-figures) for the wider evidence rules.

## Seven false inferences to avoid

Footwear data becomes unreliable quickly when one fact is used as a shortcut for another.

### 1. “The tech pack says it, so the finished shoe must match it”

A tech pack may be authoritative for the approved specification. Production evidence is closer to what was actually made. Keep the distinction visible.

### 2. “The factory is in country X, so country of origin is country X”

Country of origin is a trade-law determination. Final assembly location is a production fact. Material provenance is a supply-chain fact. They can coincide, but one does not prove the others.

### 3. “The upper is 60% textile, so the shoe is 60% textile”

A percentage without a denominator is incomplete. The figure may describe surface area of the upper, mass of a component or something else entirely. Do not translate it into whole-product composition unless the evidence supports that denominator.

### 4. “GSM tells us the weight of the shoe”

GSM is mass per unit area for a sheet or textile material. Finished-product weight is the mass of the product under a stated measurement condition. Component mass is different again. Keep each measurement and unit attached to its denominator.

### 5. “A recycled-content figure in the BOM proves the claim”

A BOM can state the intended recycled content. The stronger evidence may be a supplier declaration, chain-of-custody record, transaction evidence or scheme evidence tied to the material actually used.

### 6. “One lab report clears the whole range”

A test report controls the tested sample and its scope. Before extending the result, check whether the material, supplier, colourway, construction, size, batch and production conditions are equivalent for the purpose of that test.

### 7. “This material is recyclable, therefore the shoe is recyclable”

A nominal material property does not establish a practical end-of-life route. Footwear can contain bonded multi-material structures, coatings, foams and adhesives. A recyclability assertion needs a defined method or a validated route, including geography and constraints where relevant.

## What should you ask for next when a value is unresolved?

Do not respond to a gap by requesting the supplier's entire document library. Ask for the **smallest evidence object that can resolve the specific uncertainty**.

| Unresolved value | Smallest useful next evidence object |
|---|---|
| Stable identifier | Identifier assignment or product-master record showing scheme, issuer and variant binding |
| Country of origin | Approved origin determination or signed origin evidence showing its basis and product scope |
| Final assembly facility | Scoped production or factory declaration tied to the product and production period |
| Upper, lining or sole composition | Released production BOM, component material declaration or approved label evidence for the relevant part |
| Adhesive, coating or finish chemistry | Current SDS, TDS or supplier declaration for the exact material/process |
| Net product weight | Controlled measurement for the relevant size/variant, with packaging treatment stated |
| Component mass | Component mass sheet or approved BOM quantities with units and denominator |
| Recycled content | Scoped certificate, chain-of-custody or transaction/supplier evidence tied to the material |
| Regulated-substance/RSL status | Scoped laboratory report or declaration naming substance, limit, method, sample/component and date |
| Durability | Full test report naming method/version, tested sample and result |
| Repairability | Approved repair instructions plus parts/compatibility evidence |
| Recyclability or material separation | Validated disassembly method or recycler acceptance for the named route |
| Take-back/resale/refurbishment | Current programme terms showing geography, eligibility and active status |
| Environmental footprint | Complete method/model package with input ledger, boundary, functional unit and version |

This approach stops teams filling gaps with plausible-looking guesses and keeps evidence collection proportional to the decision that needs to be made.

## What can the same governed Footwear data support today?

DPP readiness is useful even before a Footwear-specific passport measure exists because the underlying facts already have other jobs.

A governed Footwear record can support, depending on product and scope:

- **Directive 94/11/EC material labelling**, using the current upper, lining-and-sock and outer-sole projection
- **general product and operator information**, where applicable under current product-safety rules
- **Footwear EPR preparation**, including producer, product classification, quantity and weight information as national implementation develops
- **ESPR unsold-goods work**, where product category and reporting inputs are relevant to the applicable operator
- **REACH/RSL evidence**, where restrictions depend on particular materials, substances, uses or samples
- **voluntary EU Ecolabel evidence**, where a brand chooses to use that scheme
- **PEF calculations**, where a brand chooses to calculate an environmental footprint under the relevant method
- **future Footwear DPP readiness**, because identity, evidence and component relationships are already governed rather than reconstructed later
These uses are separate projections of the same underlying evidence. They do not turn the readiness record itself into a legal-compliance guarantee, and they do not mean every item above will become a public Footwear DPP field.

## What would change this page?

The answer would need material revision if the European Commission or Joint Research Centre publishes a Footwear ESPR study scope, a public Footwear Product Bureau project, candidate product requirements or a draft or adopted Footwear delegated act.

A final delegated act could change which product data is required, which information is public or restricted, the required granularity, calculation methods and the timing for any Footwear Digital Product Passport obligation.

Footwear EPR implementation, EU Ecolabel revisions, REACH changes and updates to the Apparel & Footwear PEFCR can also change the evidence needed for those specific uses without, by themselves, creating a final Footwear DPP schema.

## The practical objective is a governed record, not a guessed checklist

The useful work for a Footwear brand now is to make product facts defensible: bind them to the correct product and component, preserve the evidence behind them, state the denominator or method where one matters and leave gaps unresolved until the right evidence arrives.

That gives you a better starting point for current footwear labelling, chemical evidence, EPR preparation, environmental work and future ESPR requirements. It also avoids the expensive clean-up that happens when design intent, supplier assertions, test results and calculated outputs have all been flattened into one spreadsheet as if they were equally certain.

## Keep exploring

The questions this page usually raises next.

- [Broader questionNext questionDoes Footwear Need a DPP? Why Shoes Do Not Follow Every Textile RuleFootwear is separate from textiles under ESPR. See current DPP status, footwear labelling, unsold-goods rules, EPR and the end-2027…→](https://activatedigital.ai/knowledge/digital-product-passport/footwear)
- [Related questionNext questionWhat Textile Product Data Can a Tech Pack Establish for DPP Readiness?A tech pack can seed DPP readiness, but not every value is proof.→](https://activatedigital.ai/knowledge/digital-product-passport/textiles/tech-pack-dpp-readiness)
- [Another angleNext questionYour Technical File Holds Compliance Evidence. Which Parts Should Become Governed Product Data?Decide which technical-file facts should stay as evidence and which should become governed product data, with scope, provenance and…→](https://activatedigital.ai/knowledge/product-data/technical-file-to-governed-product-data)

## Sources and legal basis

- [ESPR Working Plan 2025–2030, COM(2025) 187](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52025DC0187) Official guidance
- [Directive 94/11/EC on footwear material labelling](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:31994L0011)
- [Regulation (EU) 2024/1781, the Ecodesign for Sustainable Products Regulation](https://eur-lex.europa.eu/eli/reg/2024/1781/eng)
- [Directive (EU) 2025/1892 amending the Waste Framework Directive](https://eur-lex.europa.eu/eli/dir/2025/1892/oj) EU law
- [European Commission: Apparel & Footwear PEFCR](https://environment.ec.europa.eu/news/new-eu-rules-measuring-environmental-impact-clothes-and-shoes-2025-06-25_en)
- [EU Ecolabel criteria for footwear](https://eur-lex.europa.eu/eli/dec/2016/1349/2026-01-06/eng)
- [REACH Regulation, Annex XVII](https://eur-lex.europa.eu/eli/reg/2006/1907/2021-10-01/eng)

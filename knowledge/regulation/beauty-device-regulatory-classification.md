# Is a Beauty Device a Cosmetic Product, Electronic Product or Medical Device?

Source: https://activatedigital.ai/knowledge/regulation/beauty-device-regulatory-classification
Last verified: 7 November 2026
Summary: “Beauty device” is a marketing category, not a single EU regulatory category. An electronic beauty product can be regulated as electrical/electronic…

## In 60 seconds

**“Beauty device” is a marketing category, not a single EU regulatory category.**

- No generic beauty-device DPP is currently established.
- A serum or gel supplied with the device can fall under Regulation (EC) 1223/2009. Those obligations belong to the formulation, not the hardware.
- MDR Annex XVI covers certain lasers and intense pulsed light equipment for skin treatment or hair removal even without a medical intended purpose.
- Regulation (EU) 2023/1542 removability and replaceability rules apply from **18 February 2027**. The battery passport covers LMT, EV and industrial batteries above 2 kWh, not an ordinary small portable battery.
- A connected device can fall within the Cyber Resilience Act: Article 14 reporting from **11 September 2026** and general application from **11 December 2027**.
An electronic beauty product can be regulated as electrical/electronic equipment and, if it is wireless, as radio equipment. A battery inside it has its own battery-law requirements. Connected software can bring cybersecurity obligations. A serum or gel supplied with the device may separately be a cosmetic product.

And some aesthetic devices can fall into the EU medical-device framework, either because the manufacturer gives them a medical intended purpose or because they are one of the non-medical product groups covered by MDR Annex XVI.

So the correct question is not “cosmetics or electronics?”. It is:

**What is each part of the product intended to do, what technology does it use and which regime governs that function?**

## Why the category label is misleading

EU cosmetics law defines a cosmetic product as a **substance or mixture** intended mainly for specified cosmetic purposes on external parts of the body, teeth or oral mucosa.

That definition fits a cream, serum or cleanser. It does not automatically turn a powered facial tool into a cosmetic product.

A single commercial offer can contain multiple regulatory identities:

- device hardware
- cosmetic formulation
- portable battery
- wireless/radio module
- app/software
- packaging and accessories.
Treating the whole bundle as “a cosmetic” can hide product-data and conformity obligations.

## Which regimes can apply?

### Cosmetic formulation

A serum, gel or other substance/mixture used with the device can fall under Regulation (EC) 1223/2009.

That brings its own responsible-person, safety, product-information, notification, labelling, ingredient, batch and claims requirements. Those obligations belong to the formulation, not automatically to the hardware.

### Medical-device intended purpose

If the manufacturer intends the device to diagnose, prevent, monitor, predict, treat or alleviate disease or another medical purpose in the MDR definition, medical-device classification can arise.

The assessment looks at the intended purpose represented through labelling, instructions, promotional or sales materials and technical information, so claims matter.

A claim such as “diagnoses melanoma” is a very different regulatory signal from “helps your skin feel refreshed”.

### Non-medical aesthetic products under MDR Annex XVI

The MDR also covers specified groups of products **without an intended medical purpose**. Annex XVI includes certain equipment using high-intensity electromagnetic radiation, such as lasers and intense pulsed light, for skin resurfacing, tattoo or hair removal or other skin treatment.

Commission common specifications develop the requirements for these groups.

So an IPL hair-removal device can't be analysed by saying “it has no medical claim, so MDR is irrelevant”.

But the reverse also holds: **not every LED mask or microcurrent device is automatically an Annex XVI product.** You still need the actual technology, intensity, intended purpose and claims.

### Radio and electrical/electronic rules

A device that intentionally transmits or receives radio waves can be radio equipment under Directive 2014/53/EU.

Depending on the product, the compliance map can also include:

- RoHS hazardous-substance restrictions
- WEEE producer/end-of-life requirements
- EMC rules for non-radio equipment where applicable
- Low Voltage Directive only where the relevant voltage and scope conditions are met
- general product-safety rules for aspects within GPSR scope.
Do not mechanically list every electronics directive. Test the actual device.

### Battery law

A rechargeable beauty tool commonly contains a portable battery.

Regulation (EU) 2023/1542 creates battery requirements, including removability and replaceability rules applying from **[18 February 2027](https://activatedigital.ai/knowledge/digital-product-passport/timeline)**, subject to the regulation’s exemptions and conditions.

That does **not** give the device a battery passport: from 18 February 2027 the passport applies to LMT batteries, EV batteries and industrial batteries above 2 kWh, not an ordinary small portable battery simply because it sits inside a beauty device ([which batteries need one](https://activatedigital.ai/knowledge/digital-product-passport/batteries#which-batteries-need-a-battery-passport)).

### Connected software and cybersecurity

A connected beauty device can also fall within the Cyber Resilience Act as a product with digital elements, subject to scope, exclusions and the regulation’s application timetable ([what applies now and what applies from 2027](https://activatedigital.ai/knowledge/regulation/cyber-resilience-act-reporting#what-most-of-the-cra-still-does-not-require-yet)).

Cybersecurity documentation and vulnerability management are a different data layer from a DPP.

## Does a beauty device have a DPP?

**No generic beauty-device DPP is currently established.**

ICT/electronics-related sustainability requirements are in official development under the ESPR working plan. That's a reason to watch future delegated measures, **not** a current passport mandate for every electronic beauty tool.

A cosmetic formulation also does not acquire a generic ESPR DPP merely because it is bundled with a device.

## What does this mean for your product data?

A product model should separate the records.

### Device

- manufacturer/importer and model identity
- intended purpose
- instructions and warnings
- conformity information
- radio/electrical technical characteristics
- technical documentation and risk evidence.

### Cosmetic formulation

- responsible person
- formula/ingredients
- safety assessment/PIF
- notification
- label particulars
- claims substantiation
- batch identity.

### Battery

- battery category/type and relevant characteristics
- removal/replacement instructions on the applicable timetable
- evidence supporting any exemption relied on.

### App/software

- software/firmware version
- supported functions
- cybersecurity support and vulnerability evidence
- technical interfaces where relevant.

### Evidence

- conformity assessments
- test reports
- risk analysis
- claim substantiation
- classification rationale.
Not all of those facts are public. Not all belong in a DPP. You can [check one device's product data](https://activatedigital.ai/dpp-readiness-checker) to see which facts are usable.

## Boundary examples

### Facial cleansing brush

A powered cleansing brush can be electronic hardware even though it is sold next to cosmetics. A cleanser supplied with it can be a separate cosmetic product.

### Bluetooth LED face mask

Check the radio/electronic, battery and cyber layers. Then test the light technology, purpose and claims against MDR and Annex XVI. “LED face mask” alone is not enough to give a formal classification.

### IPL hair-removal device

High-intensity light equipment for hair removal is specifically relevant to MDR Annex XVI/common-specification analysis even without a medical intended purpose.

### Skin-analysis device claiming to diagnose disease

A diagnostic medical claim is classification-relevant and warrants a product-specific medical-device assessment.

## Ask these questions before deciding which regime applies

- Is the item a substance/mixture, hardware, software or a bundle?
- What is the manufacturer’s intended purpose?
- What exact medical, cosmetic or wellbeing claims are made?
- Does the device emit energy to the body? What type and intensity?
- Is it mains powered or battery powered?
- Does it contain a portable battery?
- Does it transmit or receive radio signals?
- Does it measure physiological or health parameters?
- Could it fall within an MDR Annex XVI non-medical product group?
- Which data must be public, online, supplied to authorities or retained privately for each product layer?

## What if the beauty device is worn on the body or built into clothing?

A wearable form factor adds another classification question. It does not replace the beauty-device analysis.

A connected face-worn, wrist-worn or body-worn product can still need the intended-purpose and claims test on this page, while its radio, battery, software or textile host creates separate product layers.

For a **watch, ring or connected jewellery form factor**, use [Is a Smartwatch Jewellery, Electronics or Another DPP Category?](https://activatedigital.ai/knowledge/regulation/smartwatch-regulatory-classification), which now explicitly covers smart rings and connected jewellery. For a **garment or textile host with embedded electronics**, use [Smart Clothing and Connected Textiles](https://activatedigital.ai/knowledge/regulation/smart-clothing-connected-textiles) - for beauty or wellness functionality built into a garment or textile host. For the broad DPP question before any specialist classification, use [Does My Product Category Need a Digital Product Passport?](https://activatedigital.ai/knowledge/digital-product-passport/product-category-scope).

Keep the layers separate. A beauty claim can affect the medical or cosmetic analysis. A Bluetooth module affects the radio analysis. A textile host affects the textile route. None of those labels, by itself, settles every other layer.

## What we know

- “Beauty device” is not itself a legal category.
- Cosmetics law applies to qualifying substances/mixtures, not automatically to hardware.
- Some non-medical aesthetic equipment is expressly brought into the MDR framework.
- Electronic, radio, battery and cyber rules can apply independently.
- No generic beauty-device DPP is currently established.

## What remains open

Classification of a particular LED, microcurrent, RF or skin-analysis device can depend on technology, intensity, intended purpose, claims and software functionality. Where those facts drive the outcome, obtain a product-specific regulatory assessment.

## What we're watching

- adoption and scope of future ESPR measures relevant to electrical/electronic equipment
- MDCG/Commission updates to borderline and Annex XVI guidance
- application of Battery Regulation Article 11 from 18 February 2027
- Cyber Resilience Act Article 14 reporting from 11 September 2026 and general application from 11 December 2027.

## Where this connects

The canonical ActivateDigital resources this classification question depends on and feeds into.

- [ICT and Electronics Digital Product Passport Requirements](https://activatedigital.ai/knowledge/digital-product-passport/ict-electronics)
- [Which System Should Own Each Product Fact?](https://activatedigital.ai/knowledge/product-data/which-system-owns-each-fact)
- [Your Technical File Holds Compliance Evidence. Which Parts Should Become Governed Product Data?](https://activatedigital.ai/knowledge/product-data/technical-file-to-governed-product-data)
- [What a Passport Field Can and Cannot Prove](https://activatedigital.ai/knowledge/evidence/claims-and-substantiation)
- [Barcodes and Product Identifiers: What You Need](https://activatedigital.ai/knowledge/fields/identifiers)
- [Is a Smartwatch Jewellery, Electronics or Another DPP Category?](https://activatedigital.ai/knowledge/regulation/smartwatch-regulatory-classification)

## Keep exploring

The questions this page usually raises next.

- [CompareNext questionWhat changes when a beauty device has Bluetooth or Wi-Fi?What Product Information Must an EU Online Listing Show Under the GPSR?→](https://activatedigital.ai/knowledge/regulation/gpsr-online-listing-product-information)
- [Another angleNext questionDoes a small rechargeable beauty device need a battery passport?Does My Product Category Need a Digital Product Passport? Food, Cosmetics, Jewellery and Common Misstatements→](https://activatedigital.ai/knowledge/digital-product-passport/product-category-scope)
- [Another angleNext questionWhich facts belong to the device, serum, battery and app records?Battery Digital Product Passport Requirements→](https://activatedigital.ai/knowledge/digital-product-passport/batteries)
- [Another angleNext questionWhere is the food supplement boundary?Do Food Supplements Need a DPP? Food or Medicine→](https://activatedigital.ai/knowledge/digital-product-passport/food-supplements)

## Sources / legal basis

- [**Regulation (EC) 1223/2009 on cosmetic products**, EU; In force; current consolidated framework. Cosmetic product definition as substance/mixture; responsible person/PIF/safety/notification/labelling framework.](https://eur-lex.europa.eu/eli/reg/2009/1223) EU law
- [**Regulation (EU) 2017/745 on medical devices (MDR)**, EU; In force. Medical-device definition/intended purpose and Annex XVI non-medical product groups.](https://eur-lex.europa.eu/eli/reg/2017/745/oj) EU law
- [**Commission Implementing Regulation (EU) 2022/2346**, EU; In force. Common specifications for Annex XVI groups, including high-intensity electromagnetic radiation products for specified skin treatments.](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32022R2346) Delegated or implementing act
- [**Directive 2014/53/EU (Radio Equipment Directive)**, EU; In force. Radio-equipment definition and safety/EMC/spectrum essential requirements.](https://eur-lex.europa.eu/eli/dir/2014/53/oj/eng) EU law
- [**Directive 2014/30/EU (EMC)**, EU; In force. EMC route for relevant non-radio equipment.](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32014L0030) EU law
- [**Directive 2014/35/EU (Low Voltage Directive)**, EU; In force. Voltage-limited electrical safety scope for applicable products.](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32014L0035) EU law
- [**Directive 2011/65/EU (RoHS) consolidated**, EU; In force. EEE definition and hazardous-substance restrictions.](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02011L0065-20250101) EU law
- [**Directive 2012/19/EU (WEEE)**, EU; In force. EEE/end-of-life producer obligations.](https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX:32012L0019) EU law
- [**Regulation (EU) 2023/1542 on batteries and waste batteries**, EU; In force; Article 11 applies 18 February 2027. Portable battery definition; removability/replaceability information; battery-passport scope.](https://eur-lex.europa.eu/eli/reg/2023/1542/2025-07-31/eng) EU law
- [**Regulation (EU) 2023/988 (GPSR)**, EU; Applicable. General product-safety and distance-sale information within scope/interactions.](https://eur-lex.europa.eu/eli/reg/2023/988/oj) EU law
- [**Regulation (EU) 2024/2847 (Cyber Resilience Act)**, EU; In force; staged application. Products with digital elements; technical/cybersecurity data; Article 14 from 11 September 2026, general application 11 December 2027.](https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng) EU law
- [**Regulation (EU) 655/2013 common criteria for cosmetic claims**, EU; In force. Cosmetic claims evidence/criteria.](https://eur-lex.europa.eu/eli/reg/2013/655/oj) EU law
- [**MDCG 2023-5 Annex XVI qualification/classification guidance**, MDCG / European Commission; Current guidance page. Supports careful qualification/classification of Annex XVI products.](https://health.ec.europa.eu/latest-updates/mdcg-2023-5-guidance-qualification-and-classification-annex-xvi-products-guide-manufacturers-and-2023-12-14_en) Official guidance
- [**Regulation (EU) 2024/1781 (ESPR)**, EU; In force. DPP framework; product requirements depend on delegated/sector measures.](https://eur-lex.europa.eu/eli/reg/2024/1781/oj) EU law
- [**COM(2025) 187 — ESPR and Energy Labelling Working Plan 2025-2030**, European Commission; Current working plan. ICT/electronics-related horizontal repairability and recycled-content/recyclability work in official development.](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52025DC0187) Official guidance
*This resource explains the current EU regulatory position and does not constitute legal advice.*

# What Happens to a Battery Passport After Reuse, Repurposing or Remanufacturing?

Source: https://activatedigital.ai/knowledge/digital-product-passport/batteries/second-life
Last verified: 2 December 2026
Summary: Learn when EU battery second-life operations require a new linked Battery Passport, who becomes responsible and what happens to lifecycle data.

## In 60 seconds

A Battery Passport is **not simply overwritten when a battery enters a second life**. Article 77(7) of Regulation (EU) 2023/1542 requires a **new passport, linked to the original**, once a battery has been prepared for re-use, prepared for repurposing, repurposed or remanufactured.

- Article 77(7) of Regulation (EU) 2023/1542 requires a new Battery Passport after preparation for re-use, preparation for repurposing, repurposing or remanufacturing.
- Simple re-use is not in the Article 77(7) trigger.
- The new passport links to the original, and to more than one original where a battery is built from several.
- Responsibility transfers to the operator that places the battery on the market or puts it into service.
The new passport is linked to the **original Battery Passport or passports**. Responsibility for keeping the passport information accurate, complete and up to date transfers to the [economic operator](https://activatedigital.ai/knowledge/regulation/who-carries-the-obligation) that places that battery on the market or puts it into service.

**Simple re-use is not listed in the Article 77(7) new-passport trigger.** Recital 16 treats a used battery that has been subject to re-use as already placed on the market, while batteries that have undergone preparation for re-use, preparation for repurposing, repurposing or remanufacturing are treated as placed on the market anew.

So the safe rule is not "every second-life battery gets a new passport". The operation, waste status, battery category and placing-on-the-market facts matter.

## Which batteries are in the Battery Passport regime?

The Battery Passport obligation in Article 77(1) applies from **[18 February 2027](https://activatedigital.ai/knowledge/digital-product-passport/timeline)** to each LMT battery, each industrial battery with a capacity greater than 2 kWh and each electric vehicle battery when placed on the market or put into service, not to every battery the wider Batteries Regulation covers ([which batteries need a Battery Passport](https://activatedigital.ai/knowledge/digital-product-passport/batteries#which-batteries-need-a-battery-passport)).

A lifecycle operation can also change the battery's category. Article 45 requires the operator placing or putting the transformed battery into service to assess compliance while taking account of the fact that the operation may have moved the battery into a different category.

A used battery may have no earlier passport. Record its available identity, evidence and original placing date, assess the actual operation and battery category, then confirm the successor-record process for that case. Do not invent a predecessor ID or assume a universal retrospective passport requirement.

## "Second life" is useful language, but it is not the legal test

The Regulation uses several different concepts that should not be collapsed into one label.

| Term | What it means for this question | Passport consequence |
|---|---|---|
| **Re-use** | A used battery continues in use. Recital 16 treats it as already placed on the market when first supplied for use or distribution. | Re-use by itself is **not** one of the Article 77(7) new-passport triggers. The individual battery status can still be recorded as `re-used` in Annex XIII point 4. |
| **Preparation for re-use** | A waste-management preparation route, using the Waste Framework Directive concept referenced by Article 3(29). | Article 77(7) expressly requires a **new linked passport** for an in-scope Battery Passport battery. |
| **Preparation for repurposing** | A waste battery, or parts of it, is prepared for a different purpose or application. | Article 77(7) expressly requires a **new linked passport** for an in-scope Battery Passport battery. |
| **Repurposing** | A battery that is not waste is used for a purpose or application different from the one for which it was originally designed. | Article 77(7) expressly requires a **new linked passport** for an in-scope Battery Passport battery. |
| **Remanufacturing** | A defined technical operation on a used battery that restores capacity to at least 90% of original rated capacity, meets the cell state-of-health spread condition and returns the battery to the same purpose/application. | Article 77(7) expressly requires a **new linked passport** for an in-scope Battery Passport battery. |
| **Waste** | The battery's status has changed to waste. | Passport responsibility transfers under Article 77(7) to the specified producer/PRO/waste-management actor. |
| **Recycled** | Recycling has occurred. | Article 77(8) says the Battery Passport **ceases to exist after the battery has been recycled**. |

A business should not decide the passport workflow from the marketing phrase "second life" alone.

## Does the original Battery Passport remain?

The Regulation requires the new passport to be **linked to the original Battery Passport or passports**.

That establishes a lineage requirement. It matters especially where a later battery is created from more than one original battery: Article 77(7) expressly allows the link to be to more than one original passport.

What the Regulation does **not** say is that every historic field must be copied into the new passport. It also does not prescribe a particular public user interface for showing the chain of passports.

A safer architecture:

- preserve the identity of each source passport
- create the new passport for the post-operation battery where Article 77(7) applies
- link the new passport to the original passport or passports
- update the new battery's current data under the responsibility of the new responsible operator
- preserve history as history rather than silently rewriting the original state
The exact technical presentation of that lineage remains an implementation detail. The legal requirement is the link.

## Who becomes responsible for the new Battery Passport?

Article 77(4) says the economic operator placing the battery on the market must ensure that the passport information is **accurate, complete and up to date**. Written authorisation can be given to another operator to act on its behalf.

For a battery that has undergone one of the Article 77(7) operations, that responsibility transfers to the economic operator that **places the resulting battery on the market or puts it into service**.

Article 38(11) also treats economic operators that carry out preparation for re-use, preparation for repurposing, repurposing or remanufacturing and then place the battery on the market or put it into service as **manufacturers for the purposes of the Batteries Regulation**.

A transfer of responsibility also needs an evidence and approval process. See [the responsible operator's approval and provenance duties](https://activatedigital.ai/knowledge/digital-product-passport/batteries/passport-data-responsibility).

## Is a repurposed or remanufactured battery treated as newly placed on the market?

For the listed transformation routes, yes in the sense established by the Batteries Regulation.

Recital 16 says batteries that have been subject to **preparation for re-use, preparation for repurposing, repurposing or remanufacturing are considered to be placed on the market anew** and should therefore comply with the Regulation.

Article 45 then requires the economic operator placing or putting such batteries into service to ensure the relevant examination, testing, packing and shipment controls and to ensure compliance with the Batteries Regulation and other relevant Union law. The operator must account for the possibility that the battery has changed category.

Do not extend that statement to simple re-use. Recital 16 distinguishes re-use from the operations treated as a new placing on the market.

## What information changes after the lifecycle transition?

Annex XIII separates stable model information from information specific to the individual battery.

For individual batteries, point 4 includes, among other things:

- performance and durability values when the battery is placed on the market and when its status changes
- state of health
- battery status, including `original`, `repurposed`, `re-used`, `remanufactured` or `waste`
- use-derived information such as charging/discharging cycles and negative events
- periodically recorded operating and environmental information, including temperature and state of charge
This is one reason a Battery Passport should not be modelled as a static certificate. It contains lifecycle data whose current value can change.

### Do all original values get replaced?

No general rule says to overwrite all original data.

A good data model separates:

- **stable product/model facts**
- **current individual-battery state**
- **event history**
- **source-passport lineage**
- **evidence and responsible operator for each update**: [preserve the origin and meaning of each battery value](https://activatedigital.ai/knowledge/digital-product-passport/batteries/data-origins)
The Regulation requires accuracy and currency, but also requires the new passport to link to the original passport or passports. Treating every change as destructive overwrite would work against that lineage requirement.

## What happens when the battery becomes waste?

Article 77(7) contains a separate responsibility transfer when the battery's status changes to **waste**.

Responsibility for the Article 77(4) passport obligations transfers to either:

- the producer
- the producer responsibility organisation where appointed under the specified rule
- or the selected waste management operator
depending on the applicable arrangement.

Annex XIII point 4 also includes `waste` as a battery status value.

That does not mean the passport ends the moment the battery becomes waste. Article 77(8) sets the end point **after the battery has been recycled**.

## Does one battery always lead to one later battery?

No such one-to-one assumption should be built into the data model.

Article 77(7) says a new passport can link to the original **passport or passports**. That wording allows the regulatory lineage to represent a battery whose post-operation identity depends on multiple originals.

A system designed only around `old_passport_id -> new_passport_id` may be too narrow. The lineage relationship should support one or more source passports.

## What should operators record in practice?

A practical lifecycle event should capture at least:

| Data object | Why it matters |
|---|---|
| Operation type | Distinguishes re-use from the Article 77(7) trigger operations. |
| Waste/non-waste status before the operation | Record the starting waste/non-waste status used to classify the operation. |
| Original passport ID(s) | Link the actual predecessor passport or passports. If none exists, use the older-stock qualification above. |
| New passport ID | Identifies the post-operation passport. |
| Responsible economic operator | Establishes who now owns the Article 77(4) accuracy/completeness/update obligation. |
| New battery category | Needed because Article 45 recognises that the category may change. |
| Status | Annex XIII point 4 lifecycle status. |
| State-of-health / performance values | Dynamic individual-battery information where applicable. |
| Event timestamp and evidence | Supports governed history rather than silent overwrite. |

This is a product-data design recommendation derived from the legal structure. It is not an additional statutory field list.

## Identity has to survive the change of status

A repurposed or remanufactured battery is where product identity is tested hardest: the original record, the new responsible operator and the new passport all have to point at a traceable object. For how identity keeps working across after-sale events more generally, see [what a product code can do after the sale](https://activatedigital.ai/knowledge/guides/product-code-after-sale-services).

When the record passes between organisations, keep the source-passport identity, evidence reference, scope and effective date together. [How product evidence travels downstream](https://activatedigital.ai/knowledge/evidence/how-product-evidence-travels-downstream) explains that handoff. It is a shared evidence method; the legal successor-passport rule remains Article 77(7).

## How implementers are testing the lifecycle flow

[BatteryPass-Ready Technical User Stories v1.0, June 2026](https://thebatterypass.eu/wp-content/uploads/BatteryPass-Ready_User-Stories_v1.0.cleaned.pdf) is a reference for test design. This discussion draws on its introduction and assumptions, plus section 6.5 (pages 95–97).

For a second-life implementation, the user stories can be used to test questions such as:

- which actor initiates an update or lifecycle transition
- which battery and passport identifiers have to be carried forward
- which system is expected to read or update the record
- how access controls behave
- what happens when a request or update fails.
The scenarios are illustrative and some sit outside the initial test environment. Section 6.5 combines existing access and update functions; it does not prescribe the physical operation or create a separate legal trigger.

The [dated BatteryPass-Ready test-environment changelog](https://batterypass-ready.gefeg.com/changelog), checked on 29 November 2026, records BatteryPass schema version 2.0.1 on 16 October 2026 and a new DPP ID when an update changes non-stable data. That versioning behaviour is separate from Article 77(7), which determines when a new linked passport is legally required. Record the profile and API version used for each test.

For the wider pre-February 2027 testing sequence, see [Battery Passport 2027 readiness](https://activatedigital.ai/knowledge/digital-product-passport/batteries/2027-readiness).

## What the law does not yet fully specify

Several points should remain explicitly open rather than being invented:

- the detailed legitimate-interest access rules for Annex XIII points 2 and 4;
- the detailed technical/user-interface mechanics for presenting links between new and original passports;
- exactly how each platform will expose historical values versus current values, beyond the Regulation's requirements for up-to-date information, interoperability and linked passports.
The detailed legitimate-interest access implementing act matters here because second-life operators are among the actors and purposes contemplated by the restricted-data framework. Article 77(9) set an adoption deadline of **18 August 2026**. The Commission published the [Commission consultation and draft (19 October 2026)](https://ec.europa.eu/info/law/better-regulation/have-your-say/initiatives/16473-Commission-Implementing-Regulation-on-access-rights-to-certain-parts-of-the-battery-passport_en) on **19 October 2026** for feedback until **16 November 2026**. **As checked on 2 December 2026, the feedback period has closed and this is still a draft, not adopted legislation.** The consultation page still plans adoption in Q4 2026, while the Commission's DPP timeline now shows Q1 2027; both are indicative; a missed deadline or published consultation does not establish final entitlements. See [the unresolved access-rights point](https://activatedigital.ai/knowledge/digital-product-passport/batteries#the-unresolved-access-rights-point).

## What are the common mistakes?

### "A second-life battery keeps the same passport"

Too broad. The listed Article 77(7) operations require a **new passport linked to the original passport or passports**.

### "Every re-used battery needs a new passport"

Too broad. Article 77(7) says **preparation for re-use**, not simple re-use. Recital 16 distinguishes the two.

### "Repurposing just changes one field in the old passport"

Not where Article 77(7) applies. The law requires a new linked passport.

### "The old passport should be deleted once the new one exists"

Not supported. The law requires the new passport to be linked to the original passport or passports. The Regulation identifies recycling, not repurposing or remanufacturing, as the point after which a Battery Passport ceases to exist.

### "Every second-life operator can see all historic data"

Not established. Annex XIII contains restricted information and the detailed Article 77(9) legitimate-interest access rules remain implementation-pending.

## Practical conclusion

For an in-scope battery, use the operation table to decide whether a new linked passport is required.

Then retain a clear record of:

- the responsible operator and the battery category before and after the operation
- source passports, current values and the evidence behind each update
- authorised access and any permissions still to be established for the intended use
For an actual proposed use, compare [the second-life business case](https://activatedigital.ai/knowledge/batteries/second-life-business-case) against the delivered service, full integration costs and the parties carrying ongoing responsibilities.

For document-based preparation, [ActivateDigital's battery workflow](https://activatedigital.ai/battery-passport-software) maps existing information into records for evidence review.

## Evidence / legal basis

The core legal basis is Regulation (EU) 2023/1542, particularly Articles 3, 38(11), 45, 77 and 78 and Annex XIII point 4.

The Commission's Battery DPP and implementation pages provide status context. The technical user stories and changelog inform test design. These sources do not amend the Regulation or certify an implementation.

## What we're watching

- Publication of the **Article 77(9) battery access-rights implementing act** and the actor, information and permitted-use rules it establishes.
- Any official technical clarification on how linked original and successor Battery Passports should expose lineage and historic values in practice.
- Any later changes to the Annex XIII data model or access treatment that affect second-life operators.

## Keep exploring

The questions this page usually raises next.

- [Broader questionNext questionDoes simple re-use trigger the same new-passport rule as preparation for re-use?Battery Digital Product Passport Requirements→](https://activatedigital.ai/knowledge/digital-product-passport/batteries)
- [CompareNext questionWho can see a battery's state-of-health and second-life data?Which Battery Passport Data Is Public, Restricted or Limited to Legitimate-Interest Users?→](https://activatedigital.ai/knowledge/digital-product-passport/batteries/access-rights)
- [CompareNext questionWhat are the 71 Battery Passport data points, and which ones change over the battery's life?What Are the 71 Battery Passport Data Points, and Which Are Actually Required?→](https://activatedigital.ai/knowledge/digital-product-passport/batteries/71-data-points)
- [Another angleNext questionWhen should a product-data change create a new record rather than overwrite the old one?When a Product Changes, Do You Overwrite the Fact, Version the Record or Create a New Product?→](https://activatedigital.ai/knowledge/product-data/overwrite-version-or-new-product)
- [Related readingBattery Passport document and schema tests: October 2026→](https://activatedigital.ai/knowledge/digital-product-passport/batteries/batterypass-ready-schema-test-2027)

## Sources

- [**Regulation (EU) 2023/1542 on batteries and waste batteries**, consolidated edition of 13 August 2026. Articles 3, 38, 45, 77 and 78; Annex XIII.](https://eur-lex.europa.eu/eli/reg/2023/1542/2026-08-13/eng/) EU law
- [**European Commission, Digital Product Passport for Batteries**. Current implementation overview and Battery Passport timing.](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/batteries_en) European Commission
- [**European Commission, Digital Product Passport implementation timeline**. Indicative battery access-act milestone, checked 29 November 2026.](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport_en) European Commission
- [**European Commission, Guidance to support preparations for the Digital Batteries Passport**, 21 August 2026. Used as non-binding implementation context only.](https://single-market-economy.ec.europa.eu/news/guidance-support-preparations-digital-batteries-passport-2026-08-21_en) European Commission
- [**BatteryPass-Ready Consortium, Technical User Stories v1.0**, June 2026. Introduction and assumptions; section 6.5, pages 95–97. Illustrative scenarios, not a complete record of implemented tests.](https://thebatterypass.eu/wp-content/uploads/BatteryPass-Ready_User-Stories_v1.0.cleaned.pdf)Technical scenario
- [**BatteryPass-Ready test-environment changelog**. Visible entry of 16 October 2026, BatteryPass schema version 2.0.1; checked 2 December 2026.](https://batterypass-ready.gefeg.com/changelog)Implementation profile
*This resource explains the current EU regulatory position and does not constitute legal advice.*

# Alloy, Temper and Batch: What Actually Identifies Aluminium?

Source: https://activatedigital.ai/knowledge/digital-product-passport/aluminium/alloy-temper-batch-identity
Last verified: 10 September 2026
Summary: Understand the difference between aluminium alloy designation, temper, product form, governing specification and delivered batch identity without turning nominal values into batch facts.

## In 60 seconds

**Specification truth and delivered-material truth are separate assertions.** An aluminium alloy designation, temper, product form or specification and delivered batch identity are different layers of truth. Keeping them separate prevents a nominal specification value from being published as if it were measured for the material that actually arrived.

- An alloy designation sets the material family and nominal chemistry limits. It cannot tell you the actual measured chemistry of the aluminium delivered to you.
- A technical sheet or governing standard does not automatically establish actual batch test results, the production batch or cast or the physical production facility.
- Speira's public speira.ID view for exact coil 9013514010 binds it to EN/AW3104 H19 but keeps chemical composition and batch number behind customer or subscriber access.
- If the batch ID, chemistry, test result or facility cannot be established, leave that assertion UNKNOWN rather than filling it from a broader source.
- As at **10 September 2026**, no final Aluminium DPP field set has been adopted.
An alloy designation can establish the material family and its nominal chemistry limits. A temper adds condition and processing context. Product form and the governing specification tell you which limits, tolerances or property conditions apply. None of those, on its own, proves the actual chemistry, test result, production batch, facility or item-specific result for a delivered coil, billet, ingot, extrusion or other piece of aluminium.

Delivered-material truth needs delivery evidence bound to the right cast, batch, lot, coil or equivalent producer identity. If that join is missing, keep the batch assertion unresolved rather than filling it from a technical sheet.

As at 10 September 2026, no final Aluminium DPP field set has been adopted. This page is an evidence and identity guide, not a claim that a future aluminium DPP must use this exact stack. The broader regulatory position remains with [the current Aluminium DPP status and readiness position](https://activatedigital.ai/knowledge/digital-product-passport/aluminium).

## The aluminium identity stack

The same piece of aluminium can be described correctly at several levels at once. The mistake is asking one level to prove another.

| Layer | What it tells you | What it does not prove |
|---|---|---|
| Alloy designation | The named alloy family and the nominal chemistry limits defined by the relevant designation route | Actual delivered-batch chemistry or a unique physical object |
| Temper | The material condition or treatment designation in the context of the applicable system | That this delivered batch achieved every claimed measured property |
| Product form and specification | The form, dimensions/thickness context and governing tolerances or property requirements | Actual measured results for one delivery |
| Cast, batch or lot identity | A producer-specific join to material made or tested together | Upstream provenance unless that evidence is also carried |
| Coil, billet, ingot, bundle or other semi-finished identity | The operational object being handled or delivered | Every material claim unless the supporting evidence is bound to it |
| Item-specific evidence | A result or status tied to one exact object where such evidence exists | Truth for sibling items or the whole product family |

These layers can be joined. They should not be collapsed.

## Alloy designation is a specification key, not a batch certificate

The Aluminum Association's registration and standards route provides defining references for wrought and cast alloy designations and chemistry limits. That makes an alloy code a powerful specification key. It can answer questions such as which nominal chemistry family a designation belongs to.

It cannot tell you the actual measured chemistry of the aluminium delivered to you. A batch can conform to an alloy specification while having measured element values somewhere within the permitted range. The designation constrains the truth. It does not measure the batch.

So an exact-looking number copied from a nominal chemistry table is still the wrong evidence object for a field that asks for delivered chemistry.

## Temper only makes sense with form and governing specification

Temper adds another layer, but it is not a standalone material identity. The same alloy designation can exist in different tempers, and the properties associated with a temper can depend on product form, dimensions, process and the governing standard or producer specification.

The producer evidence makes that boundary visible. Alcoa's EverCast C862F technical data publishes named alloy chemistry limits and typical mechanical and physical properties for C862F-T6, while explicitly noting that mechanical properties depend strongly on the casting process. Rio Tinto's A356.2 foundry-alloy data likewise publishes composition limits, casting application and typical property information.

Both are useful specification-level evidence. Neither source, by itself, establishes the chemistry, test results, exact producing facility or transaction identity of a particular delivered casting or ingot.

A safe data model stores the alloy designation, temper, form and governing specification as separate assertions, then attaches measured results only when an evidence object supports the delivered scope.

## Product form is part of the meaning

“6061-T6 aluminium” sounds precise, but it is not a complete delivered-material identity. A sheet, extrusion, forging and other form can sit under different product standards, dimensional ranges and property conditions. Thickness or section can matter too.

The form/specification layer answers: **what requirements should this material meet in this condition?**

The delivered-batch layer answers a different question: **what evidence says this supplied material actually belongs to that batch and what results were recorded for it?**

Those questions need a join, not a substitution.

## Specification truth and delivered-material truth must stay separate

A technical sheet, alloy registration record or governing standard can legitimately establish:

- alloy designation
- nominal chemistry limits
- temper or specification context
- declared or typical properties at the stated scope
It does **not automatically establish**:

- actual delivered-batch chemistry
- actual batch test results
- the actual production batch or cast
- the physical production facility for the delivery
- an item-specific result
Technical sheets are doing the job they were written to do. The error happens downstream when a system changes the scope of the assertion while copying the value.

## An exact coil identity can close some joins, not all of them

Speira's public speira.ID record is a real example. The light public view for exact coil `9013514010` binds that coil to the VERO ORBIS product, EN/AW3104 H19 and named casthouse and rolling-mill information.

That is materially stronger than finding a generic EN/AW3104 datasheet because the digital record identifies one exact coil. But the same public view keeps several coil-specific fields, including chemical composition and batch number, behind direct-customer or subscriber access.

A digital record does not solve everything. **Identity and evidence availability are separate**. An exact coil identifier can make a correct join possible while individual assertions remain unavailable to the public or still require a customer evidence object.

## Cast, batch, lot and coil are join keys, not interchangeable words

Producer terminology can vary. One business may use cast, another batch or lot, while a processor may create a new coil or work-order identity downstream.

Treat those labels as keys with defined scope rather than assuming they all mean the same manufacturing unit. When a certificate or test object arrives, check whether its identifier can be bound to the delivered object and whether the evidence scope matches the assertion you want to publish.

If you need to decide whether the operational object should be a lot, serialised unit or individual item, that belongs with the generic guide to [lot, serial and item identity](https://activatedigital.ai/knowledge/product-data/lot-serial-item-operational-identity). Aluminium does not create a universal exception to that decision.

## Commercial product identity is another layer again

A manufacturer product name, catalogue code or SKU can help find the right technical evidence. It still does not replace material identity.

A commercial product may be sold in several forms, dimensions, tempers or production batches. Conversely, one aluminium alloy can appear across many commercial products. Keep the catalogue identity as a useful join, but do not let it silently become the batch key.

The separate [model, variant and SKU facts](https://activatedigital.ai/knowledge/product-data/model-variant-sku-facts) guide owns that commercial-granularity problem.

## Identifier design comes after the evidence model

A system can use producer identifiers, internal ERP keys, standardised identifiers or a combination of them. The first design question is not which identifier format looks most universal. It is which object needs to remain distinguishable and which evidence must be bound to it.

Once that is clear, the [generic product identifiers and identifier design](https://activatedigital.ai/knowledge/fields/identifiers) guidance covers the broader identifier architecture. This page only needs the aluminium-specific rule: do not use an alloy designation as if it were the unique identity of a delivered batch.

## A check before publishing a delivered-material fact

Use this check whenever a value has been found in a standard, technical sheet, certificate or digital product record:

- **Name the assertion.** Is it alloy, temper, form, nominal chemistry, measured chemistry, mechanical property, facility or another fact?
- **Name the evidence object.** Is the source a standard, registration record, technical sheet, batch certificate, exact coil record or item test?
- **Read the source scope.** Does it describe an alloy family, product family, facility, batch, coil or exact item?
- **Find the binding key.** Can the evidence object be joined to the material that was actually supplied?
- **Reject scope promotion.** A family or specification value does not become a batch result because the designation matches.
- **Keep residue visible.** If the batch ID, chemistry, test result or facility cannot be established, leave that assertion UNKNOWN or requiring evidence rather than filling it from a broader source.
That approach lets you reuse strong specification data without overstating what it proves.

## What would change this page

The identity guidance would need review if a future aluminium delegated act prescribed a mandatory granularity or identity stack that materially changed these joins, or if a cross-industry standard or public API established a materially different universal batch-identity model.

A new technical sheet or producer portal would not change the core distinction on its own. It would create another evidence route whose scope and binding still need to be checked.

## Sources

- [The Aluminum Association, Bookstore and Registration Records](https://www.aluminum.org/bookstore)
- [Speira speira.ID example coil 9013514010](https://www.speira.com/sustainability/transparency/digital-product-passport/?speiraID=9013514010)
- [Alcoa EverCast C862F Technical Data](https://www.alcoa.com/global/en/what-we-do/aluminum/cast-products/pdfs/Alcoa-EverCast-SellSheet.pdf)
- [Rio Tinto, Primary aluminium foundry alloys, A356.2](https://www.riotinto.com/can/-/media/content/documents/products/aluminium/rt-aluminium-foundry.pdf)

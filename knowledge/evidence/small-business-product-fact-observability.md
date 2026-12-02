# Which Product Facts Can a Small Business Verify Itself?

Source: https://activatedigital.ai/knowledge/evidence/small-business-product-fact-observability
Last verified: 2 September 2026
Summary: Separate public, internal, supplier-held and not-reliably-measurable product facts, and understand what each evidence source actually proves.

## In 60 seconds

A [small business](https://activatedigital.ai/knowledge/small-business) can establish some product facts from its own controlled records. Other facts require supplier access, specialist evidence or a source outside the business. Publicly visible information is useful, but it cannot tell you what the business holds internally.

- Five observability classes, from PUBLICLY_OBSERVABLE to NOT_MEASURABLE_RELIABLY, replace treating every blank as missing.
- Not found publicly does not mean the business does not have it.
- Three evidence roles stay separate: assertion source, corroborating source and independent verification. A supplier document can still be only an assertion source.
- Evidence is scoped to model, variant, SKU, batch or individual item. Evidence about one batch should not silently become a model-level truth.
Use five observability classes instead of treating every blank as “missing”:

- `PUBLICLY_OBSERVABLE`
- `PUBLICLY_INFERABLE_WITH_CAVEAT`
- `INTERNAL_ACCESS_REQUIRED`
- `SUPPLIER_ACCESS_REQUIRED`
- `NOT_MEASURABLE_RELIABLY`.
The key distinction is **access**, not confidence theatre. If a fact cannot be established from the current evidence, record what access is needed next.

## Why this matters for a smaller business

A small team often has a mixed evidence environment. Some facts are in the storefront, some in a spreadsheet, some in technical files and some sit upstream with suppliers. If those states are compressed into “complete” and “missing”, the business loses the information needed to decide what to do next.

Public research works the same way. A product page can show that a business published a claim. When the claim is absent, it can’t show that no internal record exists.

**NOT FOUND PUBLICLY ≠ BUSINESS DOES NOT HAVE IT**

The rule stops a common category error: confusing what an external researcher can observe with what a company can access.

## The observability test

For each product fact, ask these questions in order.

### 1. Is the value directly visible in a controlled public source?

If yes, it may be `PUBLICLY_OBSERVABLE`.

Examples can include a published [product identifier](https://activatedigital.ai/knowledge/fields/identifiers), listed [fibre composition](https://activatedigital.ai/knowledge/fields/fibre-composition) or an operator name. Public visibility does not by itself make the source independent evidence. It only establishes that the assertion was published.

### 2. Can the value only be inferred?

If the source supports a bounded inference but not a direct fact, use `PUBLICLY_INFERABLE_WITH_CAVEAT`.

Don’t turn an inference into a clean product value because it suits a spreadsheet.

### 3. Would an internal record answer the question?

If the answer is likely to live in the business’s own non-public records, use `INTERNAL_ACCESS_REQUIRED` until those records are inspected.

Possible locations include:

- product master spreadsheets
- purchase or production records
- technical files
- customs records
- certificates already held by the business
- internal ecommerce fields not published to customers.

### 4. Does the answer sit upstream?

If the business needs a supplier, manufacturer, test house or upstream evidence holder to establish the fact, use `SUPPLIER_ACCESS_REQUIRED`.

That doesn’t say the fact is absent. It says the next useful action sits outside the current internal evidence boundary.

### 5. Can the fact be established reliably at all?

Use `NOT_MEASURABLE_RELIABLY` where the available method cannot support a defensible value. That beats manufacturing precision from a weak proxy.

## Evidence role is a separate question

Observability tells you **where access is needed**. Evidence role tells you **what a source does**.

Keep the three roles separate:

| Evidence role | What it establishes |
|---|---|
| `ASSERTION_SOURCE` | The business or supplier states the value. |
| `CORROBORATING_SOURCE` | A second source supports the assertion, but is not necessarily independent verification. |
| `INDEPENDENT_VERIFICATION` | Evidence independently establishes the underlying fact within its stated scope. |

A supplier document can be useful and still be an assertion source. A laboratory report can be independent for one tested batch and irrelevant to another. Evidence role does not remove the need to check scope.

## Scope still matters

A fact can be well evidenced and still be attached to the wrong product level.

Record whether the evidence applies to:

- model or style
- variant
- SKU
- batch or lot
- individual item or serial.
For example, evidence about one production batch should not silently become a model-level truth.

## Practical output: give every uncertain fact a next state

Instead of a blank, record:

- current value, if any
- observability class
- evidence role
- scope
- source reference
- next access requirement
- current owner.
That structure turns “we do not know” into a governed state without pretending the answer is known.

You can [start your textile passport with the information your business already holds](https://activatedigital.ai/knowledge/guides/the-data-you-already-have): ActivateDigital resolves what it can establish, then asks for the private facts only you or your supplier can confirm.

Giving every uncertain fact a next state is easier once the list is in front of you. You can [see which facts your record answers and which are still open](https://activatedigital.ai/dpp-readiness-checker).

## Canonical Knowledge connections

- **What counts as evidence?** → [How We Know, and What a Blank Means](https://activatedigital.ai/knowledge/evidence)
- **What can a field prove?** → [What a scan tells you](https://activatedigital.ai/knowledge/evidence/what-a-scan-tells-you)
- **What if the supplier is the source?** → [Getting Evidence Out of Suppliers](https://activatedigital.ai/knowledge/evidence/supplier-evidence)
- **What if two values conflict?** → [When a Test Contradicts a Supplier Declaration](https://activatedigital.ai/knowledge/evidence/conflicting-values)
- **What if the answer remains unknown?** → [What You May Publish When You Do Not Know](https://activatedigital.ai/knowledge/evidence/stating-what-you-do-not-know)
- **At what product level does the fact apply?** → [Which Product Facts Belong at Model, Variant and SKU Level?](https://activatedigital.ai/knowledge/product-data/model-variant-sku-facts)
- **What can this source prove?** → [What a Passport Field Can and Cannot Prove](https://activatedigital.ai/knowledge/evidence/claims-and-substantiation)

## What not to assume

Do not assume that:

- public absence means internal absence
- a structured field is more truthful than an unstructured document
- a supplier statement is independently verified
- a certificate covers every product carrying the brand name
- a model-level document proves a batch-level fact
- an estimated value is better than an explicit unknown.

## Keep exploring

The question a small business usually reaches next.

- [What to do nextWho do I need for the facts I cannot establish?When Product Information Is Missing: Solve It Internally, Ask a Supplier or Use a Specialist?Observability classification yields next access requirement.→](https://activatedigital.ai/knowledge/guides/missing-product-information-small-business)
- [Another angleHow should I retain the value and evidence?How to Organise Product Data Without a PIM: A Small-Business Operating ModelMoves evidence state into governed system design.→](https://activatedigital.ai/knowledge/product-data/small-business-without-pim)

## Sources & legal basis

- ActivateDigital Product Evidence + SME Original Research Programme v1.1: Product Evidence Method v1.1.
- ActivateDigital Product Evidence + SME Original Research Programme v1.1: Observability Matrix v1.1.
- ActivateDigital Product Evidence + SME Original Research Programme v1.1: Evidence Role Codebook.
- ActivateDigital Knowledge: How We Know, and What a Blank Means.
**Last verified:** 2 September 2026.

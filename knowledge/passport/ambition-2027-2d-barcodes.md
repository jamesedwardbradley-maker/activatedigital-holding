# Ambition 2027: What Retail's 2D Barcode Transition Means for Passports

Source: https://activatedigital.ai/knowledge/passport/ambition-2027-2d-barcodes
Last verified: 3 September 2026
Summary: Ambition 2027 is a retail industry target, not an EU DPP deadline. Understand dual marking, POS readiness and how QR Code, Data Matrix and GS1 DataMatrix fit DPP planning.

## In 60 seconds

**Ambition 2027 is not a Digital Product Passport deadline.** It is an industry goal for retail point-of-sale systems to become capable of reading and processing the GTIN from both existing linear and GS1-compliant 2D barcodes by the end of 2027.

- Ambition 2027 is an industry goal, not a legal date. It is not a DPP deadline.
- The goal is for retail point-of-sale systems to be globally capable of reading and processing the GTIN from both linear and 2D barcodes by the end of **2027**.
- The source is GS1's 2D Barcodes at Retail Point-of-Sale Implementation Guideline 1.1.0, ratified in December 2025.
- Linear barcodes are not disappearing at the end of 2027, and not all imaging scanners will meet the goal without software or equipment changes.
GS1's current **2D Barcodes at Retail Point-of-Sale Implementation Guideline 1.1.0**, ratified in December 2025, describes Ambition 2027 as the initial industry goal for retail POS systems to be globally capable of reading and processing the GTIN from both linear and 2D barcodes by the end of 2027.

DPP teams and retail teams are solving different problems on the same artwork. A product can face an EU information requirement, a retailer scanning requirement and a GS1 migration programme at the same time. The dates and authority behind those requirements are not interchangeable.

Businesses designing packaging now should understand the 2D transition, but shouldn't remove linear barcodes or choose a DPP carrier simply because “2027” appears in a presentation.

It also says three things that are often left out of the headline:

- **linear barcodes are not simply disappearing at the end of 2027;**
- **not all imaging scanners will necessarily meet the goal without software or equipment changes;**
- **during the transition, products using retail 2D barcodes still need an accompanying linear barcode until 90% of POS scanning solutions can use GS1-compliant POS 2D barcodes and at minimum capture the GTIN.**
So Ambition 2027 is a migration programme, not a switch-over law.

## Status at 7 September 2026

| Question | Current status | What that means |
|---|---|---|
| Is Ambition 2027 a law? | No | It is a retail industry transition goal set through GS1, not an EU or UK legal requirement. |
| Does it set a legal deadline for any business? | No | A trading partner can set a commercial deadline. That is a commercial requirement, not a legal one. |
| Does it decide Digital Product Passport carrier rules? | No | Carrier requirements for a passport come from the applicable product rule. |
| Where does the requirement to act usually come from? | A retailer, marketplace or other trading partner | Check the current requirement from that issuer, for the relevant account and market. |
| Freshness | Checked 7 September 2026 | Recheck the current GS1 implementation guideline and the current transition wording before relying on a date. |

### Choosing your first identifier?

If product identity is still undecided, settle that before choosing a carrier. Start with [Your first product identifier: GTIN, SKU, barcode, EAN and UPC](https://activatedigital.ai/knowledge/guides/first-product-identifier-small-business).

## Who set Ambition 2027?

GS1 and industry participants set the goal as part of the transition from traditional linear retail barcodes to more capable 2D barcodes.

That gives it real commercial importance. Retailers, brands, scanner providers, software suppliers and packaging teams have to coordinate if more data is going to move through the point of sale.

But the source of authority is industry standards and implementation guidance, not EU legislation.

So this sentence is wrong:

“The EU requires retailers to replace 1D barcodes with 2D barcodes by 2027.”

The current EU DPP framework does not say that.

## What the target actually asks retail systems to do

The initial goal is narrower than “all 2D barcodes work everywhere”.

The GS1 guideline says retail POS should be capable of **reading and processing the GTIN** from both existing linear and 2D barcodes by the end of 2027.

That can require:

- scanner software upgrades;
- scanner hardware upgrades where existing equipment is not suitable;
- host POS software changes;
- rules for prioritising one barcode where both 1D and 2D appear;
- data parsing for GS1 Application Identifiers;
- item-master changes;
- exception handling;
- supplier and store testing.
A scanner producing a beep is only the first step. The POS host still has to understand the identity it receives and use it correctly.

## Which 2D barcodes does GS1 recognise for the retail transition?

The current GS1 retail guideline names three future-state retail 2D barcode choices:

- **QR Code with GS1 Digital Link URI syntax**;
- **Data Matrix with GS1 Digital Link URI syntax**;
- **GS1 DataMatrix**.
That's one reason the terms need to stay precise. QR Code and Data Matrix are physical symbologies. GS1 Digital Link is URI syntax. GS1 DataMatrix is a GS1 implementation of Data Matrix using GS1 syntax.

For a full carrier-and-identity comparison, use the [2D Product Identity Map](https://activatedigital.ai/knowledge/passport/2d-product-identity-map).

## Why dual marking exists

Today, a brand can't assume every store, lane, scanner and host system can process every compliant retail 2D implementation.

So GS1 describes a transition period in which a product can carry its existing linear POS barcode and a new 2D barcode together.

The linear barcode protects the current checkout journey. The 2D barcode lets capable systems begin using richer identity, attributes or links.

GS1's current guideline says products using retail 2D barcodes need the linear barcode alongside them until 90% of POS scanning solutions are capable of using GS1-compliant POS 2D barcodes and at minimum capturing the GTIN.

That threshold is an industry transition condition, not an EU legal test. A global percentage being reached doesn't mean your own retailer estate is ready.

## Why “my scanner is 2D capable” is not enough

Retail checkout is an end-to-end system.

A successful transition requires more than an imager capable of decoding a square. You need to know what happens after decoding.

Questions include:

- Does the scanner recognise QR Code, Data Matrix and GS1 DataMatrix in the required modes?
- Can scanner software prioritise the right symbol when both linear and 2D marks are present?
- Can the host receive the GTIN in the expected format?
- Can the host consume batch, expiry or serial information if you intend to use it?
- Can existing item files match the GTIN?
- What happens when a code contains a GS1 Digital Link URI?
- Can the system translate the URI into the GS1 data structure the host already expects?
GS1's guideline explicitly discusses scanner software translating GS1 Digital Link URI syntax into GS1 element-string syntax for host POS systems. So hardware capability and business-system capability shouldn't be collapsed.

## What this has to do with Digital Product Passports

DPPs and Ambition 2027 are not the same programme, but they collide on three practical questions.

### 1. The physical product has limited artwork space

A DPP may need a [data carrier](https://activatedigital.ai/knowledge/passport/from-question-to-published-passport). Retail may already need a linear barcode. Packaging law may also introduce digital information requirements. Adding a new symbol for every obligation is a poor default if one standards-compliant carrier can eventually serve several jobs.

### 2. Product identity sits underneath both programmes

Retail checkout already depends on product identification. DPP architecture also requires persistent product identity. A business with weak GTIN, variant, batch or serial governance will carry that weakness into both programmes.

### 3. The carrier can outlive the programme that triggered it

A barcode printed today can remain on a product for years. So the decision to encode a durable web-enabled identity can matter more than the project name that paid for the artwork change.

The wider architecture is covered in [Can One 2D Barcode Handle Checkout, Packaging Information and a Digital Product Passport?](https://activatedigital.ai/knowledge/passport/one-2d-barcode-pos-ppwr-dpp).

## Does Ambition 2027 mean your DPP should use a GS1 2D barcode?

Not automatically.

First ask what the applicable product law requires. Regulation (EU) 2024/1781 leaves material carrier detail to product-specific measures. Some product regimes can be more specific than the horizontal framework.

Then ask whether retail POS is a use case for that product. A piece of industrial equipment, a textile sold through retail and a regulated battery can have very different scanning journeys.

If retail checkout is important and GS1 is already your commercial identity system, aligning the DPP carrier decision with the 2D retail transition can be a strong low-regret architecture choice. But the reason is interoperability and reuse, not a universal DPP mandate.

## Connect the retail transition to identity and systems

Use [GS1 Digital Link](https://activatedigital.ai/knowledge/fields/gs1-digital-link) for what the web syntax and optional resolution layer add. Before a scanner or web address can act on the result, [map the scanned identity to the product records in ERP, PIM and ecommerce](https://activatedigital.ai/knowledge/guides/product-id-mapping-gtin-sku-erp-pim-dpp). Ambition 2027 is an industry transition goal, not a universal DPP law or universal barcode switch-off date.

## What packaging teams should do now

### Keep the linear barcode unless the real trading environment supports removal

Do not redesign packaging around a date alone. Follow the applicable GS1 rules and confirm readiness with the retailers and POS providers that will actually scan the product.

### Reserve space for the 2D transition

Dual marking has a physical cost. Small labels can be the hardest cases because the product may not have room for both a compliant linear symbol and a compliant 2D symbol at the required size and placement.

### Decide what the 2D barcode is for

Do not put a 2D code on-pack “for future use” without an architecture. Define whether it is intended for:

- POS;
- consumer web access;
- batch or expiry capture;
- a DPP;
- packaging information;
- several of those jobs.

### Test the actual encoded data

A QR Code containing a marketing URL and a QR Code containing a GS1 Digital Link URI may look similar to a person. They are not the same implementation to downstream systems.

### Keep identity clean before printing

Duplicates, bad check digits and wrong variant allocation become expensive when encoded onto physical stock. Fix the identifier layer before the symbol layer.

Identifiers in full: [Barcodes and Product Identifiers: What You Need](https://activatedigital.ai/knowledge/fields/identifiers).

Testing what the code actually encodes is the step most often skipped, and it is the cheapest one. You can [produce the encoded data and read it back](https://activatedigital.ai/gs1-digital-link-generator) before a printer is briefed.

The number inside the code is the part that has to be right, and you can [confirm the number inside the code is well formed](https://activatedigital.ai/gtin-checker) in your browser.

## What retailers should test

A credible retailer readiness test should include more than “can the scanner read QR?”.

Test:

- each supported 2D carrier type;
- dual-marked products;
- symbol prioritisation;
- GTIN extraction;
- GS1 Application Identifier parsing where used;
- GS1 Digital Link URI handling where used;
- host-system behaviour;
- failure modes and manual fallback;
- line speed under real placement conditions;
- supplier data alignment.
The implementation target is reliable checkout, not a laboratory scan.

## How this affects the “one code” ambition

The direction of travel is favourable to one richer 2D carrier doing more work. GS1's retail programme supports richer data and web-enabled information. EU rules in packaging, toys and detergents also include circumstances where one data carrier is used to provide information required under multiple Union-law obligations.

But the transition state matters.

For many retail products, the near-term physical reality can still be:

**linear barcode + 2D barcode**

rather than:

**one 2D barcode and nothing else**.

So design the one-code architecture as an end state with explicit transition conditions, not as today's universal print specification.

## What is established, and what is not

| Claim | Status at 3 September 2026 |
|---|---|
| Ambition 2027 is an industry goal | **Established** |
| The initial goal is POS capability to read/process GTIN from linear and 2D by end-2027 | **Established in GS1 guidance** |
| Ambition 2027 is an EU DPP deadline | **False** |
| Every retailer will remove linear barcodes on 1 January 2028 | **False** |
| GS1 currently recognises QR + Digital Link, Data Matrix + Digital Link and GS1 DataMatrix for the retail 2D transition | **Established in GS1 guidance** |
| Dual marking is part of the current transition model | **Established in GS1 guidance** |
| Your own retail estate is ready because a scanner is an imager | **Not established** |

## What would change this answer

Recheck if:

- GS1 revises the 1.1.0 retail POS implementation guideline;
- GS1 changes the 90% transition condition or recognised POS 2D options;
- a major product-specific EU measure fixes a carrier approach that materially changes the retail/DPP overlap;
- your key retailers publish binding supplier migration requirements that are more specific than the global GS1 guidance.
**Last verified 3 September 2026.**

## Keep exploring

The questions this page usually raises next.

- [CompareNext question2D Product Identity MapChoose the carrier and syntax without confusing them with the legal identity requirement.→](https://activatedigital.ai/knowledge/passport/2d-product-identity-map)
- [CompareNext questionCan One 2D Barcode Handle Checkout, Packaging Information and a Digital Product Passport?See where one physical carrier is realistic and where transition or legal constraints still create more than one mark.→](https://activatedigital.ai/knowledge/passport/one-2d-barcode-pos-ppwr-dpp)
- [CompareNext questionQR, Data Matrix or NFC: Choosing a Lasting CarrierMove from retail-system readiness to the physical durability and placement decision.→](https://activatedigital.ai/knowledge/passport/choosing-a-carrier-that-still-works)

## Sources and legal basis

- [GS1 2D Barcodes at Retail Point-of-Sale Implementation Guideline 1.1.0](https://ref.gs1.org/guidelines/2d-in-retail/) Standards body
- [GS1 General Specifications 26.0](https://ref.gs1.org/standards/genspecs/) Standards body
- [GS1 Digital Link Standard: URI Syntax 1.7.0](https://ref.gs1.org/standards/digital-link/uri-syntax/1.7.0/) Standards body
- [Regulation (EU) 2024/1781, Ecodesign for Sustainable Products Regulation](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1781) EU law

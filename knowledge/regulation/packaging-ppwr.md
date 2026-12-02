# Does Packaging Need a DPP? PPWR QR Codes and the Single-Carrier Rule

Source: https://activatedigital.ai/knowledge/regulation/packaging-ppwr
Last verified: 3 September 2026
Summary: PPWR is not a packaging DPP. Understand Article 12 QR/data-carrier rules, phased dates and when one carrier must serve product and packaging.

## In 60 seconds

**No. The Packaging and Packaging Waste Regulation does not create a general “packaging Digital Product Passport”.** Regulation (EU) 2025/40 applies from **[12 August 2026](https://activatedigital.ai/knowledge/data)**, but its Article 12 creates a different digital-information architecture from a passport.

- Regulation (EU) 2025/40 applies from **12 August 2026**, adopted.
- The material-composition label applies from **12 August 2028**, or 24 months after the relevant implementing acts enter into force, whichever is later.
- The reusable-packaging label and digital carrier apply from **12 February 2029**, or 30 months after the relevant implementing act enters into force, whichever is later.
- Article 12 creates harmonised labels and standardised open digital carriers, not a packaging passport.
- Where another EU law already requires packaged-product information through a data carrier, one carrier must serve both, with the two information sets distinguishable.
Article 12 provides for: harmonised packaging labels, QR codes or other standardised open digital carriers in defined cases and, critically, a rule that where another EU law already requires packaged-product information through a [data carrier](https://activatedigital.ai/knowledge/passport/from-question-to-published-passport), **one carrier must serve both the product and the packaging, with the two information sets easily distinguishable**. The main Article 12 labelling duties phase in later and depend on implementing acts. So the useful job now is to design one interoperable carrier architecture, not to print a speculative “packaging DPP” QR code.

## Legal status

| Question | Current answer |
|---|---|
| Instrument | Regulation (EU) 2025/40 - Packaging and Packaging Waste Regulation (PPWR) |
| General status | **APPLICABLE NOW** from 12 August 2026 |
| Material-composition label | From **12 August 2028** or 24 months after the relevant implementing acts enter into force, whichever is later |
| Reusable-packaging label + digital carrier | From **12 February 2029** or 30 months after the relevant implementing act enters into force, whichever is later |
| Article 12 implementing-act deadline | The Regulation says **12 August 2026** for the main harmonised-label/specification acts |
| Drafting-day finding | No adopted Article 12(6)/(7) implementing act was identified in the primary-source search used for this page as at 3 September 2026 |
| DPP relationship | PPWR is not a packaging DPP, but Article 12 requires a single carrier where EU law also requires packaged-product information via a carrier |

Primary law: [Regulation (EU) 2025/40](https://eur-lex.europa.eu/eli/reg/2025/40/oj). Official implementation context: [Commission Notice C/2026/3084](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:C_202603084).

## The object boundary matters

A product and its packaging are not the same legal object.

A garment may eventually have a DPP because a textile delegated act under ESPR requires one. The box, sleeve, bottle, pouch or other packaging around a product is governed by PPWR. Article 12 of PPWR creates its own labelling and digital-information rules.

Without that distinction, “one QR code” can become “one database object”. It should not.

Where Union law requires information about the **packaged product** to be provided through a data carrier, Article 12 says a **single data carrier** is to provide the information for both the product and the packaging, and that the two sets must be easily distinguishable.

So the architecture needs one entry point that can resolve to at least two governed information domains:

- packaged-product information;
- packaging information.
This is an interoperability rule, not permission to merge the records until nobody can tell which fact belongs to which object.

Wood packaging raises a separate question: [EUDR scope for wood packaging](https://activatedigital.ai/knowledge/regulation/eudr-wood-products).

## What businesses should do

| Action | What it means in practice |
|---|---|
| **DO NOW** | Inventory every QR code, 2D code and other data carrier already planned for product, packaging, recycling, deposit-return, service and marketing use. |
| **DO NOW** | Separate product facts from packaging facts in the data model even if a future physical carrier can reach both. |
| **PREPARE** | Design resolution so one carrier can present legally distinct product and packaging destinations without changing the printed code. |
| **PREPARE** | Build online-sale surfaces so Article 12 information can also be available before purchase when the relevant duties apply. |
| **WATCH** | The Article 12(6)/(7) implementing acts, technical label specifications and any Commission implementation guidance. |
| **DO NOT HARD-CODE** | A final QR format, label artwork or digital-marking method before the applicable implementing specifications are adopted and checked. |
| **DO NOT HARD-CODE** | “Packaging DPP” as a legal object. PPWR does not create that general passport. |

For the identifier layer, see [Barcodes and Product Identifiers: What You Need](https://activatedigital.ai/knowledge/fields/identifiers). For ownership of the underlying product and packaging facts, use [Which System Should Own Each Product Fact?](https://activatedigital.ai/knowledge/product-data/which-system-owns-each-fact).

## What Article 12 actually phases in

### Material-composition labelling

Article 12(1) says packaging placed on the market must carry a harmonised label containing material-composition information from **12 August 2028 or 24 months after the relevant implementing acts enter into force, whichever is later**.

Because of “whichever is later”, a business should not treat 12 August 2028 as an unconditional artwork freeze date.

### Reusable packaging

Reusable packaging placed on the market from **12 February 2029 or 30 months after the relevant implementing act enters into force, whichever is later** must bear a label informing users that the packaging is reusable. Further reusability information, including the reuse system and collection points, is to be available through a QR code or other standardised, open digital carrier.

### Online sale

Where Article 12 labels or carriers apply, the information must also be available to end users **before purchase through online sales**. So the packaging data cannot live only on the physical pack.

### Single carrier

Article 12 then solves the obvious collision: if another EU law requires packaged-product information through a data carrier, use a **single data carrier** for the product and packaging information and make both easily distinguishable.

That is the part most relevant to a DPP programme.

## Do I need two QR codes?

Not as the default architecture.

PPWR points the opposite way where product law also uses a carrier: a single carrier for the two information sets. The technical implementation still has to make the product record and packaging record distinct.

A good implementation treats the carrier as an address, not as the data model itself. One durable address can route a reader to several governed datasets while keeping object ownership intact. See also [making packaging information accessible through the code](https://activatedigital.ai/knowledge/guides/accessible-packaging-product-code).

That is the same design principle used in [Which System Should Own Each Product Fact?](https://activatedigital.ai/knowledge/product-data/which-system-owns-each-fact): a fact should have one owner even where it has many outputs.

Whether one carrier can serve both jobs is decided by the identity and the syntax underneath it rather than by the symbol. You can [build the Digital Link URI and see what it encodes](https://activatedigital.ai/gs1-digital-link-generator) before the artwork is committed.

## What this does not mean

**It does not mean every package needs a QR code today.** PPWR applies, but Article 12's main harmonised labelling duties phase in later and depend on implementing acts.

**It does not mean the package has a DPP.** The PPWR carrier and an ESPR DPP can share a physical access point without becoming the same legal object.

**It does not mean marketing content belongs in the compliance layer.** Article 12 specifically separates digitally provided compliance information from information intended for sales or marketing purposes.

**It does not mean a product team can wait until 2028 to think about it.** Carrier architecture becomes hard to reverse once packaging is printed at scale. The reversible work is to separate objects and design routing now. The irreversible work is printing technical specifications that have not been finalised.

For the wider DPP timing question, use [Digital Product Passport Timeline: What Applies When?](https://activatedigital.ai/knowledge/digital-product-passport/timeline). For the current cross-regulation view, use the [EU Product Regulation Action Radar](https://activatedigital.ai/knowledge/regulation/what-applies-today).

## What would change this page

Recheck when:

- Article 12(6) or 12(7) implementing acts are adopted or corrected;
- the Commission changes the digital-format or harmonised-label specifications;
- a product-specific DPP act creates a carrier requirement that changes the practical collision with packaging;
- official PPWR guidance changes the interpretation of the single-carrier requirement.

## Keep exploring

**Next question:** if one physical carrier can reach several legal records, which system should own each underlying fact?

- [Another angleNext questionWhich System Should Own Each Product Fact?→](https://activatedigital.ai/knowledge/product-data/which-system-owns-each-fact)
- [Another angleNext questionBarcodes and Product Identifiers: What You Need→](https://activatedigital.ai/knowledge/fields/identifiers)
- [CompareNext questionEU Product Regulation Action Radar→](https://activatedigital.ai/knowledge/regulation/what-applies-today)

## Primary sources

- [Regulation (EU) 2025/40 - PPWR](https://eur-lex.europa.eu/eli/reg/2025/40/oj) EU law
- [Commission Notice C/2026/3084](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:C_202603084) Official guidance

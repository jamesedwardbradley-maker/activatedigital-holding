# How Can an On-Product Code Make Packaging Information More Accessible?

Source: https://activatedigital.ai/knowledge/guides/accessible-packaging-product-code
Last verified: 4 September 2026
Summary: See how an on-product code can route to accessible digital information while keeping routing, presentation, language and packaging-law duties separate.

## In 60 seconds

An on-product code can move information from a physically constrained pack into a digital presentation. That presentation is easier to navigate, enlarge, hear or operate with assistive technology. The code is only the route: accessibility depends on the destination, its content and the interaction design.

- WCAG 2.2 is the current W3C Recommendation for accessible web content. It does not mandate a particular optical code.
- Directive (EU) 2019/882, the European Accessibility Act, is binding within its scope. It is not a universal rule that every package carries a QR code, NaviLens code or DPP.
- GS1 Resolver Standard 1.2.1 supports typed links with language and media metadata, but its context attribute has no universal value space and resolvers need not support it.
- Kellanova reported in **September 2025** that NaviLens codes had been deployed across its products in Europe. Not evidence of industry-wide adoption.
- Universal cross-brand accessibility-preference routing is not established today.
Accessibility should not be reduced to a barcode decision. Carrier choice, digital routing and accessible presentation are separate layers, and the right carrier still has to work for the product and use case. See [how to choose a carrier that still works in the real world](https://activatedigital.ai/knowledge/passport/choosing-a-carrier-that-still-works).

## The job is routing plus presentation

Packaging has physical limits. Space is finite, type can be small and complex instructions can be difficult to present in a form that works for every person.

A digital route can give the same product identity access to richer resources, but four things still have to line up:

| Layer | Job | Boundary |
|---|---|---|
| Physical carrier or optical identity | Gives the person a usable way to start | The presence of a code does not make the information accessible |
| Product or resource routing | Connects the identified product to the right digital resource | Routing does not guarantee that the destination is usable |
| Digital presentation | Presents text, structure and interaction in an accessible form | Accessible presentation has to be implemented and tested |
| Optional context | Can help select between resources where an implementation supports it | A generic context mechanism is not a universal accessibility-preference profile |

GS1's Resolver Standard 1.2.1 supports multiple typed links associated with an identified entity, with optional language and media metadata. That's useful for connecting one product identity to different resources.

The same standard sets a limit. Its `context` attribute does not define a universal value space, and resolvers are not obliged to support it. So a standards-based context parameter is not evidence that accessibility preferences can automatically travel across brands and resolvers.

The existing guide on [what happens when you scan](https://activatedigital.ai/knowledge/passport/what-happens-when-you-scan) owns the deeper resolver and routing mechanics.

### Before the scan: make the route usable

A digital destination cannot help someone who cannot locate or operate the entry point. Different optical carriers can have different practical properties, and accessibility requirements should be considered alongside print space, scanner support, packaging materials, operating environment and the other jobs the carrier has to perform.

This article does not choose the carrier. Accessibility is a service and presentation requirement, not simply a decision to place a QR code on a pack.

There is already bounded deployment evidence for optical-code accessibility services. Kellanova reported in September 2025 that NaviLens codes had been deployed across its products in Europe, using the technology to support product location and access to information. That is evidence of a scaled proprietary implementation within one multinational brand portfolio.

It is not evidence of industry-wide adoption, cross-brand interoperability or a measured outcome for every user.

### During the route: send people to the right resource

Once the route is activated, the system has to select the right resource.

That may mean choosing information for a particular product, product version or market. A resolver can expose multiple links, and language or media metadata can help distinguish resources where those semantics are supported.

The routing layer should not be confused with the accessibility layer itself.

A code can resolve correctly and still land on a page that is difficult to use with a keyboard, screen reader or zoom. Equally, an accessible page can exist without being easy to discover from the physical product.

### After the route: accessibility lives in the presentation

WCAG 2.2 is the current W3C Recommendation for accessible web content. It provides a normative technical basis for accessible digital presentation.

That is where digital information can do work that a small physical pack struggles to do. WCAG 2.2 provides a defined technical basis for making digital content and interactions accessible rather than relying on the physical route alone.

WCAG 2.2 does not prove that any named brand implementation conforms to every requirement. It also does not mandate a particular optical code on a product.

Treat the destination as an accessible digital product in its own right, not as a web page that becomes accessible merely because it was opened from a code.

## What is demonstrated now

**NOW:** accessible digital presentation is a current technical practice, accessible optical-code routing exists in bounded deployments and EU accessibility law is binding within its scope.

**Accessible digital presentation is established technical practice.** WCAG 2.2 defines current normative requirements for web accessibility.

**Accessible on-product routing is deployed in bounded systems.** Kellanova's NaviLens deployment provides first-party evidence that an optical code can be used at scale within one brand portfolio to help people locate products and access information.

**Accessibility also has a legal context in the EU.** Directive (EU) 2019/882, the European Accessibility Act, creates binding accessibility requirements for products and services within its scope, including requirements around accessible information and instructions.

The Directive does not create a universal rule that every package must carry a QR code, NaviLens code or Digital Product Passport. It applies to the products and services within its scope and should not be stretched into a general packaging-carrier mandate.

## Language and localisation are a different decision

Accessible presentation and language selection can work together, but they are not the same requirement.

A product identity can route to different language resources. Whether a particular language is required, which market rules apply and how multilingual content should be structured are separate questions.

Do not treat an accessibility route as proof that language obligations have been met. The Knowledge guide on [EU countries, languages and DPP presentation](https://activatedigital.ai/knowledge/guides/dpp-eu-countries-languages) owns that decision.

## Packaging law is a different decision

The same separation applies to packaging regulation.

A digital route may be useful for presenting information, but that does not by itself establish compliance with packaging rules or decide what must remain physically on the pack.

The legal owner for that question is [the Packaging and Packaging Waste Regulation guide](https://activatedigital.ai/knowledge/regulation/packaging-ppwr). This article owns the accessibility routing and presentation job, not PPWR compliance.

## What is not established

The evidence does not support a universal cross-brand accessibility-preference layer today.

GS1 Resolver 1.2.1 has an optional context mechanism, but the standard does not define a universal value space for it and resolvers are not required to support it. That is not enough to claim that a person's accessibility preferences can automatically be expressed once and honoured across different brands, products and resolver services.

This article does **not** claim that:

- universal cross-brand accessibility-preference routing or automatic personalisation is established today;
- the GS1 Resolver `context` attribute is a normative shared accessibility-preference vocabulary;
- WCAG 2.2 or the European Accessibility Act universally mandates one optical carrier for all packaging;
- a scannable route guarantees that people discover, use or understand the information.
A Joint Research Centre behavioural study of QR-code access to food information found substantial non-use in its controlled online setting. The study is not a test of NaviLens or every packaging context, but it is good evidence against treating code presence as equivalent to information exposure.

## Design implications

**ActivateDigital implementation view:** treat accessibility as a presentation and service requirement in its own right, then choose the carrier and routing architecture that can support it.

A useful implementation flow is:

**Before:** make the physical route discoverable and operable for the intended audience.

**During:** resolve to the correct product resource without assuming a universal preference profile exists.

**After:** make the destination perceivable, operable and understandable, provide appropriate alternatives and test the interaction with the assistive technologies and user needs that matter for the service.

This is implementation guidance, not a claim that one technology or standard satisfies every legal requirement.

It also keeps the architecture honest. If the route changes, the accessible destination should remain a governed service. If the destination changes, the carrier should not have to be reinvented. If personalisation is introduced, its semantics and governance should be explicit rather than inferred from a generic context parameter.

For the adjacent post-sale service question, see [what a product code can do after the sale](https://activatedigital.ai/knowledge/guides/product-code-after-sale-services).

## What would change this answer

This page should be reviewed when accessibility law or official guidance changes, when GS1 Resolver semantics materially change, or when a normative multi-brand preference vocabulary and negotiation mechanism is both published and implemented.

Repeatable independently verifiable cross-brand deployments would also matter. Until then, accessible routing is established in bounded systems, while universal preference portability remains **NOT_SUPPORTED**.

## Keep exploring

The questions this page usually raises next.

- [CompareNext questionWhat Can a Product Code Do After the Sale?Next: What Can a Product Code Do After the Sale?→](https://activatedigital.ai/knowledge/guides/product-code-after-sale-services)
- [Another angleNext questioncarrier choiceFor adjacent implementation decisions, continue with carrier choice, language and localisation and what happens when you scan.→](https://activatedigital.ai/knowledge/passport/choosing-a-carrier-that-still-works)
- [CompareNext questionlanguage and localisationFor adjacent implementation decisions, continue with carrier choice, language and localisation and what happens when you scan.→](https://activatedigital.ai/knowledge/guides/dpp-eu-countries-languages)
- [Another angleNext questionwhat happens when you scanFor adjacent implementation decisions, continue with carrier choice, language and localisation and what happens when you scan.→](https://activatedigital.ai/knowledge/passport/what-happens-when-you-scan)

## Sources

Sources checked as at **4 September 2026**.

- [GS1-Conformant Resolver Standard, release 1.2.1: used for multiple typed links, optional language/media metadata and the constraint that `context` is not a universal required value space.](https://ref.gs1.org/standards/resolver/) Standards body
- [Kellanova, Pringles x NaviLens accessibility update: first-party evidence of a scaled NaviLens accessibility deployment across Kellanova products in Europe.](https://newsroom.kellanova.com/2025-9-3-pringles-navilens-tomorrowland)
- [W3C, Web Content Accessibility Guidelines (WCAG) 2.2: current normative web-accessibility standard for digital presentation.](https://www.w3.org/TR/WCAG22/)
- [Directive (EU) 2019/882: binding EU accessibility law within its scope. It is not used here as a universal optical-code requirement.](https://eur-lex.europa.eu/eli/dir/2019/882/oj/eng)
- [Joint Research Centre, Using QR codes to access food information: behavioural evidence that a scannable route should not be equated with use or information exposure.](https://publications.jrc.ec.europa.eu/repository/handle/JRC134602)

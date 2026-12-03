# From Question to Published Passport: The Five Steps, and Who Does Each One

Source: https://activatedigital.ai/knowledge/passport/from-question-to-published-passport
Last verified: 28 November 2026
Summary: The five steps between deciding you need a product passport and having one that works: identifier, carrier, resolver, access and staying alive.

## In 60 seconds

**Publishing a passport takes five steps: allocate an identifier, put it on a carrier, make the carrier resolve, decide who sees what and keep the record alive for the expected lifetime of the product. The operator stays responsible for all five, and a backup copy has to be held through an independent third-party DPP service provider.**

- Article 10(4) of the Ecodesign for Sustainable Products Regulation requires the backup copy when the product is placed on the market. Hosting it yourself does not satisfy it.
- Identifiers cover products, economic operators and facilities, with product identity at model, batch or item level. The level is the hardest decision to reverse.
- Annex III groups possible passport content into categories, including information required by applicable product law. The product rules determine the required data and access rights; the categories are not twelve fixed fields.
- Hosting or backing up a passport does not move responsibility. The verified economic operator stays the controller of the data it submits.
- For textiles no delegated act has been adopted. Other product groups need their own applicable rules checked; this page puts no date on the five steps.
They come in that order because each one rests on the one before it. An identifier with no carrier is a key in somebody's database. A carrier with no resolver is a printed square. A resolver with no access rules answers everybody the same way. A record that stops being reachable when the business holding it stops trading fails the one durability test the framework does set.

None of this is a compliance schedule. Whether a passport is required for your product, and from when, is a separate question, and the dates are on [the DPP timeline](https://activatedigital.ai/knowledge/digital-product-passport/timeline).

For textile products, an incomplete starting record is not a reason to begin with a blank form. [Build from the product data you already have](https://activatedigital.ai/knowledge/guides/the-data-you-already-have), then follow the publication responsibilities set out below. The example does not replace the category-specific rules.

## Step 1. Allocate an identifier

ESPR requires unique product, operator and facility identifiers where specified by the applicable product rules. The product-specific act determines whether the passport is at model, batch or item level; citing a standard does not settle that choice.

Three identifier types answer different questions about the product and the parties or facilities behind it. Their administration depends on the applicable rules and issuing arrangements. The level you allocate at is the hardest decision to reverse, because it is printed on goods that stay in circulation.

Who does it: the operator, using an issuing scheme. What it turns on: which level the applicable product rules require, which is decided by the product-specific act rather than by the framework.

Owned by [the three identifiers](https://activatedigital.ai/knowledge/fields/the-three-identifiers).

## Step 2. Put the identifier on a carrier

Six things have to still be working for a scan in five years to do anything, and the printed square is only one of them. The architecture with the best chance puts everything volatile at the far end and keeps the printed part small, stable and boring.

Which identifier goes inside the mark, and what allocating one commits you to, is the step above. This step is the mark and the chain behind it, and one standards-based way to encode the identifier is a [GS1 Digital Link](https://activatedigital.ai/knowledge/fields/gs1-digital-link).

Who does it: the operator, usually through whoever prints the label or the packaging. What it turns on: how long the goods stay in circulation, because the mark cannot be recalled.

Owned by [choosing a carrier that still works](https://activatedigital.ai/knowledge/passport/choosing-a-carrier-that-still-works).

## Step 3. Make the scan resolve

A scan reads the carrier and can yield an address containing an identifier. A resolver can use that identifier and the requested link type to select a target, return a default link or provide a linkset. The response depends on the request and resolver configuration.

The identifier, data carrier and resolver each have relevant standards, while the applicable product rules determine the passport data, access rights and carrier conditions. The [GS1 resolver specification](https://ref.gs1.org/standards/resolver/) describes how a resolver responds to a request; it does not by itself define the passport content at the target address.

Who does it: whoever runs the resolver, which may be the operator, a provider or a third party. What it turns on: who owns the domain those printed codes resolve to, which is a commercial question with a very long tail.

Owned by [what happens when you scan](https://activatedigital.ai/knowledge/passport/what-happens-when-you-scan).

## Step 4. Decide who sees what

The framework supports differentiated access. Article 9 requires the applicable product rules to identify the actors entitled to access particular information and the actors allowed to create or update it. Annex III groups possible content into categories rather than prescribing twelve fixed fields.

The horizontal framework deliberately does not give one actor universal edit rights. Who may update a passport depends on which data is being changed, which actor is making the change and what the applicable product law allows that actor to do.

Who does it: the delegated act for the product group decides the rule, and the operator implements it. What it turns on: whether an act exists for the product group yet. For textiles none has been adopted; other product groups may already have applicable DPP rules under their own Union law.

Owned by [who sees what](https://activatedigital.ai/knowledge/passport/who-sees-what) and [who can update a DPP](https://activatedigital.ai/knowledge/guides/who-can-update-a-dpp).

## Step 5. Keep it live, and leave a copy that outlives you

The framework requires a passport to stay available for at least the expected lifetime of the product, and the requirement is written to hold after insolvency, liquidation or cessation of activity. Somebody drafting that sentence expected passports to outlive the businesses that made them.

Article 10(4) of the Ecodesign for Sustainable Products Regulation requires the economic operator, when placing the product on the market, to make available a backup copy through a digital product passport service provider. Article 11 separately sets technical and continued-availability duties. Hosting the primary copy yourself does not replace the independent backup.

Who does it: an independent third-party service provider, authorised by the operator. What it turns on: the contract, because the legal duties need a workable arrangement for access, recovery and continuity in the provider contract.

Owned by [when the link dies](https://activatedigital.ai/knowledge/passport/when-the-link-dies).

## Who does each step

| Step | Who decides the rule | Who does the work | Where it is written down |
|---|---|---|---|
| Identifier | The product-specific act, on level | The operator | [The three identifiers](https://activatedigital.ai/knowledge/fields/the-three-identifiers) |
| Carrier | The operator | The operator and its label or packaging supplier | [Choosing a carrier](https://activatedigital.ai/knowledge/passport/choosing-a-carrier-that-still-works) |
| Resolver | A resolver standard, on behaviour | Whoever runs the resolver | [What happens when you scan](https://activatedigital.ai/knowledge/passport/what-happens-when-you-scan) |
| Access rights | The delegated act for the product group | The operator | [Who sees what](https://activatedigital.ai/knowledge/passport/who-sees-what) |
| Backup copy and continuity | The framework, at Article 10(4) | An independent service provider | [When the link dies](https://activatedigital.ai/knowledge/passport/when-the-link-dies) |

Hosting or backing up a passport does not move responsibility: the verified economic operator is the controller of the data it submits, accuracy and completeness sit on that operator at registration and continuously afterwards, and a third party acting on your behalf does not become the responsible party.

## Where an independent service provider comes in

Step 5 is not a make-or-buy decision. Independent DPP service providers exist because the framework requires one, and companies in this market do this work as a service: they hold or back up passport data, they can operate parts of the registration workflow where that is permitted, and some of them run the resolver as well.

Every item on this short list is answerable in a sentence by a provider that has thought about it.

- Who owns the domain the printed codes resolve to. If it is the provider, you are printing their address onto your goods for the life of those goods.
- What an export actually contains. Every value carrying its source, every absence typed rather than blank, and the evidence behind a value rather than only the value.
- Whether there is a clause constituting specific agreement under the framework's restriction on reusing your data, and if so what it permits.
- What verified status establishes, which is identity and establishment rather than the quality of the service.
[What you can take with you](https://activatedigital.ai/knowledge/passport/what-you-can-take-with-you) and [DPP service providers](https://activatedigital.ai/knowledge/passport/service-providers) carry these in full. Neither compares providers, names any of them or scores anything, and nor does this page.

## What this page does not do

It does not say a passport is required for your product. That depends on the product-specific act, and where no applicable product-specific act or other Union law imposes one, this page does not create a duty.

It does not put a date on any of the five steps. Dates belong to instruments and they are kept on [the DPP timeline](https://activatedigital.ai/knowledge/digital-product-passport/timeline).

It does not rank or recommend suppliers.

## Keep exploring

The questions this page usually raises next.

- [CompareNext questionProduct Passport Vendor Lock-In: What to AskNobody sells a guide to leaving a Digital Product Passport (DPP) provider.→](https://activatedigital.ai/knowledge/passport/what-you-can-take-with-you)
- [CompareNext questionDPP Service Providers: What the Law Actually RequiresThe DPP framework makes you keep a product passport backup with a service provider and limits what it may do with your data, unless…→](https://activatedigital.ai/knowledge/passport/service-providers)
- [Related questionNext questionDigital Product Passport Timeline: What Applies When?Adopted, in force, applying or only planned: every Digital Product Passport date by category, and which of those four kinds of date…→](https://activatedigital.ai/knowledge/digital-product-passport/timeline)

## Primary sources

- [Ecodesign for Sustainable Products Regulation (EU) 2024/1781, consolidated text](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02024R1781-20240628) EU law
- [Commission Implementing Regulation (EU) 2026/1778](https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX:32026R1778)

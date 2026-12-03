# What a scan actually tells you

Source: https://activatedigital.ai/knowledge/evidence/what-a-scan-tells-you
Last verified: 28 November 2026
Summary: Published studies measure different actions in different settings, including phone scans and on-screen choices. Their rates cannot be treated as one comparable measure of consumer scanning. For a useful comparison, identify the study, the action counted, the population, the denominator and whether participants used their own device.

## In 60 seconds

When a person opens a web address from a product code, the destination service may record a request. That request is not evidence that the person read the information, bought the product or represents everyone who saw the code.

- No comparable cross-study consumer scan rate is established here. Before using any figure, identify the action counted, the population, the period and the denominator in its original source.
- A study of paid actions, a physical code scan and an on-screen link click need separate populations and denominators before they can be compared.
- Stated willingness in a survey is a different measure from observed code use; use only a study with an identified sample, question and denominator.
- Resolver logs give counts, timestamps and coarse geography. They do not by themselves give a product denominator, a view of people who did not open the code or purchase attribution.
Published examples count different actions in different settings, including physical code scans and on-screen link use. Their populations and denominators are not aligned, so they cannot establish one consumer scan rate or a comparable range for passport planning.

No single consumer scan rate follows from examples with different actions, populations and denominators. A planning assumption needs a source that measures the same action in a relevant setting.

## What has been measured, and what remains unverified

Published examples describe different actions: a person scanning a physical code, a participant using a supplied device, or somebody following an on-screen link. This page has not established a complete, comparable source set with the original figures, periods and denominators beside each result. It therefore does not publish a cross-study range or a causal explanation for the differences.

Before using an example for planning, identify its original publication, the action counted, the population, the observation period, the denominator and any offer made to participants. A count of requests to a resolver is also different from a count of people who saw or used the product.

## How to assess a scan or willingness figure

A survey of intended use and an observation of actual code use answer different questions. Neither can be converted into a comparable rate without its own sample, action and denominator.

No numerical willingness figure is used here because its original sample, question and denominator were not established in this review.

Vendor claims may count distinct devices, requests or repeated events differently. A claim needs its original method and denominator before it can be compared with an observed scan rate.

Other published claims include engagement, resale, registration and revenue figures. Each needs its original baseline, denominator, period and counterfactual checked before being used to predict the effect of a code. The three questions below are the shortest form of the test, and they work in a meeting without a laptop.

What to ask about any scan figure somebody shows you

1What is the denominator?

- A relevant count of units, products or people is stated beside itYou may have a rate if numerator, denominator and period match; check how each was counted.
- Only a total is givenYou have a count. A count cannot be compared with anything, including with itself a year later.
- The denominator is a count of product linesYou have a rate per line rather than per unit, and the two differ by whatever the production run was.
SourceOriginal scan study, action and denominator to verifyChecked 28 November 2026

2What is the population, and is it the one you sell to?

- People buying the product, in the place they buy itIt may inform a similar setting if the action, selection method, category, period and denominator also match.
- Recruited participants, or people handed a device by the studyIt measures the study rather than the shop. Device friction was removed for them and it is not removed for your customer.
- Not statedNothing can be inferred from it in either direction, and a large number is no more informative than a small one.
SourceOriginal scan study, action and denominator to verifyChecked 28 November 2026

3What is the control, and what was the scan worth to the person doing it?

- Nothing was offered beyond product informationUse a rate from a relevant observed setting only after its population and denominator have been checked.
- Money, a discount or an entry to something changed handsThe result includes the effect of the offer; it cannot isolate the carrier without an appropriate comparison.
- There was no comparison group at allThere is no counterfactual, so nothing in the number can be attributed to the code rather than to everything else that was happening.
SourceOriginal scan study, action and denominator to verifyChecked 28 November 2026

These three questions cannot tell you whether a figure is true. They tell you whether it is a figure.

## What the traffic on a resolver can and cannot produce

If you print a code and stand something up to answer it, you get a log. The log is real, it is yours and it is worth having. It is also a much narrower instrument than it is usually sold as, and the boundary is structural rather than a gap that better tooling closes. What sits between the camera and the record is [a mechanism with several moving parts](https://activatedigital.ai/knowledge/passport/what-happens-when-you-scan), and each of them decides what the log gets to see.

### What it can produce

- A count of requests. A distinct-device estimate needs additional identifiers, a lawful basis and an explicit method; it is not inherent in a resolver log.
- A timestamp on every one of them.
- A possible coarse location inferred from network data, and a requested language if the client sends one; neither is guaranteed.
- The identifier itself, together with any batch or serial the address happens to carry.
- A possible device class from request headers, subject to their limits and the applicable privacy rules.
- Which printed variant was used, but only if you took the trouble to print distinct codes per channel.

### What it cannot produce

- **A denominator.** How many units are in circulation is not knowable from the resolver. Without that number there is no rate, only a count.
- **Any view of the people who did not scan.** They leave no trace at all, so no weighting corrects the bias, because the frame itself is unknown.
- **Purchase attribution.** A scan is not a sale, and nothing in the log turns it into one.
- **A clean count.** The same log holds bots, link previews generated by messaging apps, scans by your own staff, quality checks during production and repeat scans by one curious person. Some can be filtered with additional evidence, but the raw request alone cannot identify every human scan.
- **Reliable geography.** Address masking, relay services and carrier network translation degrade exactly the field that makes the log personal data in the first place.
Resolver traffic records requests from a self-selected set of clients. It is not a population sample and cannot by itself be projected to all buyers.

Where it earns its keep is narrow. A cluster of requests for one batch may prompt investigation, but the log alone cannot establish a defect or show that it was detected before returns would have done.

What a resolver can honestly produce is [requests, their timing and the identifiers requested](https://activatedigital.ai/activate-measure), which is different from whether anybody read the resulting page.

## Waiting for a scan is not notification

That limitation is critical in a recall: waiting for a consumer to scan is not the same thing as directly notifying an identifiable affected customer. [See the recall and DPP boundary.](https://activatedigital.ai/knowledge/guides/dpp-after-product-recall)

## What you are permitted to collect is a separate question again

Nothing above asks whether you may keep any of it. Legal conditions sit on top of those technical limits and depend on the product and data flow.

The first is ordinary. The destination and its data flows must be assessed under the applicable privacy rules; and a compliance carrier that quietly instruments its visitors is a decision somebody made rather than a default somebody inherited. Supervisory guidance on the technical scope of the communications privacy provision goes further than most people in this category expect: an identifier carried in the address itself can fall inside that provision through nothing more than client-side caching by the browser. The technical scope of that provision is not limited to personal data; other privacy duties may also apply.

A separate, product-specific constraint appears in wine labelling. In the one live European regime that already places mandatory product information behind a code, the electronic route is conditioned on the producer collecting or tracking no user data. The amended wine labelling provision states that no user data shall be collected or tracked for that electronic route. The Commission notice answers in question 35 that consent does not create an exception to that rule. This is not a consent problem to be engineered around. It is a condition on taking the electronic route at all.

The rule is easy to over-read. That regime is wine. It is not clothing, and the ecodesign framework carries no equivalent prohibition for textiles. Nothing we read extends the wine rule past the product category it was written for, and a textile seller who takes the paragraph above as a prohibition binding on them has taken it wrongly. What it demonstrates is narrower and more useful than a prohibition: that a European legislator, handed a compliance carrier, has already decided once that measuring the people who use it is not something the producer gets to do.

Whether anything of that shape reaches clothing is not established, and nothing we read decides it either way. How we handle a question we cannot resolve, and how it types an absence before writing it down, is set out in [how we know](https://activatedigital.ai/knowledge/evidence).

### Who sees what, and what should never be in there

There is a positive half to this and somebody has to decide it. The framework provides for the information in a passport to be available to different actors at different levels, and it leaves the naming of those actors and those levels to the product-specific act rather than settling it itself. No such act exists for textiles, so nobody has yet been told what a consumer sees, what a repairer sees, what a recycler sees or what an authority sees.

Before a textile-specific act sets access levels, design each view deliberately while complying with existing product, privacy and security duties. A printed carrier can lead to an access-controlled service; it does not make every passport field public.

What this means for a brand deciding who should see which attribute

You need

- A carrier on the product, its packaging or the documents travelling with it, connected to a persistent identifier
- A deliberate decision about what appears in a public view and what requires controlled access
You do not need yet

- Access levels for textiles. The framework leaves them to the product-specific act and no such act exists for textiles
- Any duty to show one thing to a repairer and another to a shopper
Worth preparing

- Hold the evidence behind each attribute separately from the value, so a value can be published without publishing the working
- Apply the framework’s personal-data conditions and access controls; avoid unnecessary personal data
- Decide what a repairer or a recycler is given on what they can act on rather than on what is convenient to expose
Still unknown

- Which actors and access rights a future textile-specific act will name
Source[Ecodesign for Sustainable Products Regulation (EU) 2024/1781, consolidated text](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02024R1781-20240628)Checked 28 November 2026

## The duty is to make information reachable, not to be read

Where a product-specific act makes a passport mandatory, the framework requires a [data carrier](https://activatedigital.ai/knowledge/passport/choosing-a-carrier-that-still-works) on the product, packaging or accompanying documentation as that act specifies, linked to a persistent identifier. These provisions set no consumer engagement target.

The framework's own answer to discovery points the same way. It provides for a publicly accessible portal allowing stakeholders to search and compare passport data. Stakeholders is doing the work in that sentence, and it is not a synonym for shoppers. The other audience this category talks about is the one at the far end of the garment's life, and [what a recycler can actually use](https://activatedigital.ai/knowledge/evidence/recyclers) turns out to be a separate question with an answer just as unflattering.

A passport programme can test whether the carrier resolves, whether the information is available to the right audience and whether it is accurate. Consumer engagement is a separate question that requires a defined population and measurement method.

## What would change this page

This is a reading of a thin evidence base, and it is built so that one publication can overturn it. If anybody publishes a scan count with the number of units placed on the market beside it, for a named product group over a named period, the finding here changes and the page changes with it. That is the intended behaviour rather than a risk being managed.

An earlier four-study comparison was withdrawn because the original actions, populations, periods and denominators were not reconciled. The page will add individual figures only after that source work is complete.

Several measures could help answer different operational questions, provided their methods and privacy basis are specified:

- Resolutions per unit placed on the market, with both numbers stated rather than the ratio alone.
- Total requests and, only where lawfully and reliably measured, a separately defined estimate of distinct clients.
- Time from placing a unit on the market to the first resolution against it.
- The proportion of well-formed identifiers that resolve to nothing, with the number of identifiers tested.
- Repeat requests per identifier over a defined period, without inferring a household from the requests.
A bare request total is a count, not a rate. It does not reveal how many products were in circulation or how many people saw the code.

Those five measures require separate observation and suitable denominators. A resolver total alone cannot supply them, and the examples discussed above do not establish them.

This page does not say consumers do not scan. It says the sources reviewed here do not establish a comparable consumer scan rate.

## What follows for a brand deciding whether to print a code

Nothing here argues against printing one. It argues against printing one for the reason usually given. Three reasons survive the evidence above and none of them is an engagement reason.

- **A duty to make information reachable requires the applicable carrier, identifiers, data and access requirements to work together.** The legal carrier requirement does not set a consumer-use target; any consumer-use measure needs its own method and privacy basis.
- **A scan can lead to a useful action.** A repair booking, warranty registration or return needs its own completion measure; a resolver request alone does not prove that the action happened.
- **Operational scanning can be measured separately.** Staff, till, warehouse and customs workflows have different purposes and denominators from voluntary consumer scans. Test each workflow on its own terms.
A business case based on projected consumer engagement needs an observed rate from a relevant setting. The examples reviewed here do not establish one transferable figure. If you need the identifier and the carrier themselves explained rather than argued about, [the identifier a code carries](https://activatedigital.ai/knowledge/fields/identifiers) and [what a scan actually reaches](https://activatedigital.ai/knowledge/passport) are the two places to start.

Whatever the scan will or will not tell you afterwards, the address it carries is worth getting right first. You can [build the code and read what it resolves to](https://activatedigital.ai/gs1-digital-link-generator) before anything is printed.

## Keep exploring

The question this one usually raises next.

- [Broader questionEvidence & suppliersHow we knowFour resolution states, five kinds of absence and why not found by us never becomes there is none.→](https://activatedigital.ai/knowledge/evidence)
Also worth reading

- [Another anglePassport technologyA passport, annotatedWhat a reader actually sees when a code resolves, row by row, with the empty rows left visible.→](https://activatedigital.ai/knowledge/passport)
- [CompareEvidence & suppliersWhat a recycler can actually useThe same question asked at the other end of the garment, with an answer that is just as unflattering to the category.→](https://activatedigital.ai/knowledge/evidence/recyclers)

## Related

- [The Denominator Problem: How to Measure Scans, Repairs, Recalls and Resale](https://activatedigital.ai/knowledge/guides/measurement-denominators-scans-repairs-recalls-resale): choose the correct denominator before reporting a scan rate

## Sources

- [Ecodesign for Sustainable Products Regulation (EU) 2024/1781, consolidated text](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02024R1781-20240628) EU lawArts. 9, 10, 14CELEX 02024R1781-20240628In forceRelevant provisions reviewed
Here for the conditional data-carrier requirement, the stakeholder search portal and the role of product-specific acts in setting information and access rights. Articles 9–14 and relevant Annex III categories were checked for this review; product-specific access remains to be set by the applicable delegated act.

- Cross-study scan-rate evidence remains unverified Field researchRelevant provisions reviewed
The earlier four-study comparison did not identify and reconcile each original publication, counted action, population, period and denominator. No combined range or consumer planning rate is asserted here. The primary sources must be identified before individual numeric results are restored.

- [Regulation (EU) 2021/2117, electronic labelling of wine and the rules governing that carrier](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32021R2117) EU lawIn forceEnacting Article 119(5) amendment and Commission notice checked
Declared for one claim and no more: that in at least one European regime already placing mandatory product information behind a code, the electronic route is conditioned on the producer collecting or tracking no user data. The enacting amendment to Article 119(5) of Regulation 1308/2013 was checked, together with the Commission notice’s answer to question 35. The rule is limited to that wine electronic-labelling route.

- [EDPB Guidelines 2/2023 on the technical scope of Article 5(3) of the ePrivacy Directive](https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-22023-technical-scope-art-53-eprivacy-directive_en) Institutional guidanceRelevant provisions reviewed
Two sentences and no more. It is here for the distinction the page turns on, that technically measurable and permitted to measure are different questions, and specifically for the finding that an identifier carried in an address can fall inside a communications privacy provision through client-side caching alone. Our own identifier minting decision is open and this page takes no position in it.

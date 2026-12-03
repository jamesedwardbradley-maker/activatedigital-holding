# The Denominator Problem: How to Measure Scans, Repairs, Recalls and Resale

Source: https://activatedigital.ai/knowledge/guides/measurement-denominators-scans-repairs-recalls-resale
Last verified: 3 December 2026
Summary: Measure scan, repair, recall and resale rates with the right eligible population, exposure rule and time window instead of dividing actions by the wrong total.

## In 60 seconds

A scan, repair, recall response or resale percentage is interpretable only when four things are explicit: **the numerator, the eligible denominator, what counts as exposure and the time window**. Different connected-product funnels need different denominators, so the total number of products made, codes printed or products in market is not a universal base.

- If you cannot state which units were eligible to produce the action, do not present the count as a rate. Scannability is not engagement.
- A resolver request is measurable but does not show how many people saw the code. Packs printed are not exposures.
- Recall measurement keeps four populations apart: affected, reachable, notified and completed-action.
- Two programmes can both report "**12%**" while one divides unique scans by exposures and the other divides all requests by products shipped.
- No industry standard currently mandates these denominator definitions. Credible benchmarks need comparable definitions and populations first.
The governing rule: if you cannot state which units were eligible to produce the observed action, do not present the action count as a rate. A code can be scannable without being seen. A product can exist without being repair-eligible in the observation window. A recalled unit can exist without its owner being reachable. Scannability is not engagement.

For scan evidence, [what a scan actually tells you](https://activatedigital.ai/knowledge/evidence/what-a-scan-tells-you) covers the channel evidence. This page covers the measurement contract underneath the percentage.

## Why the denominator changes the story

A numerator is usually easy to count. Systems record requests, transactions and events. The denominator is harder because it asks a counterfactual question: *how many units, people or opportunities could reasonably have produced this action?*

The [GS1-Conformant Resolver Standard](https://ref.gs1.org/standards/resolver/) shows how a resolver can receive requests against identifiers and return typed links. That creates a measurable service-boundary event. It does not tell you how many people saw the code, how many physical items were in use or whether the request came from a human rather than software.

[GS1 EPCIS](https://ref.gs1.org/standards/epcis/) gives systems a standard vocabulary for lifecycle events across what, when, where, why and how. That can improve event consistency. It does not guarantee that trading partners exchange every event, use the same permissions or share a denominator.

The same problem appears in public evidence. [SmartLabel's 2021 consumer research](https://smartlabel.org/wp-content/uploads/2022/10/Consumer-Research_2021-topline-prez-with-idis.pdf) reported stated use of SmartLabel and QR experiences, but stated survey behaviour is not an observed exposure-adjusted scan rate. A [Polytag and Ocado serialised-QR programme](https://www.gs1uk.org/sites/default/files/GS1UK-Polytag-Ocado-Case-study.pdf) reported participants and large numbers of coded packs, but coded or printed units are not the same thing as eligible exposures. Dividing one by the other would manufacture a benchmark the source does not support.

### Maturity today

| State | What is justified |
|---|---|
| **NOW** | Denominator discipline is directly applicable to scan, recall, repair and resale measurement. |
| **EMERGING** | Shared measurement contracts across connected-product programmes. |
| **POSSIBLE** | Industry benchmarks, but only if definitions, populations and observation windows become comparable. |
| **NOT_SUPPORTED** | Treating scannability as engagement or reporting observed actions as reliable rates when the eligible or exposed population is unknown. |

## A comparison matrix for four outcome families

The table below is **ActivateDigital measurement guidance**: a design framework for making different funnels explicit, not a claim that one industry standard currently mandates these denominator definitions.

| Outcome family | Numerator | Eligible denominator | Exposure definition | Key exclusions | Time window | Common wrong denominator |
|---|---|---|---|---|---|---|
| **Scan** | Valid scan/resolver requests under the declared counting rule | Units or people with a realistic opportunity to encounter a working carrier, if that population can be measured | Carrier was present and available to the eligible population; distinguish this from a mere unit being produced | Bots, repeat requests where uniqueness matters, test traffic, units never exposed | Fixed campaign, ownership or observation period | All units produced, all codes printed or all units shipped |
| **Repair** | Eligible products entering or completing the defined repair outcome | Products that were in scope for repair and observable during the period | Product was in use/in scope and the repair route was available under the programme definition | Products outside warranty/service scope where relevant, unavailable parts, unobserved external repair if the metric cannot capture it | Fixed age band or observation period | Entire installed base regardless of age, failure or service eligibility |
| **Recall response** | Recalled units for which the defined corrective action was completed | Units within the affected recall population, with a separate reachable/notified denominator where communication effectiveness is measured | Owner or responsible party was reachable/notified through the declared channel | Unaffected lots, units outside the recall scope, unreachable units when measuring notification response separately | Recall campaign period plus declared completion window | All products ever sold or all units in the product family |
| **Resale** | Eligible items listed, sold or transferred under the defined outcome | Items that were genuinely eligible and observable for the chosen resale opportunity | Item entered the resale route or was exposed to an eligible resale opportunity | Products outside programme scope, unobserved private resale, stock never offered | Fixed ownership or listing period | All products originally sold, regardless of resale eligibility or observation |

The matrix doesn't force all programmes into one denominator. It makes the differences impossible to hide.

## Scan rates: a server request is not an exposure denominator

A resolver request is measurable. It is also downstream of several events you may not observe: a unit was produced, the carrier remained present and readable, a person encountered it, chose to scan it and the device completed the request.

These are different metrics:

- working carriers as a share of eligible units;
- observed scans as a share of measurable exposures;
- unique scanners as a share of exposed people, where that population can legitimately be measured;
- downstream actions as a share of scans;
- downstream actions as a share of eligible units.
If exposure cannot be measured, report a **count** or a clearly bounded proxy rather than inventing a scan rate. Do not use packs printed as though every pack was seen by a consumer. Do not use total sales as though every buyer encountered the code.

For the evidence around real-world scan measurement and its limitations, use [What a scan actually tells you](https://activatedigital.ai/knowledge/evidence/what-a-scan-tells-you).

## Repair rates: start with products that could actually enter the repair funnel

A repair rate needs an eligibility rule before it needs a percentage.

The total installed base can be a poor denominator when products differ in age, failure opportunity, access to service, geography or programme eligibility. A young product that has had almost no opportunity to require repair should not automatically be treated as equivalent to an older product that has been in use throughout the window.

**ActivateDigital measurement guidance:** define the product population, the observation window and the event being counted. “Repair rate” might mean repair requests, repair starts, successful repairs or repairs that avoided replacement. Those are not interchangeable.

If the measurement depends on item-level repair history, the architecture question is separate: [what repair information can follow a product and help a repairer](https://activatedigital.ai/knowledge/evidence/repairers). This page does not redefine that operational evidence.

## Recall response: affected, reachable, notified and completed are different populations

Recall measurement is especially vulnerable to denominator collapse because several populations sit inside one another.

The [US FDA food traceability rule](https://www.fda.gov/food/food-safety-modernization-act-fsma/fsma-final-rule-requirements-additional-traceability-records-certain-foods) demonstrates a mature cross-actor pattern built around Critical Tracking Events, Key Data Elements and traceability lot codes. It is not an EU DPP analytics standard, but it shows why operational scope matters: the affected population is defined through traceable events and identifiers rather than through a vague product-family total.

For a recall programme, keep at least these populations separate:

**Affected population:** units, lots or serials actually inside the recall scope.

**Reachable population:** affected units for which a responsible person or channel can be reached, where that is measurable.

**Notified population:** affected/reachable units for which the required communication was actually sent or delivered under the chosen rule.

**Completed-action population:** affected units for which return, repair, disposal or another defined corrective action was completed.

A “recall response rate” calculated as completed actions divided by every product ever sold answers a different and usually much weaker question. The operational/legal handling of recalls belongs in [what happens to a DPP after a product recall](https://activatedigital.ai/knowledge/guides/dpp-after-product-recall).

## Resale rates: decide whether the opportunity is an item, listing or transaction

Resale can be measured at several stages, and the denominator has to match the stage.

A programme may care about items eligible for resale, items submitted, listings created, listings sold or completed ownership transfers. Dividing sales by all original product sales would mix products that never entered a resale opportunity with products that did.

The legal and product-scope question is also separate. Existing stock does not become subject to a DPP obligation merely because it is resold. See [the second-hand product boundary](https://activatedigital.ai/knowledge/regulation/second-hand). Identity can reduce operational friction in a resale flow without changing that legal scope. The adjacent architecture question is [how digital product identity can support a resale journey](https://activatedigital.ai/knowledge/guides/digital-product-identity-resale), which should stay separate from the denominator used to measure that journey.

**ActivateDigital measurement guidance:** pick the opportunity you are trying to improve, define which items could enter it and measure conversion between adjacent stages. Do not label platform activity as a market-wide resale rate when the platform observes only its own eligible population.

## A measurement contract before a percentage

For every reported rate, keep the same minimum record:

| Field | Required statement |
|---|---|
| Numerator | What event is being counted? |
| Denominator | Which units, people or opportunities were eligible to produce it? |
| Exposure | What had to happen before the event was possible? |
| Unit of analysis | Item, batch, user, order, listing, transaction or another declared unit? |
| Exclusions | What was removed from the population and why? |
| Time window | During which period could the outcome occur? |
| Deduplication | Are repeat events separate or collapsed? |
| Data coverage | Which channels or actors are not observed? |

**ActivateDigital measurement-governance rule:** if the eligible denominator cannot be stated, publish the observed count and its limits rather than a percentage that implies a population you do not have.

That rule also prevents invalid benchmark comparisons. Two programmes can both report “12%” while one divides unique scans by measurable exposures and the other divides all requests by products shipped. They are not measuring the same thing.

Agreeing the denominator is the part that makes the number mean anything, and it has to be agreed before the test runs rather than after. ActivateMeasurement is built around that order: it [sizes a test and states the smallest effect it could honestly detect](https://activatedigital.ai/activate-measure) before any budget is committed.

## What would change this answer

The framework should be revisited if high-quality industry standards establish shared denominator definitions for connected-product measurement, or if enough programmes publish comparable definitions and populations to support credible benchmarks.

Until then, common technical event formats are useful but insufficient. A resolver can log a request. EPCIS can structure an event. Neither defines the business denominator for you.

## Keep exploring

The questions this page usually raises next.

- [CompareNext questionHow to Test Whether Product Information Changes a Business OutcomeOnce the population underneath the percentage is controlled, the next question is causal: How to Test Whether Product Information Changes a Business Outcome.→](https://activatedigital.ai/knowledge/guides/testing-product-information-business-outcomes)

## Sources

**Sources as at 3 December 2026.**

- [GS1: GS1-Conformant Resolver Standard, 19 August 2026. Used to establish the measurable resolver-request boundary and its limits.](https://ref.gs1.org/standards/resolver/) Standards body
- [GS1: EPCIS and CBV Standard, release 2.0 ratified June 2022. Used for standard lifecycle-event dimensions; not treated as evidence of universal event sharing or causal attribution.](https://ref.gs1.org/standards/epcis/)
- [US FDA: FSMA Final Rule: Requirements for Additional Traceability Records for Certain Foods, 21 November 2022. Used as a bounded example of cross-actor traceability built around defined events, data elements and lot codes.](https://www.fda.gov/food/food-safety-modernization-act-fsma/fsma-final-rule-requirements-additional-traceability-records-certain-foods)
- [SmartLabel: Consumer Research 2021. Used to distinguish stated survey behaviour from an observed exposure-adjusted scan rate.](https://smartlabel.org/wp-content/uploads/2022/10/Consumer-Research_2021-topline-prez-with-idis.pdf)
- [GS1 UK / Polytag / Ocado: rewarding recycling with unique QR codes. Used to show why coded/printed units are not automatically an eligible exposure denominator.](https://www.gs1uk.org/sites/default/files/GS1UK-Polytag-Ocado-Case-study.pdf)

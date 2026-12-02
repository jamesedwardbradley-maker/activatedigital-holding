# How to Test Whether Product Information Changes a Business Outcome

Source: https://activatedigital.ai/knowledge/guides/testing-product-information-business-outcomes
Last verified: 4 September 2026
Summary: Test whether product information changes a business outcome with one treatment, a credible comparison, a pre-set outcome and a fixed measurement period.

## In 60 seconds

Test one defined information intervention against a credible counterfactual, choose the business outcome **before** you see the result, fix the eligible population and measurement period and report the sample and denominator alongside the effect. Randomise exposure where you can. Where you cannot, use a defensible quasi-experimental comparison and state what it cannot rule out.

- A randomised refrigerator energy-cost trial found product information can change search and purchase choices. It does not establish a general DPP conversion effect.
- The evaluation of France's repairability index found a later sales effect that was overall positive but not statistically significant, with differences by channel.
- A 2026 DPP-specific laboratory experiment found favourable environmental information increased willingness to pay. It does not establish field conversion, revenue or programme ROI.
- Pre-declare the outcome, numerator, denominator, window and analysis before seeing results.
- Not supported: a universal DPP ROI benchmark. The average DPP uplift is not an evidence-backed number.
That method can tell you whether a particular information change caused a measurable outcome in a particular setting. It cannot turn one result into a universal “DPP ROI” benchmark. The evidence base already contains controlled product-information studies, but their treatments, populations and outcomes differ too much to support a generic uplift claim. That is the correction behind [our ROI evidence page](https://activatedigital.ai/knowledge/guides/does-better-product-information-sell-more).

**ActivateDigital methodology guidance:** prefer the smallest credible causal test: one information intervention, one pre-declared outcome, one comparison and one fixed period.

## Why the generic ROI shortcut fails

“Better product information” is not a treatment. It can mean a different label, richer fit information, an environmental disclosure, a repairability score, an alert, a product passport interface or a dozen other changes. Those interventions can alter different decisions through different mechanisms.

A [randomised trial of refrigerator energy-cost information](https://www.nature.com/articles/s41560-022-01002-z) tested a specific information intervention in a real retailer setting and found that product information can change search and purchase choices. That establishes causal potential for that treatment. It does not establish a general DPP conversion effect.

The [Behavioural Insights Team work on France's repairability index](https://www.bi.team/publications/leveraging-behavioural-insights-to-design-and-test-the-repairability-index-in-france/) includes randomised design testing and a large quasi-experimental evaluation. The later sales effect was overall positive but **not statistically significant**, with differences by channel. A null or uncertain result is part of the evidence, not something to edit out on the way to a business case.

A 2026 [DPP-specific incentivised laboratory experiment](https://link.springer.com/article/10.1007/s10640-026-01107-z) found that education increased engagement and that engagement with favourable environmental information increased willingness to pay. The authors frame the work as insight for field testing. It does not establish field conversion, revenue, margin, repair, resale or programme ROI.

Other product-information field experiments reinforce the need for treatment specificity. Research on [fit information in online apparel retail](https://pubsonline.informs.org/doi/10.1287/msom.2017.0686) found measurable effects on outcomes including conversion, order value and returns in that setting. A [randomised returns intervention](https://pubsonline.informs.org/doi/10.1287/mksc.2022.0393) shows that returns can be measured causally with transaction data. Neither is evidence that a DPP produces the same result.

Do not ask “What is the ROI of product information?” until you can name **what changed, for whom, compared with what and which outcome should move**. The wider chain between information and a decision is owned by [what has to be true before a passport changes a decision](https://activatedigital.ai/knowledge/passport/what-changes-a-decision).

### Maturity today

| State | What is justified |
|---|---|
| **NOW** | Controlled and quasi-experimental product-information evidence exists, and established causal-testing methods can be applied now. |
| **EMERGING** | More intervention-specific DPP and product-information field experiments. |
| **POSSIBLE** | Cross-programme benchmark libraries, but only after interventions, populations and denominators become consistently comparable. |
| **NOT_SUPPORTED** | A universal DPP ROI benchmark or the assumption that one intervention-specific effect transfers across channels, categories or outcomes. |

## Step 1: define exactly what changes

The treatment should be specific enough that two people implementing the test would expose the same information.

“Add a DPP” is usually too broad. A passport may change the carrier, page layout, data fields, explanation, evidence, call to action and service flow at the same time. If the outcome moves, you will not know which part produced the effect.

A stronger treatment definition looks like this:

**Treatment:** on otherwise unchanged product pages, eligible visitors see an additional verified repairability explanation in a fixed position before purchase. **Control:** the same pages without that explanation.

The example is illustrative methodology, not a claim that repairability information will improve sales. It isolates the information exposure.

Before launch, write down:

- the exact content or data shown;
- where and when the user can encounter it;
- which products and users are eligible;
- what the control experience receives;
- any other concurrent changes that would contaminate attribution.
If you cannot state the treatment cleanly, you are not ready to interpret the result causally.

## Step 2: pre-specify one primary business outcome

Choose the outcome before looking at the data. Conversion, return rate, completed repair, recall response, resale listing or another observable event can all be legitimate, but they answer different questions.

Instrumentation makes many outcomes technically measurable. For example, [Google Analytics 4's Measurement Protocol](https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference) can receive server-side events with identifiers, timestamps and session context, while [GA4 ecommerce measurement](https://developers.google.com/analytics/devguides/collection/ga4/set-up-ecommerce) can record purchase transaction IDs, value and item data. Those capabilities help capture events. They do not establish that the information treatment caused them.

For the primary outcome, pre-declare:

| Decision | Example definition |
|---|---|
| Outcome | Completed purchase, completed repair or another observable event |
| Numerator | Number of eligible subjects with that outcome |
| Denominator | Eligible exposed subjects under the measurement contract |
| Window | The fixed period in which the outcome counts |
| Analysis | The comparison and statistical rule you will use before seeing results |

If you are using scans as an exposure or intermediate event, use our [scan evidence page](https://activatedigital.ai/knowledge/evidence/what-a-scan-tells-you) and the dedicated [denominator methodology](https://activatedigital.ai/knowledge/guides/measurement-denominators-scans-repairs-recalls-resale) before converting server requests into a rate.

## Step 3: create a comparison that can support causal language

A before-and-after chart is often useful operationally. On its own, it rarely tells you what would have happened without the information change.

**Randomised comparison is the cleanest option where it is feasible.** Eligible users, products, stores or other units are assigned to treatment and control in a way that makes the groups comparable by design. The refrigerator, fit-information and returns studies cited here show the pattern: the intervention is defined, a comparison exists and outcomes are observed against it.

**Quasi-experimental designs can be credible when randomisation is not possible.** Matching, difference-in-differences or other designs can construct a comparison from observed data, but the assumptions must be explicit. The repairability-index evaluation is useful because it does not pretend that every observed difference is a universal treatment effect.

Whatever design you choose, document threats that could move the outcome at the same time: seasonality, promotions, stock availability, channel changes, pricing, assortment, fulfilment and other relevant confounders.

Do not upgrade “we launched it and sales rose” into “it caused sales to rise” without a defensible counterfactual.

## Step 4: fix the population, exposure rule and period

A treatment effect without its population is hard to reuse and easy to exaggerate.

State who could have received the treatment, who actually qualified for analysis and how exposure was defined. Then fix the observation window. A one-session conversion outcome and a 90-day return outcome cannot be analysed as if they share the same clock.

At minimum, preserve:

- **eligible population**: who or what could enter the test;
- **exposure definition**: what counts as having received the information;
- **analysis population**: exclusions applied and why;
- **time window**: when outcomes count;
- **sample size and denominator**: visible alongside percentages;
- **unit of analysis**: visitor, product, order, item, store or another declared unit.
This is where many connected-product claims break. A server can count requests. A repair platform can count completed jobs. A recall team can count responses. None of those totals becomes a meaningful rate until the eligible denominator is defined. The detailed cross-funnel method is in [The Denominator Problem](https://activatedigital.ai/knowledge/guides/measurement-denominators-scans-repairs-recalls-resale).

## Step 5: interpret the result without making it bigger than the test

A well-designed experiment can support a local causal statement:

For this treatment, in this population, over this period, the measured outcome differed from the comparison by this amount under this design.

That is already useful. It does not need to become “product information increases conversion” or “DPP delivers X% ROI”.

Three disciplines matter after the analysis.

**Report null and negative findings.** The repairability-index evidence is a reminder that an expected positive effect may be statistically uncertain overall or vary by channel.

**Keep secondary outcomes secondary.** If you inspect many metrics after the fact, label them exploratory rather than pretending they were the original success criterion.

**Do not transfer the effect automatically.** A favourable environmental-information result in an incentivised lab experiment does not establish field conversion. Fit-information effects at one apparel retailer do not become sustainability-information effects. A returns nudge is not a product passport intervention.

This is the difference between building an evidence library and building a library of attractive numbers.

## What a credible test record should contain

A programme should be able to reconstruct the result without relying on the presentation deck.

| Field | Record |
|---|---|
| Intervention | Exact information change and delivery surface |
| Hypothesis | Direction and primary outcome declared before analysis |
| Design | Randomised, matched or other comparison method |
| Population | Eligibility and exclusions |
| Exposure | What counts as treatment receipt |
| Outcome | Exact event/metric definition |
| Denominator | Population used to calculate the rate |
| Period | Treatment and outcome windows |
| Result | Effect estimate with uncertainty where appropriate |
| Limitations | Confounding, missing data, external-validity limits |
| Decision | What the business will change, retain or test next |

**ActivateDigital methodology guidance:** if a future team cannot tell exactly what the treatment and denominator were, the result should not enter a benchmark library.

[ActivateMeasurement](https://activatedigital.ai/activate-measure) puts this into practice, so the test record exists before the result does rather than after it.

## What would change the evidence base

This page should change when materially better controlled field evidence appears, especially studies that test DPP-specific or comparable product-information interventions with clear populations, denominators and business outcomes.

More field studies would improve the evidence base. A universal benchmark would require something harder: comparable treatments, comparable outcomes and comparable denominator rules across programmes. Until then, “the average DPP uplift” is not an evidence-backed number.

## Keep exploring

The questions this page usually raises next.

- [CompareNext questionThe Denominator Problem: How to Measure Scans, Repairs, Recalls and Resale ProperlyOnce the treatment and outcome are fixed, the next measurement question is the population underneath the percentage: The Denominator Problem: How to Measure Scans, Repairs, Recalls and Resale Properly.→](https://activatedigital.ai/knowledge/guides/measurement-denominators-scans-repairs-recalls-resale)

## Sources

**Sources as at 4 September 2026.**

- [d'Adda, Gao & Tavoni / Nature Energy: randomised refrigerator energy-cost information trial, 7 April 2022. Used as controlled evidence that a specific product-information treatment can causally change search and purchase choices.](https://www.nature.com/articles/s41560-022-01002-z)
- [Behavioural Insights Team: repairability index design and evaluation. Used for randomised design testing and quasi-experimental sales evidence, including the overall non-statistically-significant result and channel heterogeneity.](https://www.bi.team/publications/leveraging-behavioural-insights-to-design-and-test-the-repairability-index-in-france/)
- [Dorner, Tucker, Zhang et al.: DPP green consumer information experiment, 19 August 2026. Used as DPP-specific experimental evidence with explicit laboratory and treatment limits.](https://link.springer.com/article/10.1007/s10640-026-01107-z)
- [Gallino & Moreno: The Value of Fit Information in Online Retail, 23 May 2018. Supporting context for measurable economic effects from a specific information intervention in a randomised field setting.](https://pubsonline.informs.org/doi/10.1287/msom.2017.0686)
- [INFORMS / Marketing Science: Smart Green Nudging, 8 August 2024. Used as evidence that returns outcomes can be tested causally with digital transaction data; not treated as a DPP effect.](https://pubsonline.informs.org/doi/10.1287/mksc.2022.0393)
- [Google Analytics 4: Measurement Protocol reference. Used for instrumentation capability, not causal proof.](https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference)
- [Google Analytics 4: Measure ecommerce. Used for transaction outcome instrumentation, not causal attribution.](https://developers.google.com/analytics/devguides/collection/ga4/set-up-ecommerce)

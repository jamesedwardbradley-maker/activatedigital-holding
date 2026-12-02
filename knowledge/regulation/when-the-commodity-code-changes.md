# What happens when the commodity code on your registration changes

Source: https://activatedigital.ai/knowledge/regulation/when-the-commodity-code-changes
Last verified: 18 October 2026
Summary: A commodity code is not a fact about your product. It is a position in a classification that a different Commission regulation rewrites every year, and that the World Customs Organization overhauls roughly every five. The passport registry stores one, checks it once and keeps the record for ten years. It says nothing about what happens when the code underneath it moves, and the EU has already answered that question once, in customs law, without a grace period.

## In 60 seconds

Nothing in the instrument says. That is the honest position, and it is a finding about the instrument rather than about our reading of it.

- Regulation (EU) 2026/1778 keeps registration data for ten years under Article 10(3). Article 19(2) requires it accurate, complete and up to date at all times.
- The Combined Nomenclature is published by 31 October each year and applies from 1 January following.
- The 2028 edition of the Harmonized System enters into force on **1 January 2028**, creating 428 new subheadings and deleting 172.
- Under the Union Customs Code, a nomenclature amendment ends a BTI decision on the date it applies. The six month extended use does not cover it.
- Not settled: the instrument has no re-check requirement and no transitional arrangement, and no guidance on a changed code was found.
[Commission Implementing Regulation (EU) 2026/1778](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202601778) stores the commodity code as registration data under Article 8(9)(b), and has the Commission confirm its validity against the permitted ranges for the product group at the moment of registration under Article 8(7)(d). Article 10(3) then keeps that registration data for ten years where Union law sets no specific period. Article 19(2) requires the information in the registry to be kept accurate, complete and up to date at all times.

What the instrument does not contain is any mention of the nomenclature, any requirement to re-check a stored code, any date on which a stored code stops being correct and any transitional arrangement. We looked for all four and found none.

So the duty is clear and the mechanism is absent. The code has to stay right, and nothing tells you when it stopped being right.

## Why this is not a small point

Two clocks make it a real problem rather than a theoretical one, and both are published.

**The annual clock.** The Combined Nomenclature is established under [Council Regulation (EEC) No 2658/87](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:31987R2658), whose Article 12 requires the Commission to adopt a complete version each year, published by 31 October and applying from 1 January following. The current instance is [Commission Implementing Regulation (EU) 2025/1926](https://eur-lex.europa.eu/eli/reg_impl/2025/1926/oj/eng), and point (2) of its Article 1 does not amend the annex. It replaces it in full from 1 January 2026.

**The five yearly clock.** The World Customs Organization revises the Harmonized System underneath the Combined Nomenclature on a longer cycle, and those are the years that hurt.

Eurostat publishes the arithmetic, and it is the most useful table in this subject. Against a Combined Nomenclature of around 9,500 eight digit codes, [Eurostat's own metadata](https://ec.europa.eu/eurostat/cache/metadata/en/ext_go_detail_sims.htm) records the changes year by year. In a quiet year the number is small: 18 changes across those roughly 9,500 codes in 2019, and 31 in 2018. In a revision year it is not: 1,260 changes in 2017, 1,725 in 2012, 1,956 in 2007 and 1,434 in 2002, each against a nomenclature of between about 9,400 and 10,400 codes at the time. On those counts, creations and deletions together in a revision year come to between roughly a seventh and a fifth of the number of codes in the nomenclature.

That series stops at 2020. We did not find a published count for any year since, including for the 2022 revision, and that is a gap in the published record rather than a claim that the changes were small.

The next revision is dated. The World Customs Organization has [accepted the 2028 edition of the Harmonized System](https://www.wcoomd.org/en/topics/nomenclature/instrument-and-tools/hs-nomenclature-2028-edition/amendments-effective-from-1-january-2028.aspx), entering into force on 1 January 2028, comprising 299 sets of amendments. Against a nomenclature of 5,852 subheadings it creates 428 new subheadings and deletes 172, before the Combined Nomenclature's own eight digit subdivisions multiply the effect.

Put the two together. A registration made now is kept for ten years. Ten years spans two Harmonized System revisions.

## The EU has answered this question before

The earlier answer is a worked precedent, and it is unforgiving.

Binding tariff information is the existing mechanism by which a trader gets an authoritative classification it can rely on. A decision is valid for three years under Article 33(3) of the [Union Customs Code](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:32013R0952). Article 34(1) then says when it stops:

A BTI decision shall cease to be valid before the end of the period referred to in Article 33(3) where it no longer conforms to the law, as a result of either of the following: (a) the adoption of an amendment to the nomenclatures referred to in points (a) and (b) of Article 56(2); (b) the adoption of measures referred to in Article 57(4); with effect from the date of application of such amendment or measures.

Article 34(9) provides a period of extended use, letting a holder keep using a decision for binding contracts for up to six months. Read which grounds it applies to. It opens with "Where point (b) of paragraph 1 or paragraphs 2, 7 or 8 apply". **Point (a), the nomenclature amendment, is not among them.**

The Commission states the same thing in its own words on its [page on the validity of BTI decisions](https://taxation-customs.ec.europa.eu/validity-period-bti-decisions_en), which lists a change in the Combined Nomenclature among the reasons a decision ceases to be valid and describes no grace period for it.

So the EU's settled answer, in the one place it has had to give one, is that a nomenclature amendment kills a stored classification outright, on the date the amendment applies. The six month cushion exists for other grounds and not for this one.

Two things follow, and only one of them is comfortable.

The customs regime at least **dates the failure**. It tells a holder exactly when reliance ends. The registry regulation has no equivalent, because it has no cessation rule at all. A stored code that has become wrong is registration data that is no longer accurate, which under Article 19(2) is a state you are already in breach of rather than a state you are given time to leave.

## Splits are the hard case

Not all changes behave the same way, and the difference decides whether this can be automated.

A **renumbering** maps one old code to one new code. A machine can do that.

A **merge** maps several old codes to one new code. A machine can do that too.

A **split** maps one old code to two or more new ones, and no table can choose between them for a particular product. Somebody has to look at the product.

Splits are not rare and they reach textiles. The World Customs Organization's own correlation tables for the 2028 edition contain textile entries in chapters 53, 56 and 63, and several are splits: hemp separated out under several headings, cotton buds separated by stick material, protective face masks given their own subheadings. Those are the shape of change that a registry storing one static code per product handles worst.

The correlation tables everybody will reach for are published by the World Customs Organization with an explicit statement that they **have no legal status** and are a guide only, published to facilitate implementation. So the mapping artefact is disclaimed by the body that produces it, and Eurostat's equivalent tables for the Combined Nomenclature are described in its metadata as maintained for statistical comparability over time. We did not find a Commission or Eurostat address for the current year to year table, or any statement of its legal status. National customs authorities publish their own. How we label a question we cannot resolve from the source in front of us is set out at [how we know](https://activatedigital.ai/knowledge/evidence).

## Where a wrong code actually bites

Three places, and they are not equally urgent.

**At the border.** ESPR Article 15(2) requires the registration identifier and the commodity code presented to customs to correspond to the data stored in the registry. That is the provision the mismatch runs into, and it is the half of the customs architecture that is not switched on yet, which is set out at [what actually happens to a passport at the EU border](https://activatedigital.ai/knowledge/regulation/customs-and-the-border).

**On the proof.** The commodity code is one of the five elements a proof of registration carries where relevant. A proof generated after the code moved carries the old value, and [what proof of registration proves](https://activatedigital.ai/knowledge/evidence/proof-of-registration) is narrower than most counterparties will assume in either direction.

**In scope.** A delegated act defines its product group by commodity code. A code that splits can move a product into or out of scope without anybody at the business touching anything, which is one more reason [what a delegated act decides](https://activatedigital.ai/knowledge/regulation/what-a-delegated-act-decides) is worth reading before an act arrives rather than after.

## What to do about it

The instrument gives no procedure, so what follows is practice rather than compliance.

- **Treat the commodity code as a maintained value, not a stored one.** It is the one field in a registration that a third party rewrites on a published schedule without telling you.
- **Put the annual nomenclature update on a review cycle.** It is published by 31 October each year and applies from 1 January. That is nine or ten weeks of warning, every year, for free.
- **Find out who owns the code in your business.** It is almost never the product team, and the registration is almost never made by whoever files the customs declaration. That gap is where this will fail.
- **Know which of your codes are in a split.** A renumbering is a data job. A split is a classification decision and it needs somebody who can make one.
- **Record when you last checked.** Article 10(1) has the registry log any modification, and [what the registry records about you](https://activatedigital.ai/knowledge/evidence/what-the-registry-records) makes that an attributable history. Your own record of when you verified a code is the only version you control.
- **Do not wait for guidance.** We found none, at the Commission or anywhere else, addressing what a business does when the commodity code on a registered passport changes. That is a statement about where we looked, and it is also a reason not to plan around guidance arriving.
The architecture all of this sits inside, and what the registry does and does not hold, is at [where your passport data actually lives](https://activatedigital.ai/knowledge/regulation/where-passport-data-lives). Whether any of it reaches your product group yet is kept on the [status record](https://activatedigital.ai/knowledge/status/textile-passport).

If you sell on Shopify, a passport can start from [the commodity code Shopify already holds](https://activatedigital.ai/shopify-digital-product-passport).

## Keep exploring

The question this one usually raises next.

- [CompareRules & scopeWhat actually happens to a passport at the EU borderThe provision that compares your stored code against your declaration, and why only half of it is switched on.→](https://activatedigital.ai/knowledge/regulation/customs-and-the-border)
Also worth reading

- [ComparePassport technologyWhere your passport data actually livesWhat the registry stores, what it checks and what it leaves entirely to you.→](https://activatedigital.ai/knowledge/regulation/where-passport-data-lives)
- [Another anglePassport informationCountry of originThe other field where a customs determination and a statement to a reader are answered by different authorities for different purposes.→](https://activatedigital.ai/knowledge/fields/country-of-origin)

## Sources

- [Commission Implementing Regulation (EU) 2026/1778 establishing the Digital Product Passport registry](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32026R1778) Delegated or implementing actRelevant provisions reviewed
Articles 3(e), 8(7)(d), 8(9)(b), 10(1), 10(3) and 19(2). The absence of any nomenclature provision was established by reading the enacting terms, not inferred.

- [Ecodesign for Sustainable Products Regulation (EU) 2024/1781, consolidated text](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02024R1781-20240628) EU lawRelevant provisions reviewed
Article 15(2), for the requirement that the declared code corresponds to registry data, and Article 8(a), for scope by commodity code.

- [Regulation (EU) No 952/2013 laying down the Union Customs Code](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32013R0952) EU lawRelevant provisions reviewed
The Union Customs Code. We quote Article 33(3) on the three year validity of a binding tariff decision and Article 34(1) on when a decision ceases to be valid, and use Article 34(9) to show that the six month extended use does not cover a change to the nomenclature. Articles 33 and 34 were read in full.

- [Combined Nomenclature, annual amending regulation to Annex I of (EEC) 2658/87](https://eur-lex.europa.eu/oj/direct-access.html) Reviewed in full
The Council Regulation that sets up the Combined Nomenclature. We use Article 12: each year the Commission adopts a complete new version, published by 31 October and applying from 1 January of the following year.

- [Commission Implementing Regulation (EU) 2025/1926 amending Annex I to Council Regulation (EEC) No 2658/87](https://eur-lex.europa.eu/eli/reg_impl/2025/1926/oj/eng) Delegated or implementing actRelevant provisions reviewed
The annual regulation that set the Combined Nomenclature for 2026, published 31 October 2025. We use Article 1, which replaces the whole annex from 1 January 2026 rather than amending it entry by entry. The version for 2027 is due by 31 October 2026.

- [External trade in goods, detailed data, reference metadata](https://ec.europa.eu/eurostat/cache/metadata/en/ext_go_detail_sims.htm) European CommissionRead in full
Eurostat's reference metadata for detailed EU trade statistics, last updated 6 October 2025. We use its statement that the Combined Nomenclature has around 9,500 eight digit codes, its year by year table of codes created and deleted from 2001 to 2020, and its note that Eurostat keeps conversion tables between versions so figures stay comparable over time. The table stops at 2020.

- [Harmonized System 2028 edition, amendments effective from 1 January 2028, and the correlation tables](https://www.wcoomd.org/en/topics/nomenclature/instrument-and-tools/hs-nomenclature-2028-edition/amendments-effective-from-1-january-2028.aspx) Standards bodyReviewed in full
The World Customs Organization's pages on the 2028 edition of the Harmonized System and its correlation tables. We use them for the entry into force on 1 January 2028, the 299 sets of amendments, the 428 subheadings created and 172 deleted out of 5,852, the textile splits in chapters 53, 56 and 63, and the statement that the correlation tables have no legal status.

- [Validity period of BTI decisions](https://taxation-customs.ec.europa.eu/validity-period-bti-decisions_en) European CommissionRelevant provisions reviewed
The Commission's page on binding tariff information, which now holds its text on how long a decision stays valid. We use it for its list of reasons a decision ceases to be valid, which starts with a change in the Combined Nomenclature, and for the fact that it describes no grace period for that case.

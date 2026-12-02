# Which Battery Passport Data Is Public, Restricted or Limited to Legitimate-Interest Users?

Source: https://activatedigital.ai/knowledge/digital-product-passport/batteries/access-rights
Last verified: 7 November 2026
Summary: Annex XIII of Regulation (EU) 2023/1542 splits the Battery Passport into four tiers, from public to regulators only. The Article 77(9) access act is pending.

## In 60 seconds

Battery Passport information has different legal audiences. Article 77 and Annex XIII of Regulation (EU) 2023/1542 establish the following structure: 1

- **Point 1:** publicly accessible model information, subject to the requirements applicable to that battery.
- **Point 2:** detailed model information. Article 77(2)(b) provides access for notified bodies, market-surveillance authorities and the Commission; Article 77(2)(c) also establishes a legitimate-interest route.
- **Point 3:** compliance test-report results for those specified regulatory and conformity-assessment actors.
See which EU Battery Passport data is public, restricted to specified regulatory actors or linked to legitimate-interest access, and what is still pending in 2026.

- **Point 1:** publicly accessible model information, subject to the requirements applicable to that battery.
- **Point 2:** detailed model information. Article 77(2)(b) provides access for notified bodies, market-surveillance authorities and the Commission; Article 77(2)(c) also establishes a legitimate-interest route.
- **Point 3:** compliance test-report results for those specified regulatory and conformity-assessment actors.
- **Point 4:** individual-battery performance, health, status and use information under the legitimate-interest route.
**Status checked 28 October 2026:** the Commission published the draft Article 77(9) restricted-access implementing regulation on **19 October 2026** for feedback until **16 November 2026**. It is **not adopted**. The Commission FAQ still uses earlier prospective language and should not be treated as the latest consultation status. The draft may inform preparation, but cannot itself grant enacted permissions or finalise field-use entitlements. See the [Commission consultation and draft (19 October 2026)](https://ec.europa.eu/info/law/better-regulation/have-your-say/initiatives/16473-Commission-Implementing-Regulation-on-access-rights-to-certain-parts-of-the-battery-passport_en). 6

A right to read does not itself authorise editing. The responsible operator must ensure accuracy, completeness and currency; another operator can act under written authorisation. Registry verification, a technical API role and legal permission to use a particular field are separate questions. 1

The practical task is to make the right information available to the right actor for the permitted purpose, while preserving control of its accuracy and updates.

The same passport can contain a public capacity rating, restricted dismantling instructions and an individual health observation. A single “public/private” switch cannot express that structure. Nor can a list of software roles determine who has a legal entitlement.

Use four separate decisions:

| Decision | Question to answer | Evidence or control needed |
|---|---|---|
| Information class | Which Annex XIII point and underlying requirement cover this information? | Legal clause, battery category, applicability and model/item scope |
| Actor and purpose | Who is asking, in what capacity and for which activity? | The applicable legal route and evidence supporting the claimed capacity or purpose |
| Entitlement and use | Which data may be read, downloaded, shared, published or reused? | Applicable law, including final Article 77(9) rules when adopted, and any other relevant restrictions |
| Technical enforcement | How does the service recognise the actor and enforce that entitlement? | Authentication and authorisation controls tested against the actual approved policy |

This separates a legal access decision from its implementation. It also keeps permission to read distinct from permission to introduce, modify or update information under Article 78(f). 1

## What is the Battery Passport and when does it apply?

From **18 February 2027**, each light means of transport (LMT) battery, each industrial battery with a capacity greater than 2 kWh and each electric-vehicle (EV) battery placed on the EU market or put into service must have an electronic battery passport. The obligation does not cover every battery category. 1

For the category tests, see [which batteries need a Battery Passport](https://activatedigital.ai/knowledge/digital-product-passport/batteries#which-batteries-need-a-battery-passport).

The passport combines information about the battery model with information specific to the individual battery, including information generated during use. That combination explains the differentiated audiences: a model specification and an individual service history answer different questions. 1

The passport is accessed through a QR code linked to a unique identifier. The QR code is the [data carrier](https://activatedigital.ai/knowledge/passport/choosing-a-carrier-that-still-works), not the passport itself. A GTIN is not automatically the complete unique identity of the individual battery or its passport. Article 77(3) governs the required identifier/carrier relationship. 1

## Why is not all Battery Passport information public?

The passport serves several jobs. A consumer needs the applicable product identity, technical characteristics and disposal information. A notified body or market-surveillance authority needs relevant compliance evidence. A repairer may need safe dismantling and component information. A purchaser or a party acting on the purchaser's behalf may need individual-battery information for a permitted energy-market purpose.

Article 77(2) therefore establishes three access routes across the four Annex XIII points: public access, the specified regulatory/conformity-assessment route and the legitimate-interest route. Article 78(b) requires access free of charge according to the relevant rights. Article 78(f) restricts rights to read and change information according to the applicable access framework. 1

A required passport field does not necessarily become visible to everyone scanning the code. Equally, restricted access does not make a required field optional. First establish whether the information must be provided for that battery, then apply its lawful audience and use conditions.

Good permissions support useful sharing. Keeping all information locked away would frustrate the public and downstream purposes; publishing the entire evidence store would ignore the distinctions the Regulation makes.

## How does the Battery Passport access model work?

The following matrix explains the adopted architecture. It is an editorial interpretation of the provisions read together, not a substitute for the legal text or a final service entitlement policy. 1

| Annex XIII information class | Statutory audience and route | What remains to be specified | Practical publication control | Who controls changes? |
|---|---|---|---|---|
| **1: public model information** | General public under Article 77(2)(a); other actors can also use the public view. | Field applicability, legal triggers and any separate information-use rules still matter. | Publish the applicable public information without exposing the entire supporting evidence repository. | The responsible operator or an operator acting under its written authorisation, subject to Article 78. Public visibility is not edit permission. |
| **2: detailed model information** | Notified bodies, market-surveillance authorities and Commission under Article 77(2)(b); qualifying persons under the legitimate-interest route in Article 77(2)(c). | Article 77(9) must specify legitimate-interest persons, accessible information and conditions for downloading, sharing, publication and reuse. | Separate the legal routes and restrict each view to its permitted information and purpose. | The responsible operator or authorised operator controls fact updates; a recipient's read entitlement does not itself authorise changes. |
| **3: compliance test-report results** | Notified bodies, market-surveillance authorities and Commission under Article 77(2)(b). | Article 77 does not put point 3 in its legitimate-interest route. Operational identity and permission checks still need implementation. | Maintain the specified regulatory/conformity-assessment view. | Operator-controlled maintenance under Articles 77(4) and 78(f), distinct from any authority's separate statutory powers. |
| **4: individual-battery information** | Persons qualifying under Article 77(2)(c), for the specified purposes. Article 77(2)(b) does not designate point 4 as that regulatory passport-access route. | Article 77(9) qualification, field scope and use conditions. | Bind dynamic records to the individual battery and apply purpose-aware permissions. | Responsible operator or authorised operator, with the Article 77(7) responsibility transfers where applicable. Supplying a service observation is not automatic editing authority. |

This is a passport-access map. It does not rule out a competent authority's separate investigative or information-gathering powers under other provisions or other applicable law.

**Read Article 77 with the Annex.** The heading of Annex XIII point 2 refers to legitimate-interest persons and the Commission. Article 77(2)(b) expressly routes notified bodies and market-surveillance authorities to points 2 and 3 as well. The table follows those provisions together. The October guidance reflects that wider stated audience for point 2, as explained below. 1 3

## What Battery Passport information is public?

Annex XIII point 1 combines directly listed information with requirements incorporated from other parts of the Batteries Regulation. Its public information includes the following, where the relevant requirement applies: 1

| Public information family | Examples and important distinctions |
|---|---|
| Manufacturer and battery identity | Manufacturer information, category, identifying characteristics, manufacturing place and month/year, weight and capacity. A registered company address and manufacturing location are distinct facts. |
| Materials | Battery chemistry, specified hazardous-substance information and critical raw materials above the relevant threshold under the applicable provisions. This public information does not make the detailed point 2 composition file universally accessible. |
| Sustainability and sourcing | Carbon-footprint information, the responsible-sourcing report and recycled-content information when the underlying Article 7, Article 52 or Article 8 requirements apply; share of renewable content. |
| Model performance and durability | Rated capacity, voltage and original power capability, expected lifetime and reference tests, relevant temperature limits, commercial-warranty period, efficiency, resistance and the cycle-life test C-rate. The capacity threshold for exhaustion is an EV-specific entry. |
| Conformity and end of life | Required markings, the EU declaration of conformity and specified waste-prevention and waste-management information. The public declaration is distinct from the restricted results of compliance test reports. |

“Where applicable” is consequential. Article 77(2) limits passport inclusion to what applies to the category or subcategory concerned. A requirement with a future application date does not become due merely because it appears in the public information class. A conditional requirement must be met when its condition is true. 1

Use [the 71-point applicability guide](https://activatedigital.ai/knowledge/digital-product-passport/batteries/71-data-points) for the detailed battery/category map. It owns that field-by-field question; access classification is a separate decision.

### What can a consumer see?

A consumer should be able to access the public information applicable to the covered battery. Scanning its QR code does not automatically open the backend evidence repository, compliance test results, detailed dismantling pack or full lifecycle telemetry. 1

A public fact and its supporting evidence can be different objects. A public rating may cite a controlled specification, while the complete report supporting conformity belongs to another class. Design the displayed value and any evidence link according to their respective legal requirements.

## What information is restricted under Annex XIII point 2?

Point 2 contains detailed model information outside the general-public tier: composition including cathode, anode and electrolyte materials; component part numbers and replacement-spares contacts; dismantling information; and safety measures. 1

The dismantling information is substantive. Annex XIII point 2(c) includes pack or system diagrams showing cell locations, disassembly sequences, fastening techniques, required tools, damage warnings and the cell count and layout. A generic chemistry description is not a substitute for that operational information.

### Regulatory actors

Article 77(2)(b) provides the route for notified bodies, market-surveillance authorities and the Commission to points 2 and 3. Point 2 is therefore also part of the specified regulatory and conformity-assessment architecture. 1

### Legitimate-interest actors

Article 77(2)(c) provides a route to points 2 and 4 for qualifying natural or legal persons and specified purposes. The same information class may therefore be available through different legal routes. It does not follow that every recipient receives the same dataset or permission to use it in the same way. 1

### What the 19 October v3.2 guidance shows

The checked PDF maps the four restricted model-information rows as follows. These are **guidance row numbers**, not four new legal grants. 3

| v3.2 row | Information | Legal reference |
|---|---|---|
| 46 | Detailed composition, including cathode, anode and electrolyte materials | Annex XIII 2(a) |
| 47 | Component part numbers and contact details for replacement-spares sources | Annex XIII 2(b) |
| 48 | Dismantling information | Annex XIII 2(c) |
| 49 | Safety measures | Annex XIII 2(d) |

On PDF pages 12–13, all four rows identify legitimate-interest persons, notified bodies, Member State authorities and the Commission in their restricted-access notation. Interpret the authority route using the named statutory actors in Article 77, not as a general grant to every Member State body. The notation does not determine the final legitimate-interest qualification or permitted reuse under Article 77(9). 1 3

The Commission's update notice describes expanded access markings. That is a change in the guidance's presentation; it does not itself amend the Regulation. Row numbering also changed between editions, so retain the version with every field mapping. 5

## What can notified bodies, market-surveillance authorities and the Commission see?

Within the Battery Passport access architecture, Article 77(2)(b) specifically routes these actors to Annex XIII points 2 and 3. 1

Point 2 contains the detailed model information described above.

Point 3 contains results of test reports proving compliance with the requirements of the Batteries Regulation. 1

That gives the specified regulatory/conformity actors a deeper view than the general public.

It should not be paraphrased as “regulators can see everything”. Article 77 creates defined passport access classes. Other powers may exist elsewhere in law, but those should not be invented or collapsed into this page's Battery Passport access matrix.

## What does “legitimate interest” mean in the Battery Passport?

A commercial interest in a battery does not automatically establish the Regulation's legitimate-interest entitlement.

Article 77(2) identifies two purpose routes. One concerns dismantling, safety and detailed composition essential to the activities of repairers, remanufacturers, second-life operators and recyclers. The other concerns information essential to a purchaser, or a party acting on the purchaser's behalf, for making an individual battery available to independent energy aggregators or energy-market participants. 1

Article 77(9) requires implementing rules to specify:

- Which persons qualify as having a legitimate interest.
- Which information in Annex XIII points 2 and 4 they may access.
- The extent and conditions of downloading, sharing, publishing and reusing it.
The statutory criteria include the information needed to assess status, residual value and capability for further use; the information needed to prepare for reuse or repurposing, repurpose, remanufacture or recycle a battery, or choose between those operations; and limiting commercially sensitive information to what is necessary. 1

Those criteria provide a useful basis for preparation. They do not justify inventing a final entitlement list. Record the claimant, activity, requested information and purpose separately so the service can apply the final rules accurately.

The Commission FAQ says the forthcoming act will not centrally prescribe or operate the detailed authentication mechanism. It notes that relevant national registers may help establish actor status. A register entry can be evidence to assess, rather than a universal credential for every restricted field. 6

## Can repairers, remanufacturers, second-life operators and recyclers access more information?

The Regulation expressly recognises these activities in its legitimate-interest architecture. It does not give every business using one of those labels unrestricted access to all point 2 and point 4 data, or automatic permission to republish it. Apply the legal purpose, the eventual qualification rules and the information needed for the task. 1

For a dismantling task, the relevant question is whether the actor qualifies for the necessary diagrams, sequence, tooling and safety information. For a second-life assessment, relevant condition and use information may be needed under the applicable route. Neither request should default to the entire data store.

Plan the evidence handoff as well as the access decision: identify the battery, retain the provenance of an accepted observation and identify who is responsible for the next record. [How product evidence travels downstream](https://activatedigital.ai/knowledge/evidence/how-product-evidence-travels-downstream) explains that practical handoff without creating additional legal access rights.

Where an Article 77(7) operation occurs, the new responsible operator must provide a new passport linked to the original passport or passports. The listed operations are preparation for reuse, preparation for repurposing, repurposing and remanufacturing. Ordinary maintenance or simple reuse should not be silently equated with those triggers. The existing second-life guide linked in this page's onward resources addresses that decision in detail. 1

## What individual-battery information is restricted?

Annex XIII point 4 concerns the individual battery, including: 1

- Values for the performance and durability parameters referred to in Article 10(1), at market placement and changes in status.
- State-of-health information pursuant to Article 14.
- Battery status: original, repurposed, reused, remanufactured or waste.
- Information arising from use, including charging/discharging cycles, negative events such as accidents and periodically recorded operating conditions and state of charge.
A model rating and an individual measurement can use the same unit without being the same fact. Keep the baseline, current observation, effective time and event history distinct. A model-level public page alone cannot represent that record adequately.

The October guidance treats individual fields according to category and technical applicability. For example, EV SOCE and the health parameters for LMT/stationary storage do not form one interchangeable universal field set. The individual use history develops as the battery is used. Do not publish an invented observation to fill a blank. 1 3

### Article 14 BMS access is a separate route

Article 14(2) already provides read-only access through the BMS to Annex VII parameter data for a person who has legally purchased the battery, including independent operators or waste-management operators, or a third party acting on that person's behalf. It specifies purposes concerning energy aggregation/market participation, residual value or further-use assessment and preparation for reuse, repurposing or remanufacturing. Intellectual-property rights must be respected and access is on a non-discriminatory basis. 1

Do not present the pending Article 77(9) passport instrument as cancelling that separate BMS provision. Conversely, BMS read access does not confer authority to edit the hosted passport or read every Annex XIII information class.

For observation sources, starting values and update events, use [where Battery Passport data comes from](https://activatedigital.ai/knowledge/digital-product-passport/batteries/data-origins#which-battery-passport-data-actually-comes-from-the-bms).

## Status update: 28 October 2026

The core access classes are adopted law. The Commission published its **draft** Article 77(9) implementing regulation on **19 October 2026**, with a consultation ending **16 November 2026**, but **no final adopted act** was identified in the checked record as of 28 October. The roadmap's Q4 adoption date remains indicative. Do not implement draft actor/purpose conditions as if already legally binding; keep them under release-date review. See the [Commission consultation and draft (19 October 2026)](https://ec.europa.eu/info/law/better-regulation/have-your-say/initiatives/16473-Commission-Implementing-Regulation-on-access-rights-to-certain-parts-of-the-battery-passport_en). 1 2 6

| Date or source | What it establishes | What it does not establish |
|---|---|---|
| 18 August 2026, Article 77(9) | The statutory deadline for the Commission's implementing rules | That final rules were adopted on that date |
| 19 October 2026, v3.2 guidance | The current checked preparation guidance and its access notations | New statutory actor entitlements |
| 28 October 2026, source check | Draft published 19 October, feedback open until 16 November; no final adopted instrument identified. [Commission consultation and draft (19 October 2026)](https://ec.europa.eu/info/law/better-regulation/have-your-say/initiatives/16473-Commission-Implementing-Regulation-on-access-rights-to-certain-parts-of-the-battery-passport_en). | A claim that the draft is binding, or that publication status will remain unchanged |
| Q4 2026, Commission roadmap | Indicative planned timing | Binding permissions or a final effective date |
| 18 February 2027, Article 77(1) | Passport application date for the covered batteries | An automatic extension because access detail remains pending |

The final act's citation, text and application provisions must be checked before replacing this dated position. Until then, keep entitlement policy configurable and preserve the field-level legal basis. Collecting and governing evidence can continue while implementation details develop.

For the wider preparation sequence, see [Battery Passport 2027 readiness](https://activatedigital.ai/knowledge/digital-product-passport/batteries/2027-readiness).

## Are detailed supply-chain or commercially sensitive data public?

A Battery Passport does not make the whole supply chain or evidence archive publicly readable. Article 77(9) requires the implementing rules to limit access and processing of commercially sensitive information to the necessary minimum under applicable Union law. 1

However, a company's own sensitivity label does not decide the statutory access class. Manufacturing information, including manufacturing location, is incorporated into the public model-information class through Annex XIII and Annex VI. A confidential production record may substantiate that public fact without making every other detail in the record public. 1

Apply the legal information class, its category and timing conditions, the recipient's route and the permitted purpose. Review the supporting document separately before making it downloadable. A public declaration of conformity, a restricted compliance result and an internal manufacturing worksheet are not interchangeable evidence objects.

Storage providers also have their own restriction: Article 78(d) prevents an authorised storage or processing operator from selling, reusing or processing passport data beyond what is necessary to provide the relevant service. Hosting the record is not a general commercial licence to its contents. 1

## Can competitors see Battery Passport data?

A competitor can read the public information like anyone else. Competition in the same market does not itself establish a right to restricted composition, dismantling or individual lifecycle data. 1

A business might also perform a qualifying downstream activity. Assess that actual capacity and purpose under the applicable rules, rather than treating “competitor” as either a universal entitlement or an automatic bar. Which information it may receive, and whether it may share or reuse it, must follow the legal route and final Article 77(9) rules.

This is why useful permissions need more than a customer account or business email address. A login establishes something about an identity; the entitlement decision asks what that actor is allowed to do with this information.

## What role does the EU DPP Registry play in Battery access?

The Commission announced the Registry as operational on 20 July 2026. Its framework is Implementing Regulation (EU) 2026/1778. It stores identifiers and registration information and supports discovery and enforcement functions; the detailed passport remains with the responsible operator or an authorised operator. Article 77(10) requires the battery's unique identifier to be uploaded to the Registry. 1 2 4 5 7

Three permissions must therefore be kept separate:

- Permission to perform a Registry operation as a verified or otherwise authorised actor.
- Entitlement to read particular information from the hosted passport.
- Authority to create or change that passport's facts.
A Registry account or proof of registration does not grant unrestricted access to hosted fields. The carrier directs a reader to the passport; it is neither the Registry nor an editor credential. The hosted service must apply the relevant Battery Passport access rights. 1 4

The current linked Economic Operator User Guide, cover v1.03 dated 16 September 2026, still documents a Battery registration limitation caused by the unfinished semantic catalogue/content. That documented limitation was rechecked on 28 October; it is not a report of a registration attempt. The presence of an operational Registry must not be presented as evidence that a particular battery has successfully registered. 9

For the full location and registration architecture, see [where passport data actually lives](https://activatedigital.ai/knowledge/regulation/where-passport-data-lives).

## What should Battery Passport implementation teams build now?

Separate the information model from the permission policy, then connect both to accountable operations.

### 1. Classify data at field or information-territory level

For each relevant field, retain the legal basis, battery category, model or individual scope, applicability and timing condition, access class, evidence source, owner and update trigger. The Commission guidance helps organise that work; it does not create 71 new legal obligations. 1 3

A useful record might say “model dismantling instructions; Annex XIII 2(c); engineering-controlled revision; regulatory and qualifying legitimate-interest routes”. That is more actionable than a blanket “private” flag.

### 2. Do not publish the backend evidence store

Expose the required information and the supporting material the recipient is entitled to see. A public value can rely on evidence that contains additional confidential content. Point 3's compliance test-report results have their own restricted class. 1

Check evidence links and downloadable exports as well as the visible page. Moving a file behind a restricted screen is ineffective if an unrestricted download discloses the same content. This is an implementation control, not a statement that one particular authentication technology is legally mandated.

### 3. Build explicit role and purpose controls

Distinguish public access, the specified regulatory/conformity-assessment route, legitimate-interest access and maintenance authority. Record the legal route behind each permission. 1

A service should be able to reject an otherwise authenticated request that lacks entitlement for the requested information. Test reads, downloads, changes and cross-operator isolation against the policy actually approved for the service. A convenient test role cannot create an additional legal actor class.

### 4. Keep legitimate-interest policy configurable

Store the version of the policy used for an access decision. When the final Article 77(9) instrument is published, check qualifying actors, information subsets, purposes and reuse conditions before updating permissions. An access rule should be changeable without rewriting the underlying battery measurements or evidence. 1

### Who may change a fact?

The operator placing the battery on the market must ensure passport information is accurate, complete and up to date under Article 77(4). It may authorise another operator in writing to act on its behalf. Delegating practical work does not transfer that underlying responsibility. Article 78(c), (d) and (f) separately govern storage/processing and rights to introduce, modify or update information. 1

| Actor | Practical contribution | Boundary for updates |
|---|---|---|
| Responsible operator | Ensures the passport fulfils its obligations and assigns accountable owners | Controls its own process and written authorisation, within the law |
| Authorised publisher or service operator | Creates, stores or updates information within its mandate | Needs the appropriate written authorisation and implemented permissions |
| Manufacturer, supplier or laboratory | Supplies specifications, declarations or test evidence | Issuing evidence alone does not grant editing authority over another operator's passport |
| BMS or service/lifecycle keeper | Supplies observations or records a relevant event | Data must enter an authorised update process with identity and provenance |
| Consumer or downstream recipient | Reads information under the applicable route and may report an issue | Reading or reporting an error does not confer an editor credential |

Record the approved value, its source, who accepted it, who performed the update and when it became effective. Article 77 does not prescribe these exact audit-field names; they are a practical way to make responsibility and integrity reviewable.

### 5. Govern dynamic lifecycle data separately

Keep an individual battery's observations and event history attached to its identity. Apply the update process to changes in performance, health and status without overwriting the baseline or silently substituting a model average. The Commission's dynamic-data clarification is discussed in the data-origins guide linked above. 1 6

Article 77(7) transfers responsibility after the specified preparation, repurposing or remanufacturing operations and provides for a new linked passport. When a battery becomes waste, responsibility transfers to the producer, appointed producer responsibility organisation or selected waste-management operator as specified. Article 77(8) provides that the passport ceases to exist after recycling. Those legal lifecycle events should be distinguished from a software version change. 1

### 6. Keep Registry integration separate from content permissions

Maintain separate evidence for local structural validation, permission/API tests, Registry workflow tests and production registration. None replaces the operator's assessment of actual legal obligations or the truth of the underlying data. Regulation (EU) 2026/1778 expressly distinguishes automated Registry checks from substantive compliance. 4

### What BatteryPass-Ready tests mean

BatteryPass-Ready/GEFEG is an industry technical test environment, separate from the Commission Registry. Its 16 October release introduces schema v2.0.1, selected profiles with access settings, an access-right editor and a “Main Service Provider” system role. It describes public reads without credentials, `401` for unverifiable credentials and `403` where permission is absent. These are test expectations, not enacted access entitlements. 8

Record the exact profile, schema and role configuration used. A local JSON pass checks structure; an external API/lifecycle result checks the tested service behaviour. Neither grants legal access or proves production registration. The test model's creation of a new DPP ID for certain updates must also be distinguished from Article 77(7)'s legal successor-passport triggers. 1 8

For the Commission workflow and its limits, use [the EU DPP Registry test-environment guide](https://activatedigital.ai/knowledge/regulation/registry-test-environment). That guide is about a separate test environment and should not be read as a BatteryPass-Ready role specification.

## What businesses should not assume

### “Everything in the Battery Passport will be public”

Incorrect. Article 77 and Annex XIII distinguish the audiences for public model information, detailed model information, compliance test results and individual-battery information. 1

### “Restricted means the data is optional”

Incorrect. Requirement, applicability and access are separate decisions. A restricted field can still be mandatory for the battery concerned. 1

### “Legitimate interest means any B2B customer can request everything”

Not established. The Regulation specifies purposes and requires further rules on qualifying persons, information scope and permitted use. 1

### “Repairers automatically get every restricted field”

Too broad. The actor, activity and necessary information matter. The dated status above does not establish a final universal repairer entitlement. 1 6

### “Regulators simply have access to every data point through Article 77”

Too broad. Article 77(2)(b) identifies points 2 and 3. Separate legal powers must be analysed separately. 1

### “The EU Registry contains the complete Battery Passport”

Incorrect. The Registry's indexing and registration layer is distinct from the detailed hosted passport. 4 7

### “A schema role or valid JSON file proves legal access”

Incorrect. Structure, authentication, authorisation and legal entitlement answer different questions. A test profile must be mapped to the applicable policy and tested in the real service before its behaviour can be claimed. 1 8

## Direct questions

### Is all Battery Passport data public?

No. Point 1 is public; points 2–4 have the distinct restricted routes explained in the access matrix. 1

### What can consumers see?

The applicable public information in Annex XIII point 1. The scan does not automatically grant access to restricted evidence, use data or editing functions. 1

### What can regulators see?

Article 77(2)(b) expressly provides the notified-body, market-surveillance and Commission route to points 2 and 3. Public information is also accessible; other powers require their own basis. 1

### What is legitimate-interest access?

A legal route to specified point 2 and point 4 information for the purposes in Article 77(2). The detailed qualifications and use conditions depend on the Article 77(9) instrument. 1

### Can recyclers access more information than the public?

The Regulation recognises recycling within its legitimate-interest purposes. The scope of a particular request must follow the applicable qualification, purpose and information-use rules; “recycler” is not an unrestricted credential. 1

### Can competitors see detailed composition and lifecycle data?

Competition alone gives no blanket entitlement. Public information remains public; any restricted request needs the relevant legal route. 1

### Are the Battery Passport access rules final?

The statutory classes are established. As checked on 28 October 2026, the 19 October access-rights implementing regulation remains **a draft open for feedback**, not a final adopted act. Recheck the [Commission consultation and draft (19 October 2026)](https://ec.europa.eu/info/law/better-regulation/have-your-say/initiatives/16473-Commission-Implementing-Regulation-on-access-rights-to-certain-parts-of-the-battery-passport_en) and the Official Journal before implementing new entitlements. 1 6

### Does permission to read allow a user to update the passport?

No. Maintenance authority is separately controlled. The responsible operator may act itself or give another operator written authorisation, within the Article 78 access framework. 1

## Related ActivateDigital resources

For a cross-category comparison, use [who can see what in a Digital Product Passport](https://activatedigital.ai/knowledge/passport/who-sees-what). Battery-specific rights must still be derived from the Batteries Regulation.

For the distinction between enacted law, official guidance and implementation still pending, see [how ActivateDigital determines regulatory status and uses sources](https://activatedigital.ai/knowledge/digital-product-passport/methodology).

For a practical product discussion, [review ActivateDigital's Battery Passport software](https://activatedigital.ai/battery-passport-software) with a representative battery, your source documents and the intended readers. Agree which information needs approval, who can update it and which permission behaviour must be demonstrated. A product description is not evidence that every production access route has already been verified. 10

## Also worth reading

**Specialist question:** What happens when a second-life operator creates the successor passport?

[What Happens to a Battery Passport After Reuse, Repurposing or Remanufacturing?](https://activatedigital.ai/knowledge/digital-product-passport/batteries/second-life)

## Keep exploring

The questions this page usually raises next.

- [Next questionEU battery passport 2027: the latest updates, and the BatteryPass-Ready v2.0 schema tested on public dataEU battery passport updates and BatteryPass-Ready v2.0 tested on public maker data.→](https://activatedigital.ai/knowledge/digital-product-passport/batteries/batterypass-ready-schema-test-2027)
- [Next questionWhere Do Battery Passport Data Points Actually Come From?Battery Passport data comes from multiple evidence families, not one database.→](https://activatedigital.ai/knowledge/digital-product-passport/batteries/data-origins)
- [Next questionHow Do You Prepare a Battery Passport for February 2027 While Rules Move?A dated September 2026 guide to Battery Passport readiness for 18 February 2027: what is fixed, what can be tested now and what…→](https://activatedigital.ai/knowledge/digital-product-passport/batteries/2027-readiness)

## Related

- [Digital Product Passport Regulatory Change Log](https://activatedigital.ai/knowledge/status/dpp-regulatory-change-log): recent material changes affecting this page

## Sources and legal basis

- [**Binding law:** Regulation (EU) 2023/1542, consolidated text dated 13 August 2026. Articles 14, 77 and 78; Annex VI Part A, Annex VII and Annex XIII.](https://eur-lex.europa.eu/eli/reg/2023/1542/2026-08-13/eng)
- [**Official indicative roadmap:** Commission Digital Product Passport page, checked 28 October 2026. Q4 2026 is indicative timing for the battery access act, not evidence of adoption.](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport_en) European Commission
- [**Official nonbinding guidance:** Digital Batteries Passport: data points by category, v3.2, 19 October 2026, especially pages 12–17. Cover and rows 46–49 checked against the downloaded PDF.](https://single-market-economy.ec.europa.eu/document/download/cd1e5e6c-4a4a-4b99-995a-49eb6916187e_en?filename=Digital+Batteries+Passport+-+data+point+by+category.pdf) Official guidance
- [**Binding Registry framework:** Commission Implementing Regulation (EU) 2026/1778, 16 July 2026. In particular Article 8 and recital 16; Registry procedures are distinct from passport-content entitlements and substantive compliance.](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:L_202601778) Delegated or implementing act
- [**Commission battery index:** Digital Product Passport for Batteries, checked 28 October 2026. Scope, decentralised architecture and the 19 October guidance update notice.](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/batteries_en) European Commission
- [**Official nonbinding clarification:** Commission Battery Passport FAQ, first edition, manuscript completed September 2026, checked 28 October 2026. Sections 1.4, 2, 6 and 8. FAQ statements are paraphrased and distinguished from enacted law.](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/eu-digital-product-passport-faq-batteries_en)
- [**Official operational description:** The DPP Registry, checked 28 October 2026. Registry scope and separate test environment.](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/dpp-registry_en) European Commission
- [**Industry technical source:** BatteryPass-Ready changelog, 16 October 2026. Schema v2.0.1, configurable profiles and API/lifecycle test behaviour. Non-government testing, not an EU legal access instrument.](https://batterypass-ready.gefeg.com/changelog)
- [**Official operational manual:** DPP Registry User Guide for Economic Operators, cover v1.03, last published 16 September 2026, sections 6.2.1, 6.2.2 and 8. Downloaded from the current resources index and checked 28 October 2026. The index's “V3” label does not replace the PDF's internal version.](https://single-market-economy.ec.europa.eu/document/download/a71b5d30-ed8b-4c27-809d-757cf5e6030f_en?filename=dpp_registry_user_guide_for_economic_operators.pdf)
[https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/resources-documentation_en](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/resources-documentation_en)

- **Product offer:** [ActivateDigital Battery Passport software](https://activatedigital.ai/battery-passport-software), public beta description checked 28 October 2026. No independent production-permission or compliance pass is inferred from that description.

# What proof of registration proves, and what a buyer will assume it proves

Source: https://activatedigital.ai/knowledge/evidence/proof-of-registration
Last verified: 18 October 2026
Summary: The registry can produce a sealed electronic document saying a named operator registered a named product at a named moment. The regulation says that document serves as evidence, including against third parties. A different provision says communication from the registry is not proof of compliance. Both sentences are correct, and the gap between them is where the next few years of procurement arguments will happen.

## In 60 seconds

Proof of registration proves that a registration happened. It proves the identity of the operator that made it, the moment it was made and, through a cryptographic hash, exactly which version of the passport was registered.

- Article 9(2) of Commission Implementing Regulation (EU) 2026/1778 requires five elements, including a hash of the passport version used to generate the proof.
- Article 9(4) makes the proof available for **90 calendar days** from generation. Ten years is the Article 10(3) deletion rule, not the life of the document.
- ESPR Article 13(5) says the registry's communication of a unique registration identifier shall not be deemed to be proof of compliance.
- As checked on 7 October 2026, Commission User Guide v1.03 says successful Battery DPP registration is not yet available.
- Under Article 15(4), where registration was prevented by registry unavailability, the Commission records the date and time for no less than five years.
It proves nothing about the product. Not that the fibre content is right, not that a claim is substantiated, not that anything complies with anything.

That distinction is not an interpretation we are offering. It is written into both instruments, in opposite directions, and reading them together is the whole of the subject.

## The document sits after a successful Registry event

Proof of registration is not the thing you submit to create a DPP registration. It is an artefact the Registry can generate **after** a DPP has been registered.

The operational sequence is: host the complete DPP outside the Registry, submit the Registry registration record, pass the applicable Registry checks, receive the Registry-generated unique registration identifier, then generate proof where needed.

The current submission journey is covered in [How to register a DPP in the EU Registry](https://activatedigital.ai/knowledge/regulation/how-to-register-a-dpp-eu-registry).

As checked on **7 October 2026**, Commission User Guide v1.03 says successful Battery DPP registration is not yet available because the Battery semantic content is still under development, so what follows is what proof means under the law, not a sign that a production Battery proof can already be generated from a successful registration today ([current Registry state](https://activatedigital.ai/knowledge/regulation/where-passport-data-lives#operational-state)).

Article 9(4)'s ninety-day period is the period for which the generated proof remains available in the Registry. It is not a ninety-day lifetime for the underlying DPP registration, and a new proof can be generated again where needed.

**"EU certified DPP"** and **"Registry-approved product"** are unsupported too: the proof evidences fulfilment of the Registry registration obligation for the identified DPP, not the substantive truth of the passport or the compliance of the product, and automated Registry checks are not product approval.

For the wider architecture see [where passport data lives](https://activatedigital.ai/knowledge/regulation/where-passport-data-lives).

## Where this proof sits among the other checks

Proof of registration is one of four things people call verification, and the other three prove different things. Article 8 of Commission Implementing Regulation (EU) 2026/1778 gives the Registry a defined set of automated checks; Article 9 gives the proof its narrow evidential job; Article 19 leaves the verified economic operator responsible for the accuracy and completeness of what it submits.

| Evidence | What it establishes |
|---|---|
| Registry proof of registration | That the registration obligation for that passport has been fulfilled |
| Source evidence | The basis for a particular product fact or claim |
| Conformity record | The applicable conformity-assessment procedure and its outcome |
| Market-surveillance record | An authority action or outcome, where one exists |

None of the four stands in for another. Three phrases in particular do not survive contact with the instruments: "EU certified DPP", "registration certificate proves compliance", and "Registry verified product data" without naming the check actually performed.

For the full model - Registry check, evidence, conformity assessment, market surveillance - see [who checks DPP information and what each check proves](https://activatedigital.ai/knowledge/evidence/who-checks-dpp-information).

## What the document actually contains

Article 9 of [Commission Implementing Regulation (EU) 2026/1778](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202601778) lets an [economic operator](https://activatedigital.ai/knowledge/regulation/who-carries-the-obligation), or a third party acting on its behalf, generate proof of registration at any time for one or more passports. It is a secure electronic document, downloadable from the registry through the interface or the API, and Article 9(2) sets a floor of five things it must carry.

The five elements Article 9(2) of the registry implementing regulation requires a proof of registration to carry, and the job each one does.

| What the proof carries | What that element does |
|---|---|
| The unique product identifier | Ties the document to a product rather than to a company |
| The commodity code, where relevant | Ties it to what was declared for customs purposes, which is [where the border check eventually compares them](https://activatedigital.ai/knowledge/regulation/customs-and-the-border) |
| The name and identity of the verified economic operator responsible for the registration | Names who is accountable, which is not always the party handing you the document |
| The date and time of the registration of the latest passport version, validated by a Commission electronic time stamp | Establishes when, on the Commission's clock rather than anybody else's |
| A hash of the version of the passport used to generate the proof | Ties it to one exact state of the data |

Article 9(3) requires the whole document to be guaranteed by a qualified electronic seal as provided for in Article 38 of [Regulation (EU) No 910/2014](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32014R0910), the same trust framework that sits behind the credential a business needs before it can register anything at all. That is a real cryptographic guarantee of origin and integrity, and it is the reason this document is worth more than a screenshot of a portal.

## The two sentences that look like they disagree

Article 9(2) says the proof "shall serve as evidence, including vis-à-vis third parties, that the registration obligation for that digital product passport has been fulfilled".

Article 13(5) of the [Ecodesign for Sustainable Products Regulation](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX%3A02024R1781-20240628) says that the registry's communication of a unique registration identifier "shall not be deemed to be proof of compliance with this Regulation or other Union law".

Nothing in the published coverage we read reconciles these. They reconcile easily: they are about two different questions.

- **The registration obligation was fulfilled.** True or false as a matter of record. The registry knows the answer. Article 9 hands you that answer in a sealed document.
- **The product complies.** True or false as a matter of substance. The registry does not know the answer and does not claim to.
Recital 16 of the implementing regulation makes the same separation from the other end, saying that verification of the substantive correctness of registered data "remains a task for the market surveillance authorities" and that the automated verifications "should not be deemed to constitute proof of compliance". What the registry checks at submission, and how narrow those five automated checks are, is set out at [where your passport data actually lives](https://activatedigital.ai/knowledge/regulation/where-passport-data-lives).

So a proof of registration is a strong document about a weak claim. That is not a criticism. A document that does one thing reliably is more useful than one that gestures at several.

## The hash is the part worth understanding

Of the five elements, the hash is the one a counterparty should care about, and it is the one nobody is explaining.

A hash of a passport version means the proof is tied to one exact state of the data. Change any value in the passport and the hash of the new version will not match the one in the document you handed over. That makes proof of registration a tamper evidence instrument rather than merely a receipt.

Two consequences follow, in opposite directions.

For the party receiving one, the useful question is not "do you have a proof of registration" but "does the passport I am looking at today still correspond to the version in this proof". A proof from March against a passport edited in July tells you something real: the record moved.

For the party issuing one, the same property is a discipline. Every correction changes the hash. A business that corrects a value has not invalidated its compliance, but it has invalidated the specific document a customer is holding, and nothing in the instrument requires anybody to tell that customer. Who stays responsible once a value is published, and what happens when one turns out to be wrong, is worked through at [who has to own this](https://activatedigital.ai/knowledge/evidence/owning-a-published-field).

## Ninety days, and what that does to a procurement file

Article 9(4) makes the proof available for 90 calendar days from the date it is generated, through the interface or API the operator chose, and it can be generated again.

That number gets misreported. At least one widely read explanation states that proof of registration is retained for ten years. Ten years is the Article 10(3) rule for deleting registration data where Union law sets no specific availability period. It is not the life of the document. Conflating the two overstates the shelf life of the artefact by a factor of about forty, and a buyer relying on it will file something that has quietly stopped being retrievable.

**Proof of registration is a document you generate on demand, not a certificate you obtain once and keep.** A procurement process that requests one at onboarding and files it has a document that ages twice over: it stops being retrievable from the registry after 90 days, and it stops describing the current passport the moment anybody edits a value.

The better arrangement, for both sides, is to ask for a fresh proof at the moment it matters rather than to hold an old one. That is a change to a supplier onboarding process rather than to a system.

## The other thing the registry can evidence

One provision that goes unmentioned everywhere protects you rather than your customer.

Article 15(3) lets the Commission suspend the registry's availability without prior notice where there is a malfunction, a cyber attack or a compelling urgent security need. Article 15(4) then says that where registration was prevented by temporary unavailability or malfunctioning, the Commission records the date and time and makes that information available on request, for no less than five years, to economic operators, value chain actors, competent national authorities and customs authorities.

That is a second, quieter evidence instrument. If a registration could not be made because the registry was down, there is an authoritative record of the outage and you are entitled to ask for it.

## Three phrases that do not survive contact with the instrument

The commercial risk in this subject is not that a business fails to obtain proof of registration. It is that somebody describes it wrongly, in writing, to a customer.

Three phrases in commercial use, and the provision that refuses each of them.

| The phrase | Why it fails |
|---|---|
| EU verified | The registry verified the operator's identity, not the product. Verified economic operator status is a check on a legal entity and establishes nothing about goods |
| Registry approved | Nothing is approved. Article 8(7) confirms structure, granularity, coherence, commodity code range and backup link validity. Confirmation is not approval |
| EU compliant | Recital 16 declines to make this claim and ESPR Article 13(5) declines to make it too. A business making it on the strength of a registration is making a claim the regulator specifically withheld |

Our own rule follows from this and applies to the businesses we work with as much as to anybody else: no product is described as registered or compliant on the strength of a registry record. The wider question of what a filled field can and cannot establish about a product is the subject of [what a passport field can and cannot prove](https://activatedigital.ai/knowledge/evidence/claims-and-substantiation).

## What to do with this

- **Generate one and look at it.** For anybody who can already register, the document is free and takes minutes. Reading the five elements settles most arguments about what it is.
- **Change the onboarding question.** Ask suppliers for a proof generated within a stated window rather than for a proof on file. The 90 days makes the second request meaningless.
- **Record the hash alongside the proof.** It is the element that lets you detect a changed record later, and it is worthless if nobody stores it.
- **Fix the language in your own templates now.** Supplier questionnaires, sales collateral and certification claims written this year will be quoted back at you for a decade.
- **Do not accept a proof as evidence of anything about the goods.** If a supplier offers one in answer to a question about composition or substantiation, the answer to the question has not been given.

## Keep exploring

The question this one usually raises next.

- [CompareEvidence & suppliersWhat a passport field can and cannot proveThe same distinction one level down, between a value somebody stated and a claim about a product.→](https://activatedigital.ai/knowledge/evidence/claims-and-substantiation)
Also worth reading

- [ComparePassport technologyWhat the registry records about youThe proof is what you can pull out. This is what the registry keeps, and who else can reach it.→](https://activatedigital.ai/knowledge/evidence/what-the-registry-records)
- [Another angleRules & scopeWhat a business has to be before it can register anythingThe verified operator status that appears on the face of every proof of registration, and what a legal entity has to buy to get it.→](https://activatedigital.ai/knowledge/regulation/enrolling-in-the-registry)

## Related

- [What Does a Verifiable Credential Actually Prove?](https://activatedigital.ai/knowledge/evidence/verifiable-credentials): what a machine-verifiable credential proves and what it does not

## Sources

The ten year misreport described above was found in current published coverage of the registry. It is described rather than linked, because the point is the error and not the publisher.

- [Commission Implementing Regulation (EU) 2026/1778 establishing the Digital Product Passport registry](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32026R1778) Delegated or implementing actRelevant provisions reviewed
Articles 8(7), 9, 10(3) and 15, plus recitals 16 and 17. Article 9(2) and recital 16 quoted from the enacting terms and the recitals respectively.

- [Ecodesign for Sustainable Products Regulation (EU) 2024/1781, consolidated text](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02024R1781-20240628) EU lawRelevant provisions reviewed
Article 13(5), quoted, for the statement that the registration identifier communication is not proof of compliance.

- [Regulation (EU) No 910/2014 on electronic identification and trust services (eIDAS)](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32014R0910) EU lawRelevant provisions read
The EU regulation on electronic identification and trust services. The registry regulation points to its Article 38 for the qualified electronic seal on every proof of registration, and its Article 35(2) gives a qualified seal a legal presumption that the data is intact and comes from the stated origin. We read its definitions and its provisions on electronic seals and time stamps (Articles 35 to 42), as amended in 2024.

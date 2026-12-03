# What happens to your passports when the business changes hands

Source: https://activatedigital.ai/knowledge/regulation/passport-transfer
Last verified: 28 November 2026
Summary: A registered passport can move to another verified operator that takes over the obligations attached to it, from a date the parties indicate. That single provision is doing a lot of work, because a product stays in use, in resale and in scope long after the company that placed it on the market has merged, sold the brand or stopped trading. What the instrument builds is an orderly hand-over. What it does not build is anything that happens automatically.

## In 60 seconds

Article 6a of [Commission Implementing Regulation (EU) 2026/1778](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202601778) says it in one sentence:

- The receiving party must already be a verified economic operator or verified value chain actor. What moves is the obligation, from the date indicated for the transfer.
- A share sale usually needs no transfer because the legal person is unchanged. An asset sale of a brand, range or division is where Article 6a does its work.
- Verification is capped at **three years** from the date of verification under Articles 4(4) and 5(4).
- Changing the hosting provider does not by itself transfer the operator’s responsibilities. Articles 8(7)(e) and 8(9)(c) qualify the backup-link check and service-provider reference with “where relevant”. Article 19 keeps responsibility for registered data with the operator when a third party registers on its behalf. A transfer of responsibility under Article 6a is a separate procedure.
- Not settled: who initiates a transfer, what happens if the transferor is dissolved first and whether an insolvency practitioner can act.
Registered digital product passports may be transferred to another verified economic operator or, where applicable, to a verified value chain actor that takes over the obligations from the previous actor in relation to those digital product passports from the date indicated for the transfer.

Three words in that sentence decide most of what follows. **May** means nothing happens on its own. **Verified** means the receiving party has to already hold registry status before it can receive anything. **Takes over the obligations** means what moves is not a file, it is a duty.

Recital 10 says what the mechanism is for: an operator or value chain actor that did not pass identity verification before the deadline, and organisational changes "such as merging, splitting or sale of all or parts of the actor, cessation of activities or other circumstances".

Article 6a provides a legal transfer mechanism for the stated organisational changes. Its text does not establish whether a Registry interface or API can support the practical steps.

## Why a product outlives the arrangement that made it

The framework already assumes the company stops. The [Ecodesign for Sustainable Products Regulation](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX%3A02024R1781-20240628) requires passport data to remain available for at least the expected lifetime of the product, and requires it to remain available including after an insolvency, a liquidation or a cessation of activity in the Union. The registry regulation adds a default deletion of registration data ten years after registration where Union law sets no specific period.

Put those next to the ordinary lifespan of a corporate arrangement. Brands are sold. Divisions are carved out. Licences lapse. Companies fail. Meanwhile the garment, the appliance or the component is still in somebody's hands, still repairable, still resalable and still within the period the law expects a record to answer for it.

The passport is an obligation with a longer half life than most of the entities that carry it. That is the idea underneath Article 6a, and why the provision belongs in a sale agreement rather than in an IT migration plan.

## Share sale, asset sale and the difference nobody states

Two transactions are routinely discussed as one.

**A share sale usually needs no transfer at all.** Registry status attaches to a legal entity. If the buyer acquires the shares in the company that holds the verified economic operator status, the legal person is unchanged, the registrations are unchanged and there is nothing to move. What does change is who controls that entity, and the practical questions are about the credential rather than the registrations: who holds the seal, who is named on the user profiles and whether the verification is close to expiry.

**An asset sale is where Article 6a does its work.** If a buyer acquires a brand, a range or a division without acquiring the legal entity, the registrations sit with a company that no longer places those goods on the market. Something has to move them, and Article 6a is the only mechanism the instrument provides.

Nothing found in current published coverage of this subject addresses that distinction.

Which entity occupies which role in the first place is prior to all of this and is not always the company that assumes it is, which is the subject of [who carries the obligation](https://activatedigital.ai/knowledge/regulation/who-carries-the-obligation).

## The transferee has to already be verified

Article 6a transfers to "another verified economic operator" or, where applicable, a verified value chain actor. Not to any company. To one that has already been through the identity verification in Article 4 or Article 5.

Verification is a prerequisite to check before a transfer. Articles 4(4) and 5(4) limit verification to three years, or the expiry of the underlying means if sooner. For legal persons, Article 4(2) provides electronic-seal and attestation routes under its stated conditions. Article 4(5) allows equivalent prior verification in an integrated Union system to be reused. Check the route available to the [incoming operator](https://activatedigital.ai/knowledge/regulation/enrolling-in-the-registry) before planning the transfer.

So the order is the reverse of the one people assume. The receiving actor must qualify as a verified economic operator or, where applicable, a verified value chain actor before the passports move. Doing it the other way round is not slow, it is impossible.

## What verification and lifecycle mean operationally

The transferee being "already verified" is now a concrete operational state rather than a future one. Organisation verification happens through the Commission's enrolment journey, covered in [How to enrol your organisation in the EU DPP Registry](https://activatedigital.ai/knowledge/regulation/enrolling-in-the-registry).

The registration lifecycle around a transfer - what is submitted, what the Registry checks and what identifier comes back - is covered in the [Registry registration lifecycle](https://activatedigital.ai/knowledge/regulation/how-to-register-a-dpp-eu-registry).

Neither changes what this page says about legal responsibility. An Article 6a transfer moves the stated obligations to the verified receiving actor from the indicated date. Changing a hosting provider does not do that, and Registry verification is not evidence that a product complies.

## Changing your provider is not a transfer

Two things get confused here: one is a legal event and the other is a supplier change.

A **transfer** under Article 6a moves the obligations from one operator to another. The responsible party changes.

Changing the [hosting provider](https://activatedigital.ai/knowledge/regulation/where-passport-data-lives#what-stays-with-you-and) does not by itself transfer the operator’s responsibilities. Articles 8(7)(e) and 8(9)(c) qualify the backup-link check and service-provider reference with “where relevant”. Article 19 keeps responsibility for registered data with the operator when a third party registers on its behalf. A transfer of responsibility under Article 6a is a separate procedure.

So a hosting migration is a data project with a registry record to update. A transfer is a change of who answers for the record. A vendor describing the first as the second is describing something that did not happen. What the framework permits a hosting provider to do with your data in the meantime, and who is checking them, is set out at [who is allowed to hold your passport data](https://activatedigital.ai/knowledge/passport/service-providers). What breaks when hosting fails rather than changes hands, and what to settle before signing, is worked through at [when the link dies](https://activatedigital.ai/knowledge/passport/when-the-link-dies).

## Transfer is not an ordinary field update

Transfer is also different from an ordinary field update. [See the four kinds of DPP update and who may perform them.](https://activatedigital.ai/knowledge/guides/who-can-update-a-dpp)

## The three hand-overs, side by side

Three ways responsibility can appear to change hands, and which of them Article 6a actually governs.

| The event | Does the responsible operator change? | What Article 6a does |
|---|---|---|
| Share sale of the entity holding the registrations | No. The legal person is unchanged | Nothing. There is no transfer to make. Check the credential and the user profiles instead |
| Asset sale of a brand, range or division | Yes | This is the mechanism. The transferee must be verified first, and the parties indicate a transfer date |
| Change of passport service provider | No | Nothing. Update the registration data. Responsibility does not move with the hosting |

## What the instrument does not say

Article 6a is one sentence, and it leaves a lot open. Each of these is a question we could not answer from the enacting terms.

- **Who initiates it, and what the transferee has to do to accept.** The instrument says passports may be transferred. It sets out no procedure and names no consent step.
- **What happens if the transferor is dissolved before transferring.** Article 6a assumes a transferor exists to act. Recital 10 contemplates cessation of activities without saying who acts once the entity is gone.
- **Whether an insolvency practitioner can act.** Nothing found by us addresses it. The instrument does not specify the office holder's role in initiating or accepting a transfer.
- **What happens to proofs of registration already issued.** A proof names the operator responsible at the time it was generated. Whether an old proof remains meaningful after a transfer is not addressed.
- **What happens to the ten year retention clock.** Article 10(3) runs the deletion period from registration. Whether a transfer restarts anything is not stated, and on the face of the text it does not.
- **What happens to the log history.** Article 14 keeps data modification logs for the duration of the registration. Whether a transferee inherits visibility of the transferor's edit history is not addressed. What the registry records and who can reach it is set out at [what the registry records about you](https://activatedigital.ai/knowledge/evidence/what-the-registry-records).
These are gaps in the published instrument as we read it, not oversights we have discovered. How we type a question that cannot yet be resolved is set out at [how we know](https://activatedigital.ai/knowledge/evidence).

## What to put in the agreement

These belong in a transaction rather than in a system.

- **Establish whether it is a share sale or an asset sale first.** Everything else follows from that answer and it is usually already settled by the time anybody asks about passports.
- Confirm the recipient’s qualifying verified status and its validity before planning the transfer. Use the verification route available to that recipient.
- **Name a transfer date.** Article 6a hangs the hand-over on the date indicated for it. Leaving it unstated leaves the obligations ambiguous at exactly the moment somebody would want them clear.
- **List what is moving.** Article 6a covers registered passports but does not prescribe the transaction schedule or interface. List the registrations affected and the indicated transfer date in the transaction records.
- **Agree who answers a correction after completion.** Article 19(2) requires a verified economic operator to keep Registry information accurate, complete and up to date. Article 6a says the receiving actor takes over the transferred obligations from the indicated date; document who will correct the affected registrations after that date. Where that duty sits in practice is worked through at [who has to own this](https://activatedigital.ai/knowledge/evidence/owning-a-published-field).
- **Ask where the data is hosted and what happens to that arrangement.** The registrations can move cleanly to a buyer who then discovers the passport content sits behind a contract that did not.
None of this is exotic. It is the same diligence a business already does for domain names, trade marks and product certifications, applied to an asset most legal teams do not yet know exists.

## Keep exploring

The question this one usually raises next.

- [Another anglePassport technologyWhen the link diesThe disorderly version of this problem, where nobody hands anything over and the record simply stops answering.→](https://activatedigital.ai/knowledge/passport/when-the-link-dies)
Also worth reading

- [CompareGetting startedWho carries the Digital Product Passport obligation?Which entity is the economic operator in the first place, which is the question a transfer assumes has been settled.→](https://activatedigital.ai/knowledge/regulation/who-carries-the-obligation)
- [ComparePassport technologyWhere your passport data actually livesWhat is actually moving when a registration transfers, and what stays exactly where it was.→](https://activatedigital.ai/knowledge/regulation/where-passport-data-lives)

## Related

- [Does Digital Product Identity Make Resale Easier?](https://activatedigital.ai/knowledge/guides/digital-product-identity-resale): resale/service transfer is distinct from legal passport transfer

## Sources

A note on the article number. Article 6a is unusual numbering for a freshly adopted implementing regulation, so it was checked. The Official Journal PDF, published 17 July 2026, carries twenty five articles numbered 1 to 6, then 6a, then 7 to 24, and Article 6a is headed Transfer of registered digital product passports.

- [Commission Implementing Regulation (EU) 2026/1778 establishing the Digital Product Passport registry](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32026R1778) Commission implementing regulationRelevant provisions reviewed
Article 6a quoted in full from the enacting terms, plus recital 10, Articles 4(4), 5(4), 8(9)(c), 10(3), 14(3) and 19. The gaps listed above were established by reading the enacting terms rather than inferred from a summary.

- [Ecodesign for Sustainable Products Regulation (EU) 2024/1781, consolidated text](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02024R1781-20240628) EU lawRelevant provisions reviewed
Two statements: that a passport must remain available for at least the expected lifetime of the product, and that availability must survive insolvency, liquidation or cessation of activity in the Union.

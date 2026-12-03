# What you can take with you when you leave a product passport provider

Source: https://activatedigital.ai/knowledge/passport/what-you-can-take-with-you
Last verified: 2 December 2026
Summary: Nobody sells a guide to leaving. Across the educational material surveyed for this page, eight resources touched what happens to your product data when you move away from the platform holding it, and not one of them was published by a vendor. That silence is structural rather than accidental, and it means the questions below have to be asked before you sign, because they cannot be researched afterwards.

## In 60 seconds

Four things can leave with you, and they leave under different conditions.

- The submitting operator is the controller of the data it submits. The evidence behind each value is where the loss happens: most systems export values, not provenance.
- The GS1-Conformant Resolver standard reserves operation to nobody and reached Release 1.2.1 in August 2026.
- The standard specifies no procedure for handing a resolver over, winding one down or retiring its addresses. Handover has to be in a contract.
- ESPR Article 10(4) requires a backup copy through a passport service provider. Establish who holds it and what happens to it on exit.
- A usable export has three properties: every value carries its source, every absence is typed and identifiers are intact.
**The values** are yours, and the framework behind passports makes the operator that submitted them the controller of them. Whether you can get them out in a usable state is a contractual question, not a legal one.

**The evidence behind the values** is the part most likely to be stranded, because most systems export what a field says and not what supports it.

**The identifier** stays with whoever the numbering scheme allocated it to, which is normally you. It is one of the few things in this chain a provider cannot hold hostage.

**The address the code points at** stays with whoever owns the domain. If that is your provider, every code you have already printed points at somebody else's property.

The last two are the ones printed onto goods, and they are the two nobody asks about.

## Why the market is quiet about this

Two reasons, and neither is sinister.

A vendor publishing a guide to leaving is publishing a document that only ever gets used against it. The absence is predictable.

More importantly, the questions here are boring at the moment they matter least. You ask them when you are buying, which is when everybody involved is optimistic, and you need the answers when you are leaving, which is usually when something has already gone wrong.

This category's own suppliers are not uniformly stable. We saw one vendor whose blog has been dormant since April 2025 and another whose flagship regulatory page still describes the framework as awaiting adoption in a year that has passed. A passport obligation is expected to outlive the product by years, and that is exactly the horizon over which a supplier gets acquired, changes direction or stops.

## The four layers, and who holds each one

| What | Who holds it | What happens if you leave |
|---|---|---|
| The values in your product records | You, as the party that submitted them. The framework makes the submitting operator the controller of the data it submits. | Recoverable in principle. Whether the export is usable is a contract question. |
| The evidence behind each value | Usually the provider's system, if it is modelled at all | This is where the loss happens. Most systems export values, not provenance. |
| The product identifier | Whoever the numbering scheme allocated the prefix to, which is normally your company | Stays with you. Not a lock-in point. |
| The address printed on goods, and the service that answers it | Whoever owns the domain and operates the resolver | Cannot be changed on goods already in circulation. |

Two constraints sit on top of that table and both work in your favour.

The framework restricts what a passport service provider may do with your data, barring it from reselling or reusing the data beyond providing the service without your explicit consent. And where a third party registers on your behalf, the operator remains fully responsible, which is a burden rather than a benefit but does confirm whose data it is. What the framework requires of the company holding your data is on [who is allowed to hold your passport data](https://activatedigital.ai/knowledge/passport/service-providers).

## The identity layer is not a moat, and that is worth knowing before you negotiate

The GS1-Conformant Resolver standard we read does not restrict operation of a conformant resolver to GS1 or to its member organisations. Conformance consists of a set of technical criteria plus a self-asserted description file published at a well known location on the service itself. Nothing in the text read states a fee, a licence or a mandatory approval step.

Running the service that answers your codes is not a privileged capability that a vendor holds and you cannot. It is a small, well specified service with a published conformance description, and the standard leaves continuity, retirement and handover entirely to whoever operates it.

The standard specifies no procedure for handing a resolver over, winding one down or retiring the addresses it used to answer, so handover has to be in a contract or it doesn't exist: [when the link dies](https://activatedigital.ai/knowledge/passport/when-the-link-dies) sets out what the standard leaves open.

## The five questions to ask before signing

Each of these has a checkable answer and each of them gets harder to ask later.

**Who owns the domain the printed codes resolve to?** If the answer is the provider, you are printing their address onto your goods for the life of those goods. If it is yours, the resolver becomes a supplier you can replace rather than a dependency you cannot.

**What does an export actually contain?** Ask for a sample export of a real record, not a description of one. You are looking for whether each value carries the document it came from, who declared it, when and what state it was in. An export of values alone hands you a spreadsheet you cannot defend.

**Is there a difference between an audit log and a provenance record?** Several systems in this category log edits. An edit log tells you who changed a field. A provenance record tells you what the value rests on. They are not the same object and only one of them survives a question from a regulator or a buyer.

**What happens to registrations made on your behalf?** If the provider registered anything for you, establish what transfers and what has to be redone. The operator remains responsible either way, so the exposure is yours whoever does the keystrokes.

**What is the notice period, and what happens during it?** Specifically whether the resolver keeps answering while you migrate. Codes on goods do not stop existing because a contract ended.

## The switching-cost checklist

Those five are about the record. The commercial question underneath them is what it would cost you to leave, and that is a different list. Work down it before you sign, because every line gets more expensive to ask later.

| What to establish | Why it decides the cost of leaving |
|---|---|
| **Domain and URL control** | Codes printed on goods resolve to a domain for the life of those goods. If it is the provider's, migrating means reprinting. |
| **Identifier namespace** | ESPR requires a persistent unique identifier and open, machine-readable data. A namespace you control is portable; one issued inside a provider's system may not be. |
| **Schema export** | Whether you can get the structure out, not only the values. A spreadsheet of values with no schema is a migration you have to redesign. |
| **Event history** | Whether the timeline of what changed and when comes with you, or only the current state. |
| **Key custody** | Who holds the signing keys, and whether anything you have published stays verifiable after you leave. |
| **Backups and the statutory copy** | ESPR Article 10(4) requires a backup copy through a passport service provider. Establish who holds it and what happens to it on exit. |
| **SLA exit terms** | What the provider is contractually obliged to do during a migration, and for how long. |
| **A migration test** | Whether you have ever actually done a restore from an export. Until you have, the export is a claim. |

Four more sit at the integration layer, and they are the ones most often discovered late: whether your identity crosswalk between ERP, PIM, commerce and the passport can be exported; whether the source mappings behind each published field come with it; whether the publication history is portable; and whether the connectors have checkpoints you could resume from rather than restart.

None of this is a reason not to buy. A shared resolver is cheap and the GS1-Conformant Resolver Standard reached Release 1.2.1 in August 2026, so the mechanism is standardised rather than proprietary. Lock-in in this market is rarely in the software. It is in the domain, the namespace and the history.

## What a usable export looks like

Three properties, and a file that has all three is portable whatever format it is in.

**Every value carries its source.** Not a footnote. A per-value link to the document, the declaration or the party the value came from, with a date.

**Every absence is typed.** A blank cell tells you nothing. A field recorded as not applicable, not established or not yet asked for tells you what to do next, and the difference between those states is most of what an export is worth.

**Identifiers are intact and unmangled.** Product numbers survive a spreadsheet only if nobody let the spreadsheet decide they were numbers.

If an export has those three, you can rebuild elsewhere. If it has none, you are not migrating, you are starting again with a head start on the typing. The failure this is insurance against is described on [when the link dies](https://activatedigital.ai/knowledge/passport/when-the-link-dies).

Make the exit test part of your buying decision, not a negotiation after the contract ends. [Use the DPP software pilot scorecard](https://activatedigital.ai/knowledge/guides/choose-digital-product-passport-software#pilot-scorecard) and ask the provider to export a real pilot record before you accept its portability claim.

## What this page does not do

It does not compare providers, name any of them or score anything. It is a list of questions and a description of where the layers sit. A version that ranked suppliers would be a different and much less useful document, the sort of thing a supplier writes about its competitors.

It does not claim any provider behaves badly. The silence described at the top is a structural feature of the category, not an accusation about anybody in it.

It does not tell you a resolver is easy to run. It says the standard reserves it to nobody and specifies what conformance consists of. Whether you should run one is a separate decision about what you want to be responsible for in five years.

## What would change this page

A conformance or licensing condition appearing in a later release of the resolver standard that reserved operation to a class of operator. That would change the negotiating position described above.

Any provider in this category publishing an exit and export specification. We had found none when we last checked, and one would be a genuine signal about that provider.

## Keep exploring

The question this one usually raises next.

- [ComparePassport technologyWho is allowed to hold your passport data, and what they may do with itThe framework's restrictions on a service provider, and the four words that let you agree otherwise.→](https://activatedigital.ai/knowledge/passport/service-providers)
Also worth reading

- [ComparePassport technologyWhen the link diesWhat happens to codes in circulation when the party answering them stops, and what a contract has to close.→](https://activatedigital.ai/knowledge/passport/when-the-link-dies)
- [ComparePassport technologyWhat actually happens when somebody scans the codeThe four separable layers, and five questions to put to whoever answers your codes.→](https://activatedigital.ai/knowledge/passport/what-happens-when-you-scan)

## Sources

- [Ecodesign for Sustainable Products Regulation (EU) 2024/1781, consolidated text](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02024R1781-20240628) EU lawCELEX 02024R1781-20240628In forceIn force
Used for two claims: that a passport service provider is restricted from reselling or reusing the data beyond providing the service without explicit consent, and that a backup copy is provided for against cessation of activity.

- Implementing Regulation (EU) 2026/1778, the passport registry In force
Used for two provisions, described by function rather than by number because we have not checked the internal numbering against the Official Journal: that the operator remains fully responsible where a third party registers on its behalf, and that the operator is the controller of the data it submits.

- The GS1-Conformant Resolver standard, read at the GS1 reference site Standard
Read for what conformance consists of and, as an absence, for the fact that the text read states no fee, licence or approval requirement and reserves operation to no class of operator.

- Exit and portability material across sixteen organisations' educational estates, surveyed 27 August 2026 Field research
Cited for one measurement: eight resources across six organisations touched the subject and none was published by a vendor. The survey read a sample rather than the whole corpus, and the figure is a count of resources observed rather than a claim about everything published.

Sources as at 2 December 2026.

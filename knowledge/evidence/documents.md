# Certificates, declarations and test reports, and what each is worth

Source: https://activatedigital.ai/knowledge/evidence/documents
Last verified: 18 October 2026
Summary: A folder of PDFs becomes an evidence base only once somebody has said what each document establishes. The two documents most often confused make the point. The one that carries an expiry date proves nothing about your goods, and the one that proves something about your goods carries no expiry field at all.

## In 60 seconds

Every document in a compliance folder was produced by one of three acts. Somebody measured something. Somebody certified something against a scheme. Or somebody asserted something. The three are worth different amounts and most folders are dominated by the third.

- Two of the six schemes read print on the scope certificate itself that it provides no proof any goods delivered by its holder are certified.
- A scope certificate runs a one year term. A transaction certificate, the one about goods, carries no expiry field at all.
- **4 of 10** rows in the document weight table rest on an instrument read at its own text.
- Of the six schemes read, not one operates automatic invalidation propagation. Nothing downstream is told automatically when a certificate stops being good.
- A supplier declaration does not become independent certification because it is cryptographically signed.
The piles behave differently under pressure. A measurement can be wrong about your goods but it is about goods. A certification is about a scheme, a scope and a period. It says nothing outside those three. An assertion is worth what the party making it is worth, which is sometimes a great deal. It does not become a measurement by being filed next to one.

A folder is documents. A passport is data: named values, reached through an identifier, that a system can read without a person opening anything. Nothing inside a folder converts one into the other, and most of this page is about what survives that crossing.

## The two certificates that get confused, and the asymmetry between them

A scope certificate says that a site holds a certification for named product categories, across a period. A transaction certificate says that a stated volume of certified material moved between certified parties on a stated shipment. People treat the first as the important one because it looks like a credential and has a date on it. The second is the one about goods.

Two of the six schemes whose published rules we read print materially the same disclaimer on the face of the scope certificate itself: that it provides no proof that any goods delivered by its holder are certified. Two independent scheme owners, writing their own rules, put that sentence on the document rather than in a manual nobody opens. The proof of the goods is the transaction certificate, and the schemes say so themselves.

Now put the clocks beside the disclaimers. A scope certificate runs a one year term, so it announces its own end and any calendar can watch it. A transaction certificate carries no expiry field at all, because it records a shipment that has already happened. The document that expires proves nothing about the goods. The document that proves something about the goods never expires and gives a calendar nothing to watch.

What that does to an expiry process

Every expiry process we have seen described watches the first document and cannot see the second. It will tell you accurately that a site certification lapsed, which is a fact about a site. It will never tell you that the shipment behind a published recycled content value was covered by a transaction certificate for a smaller volume than you sold, which is a fact about your goods.

One more limit governs both documents. The chain of custody standard's own published abstract states that a chain of custody document is not, on its own, able to support claims about an organisation's materials or products. We read the abstract and not the standard, which is behind a purchase, so that single sentence is all this page takes from it. Where this bites hardest on a real field, and what a volume reconciliation does and does not let you say, is on [recycled content](https://activatedigital.ai/knowledge/fields/recycled-content).

### What the paper does not carry with it

A certification proves what it certifies and nothing adjacent. That single sentence, applied honestly, would prevent most of the trouble people get into with a full folder, and it is harder to apply than it sounds because the adjacent thing is usually the thing you wanted.

Three omissions recur. The document rarely names the items it covers, so the scope is supplied by whoever files it. It rarely says at what [granularity](https://activatedigital.ai/knowledge/guides/granularity) it was produced, so a batch result is read as a product fact. And it usually carries no relationship to the claim it is being asked to support, so the comparison that decides everything happens in somebody's head and is never written down.

The granularity omission is the expensive one. Evidence is produced at batch or lot level because that is how goods are made, and claims are made at item or model level because that is how goods are sold. The join between the two is lossy in the direction that matters, and no document in the tables below carries the aggregation rule that would make it safe. What that means for a passport, which has to pick a level and stay on it, is set out on [what a passport field can prove](https://activatedigital.ai/knowledge/evidence/claims-and-substantiation).

**Scope mismatch is an evidence failure, even when the document is genuine.**

A value should not be promoted into a narrower product scope than the document establishes. The acceptance test is: does this document establish this assertion for this model, version, heat, batch, lot, item, site or time period?

The steel case makes the failure visible. A historical mill certificate in the accepted research contains two heats, 38191K and 38190K, while the header carries delivery totals of 761 pieces and 148,656 lb. Those totals can remain valid at the document or delivery scope without being safely assignable to either heat. The same certificate also carries separately scoped heat-analysis and product/sample-analysis rows. A parser that reads every visible number correctly can still create false product data if it flattens those scopes. The steel-specific interpretation belongs in [the mill-certificate evidence guide](https://activatedigital.ai/knowledge/digital-product-passport/iron-steel/mill-test-certificate-evidence).

Aluminium exposes the same rule from the other direction. Alloy registration records and producer technical sheets can establish a designation, nominal composition limits or typical specification properties. The accepted Speira example then shows what changes when an exact coil record exists: some product, alloy/temper, facility and carbon facts are public for coil 9013514010 while chemistry and several batch/input facts remain restricted. A generic alloy sheet for C862F or A356.2 cannot be promoted into actual delivered-batch chemistry. To establish an actual batch result, the evidence has to be a certificate or test object bound to the relevant cast, heat, batch or lot.

The horizontal rule is the same in both materials: **specification evidence defines what a product may or should be; batch evidence establishes what the identified batch actually was, to the extent the document and its identifiers support that assertion.**

## What each document establishes, and how far we have read the instrument behind it

The jurisdiction column says which body of law the row was read against, and the read status applies to the instrument behind the row rather than to the document in your folder. Where a row says not read at source, it describes usage that practitioners share rather than a legal weight we can support, and it says nothing about what any particular jurisdiction would make of the document.

Compliance documents by what each establishes and does not establish, with the jurisdiction the row was read against and the read status of the instrument behind it.

| Document | What it establishes | What it does not | Read against | Read status |
|---|---|---|---|---|
| Supplier declaration on substances | That the supplier is passing on what it holds about a listed substance, with the name of that substance as the stated minimum. | That anybody measured anything, or that the absence of a substance was established rather than assumed. | EU chemicals law, two paragraphs read | Read at source |
| Composition statement | The fibre names, their order and their percentages, in the form the labelling rules use. | That this item was tested, or that anyone compared the statement with the goods. | EU textile labelling law, read in part | Read in part |
| Declaration of conformity | That the maker states the product meets the instruments the declaration names. | That anybody independent tested it, and by itself that the file behind it exists. | EU conformity law read at source, UK law not read | Read at source (EU) |
| Technical file | What the maker relied on, kept rather than published. | Anything at all until somebody with a right to ask for it does. EU law has the maker keep it for 10 years after the product is placed on the market, both under the general product safety rules and in the model text for sector laws. UK law is not read here. | EU conformity law read at source, UK law not read | Read at source (EU) |
| Test report | A measurement, of the sample that was tested, by the method named, on the day it was tested. | That the sample was your production, or that the result travels to the next batch. | No instrument read | Not read at source |
| Certificate of analysis | Results for one identified batch or lot. | Anything at all about a different batch, including the next one from the same line. | No instrument read | Not read at source |
| Certificate of conformance or compliance | An assertion that goods match an order or a specification. | Which specification, unless it is named on the face of the document. Practitioners do not agree on what this one is worth. | No instrument read | Not read at source |
| Mill certificate | What the mill states about material it made. | That the material in your garment is that material rather than a later substitution. | No instrument read | Not read at source |
| Transaction certificate | That a certified volume moved between certified parties, on a stated shipment. | The physical contents of any one item sold at the end of that chain. See [what each chain of custody model can claim](https://activatedigital.ai/knowledge/evidence/chain-of-custody-models). | Scheme rules rather than law | Scheme rules read |
| Scope certificate | That a site holds a certification for named product categories, across a period. | That any goods delivered by its holder are certified. The schemes print that on the certificate. | Scheme rules rather than law | Scheme rules read |

That ratio is the state of this page rather than an editorial choice, and it is why the middle columns of the unread rows describe what the document is for rather than what it proves in law. A partial table with real read statuses is worth more than a complete one that is guessing.

The best public answer we found to the oldest question in this vocabulary, which is what separates a certificate of conformance from a certificate of compliance, is a practitioner forum thread first posted in 2005. Its accepted answer is that the documents are in general legally worthless. That conclusion is not one this page repeats: in EU law a declaration of conformity is the maker's formal acceptance of responsibility for the product's compliance, and the declaration and technical file must be kept for 10 years, which is enough to know the blanket answer is unsafe. The thread reached us through a review rather than at the thread itself.

Where an absence like that is typed, and why not found by us never becomes there is none, is set out in [how we know](https://activatedigital.ai/knowledge/evidence). The short version is that we looked in a stated place and did not find it, which is a fact about our search rather than about the world.

## When a certificate becomes a verifiable credential

Turning a certificate or declaration into a verifiable credential, including UNTP's emerging Digital Conformity Credential, can improve its **digital provenance** and let software check its cryptographic proof, the identifier associated with its issuer and, where a status mechanism is used, its status, but the evidential hierarchy does **not** change: a supplier declaration does not become independent certification because it is cryptographically signed, as [what a verifiable credential actually proves](https://activatedigital.ai/knowledge/evidence/verifiable-credentials) sets out.

## What each scheme says it does not certify

Scheme owners are usually more careful about their own limits than the people quoting them. Every scheme whose published rules we read states, somewhere in its own documents, what its certificate does not cover. Those statements are the cheapest evidence on this page, because the scheme is the authority on its own rules and nobody can argue with a limit the scheme itself wrote.

Schemes are described here by what they certify rather than by name, for the same reason they are on the neighbouring pages. Naming a scheme is a claim about that scheme, and a claim about a scheme needs its address recorded and its documentation read to the depth the claim requires.

Six schemes whose published rules were read, the limit each states in its own documents and whether the wording has been transcribed.

| What the scheme certifies | The limit it states in its own documents | Wording |
|---|---|---|
| Material content along a chain of custody, first scheme | That the scope certificate provides no proof that any goods delivered by its holder are certified. Proof of the goods is the transaction certificate. | Read on the certificate face |
| Material content along a chain of custody, second scheme | Materially the same disclaimer, printed on the face of its own scope certificate and reached independently of the first. | Read on the certificate face |
| Chemical formulations authorised for wet processing | That a certificate is valid for a maximum of one year, and that it expires at once, without any notice, if the product is changed, for example by a new composition or a rebrand, without the certifier's approval. | Read in the scheme's published standard |
| Articles submitted for a restricted substance test panel | That the mark covers only the product as produced and says nothing about product safety, textile labelling or other legal matters, and that a certified product loses the right to be called certified once it is professionally altered or treated, washing included. | Read in the scheme's published standard |
| A site's wet processing inputs or discharges across a period | That the conformance is about a site across a stated period and is not a statement about any article that left it. | Not yet checked against the scheme's own rules |
| A data layer carrying certification records between parties | That it transmits what participants enter, including a certification end date, and does not itself certify anything. | Not yet checked against the scheme's own rules |

Two of those six rows carry the limit as the scheme states it on the document itself, because that disclaimer is printed on the face of a certificate we read. The other four are recorded from the schemes' published rules. Two of them, the chemical formulation and tested article rows, are now checked against the published standards, and the other two are still to be checked against the document code and version they appear in, which is why the third column says so rather than offering a paraphrase as though it were a quotation.

## The clock map, document by document

This is the same question the previous tables answer from the other end. Not what a document proves but for how long, and whether anybody finds out when it stops. Read the fifth column first.

Per document and per scheme: whether it carries a validity period, what ends its useful life, whether anything announces that and whether anything downstream is told.

| Document | Validity period | What ends its useful life | Does anything announce it | Is anything downstream told | Rule document, version and effective date |
|---|---|---|---|---|---|
| Scope certificate | One year | Its own term, the certified site's status and any change to the product categories inside its scope. | Yes, the printed date. Not the other two. | Not found by us | Held in our notes, to be transcribed |
| Transaction certificate | None. There is no expiry field. | Nothing ends it. It records a shipment that has happened, and it never becomes current either. | Nothing to announce | Not found by us | Held in our notes, to be transcribed |
| Chemical formulation authorisation | A maximum of one year | The term, and at once any change to the product made without the certifier's approval, such as a new composition or a rebrand. | The term is dated. A change made without approval ends the certificate without any notice or record. | Not found by us | Held in our notes, to be transcribed |
| Tested article certification | A maximum of 12 months, set by the scheme. | The term, a withdrawal and, for any single item, being professionally altered or treated after certification, washing included. | Yes, the validity date, which the scheme's public label check also shows. Not an alteration. | Not automatically. The scheme may tell holders of certificates built on a withdrawn one, and retailers, at its discretion. | Held in our notes, to be transcribed |
| Wet processing conformance | The stated period | The end of the period, or a change of process, input or chemical inventory. | The period is stated. The change is not. | Not found by us | Held in our notes, to be transcribed |
| Certification end date in a data layer | Whatever date the attribute holds | The date in the attribute, if anybody reads it. | The field is populated and carries the answer. | Not found by us. The attribute exists and nothing we found reads it. | Held in our notes, to be transcribed |
| Substances declaration | None | Revision of the underlying list, which is an external clock nobody in the chain controls. | The revision is public. Its effect on your declaration is not. | Not found by us | Candidate list, revised on a published cycle |
| Test report | None | A change of material, supplier or process. | No. The document does not know it happened. | Not found by us | No instrument read |
| Declaration with no date | None | Nothing ends it, which is the trap rather than the reassurance. It will outlive the goods it described. | No | Not found by us | No expiry in the EU texts read; an EU declaration of conformity must be kept up to date |

The fifth column is the finding. Nothing in any of the schemes whose rules we read carries a change in one of these documents to the party who relied on it three tiers downstream as a matter of course. The nearest thing is the tested article scheme's right to tell holders of certificates built on a withdrawn one, and retailers, which it may use and need not. A column with one answer in it looks like unfinished research. It is the result.

Five of the nine rows carry a date a calendar could watch. Everything else in the table is a dependency problem rather than a scheduling problem, which is a much harder thing to build, and it is why most systems in this area quietly implement the dated rows and call the result expiry management. A calendar is the right tool for a term and the wrong tool for an alteration nobody logged.

Why this table lives here

The material in it was tested as a page of its own and moved here instead. It is one resolution of a taxonomy rather than a subject, it carried the highest maintenance exposure of the candidates it was assessed with, and a site that has not yet completed a single review cycle should not open a destination whose whole value is currency. Three of the six scheme rule documents behind these rows carry effective dates in late 2026 and early 2027, and both changes alter what this section says. That is why every row is written to carry its document code, its version and its effective date rather than a bare assertion, and why the ones awaiting transcription say so.

One row runs on a clock nobody in your chain controls. A substances declaration goes stale when the underlying list is revised, and a reference recorded once and never revisited is the standard failure. That behaviour, and what to do with a reference you cannot look up, is on [the SCIP reference field](https://activatedigital.ai/knowledge/fields/scip-reference). There is a second clock of the same kind, running on the scheme rather than on the certificate: a document can be current while the standard that produced it is being retired, and that case is on [when the scheme behind a certificate changes](https://activatedigital.ai/knowledge/evidence/when-the-scheme-behind-a-certificate-changes).

## Nothing propagates

When one of these documents stops being good, nothing moves. Of the six schemes whose published rules we read, not one operates automatic invalidation propagation, so there is no automatic route by which the withdrawal of a certificate reaches the party who relied on it.

The clearest public test of that is not an assertion and does not need to be. After an accreditation body suspended a certification body, the scheme's published answer was that previously issued certificates were still considered valid unless otherwise notified. That is a defensible position for a scheme to take, and it is also a plain description of a system in which nothing downstream is told anything by default.

There is one near counter example, the closest the market gets. One of those six schemes issues transaction certificates that cite the input certificates behind them and carry an invalidation reason code, so the data structure to express an invalidation exists. Even there the act is a certification body's discretionary decision, taken one node at a time, by somebody who has to notice first. A field for a reason is not a mechanism.

The consequence lands on whoever published a value that a document was holding up, and that is a different problem from filing: what to do about a field you have already published when the evidence under it changes is set out in [owning a published field](https://activatedigital.ai/knowledge/evidence/owning-a-published-field).

## The collapse from a record to a PDF, and the gap that follows it

The largest single drop in this whole system happens before your folder ever receives anything. A certification body runs an audit and produces a structured record: the scope by product category, the sites, the dates, the auditor, the findings and how they were closed, the volumes reconciled. What leaves the building is a PDF with a certificate number on it. From that PDF a downstream system recovers the holder, the scheme, the number and a date, if a date was printed. Everything that made the record evidence stays behind.

Downstream of that collapse sits the format gap. Retailers collect compliance as PDFs in a vault, indexed by supplier and by date. A passport is structured data. We found nothing in the material we read that bridges the two, and the honest half of that observation is the description of the gap rather than a proposal to fill it.

The mechanics of a real submission route show what a vault costs once it is large. One large platform we looked at accepts compliance data against the article rather than against the supplier, and its own rules state that data for articles onboarded before a stated date cannot be updated retroactively. We are not naming it, and the documentation behind that observation is not among this page's listed sources, so treat it as a shape to check for in your own channels rather than as a rule we are citing. Either way, a vault acquires an oldest layer that no correction can reach, and it is the layer with the most product in it.

## What to do with the folder before anything else

Classification comes before collection. It is cheaper, it can be done in an afternoon with what you already hold and it needs nobody else to reply. It also tends to show that the missing documents are fewer and more specific than they felt, which changes what you ask for.

- **Sort by what produced it.** Measurement, certification or assertion. Three piles, no subcategories yet.
- **Separate the site documents from the goods documents.** Anything that certifies a site or a scope goes in one pile and anything that names a volume, a lot or a shipment goes in the other. If the second pile is empty, you hold no document about your goods.
- **Write the scope on the row.** Which products, which batches, which markets, which stage of the life cycle. If the document does not say, record that it does not say rather than inferring it.
- **Write the expiry, or write that there is none.** A blank expiry field and an absent expiry are different states and only one of them is safe. Record the rule document, its version and its effective date while you have the certificate open.
- **Name the claim each document is being asked to support.** Then compare the words of the claim with the scope you just wrote down. This step is where the value is.
- **Where nothing supports the claim, record the gap.** Not the nearest document. A gap with a reason is a usable artefact and a nearly relevant certificate is a liability with a filename.
The last thing to do is the one nobody schedules. Decide, for each document, who would find out if it stopped being true, and by what route. Where the answer is nobody, that is not a process failure on your side. It is the fifth column of the clock map, and it is the state of the market.

Put that evidence to work: [build a passport from your existing records and evidence](https://activatedigital.ai/knowledge/guides/the-data-you-already-have), with ActivateDigital keeping each document tied to the claim it actually supports.

A folder of certificates is worth more once you know what it covers, so it is worth a pass to [see which fields that folder can actually fill](https://activatedigital.ai/dpp-readiness-checker).

## Keep exploring

The question this one usually raises next.

- [Broader questionEvidence & suppliersHow we knowThe method behind all of this. Four resolution states, five kinds of absence and what happens when two sources we trust disagree.→](https://activatedigital.ai/knowledge/evidence)
Also worth reading

- [CompareEvidence & suppliersWhether the document supports the wordsThe scope test that most of a full folder will fail, and the reason sufficiency is a relationship rather than a property.→](https://activatedigital.ai/knowledge/evidence/claims-and-substantiation)
- [CompareEvidence & suppliersWhen a document behind a published field lapsesWhat to do about a value you have already published once the evidence under it stops being good, and who inside the business decides.→](https://activatedigital.ai/knowledge/evidence/owning-a-published-field)

## Sources

- [REACH Regulation (EC) No 1907/2006, Articles 3(33) and 33](https://eur-lex.europa.eu/eli/reg/2006/1907/oj) EU lawArt. 33(1), Art. 33(2)CELEX 02006R1907-20250422In forceRelevant provisions reviewed
Read in full at the consolidated text. It carries two rows of the weight table and the correction in the first section: one paragraph is a push duty owed to the recipient of an article, the other is a consumer request right with a stated period, and neither creates a right for a brand to require anything of its own supplier.

- [Regulation (EU) No 1007/2011 on textile fibre names and related labelling, consolidated text](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02011R1007-20180215) EU lawIn forceRelevant provisions reviewed
The EU textile labelling regulation, consolidated text. Used for the composition row: a label must give fibre names from the regulation's own list, with percentages by weight in descending order (Articles 5 and 9). The regulation has market surveillance authorities check composition against the label (Article 18), which says nothing about whether anyone checked a given statement.

- Chain of custody scheme rules, scope and transaction certificate specifications Scheme rulesRelevant provisions reviewed
The core of the two certificates section, the limits table and most of the clock map. Published rules read at the schemes' own documentation, which is what allows this page to state that two schemes independently print materially the same disclaimer on the face of a scope certificate. Three of these documents carry effective dates in late 2026 and early 2027 and both changes alter what this page says, so every row is written to carry its document code, its version and its effective date. Those identifiers are held in our notes and are marked in the table as awaiting transcription rather than being written from memory.

- [Published rules of the main textile chemical schemes (OEKO-TEX STANDARD 100, ECO PASSPORT and Terms of Use)](https://www.oeko-tex.com/fileadmin/user_upload/Marketing_Materialien/STANDARD_100/Standard/OEKO-TEX_STANDARD_100_Standard_EN.pdf) Scheme documentationRelevant provisions read
The published rules of the main chemical schemes in textiles, read at the publisher's own site: the OEKO-TEX STANDARD 100 standard with its declaration of conformity and terms of use, and the OEKO-TEX ECO PASSPORT standard. They carry the chemical formulation and tested article rows of the limits table and the clock map. The site and data layer rows are not yet checked against their schemes' own rules.

- ISO 22095, chain of custody, published abstract StandardPublished abstract read, full text behind a purchase
ISO sells this standard. We take one sentence from its public abstract and nothing more: a chain of custody document is not, on its own, able to support claims about an organisation's materials or products.

- [Decision No 768/2008/EC (Annexes I to III) and General Product Safety Regulation (EU) 2023/988, Article 9](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32008D0768) Relevant provisions read
Decision No 768/2008/EC, the EU model text that sector product laws follow, and the General Product Safety Regulation (EU) 2023/988, read at their official texts. Used for the declaration of conformity and technical file rows: a declaration is the maker's statement that the product meets the laws it names, and the technical file is kept for 10 years for the authorities. UK law is not read.

- [ECHA Candidate List of substances of very high concern](https://echa.europa.eu/candidate-list-table) Official guidanceRegulator dataReviewed in full
Here for the clock map rather than for a count. The list is revised on a cycle, so a substances declaration can stop being current while sitting untouched in a folder, which is the quietest of the expiry behaviours on this page.

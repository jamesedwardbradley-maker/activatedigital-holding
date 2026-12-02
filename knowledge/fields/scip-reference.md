# SCIP reference: recorded, never discovered

Source: https://activatedigital.ai/knowledge/fields/scip-reference
Last verified: 18 October 2026
Summary: A SCIP reference can be recorded. It cannot be looked up. If you are holding a product in one hand and a barcode in the other, there is no route from that identifier to a SCIP dossier, and the reason is the way the database is built rather than the way anyone has searched it.

## In 60 seconds

A passport field for a SCIP reference is a pointer to somebody's notification, not a statement about what is in the garment.

- The duty to notify comes from Article 9(1)(i) of Directive 2008/98/EC. The **0.1 per cent** by weight threshold belongs to REACH Article 33(1).
- SCIP has no public API, no bulk download, no reuse licence and no product identifier in dossiers. A reference cannot be found from a barcode.
- The Candidate List stood at 253 substances at its 34th update when retrieved on 21 August 2026. It is revised roughly twice a year.
- A supplier declaration that nothing is present is recorded as partial and never marked complete.
- Not settled: treating a brand owner as the actor carrying the notification duty is this page's reading, not settled law.
SCIP is the database of Substances of Concern In articles or in complex objects, run by the European Chemicals Agency. A notification goes into it when an article placed on the EU market contains a substance on the REACH Candidate List above 0.1 per cent by weight.

## What a SCIP reference is

SCIP is the database of Substances of Concern In articles or in complex objects, run by the European Chemicals Agency. When an article placed on the EU market contains a substance on the REACH Candidate List above 0.1 per cent by weight, a notification goes into it, and the notification has a reference.

Two separate instruments meet at that sentence. The duty to notify comes from Article 9(1)(i) of the Waste Framework Directive, Directive 2008/98/EC, which has each Member State put it on suppliers of articles through its own law. The 0.1 per cent threshold that triggers it belongs to REACH Article 33(1), which the Waste Framework Directive points at rather than restating.

## If the question is wider than the field

If your question is wider than the field itself - **whether a Digital Product Passport replaces the SCIP notification, or which underlying SCIP identifiers and substance facts can be reused in a passport** - see [DPP vs SCIP](https://activatedigital.ai/knowledge/regulation/dpp-vs-scip). That comparison keeps the SCIP legal record separate from the data-reuse question; this page remains the field-level treatment of the reference.

## Recorded, never discovered

This is the one field on a textile passport where the honest answer is that there is no route, and where that sentence is supportable rather than merely convenient.

Five properties of the interface, each of which alone would be an inconvenience and which together close the door.

- SCIP is positive only. It records notifications that were made. Nothing in it distinguishes an article with no notifiable substance from an article nobody notified.
- There is no public API and no bulk download.
- There is no reuse licence covering the contents.
- Dossiers do not carry a product identifier. There is no field in which a GTIN would live even if the rest were solved.
- The identity of the submitter is legally suppressed.
So a reference can be recorded, by the person who made the notification, and it cannot be discovered by anyone else starting from a product. A design that proposed to query the agency by barcode was rejected on those grounds before anything was built, which is cheaper than discovering it afterwards.

That is a structural absence rather than a failure to look, and the distinction is the whole of the [evidence page](https://activatedigital.ai/knowledge/evidence). Almost every other absence on this site is written as we did not find it. This one is written as there is no route, and the five bullets above are the reason it is allowed to be.

If you made the notification, you can [record the reference beside the rest of the textile record](https://activatedigital.ai/textile-digital-product-passport-software), where it stays attached to the product it describes.

## What would make this page wrong, and how often we look

A claim that strong earns a short check cycle. Each of the five properties above is a property of a live public interface, and an interface can change without announcing that it has changed. If a public API appears, if a reuse licence is granted or if a field opens in which a [product identifier](https://activatedigital.ai/knowledge/fields/identifiers) could sit, the argument in the section above stops being structural and this page is wrong the same day.

We check that interface every six months, which is too slow for a risk that lands on the day it lands. The claim holds today.

So this page keeps a shorter rule than the one it inherited. The five properties are re-checked monthly, by hand, against the public database rather than against anyone's description of it, and the check looks for five specific things.

- A public API, of any kind, over the notified data.
- A bulk export or a published dataset.
- A reuse licence attached to the contents.
- A product identifier field in what a dossier publishes.
- Any relaxation of the suppression of the submitter's identity.
Any one of those appearing is a rewrite of this page rather than an edit to it, because the five together are the argument. The page names them rather than summarising them so a reader who wants to check us can look at the same interface and reach the same five answers.

## What we refuse to do with an empty field

Nothing generates a reference. A well-formed identifier that points at nothing is worse than an empty box in every respect that matters, so none is ever constructed.

A reference the merchant supplies is checked for shape and nothing else. Where it is malformed it is recorded exactly as given rather than corrected, because a tidied identifier may be somebody else's real one.

And not knowing is not the same as not applicable. An empty field here means one of three things, and the passport says which.

Three different empty fields, and what each one is claiming.

| State | What it means | What produced it |
|---|---|---|
| Not established | Nobody has told us whether a notification exists, and there is no route by which we could find out. | The default, and the state on every variant of our current test catalogue. |
| Not applicable | The duty does not arise for this article. | A positive statement from a supplier that nothing on the Candidate List is present above the threshold. Recorded as partial, attributed to the supplier and never marked complete. |
| Resolved | A notification exists and this is its reference. | The merchant's own notification record. |

The middle row is the one that gets abused. A supplier's declaration that nothing is present is evidence about what the supplier knows. It retires the notification duty as far as anyone can tell, and it is not a laboratory result, so it never reaches the completeness a measurement would.

### Nine components out of ten is not the garment

The first question to put to a declaration is what it covered. A statement that nothing on the Candidate List is present above the threshold in nine of a garment's ten components is a statement about those nine. The notification duty is measured against each article the garment is made of, so all ten components are in play.

The rule that does exist runs the other way. The Court of Justice has held that the 0.1 per cent threshold in Article 33 applies to each article a product is made of (Case C-106/14), and the leading industry restricted substance list tells suppliers to treat each component as an article in its own right. So nine clean statements say nothing about the tenth, and the tenth can carry the duty on its own. The part left out of a declaration is rarely the shell fabric. It is a sewing thread, a zip, a print paste, a coating or an adhesive. A declaration written about fabric was never about those.

What follows for this field is a recording rule. Where a declaration reached part of the article, the coverage is recorded with it and the field stays not established. Marking a field not applicable on a declaration that never reached the whole article is how a gap in the evidence becomes a published claim.

A SCIP reference is a specific evidence question, not a reason to rebuild the whole passport manually. None was established from the catalogue data in the supplied textile test; that does not establish the absence of a notification or duty. The reference needs evidence tied to the relevant article and actor. See [how missing facts become targeted confirmations](https://activatedigital.ai/knowledge/guides/the-data-you-already-have).

## Whether the duty arises at all

The question of where you sell runs before the question of what is in the product. The notification duty attaches to articles placed on the EU market, so a business that does not place goods there is answering a different question.

That check is wired to fail closed. Where the markets are unclear the duty stays live rather than switching off, because switching a duty off on an assumption is the expensive direction to be wrong in. Shipping settings are not evidence of selling into a market either. A shop that will post to Belgium has not thereby placed goods on the Belgian market.

One part of this is our reading rather than settled law. We treat a brand owner as the actor carrying the notification duty for its own articles. REACH describes the duty as falling on a supplier of an article, and whether a brand owner that never physically handles the goods is that supplier is not obvious from the text. We act on the reading above and we would change it against a better one.

Who carries what, across the wider passport duties, is set out on the [applicability page](https://activatedigital.ai/knowledge/regulation/who-carries-the-obligation).

## What the law actually makes available

There is one route in law to information about a substance in an article: REACH Article 33. Neither of its paragraphs gives a brand a right to demand information from its own supplier. One pushes what the supplier holds to whoever receives the article, the other lets a consumer ask within a stated period, and both stop at the information available to the supplier, so the duty compels disclosure and never acquisition. How the request is made, what to record when nobody answers and what silence is worth are on [getting evidence out of suppliers](https://activatedigital.ai/knowledge/evidence/supplier-evidence#route).

So the empty field usually stays empty. Where nobody upstream has established whether a listed substance is present above the threshold, no paragraph of that article produces the fact, and putting the request again only returns the same answer with a later date on it. Every other approach we have looked at either reads something already published or infers something nobody wrote down.

The chemical data a business already holds is the other place readers reach for here. Whether an existing facility level chemical programme establishes anything about one specific garment is worked through on [chemical data, and whether it reaches the garment](https://activatedigital.ai/knowledge/evidence/chemical-data).

## The list underneath the answer moves

Any answer you get is an answer about one revision of a list. The Candidate List stood at 253 substances at its 34th update when we last retrieved it on 21 August 2026, and it is revised roughly twice a year, usually in January and June.

So an answer of the form nothing on the list is present above the threshold carries an expiry that nothing announces. It was true against the list as it stood on the day it was given. When the list grows, the answer does not change, does not flag itself and reads exactly as it did before. It ages in silence, and nobody looking at the document can tell.

For this field that makes the not applicable state a dated state rather than a standing one. A field marked not applicable is marked against one revision, and when the revision moves the mark does not move with it. So the update number the statement was made against is recorded next to the value, and a substance statement that names no revision is treated as one that cannot be placed in time.

The rule that follows is cheap to run. Re-ask when the list moves rather than on a calendar of your own, and re-ask about the substances the update added rather than about all of them. Twice a year is a smaller job than an annual review of everything, and it lands closer to the thing that caused it.

## Keep exploring

The question this one usually raises next.

- [Evidence behind thisEvidence & suppliersThe data you already holdWhich object each class of chemical scheme document attaches to, and whether a facility level programme establishes anything about one garment.→](https://activatedigital.ai/knowledge/evidence/chemical-data)
Also worth reading

- [Evidence behind thisEvidence & suppliersAsking, and what silence is worthThe two limbs of the statutory route in practice, and what to record when a request is never answered.→](https://activatedigital.ai/knowledge/evidence/supplier-evidence)
- [Broader questionPassport informationWhere this sits in the setThe other twenty one attributes, and the three other fields that resolve for nobody for three different reasons.→](https://activatedigital.ai/knowledge/fields)

## Sources

- [Directive 2008/98/EC on waste, Article 9(1)(i)](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02008L0098-20240218) EU lawArt. 9(1)(i)In forceRelevant provisions reviewed
The instrument behind the SCIP notification. Article 9(1)(i) has Member States make every supplier of an article give the European Chemicals Agency the information REACH Article 33(1) requires, so the 0.1 per cent threshold comes from REACH rather than from this directive.

- [REACH Regulation (EC) No 1907/2006, Articles 3(33) and 33](https://eur-lex.europa.eu/eli/reg/2006/1907/oj) EU lawArt. 33(1), Art. 33(2), Art. 3(33)In forceRelevant provisions reviewed
Both paragraphs were read at the consolidated text. Article 33(1) is a duty owed to the recipient of an article and it runs on supply. Article 33(2) is a consumer right with a stated response period. Both are capped by the information available to the supplier, so neither gives a brand a route to demand information from its own supplier, and the section on what the law makes available is written to that reading. Article 3(33) defines supplier of an article, which is where our reading on territory sits.

- [ECHA Candidate List of substances of very high concern](https://echa.europa.eu/candidate-list-table) Official guidance34th update, 253 substancesRegulator dataReviewed in fullChecked 21 August 2026
Retrieved through the agency's own interface. Revised roughly twice a year, so a count quoted without its update number and date goes stale without anybody noticing, and so does every answer given against it.

- [ECHA SCIP database public interface](https://echa.europa.eu/scip-database) Official guidanceRegulator dataReviewed in full
The five interface properties in the second section were established against the public database itself. Each is a property of what the database publishes rather than an inference about it. Any one of them changing falsifies this page on the day it changes, which is why the page states a check cadence shorter than the six month one we otherwise use for this row.

- [Published rules of the main textile chemical schemes (AFIRM RSL 2026, OEKO-TEX STANDARD 100, ZDHC MRSL 3.1)](https://afirm-group.com/AFIRM_RSL_EN) Scheme documentationRelevant provisions read
The published rules of the main chemical schemes in textiles, read at each publisher's own site: the AFIRM Restricted Substances List 2026, the OEKO-TEX STANDARD 100 standard and the ZDHC Manufacturing Restricted Substances List 3.1. Used here for one point and a pointer: these schemes treat each component as an article in its own right rather than adding components up, and the chemical data page covers whether a facility programme reaches a garment.

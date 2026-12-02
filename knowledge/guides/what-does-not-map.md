# Where product data stops meaning the same thing

Source: https://activatedigital.ai/knowledge/guides/what-does-not-map
Last verified: 18 October 2026
Summary: You mapped a catalogue into a compliance format and about half of it arrived intact. The half that did not is usually a set of attributes that exist in both systems under the same name, carry different meanings and therefore fail silently in both directions. Material, weight and brand are the ones people meet first. Underneath them sit three more pairs, four clocks that do not reconcile, and platforms with no room for the value in any form.

## In 60 seconds

A field name is not a field meaning. Three attributes turn up in both a commerce system and a regulatory format under the same word, and in each pair the two fields describe different objects. A mapping built by matching names therefore produces values that validate, look right and are wrong.

- The three false friends are material, weight and brand. In each pair the commerce field and the regulatory field describe different objects.
- Under Regulation (EU) No 1007/2011 composition is named fibres from a closed legal list, each with a percentage by weight, in descending order. A free-text feed value cannot express that.
- One platform documents no custom field capability at all. Another caps a custom field value at 250 characters, as read on 28 August 2026.
- Both agentic catalogue specifications read carry no materials attribute of any kind, as at 28 August 2026.
- No instrument read sets a precedence order between a business's own systems. No study measuring duplicated collection was found, so no percentage is given.
The three are material, weight and brand. They fail in both directions, which is the part that catches people: a value good enough for a shopping feed is not a compliance value, and the compliance value pushed back the other way arrives as a string the feed cannot use. A fourth thing, the category a product belongs to, does not map at all.

Two harder failures sit underneath that. Where dates are concerned there are four clocks rather than one, so the simplest question anybody asks of a claim cannot be answered from what the systems hold. On some platforms the destination field has no room for the value in any form: on one of the four platforms read for this page, the verdict is not that the work is hard but that it cannot be done there at all.

The idea that a product record can be structured once and used in many places holds at the identity layer and at the party layer, where the same object really is being described twice. It fails at the attribute layer, and the sections below are the places it fails.

## Why one word ends up meaning two things

Neither side is careless. A commerce system defines an attribute by what it does with it, and what it mostly does is filter, rank and display. A material value exists so that a shopper can narrow a results page to cotton, so a short string is not a shortcoming there. It is the right design for the job it has.

A legal instrument defines an attribute by who is accountable for it and for what. The same word then has to carry a closed vocabulary, an arithmetic and an addressable person behind it, because somebody may be asked to stand behind the answer. Those two designs are not versions of each other at different levels of detail. They are different objects that share a label.

So name matching is not a weak method here, it is an unsafe one. Two fields called material agreeing on their name tells you nothing about whether either can hold what the other holds.

A number we do not publish

How often one business collects the same attribute twice is the obvious thing to measure, and we found no study measuring it. So no percentage appears on this page. An estimate with nothing behind it would travel further than the gap it papers over, and where we draw that line is set out in [how we know](https://activatedigital.ai/knowledge/evidence).

## The three that catch people

Attributes that appear in both a commerce system and a regulatory format under one name, and what each side means by it.

| Attribute | What a commerce system holds | What the regulatory reading needs | How the mapping fails |
|---|---|---|---|
| Material | A short free-text discriminator, one main value with at most a couple of secondary ones, written so a shopper can filter. | Named fibres from a closed legal list, each with a percentage by weight, ordered largest first. | The feed value is unusable as a composition. The composition, pushed into the feed, arrives as a string too long and too structured to filter on. |
| Weight | A shipping figure, used to price carriage. It includes whatever the parcel includes. | The mass of the product itself, without packaging, because everything calculated downstream divides by it. | The two agree often enough to look interchangeable and differ by the packaging, which is a quiet error rather than a loud one. |
| Brand | A marketing string. A required attribute in a feed, and a label rather than a party. | The manufacturer, a natural or legal person identified by name or trade mark, reachable at a postal address and at an electronic one. | The string maps into the entity field and produces a record that names nobody who can be written to. |

### Material

A shopping feed's material attribute is documented as the main fabric or material of the item, and it holds one primary value with room for a small number of secondary ones. There is no place in it for a percentage. One catalogue system's published taxonomy is arranged the same way: its apparel categories carry a single fabric attribute, which is a category rather than a breakdown, and it is not held per component, so a shell, a lining and a trim collapse into one word.

What labelling law asks for is a different kind of object: a value with a right answer, checkable against a vocabulary and an arithmetic.

So the direction of travel matters more than the mapping table. Composition can be reduced to a filter value, losing everything that made it a compliance value. A filter value cannot be promoted into a composition, because the percentages were never there to lose.

### Weight

Several systems in an ordinary stack carry a field called weight and they do not describe the same object. A catalogue's weight field exists to price a shipment. A passport wants the product's own mass, without packaging, because impact figures and fee calculations divide by it.

The failure here is the mildest of the three to describe and the hardest to detect. A shipping weight for a shirt in a mailing bag is close enough to the shirt's mass to pass any plausibility check, and every figure calculated from it is then wrong by the weight of the bag. Where a producer responsibility scheme charges on mass, that same gap becomes money, though this page does not tell you what any scheme charges on: we have not read the textile producer responsibility instrument.

### Brand

Brand is the false friend with the largest gap between the two objects, because on the commerce side it is not an entity at all. A feed requires a brand on new products and treats it as a name shown to a buyer. Whether anything stands behind that name is not a question the field asks.

The regulatory side asks for a party. An online offer has to identify the manufacturer and give a postal and an electronic contact, and where the manufacturer is outside the Union it also has to give the name, postal and electronic address of the responsible person in the Union. The framework behind passports uses the same shape, defining an identifier for an operator as a string identifying an actor in the value chain rather than a name for a range.

Mapping a brand string into a party field produces a record that passes validation and names nobody. The reverse mapping is worse, because a party record flattened back into a brand string throws away the addresses that were the point of collecting it.

## Three more pairs that are not what they look like

The three above are the ones people meet first, because they are the ones a mapping tool offers to connect. Three more behave the same way and are harder to see, because in each case both objects arrive in the same field and nothing in the value says which one it is.

### Declared against analysed

A composition value reaches a record two ways. Somebody declares it, usually a supplier writing down what was used, or a laboratory analyses a finished garment and reports what it found. Both land in a field called composition, and neither carries a marker saying which it was.

The difference decides what a disagreement means. Two declared values that differ are a records problem, and somebody has to work out which document is newer or better. A declared value and an analysed value that differ are a different question, with its own arithmetic and its own margin, and that question belongs to the composition attribute rather than to the mapping.

If the record does not say which kind of value it holds, nobody downstream can ask the right question about it, and the distinction between something a supplier asserted and something a laboratory measured is the kind of thing a field named composition drops on the way through.

### Which chain of custody

A claim that a material is recycled or certified rests on a model for how certified material was kept apart from uncertified material on its way down the chain. Which model was used changes what the claim means. No attribute in any specification read for this page carries it, on either side of the mapping.

This page names no models. The standard that governs them is behind a purchase, it has not been bought and it has not been read here, so the vocabulary it defines is not ours to publish. The gap itself can be stated without it, and the gap is the part that matters for a mapping: two products whose composition and certification fields agree exactly can rest on different models, and nothing in either record would tell you so.

### Verified against resolved

The last pair is a pair of states rather than of values. A field marked verified is recording that something happened: somebody checked this against something else, on a date. A field marked resolved is recording something different, that two values disagreed and one was chosen, or that an absence was given a reason.

They collapse into each other easily, because both look like a quality flag and a mapping tool will connect them without complaint. A verified value can still be one side of a disagreement nobody has settled. A resolved value can be one nobody has checked. Treating either state as the other produces a record that overstates one of them and loses the other.

## Four clocks, and the question none of them answers

Ask the simplest question anybody can ask of a published claim. Was this true of this unit at the moment it was sold. Four different clocks bear on the answer, all four are written as dates, and no system holds all four against a single unit.

- **The production date.** One instant, fixed by the goods rather than by anybody's records.
- **The claim date.** The day the value was published, which is later and sometimes much later.
- **The applicable period.** The window the evidence itself says it covers, which is a property of the document rather than of the product.
- **The validity of the evidence.** The clock running on the document, where the document carries one at all.
This belongs on a page about mapping rather than on a page about governance, because it is the same failure as material and brand in a harder form. Four fields that all look like dates, and that any tool would map onto one another without complaint, describe four different objects. The object a reader wants, whether the claim held for this unit on the day it left, is none of the four, and it cannot be derived from them either.

The scheme documents sharpen the mismatch rather than softening it. A scope certificate runs a one year clock and prints on its own face that it provides no proof that any goods delivered by its holder are certified. The transaction certificate, which is the document that does say something about goods, carries no expiry field at all. So the paper that expires is not about the unit, and the paper about the unit does not expire.

The governance half of this, who owns a published field and what happens when it turns out to be wrong, is [a separate question with a page of its own](https://activatedigital.ai/knowledge/evidence/owning-a-published-field), and the four clocks are drawn there at full size against the life of one unit.

## Where the system runs out of room

Everything above assumes the destination field exists. Often it does not, and that is a property of the platform rather than of the mapping. Four platforms were read for this page and the four answers differ enough that a plan written for one of them is wrong for the other three.

### What a platform can hold

One of the four has a full definition layer for custom data. A definition is created before any value is stored, the definition carries a type, values are validated against that type, there is a documented limit on how many fields one structured object definition can carry, and there is a documented storage envelope. That is the most capable of the four, and it still shapes what a passport can look like there, because a flat passport does not fit inside a single definition and has to become linked objects instead. [The guide to that catalogue system](https://activatedigital.ai/knowledge/guides/shopify) works through what it holds and what it does not.

The other three go downwards from there, and they are described below by what their own documentation says rather than by name, because we have no public address to cite for those reads.

Custom product data on three further platforms, as their own developer documentation described it when it was read on 28 August 2026. Platform documentation moves frequently and carries no date at source.

| The platform | What its documentation describes | What that does to a composition value |
|---|---|---|
| No custom fields at all | No custom field capability is documented anywhere in the product record. What can be written about a product is its description and its tags. | Storing a composition as structured data is not difficult here. It cannot be done. The value can only live in prose that no downstream system can read as an attribute. |
| Capped and hidden | Custom fields exist, a value is capped at 250 characters per field, and the structured custom data the platform does hold is not rendered by its own storefront. | A composition can be stored and then not shown. The cap is a hard ceiling on how much of a fibre list survives, and anything that reads it has to come in through the interface rather than through the shop. |
| First class and untyped | Custom data is first class and reaches the interface on every product, with no definition layer, no typed schema, no validation and no documented ceiling on size. | Anything can be written and nothing can be relied on. A composition stored here is a string the next system has to parse hopefully, and two products in one catalogue can hold it in two different shapes. |

Across everything read for this site, verdicts on data work are ordinarily degrees of difficulty: expensive, slow, dependent on a supplier who has not answered yet. This is the single place where the answer to whether a value can be held as structured data at all is that it cannot. A reader on that platform does not have a mapping problem to solve. They have a platform decision to take, or a second system to run beside it, and no amount of care with the mapping changes either.

### What survives into a feed, and into an agentic catalogue

The same shape appears at the other end of the chain. A value that survived the catalogue then has to survive the feed, and the feed's attributes have ceilings of their own. The material attribute of one shopping feed specification takes a main value with room for a small number of secondary ones, is capped in length and has no place for a percentage. Its certification attribute is stricter in a different way: it accepts a closed list of four certification families, and no textile scheme is among the four. A textile certification does not fail validation there. It has no value it could be expressed as.

Beyond the feed sit the agentic commerce catalogue specifications, which is where this subject usually arrives in the form of a question: will structuring product data make a product findable on an AI shopping surface. Nothing read for this page supports that, and we do not publish it. What can be published is what the specifications carry, dated, because this is the fastest moving material on this site.

Four downstream specifications, what each carries for a passport attribute, how far each was read and the date it was read. Read statuses differ by row and are not interchangeable.

| What was read | What it carries for a passport attribute | How far it was read | Read as at |
|---|---|---|---|
| First agentic catalogue specification | No materials, certification, provenance, sustainability, origin or compliance attribute. A product identifier is present. | Attribute list read directly | 28 August 2026 |
| Second agentic catalogue specification | The same six absences, and no product identifier attribute either. | Attribute list read directly | 28 August 2026 |
| A search publisher's guidance for its AI features | It states that no special optimisations are needed for those features beyond what the publisher already asks of a page. | Guidance page read directly | 28 August 2026 |
| The shopping feed product data specification | A material attribute capped in length and carrying no percentages, and a certification attribute limited to four families with no textile scheme among them. | Specification and certification help page read directly | 28 August 2026 |

Two things follow from that table and neither is comfortable. A passport attribute has nowhere to arrive on those surfaces as they are described today, so structuring it upstream does not place it there. The same fact read the other way is more reassuring: a specification with no field for a certification is not penalising a product for lacking one either.

A vocabulary that offers a property is not evidence that anything consumes it. Where a general vocabulary does carry a product property, what has been read is the vocabulary rather than any surface's use of it, and availability and consumption are different facts with different evidence behind them. Only the first of the two is documented anywhere we looked.

So the publishable position here is a negative, written down because the positive version circulates: structure the data and the AI surfaces will reward it. Nothing read for this page says so. The rows above carry their dates for that reason. If a materials, certification or provenance attribute enters one of those schemas, this section changes rather than being defended.

## What survives the crossing, and what has no counterpart at all

Two layers survive contact with all of this.

**Identity.** The trade identifier is the one attribute that means the same thing in a catalogue, in a feed, at a marketplace and in a passport. It is a join key rather than a description, which is why it travels. It is also the attribute a business is most likely to be unable to supply cleanly, and what committing to one involves is a question about that attribute rather than about mapping.

**The party.** Who is responsible, at which address, reachable how, is the single most re-entered dataset in the chain. It is also not a product attribute: it belongs to a business or to a catalogue, and it changes when the business changes rather than when the product does. Product systems have no natural home for a thing that is not a property of a product, so it ends up stored once per product and once per channel, then diverges quietly between the copies.

That is the real shape of the reuse argument. Establish identity once and responsibility once, then translate into each destination's own vocabulary with the meaning and the provenance intact. It is a narrower promise than the one usually made, and it is the one the evidence supports.

### The category, which does not map at all

Product category classification is the starkest non-overlap in the whole picture. A customs nomenclature exists to assess duty and is republished every year. A retail taxonomy exists to organise a storefront and to route a product into the right filters and the right tax treatment. A producer responsibility scheme's category schedule exists to set a fee. A passport's own classification, when a product act eventually specifies one, will exist for something else again.

These are not the same hierarchy at different resolutions. They cut the world along different joints, for different purposes, maintained by different bodies on different cycles, and none of them converts into another by lookup. That means a crosswalk per destination, and a crosswalk is permanent maintenance rather than a one off mapping: the customs nomenclature alone is reissued annually, so a stored code ages on a known cycle whether anybody notices or not.

It is also the reason a product classified once in a storefront still has to be classified again for customs, again for a producer responsibility return, and again for whatever a passport asks for. That is not duplication caused by bad tooling. It is four different questions that happen to be asked in the same grammar.

## What survives into an agentic catalogue

The same crossing happens again one layer out, when product data reaches a machine buyer rather than a human one, and it loses different things.

A current machine-commerce catalogue specification carries identifiers, barcodes and structured warranty and return policy. What an audit of it does not find is a standard attribute vocabulary for passport or sustainability data. You can put such data into custom metadata, a description or an extension, and it will travel; what will not travel is any agreed meaning for it, which is the same failure as a field name that means two things, one level higher.

So the honest position for anyone planning agent-readable product data is that the identifiers cross and the semantics do not, yet. What has to be true before an agent can act on a specific product, rather than merely read about one, is [a separate question](https://activatedigital.ai/knowledge/guides/ai-agent-act-on-specific-product).

## What to do instead

- **Check there is somewhere to put it.** Before designing a mapping, read the destination platform's own documentation on custom data and establish whether it has a definition layer, a type, a size ceiling or none of those. On one of the four platforms described above, the answer makes the rest of the work moot.
- **Map meanings, never names.** For every pair of fields you are about to connect, write down what each system does with its value. If the two answers differ, you have a translation problem rather than a copy problem.
- **Keep the strongest form of the value.** Store composition as fibres and percentages, weight as the product's own mass, the party as a party. Everything weaker can be derived from the strong form, and nothing can be derived from a weak one.
- **Record who said it, and how it was obtained.** A value and its origin travel together or the value arrives at its third destination with nobody standing behind it. Whether it was declared or analysed is part of the origin, not a refinement of it.
- **Expect a crosswalk per destination, and budget for maintaining it.** Classification schemes move on their own schedules, and a crosswalk that is right today is a crosswalk that was right today.
- **Treat a validated feed as evidence of nothing about compliance.** The feed validated the shape it wanted. It has no view on the question the law is asking.

### Which copy is the true one

One question is left over, and this page will not answer it, because the honest answer is not a general one. The same attribute is routinely held in three systems at once: the catalogue, the channel feed and whatever holds the compliance record. They disagree. Nothing read for this page supplies a rule for which of the three wins, and no instrument read for this page sets a precedence order between a business's own systems.

A universal rule would be an invention, and a plausible invention would be worse than none, because somebody would follow it. What can be said is the shape of a real answer. It is specific to the systems and to who maintains each of them, it is a decision somebody takes and writes down rather than a fact anybody discovers, and what makes it work afterwards is that the decision travels with the value rather than that it was the cleverest one available. Whoever owns the systems owns that decision, and nobody outside them can take it for them. The prior question is which attributes are worth the effort at all, because [only two of them pay off in more than one place](https://activatedigital.ai/knowledge/guides/product-data-worth-fixing-once).

## What this page rests on, and what it does not

This is a reading of published documentation. Each specification named here is described by what it defines its attributes to hold, and nothing here is a criticism of a platform: a filter attribute doing filtering is a design working as intended, and the failure only appears when somebody carries the value across a boundary it was never built to cross.

Four limits bound different parts of the page.

- **The feed and taxonomy specifications were read at their publishers on 18 October 2026.** That covers the feed's product data specification and certification help page, and the taxonomy's published data files. Their effect is described rather than quoted at length.
- **The platform reads are dated and the platforms are not named.** Platform documentation moves frequently and carries no date at source, so every platform fact carries the date it was read, and the three ceilings are described by what their documentation says because we have no public address to cite for those reads.
- **No chain of custody model is named.** The standard that governs them is behind a purchase, has not been bought and has not been read here, so the page states the gap and stops there.
- **No figure appears for duplicated collection.** We found no study that measured how often one business collects the same attribute twice, and a number would have to be invented.
The section on what survives downstream will age faster than anything else here, which is why its rows carry a read status and a date each. If those specifications gain an attribute this page says they lack, the right response is to change the section rather than to argue with the reader who noticed.

## Keep exploring

The question this one usually raises next.

- [Another anglePassport informationWhat each attribute actually asks forThe field by field guide, including how hard each one is to evidence and who has to answer it.→](https://activatedigital.ai/knowledge/fields)
Also worth reading

- [Evidence behind thisEvidence & suppliersWhen the value has to come from upstreamMost of what does not map is waiting on somebody else writing something down. This is how to ask for it.→](https://activatedigital.ai/knowledge/evidence/supplier-evidence)
- [Evidence behind thisEvidence & suppliersWho owns the field once it is publishedThe governance half of the four clocks, and what happens when a published value turns out to be wrong.→](https://activatedigital.ai/knowledge/evidence/owning-a-published-field)

## Related

- [What Product Data Do AI Shopping Agents Need?](https://activatedigital.ai/knowledge/guides/ai-shopping-agents-product-data): what product data AI shopping agents need
- [What Is Product Data Syndication? How Product Data Becomes Retailer Feeds](https://activatedigital.ai/knowledge/product-data/product-data-syndication): how governed product data becomes retailer and marketplace feeds

## Sources

Four of the specifications below are platform or feed documentation rather than registered standards, and are listed here so that the claims resting on them are visible rather than implied. Platform documentation moves frequently and carries no date at source, so every platform fact on this page carries the date it was read, and each row says how far it was actually read.

- [Google Merchant Center product data specification](https://support.google.com/merchants/answer/7052112) Secondary sourcePlatform documentationReached through a secondary reproduction, primary text not read
Google's product data specification for Merchant Center, with its help page on the certification attribute, read at Google on 18 October 2026. We use them for what three attributes hold: material takes a main value and up to two more with no percentages, brand is required for new products, and certification supports four listed schemes, none of them for textiles.

- [Shopify Standard Product Taxonomy, apparel categories and their attributes](https://shopify.github.io/product-taxonomy/) Secondary sourcePlatform documentationReached through a secondary reproduction, primary text not read
Shopify's open product taxonomy, read from its published data files on 18 October 2026. We use it for one point: clothing categories carry a single fabric attribute that names a type of fabric, such as cotton or denim, with no percentages and nothing per component.

- [Shopify Admin API product and inventory item documentation](https://shopify.dev/docs/api/admin-graphql) Secondary sourcePlatform documentationRelevant provisions reviewed
A market participant rather than an authority. It is here for what a catalogue record holds and what each field is used for, which is evidence of platform behaviour and never of law.

- [Shopify developer documentation on custom data, metaobjects and storage limits](https://shopify.dev/docs/apps/build/custom-data) Secondary sourcePlatform documentationRelevant provisions reviewed
The custom data documentation for the most capable of the four platforms described here: a definition layer, a type on every definition, validation against it, a limit on how many fields one structured object definition carries, and a documented storage envelope. It is the comparator that makes the other three ceilings legible. What that platform can and cannot hold is the subject of the guide to it rather than of this page.

- Second and third platform documentation on custom product data Platform documentationRelevant provisions reviewed
The custom data documentation for three further platforms, and the source for the three ceilings in the table above, including the platform that documents no custom field capability at all. We have no public address to cite for these reads, so no platform is named on this page and each is described by what its own documentation says it can hold.

- Feed and agentic catalogue specifications, and their attribute ceilings Specification documentationRelevant provisions reviewed
The agentic catalogue specifications and the search publisher's own guidance for its AI features, read for their attribute lists and for what those lists do not contain. It is the basis for the dated table in the section on what survives downstream, and it is the fastest decaying source on this page, which is why that table carries a date and a read status on every row rather than a single line at the foot.

- [Regulation (EU) No 1007/2011 on textile fibre names and related labelling, consolidated text](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02011R1007-20180215) EU lawAnnex I, Art. 5CELEX 02011R1007-20180215In forceRelevant provisions reviewed
The closed list of fibre names and the rule that only those names may be used. It is the instrument that makes composition a value with a right answer rather than a description. Annex I and Art. 5(1) were read; nothing on this page rests on any other provision of it.

- [General Product Safety Regulation (EU) 2023/988](https://eur-lex.europa.eu/eli/reg/2023/988/oj/eng) EU lawArt. 19CELEX 32023R0988In forceRelevant provisions read
The EU General Product Safety Regulation, read at the Official Journal text. We use Article 19, which sets what an online offer must show: the manufacturer's name or trade mark with a postal and an electronic address and, where the manufacturer is outside the EU, the name and both addresses of its responsible person in the EU.

- [Combined Nomenclature, annual amending regulation to Annex I of (EEC) 2658/87](https://eur-lex.europa.eu/oj/direct-access.html) In forceRelevant provisions reviewed
The customs nomenclature behind a [commodity code](https://activatedigital.ai/knowledge/regulation/when-the-commodity-code-changes). It is on this page as a classification that exists for a purpose entirely unlike a retail taxonomy's, which is why the two do not convert.

- [Ecodesign for Sustainable Products Regulation (EU) 2024/1781, consolidated text](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02024R1781-20240628) EU lawArts. 2, 10, 12CELEX 02024R1781-20240628In forceRelevant provisions reviewed
The framework, for the defined terms. Its identifiers for products, operators and facilities are the reason the identity layer and the party layer behave differently from everything else described here.

- Chain of custody scheme rules, scope and transaction certificate specifications Scheme rulesRelevant provisions reviewed
The published scheme rules, used here for two things: that a scope certificate runs a one year clock and states on its own face that it proves nothing about goods delivered by its holder, while the transaction certificate that does speak to goods carries no expiry field at all. The standard that governs chain of custody models themselves is behind a purchase and has not been read, so no model is named on this page.

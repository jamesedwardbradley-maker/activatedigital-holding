# Can Repair History Follow a Product to Its Next Owner?

Source: https://activatedigital.ai/knowledge/guides/repair-history-across-ownership
Last verified: 4 September 2026
Summary: Repair history can already follow a product to its next owner inside governed ecosystems such as Apple and Ford. See why that is not a portable cross-brand record and why persistence does not prove ownership or transfer warranty.

## In 60 seconds

Yes, repair or service history can already follow a product to its next owner inside some governed ecosystems. Apple provides a consumer-electronics example and Ford provides a mature vehicle example.

- On supported iPhones, Apple's Parts and Service History stays visible to a new owner after the device is sold or given away.
- Ford's VIN-linked Digital Service Record carries over to subsequent owners, and registered non-Ford dealerships can add records.
- Regulation (EU) 2018/858, Article 61 gives independent repairers access and write rights to central manufacturer records where kept. It is specific to vehicles.
- Repair-history persistence does not prove ownership, guarantee completeness or transfer warranty rights.
- Portable cross-brand service history is POSSIBLE as at **4 September 2026**. No DPP law yet mandates a universal service ledger.
No, that does not mean there is a universal cross-brand portable repair history. Nor does a persistent service record prove who owns the product, guarantee that every repair was recorded or transfer warranty rights to the next person.

The useful design lesson is to separate six things that are often bundled together: **history persistence, access, write authority, completeness, ownership and warranty**.

## What does “repair history follows the product” actually mean?

A service history follows an item when the record remains attached to the item's persistent identity after the person using or owning it changes.

That sounds simple, but it requires more than storing a PDF against a customer account. At minimum, the system needs:

- a persistent item-level identifier;
- service or repair events bound to that item;
- rules for who can add or amend events;
- rules for who can see the record after transfer;
- provenance or evidence about where each event came from;
- a way to signal gaps rather than treating the record as automatically complete.
The underlying granularity question belongs to the separate article on [when lifecycle data needs item-level identity](https://activatedigital.ai/knowledge/guides/when-lifecycle-data-needs-item-level-identity). Once that identity exists, this page asks what happens when the item changes hands.

## Apple: a repair history the next owner can inspect

Apple's **Parts and Service History** is a useful ordinary-product example because the information is tied to the iPhone rather than only to the original buyer's memory or paperwork.

On supported iPhones, Apple says a new owner can inspect Parts and Service History after the device is sold or given away. Depending on model and repair, the device can show information about replaced components and their status.

That is enough to establish a bounded **NOW** claim: repair-related history can persist with a consumer product across ownership change and remain visible to the next owner.

It is not a universal workshop ledger. The Apple evidence does not establish that every service event appears, that independent repairs across all providers are represented in the same way, that the record is portable outside Apple's ecosystem or that viewing the history proves legal ownership.

This is **Parts and Service History**, not a claim that the device carries every maintenance fact ever created about it.

## Ford: VIN-linked service history across subsequent owners

Ford's Digital Service Record, or DSR, provides a more mature service-network example.

Ford says the service history is linked to the vehicle and carries over to subsequent owners. The vehicle's VIN provides the persistent identity around which service events are organised.

Ford also states that registered non-Ford dealerships can add service records through Ford Service Info. That shows write access can extend beyond the manufacturer network while still being controlled by the ecosystem.

The example also exposes important limits.

Current owner status is used to control direct account access. A prospective buyer does not simply receive anonymous access to the owner's service record. Ford directs buyers to obtain records through the seller or a dealer, and its guidance acknowledges that the history may be incomplete if events were not recorded in the system.

So the Ford case proves three things at once:

- history can remain linked to an item across ownership change;
- multiple authorised repair parties can contribute to the record;
- persistence does not remove access-control or completeness problems.

## Who is allowed to write repair events?

A portable history is only as trustworthy as its write rules.

If anyone can append a repair event without evidence, persistence creates a long-lived record but not necessarily a reliable one. If only the original manufacturer can write, the record may exclude legitimate independent servicing.

Ford shows one governed answer: approved independent repairers can enter service events within the manufacturer's record system. EU vehicle law provides a sector precedent for this approach.

Under **Regulation (EU) 2018/858, Article 61**, where a vehicle manufacturer keeps central repair and maintenance records, independent repairers must have access and be able to enter repairs. Independent operators also have standardised access to vehicle repair and maintenance information.

That rule is specific to the automotive sector. It should not be presented as a general requirement for all products.

For other connected products, [who can update a Digital Product Passport or lifecycle record](https://activatedigital.ai/knowledge/guides/who-can-update-a-dpp) remains a separate governance decision.

## Access is not the same as ownership

A record can follow an item without becoming public to everyone who can see the item.

The Ford example separates persistence from access: the VIN-linked history survives, but current owner status influences account access.

That distinction prevents a common architecture error: treating knowledge of a product identifier as proof that the person holding it is the legitimate owner.

A serial number, VIN or product passport identity can point to a record. It does not, by itself, prove current ownership or authenticity. The wider boundary is covered in [identity, authentication and ownership](https://activatedigital.ai/knowledge/passport/identity-authentication-and-ownership).

So a transfer design needs an access policy as well as a persistent identifier. It may need different permissions for the current owner, prospective buyer, repairer, recycler, manufacturer and regulator.

## A repair history can be persistent and still incomplete

Digital persistence does not make a record complete.

A product may have been repaired by a provider that does not participate in the record system. An owner may have performed a repair themselves. A repairer may fail to write the event. An older event may pre-date the digital system. A record may also contain only a bounded subset of service information.

So a useful service history should distinguish between:

- **recorded events**: what the system actually contains;
- **event source**: who supplied or attested the entry;
- **evidence status**: what supports the event;
- **coverage**: which repair channels are expected to contribute;
- **known gaps**: where the system cannot claim completeness.
The separate question of [what repair information is actually useful to repairers](https://activatedigital.ai/knowledge/evidence/repairers) should cover field content. This page covers whether that history persists and remains usable after ownership changes.

## Repair history is useful for resale, but it is not the resale record

Service history can reduce uncertainty for a next owner. It may show that a device has had a part replaced or that a vehicle has a recorded service trail.

That makes it one potential input into the wider question of [digital product identity and resale](https://activatedigital.ai/knowledge/guides/digital-product-identity-resale). It should not absorb that entire topic.

A resale decision can depend on authenticity, condition, age, ownership, service history, outstanding finance, warranty and many other facts. A repair record is one evidence stream among them.

The same boundary applies to value claims. The accepted evidence supports the existence and handoff of repair history in bounded ecosystems. It does not establish a generic resale-price uplift or ROI from adding a persistent history.

## Does the next owner inherit the warranty too?

No conclusion about warranty follows from repair-history persistence alone.

A warranty is a contractual or statutory entitlement with its own conditions. Whether it transfers can depend on the product, jurisdiction, warranty terms, proof of purchase, registration state and other facts.

The existence of an item-linked service record can help show what happened to the product. It does not decide who is entitled to a warranty remedy.

The same applies to ownership. If the history follows the serial number or VIN, that shows that the **record is item-linked**. It does not prove that the person viewing it is the lawful owner.

These are deliberately separate controls.

## What would cross-brand portability require?

Apple and Ford show that item-linked service history is technically and operationally real. They do not create an open standard that an owner can carry freely between unrelated brands and service networks.

A portable cross-brand model would need at least:

| Requirement | Why it matters |
|---|---|
| Persistent item identity | Events need a stable product-level anchor across systems |
| Common event semantics | Different systems must agree what a repair, inspection or replacement means |
| Verifiable provenance | The next system needs to know who created the event and on what basis |
| Controlled write authority | Trusted contributors must be able to write without opening the record to arbitrary edits |
| Transfer/access policy | New owners, buyers and service parties need appropriate but different access |
| Privacy minimisation | Product history should not expose unnecessary information about previous owners |
| Completeness signals | Users need to know whether the history is comprehensive or partial |
| Interoperability | [Records must move or resolve across brand and service-network boundaries](https://activatedigital.ai/knowledge/evidence/how-product-evidence-travels-downstream) |

That wider model is still **POSSIBLE**, with parts of it **EMERGING** in lifecycle-data and Digital Product Passport architecture.

## Where could Digital Product Passports fit?

The EU Digital Product Passport direction is relevant because it creates an architecture for product-linked lifecycle information and role-based access.

European Commission material for repairers and recyclers anticipates product-specific DPP information that can support lifecycle actors, depending on the rules adopted for the product group.

That is useful future-direction evidence. It is **not** evidence that EU law already requires every product to maintain a universal repair ledger or to transfer a complete service history to each new owner.

The safe connection is narrower: DPP architecture can provide a place to bind role-relevant lifecycle information to product identity. Product-specific requirements, write permissions and access rights still determine what the record contains and who can use it.

Questions about the legal right to repair belong in the separate [Right to Repair](https://activatedigital.ai/knowledge/regulation/right-to-repair) material rather than being inferred from the existence of a digital history.

## What should brands and service networks design for now?

If you want repair history to remain useful after resale or transfer, design the handoff explicitly.

Start with the item rather than the first customer account. Give the item a persistent identity, define the service-event model and decide which parties can write each event type. Preserve provenance for every contribution.

Then define access separately. Decide what a current owner can see, what a prospective buyer can verify, what a repairer can read or add and what personal information must not travel with the item.

Finally, make incompleteness visible. A record that says “no repairs” when it really means “no repairs recorded here” is worse than an honest partial history.

The test is whether the system can answer these six questions without conflating them:

- Does the history persist with the item?
- Who can access it after transfer?
- Who can add or correct events?
- How complete is the record?
- What proves current ownership?
- What warranty or service entitlement, if any, transfers?
If one answer is being used as a shortcut for another, the architecture is too loose.

## Maturity as at 4 September 2026

- **NOW:** Apple iPhone Parts and Service History can remain visible to a new owner on supported devices. Ford's VIN-linked Digital Service Record carries history to subsequent owners and allows controlled independent-repairer contributions. EU automotive law provides a mature sector precedent for repairer access/write to manufacturer-held central records.
- **EMERGING:** similar item-linked history in more product categories, DPP access models for lifecycle actors and common semantics for service events and evidence status.
- **POSSIBLE:** portable cross-brand and cross-network service history with shared trust, privacy and write-governance controls.
- **NOT SUPPORTED:** persistent identity proves ownership, every service event is captured, service-history access transfers warranty rights or DPP legislation already mandates a universal service ledger for all products.

## What would change this answer?

Recheck this page if Apple or Ford materially changes history visibility, if more consumer-product categories deploy comparable item-linked histories, if EU product-specific DPP rules require repair-history fields, or if a portable repair-history standard reaches multi-provider production adoption.

The boundary to watch is not whether a digital repair record can exist. That is already proven. The open question is whether trusted history can move across organisations rather than remaining inside a governed ecosystem.

## Keep exploring

The questions this page usually raises next.

- [CompareNext questionWhen does lifecycle data need item-level identity?→](https://activatedigital.ai/knowledge/guides/when-lifecycle-data-needs-item-level-identity)
- [CompareNext questionHow can digital product identity support resale?→](https://activatedigital.ai/knowledge/guides/digital-product-identity-resale)
- [Evidence behind thisNext questionWhat repair information is useful to repairers?→](https://activatedigital.ai/knowledge/evidence/repairers)
- [CompareNext questionWho can update a Digital Product Passport?→](https://activatedigital.ai/knowledge/guides/who-can-update-a-dpp)
- [Another angleNext questionIdentity, authentication and ownership: what each proves→](https://activatedigital.ai/knowledge/passport/identity-authentication-and-ownership)

## Primary sources

- [Apple Support UK, iPhone Parts and Service History: production consumer-electronics evidence that repair/parts history can remain visible to a new owner on supported devices.](https://support.apple.com/en-gb/102658)
- [Ford UK, How do I find my vehicle service history?: VIN-linked history across used-vehicle ownership, with owner-access and completeness limits.](https://www.ford.co.uk/support/how-tos/ford-services/parts-and-service/how-do-i-find-the-service-history-for-my-vehicle)
- [Ford UK, What is a Digital Service Record?: subsequent-owner access and controlled independent-repairer contributions.](https://www.ford.co.uk/support/how-tos/ford-services/parts-and-service/what-is-a-digital-service-record)
- [Regulation (EU) 2018/858, Article 61: EU automotive precedent for independent-repairer access/write to central manufacturer records where those records are kept.](https://eur-lex.europa.eu/eli/reg/2018/858/2024-07-01/eng)
- [European Commission, DPP information for repairers and recyclers: future-direction context for role-relevant product lifecycle information, not proof of a universal service-history mandate.](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/repairers-and-recyclers_en) European Commission

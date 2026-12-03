# What Product Data Do AI Shopping Agents Need?

Source: https://activatedigital.ai/knowledge/guides/ai-shopping-agents-product-data
Last verified: 3 December 2026
Summary: What product data AI shopping agents need, why product truth and offer truth should stay separate, and how product feeds, UCP and MCP fit together.

## In 60 seconds

An AI shopping agent needs enough structured information to identify the exact purchasable product or variant and understand what it is. It also has to connect that to the seller and know the current commercial state the task needs. That commonly means stable product identity and descriptive facts plus live or frequently refreshed data such as price, availability and market-specific offer conditions.

- Keep stable product and variant facts separate from fast-changing seller and offer state such as price and availability.
- OpenAI's product feed reference covers supported file uploads, starting with discovery data. Ads and checkout need further fields, and checkout needs a separately enabled integration.
- Google's Merchant Center UCP integration was gradual early access in the United States, with checkout for select merchants, as at **3 September 2026**.
- Feeds carry product and offer data, UCP describes commerce workflows and MCP exposes tools. None proves a product claim is true.
- No reviewed source supports a DPP, provenance or confidence field improving AI-shopping ranking or visibility.
AI shopping does not remove the need for governed product data. It adds another destination for it. The useful architecture separates relatively stable product and variant facts from fast-changing seller and offer state, then exposes the right combination through the feed, catalogue or tool interface each shopping surface expects.

Don't make the agent interface the new master record. Govern the strongest reusable product facts upstream. Keep seller and offer state with the systems that can maintain it at the right speed. Then create a destination-ready representation for each AI shopping surface.

Feeds, Universal Commerce Protocol (UCP) and Model Context Protocol (MCP) do different jobs. A feed or catalogue carries product and offer data. UCP describes commerce capabilities and workflows. MCP can expose tools and authorised access to them. None of those layers proves that every product claim is true, and none replaces the need to know which system owns each fact.

**Sources as at 3 December 2026.** OpenAI product feeds and Shopify's agent-facing catalogue tools are current operational examples. Google's Universal Commerce Protocol checkout integration in Merchant Center is still early access in the United States for select merchants, with Australia and Canada to follow, so it is treated separately below.

## Separate product truth from offer truth

A product does not become a different product because a retailer changes its price at lunchtime. Equally, a technically correct product description is not enough to transact if the offer is out of stock.

The first useful split is between **product truth** and **offer truth**.

| Data layer | Typical examples | Usual change rate | Governance question |
|---|---|---|---|
| Product and variant facts | Product identifier, variant identifier, brand, title, description, material or composition where relevant, dimensions, images | Relatively stable | Which system is authoritative for this fact, at which product level? |
| Seller and offer state | Seller, market, price, availability, shipping, returns, offer eligibility | Fast-changing | Which commerce system can keep this state current enough for the destination? |
| Destination overlay | Destination eligibility, notices, mapped identifiers, formatting, category rules | Changes with destination rules | What does this particular surface require beyond the reusable source facts? |
| Evidence and provenance | Source document, supplier evidence, measurement, verification or credential | Changes when evidence changes | What supports a consequential claim, and what exactly does that evidence prove? |

The split is architectural, not ideological. A commerce platform may already be the right owner for price and availability. Copying those fields into a PIM simply to say that everything lives in one place can make the data staler rather than better.

For stable facts, the stronger rule is [one governed answer for each fact, with authority and evidence made explicit](https://activatedigital.ai/knowledge/product-data/which-system-owns-each-fact). For dynamic offer state, use the system that can maintain the current seller context and publish it reliably.

## Agents need a stable product to refer to

An agent comparing or buying products needs the same product to stay recognisable across feeds, catalogues and time. For what that stable identity unlocks beyond one channel, see [what changes when product identity becomes a join key for external data](https://activatedigital.ai/knowledge/guides/product-identity-external-data-context).

To test your own pictures, [see what a machine can read from your product image](https://activatedigital.ai/inspect-product-image) or [write product identity into the image file](https://activatedigital.ai/product-image-metadata).

## What OpenAI's supported product feed requires now

OpenAI's current [Agentic Commerce product feed specification](https://developers.openai.com/commerce/specs/file-upload/products) is a concrete example. It covers supported file uploads, starting with discovery data.

The feed is oriented around the **purchasable item or variant**, not just a high-level product family. It expects stable identity and seller context, and it includes current commercial state such as price and availability. That is the pattern above: a destination representation combines reusable product facts with current offer facts.

OpenAI separates the discovery data from the extra fields for Ads or checkout. The [Merchant Feed Terms of Service](https://openai.com/policies/merchant-feed-terms-of-service/) allow OpenAI to change its terms, and the product specification says some optional fields need support confirmed during onboarding. Requirements for advertising and checkout are separated from the discovery feed.

A business should not treat an experimental field or a future checkout concept as if it were already a stable production requirement. It should version the destination mapping and know which schema it is producing against.

A feed submission also does not certify the factual truth of every attribute in the row. It shows that data has been supplied in a form the destination can consume. If a consequential product claim matters, the evidence for that claim still belongs in the upstream governance model.

## What Google UCP adds, and why early access matters

Google's current UCP implementation shows a second pattern: agentic commerce can sit **on top of existing merchant product data** rather than replace it.

As at 3 September 2026, Google's [Merchant Center UCP integration guidance](https://developers.google.com/merchant/ucp/guides/tools/merchant-center/overview) describes gradual early-access onboarding in the United States, with checkout available for select merchants. That is real implementation activity, but it is not evidence of universal availability across merchants or countries.

Google's [preparation guidance for UCP](https://developers.google.com/merchant/ucp/guides/overview/merchant-center) also recommends supplemental product data for UCP-specific needs such as checkout eligibility, consumer notices and identifier mapping.

The agentic-commerce layer can be a **destination overlay**. The underlying product record does not have to be rebuilt around one destination's eligibility flags or notices. Instead:

- govern the reusable product facts once;
- keep current Merchant Center and seller data where it is maintained;
- add UCP-specific fields and validation for that destination;
- record the destination status separately.
Outside Google too, [one governed record doesn't mean one identical payload](https://activatedigital.ai/knowledge/product-data/product-data-syndication).

## What Shopify's UCP-over-MCP catalogue shows

Shopify's [Storefront Catalog MCP](https://shopify.dev/docs/agents/catalog/storefront-catalog) demonstrates a third pattern. Agent software can discover and call catalogue tools over MCP, while the returned commerce data follows UCP-aligned catalogue semantics.

MCP is not a product-master schema. The [July 2026 MCP specification release](https://blog.modelcontextprotocol.io/posts/2026-07-28/) is concerned with protocol mechanics such as transport, routing, tools, resources and authorisation. Shopify can use that protocol to expose product, variant, price and availability data, but the protocol does not become the authority for those facts.

In business terms:

- the product and variant data still need owners;
- the offer state still needs a current seller source;
- UCP can define commerce-domain structures and capabilities;
- MCP can provide a way for software to discover and invoke the tools that expose them.
If the question is how a product identity can help software discover an action and why discovery is not permission, that belongs to [Product as an API Endpoint](https://activatedigital.ai/knowledge/guides/product-identity-api-endpoint). This page covers the product and offer data that shopping agents consume.

## Feed, UCP and MCP are three different jobs

The names are close enough to be confusing, but the jobs are not interchangeable.

| Layer | What it does | What it does not do |
|---|---|---|
| Product feed or catalogue | Supplies product, variant and offer data in a destination-ready form | Does not prove every supplied claim or become the universal product master |
| UCP | Describes commerce capabilities, profiles and workflows used by participating implementations | Does not make early-access checkout universally available or remove merchant product-data requirements |
| MCP | Provides a protocol for exposing tools, resources and authorised access between software systems | Does not define the canonical product record or decide which business system owns a fact |

So a business can support several agentic-commerce routes without creating several masters. The destination contracts can change while the governed facts remain stable.

Nor should one product feed be assumed to work unchanged everywhere. Even where two destinations use similar words, the field can mean something different or have different validation rules. [Where product data stops meaning the same thing](https://activatedigital.ai/knowledge/guides/what-does-not-map) is the useful check before a mapping is treated as reusable.

## Where evidence, provenance, conflicts and freshness should live

AI shopping creates pressure for compact, machine-readable answers. That makes it more important, not less, to preserve what sits behind the answer.

For consequential claims, we would keep a link from the governed fact to its evidence and provenance. The W3C [PROV model](https://www.w3.org/TR/prov-primer/) is one established way to describe provenance relationships between entities, activities and agents. It is evidence that provenance can be represented. It is **not** an AI-shopping requirement and it does not mean every agent protocol requires a generic `confidence_score` or provenance field.

The reviewed OpenAI, Google and Shopify materials do not support a general claim that adding a DPP field, provenance field or confidence score will improve AI-shopping ranking or visibility.

What provenance does give you is a better internal answer to questions such as:

- Where did this value come from?
- Which product or variant does the evidence cover?
- When was it verified?
- Has a supplier or method changed?
- Is there a conflict between two credible sources?
- Which destination received which version?
Those questions belong upstream of the agent surface. If two systems use the same field name for different meanings, do not let a feed transform hide the problem. Preserve the conflict, resolve it against the right authority and then publish the destination representation.

For machine-verifiable claims, the separate question is [what the credential or evidence actually proves](https://activatedigital.ai/knowledge/evidence/verifiable-credentials). A signed or verifiable record can improve integrity and traceability without making an unsupported claim true.

## A practical governed-data architecture for AI destinations

A useful operating model has five layers.

**1. Authority.** Maintain the strongest reusable product and variant facts in the systems that own them.

**2. Evidence.** Attach source, scope, method, date and supporting evidence to consequential claims where the business needs to defend them.

**3. Offer state.** Keep price, availability, seller and other fast-changing commercial state in the commerce systems that can maintain it at the required cadence.

**4. Destination package.** Map the reusable facts and offer state into the schema, profile or catalogue representation required by the AI destination. Keep destination-only eligibility and validation fields outside the canonical source fact.

**5. Delivery and status.** Send the package through the destination's supported feed, API or tool route. Retain schema version, validation outcome, freshness and destination identifiers so failures can be diagnosed without overwriting source truth.

The same pattern appears across other product-data destinations. [Product Data Across EU Systems](https://activatedigital.ai/knowledge/product-data/eu-product-data-systems) applies it to regulatory records. [Product data syndication](https://activatedigital.ai/knowledge/product-data/product-data-syndication) applies it to retailer and marketplace channels.

## What is NOW and what is still EMERGING

| Capability | Status as at 3 December 2026 | Boundary |
|---|---|---|
| OpenAI supported product discovery feed | **NOW** | OpenAI-specific destination contract. Ads and checkout have separate requirements. |
| Shopify Storefront Catalog tools over MCP | **NOW** | Shopify-specific implementation. It does not make MCP a product source of truth. |
| Google Merchant Center UCP checkout | **EMERGING** | Early access in the US for select merchants as at 3 September 2026. |
| One cross-platform agentic-commerce payload | **NOT SUPPORTED** | The reviewed implementations have destination-specific contracts and maturity. |
| Generic provenance or confidence field that improves AI ranking | **NOT SUPPORTED** | No reviewed primary source establishes this as a universal requirement or ranking factor. |

Businesses can support current AI-shopping destinations now. They should do it by governing reusable facts and building explicit destination representations, not by assuming a universal agent schema has arrived.

## What should a business govern first?

Start with the facts that are hard to correct once they spread and useful across more than one destination:

- stable product and variant identifiers;
- brand and manufacturer or seller identity where applicable;
- the product-to-variant relationship;
- core descriptive facts that have a clear meaning and owner;
- evidence for claims that carry legal, safety or commercial consequence;
- the link between the governed product and the systems that own current offer state.
Then govern the transformation itself: destination field, source fact, rule, target schema version, freshness expectation and validation result.

That is the point where agentic commerce becomes an activation problem rather than another data-clean-up project. One maintained authority layer can serve new destinations without pretending every destination wants the same record.

## What would change this page?

Re-check this answer if:

- OpenAI changes the supported product-feed model or combines discovery, ads and checkout requirements;
- Google materially changes UCP availability, geography or Merchant Center integration requirements;
- Shopify materially changes its Storefront Catalog MCP or UCP profile;
- the MCP specification changes the relevant tool, transport or authorisation model;
- credible primary evidence establishes a cross-platform product-data requirement that is not destination-specific.

## Keep exploring

The questions this page usually raises next.

- [Another angleNext questionWhat Is Product Data Syndication? How Product Data Becomes Retailer FeedsProduct data syndication explained: govern source facts once, map and transform them for each retailer or marketplace, validate by…→](https://activatedigital.ai/knowledge/product-data/product-data-syndication)
- [Another angleNext questionWhich System Should Own Each Product Fact?Learn how to choose the authoritative source for each product fact, separate system of record from evidence and resolve conflicts…→](https://activatedigital.ai/knowledge/product-data/which-system-owns-each-fact)
- [CompareNext questionProduct as an API Endpoint: Why Discovery Is Not PermissionProduct identity can make a service discoverable. It cannot make the call authorised.→](https://activatedigital.ai/knowledge/guides/product-identity-api-endpoint)

## Related

- [Product Identity: Where Do I Start, and What Does It Unlock?](https://activatedigital.ai/knowledge/product-identity): prepare product identity and governed data for connected services

## Sources

- [OpenAI Developers, Agentic Commerce product feed specification](https://developers.openai.com/commerce/specs/file-upload/products)
- [OpenAI, Merchant Feed Terms of Service](https://openai.com/policies/merchant-feed-terms-of-service/)
- [Google for Developers, About UCP integration in Merchant Center](https://developers.google.com/merchant/ucp/guides/tools/merchant-center/overview)
- [Google for Developers, Prepare your Merchant Center account for UCP](https://developers.google.com/merchant/ucp/guides/overview/merchant-center)
- [Shopify Developers, Storefront Catalog MCP](https://shopify.dev/docs/agents/catalog/storefront-catalog)
- [Shopify, Universal Commerce Protocol](https://www.shopify.com/ucp)
- [Model Context Protocol project, 28 July 2026 specification release](https://blog.modelcontextprotocol.io/posts/2026-07-28/)
- [W3C, PROV Primer](https://www.w3.org/TR/prov-primer/) Standards body

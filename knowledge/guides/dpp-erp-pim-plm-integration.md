# How to Connect a DPP to ERP, PIM and PLM Without a Second Product Master

Source: https://activatedigital.ai/knowledge/guides/dpp-erp-pim-plm-integration
Last verified: 4 September 2026
Summary: A DPP should publish governed projections from ERP, PIM, PLM and event systems, not become another master. See the runtime integration architecture.

## In 60 seconds

Connect a DPP to ERP, PIM, PLM and event systems as a **publication and resolution layer**, not as a replacement master. Define [source-of-record authority](https://activatedigital.ai/knowledge/product-data/which-system-owns-each-fact) first, then move changes through the transport that fits each data class: API, batch, webhook, change data capture, event stream or a virtual view.

- The DPP layer should not silently promote the latest copy it received into truth.
- Transport is chosen per fact or change class: batch, API pull, webhook, CDC, event stream or virtual view.
- Event retention is not an audit log. Salesforce documents a **72-hour** retention period for platform and CDC events in Pub/Sub replay.
- Arrival order is not authority. The rule should never simply be "last message wins" unless the domain contract makes that safe.
- There is no single mandatory ERP-to-DPP integration protocol in the accepted evidence.
The dangerous DPP integration is the one that quietly becomes another product master. It starts innocently: copy a few fields from ERP, enrich them in the passport, add a workflow, then allow another system to update the copy. Before long, nobody can explain which value is authoritative or why two systems disagree.

The safer pattern is a controlled projection. Source systems keep authority, changes move through explicit integration contracts and the Digital Product Passport publishes a governed view with provenance, validation and reconciliation state.

The DPP layer can keep what it needs to publish reliably and explain changes. It should not silently promote the latest copy it received into truth. That distinction is the foundation of a maintainable DPP ERP integration.

## The anti-pattern: a second product master

A DPP needs product information from several systems because enterprise product data is rarely owned in one place. An ERP may hold operational product master data. A PIM may hold channel-ready product content. A PLM may hold engineering or specification data. Separate event systems can hold what happened to a product over time.

That does **not** mean the DPP should absorb all of those systems into one new database.

GS1's EPCIS 2.0 standard explicitly distinguishes event data from master data: it standardises capture and query of visibility events while leaving the means by which master data enters the system outside that scope. GS1 resolver architecture similarly allows one identified entity to resolve to multiple resources without requiring those resources to be collected into a single store. ([GS1 EPCIS 2.0](https://ref.gs1.org/standards/epcis/), [GS1-Conformant Resolver 1.2.1](https://ref.gs1.org/standards/resolver/))

So a DPP can present a coherent product view while the underlying facts remain distributed.

A second-master anti-pattern usually appears when one or more of these things happen:

- copied source fields become editable without a clear authority rule;
- each inbound message overwrites the prior value regardless of source, version or effective time;
- event history is flattened into current-state master data;
- reconciliation exceptions disappear into manual fixes with no audit trail;
- downstream consumers start treating the passport copy as authoritative simply because it is easy to access.
If fact ownership is still unresolved, stop here and settle [which system should own each product fact](https://activatedigital.ai/knowledge/product-data/which-system-owns-each-fact) before designing the runtime integration.

## Keep the integration concerns separate

Keep product identity, source authority, changing data, publication and operational checks distinct when you connect your systems. Two questions often get mixed together: **what is true?** and **how did the change get here?** The first is an authority problem. The second is an integration problem.

For cross-system identity, use the sibling guide on [mapping product IDs across GTIN, SKU, ERP, PIM and DPP systems](https://activatedigital.ai/knowledge/guides/product-id-mapping-gtin-sku-erp-pim-dpp). This page starts after that mapping problem has been made explicit.

## What should remain authoritative upstream

The exact source of truth for a field is enterprise-specific, so this article does not assign ownership by system type. The rule is simpler: **if a fact is authoritative upstream, the DPP should retain its provenance rather than create a competing authority.**

SAP's current S/4HANA Cloud product APIs illustrate the point. Product master entities can be accessed through CRUD and batch APIs covering data such as descriptions, GTINs, plant, procurement, sales and warehouse information. The existence of those APIs makes propagation possible. It does not make the DPP the owner of the underlying product master. ([SAP Product Master APIs](https://help.sap.com/docs/sap_s4hana_cloud/3c916ef10fc240c9afc594b346ffaf77/ccf66cce781c4a9a988d2553da64ffa5.html))

Likewise, a lifecycle event does not automatically become a replacement master fact. GS1 US's Culinary Collaborations case shows GTIN/product master data being used alongside EPCIS traceability events from processors and logistics partners. The case demonstrates coexistence of master and event data, not a requirement to store both in one master. ([GS1 US Culinary Collaborations case study](https://documents.gs1us.org/adobe/assets/deliver/urn:aaid:aem:4dd121cf-a785-4cad-83f9-e1534a89bc00/Case-Study-Culinary-Collaborations-LLC.pdf))

For the event/master distinction in more depth, see [what EPCIS events add to product master data](https://activatedigital.ai/knowledge/product-data/epcis-events-vs-product-master-data).

## What the DPP layer may legitimately persist

Avoiding a second master does **not** mean the DPP must be stateless.

A useful publication layer normally needs enough state to explain what it published, where it came from and whether it is still current. It can keep enough to publish reliably and explain changes without becoming a second product master. That's the difference between **persisting control state** and **claiming master-data authority**.

Distributed architectures can reduce unnecessary copying. Microsoft Dataverse virtual tables, for example, can expose externally stored data without replicating it, although they carry feature and latency constraints. Eclipse Tractus-X's EcoPass reference architecture similarly separates discovery through a Digital Twin Registry, data in submodel servers and controlled access through connectors. ([Microsoft virtual tables](https://learn.microsoft.com/en-us/power-platform/developer/get-started), [Eclipse Tractus-X EcoPass operation view](https://eclipse-tractusx.github.io/docs-kits/26.03/kits/eco-pass-kit/software-operation-view/))

Distributed does not mean governance-free. The publication layer still needs authority, mapping, validation and failure rules.

## Batch, API, webhook, CDC or event stream?

There is no universal best transport for DPP integration. The right choice depends on how quickly the change matters, whether replay is needed, what the source platform can expose and how much operational complexity the organisation can support.

| Pattern | Best fit | Strength | Main control to design |
|---|---|---|---|
| Batch | Large periodic synchronisation, low urgency, legacy export | Simple, inspectable, easy to restart | Watermarks, partial failure, duplicate imports |
| API pull | On-demand read or scheduled synchronisation | Explicit request/response contract | Pagination, rate limits, source versioning |
| Webhook | Low-latency notification to a known receiver | Simple event notification | Receiver availability, retry behaviour, duplicate delivery |
| CDC | Reliable propagation of source data changes | Efficient incremental change feed | Schema evolution, offsets, replay, downstream idempotency |
| Event stream / queue | Business events, multiple consumers, replayable integration | Decoupled, scalable consumption | Ordering, retention, consumer state, duplicate handling |
| Virtual view | Data should remain in source and can tolerate live dependency | Avoids replication | Latency, source uptime, query capability, access control |

The accepted platform documentation shows these are already ordinary enterprise integration patterns. Dataverse supports change tracking using synchronisation tokens, webhooks and Azure Service Bus integration. Salesforce Pub/Sub supports change data capture and event-driven integration, with replay limited by event retention. SAP supports business-event publication and generated consumers based on AsyncAPI metadata. ([Microsoft change tracking](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-change-tracking-synchronize-data-external-systems), [Microsoft webhooks](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-webhooks), [Salesforce Pub/Sub API](https://developer.salesforce.com/docs/platform/pub-sub-api/guide/intro.html), [Salesforce event durability](https://developer.salesforce.com/docs/platform/pub-sub-api/guide/event-message-durability.html), [SAP event-based integration](https://help.sap.com/docs/abap-cloud/abap-cloud/business-events-for-process-integrations))

So the transport should be chosen **per fact or change class**, not once for the entire DPP.

A regulated static attribute that changes twice a year may be perfectly suited to controlled batch publication. A stock or status change might use CDC. A lifecycle event may belong on an event stream. A rarely requested record held in a performant source could be virtualised instead of replicated.

## Identity and reconciliation checkpoints

Transport moves data. It does not prove that two records refer to the same thing or that the incoming value should win.

Before a change reaches publication, confirm which product it belongs to and that its source is allowed to set that field. Don't let a late or conflicting value overwrite a better one.

ServiceNow's Identification and Reconciliation Engine is not a product-master standard, but it is a useful enterprise analogy: imported third-party data is transformed and reconciled rather than blindly creating duplicate or inconsistent configuration items. ([ServiceNow IntegrationHub ETL](https://www.servicenow.com/docs/r/servicenow-platform/integration-hub-etl/integrationhub-etl.html))

In a DPP, too, a mapping should be explainable, and conflicting assertions should remain visible until resolved.

When a correction changes identity or product state, do not improvise the lifecycle rule inside the integration. Use the guide on [whether to overwrite a fact, version the record or create a new product](https://activatedigital.ai/knowledge/product-data/overwrite-version-or-new-product).

## Failure semantics: retries, duplicates, stale data and conflicts

The most expensive integration errors are often not spectacular outages. They are plausible records that are quietly wrong.

### Retries can duplicate work

A source or consumer can retry after a timeout even when the first attempt succeeded. Consumer restarts can also cause messages to be processed again. Apache Kafka's idempotent-producer design history and Debezium's outbox pattern both treat duplicate-safe processing as deliberate engineering work, not something the transport gives you automatically. ([Apache Kafka idempotent producer rationale](https://cwiki.apache.org/confluence/spaces/KAFKA/pages/38571308/Idempotent%2BProducer), [Debezium Outbox Event Router](https://debezium.io/documentation/reference/stable/transformations/outbox-event-router.html))

So a DPP consumer should be able to recognise the same change twice without creating two logical outcomes.

### Event retention is not an audit log

Salesforce, for example, documents a 72-hour retention period for platform and CDC events in Pub/Sub replay. That is useful for recovery, but it is not a permanent product-history store. ([Salesforce event message durability](https://developer.salesforce.com/docs/platform/pub-sub-api/guide/event-message-durability.html))

If you need durable audit history, persist the relevant checkpoint and publication evidence deliberately.

### Arrival order is not authority

Two events can arrive out of order. A batch can complete after a more recent webhook. A downstream retry can surface an old state again.

The rule should never be simply "last message wins" unless the domain contract explicitly makes that safe. Compare source authority, version/effective time and reconciliation state before publication.

### Failure needs a visible state

A DPP publication layer should make failed, stale and conflicted records visible instead of letting them turn into silent data quality drift.

## Reference deployments and architectures

The accepted evidence shows that these patterns are already used in enterprise systems, but the examples should be read as **architecture evidence**, not universal performance or ROI proof.

- **Zalando** described its Smart Product Platform around event-driven product data and treated outbound events as part of the API contract. A later engineering account described moving complexity away from a central aggregation approach. They show event-driven responsibility boundaries, but they are company-authored accounts from a specific architecture. ([Zalando event-first development](https://engineering.zalando.com/posts/2017/10/event-first-development---moving-towards-kafka-pipeline-applications.html), [Zalando distributing complexity](https://engineering.zalando.com/posts/2018/01/simplicity-by-distributing-complexity.html))
- **Catena-X / Eclipse Tractus-X EcoPass** separates registry/discovery, submodel data and connector-based access. Some data-sovereignty concepts in the referenced documentation remain prototype-phase, so it is evidence of a distributed reference architecture rather than proof of universal cross-industry deployment. ([EcoPass operation view](https://eclipse-tractusx.github.io/docs-kits/26.03/kits/eco-pass-kit/software-operation-view/), [EcoPass business architecture](https://eclipse-tractusx.github.io/docs-kits/next/kits/eco-pass-kit/development-view/business-architecture/))
- **Akeneo customer cases** show ERP-PIM-commerce integrations in production, including API-based synchronisation. Vendor-reported productivity outcomes in those stories are not independent ROI evidence and should not be generalised. ([GSM55 customer story](https://www.akeneo.com/customer-story/gsm55/), [DELFINGEN customer case](https://www.akeneo.com/wp-content/uploads/2023/06/Delfingen-Customer-Story-1.pdf))
The broader standards layer is also mature enough to support explicit contracts. OpenAPI 3.2.0 describes request/response APIs, while AsyncAPI 3.0.0 provides a protocol-agnostic description for message-driven APIs. Those standards help describe contracts. They do not guarantee correct delivery, authority or reconciliation. ([OpenAPI 3.2.0](https://spec.openapis.org/oas/v3.2.0.html), [AsyncAPI 3.0.0](https://www.asyncapi.com/docs/reference/specification/v3.0.0))

DPP-specific interoperability is still evolving around these existing enterprise patterns. There is no single mandatory ERP-to-DPP integration protocol in the accepted evidence.

## Implementation checklist

Before wiring ERP, PIM, PLM or event infrastructure into a DPP, check that you can answer each of these questions:

- [ ] Is [source-of-record authority](https://activatedigital.ai/knowledge/product-data/which-system-owns-each-fact) defined for every published fact?
- [ ] Are cross-system identifiers mapped explicitly using the [product ID mapping guide](https://activatedigital.ai/knowledge/guides/product-id-mapping-gtin-sku-erp-pim-dpp)?
- [ ] Is each inbound record classified as master state, event, correction or derived publication state?
- [ ] Is the transport pattern chosen per change class rather than by habit?
- [ ] Can the consumer replay safely without creating duplicate logical outcomes?
- [ ] Are source version, effective time and last successful checkpoint retained where needed?
- [ ] Can the publication layer surface stale, conflicted, invalid or unresolved records?
- [ ] Can you explain why a published value won when two sources disagreed?
- [ ] Is event retention being mistaken for permanent audit history?
- [ ] Are downstream channel projections kept separate from the [question of whether a DPP can replace a retailer product feed](https://activatedigital.ai/knowledge/guides/can-dpp-replace-retailer-product-feed)?
- [ ] If identity is used to enrich the passport from third-party services, is that handled as [product identity becoming a join key for external data](https://activatedigital.ai/knowledge/guides/product-identity-external-data-context) rather than hidden master-data ownership?
- [ ] If the product exposes actions or services, is that handed to the [product-as-API-endpoint architecture](https://activatedigital.ai/knowledge/guides/product-identity-api-endpoint) rather than folded into the integration layer?

## What to do now

Start with authority, then choose a propagation pattern for each fact or change class. Keep the DPP responsible for the governed publication view, reconciliation evidence and operational control state.

The boundary is simple: **store enough to publish and prove the view, but do not let the DPP quietly become a second product master.**

## Keep exploring

The questions this page usually raises next.

- [Related questionNext questionWhat Do EPCIS Events Add to Product Master Data?See what EPCIS event data adds to product master data: what happened, where, when, business step, disposition and transformation…→](https://activatedigital.ai/knowledge/product-data/epcis-events-vs-product-master-data)
- [CompareNext questionCan a Digital Product Passport Replace a Retailer Product Feed?No. Governed DPP-style data can supply reusable product facts, but retailer feeds still need channel-specific price, availability…→](https://activatedigital.ai/knowledge/guides/can-dpp-replace-retailer-product-feed)
- [CompareNext questionWhat Changes When Product Identity Becomes a Join Key for External Data?See how stable product identity can join weather, recall, retailer, market and rule data to make contextual decisions without…→](https://activatedigital.ai/knowledge/guides/product-identity-external-data-context)
- [CompareNext questionProduct as an API Endpoint: Why Discovery Is Not PermissionProduct identity can make a service discoverable. It cannot make the call authorised.→](https://activatedigital.ai/knowledge/guides/product-identity-api-endpoint)

## Sources and evidence boundary

The core evidence for this article comes from GS1 EPCIS, GS1 Resolver and GS1 Digital Link standards; SAP, Microsoft, Salesforce and ServiceNow integration documentation; Debezium and Apache Kafka reliability patterns; and the Eclipse Tractus-X EcoPass reference architecture. Together they establish that master data, events, APIs, CDC, virtualisation, reconciliation and distributed resolution can be separated in real enterprise architectures.

The named Zalando and Akeneo deployments show that event-driven and ERP-PIM-commerce integration patterns are used in production. They do **not** prove a universal architecture, universal ROI or that a DPP should adopt any vendor's implementation unchanged.

- [GS1 EPCIS Standard 2.0](https://ref.gs1.org/standards/epcis/)
- [GS1-Conformant Resolver Standard 1.2.1](https://ref.gs1.org/standards/resolver/) Standards body
- [APIs for Product Master, S/4HANA Cloud 2608 docs, SAP](https://help.sap.com/docs/sap_s4hana_cloud/3c916ef10fc240c9afc594b346ffaf77/ccf66cce781c4a9a988d2553da64ffa5.html)
- [Develop Event-Based Integration, SAP](https://help.sap.com/docs/abap-cloud/abap-cloud/business-events-for-process-integrations)
- [Use change tracking to synchronize data with external systems, Microsoft](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-change-tracking-synchronize-data-external-systems)
- [Use Webhooks to Create External Handlers for Server Events, Microsoft](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-webhooks)
- [Power Platform developer introduction: virtual tables, Microsoft](https://learn.microsoft.com/en-us/power-platform/developer/get-started)
- [Salesforce Pub/Sub API](https://developer.salesforce.com/docs/platform/pub-sub-api/guide/intro.html)
- [Salesforce Event Message Durability](https://developer.salesforce.com/docs/platform/pub-sub-api/guide/event-message-durability.html)
- [IntegrationHub ETL, ServiceNow](https://www.servicenow.com/docs/r/servicenow-platform/integration-hub-etl/integrationhub-etl.html)
- [OpenAPI Specification 3.2.0, OpenAPI Initiative](https://spec.openapis.org/oas/v3.2.0.html)
- [AsyncAPI Specification 3.0.0, AsyncAPI Initiative](https://www.asyncapi.com/docs/reference/specification/v3.0.0)
- [Debezium Outbox Event Router](https://debezium.io/documentation/reference/stable/transformations/outbox-event-router.html)
- [Apache Kafka idempotent producer rationale, Apache Software Foundation](https://cwiki.apache.org/confluence/spaces/KAFKA/pages/38571308/Idempotent%2BProducer)
- [Event First Development: Smart Product Platform, Zalando Engineering](https://engineering.zalando.com/posts/2017/10/event-first-development---moving-towards-kafka-pipeline-applications.html)
- [Simplicity by Distributing Complexity, Zalando Engineering](https://engineering.zalando.com/posts/2018/01/simplicity-by-distributing-complexity.html)
- [Culinary Collaborations LLC traceability case study, GS1 US](https://documents.gs1us.org/adobe/assets/deliver/urn:aaid:aem:4dd121cf-a785-4cad-83f9-e1534a89bc00/Case-Study-Culinary-Collaborations-LLC.pdf)
- [Tractus-X EcoPass Operation View, Eclipse Tractus-X](https://eclipse-tractusx.github.io/docs-kits/26.03/kits/eco-pass-kit/software-operation-view/)
- [Tractus-X EcoPass Business Architecture, Eclipse Tractus-X](https://eclipse-tractusx.github.io/docs-kits/next/kits/eco-pass-kit/development-view/business-architecture/)
- [Akeneo GSM55 customer story](https://www.akeneo.com/customer-story/gsm55/)
- [Akeneo DELFINGEN customer case](https://www.akeneo.com/wp-content/uploads/2023/06/Delfingen-Customer-Story-1.pdf)
**What would change this answer:** a binding DPP-specific enterprise integration protocol that materially changes how source systems must publish into passports, or new evidence that changes the accepted separation between authority, event data and publication layers.

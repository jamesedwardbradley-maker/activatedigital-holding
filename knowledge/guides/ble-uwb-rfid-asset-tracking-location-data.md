# Can You Track Products with BLE or UWB Without Tracking People?

Source: https://activatedigital.ai/knowledge/guides/ble-uwb-rfid-asset-tracking-location-data
Last verified: 3 December 2026
Summary: BLE, UWB and RFID create different location evidence. Learn what each observation proves, what silence means and when asset tracking becomes people tracking.

## In 60 seconds

Yes. A business can track products or assets without necessarily creating a person-tracking system, but only if the architecture keeps observation, inference and person linkage separate.

- W3C defines browser geolocation accuracy as a radius with a **68%** confidence level (one standard deviation), for the hosting device rather than the product.
- Bluetooth RSSI is not a universal exact-distance measurement. Walls, bodies, orientation and device differences change readings.
- Bluetooth Channel Sounding arrived in Bluetooth Core 6.0. Core 6.2 and Core 6.3 added security and accuracy improvements.
- Under GDPR, location or proximity data becomes personal data where it relates to an identified or identifiable person. A product tag gives no immunity.
- Silence is not absence: a missed read can mean a receiver was down, propagation was poor or coverage had a gap.
BLE, UWB, RFID-style read events and device location create different kinds of evidence, with different uncertainty and coverage. The safest design is to collect the least precise spatial evidence that supports the decision, avoid unnecessary joins to people and retain location history only for as long as the purpose needs it.

A dot on a map looks like a fact. Often it is an inference assembled from a receiver, a radio method, uncertainty and a policy. The first job is to record what was actually observed. The second is to stop useful product tracking quietly turning into a history of where people have been.

A product tag does not create legal or privacy immunity. If a carried object is persistently linked to an identifiable person, repeated product-location events can become behavioural or personal data.

## What was actually observed?

Location systems fail when they store the conclusion but throw away the observation that created it.

A browser geolocation call, for example, returns location associated with the hosting device. W3C also defines the accuracy value as a radius with a 68% confidence level (one standard deviation). That is not the same as proving the exact location of the physical product being scanned.

Likewise, a BLE receiver that hears an advertisement has observed a radio transmission under particular conditions at a particular time. NIST’s work on BLE proximity estimation is a strong counterweight to overclaiming: signal strength is affected by environment, orientation, obstruction and radio conditions. Hearing a transmission does not, by itself, prove exact distance, continuous presence, ownership or human interaction.

This is the same discipline used in [what a scan actually tells you](https://activatedigital.ai/knowledge/evidence/what-a-scan-tells-you): record the observation first, then label the inference separately.

Keep enough context with each location observation to explain later what it does and does not prove.

## BLE, RFID, UWB and device location create different evidence

The mistake is to treat every technology as if it creates “location”. It does not. It creates an observation from which a location claim may be inferred.

| Method | Useful evidence class | What you can safely say | What you should not silently infer |
|---|---|---|---|
| Browser or phone geolocation | Device-associated coordinates plus accuracy estimate | The hosting device reported a location estimate at that time | The product itself was exactly there, or remained there afterwards |
| BLE advertisement | Receiver observed a transmission | This receiver heard this identifier or payload under these radio conditions | Exact distance, continuous presence, ownership or person interaction |
| BLE Direction Finding | Engineered angular evidence using antenna arrays | A managed receiver system can estimate direction more strongly than basic RSSI | That ordinary BLE scanning provides the same result |
| Bluetooth Channel Sounding | Fine-ranging inputs using PBR and RTT | Newer Bluetooth versions can support stronger ranging evidence | That every device implements the same distance algorithm, accuracy or security profile |
| UWB | Relative ranging and direction in supported implementations | UWB can provide strong ranging evidence in industrial and device ecosystems | That the word “UWB” itself guarantees secure ranging or a particular field accuracy |
| RFID-style portal/read-zone event | Reader or zone observation | The item was observed by a defined reader context or zone under the configured system | Exact continuous coordinates between reads, or absence when no read occurs |

The RFID row is deliberately framed at the event level rather than as a technology-buying comparison. If you need detailed event semantics such as read points, business steps and event context, that belongs with [EPCIS events versus product master data](https://activatedigital.ai/knowledge/product-data/epcis-events-vs-product-master-data).

## Why RSSI and silence are easy to overstate

### RSSI is not a ruler

Bluetooth RSSI is attractive because it is cheap to collect. It is also tempting to convert it into a precise distance number.

NIST’s proximity work shows why that can be misleading. The same physical separation can produce different signal-strength readings because of walls, bodies, orientation, multipath and device differences. A strong signal may be consistent with closeness, but it is not a universal exact-distance measurement.

Bluetooth Direction Finding is a different case because it uses engineered antenna arrays for Angle of Arrival or Angle of Departure positioning. Bluetooth Channel Sounding is different again, using phase-based ranging and round-trip timing. Even then, the final distance result depends on implementation, environment, device support and the security capabilities of the Bluetooth Core version in use.

The words “Bluetooth” or “Channel Sounding” are not, by themselves, a security guarantee.

### Silence is not absence

A missed observation can occur because the product was not there. It can also occur because the receiver was down, the scan interval missed the transmission, radio propagation was poor, the tag battery failed, the platform filtered the result or the coverage design had a gap.

So “not seen” should only become “absent” when the system can also establish the conditions under which the item *would* have been seen.

This is a denominator problem as much as a radio problem. A useful metric needs an eligible-observation denominator, not just a count of detections. The wider measurement pattern is covered in [the denominator problem](https://activatedigital.ai/knowledge/guides/measurement-denominators-scans-repairs-recalls-resale).

## Match the claim to the evidence

Use location evidence only at the level of precision and certainty the decision needs. A read shows an item met an observation system, not that it sat at an exact point or stayed there.

More precision is not automatically more truth, and it is not automatically more value.

## UWB and Channel Sounding can strengthen evidence, not abolish uncertainty

UWB is already used for precise relative ranging in supported smartphones, access systems and industrial real-time location systems. FiRa and Android documentation show mature implementation paths. But security depends on configuration and implementation rather than the UWB label alone. Peer-reviewed research has demonstrated weaknesses in unsafe or historical configurations, while current stacks include stronger timing and security mechanisms.

Apple makes the boundary especially clear in Nearby Interaction documentation: its distance output should not be relied upon as a secure-access decision by itself.

Bluetooth Channel Sounding is newer. Bluetooth Core 6.0 introduced the feature, while [Core 6.2](https://www.bluetooth.com/bluetooth-core-6-2-feature-overview/) and [Core 6.3](https://www.bluetooth.com/bluetooth-core-6-3-technical-overview/) added security and accuracy improvements. A product specification that merely says “supports Channel Sounding” is incomplete evidence unless the implementation and security profile are also known.

If spatial evidence is being used to grant a permission, stop here and hand the decision to the dedicated [proximity as permission](https://activatedigital.ai/knowledge/labs/product-proximity-permission) model. Range is an input. It is not entitlement.

## When product tracking becomes people tracking

The transition can be subtle.

A warehouse may start by locating tools. A logistics system may track returnable assets. A retailer may monitor carts or equipment. None of those purposes automatically means the organisation is tracking people.

But the risk changes once an asset is persistently linked to an employee, customer or household, once location is precise enough to infer movement or once the data is kept, reused or shared beyond the operational purpose. Review the privacy position at that point.

Under GDPR, location or proximity data becomes personal data where it relates to an identified or identifiable person. Repeated spatial events can support profiling of movement. Purpose limitation, data minimisation, accuracy and storage limitation then become architectural requirements, not just policy text.

For worker monitoring, the ICO also warns that consent is often not an appropriate lawful basis because of the power imbalance. Necessity, proportionality, transparency and, where required, impact assessment become central.

The detailed legal question belongs with [Digital Product Passports and personal data](https://activatedigital.ai/knowledge/passport/personal-data-and-gdpr). The engineering lesson here is simpler: do not assume an “asset tag” remains non-personal once the system persistently knows who carries it.

## Controls that reduce the tracking transition

Product tracking can be useful without building a centralised behavioural history.

Controls include:

- avoid joining product [identifiers](https://activatedigital.ai/knowledge/fields/identifiers) to named people unless the use case requires it
- use zone-level evidence instead of exact coordinates when a zone is enough
- keep raw observations for the shortest period that supports the operational purpose
- derive a business event, then discard unnecessary radio detail where appropriate
- separate operational asset views from HR or customer profiles
- limit who can query historical movement
- process some detection or unwanted-tracker logic on-device where that reduces centralisation
- create explicit rules for carried products and take-home assets
- record receiver coverage and health so missed reads are not converted into false absence
- rotate or minimise identifiers where the product-location use case does not require a long-lived public tracking handle
Apple and Google’s unwanted-tracker controls are useful evidence that object-finding networks need explicit anti-stalking design. The IETF DULT threat model reaches the same conclusion at protocol-threat level.

These controls reduce risk. They do not create legal immunity.

## How much precision do you need?

Use the least precise spatial evidence that reliably supports the decision.

Name the decision and what it costs to be wrong, then pick the weakest evidence that keeps that cost acceptable. Radio performance is site-specific, so pilot in the real environment.

So technology selection should not begin with “BLE or UWB?”. Begin with “what evidence does the decision need?”.

## Production examples and bounded economics

Industrial RTLS is already in production. Vendor and customer case studies describe UWB deployments at Toyota, SEG Automotive and Continental, Bluetooth-based tracking at Dyer Engineering and employee-location use cases at Enel.

These cases show that the systems can be deployed. They do not establish a universal business case.

The Toyota case reports a two-year payback, a 50% safety-stock reduction and 18,000 annual man-hours freed. The Dyer Engineering case estimates up to £10,000 per month of workflow savings. Both are useful deployment-specific figures, but neither is an independently audited market denominator. They should not be converted into a generic RTLS ROI claim.

A different pattern comes from Apple Find My and SITA’s baggage workflow. Users can share the location of a lost item with participating airlines for a controlled period. That is a real example of a product-location workflow designed with user-controlled sharing rather than an unrestricted central tracking feed. SITA’s reported outcomes still apply to the opted-in workflow and should not be generalised to all baggage.

For product events without an explicit scan, see [physical products creating events without being scanned](https://activatedigital.ai/knowledge/labs/product-events-without-manual-scan).

If the goal is to turn identity, location and time into clone, diversion or impossible-movement signals, hand off to [identity + location + time anomaly detection](https://activatedigital.ai/knowledge/labs/product-identity-event-history-anomalies). This article covers the spatial evidence semantics, not the anomaly logic.

## What to do now

Before buying a location technology, write one sentence describing the evidence the business decision needs.

Then:

- Store the observation and the inference separately.
- Preserve observer, method, time, uncertainty and coverage state.
- Do not use BLE RSSI as an exact-distance ruler.
- Treat “not observed” as unknown unless coverage makes absence inferable.
- Record the protocol and security version when fine ranging matters.
- Use the least precise evidence that safely supports the decision.
- Test whether the data becomes person-linked through persistence, granularity, retention or downstream joins.
- Increase governance before increasing precision when people become identifiable.
The goal is not a more accurate dot on a map. It is a spatial event whose meaning can still be defended when someone asks, “What did you actually observe?”

## Keep exploring

The questions this page usually raises next.

- [Related questionNext questionWhat Do EPCIS Events Add to Product Master Data?See what EPCIS event data adds to product master data: what happened, where, when, business step, disposition and transformation…→](https://activatedigital.ai/knowledge/product-data/epcis-events-vs-product-master-data)
- [CompareNext questionThe Denominator Problem: How to Measure Scans, Repairs, Recalls and ResaleMeasure scan, repair, recall and resale rates with the right eligible population, exposure rule and time window instead of dividing…→](https://activatedigital.ai/knowledge/guides/measurement-denominators-scans-repairs-recalls-resale)
- [Evidence behind thisNext questionWhen Does Product Proximity Become a Permission?See when UWB, Bluetooth or other proximity evidence can safely inform a product action, why proximity is not permission and what…→](https://activatedigital.ai/knowledge/labs/product-proximity-permission)
- [Related questionNext questionHow Can Product Presence Become a Business Event Without a Manual Scan?See how RFID reads and sensor measurements become governed business events through association, context, filtering and business…→](https://activatedigital.ai/knowledge/labs/product-events-without-manual-scan)

## Sources as at 3 December 2026

Key sources used for this article include:

- [W3C Geolocation for device-associated location, permission context and accuracy semantics.](https://www.w3.org/TR/geolocation/)
- [NIST BLE proximity research for RSSI uncertainty, false positives/negatives and the distinction between observation and exact distance.](https://www.nist.gov/publications/feasibility-covid-19-proximity-detection-using-bluetooth-low-energy-signals)
- [Bluetooth Direction Finding and Bluetooth Channel Sounding for engineered positioning and newer ranging mechanisms.](https://www.bluetooth.com/learn-about-bluetooth/feature-enhancements/direction-finding/)
[https://www.bluetooth.com/learn-about-bluetooth/feature-enhancements/channel-sounding/](https://www.bluetooth.com/learn-about-bluetooth/feature-enhancements/channel-sounding/)

- [FiRa UWB Technical FAQ, Android UWB and Apple Nearby Interaction for UWB ranging capability and security boundaries.](https://www.firaconsortium.org/resource-hub/technical-faq)
[https://developer.android.com/develop/connectivity/uwb](https://developer.android.com/develop/connectivity/uwb)

[https://developer.apple.com/documentation/NearbyInteraction](https://developer.apple.com/documentation/NearbyInteraction)

- [GDPR, the European Commission’s GDPR principles and ICO worker-monitoring guidance for personal-data, minimisation, retention and worker-monitoring boundaries.](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng)
[https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/principles-gdpr_en](https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/principles-gdpr_en)

[https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/employment/monitoring-workers/data-protection-and-monitoring-workers/](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/employment/monitoring-workers/data-protection-and-monitoring-workers/)

- [IETF DULT threat model plus Apple and Google unwanted-tracker controls for object-tracking abuse risks.](https://datatracker.ietf.org/doc/html/draft-ietf-dult-threat-model-05)
- [Named industrial RTLS case material from Toyota, SEG Automotive, Dyer Engineering and Enel as deployment evidence only, not independent ROI proof.](https://www.sewio.net/customer-projects/toyota-motors/)
[https://www.sewio.net/customer-projects/seg-automotive/](https://www.sewio.net/customer-projects/seg-automotive/)

[https://www.quuppa.com/case-studies/case-study-dyer-engineering/](https://www.quuppa.com/case-studies/case-study-dyer-engineering/)

[https://www.sewio.net/customer-projects/enel/](https://www.sewio.net/customer-projects/enel/)

**Boundary:** these sources establish what different spatial observations can support, how uncertainty enters the system and when product-location data can become person-linked. They do not establish that receiver observation equals exact position, that silence equals absence or that a technology label guarantees secure ranging.

**Last verified:** 3 December 2026.

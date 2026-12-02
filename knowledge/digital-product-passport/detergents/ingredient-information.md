# What Ingredient Information Must Be in a Detergent Digital Product Passport?

Source: https://activatedigital.ai/knowledge/digital-product-passport/detergents/ingredient-information
Last verified: 1 September 2026
Summary: What ingredient data must a detergent DPP contain under EU Regulation 2026/405? See intentionally added substances, microorganism rules and SDS exceptions.

## In 60 seconds

Yes. The adopted EU Detergents and Surfactants Regulation requires ingredient information in the Digital Product Passport for detergents and end-user surfactants.

- Regulation (EU) 2026/405 entered into force on 22 March 2026 and generally applies from **23 September 2029**.
- The DPP needs a full list of substances intentionally added, not every chemical. Carry-over preservatives are listed where they must appear on the label.
- Intentionally added microorganisms must be identified by genus, species and strain name or identification code.
- Concentration bands sit in the separate Annex IV ingredients data sheet. They are not a mandatory Annex VI DPP field.
- Not settled: Article 21(10)(d) still has to allocate actors to data, so not every ingredient field can be labelled public.
But the legally accurate answer is not "every chemical in the product".

The mandatory DPP dataset includes a **full list of substances intentionally added** to the detergent or end-user surfactant. Those substances must be identified using the substance-identification rules referenced from the EU Classification, Labelling and Packaging Regulation. Certain carry-over preservatives must also be listed when they are required to appear on the product label under the relevant rules.

Where microorganisms are intentionally added, the DPP must also identify them by **genus, species and strain name or identification code**. That requirement is conditional. It does not apply to every detergent.

There is also an exception. For **industrial or institutional detergents, and for surfactants**, the DPP requirement to provide the intentionally added substance list does not apply where equivalent information is provided through a Safety Data Sheet under Article 31 of REACH.

The Regulation generally applies from **[23 September 2029](https://activatedigital.ai/knowledge/digital-product-passport/timeline)**. The DPP is created for a **specific model** of detergent or end-user surfactant, although another applicable Union law can result in batch or item-level treatment.

The concentration bands used in the separate detergent ingredients data sheet are **not stated as mandatory Annex VI DPP fields**. They belong to a different information layer. The DPP ingredient rule and the wider detergent documentation regime overlap, but they are not the same thing.

**Legal basis:** Regulation (EU) 2026/405, particularly Articles 21 to 25 and 37, and Annex VI Part A(h) and (i).

## When does the Detergent DPP apply?

Regulation (EU) 2026/405 entered into force on **22 March 2026** and generally applies from **23 September 2029**.

The Regulation replaces the previous detergents regime and introduces the Digital Product Passport as part of the new product-information architecture.

Transitional provisions for products already placed on the market under the previous rules should not be read as changing the general 23 September 2029 application date for the new regime.

**The ingredient-related DPP requirements are adopted law now, but they generally apply from 23 September 2029.**

This is different from an ESPR product group that is still waiting for its final [delegated act](https://activatedigital.ai/knowledge/regulation/what-a-delegated-act-decides). The detergent passport data model already exists in adopted sector legislation.

For the broader category position, see **[Detergent and Surfactant Digital Product Passport Requirements](https://activatedigital.ai/knowledge/digital-product-passport/detergents)**.

## Which products are in scope for this ingredient question?

The DPP provisions apply to **detergents and end-user surfactants** within the scope of Regulation (EU) 2026/405.

The useful distinction is not simply consumer versus professional product. It is whether the product is a detergent or end-user surfactant covered by the Regulation, and whether any of the specific information exceptions or conditions apply.

That matters especially for:

- industrial or institutional detergents
- surfactants
- detergents containing intentionally added microorganisms
- products with carry-over preservatives that trigger relevant labelling requirements.
The DPP is normally associated with a **specific product model**. So it's better to think in terms of a controlled formulation and model record than a loose category-wide ingredient list.

## What ingredient information is actually required in the DPP?

Annex VI Part A sets out the mandatory passport information. The ingredient-specific requirements reduce to two core fields, each with conditions.

| Information | DPP status | What the law requires | Important qualifier |
|---|---|---|---|
| **Intentionally added substances** | Mandatory, subject to an exception | A full list of substances intentionally added to the detergent or end-user surfactant | Industrial/institutional detergents and surfactants can use the SDS route where equivalent information is provided under REACH Article 31 |
| **Carry-over preservatives** | Conditional | Listed where the preservative must appear on the label under the legal rules referenced by Annex VI | Do not treat every trace preservative or impurity as an automatic DPP field |
| **Intentionally added microorganisms** | Conditional | Genus, species and strain name or identification code | Applies only where microorganisms are intentionally added |
| **Concentration bands** | Not an Annex VI mandatory DPP field | Percentage ranges appear in the separate ingredients data sheet under Annex IV | Do not silently convert Annex IV documentation into passport data |
| **Broader microbiological test evidence** | Not an Annex VI mandatory DPP field | Other parts of the Regulation contain microorganism evidence and performance requirements | The DPP microorganism field is narrower than the full technical evidence set |

A broad statement such as "the detergent DPP contains ingredients" is directionally right but not precise enough for implementation.

## Intentionally added substances: what does that mean for the passport?

The adopted DPP requirement is framed around **substances intentionally added**.

The safest public interpretation is not "every chemical that can be detected in the finished product". The passport rule is tied to what has been intentionally introduced into the formulation, plus the specific carry-over preservative treatment described in Annex VI.

The Regulation also links substance identification to Article 18(3) of the CLP Regulation. So an ingredient record needs a controlled substance identity, not only a supplier nickname or internal shorthand.

For a product-data team, a useful source record would normally be capable of retaining:

- the substance identity used for regulatory purposes
- the product model or formulation to which it belongs
- the source document that supports the substance record
- whether it is intentionally added
- whether a carry-over preservative rule applies
- whether the SDS exception applies to that product context
- the date and version of the evidence.
That is a data-governance recommendation, not an additional legal field list.

### Does the DPP have to list every ingredient?

The Regulation uses the phrase **full list of substances intentionally added**. It is therefore reasonable to describe the passport as containing a comprehensive intentionally-added-substance list.

It is not safe to shorten that to "every ingredient" without qualification because that phrase can imply:

- every impurity
- every reaction product
- every trace contaminant
- every substance detectable by laboratory analysis
- every piece of composition information held elsewhere in technical documentation.
Those are not equivalent statements.

## Are concentration values required in the Detergent DPP?

Not as a mandatory Annex VI ingredient field.

This is an easy place to mix two legal information systems.

The Regulation's **ingredients data sheet** in Annex IV groups ingredients into percentage ranges, unless an exact concentration is given. That is part of the separate detergent technical/composition documentation architecture.

Annex VI, which defines the mandatory DPP dataset, requires the substance list but does **not** repeat those concentration ranges as a mandatory passport field.

So the safe distinction is:

**DPP REQUIREMENT** Full list of intentionally added substances, subject to the stated conditions and exception.

**REQUIRED / AVAILABLE UNDER ANOTHER LEGAL INFORMATION SYSTEM** Concentration ranges and other composition detail in the ingredients data sheet where that regime applies.

A business may choose to expose additional information through the [data carrier](https://activatedigital.ai/knowledge/passport/choosing-a-carrier-that-still-works), but Article 21 requires additional information to be clearly separated from the information required by the Regulation.

## Microorganisms: when does the requirement apply?

Not every detergent needs microorganism information.

The passport field is triggered where microorganisms have been **intentionally added**. In that case Annex VI requires the DPP to identify all intentionally added microorganisms by:

- taxonomic genus
- taxonomic species
- strain name or identification code.
The wider Regulation contains much more detailed rules for detergents containing microorganisms, including technical and safety requirements. Those broader requirements should not all be copied into the DPP simply because they exist in the same Regulation.

For example, technical documentation and microorganism-specific provisions can deal with matters such as strain deposition, methods and microbiological performance evidence. The mandatory passport field itself is narrower.

**DPP information is one regulatory layer. It is not the complete [technical file](https://activatedigital.ai/knowledge/product-data/technical-file-to-governed-product-data).**

For product-data architecture, microorganism attributes should be conditional, not hard-coded as required for every detergent model.

## The Safety Data Sheet exception

For industrial or institutional detergents and surfactants, the Annex VI point (h) intentionally added substance list does not apply **where equivalent information is provided by means of a Safety Data Sheet in accordance with Article 31 of REACH**.

That does not mean the DPP "replaces the SDS": the Regulation recognises an equivalent information route that can already exist for those products and avoids requiring the same substance list again in the DPP in that defined situation ([how the SDS exception works](https://activatedigital.ai/knowledge/digital-product-passport/detergents/dpp-vs-sds#what-exactly-is-the-annex-vi-sds-exception)).

The operational distinction should be stored explicitly:

| Question | Correct treatment |
|---|---|
| Does the product need a DPP? | Check the product's scope under Regulation (EU) 2026/405 |
| Does Annex VI(h) require the intentionally added substance list in this DPP? | Yes by default, but check the industrial/institutional or surfactant SDS exception |
| Does an SDS exist? | Evidence for the exception only if it provides the equivalent information under the specified REACH route |
| Does the DPP replace the SDS generally? | No |

So a system should keep the **passport field requirement** separate from the **supporting or alternative regulatory document**.

## The DPP is not the detergent's entire composition file

Several information layers can coexist under the Regulation.

### DPP information

Annex VI Part A defines the mandatory Digital Product Passport dataset. For ingredient purposes, that includes the intentionally added substance list and conditional microorganism information.

### Ingredients data sheet

Annex IV contains the ingredients data sheet and includes composition information such as percentage ranges and other details. This is not the same thing as the mandatory DPP dataset.

### Safety Data Sheet

For products within the relevant REACH SDS route, the Safety Data Sheet is a separate legal information system. Annex VI itself recognises that route through the industrial/institutional detergent and surfactant exception.

### Labelling information

The Regulation also has separate labelling rules. Some labelling information can be included digitally and Annex VI Part B allows certain labelling information to be included in the DPP. That should not be confused with the mandatory ingredient fields in Part A.

Don't merge all four layers into one giant "DPP ingredients" object.

Keep two data-model boundaries.

First, preservative and fragrance-allergen information can be condition-specific and can depend on thresholds or definitions from interacting rules. Keep the source rule, threshold semantics and evidence with the value rather than flattening them into an unqualified ingredient flag.

Second, where microorganisms are intentionally added, the DPP taxonomy does not replace the separate safety evidence required by Annex II or the legal analysis needed for any biocidal claim. So a microorganism entry can be a passport fact while its safety and claim evidence remain distinct records.

## Model-level context

Article 21 links the DPP to a **specific model** of detergent or end-user surfactant.

If a business uses one commercial name across materially different formulations, it should not assume that one undifferentiated ingredient record will satisfy a model-linked passport architecture.

Where other Union law requires a DPP at batch or item level, Regulation (EU) 2026/405 allows alignment with that level. But the detergent regime itself demonstrates that a DPP does not have to be item-level by default.

For the cross-category principle, see **[Digital Product Passport Requirements by Product Category](https://activatedigital.ai/knowledge/digital-product-passport)**.

## Is the ingredient information public?

Do not assume that every DPP field is automatically public to every actor.

Article 22 establishes free access to the DPP according to the actor's access rights and says consumers and other end users cannot be required to register or provide a password to access the DPP.

However, Article 21 also requires a Commission implementing act to allocate **which actors have access to which data** and to specify other technical details.

The safe current position:

- the access architecture is adopted and role-based
- consumers and end users have a no-registration/no-password access route
- the detailed actor-by-data allocation remains an implementation detail to be set under the Regulation.
Do not convert "the DPP can be accessed by consumers" into "every ingredient datum is necessarily public".

See **[Who Can See What in a Digital Product Passport](https://activatedigital.ai/knowledge/passport/who-sees-what)** for the wider access question.

Article 21(10)(d) still has to allocate actors to data. Until that technical rule is adopted, it is too strong to label every Annex VI ingredient field public to every reader.

For the related emergency-information layer, keep the UFI, poison-centre notification and Article 8(6) ingredients data sheet separate from DPP identity and access. The detailed comparison sits in **Does a Detergent Digital Product Passport Replace a Safety Data Sheet?**

## What product-data teams should prepare

The adopted law is specific enough to support practical preparation without inventing extra DPP fields.

### Prepare now

**A stable model and formulation relationship** Know which formulation belongs to which detergent or end-user surfactant model.

**Controlled substance identities** Do not rely on free-text ingredient descriptions if the regulatory identity can be controlled.

**Intentional-addition status** Be able to distinguish intentionally added substances from other forms of presence.

**Carry-over preservative logic** Capture the evidence that determines whether the preservative must be listed.

**SDS route and applicability** For industrial/institutional products and surfactants, record whether the Annex VI(h) exception is supported by an equivalent SDS.

**Conditional microorganism data** For products containing intentionally added microorganisms, keep genus, species and strain information structured and linked to the correct model.

**Evidence provenance** Retain the source, version, date and owner for the data that feeds the passport.

### Keep separate

Keep percentage bands, broader technical evidence and SDS content available in the regulatory record without automatically publishing all of it as mandatory DPP data.

See **[Is Your Product Data Ready for a DPP?](https://activatedigital.ai/knowledge/guides/the-data-you-already-have)** and **[Passport Evidence: How We Know, and What a Blank Means](https://activatedigital.ai/knowledge/evidence)** for the wider data-readiness and product-evidence questions.

## Common misconceptions

### "The Detergent DPP lists every chemical in the product"

Too broad. The adopted requirement is a full list of **intentionally added substances**, with specific treatment for carry-over preservatives and a defined SDS exception.

### "The DPP must publish the concentration of every ingredient"

Not as a mandatory Annex VI field. Percentage ranges sit in the separate Annex IV ingredients data sheet.

### "Every detergent must provide microorganism data"

No. The DPP microorganism field applies when microorganisms are intentionally added.

### "The DPP replaces the Safety Data Sheet"

No. The SDS remains a separate legal information mechanism. The Regulation uses it as an alternative route for equivalent substance information in a defined industrial/institutional detergent and surfactant case.

### "If information is required somewhere in the Regulation, it belongs in the DPP"

No. Annex VI defines the mandatory passport dataset. Other annexes and provisions contain technical documentation, labelling and safety requirements that remain separate unless the DPP rule incorporates them.

## Direct questions

### Does the Detergent DPP list every ingredient?

It requires a full list of substances intentionally added, subject to specific conditions and an SDS exception for defined industrial/institutional detergent and surfactant cases. That is more precise than saying "every ingredient".

### What does "intentionally added substance" mean here?

For the DPP, it is the legal category used by Annex VI to define the substance list. It should not be expanded by assumption to every trace substance or impurity detectable in the finished product.

### Are concentration values required in the DPP?

Not as mandatory Annex VI ingredient fields. The Regulation's separate ingredients data sheet contains percentage ranges.

### Does the DPP replace the Safety Data Sheet?

No. The SDS is a separate legal information system. In a defined industrial/institutional detergent and surfactant case, an SDS providing equivalent information can remove the need to repeat the Annex VI(h) substance list in the DPP.

### Does every detergent need microorganism information?

No. The passport must identify microorganisms when they are intentionally added.

### Is all ingredient information public?

Do not assume so. The Regulation establishes free access according to access rights, while detailed actor-by-data allocation is to be specified through implementation rules.

### When does the Detergent DPP apply?

Regulation (EU) 2026/405 generally applies from **23 September 2029**.

### What would change this page?

Re-check this resource if the Commission adopts the Detergent DPP implementing act under Article 21 that specifies detailed carrier, access and update arrangements, or if Annex VI or the relevant ingredient/microorganism provisions are amended.

*This is a regulatory information resource, not personalised legal advice. Product scope and obligations should be checked against the law applying to the specific product and operator.*

## Keep exploring

The questions this page usually raises next.

- [Related questionCross-category referenceDoes model-level mean every bottle needs its own passport?→](https://activatedigital.ai/knowledge/guides/granularity)
- [Broader questionCategory requirementsWhat are the full Detergent DPP requirements?→](https://activatedigital.ai/knowledge/digital-product-passport/detergents)
- [Related questionCross-category referenceIs every ingredient field public?→](https://activatedigital.ai/knowledge/passport/who-sees-what)
- [Related questionNext questionHow toy passports list fragrance allergensWhich fragrance allergens a toy passport must list under Regulation (EU) 2025/2509, and the main exclusions.→](https://activatedigital.ai/knowledge/digital-product-passport/toys/allergen-information)
- [Related questionActivateDigitalCheck a detergent's product dataPut one product in and see which facts are usable, unsupported or missing.→](https://activatedigital.ai/dpp-readiness-checker)

## Also worth reading

- [CompareSpecialist questionWhen an SDS can take the place of the Annex VI(h) substance listDoes a Detergent Digital Product Passport Replace a Safety Data Sheet?→](https://activatedigital.ai/knowledge/digital-product-passport/detergents/dpp-vs-sds)

## Sources and legal basis

**Primary source**

- [Regulation (EU) 2026/405 on detergents and surfactants, especially Articles 21 to 25 and 37, Annex II, Annex IV, Annex V and Annex VI.](https://eur-lex.europa.eu/eli/reg/2026/405/oj) EU law
- [Commission Implementing Regulation (EU) 2026/1778 on the Digital Product Passport Registry.](https://eur-lex.europa.eu/eli/reg_impl/2026/1778/oj) Implementing act
[https://eur-lex.europa.eu/eli/reg_impl/2026/1778/oj](https://eur-lex.europa.eu/eli/reg_impl/2026/1778/oj)

**Related Knowledge**

- [Detergent and Surfactant Digital Product Passport Requirements](https://activatedigital.ai/knowledge/digital-product-passport/detergents)
- [Digital Product Passport Requirements by Product Category](https://activatedigital.ai/knowledge/digital-product-passport)
- [Who Can See What in a Digital Product Passport](https://activatedigital.ai/knowledge/passport/who-sees-what)
- [Is Your Product Data Ready for a DPP?](https://activatedigital.ai/knowledge/guides/the-data-you-already-have)
- [Passport Evidence: How We Know, and What a Blank Means](https://activatedigital.ai/knowledge/evidence)

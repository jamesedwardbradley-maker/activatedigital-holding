# Digital Product Passport readiness checker

One product in. Know what is usable, unsupported and missing.

Readiness scored on the data you actually supplied, not against a field list nobody has published yet. [Build a textile passport from the data you already have](/knowledge/guides/the-data-you-already-have)

Last verified: 24 September 2026
Canonical: https://activatedigital.ai/dpp-readiness-checker

Action: Check readiness (https://activatedigital.ai/dpp-readiness-checker#main)

## The tool

The readiness tool runs in the page.

See also: What to do with the folder you already keep (https://activatedigital.ai/knowledge/evidence/documents)

**No GTIN yet?** GS1 UK issues GTINs in the UK, with the barcodes that carry them. Your own GTINs are recognised by retailers and marketplaces worldwide, and they're what the GS1 Digital Link on a passport is built from. [Get one from GS1 UK](https://www.gs1uk.org/about-us/membership/get-a-barcode)

## How the readiness check works

Give it a spreadsheet from your own system, or a single GTIN. It checks each product and shows where your data is ready or missing.

- **What you can give it** A CSV, TSV or Excel file exported from your own system, or one GTIN. Blank rows, totals and notes are cleaned out before anything is scored.
- **The categories it knows** Textiles and apparel, batteries, cosmetics, plus food and drink. A product it cannot place is checked as general product data and labelled that way, never scored against the wrong category.
- **Clear results** Each field shows whether it is ready or still needs attention.
- **Today and next** See what is ready today and what can be completed next.
- **What you take away** The fields still missing, each with the number of products it affects, and the whole assessment as a JSON file you can keep.

See also: Small business readiness, step by step (https://activatedigital.ai/knowledge/guides/small-business-dpp-readiness)
See also: The 22 textile readiness fields (https://activatedigital.ai/knowledge/fields)
See also: Requirements by product category (https://activatedigital.ai/knowledge/digital-product-passport)

## Readiness questions

- **Is my file uploaded?** No. A file is read in your browser and never leaves it. If you check a single GTIN, that number is sent to the Open Food Facts family of open databases to look for a public product record, and nothing else is.
- **Is this a compliance check?** No. It measures the state of your product information. It is not a legal certification or a conformity decision, because for most categories the final field list has not been published.
- **How many fields does it check?** A short set per category: the ones a product file usually carries. The full models go further, with 22 attributes for textiles and 32 fields for batteries, each battery field mapped to Regulation (EU) 2023/1542.
- **Why does a field I know the answer to say Needs input?** Some facts can only come from you or your supplier, such as battery chemistry, rated capacity or a cosmetics Responsible Person. The checker never counts those as something it can work out on its own.
- **What should I do with the result?** Fix the field that affects the most products first, then build the governed record with the evidence for each value kept beside it. Start in the workspace (https://activatedigital.ai/workspace?upload=1)

See also: Who to ask for missing data (https://activatedigital.ai/knowledge/guides/missing-product-information-small-business)

## What this tool settles

It runs where you are, on what you give it, and tells you the answer immediately. No account, no upload and no record kept.

**What it does not settle** This scores what you supplied. It is not an assessment against a final universal legal field list, because for most categories there is not one yet. Small business readiness (https://activatedigital.ai/knowledge/guides/small-business-dpp-readiness)

See also: What a tech pack already establishes (https://activatedigital.ai/knowledge/digital-product-passport/textiles/tech-pack-dpp-readiness)
See also: Footwear data readiness (https://activatedigital.ai/knowledge/digital-product-passport/footwear/product-data-dpp-readiness)

## Now do it properly

The same evidence, governed, with the basis for every value kept beside it. Build the record (https://activatedigital.ai/workspace?upload=1)

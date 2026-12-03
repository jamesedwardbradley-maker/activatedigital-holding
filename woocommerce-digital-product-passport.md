# WooCommerce Digital Product Passport

Your WooCommerce store is the starting point, not the finish line.

We read your products and variations as they are, our engine builds the passport, then asks only for what your shop never had a field for. Your first 5 passports are free. [Which system owns each fact](/knowledge/product-data/which-system-owns-each-fact)

Last verified: 28 October 2026
Canonical: https://activatedigital.ai/woocommerce-digital-product-passport

Action: Install from WordPress.org (https://wordpress.org/plugins/activatedigital-digital-product-passports-for-woocommerce/)

## Proof

- **Connect: 20+ ways to connect your data** WooCommerce is one button.
- **Build: You answer only what only you can know** Each value keeps its source.
- **{Activate}: 1 product is enough to start** Live at its GS1 Digital Link.

## Install the WooCommerce plugin

The free ActivateDigital plugin for WordPress. It adds one page under WooCommerce that tells you what to do next, lets you connect your shop on WooCommerce's own approval screen and shows a Digital Product Passport badge on each product once its passport is published.

[Install from WordPress.org](https://wordpress.org/plugins/activatedigital-digital-product-passports-for-woocommerce/) Live on WordPress.org · WordPress 6.5 or later, WooCommerce 8.0 or later, PHP 7.4 or later

1. In WordPress, open **Plugins** in the left menu.
2. Press **Add Plugin** at the top of the Plugins page (Add New in older WordPress).
3. Search for **ActivateDigital Digital Product Passports**, press **Install Now**, then **Activate**.

Then open WooCommerce, ActivateDigital Digital Product Passports and press Connect this shop. Sign in or create an ActivateDigital account, then approve access on WooCommerce's own screen. Review the products found, answer what is left, approve and publish.

**No GTIN yet?** GS1 UK issues GTINs in the UK, with the barcodes that carry them. Your own GTINs are recognised by retailers and marketplaces worldwide, and they're what the GS1 Digital Link on a passport is built from. [Get one from GS1 UK](https://www.gs1uk.org/about-us/membership/get-a-barcode)

## From your shop to a live passport, in three steps

WooCommerce is a shop, not a product master. So we treat what it holds as evidence, and Connect, Build and Activate do the rest.

- **01 Connect: Products, variations, custom fields** Read over the store's own REST API, page by page, or from a CSV export. Spec sheets, certificates and photos can come in beside it.
- **02 Build: Our engine builds the passport** Each value keeps its source, including the custom field key it came from. You review, approve and add the finishing touches.
- **03 Activate: Live in one click** Click Print and the passport goes live on dppcode.org at its GS1 Digital Link, with the Product Pack for buyers and partners.

**Put it to work.** The passport may be all you need. The same identity can also carry protection (https://activatedigital.ai/activate-track) and measurement (https://activatedigital.ai/activate-measure), both in beta, if you choose them.

See also: The whole journey on the homepage (https://activatedigital.ai/#how-it-works)
See also: How we build a passport from a handful of inputs (https://activatedigital.ai/knowledge/guides/the-data-you-already-have)
See also: What a GS1 Digital Link is (https://activatedigital.ai/knowledge/fields/gs1-digital-link)

## A passport engine, not another compliance form.

The engine does the research. You confirm the facts. Every textile passport runs through the same machine, and this is what it brings to each one.

- **22** dedicated resolvers, one for every attribute in the textile model
- **12** governed calculation methods, Ecobalyse among them
- **24** official sources in its register, from EUR-Lex to HMRC and GS1
- **9** evidence routes tried in a fixed order, with your input near the end
- **175** plausibility rules checking its own answers
- **4** evidence states, so nothing has to be faked
- **442** decisions made across 10 test products before the merchant answered anything
- **5,000+** automated tests behind the engine

We resolve. We don't just autofill.

See also: The full methodology (https://activatedigital.ai/methodology)
See also: How we build a passport from a handful of inputs (https://activatedigital.ai/knowledge/guides/the-data-you-already-have)

## What WooCommerce has no field for

This is the part a generic integration page won't tell you, and it decides how much the engine has to ask you.

- **Barcode** WooCommerce added global_unique_id in 9.2 for identifiers such as GTIN, UPC, EAN and ISBN. Fill it. A valid GTIN lets the engine resolve far more of the passport.
- **Commodity code** No dedicated field in core. Stores may keep one in custom or meta fields, attributes or plugin data. We find it wherever it sits.
- **Country of origin** No dedicated field either. Wherever your store keeps it, the source stays attached to the value when it's read. Country of origin and why it needs evidence (https://activatedigital.ai/knowledge/fields/country-of-origin)
- **Composition** Three possible homes and none of them governed: a custom field, a product attribute such as Material, or the description, which is prose.
- **Brand** Brands became part of core in 9.6, and there's no vendor field. Older stores may carry brand through extensions or custom taxonomies.
- **Product type** Simple or variable, which describes the listing rather than the garment. Your categories are the nearest thing, under names you chose.
- **Weight** A number with no unit beside it. The unit is one store setting, so a weight can't be used until the unit is stated.

None of that is a fault in WooCommerce. It's what a shop is for. It does mean a Woo catalogue starts further back than Shopify, which carries origin and commodity codes natively.

See also: Your first product identifier: GTIN, SKU and barcode (https://activatedigital.ai/knowledge/guides/first-product-identifier-small-business)
See also: What an EU online listing must show (https://activatedigital.ai/knowledge/regulation/gpsr-online-listing-product-information)

### One code, and everything standing behind it

The code on the box is the easy part. What makes it worth scanning is the live record underneath, and where every value in it came from.

## How the connection works

Install the free ActivateDigital plugin in WordPress, then connect from WooCommerce, ActivateDigital Digital Product Passports. ActivateDigital reads the products and variations already in your store. Nothing is retyped, and the plugin shows a Digital Product Passport badge on each product page that links to its live passport.

- **Connected**: press Connect this shop, sign in and approve on WooCommerce's own screen. Your products and variations are read into the console.
- **Export**: your products out of WooCommerce as a CSV or an Excel file, read the same way.

The plugin is live on WordPress.org. Install it from the listing, or start from an export today.

Textiles and batteries are in live beta. The Workspace says which other categories are in build.

See also: See it in a live WooCommerce shop (https://woo.activatedigital.ai)
See also: Where a passport goes on a product page (https://activatedigital.ai/knowledge/guides/dpp-ecommerce-product-page)
See also: The plugin terms and prices (https://activatedigital.ai/terms)

## Why this rather than a WooCommerce passport plugin

A plugin lives inside one store. The problem you have is that your product truth needs to outlive any single channel.

- **A custom field can't be relied on across stores** A custom field whose key you chose is still evidence. It's read, and the key is recorded with it. It isn't a governed field, because the next store calls it something else. Other side: So a custom field value carries its origin and faces the same test as any other evidence. The data you already have (https://activatedigital.ai/knowledge/guides/the-data-you-already-have)
- **A variable product is one product** Its variations are the versions you sell. Which of them a passport belongs to is a question about the product, not the store's data model. Other side: Get that line wrong and you publish too many passports or too few. Where the line falls (https://activatedigital.ai/knowledge/digital-product-passport/textiles/product-variant-batch-item-data)
- **Conflict and absence are both states** Conflicts and missing facts are shown for you to resolve. Other side: Better data later? Upload it and run the engine again.
- **Published passport links return to your shop** When you publish, ActivateDigital writes the passport address onto the product and each variation with its own barcode. The plugin shows the passport badge on the product page. Other side: No copying is needed. Titles, prices, stock and descriptions are unchanged.

## What this is today

One governed record, built from a store that was never designed to hold a passport, with every value carrying where it came from. It's deliberately not dressed up as native coverage.

**Where a Woo catalogue starts** Further back than Shopify, which carries origin and commodity codes natively. A GTIN in global_unique_id closes much of that gap. Product identifiers and what they cost (https://activatedigital.ai/knowledge/fields/identifiers)

See also: Where passport data actually lives (https://activatedigital.ai/knowledge/regulation/where-passport-data-lives)

## Bring one product and see the gap

One product is enough to see which passport facts your shop already answers and which it never had a field for.

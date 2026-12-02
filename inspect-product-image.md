# Drop in an image. See what a machine can actually read.

Metadata, identity and what has already been stripped out of the file by whatever handled it last. [Product fact observability](/knowledge/evidence/small-business-product-fact-observability)

Last verified: 24 September 2026
Canonical: https://activatedigital.ai/inspect-product-image

Action: Inspect an image (https://activatedigital.ai/inspect-product-image#main)

## The tool

The image-inspect tool runs in the page.

See also: Where a certification can live (https://activatedigital.ai/knowledge/evidence/where-a-textile-certification-can-live)

**No GTIN yet?** GS1 UK issues GTINs in the UK, with the barcodes that carry them. Your own GTINs are recognised by retailers and marketplaces worldwide, and they're what the GS1 Digital Link on a passport is built from. [Get one from GS1 UK](https://www.gs1uk.org/about-us/membership/get-a-barcode)

## What the inspector reads

Drop in a PNG or JPEG. The inspector looks for product identity in the file's metadata and shows you exactly what a machine would find there.

- **Product name, brand and GTIN** Read from the XMP packet: the title, the creator and the PLUS Product in Image entry.
- **Digital Link and product URL** Any links written into the file, so you can check they point where you expect.
- **Other metadata** The inspector checks supported metadata and tells you what it finds.
- **The raw packet** Open it to see the metadata exactly as it sits in the file.

See also: What a scan tells you (https://activatedigital.ai/knowledge/evidence/what-a-scan-tells-you)

## Image inspector questions

- **Why does it say no product identity was found?** Usually because nothing was ever written, or because a platform stripped it when the image was uploaded. The picture itself is fine. Write the identity in (https://activatedigital.ai/product-image-metadata) and check again.
- **Which files can it read?** PNG and JPEG. Other formats have no metadata block this tool reads, and it tells you so.
- **Does it show camera data?** No. It looks for product identity only. Camera settings, location and other EXIF fields are not shown.
- **Is my image uploaded?** No. The file is read in your browser and nothing is sent anywhere.
- **How do I test a marketplace or social upload?** Write identity into a copy of the image, upload it, download what the platform serves back and drop that file in here. What the inspector finds is what survived.

See also: What product data AI shopping agents need (https://activatedigital.ai/knowledge/guides/ai-shopping-agents-product-data)

## What this tool settles

It runs where you are, on what you give it, and tells you the answer immediately. No account, no upload and no record kept.

**What it does not settle** It reports what is in the file you gave it. An empty result usually means a platform re-encoded the image, not that the identity was never written. What a scan tells you (https://activatedigital.ai/knowledge/evidence/what-a-scan-tells-you)

See also: Whether AI shopping agents read passport data (https://activatedigital.ai/knowledge/passport/who-decides-what-your-product-is-made-of)

## Nothing there?

Write the identity in and run it again. Add product identity (https://activatedigital.ai/product-image-metadata)

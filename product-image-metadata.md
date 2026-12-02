# Put product identity inside the image. Nothing about it looks different.

The identity travels with the file, so a machine reading the picture can tell you which product it is. [Helping an agent act on a specific product](/knowledge/guides/ai-agent-act-on-specific-product)

Last verified: 24 September 2026
Canonical: https://activatedigital.ai/product-image-metadata

Action: Add product identity (https://activatedigital.ai/product-image-metadata#main)

## The tool

The image-embed tool runs in the page.

See also: What a scan tells you (https://activatedigital.ai/knowledge/evidence/what-a-scan-tells-you)

**No GTIN yet?** GS1 UK issues GTINs in the UK, with the barcodes that carry them. Your own GTINs are recognised by retailers and marketplaces worldwide, and they're what the GS1 Digital Link on a passport is built from. [Get one from GS1 UK](https://www.gs1uk.org/about-us/membership/get-a-barcode)

## What gets written into the file

Every field is optional. Fill in what you have and it goes into the image as standard metadata, in a form other software already knows how to read.

- **Product name and brand** Written as the title and creator in an XMP packet, the metadata format most image software reads.
- **GTIN** Written as a PLUS Product in Image entry, the published standard field for naming a product shown in a picture.
- **Digital Link** Where a scan of the product resolves. Leave it empty and it is built from the GTIN on GS1's resolver at id.gs1.org.
- **Product URL** The page the product lives on, kept beside the Digital Link so a reader can find both.
- **PNG and JPEG** Product identity is added as standard metadata that compatible software can read. Any existing XMP packet is replaced. The image data itself is not re-encoded.

See also: Helping an agent act on a specific product (https://activatedigital.ai/knowledge/guides/ai-agent-act-on-specific-product)

## Image metadata questions

- **Does the picture change?** No. Only the metadata around the image data changes, so it looks exactly as it did.
- **Is my image uploaded?** No. It is read and rewritten in your browser, and you download the new file.
- **Do I need a GTIN?** No. A GTIN is what makes the identity unambiguous, so add it if the product has one. Check it first (https://activatedigital.ai/gtin-checker)
- **Will it survive being uploaded somewhere?** Not always. Many platforms re-encode images and strip metadata on the way through. Upload the file where you need it, download what the platform serves back and run that through the image inspector (https://activatedigital.ai/inspect-product-image) to see what survived.
- **Why put identity in an image at all?** Pictures get copied, shared and passed to software a long way from the page they came from. Identity inside the file lets whatever finds the picture tell which product it shows and where its record lives.

See also: What product data AI shopping agents need (https://activatedigital.ai/knowledge/guides/ai-shopping-agents-product-data)

## What this tool settles

It runs where you are, on what you give it, and tells you the answer immediately. No account, no upload and no record kept.

**What it does not settle** Metadata can be stripped. Platforms re-encode images and many remove everything on the way through, so treat this as identity that survives where it survives, not as permanent. What a machine can actually read (https://activatedigital.ai/knowledge/evidence/what-a-scan-tells-you)

## Check it survived

Run the file back through the inspector and see what a machine still reads. Inspect an image (https://activatedigital.ai/inspect-product-image)

# GTIN in. GS1 Digital Link and QR out.

Build the address a scan resolves to, and read back what it encodes, before anything is printed. [What happens when you scan](/knowledge/passport/what-happens-when-you-scan)

Last verified: 24 September 2026
Canonical: https://activatedigital.ai/gs1-digital-link-generator

Action: Build a Digital Link (https://activatedigital.ai/gs1-digital-link-generator#main)

## The tool

The digital-link tool runs in the page.

See also: How the Digital Link is put together (https://activatedigital.ai/knowledge/fields/gs1-digital-link)

**A Digital Link starts with your GTIN.** GS1 UK issues GTINs in the UK, with the barcodes that carry them. Use your own, so the link on the pack points at a product only you can speak for. [Get one from GS1 UK](https://www.gs1uk.org/about-us/membership/get-a-barcode)

## What a GS1 Digital Link is

A web address that carries the same identifiers a barcode does, so one QR code can be scanned at the till and opened on a phone.

- **How it reads** https://id.example.com/01/09506000134352/10/ABC123 says: GTIN 09506000134352 (key 01), batch ABC123 (key 10). A serial number would add /21/ and the serial. The keys are the same GS1 Application Identifiers used in GS1-128 and DataMatrix.
- **Whose domain** Yours, or a resolver you choose. The domain is where a scan lands, so it decides who controls what the code points to for the life of the product.
- **QR code or DataMatrix** Both can carry it. A QR code with a Digital Link opens on any phone camera. Retail tills are moving to read 2D codes under GS1's Ambition 2027.
- **Digital Link and a passport** A Digital Product Passport needs a data carrier that resolves to the passport. A GS1 Digital Link is a common way to do that, though the regulation does not mandate one standard for every category.

See also: The 2027 move to 2D barcodes (https://activatedigital.ai/knowledge/passport/ambition-2027-2d-barcodes)
See also: GS1 Application Identifiers in a passport (https://activatedigital.ai/knowledge/fields/gs1-application-identifiers-dpp)

## Digital Link questions

- **Do I need my own resolver?** Not to start. Leave the resolver empty and the link uses GS1's own resolver at id.gs1.org. Put your own domain in when you want to decide where a scan lands for the life of the product.
- **Why is my GTIN 14 digits in the link?** The standard carries a 14-digit GTIN. A shorter one gets leading zeros, which do not change the number, so a 13-digit EAN and its padded form are the same product.
- **Is the GTIN checked first?** Yes. A number with a wrong check digit is refused rather than turned into a code, and where one digit is the problem the tool shows the number that would be valid.
- **What can I download?** The QR code as PNG or SVG, the identity as a JSON file, or all of it together with the link as one ZIP.
- **Can I add a batch or serial number?** Not here. This builds the product-level link from the GTIN. A batch adds /10/ and a serial adds /21/ after it, as the example above shows, and both belong to the record behind the product rather than to the artwork.
- **Will an ordinary phone open it?** Yes. A QR code holding a Digital Link reads as a web address in any phone camera. What the person sees next is decided by the resolver and the page it sends them to.

See also: QR Code vs Data Matrix vs GS1 DataMatrix (https://activatedigital.ai/knowledge/passport/2d-product-identity-map)

## What this tool settles

It runs where you are, on what you give it, and tells you the answer immediately. No account, no upload and no record kept.

**What it does not settle** This builds the URI and the symbol. It does not register an identity, and it does not guarantee that a resolver or a resource exists at the other end. Choosing a carrier that still works (https://activatedigital.ai/knowledge/passport/choosing-a-carrier-that-still-works)

## The address is the part worth settling

Settle it before the symbol, not after, and check whether PPWR packaging information can share one carrier (https://activatedigital.ai/knowledge/regulation/packaging-ppwr). Build the governed record behind it (https://activatedigital.ai/textile-digital-product-passport-software)

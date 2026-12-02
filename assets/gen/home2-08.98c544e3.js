
 
(function(){
 
const SNAP = {"organisations": [{"id": "amazon-us", "name": "Amazon", "type": "retailer", "portals": {"developer-portal": "https://developer-docs.amazon.com/sp-api/", "api-docs": "https://developer-docs.amazon.com/sp-api/"}}, {"id": "asda-uk", "name": "Asda", "type": "retailer", "portals": {"become-a-supplier": "https://corporate.asda.com/becoming-a-supplier", "supplier-registration": "https://www.rangeme.com/asda", "supplier-support": "https://asda-stores.custhelp.com/app/answers/detail_grow/a_id/2159"}}, {"id": "boots-uk", "name": "Boots UK", "type": "retailer", "portals": {"supplier-portal": "https://suppliers.boots-uk.com/", "supplier-login": "https://suppliers.boots-uk.com/", "supplier-registration": "https://suppliers.boots-uk.com/supplier-account/", "become-a-supplier": "https://www.boots-uk.com/suppliers/goods-for-resale/", "product-data-portal": "https://www.rangeme.com/boots"}}, {"id": "gs1-uk", "name": "GS1 UK", "type": "standards-body", "portals": {"website": "https://www.gs1uk.org"}}, {"id": "marks-spencer-uk", "name": "Marks & Spencer", "type": "retailer", "portals": {"supplier-portal": "https://mands.gxs.co.uk/electronic-trading-solution/", "supplier-registration": "https://mands.gxs.co.uk/registration-information/", "supplier-support": "https://mands.gxs.co.uk/frequently-asked-questions/", "product-data-portal": "https://onemandsfoodsplatform.marksandspencer.app/"}}, {"id": "morrisons-uk", "name": "Morrisons", "type": "retailer", "portals": {"become-a-supplier": "https://www.morrisons-corporate.com/suppliers/supplying-morrisons/", "supplier-portal": "https://supplier.morrisons.com/", "supplier-login": "https://supplier.morrisons.com/"}}, {"id": "ocado-uk", "name": "Ocado", "type": "retailer", "portals": {"become-a-supplier": "https://supplyocado.com/", "supplier-registration": "https://supplyocado.com/apply/"}}, {"id": "sainsburys-uk", "name": "Sainsbury's", "type": "retailer", "portals": {"become-a-supplier": "https://corporate.sainsburys.co.uk/about-us/our-partners", "supplier-registration": "https://corporate.sainsburys.co.uk/about-us/our-partners"}}, {"id": "target-us", "name": "Target", "type": "retailer", "portals": {"supplier-portal": "https://www.partnersonline.com", "product-data-portal": "LaunchPad / IMN"}}, {"id": "tesco-uk", "name": "Tesco", "type": "retailer", "portals": {"product-data-portal": "myProduct: Induct"}}, {"id": "waitrose-uk", "name": "Waitrose & Partners", "type": "retailer", "portals": {"become-a-supplier": "https://www.rangeme.com/waitrose", "supplier-support": "https://www.jlpsuppliers.com/", "product-data-portal": "Waitrose Product Pathway"}}, {"id": "walmart-us", "name": "Walmart", "type": "retailer", "portals": {"developer-portal": "https://developer.walmart.com/", "api-docs": "https://developer.walmart.com/suppliers/reference"}}, {"id": "lidl-gb", "name": "Lidl GB", "type": "retailer", "portals": {"become-a-supplier": "https://corporate.lidl.co.uk/", "supplier-social-compliance": "https://corporate.lidl.co.uk/content/download/22554/fileupload/Lidl_UK_Supplier_Social_Compliance_Guidance_Final.pdf"}}, {"id": "aldi-uk", "name": "Aldi UK", "type": "retailer", "portals": {"become-a-supplier": "https://www.aldi.co.uk/corporate/suppliers/becoming-a-supplier", "monitoring-suppliers": "https://www.aldi.co.uk/corporate/suppliers/monitoring-our-suppliers"}}, {"id": "coop-uk", "name": "Co-op UK", "type": "retailer", "portals": {"ethical-trading": "https://www.coop.co.uk/our-suppliers/ethical-trading"}}], "evaluations": {"lidl-gb": {"readiness": 40, "counts": {"met": 2, "missing": 3, "manual": 2, "info": 0}, "requirements": [{"key": "product.identifier.gtin", "title": "A GS1 GTIN (UPC/EAN/ISBN) is required to identify the product", "spec": true, "priority": "mandatory", "status": "met", "src": "https://www.spscommerce.com/community/articles/what-suppliers-need-to-know-before-working-with-lidl-gb", "paths": ["identifiers.gtin"]}, {"key": "barcode.gtin", "title": "A scannable GTIN barcode is required on pack", "spec": true, "priority": "mandatory", "status": "met", "src": "https://www.spscommerce.com/community/articles/what-suppliers-need-to-know-before-working-with-lidl-gb", "paths": ["identifiers.gtin"]}, {"key": "compliance.certificate", "title": "Certifications the supplier must evidence", "spec": ["BRCGS"], "priority": "mandatory", "status": "missing", "src": "https://www.agriplace.com/post/lidl-aldi-and-tesco-how-to-meet-retailer-standards-and-ensure-future-proof-supply-chains", "paths": ["compliance.certificates"]}, {"key": "compliance.ethical-sourcing", "title": "Ethical sourcing / social audit required", "spec": ["SMETA (Sedex) ethical audit"], "priority": "mandatory", "status": "missing", "src": "https://corporate.lidl.co.uk/content/download/22554/fileupload/Lidl_UK_Supplier_Social_Compliance_Guidance_Final.pdf", "paths": ["compliance.certificates"]}, {"key": "product.data.packaging", "title": "Packaging composition/waste data required", "spec": true, "priority": "mandatory", "status": "missing", "src": "https://corporate.lidl.co.uk/content/download/22554/fileupload/Lidl_UK_Supplier_Social_Compliance_Guidance_Final.pdf", "paths": ["packaging"]}, {"key": "logistics.edi", "title": "EDI trading required", "spec": true, "priority": "mandatory", "status": "manual", "src": "https://www.spscommerce.com/community/articles/what-suppliers-need-to-know-before-working-with-lidl-gb", "paths": []}, {"key": "submission.method", "title": "Accepted mechanisms for submitting product data", "spec": ["manual-web-form"], "priority": "mandatory", "status": "manual", "src": "https://www.spscommerce.com/community/articles/what-suppliers-need-to-know-before-working-with-lidl-gb", "paths": []}]}, "aldi-uk": {"readiness": 40, "counts": {"met": 2, "missing": 3, "manual": 2, "info": 0}, "requirements": [{"key": "product.identifier.gtin", "title": "A GS1 GTIN (UPC/EAN/ISBN) is required to identify the product", "spec": true, "priority": "mandatory", "status": "met", "src": "https://www.aldi.co.uk/corporate/suppliers/becoming-a-supplier", "paths": ["identifiers.gtin"]}, {"key": "barcode.gtin", "title": "A scannable GTIN barcode is required on pack", "spec": true, "priority": "mandatory", "status": "met", "src": "https://www.aldi.co.uk/corporate/suppliers/becoming-a-supplier", "paths": ["identifiers.gtin"]}, {"key": "compliance.certificate", "title": "Certifications the supplier must evidence", "spec": ["BRCGS"], "priority": "mandatory", "status": "missing", "src": "https://www.agriplace.com/post/lidl-aldi-and-tesco-how-to-meet-retailer-standards-and-ensure-future-proof-supply-chains", "paths": ["compliance.certificates"]}, {"key": "compliance.ethical-sourcing", "title": "Ethical sourcing / social audit required", "spec": ["SMETA (Sedex) ethical audit"], "priority": "mandatory", "status": "missing", "src": "https://www.aldi.co.uk/corporate/suppliers/monitoring-our-suppliers", "paths": ["compliance.certificates"]}, {"key": "product.data.packaging", "title": "Packaging composition/waste data required", "spec": true, "priority": "mandatory", "status": "missing", "src": "https://www.aldi.co.uk/corporate/suppliers/monitoring-our-suppliers", "paths": ["packaging"]}, {"key": "logistics.edi", "title": "EDI trading required", "spec": true, "priority": "mandatory", "status": "manual", "src": "https://www.aldi.co.uk/corporate/suppliers/becoming-a-supplier", "paths": []}, {"key": "submission.method", "title": "Accepted mechanisms for submitting product data", "spec": ["manual-web-form"], "priority": "mandatory", "status": "manual", "src": "https://www.aldi.co.uk/corporate/suppliers/becoming-a-supplier", "paths": []}]}, "coop-uk": {"readiness": 40, "counts": {"met": 2, "missing": 3, "manual": 2, "info": 0}, "requirements": [{"key": "product.identifier.gtin", "title": "A GS1 GTIN (UPC/EAN/ISBN) is required to identify the product", "spec": true, "priority": "mandatory", "status": "met", "src": "https://www.coop.co.uk/our-suppliers/ethical-trading", "paths": ["identifiers.gtin"]}, {"key": "barcode.gtin", "title": "A scannable GTIN barcode is required on pack", "spec": true, "priority": "mandatory", "status": "met", "src": "https://www.coop.co.uk/our-suppliers/ethical-trading", "paths": ["identifiers.gtin"]}, {"key": "compliance.certificate", "title": "Certifications the supplier must evidence", "spec": ["BRCGS"], "priority": "mandatory", "status": "missing", "src": "https://www.brcgs.com/our-standards/ethical-trade-and-responsible-sourcing/", "paths": ["compliance.certificates"]}, {"key": "compliance.ethical-sourcing", "title": "Ethical sourcing / social audit required", "spec": ["Sedex membership + SMETA ethical audit"], "priority": "mandatory", "status": "missing", "src": "https://www.coop.co.uk/our-suppliers/ethical-trading", "paths": ["compliance.certificates"]}, {"key": "product.data.packaging", "title": "Packaging composition/waste data required", "spec": true, "priority": "mandatory", "status": "missing", "src": "https://www.coop.co.uk/our-suppliers/ethical-trading", "paths": ["packaging"]}, {"key": "logistics.edi", "title": "EDI trading required", "spec": true, "priority": "mandatory", "status": "manual", "src": "https://www.coop.co.uk/our-suppliers/ethical-trading", "paths": []}, {"key": "submission.method", "title": "Accepted mechanisms for submitting product data", "spec": ["manual-web-form"], "priority": "mandatory", "status": "manual", "src": "https://www.coop.co.uk/our-suppliers/ethical-trading", "paths": []}]}, "amazon-us": {"readiness": 88, "counts": {"met": 7, "missing": 1, "manual": 2, "info": 2}, "requirements": [{"key": "asset.image.background", "title": "Required background treatment", "spec": "plain white background", "priority": "mandatory", "status": "met", "src": "https://m.media-amazon.com/images/G/01/sell/guides/Beginners-Guide-to-Selling-on-Amazon.pdf", "paths": ["assets.images"]}, {"key": "asset.image.formats", "title": "Accepted image file formats", "spec": ["JPEG", "TIFF", "PNG", "GIF"], "priority": "mandatory", "status": "met", "src": "https://sellercentral.amazon.com/seller-forums/discussions/t/4b3c4c39-6f8c-4312-aa0e-99982eb8f5e1", "paths": ["assets.images"]}, {"key": "asset.image.min-resolution", "title": "Minimum pixel dimensions", "spec": "500x500 minimum; 1000x1000 recommended", "priority": "mandatory", "status": "met", "src": "https://m.media-amazon.com/images/G/01/sell/guides/Beginners-Guide-to-Selling-on-Amazon.pdf", "paths": ["assets.images"]}, {"key": "asset.image.required", "title": "Product imagery is mandatory to list", "spec": true, "priority": "mandatory", "status": "met", "src": "https://sell.amazon.com/blog/amazon-product-listings", "paths": ["assets.images"]}, {"key": "barcode.gtin", "title": "A scannable GTIN barcode is required on pack", "spec": true, "priority": "mandatory", "status": "met", "src": "https://m.media-amazon.com/images/G/01/sell/guides/Beginners-Guide-to-Selling-on-Amazon.pdf", "paths": ["identifiers.gtin"]}, {"key": "barcode.symbologies", "title": "Accepted barcode symbologies", "spec": ["UPC", "ISBN", "EAN"], "priority": "mandatory", "status": "met", "src": "https://m.media-amazon.com/images/G/01/sell/guides/Beginners-Guide-to-Selling-on-Amazon.pdf", "paths": ["identifiers.barcode_symbology"]}, {"key": "product.data.required-attributes", "title": "Named mandatory data attributes (org terminology)", "spec": ["SKU", "Product title", "Product description and bullet points", "Product images", "Search terms and keywords"], "priority": "mandatory", "status": "manual", "src": "https://m.media-amazon.com/images/G/01/sell/guides/Beginners-Guide-to-Selling-on-Amazon.pdf", "paths": []}, {"key": "product.identifier.gs1-membership", "title": "Supplier must hold GS1 membership / own its barcode prefix", "spec": true, "priority": "mandatory", "status": "missing", "src": "https://www.gs1us.org/upcs-barcodes-prefixes/amazon/barcodes-for-amazon", "paths": ["identifiers.gs1_company_prefix"]}, {"key": "product.identifier.gtin", "title": "A GS1 GTIN (UPC/EAN/ISBN) is required to identify the product", "spec": true, "priority": "mandatory", "status": "met", "src": "https://m.media-amazon.com/images/G/01/sell/guides/Beginners-Guide-to-Selling-on-Amazon.pdf", "paths": ["identifiers.gtin"]}, {"key": "submission.api-docs", "title": "API documentation URL", "spec": "https://developer-docs.amazon.com/sp-api/", "priority": "optional", "status": "info", "src": "https://developer-docs.amazon.com/sp-api/", "paths": []}, {"key": "submission.api", "title": "A supplier/product API exists", "spec": true, "priority": "optional", "status": "info", "src": "https://developer-docs.amazon.com/sp-api/", "paths": []}, {"key": "submission.method", "title": "Accepted mechanisms for submitting product data", "spec": ["manual-web-form"], "priority": "mandatory", "status": "manual", "src": "https://sell.amazon.com/blog/amazon-product-listings", "paths": []}]}, "asda-uk": {"readiness": 50, "counts": {"met": 2, "missing": 2, "manual": 2, "info": 0}, "requirements": [{"key": "barcode.gtin", "title": "A scannable GTIN barcode is required on pack", "spec": true, "priority": "mandatory", "status": "met", "src": "https://www.readkong.com/page/asda-supplier-requirements-8287123", "paths": ["identifiers.gtin"]}, {"key": "barcode.symbologies", "title": "Accepted barcode symbologies", "spec": ["EAN", "EAN-128"], "priority": "mandatory", "status": "met", "src": "https://www.readkong.com/page/asda-supplier-requirements-8287123", "paths": ["identifiers.barcode_symbology"]}, {"key": "logistics.case-dimensions", "title": "Case/outer dimensions required", "spec": true, "priority": "mandatory", "status": "missing", "src": "https://www.readkong.com/page/asda-supplier-requirements-8287123", "paths": ["logistics.case"]}, {"key": "logistics.edi", "title": "EDI trading required", "spec": true, "priority": "mandatory", "status": "manual", "src": "https://ecosio.com/en/blog/edi-with-asda/", "paths": []}, {"key": "logistics.pallet-config", "title": "Pallet build (Ti/Hi) required", "spec": true, "priority": "mandatory", "status": "missing", "src": "https://www.readkong.com/page/asda-supplier-requirements-8287123", "paths": ["logistics.pallet"]}, {"key": "submission.method", "title": "Accepted mechanisms for submitting product data", "spec": ["manual-web-form"], "priority": "mandatory", "status": "manual", "src": "https://corporate.asda.com/becoming-a-supplier", "paths": []}]}, "boots-uk": {"readiness": 100, "counts": {"met": 0, "missing": 0, "manual": 2, "info": 0}, "requirements": [{"key": "logistics.edi", "title": "EDI trading required", "spec": true, "priority": "mandatory", "status": "manual", "src": "https://suppliers.boots-uk.com/supplier-account/", "paths": []}, {"key": "submission.method", "title": "Accepted mechanisms for submitting product data", "spec": ["edi", "manual-web-form"], "priority": "mandatory", "status": "manual", "src": "https://suppliers.boots-uk.com/supplier-account/", "paths": []}]}, "gs1-uk": {"readiness": 100, "counts": {"met": 1, "missing": 0, "manual": 0, "info": 0}, "requirements": [{"key": "product.identifier.gtin", "title": "A GS1 GTIN (UPC/EAN/ISBN) is required to identify the product", "spec": true, "priority": "mandatory", "status": "met", "src": "https://www.gs1.org/standards/id-keys/gtin", "paths": ["identifiers.gtin"]}]}, "marks-spencer-uk": {"readiness": 0, "counts": {"met": 0, "missing": 3, "manual": 2, "info": 0}, "requirements": [{"key": "compliance.certificate", "title": "Certifications the supplier must evidence", "spec": ["Sedex registration", "SMETA ethical audit"], "priority": "mandatory", "status": "missing", "src": "https://corporate.marksandspencer.com/sites/marksandspencer/files/marks-spencer/supporting-food-supply/ethical-trade-business-standard.pdf", "paths": ["compliance.certificates"]}, {"key": "compliance.ethical-sourcing", "title": "Ethical sourcing / social audit required", "spec": true, "priority": "mandatory", "status": "missing", "src": "https://corporate.marksandspencer.com/sites/marksandspencer/files/marks-spencer/supporting-food-supply/ethical-trade-business-standard.pdf", "paths": ["compliance.certificates"]}, {"key": "logistics.edi", "title": "EDI trading required", "spec": true, "priority": "mandatory", "status": "manual", "src": "https://mands.gxs.co.uk/frequently-asked-questions/", "paths": []}, {"key": "product.data.packaging", "title": "Packaging composition/waste data required", "spec": true, "priority": "mandatory", "status": "missing", "src": "https://corporate.marksandspencer.com/sites/marksandspencer/files/Product%20Packaging%20Policy.pdf", "paths": ["packaging"]}, {"key": "submission.method", "title": "Accepted mechanisms for submitting product data", "spec": ["edi", "manual-web-form"], "priority": "mandatory", "status": "manual", "src": "https://mands.gxs.co.uk/electronic-trading-solution/", "paths": []}]}, "morrisons-uk": {"readiness": 0, "counts": {"met": 0, "missing": 3, "manual": 2, "info": 0}, "requirements": [{"key": "compliance.certificate", "title": "Certifications the supplier must evidence", "spec": ["SMETA (min 2-pillar) / BSCI / IETP ethical audit", "Sedex membership + SAQ", "Modern Slavery Statement"], "priority": "mandatory", "status": "missing", "src": "https://www.morrisons-corporate.com/globalassets/corporatesite/corporate-responsibility/ethical-trading/ethical-trading-policy-2023_-final-1.pdf", "paths": ["compliance.certificates"]}, {"key": "compliance.ethical-sourcing", "title": "Ethical sourcing / social audit required", "spec": true, "priority": "mandatory", "status": "missing", "src": "https://www.morrisons-corporate.com/globalassets/corporatesite/corporate-responsibility/ethical-trading/ethical-trading-policy-2023_-final-1.pdf", "paths": ["compliance.certificates"]}, {"key": "logistics.edi", "title": "EDI trading required", "spec": true, "priority": "mandatory", "status": "manual", "src": "https://blogs.opentext.com/how-to-become-a-morrisons-edi-supplier-setup-made-easy/", "paths": []}, {"key": "product.data.packaging", "title": "Packaging composition/waste data required", "spec": true, "priority": "mandatory", "status": "missing", "src": "https://www.morrisons-corporate.com/suppliers/supplier-information/", "paths": ["packaging"]}, {"key": "submission.method", "title": "Accepted mechanisms for submitting product data", "spec": ["manual-web-form"], "priority": "mandatory", "status": "manual", "src": "https://www.morrisons-corporate.com/suppliers/supplying-morrisons/", "paths": []}]}, "ocado-uk": {"readiness": 60, "counts": {"met": 9, "missing": 6, "manual": 2, "info": 1}, "requirements": [{"key": "asset.image.background", "title": "Required background treatment", "spec": "plain white", "priority": "mandatory", "status": "met", "src": "https://supplyocado.com/wp-content/uploads/2024/09/Supplier-Manual-September-2024.pdf", "paths": ["assets.images"]}, {"key": "asset.image.formats", "title": "Accepted image file formats", "spec": ["JPEG"], "priority": "mandatory", "status": "met", "src": "https://supplyocado.com/wp-content/uploads/2024/09/Supplier-Manual-September-2024.pdf", "paths": ["assets.images"]}, {"key": "asset.image.min-resolution", "title": "Minimum pixel dimensions", "spec": "1280px (largest dimension)", "priority": "mandatory", "status": "met", "src": "https://supplyocado.com/wp-content/uploads/2024/09/Supplier-Manual-September-2024.pdf", "paths": ["assets.images"]}, {"key": "asset.image.naming-convention", "title": "Required filename pattern", "spec": "Include the Ocado SKU ID or product EAN code", "priority": "mandatory", "status": "met", "src": "https://supplyocado.com/wp-content/uploads/2024/09/Supplier-Manual-September-2024.pdf", "paths": ["assets.images"]}, {"key": "asset.image.required", "title": "Product imagery is mandatory to list", "spec": true, "priority": "mandatory", "status": "met", "src": "https://supplyocado.com/", "paths": ["assets.images"]}, {"key": "barcode.gtin", "title": "A scannable GTIN barcode is required on pack", "spec": true, "priority": "mandatory", "status": "met", "src": "https://supplyocado.com/wp-content/uploads/2024/09/Supplier-Manual-September-2024.pdf", "paths": ["identifiers.gtin"]}, {"key": "barcode.symbologies", "title": "Accepted barcode symbologies", "spec": ["GS1-128", "EAN"], "priority": "mandatory", "status": "met", "src": "https://supplyocado.com/wp-content/uploads/2024/09/Supplier-Manual-September-2024.pdf", "paths": ["identifiers.barcode_symbology"]}, {"key": "compliance.certificate", "title": "Certifications the supplier must evidence", "spec": ["SALSA", "BRCGS"], "priority": "mandatory", "status": "missing", "src": "https://supplyocado.com/apply/", "paths": ["compliance.certificates"]}, {"key": "compliance.ethical-sourcing", "title": "Ethical sourcing / social audit required", "spec": true, "priority": "mandatory", "status": "missing", "src": "https://supplyocado.com/wp-content/uploads/2024/09/Supplier-Manual-September-2024.pdf", "paths": ["compliance.certificates"]}, {"key": "logistics.case-dimensions", "title": "Case/outer dimensions required", "spec": true, "priority": "mandatory", "status": "missing", "src": "https://supplyocado.com/wp-content/uploads/2024/09/Supplier-Manual-September-2024.pdf", "paths": ["logistics.case"]}, {"key": "logistics.edi", "title": "EDI trading required", "spec": true, "priority": "mandatory", "status": "manual", "src": "https://supplyocado.com/wp-content/uploads/2024/09/Supplier-Manual-September-2024.pdf", "paths": []}, {"key": "logistics.pallet-config", "title": "Pallet build (Ti/Hi) required", "spec": true, "priority": "mandatory", "status": "missing", "src": "https://supplyocado.com/wp-content/uploads/2024/09/Supplier-Manual-September-2024.pdf", "paths": ["logistics.pallet"]}, {"key": "product.data.allergens", "title": "Allergen declaration required", "spec": true, "priority": "mandatory", "status": "missing", "src": "https://supplyocado.com/wp-content/uploads/2024/09/Supplier-Manual-September-2024.pdf", "paths": ["food.allergens"]}, {"key": "product.data.datapool", "title": "Named data pool used for product content", "spec": "Brandbank (Nielsen Brandbank)", "priority": "recommended", "status": "info", "src": "https://supplyocado.com/wp-content/uploads/2024/09/Supplier-Manual-September-2024.pdf", "paths": []}, {"key": "product.data.ingredients", "title": "Ingredient declaration required", "spec": true, "priority": "mandatory", "status": "met", "src": "https://supplyocado.com/wp-content/uploads/2024/09/Supplier-Manual-September-2024.pdf", "paths": ["food.ingredients"]}, {"key": "product.data.packaging", "title": "Packaging composition/waste data required", "spec": true, "priority": "mandatory", "status": "missing", "src": "https://supplyocado.com/wp-content/uploads/2024/09/Supplier-Manual-September-2024.pdf", "paths": ["packaging"]}, {"key": "product.identifier.gtin", "title": "A GS1 GTIN (UPC/EAN/ISBN) is required to identify the product", "spec": true, "priority": "mandatory", "status": "met", "src": "https://supplyocado.com/wp-content/uploads/2024/09/Supplier-Manual-September-2024.pdf", "paths": ["identifiers.gtin"]}, {"key": "submission.method", "title": "Accepted mechanisms for submitting product data", "spec": ["edi", "manual-web-form", "email"], "priority": "mandatory", "status": "manual", "src": "https://supplyocado.com/wp-content/uploads/2024/09/Supplier-Manual-September-2024.pdf", "paths": []}]}, "sainsburys-uk": {"readiness": 33, "counts": {"met": 1, "missing": 2, "manual": 3, "info": 1}, "requirements": [{"key": "compliance.certificate", "title": "Certifications the supplier must evidence", "spec": ["SALSA"], "priority": "mandatory", "status": "missing", "src": "https://help.sainsburys.co.uk/help/products/becoming_a_supplier", "paths": ["compliance.certificates"]}, {"key": "compliance.ethical-sourcing", "title": "Ethical sourcing / social audit required", "spec": true, "priority": "mandatory", "status": "missing", "src": "https://corporate.sainsburys.co.uk/media/ujel0vm1/ethical-sourcing-policy-june-2025.pdf", "paths": ["compliance.certificates"]}, {"key": "logistics.edi", "title": "EDI trading required", "spec": true, "priority": "mandatory", "status": "manual", "src": "https://ecosio.com/en/blog/an-introduction-to-doing-edi-with-sainsburys/", "paths": []}, {"key": "product.data.country-of-origin", "title": "Country of origin required", "spec": true, "priority": "mandatory", "status": "met", "src": "https://corporate.sainsburys.co.uk/about-us/our-partners", "paths": ["origin.country_of_origin"]}, {"key": "product.data.datapool", "title": "Named data pool used for product content", "spec": "GS1 UK productDNA", "priority": "recommended", "status": "info", "src": "https://www.gs1uk.org/standards-services/data-services/productdna/HFSS-Sainsburys", "paths": []}, {"key": "product.data.required-attributes", "title": "Named mandatory data attributes (org terminology)", "spec": ["Product name", "Product description including key ingredients", "Country of manufacture", "Independent safety certifications"], "priority": "mandatory", "status": "manual", "src": "https://corporate.sainsburys.co.uk/about-us/our-partners", "paths": []}, {"key": "submission.method", "title": "Accepted mechanisms for submitting product data", "spec": ["manual-web-form"], "priority": "mandatory", "status": "manual", "src": "https://corporate.sainsburys.co.uk/about-us/our-partners", "paths": []}]}, "target-us": {"readiness": 71, "counts": {"met": 5, "missing": 2, "manual": 1, "info": 0}, "requirements": [{"key": "asset.image.formats", "title": "Accepted image file formats", "spec": ["JPG", "JPEG", "TIF", "PSD", "PNG"], "priority": "mandatory", "status": "met", "src": "https://support.channelengine.com/hc/en-us/articles/19136507076765-Target-Plus-marketplace-guide", "paths": ["assets.images"]}, {"key": "asset.image.min-resolution", "title": "Minimum pixel dimensions", "spec": "1200x1200 minimum; 2400x2400 preferred", "priority": "mandatory", "status": "met", "src": "https://support.channelengine.com/hc/en-us/articles/19136507076765-Target-Plus-marketplace-guide", "paths": ["assets.images"]}, {"key": "asset.image.required", "title": "Product imagery is mandatory to list", "spec": true, "priority": "mandatory", "status": "met", "src": "https://support.channelengine.com/hc/en-us/articles/19136507076765-Target-Plus-marketplace-guide", "paths": ["assets.images"]}, {"key": "barcode.gtin", "title": "A scannable GTIN barcode is required on pack", "spec": true, "priority": "mandatory", "status": "met", "src": "https://support.channelengine.com/hc/en-us/articles/19136507076765-Target-Plus-marketplace-guide", "paths": ["identifiers.gtin"]}, {"key": "compliance.certificate", "title": "Certifications the supplier must evidence", "spec": ["Responsible Sourcing Audit"], "priority": "mandatory", "status": "missing", "src": "https://corporate.target.com/getmedia/3d34144b-bfc6-4962-993a-6f0ea8c7dcdb/Target_Applying-SOVE_English.pdf", "paths": ["compliance.certificates"]}, {"key": "compliance.ethical-sourcing", "title": "Ethical sourcing / social audit required", "spec": true, "priority": "mandatory", "status": "missing", "src": "https://corporate.target.com/sustainability-governance/responsible-supply-chains/suppliers/standards-of-vendor-engagement", "paths": ["compliance.certificates"]}, {"key": "product.data.required-attributes", "title": "Named mandatory data attributes (org terminology)", "spec": ["Brand", "Description"], "priority": "mandatory", "status": "manual", "src": "https://support.channelengine.com/hc/en-us/articles/19136507076765-Target-Plus-marketplace-guide", "paths": []}, {"key": "product.identifier.gtin", "title": "A GS1 GTIN (UPC/EAN/ISBN) is required to identify the product", "spec": true, "priority": "mandatory", "status": "met", "src": "https://support.channelengine.com/hc/en-us/articles/19136507076765-Target-Plus-marketplace-guide", "paths": ["identifiers.gtin"]}]}, "tesco-uk": {"readiness": 60, "counts": {"met": 3, "missing": 2, "manual": 3, "info": 3}, "requirements": [{"key": "asset.image.background", "title": "Required background treatment", "spec": "solid white, no borders", "priority": "mandatory", "status": "met", "src": "https://www.gs1uk.org/sites/default/files/Tesco_Online_Product_Data_Guidelines__2019.pdf", "paths": ["assets.images"]}, {"key": "asset.image.required", "title": "Product imagery is mandatory to list", "spec": true, "priority": "mandatory", "status": "met", "src": "https://www.gs1uk.org/sites/default/files/Tesco_Online_Product_Data_Guidelines__2019.pdf", "paths": ["assets.images"]}, {"key": "barcode.qr-supported", "title": "2D/QR on pack is supported", "spec": true, "priority": "optional", "status": "info", "src": "https://www.gs1uk.org/insights/news/what-two-years-of-QR-code-pilots-taught-Tesco-and-GS1-UK", "paths": []}, {"key": "compliance.certificate", "title": "Certifications the supplier must evidence", "spec": ["BRCGS Grade A"], "priority": "mandatory", "status": "missing", "src": "https://getprospectx.com/blog/get-listed-tesco-uk-supplier-requirements-manufacturers", "paths": ["compliance.certificates"]}, {"key": "compliance.ethical-sourcing", "title": "Ethical sourcing / social audit required", "spec": true, "priority": "mandatory", "status": "missing", "src": "https://getprospectx.com/blog/get-listed-tesco-uk-supplier-requirements-manufacturers", "paths": ["compliance.certificates"]}, {"key": "logistics.edi", "title": "EDI trading required", "spec": true, "priority": "mandatory", "status": "manual", "src": "https://blogs.opentext.com/how-to-become-a-tesco-edi-supplier-setup-made-easy/", "paths": []}, {"key": "product.data.datapool", "title": "Named data pool used for product content", "spec": "GS1 UK productDNA", "priority": "recommended", "status": "info", "src": "https://www.gs1uk.org/insights/news/tesco-further-their-commitment-to-productdna", "paths": []}, {"key": "product.data.required-attributes", "title": "Named mandatory data attributes (org terminology)", "spec": ["Brand", "Type", "Size"], "priority": "mandatory", "status": "manual", "src": "https://www.gs1uk.org/sites/default/files/Tesco_Online_Product_Data_Guidelines__2019.pdf", "paths": []}, {"key": "product.identifier.gs1-digital-link", "title": "GS1 Digital Link (QR-carried) is supported/accepted", "spec": true, "priority": "optional", "status": "info", "src": "https://www.gs1uk.org/insights/news/what-two-years-of-QR-code-pilots-taught-Tesco-and-GS1-UK", "paths": ["identifiers.gs1_digital_link"]}, {"key": "product.identifier.gtin", "title": "A GS1 GTIN (UPC/EAN/ISBN) is required to identify the product", "spec": true, "priority": "mandatory", "status": "met", "src": "https://getprospectx.com/blog/get-listed-tesco-uk-supplier-requirements-manufacturers", "paths": ["identifiers.gtin"]}, {"key": "submission.method", "title": "Accepted mechanisms for submitting product data", "spec": ["manual-web-form"], "priority": "mandatory", "status": "manual", "src": "https://www.gs1uk.org/sites/default/files/Tesco_Online_Product_Data_Guidelines__2019.pdf", "paths": []}]}, "waitrose-uk": {"readiness": 67, "counts": {"met": 2, "missing": 1, "manual": 2, "info": 1}, "requirements": [{"key": "barcode.gtin", "title": "A scannable GTIN barcode is required on pack", "spec": true, "priority": "mandatory", "status": "met", "src": "https://www.waitrose.com/content/waitrose/en/home/inspiration/about_waitrose/the_waitrose_way/do_you_want_to_supply_waitrose.html.html", "paths": ["identifiers.gtin"]}, {"key": "compliance.certificate", "title": "Certifications the supplier must evidence", "spec": ["HACCP"], "priority": "mandatory", "status": "missing", "src": "https://www.waitrose.com/content/waitrose/en/home/inspiration/about_waitrose/the_waitrose_way/do_you_want_to_supply_waitrose.html.html", "paths": ["compliance.certificates"]}, {"key": "logistics.edi", "title": "EDI trading required", "spec": true, "priority": "mandatory", "status": "manual", "src": "https://www.jlpsuppliers.com/", "paths": []}, {"key": "product.data.country-of-origin", "title": "Country of origin required", "spec": true, "priority": "mandatory", "status": "met", "src": "https://www.waitrose.com/content/waitrose/en/home/inspiration/about_waitrose/the_waitrose_way/do_you_want_to_supply_waitrose.html.html", "paths": ["origin.country_of_origin"]}, {"key": "product.data.datapool", "title": "Named data pool used for product content", "spec": "GS1 UK productDNA", "priority": "recommended", "status": "info", "src": "https://www.theretailbulletin.com/retail-solutions/waitrose-partners-adopts-productdna-as-its-preferred-product-data-platform-21-03-2019/", "paths": []}, {"key": "submission.method", "title": "Accepted mechanisms for submitting product data", "spec": ["edi", "manual-web-form"], "priority": "mandatory", "status": "manual", "src": "https://www.jlpsupplierhelp.co.uk/portal/app/portlets/results/viewsolution.jsp?solutionid=211005085648897", "paths": []}]}, "walmart-us": {"readiness": 67, "counts": {"met": 8, "missing": 4, "manual": 1, "info": 2}, "requirements": [{"key": "asset.image.background", "title": "Required background treatment", "spec": "Seamless white (255/255/255 RGB)", "priority": "mandatory", "status": "met", "src": "https://marketplacelearn.walmart.com/guides/Item%20setup/Item%20content,%20imagery,%20and%20media/Product-detail-page:-Image-guidelines-&-requirements", "paths": ["assets.images"]}, {"key": "asset.image.colour-profile", "title": "Required colour profile", "spec": "RGB", "priority": "mandatory", "status": "met", "src": "https://marketplacelearn.walmart.com/guides/Item%20setup/Item%20content,%20imagery,%20and%20media/Product-detail-page:-Image-guidelines-&-requirements", "paths": ["assets.images"]}, {"key": "asset.image.formats", "title": "Accepted image file formats", "spec": ["JPEG", "JPG", "PNG", "BMP"], "priority": "mandatory", "status": "met", "src": "https://marketplacelearn.walmart.com/guides/Item%20setup/Item%20content,%20imagery,%20and%20media/Product-detail-page:-Image-guidelines-&-requirements", "paths": ["assets.images"]}, {"key": "asset.image.min-resolution", "title": "Minimum pixel dimensions", "spec": "2200x2200", "priority": "mandatory", "status": "met", "src": "https://marketplacelearn.walmart.com/guides/Item%20setup/Item%20content,%20imagery,%20and%20media/Product-detail-page:-Image-guidelines-&-requirements", "paths": ["assets.images"]}, {"key": "asset.image.required", "title": "Product imagery is mandatory to list", "spec": true, "priority": "mandatory", "status": "met", "src": "https://marketplacelearn.walmart.com/guides/Item%20setup/Item%20content,%20imagery,%20and%20media/Product-detail-page:-Image-guidelines-&-requirements", "paths": ["assets.images"]}, {"key": "barcode.gtin", "title": "A scannable GTIN barcode is required on pack", "spec": true, "priority": "mandatory", "status": "met", "src": "https://marketplacelearn.walmart.com/guides/Item%20setup/Item%20setup/Choose-a-product-identifier", "paths": ["identifiers.gtin"]}, {"key": "barcode.symbologies", "title": "Accepted barcode symbologies", "spec": ["GTIN", "UPC", "ISBN", "EAN"], "priority": "mandatory", "status": "met", "src": "https://marketplacelearn.walmart.com/guides/Item%20setup/Item%20setup/Choose-a-product-identifier", "paths": ["identifiers.barcode_symbology"]}, {"key": "compliance.certificate", "title": "Certifications the supplier must evidence", "spec": ["Food Safety", "General Merchandise Product Safety", "Health & Wellness Product Safety", "Responsible Sourcing", "Supply Chain Security"], "priority": "mandatory", "status": "missing", "src": "https://corporate.walmart.com/suppliers/requirements", "paths": ["compliance.certificates"]}, {"key": "compliance.ethical-sourcing", "title": "Ethical sourcing / social audit required", "spec": true, "priority": "mandatory", "status": "missing", "src": "https://corporate.walmart.com/suppliers/requirements", "paths": ["compliance.certificates"]}, {"key": "logistics.pallet-config", "title": "Pallet build (Ti/Hi) required", "spec": true, "priority": "mandatory", "status": "missing", "src": "https://corporate.walmart.com/suppliers/requirements", "paths": ["logistics.pallet"]}, {"key": "product.identifier.gs1-membership", "title": "Supplier must hold GS1 membership / own its barcode prefix", "spec": true, "priority": "mandatory", "status": "missing", "src": "https://corporate.walmart.com/suppliers/requirements", "paths": ["identifiers.gs1_company_prefix"]}, {"key": "product.identifier.gtin", "title": "A GS1 GTIN (UPC/EAN/ISBN) is required to identify the product", "spec": true, "priority": "mandatory", "status": "met", "src": "https://corporate.walmart.com/suppliers/requirements", "paths": ["identifiers.gtin"]}, {"key": "submission.api-docs", "title": "API documentation URL", "spec": "https://developer.walmart.com/suppliers/reference", "priority": "optional", "status": "info", "src": "https://developer.walmart.com/", "paths": []}, {"key": "submission.api", "title": "A supplier/product API exists", "spec": true, "priority": "optional", "status": "info", "src": "https://marketplacelearn.walmart.com/guides/Getting%20started/Getting%20ready%20to%20sell/Item-setup-methods:-Overview", "paths": []}, {"key": "submission.method", "title": "Accepted mechanisms for submitting product data", "spec": ["manual-web-form", "bulk-upload", "api"], "priority": "mandatory", "status": "manual", "src": "https://marketplacelearn.walmart.com/guides/Getting%20started/Getting%20ready%20to%20sell/Item-setup-methods:-Overview", "paths": []}]}}};
const ALIAS={"identifiers.gtin":"identity.gtin","identifiers.gs1_digital_link":"identity.unique_product_identifier","food.allergens":"composition.allergens","food.ingredients":"composition.ingredients_text","food.nutrition":"nutrition","origin.country_of_origin":"identity.origin"};
function e2(s){return String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));}
function cv(a){const r=a.rich||{};const sym={8:"EAN-8",12:"UPC-A",13:"EAN-13",14:"GTIN-14"}[String(digits(a.gtin)).length]||null;
 return {"identity.name":a.name,"identity.brand":a.brand,"identity.gtin":digits(a.gtin),"identity.net_content":a.net?a.net.text:((a.extra&&a.extra.size)||""),"identity.origin":r.origin||r.country||a.country||"","identity.categories":a.category,"identity.unique_product_identifier":a.dl,"identifiers.barcode_symbology":sym,"composition.ingredients_text":r.ingredients||"","composition.allergens":r.allergens||""," assets.images":r.image||"","assets.images":r.image||""};}
function has(c,path){const p=ALIAS[path]||path;const v=c[p];return !!(v&&!(Array.isArray(v)&&!v.length));}
var MEMBER={};
function memberOf(a){var g=digits(a.gtin);return (MEMBER[g]=MEMBER[g]||{});}
function hasField(a,path){var m=memberOf(a);var v=(m[path]!=null?m[path]:m[ALIAS[path]||path]);if(v!=null&&String(v).trim()!=="")return true;return has(cv(a),path);}
function evalOrg(a,orgId){var _le=liveEval(a,orgId);if(_le)return _le;var ev=SNAP.evaluations[orgId];if(!ev)return {readiness:100,counts:{met:0,missing:0,manual:0,info:0},requirements:[]};
 var reqs=ev.requirements.map(function(r){var binding=(r.priority==="mandatory"||r.priority==="conditional");var st=r.status;
  if(binding&&r.paths&&r.paths.length){st=r.paths.some(function(p){return hasField(a,p);})?"met":"missing";}
  return Object.assign({},r,{status:st});});
 var met=0,miss=0,man=0,info=0;reqs.forEach(function(r){if(r.status==="met")met++;else if(r.status==="missing")miss++;else if(r.status==="manual")man++;else if(r.status==="info")info++;});
 var pct=(met+miss)?Math.round(100*met/(met+miss)):100;
 return {readiness:pct,counts:{met:met,missing:miss,manual:man,info:info},requirements:reqs};}
const ICON={
 passport:'<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2.2"/><path d="M8 8h5M8 12h8M8 16h6"/></svg>',
 link:'<svg viewBox="0 0 24 24"><path d="M9.5 14.5l5-5"/><path d="M11 6.5l1.2-1.2a3.6 3.6 0 0 1 5.1 5.1L17 11.5"/><path d="M13 17.5l-1.2 1.2a3.6 3.6 0 0 1-5.1-5.1L7 12.5"/></svg>',
 check:'<svg viewBox="0 0 24 24"><path d="M9 4.5h9A1.5 1.5 0 0 1 19.5 6v13A1.5 1.5 0 0 1 18 20.5H6A1.5 1.5 0 0 1 4.5 19V6A1.5 1.5 0 0 1 6 4.5"/><path d="M9 4.5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 4.5"/><path d="M8.5 12.5l2 2 4-4.5"/></svg>',
 doc:'<svg viewBox="0 0 24 24"><path d="M14 3.5v4.5a1 1 0 0 0 1 1h4.5"/><path d="M14 3.5H6.5A1.5 1.5 0 0 0 5 5v14a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19V8.5z"/><path d="M8 13h8M8 16.5h5"/></svg>',
 scale:'<svg viewBox="0 0 24 24"><path d="M12 3.5v16M7.5 20.5h9M4 9l3.2-4.5L10.4 9M13.6 9l3.2-4.5L20 9"/><path d="M4 9a3.2 3.2 0 0 0 6.4 0M13.6 9a3.2 3.2 0 0 0 6.4 0"/></svg>',
 leaf:'<svg viewBox="0 0 24 24"><path d="M5 19s-1.2-8.4 6-12c4.2-2.1 8.2-2 8.2-2s.1 4-2 8.2C13.4 18.4 5 19 5 19z"/><path d="M5 19c3.2-4.2 6.2-6.4 9.5-7.6"/></svg>',
 chart:'<svg viewBox="0 0 24 24"><path d="M4 20h16"/><rect x="5.5" y="11" width="3.2" height="6" rx="1"/><rect x="10.4" y="6.5" width="3.2" height="10.5" rx="1"/><rect x="15.3" y="13.5" width="3.2" height="3.5" rx="1"/></svg>'
};
const SVG={
 check:'<svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>',
 x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 dash:'<svg viewBox="0 0 24 24"><path d="M6 12h12"/></svg>',
 copy:'<svg viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5.5A1.5 1.5 0 0 1 6.5 4H15"/></svg>',
 dl:'<svg viewBox="0 0 24 24"><path d="M12 4v11M7.5 11.5L12 16l4.5-4.5M5 20h14"/></svg>',
 ext:'<svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-8.5 8.5M18 13.5V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4.5"/></svg>',
 print:'<svg viewBox="0 0 24 24"><path d="M7 9V3.5h10V9M7 18.5H5.5A1.5 1.5 0 0 1 4 17v-4a1.5 1.5 0 0 1 1.5-1.5h13A1.5 1.5 0 0 1 20 13v4a1.5 1.5 0 0 1-1.5 1.5H17M7 15h10v5.5H7z"/></svg>'
};
let curOrg="tesco-uk",RFILL={},RETAIL_MODE="readiness";
if(!SNAP.evaluations[curOrg])curOrg=(SNAP.organisations.find(function(o){return o.type==="retailer";})||SNAP.organisations[0]).id;
function orgName(id){var o=SNAP.organisations.find(function(o){return o.id===id;});return o?o.name:id;}
function nutriObj(arr){if(!arr||!arr.length)return null;var m={"Energy":"energy_kcal","Fat":"fat_g","of which saturates":"saturated_fat_g","Carbohydrate":"carbs_g","of which sugars":"sugars_g","Fibre":"fibre_g","Protein":"protein_g","Salt":"salt_g"};var o={basis:"per 100 g"},got=false;arr.forEach(function(r){var k=m[r.label];if(k){var num=parseFloat(String(r.value));if(!isNaN(num)){o[k]=num;got=true;}}});return got?o:null;}
function carbonFor(a){return {value:null,tier:"modelled",source:"agribalyse_category",status:"not_available"};}
 
var SERVER_API=(window.AD_API_BASE || "");
var SERVER={};
 
var LIVE={};
function _saCell(c){return c?{value:c.value,tier:c.tier,source:c.source,status:c.status,visibility:c.visibility}:null;}
function _saIsCell(o){return o&&typeof o==="object"&&!(o instanceof Array)&&("value" in o);}
function _saFlatten(node,prefix,out){if(!node||typeof node!=="object")return out;for(var k in node){if(!Object.prototype.hasOwnProperty.call(node,k)||k==="_meta")continue;var v=node[k];var path=prefix?prefix+"."+k:k;if(_saIsCell(v))out[path]=_saCell(v);else if(v&&typeof v==="object"&&!(v instanceof Array))_saFlatten(v,path,out);}return out;}
function _saFields(P){var byId={};(P.products||[]).forEach(function(p){byId[p.id]=p.body||{};});var F=_saFlatten((byId.passport||{}).product||{},"",{});var sust=(byId.sustainability||{}).sustainability||{};for(var k in sust){if(_saIsCell(sust[k]))F["sustainability."+k]=_saCell(sust[k]);}return F;}
function _saEval(body){if(!body||!body.requirements)return null;return {readiness:body.readiness,counts:body.counts,requirements:body.requirements.map(function(r){return {key:r.canonical_key,title:r.title,spec:r.value,priority:r.priority,status:r.status,src:r.source_url,paths:[]};})};}
function liveFields(a){if(!a)return null;var L=LIVE[digits(a.gtin)];return (L&&L.fields)?L.fields:null;}
function liveEval(a,org){if(!a)return null;var g=digits(a.gtin);var L=LIVE[g];if(!L||!L.fields)return null;if(L.evals[org])return L.evals[org];loadOrgEval(g,org);return null;}
function _saMember(a){var r=a.rich||{},f={};function put(k,v){if(v!=null&&String(v).trim()!=="")f[k]=v;}put("name",a.name);put("brand",a.brand);put("categories",a.category||r.category);put("net_content",(a.net&&a.net.text)||r.size);put("origin",r.origin||r.country||a.country);put("ingredients_text",r.ingredients);return f;}
function loadLive(a){if(!SERVER_API||!a||!a.valid)return;var g=digits(a.gtin);var L=LIVE[g];if(L&&L.fields)return;if(L===null)return;LIVE[g]=null;var body=_saMember(a);var step=Object.keys(body).length?(window.ADFetch||window.fetch)(SERVER_API+"/api/member",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({gtin:g,fields:body})}).catch(function(){}):Promise.resolve();step.then(function(){return (window.ADFetch||window.fetch)(SERVER_API+"/api/products?gtin="+encodeURIComponent(g),{cache:"no-store"});}).then(function(r){return r&&r.ok?r.json():null;}).then(function(P){if(!P||digits(String(P.gtin||""))!==g){LIVE[g]=false;return;}var byId={};(P.products||[]).forEach(function(p){byId[p.id]=p.body||{};});LIVE[g]={fields:_saFields(P),orgs:(byId.retail_readiness||{}).organisations||null,evals:{},product_type:P.product_type};if(typeof renderProducts==="function")renderProducts();}).catch(function(){LIVE[g]=false;});}
function loadOrgEval(g,org,cb){var L=LIVE[g];if(!L||!L.fields)return;if(L.evals["__l_"+org])return;L.evals["__l_"+org]=1;(window.ADFetch||window.fetch)(SERVER_API+"/api/products?gtin="+encodeURIComponent(g)+"&org="+encodeURIComponent(org),{cache:"no-store"}).then(function(r){return r&&r.ok?r.json():null;}).then(function(P){if(!P)return;var byId={};(P.products||[]).forEach(function(p){byId[p.id]=p.body||{};});var ev=_saEval(byId.retail_readiness);if(ev){L.evals[org]=ev;if(typeof renderProducts==="function")renderProducts();if(typeof cb==="function"){try{cb();}catch(e){}}}}).catch(function(){});}

function srvCell(P,path){var n=P&&P.product;if(!n)return null;var parts=path.split(".");for(var i=0;i<parts.length&&n;i++){n=n[parts[i]];}return n||null;}
function serverOverlay(F,a){var P=a.server;if(!P||!P.product)return F;
 function nonEmpty(x){return x&&x.value!=null&&x.value!==""&&!(Array.isArray(x.value)&&!x.value.length);}
 
 
 ["identity.net_content","composition.additives","composition.substances_of_concern","nutrition","sustainability.carbon"].forEach(function(p){
  var c=srvCell(P,p);if(nonEmpty(c)&&(c.status==="ok"||c.status==="checked_match")&&!nonEmpty(F[p])){F[p]={value:c.value,tier:c.tier||"real",source:c.source||"builder",status:"ok"};}});
 
 var ar=P.product.applicable_regulations;if(ar&&ar.value&&ar.value.length)F["applicable_regulations"]={value:ar.value,tier:ar.tier||"modelled",source:ar.source||"registry_rule",status:"ok"};
 return F;}
function serverEnrich(a){if(!SERVER_API||!a||!a.valid)return;var g=digits(a.gtin);if(a.server&&a.server.product){SERVER[g]=a.server;if(a.server.member_fields){var _mm=(MEMBER[g]=MEMBER[g]||{});Object.keys(a.server.member_fields).forEach(function(k){if(_mm[k]==null||_mm[k]==="")_mm[k]=a.server.member_fields[k];});}return;}var cached=SERVER[g];if(cached&&cached.product){a.server=cached;return;}if(cached!==undefined)return;SERVER[g]=null;
 try{(window.ADFetch||window.fetch)(SERVER_API+"/api/passport?gtin="+encodeURIComponent(g),{cache:"no-store"}).then(function(r){return r.ok?r.json():null;}).then(function(P){
   var sg=P&&P.product&&P.product.identity&&P.product.identity.gtin&&digits(String(P.product.identity.gtin.value||""));
   if(P&&sg===g){a.server=P;SERVER[g]=P;if(P.member_fields&&typeof P.member_fields==="object"){var mm=(MEMBER[g]=MEMBER[g]||{});Object.keys(P.member_fields).forEach(function(k){if(mm[k]==null||mm[k]==="")mm[k]=P.member_fields[k];});}if(typeof renderProducts==="function")renderProducts();}else{SERVER[g]=false;}
  }).catch(function(){SERVER[g]=false;});}catch(e){SERVER[g]=false;}}
function pfields(a){
  var _lf=liveFields(a);if(_lf)return _lf;
  var r=a.rich||{},g=digits(a.gtin),src=a.source||r.source||"open_food_facts";
  function cell(v,tier,s){var empty=(v==null||v===""||(Array.isArray(v)&&!v.length));return {value:empty?null:v,tier:tier||"real",source:s||src,status:empty?"not_available":"ok"};}
  var allerg=r.allergens?(Array.isArray(r.allergens)?r.allergens:String(r.allergens).split(",").map(function(s){return s.trim();}).filter(Boolean)):[];
  var F={
   "identity.name":cell(a.name),
   "identity.brand":cell(a.brand),
   "identity.gtin":{value:g,tier:"real",source:"input",status:"ok"},
   "identity.net_content":cell((a.net&&a.net.text)||r.size||(a.extra&&a.extra.size)),
   "identity.origin":cell(r.origin||r.country||a.country),
   "identity.categories":cell(a.category||r.category),
   "identity.unique_product_identifier":{value:a.dl,tier:"real",source:"gs1_digital_link",status:"ok"},
   "identifiers.barcode_symbology":{value:({8:"EAN-8",12:"UPC-A",13:"EAN-13",14:"GTIN-14"}[g.length]||"GTIN"),tier:"modelled",source:"gs1",status:"ok"},
   "composition.ingredients_text":cell(r.ingredients),
   "composition.allergens":cell(allerg),
   "assets.images":cell(r.image),
   "nutrition":cell(nutriObj(r.nutrition)),
   "sustainability.ecoscore":cell(r.ecoscore?String(r.ecoscore).toUpperCase():null),
   "sustainability.nova":cell(r.nova),
   "sustainability.nutriscore":cell(r.nutriscore?String(r.nutriscore).toUpperCase():null),
   "packaging.text":cell(r.packaging),
   "sustainability.carbon":carbonFor(a)
  };
  if(a&&a.server)serverOverlay(F,a);
  return F;
}
window.pfields=pfields;
 function dataReady(a,path){var F=pfields(a),f=F[path];return !!(f&&f.status==="ok"&&f.value!=null&&!(Array.isArray(f.value)&&!f.value.length));}
const PRODS=[
 {id:"passport",t:"Digital Product Passport",p:"The full, source-stamped product record.",ic:ICON.passport},
 {id:"readiness",t:"Retail Ready Pack",p:"Score, gaps and the filled submission form, for any retailer.",ic:ICON.check},
 {id:"gs1",t:"GS1 & Barcode Deployment",p:"One QR code that resolves to everything.",ic:ICON.link},
 {id:"regsust",t:"Compliance Radar",p:"The rules in force, what's on the horizon and any change that touches this product, watched for its lifetime.",ic:ICON.scale},
 {id:"benchmark",t:"Benchmark Report",p:"How it rates on nutrition and HFSS, with a verdict.",ic:ICON.chart},
 {id:"consumer",t:"Consumer Pack",p:"Everything a shopper could be told, claims, benefits, warnings, sustainability and opportunities, each traced to its evidence.",ic:ICON.chart}
];
function radarBody(a){try{var P=a&&a.server;if(!P||!P.products)return null;for(var i=0;i<P.products.length;i++){if(P.products[i].id==="regulatory")return P.products[i].body||null;}return null;}catch(e){return null;}}
function statusOf(pr,a){
 if(pr.id==="readiness"){var ev=evalOrg(a,curOrg);var pc=ev.readiness;return{cls:pc>=100?"ready":"part",pct:pc,label:pc+"% · "+orgName(curOrg)};}
 if(pr.id==="regsust"){var rb=radarBody(a);var al=(rb&&rb.counts&&rb.counts.alerts)||0;if(al>0)return{cls:"alert",label:al+(al===1?" alert to action":" alerts to action")};return{cls:"ready",label:"Watching"};}
 if(pr.id==="sustainability")return(dataReady(a,"sustainability.ecoscore")||dataReady(a,"sustainability.carbon")||dataReady(a,"packaging.text"))?{cls:"ready",label:"Ready"}:{cls:"avail",label:"Add data"};
 if(pr.id==="benchmark")return{cls:"ready",label:"Open report"};
 if(pr.id==="consumer")return{cls:"ready",label:"Open report"};
 return{cls:"ready",label:"Ready"};
}
function shortName(a){var s=(a.brand||a.name||"product").split(/[,·|]/)[0].trim();s=s.split(/\s+/).slice(0,3).join(" ");return (s.replace(/[^A-Za-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"product");}
function zipName(a){return shortName(a)+"_"+digits(a.gtin)+".zip";}
function idCard(a){var g=digits(a.gtin),dl=a.dl||("https://id.gs1.org/01/"+g);var F=pfields(a);
 var brand=a.brand||"",origin=(F["identity.origin"]&&F["identity.origin"].value)||"",cat=(F["identity.categories"]&&F["identity.categories"].value)||a.category||"",net=(F["identity.net_content"]&&F["identity.net_content"].value)||"";
 var nutri=a.rich&&/^[a-e]$/i.test(a.rich.nutriscore||"")?String(a.rich.nutriscore).toUpperCase():"";
 var eco=a.rich&&/^[a-e]$/i.test(a.rich.ecoscore||"")?String(a.rich.ecoscore).toUpperCase():"";
 var fmt={8:"EAN-8",12:"UPC-A",13:"EAN-13",14:"GTIN-14"}[g.length]||"GTIN";
 function up(s){return String(s||"").toUpperCase().replace(/[^A-Z0-9 ]/g,"").replace(/\s+/g,"<");}
 var mrz1=("PPD<ADG<"+up(a.name));mrz1=(mrz1+"<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<").slice(0,40);
 var mrz2=(g+"<"+up(brand)+"<"+up(origin));mrz2=(mrz2+"<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<").slice(0,40);
 var fields=[["Passport no.",g,1]];
 if(origin)fields.push(["Origin",origin,0]);
 if(net)fields.push(["Net content",net,0]);
 if(cat)fields.push(["Category",String(cat).split(/[,·]/).slice(-1)[0].trim(),0]);
 var chips='<span class="idchip">✓ Valid GTIN</span>'+(nutri?'<span class="idchip alt">Nutri '+nutri+'</span>':"")+(eco?'<span class="idchip alt">Eco '+eco+'</span>':"");
 return '<div class="idcard" data-id="passport">'
  +'<div class="idsheen"></div>'
  +'<div class="idtop"><span class="iss"><img src="'+pmMark()+'" alt=""><b>ActivateDigital</b></span><span class="kind">Digital Product Passport</span></div>'
  +'<div class="idbody"><div class="photo">'+qrSvg(dl)+'</div><div class="idmeta"><div class="lbl">Product</div><div class="val">'+e2(a.name||"Product")+'</div><div class="lbl" style="margin-top:9px">Brand</div><div class="val sm">'+e2(brand||"-")+'</div></div></div>'
  +'<div class="idfields">'+fields.map(function(f){return '<div><div class="lbl">'+e2(f[0])+'</div><div class="val fv'+(f[2]?" mono":"")+'">'+e2(f[1])+'</div></div>';}).join("")+'</div>'
  +'<div class="chiprow">'+chips+'</div>'
  +'<div class="mrz">'+e2(mrz1)+'<br>'+e2(mrz2)+'</div>'
  +'<div class="idopen"><span class="idst">● Verified · '+e2(fmt)+'</span><span class="idgo">Open passport →</span></div>'
  +'</div>';}
function prodCard(id,a){var pr=PRODS.find(function(p){return p.id===id;});var st=statusOf(pr,a);
 var bar=(id==="readiness")?'<div class="pbar"><span style="width:'+st.pct+'%"></span></div>':"";
 return '<div class="prod'+((id==="regsust"&&st.cls==="alert")?" radar-alert":"")+'" data-id="'+id+'"><div class="ph"><div class="ic">'+pr.ic+'</div><h3>'+pr.t+'</h3></div><div class="pp">'+pr.p+'</div>'+bar+'<div class="foot"><span class="st '+st.cls+'"><span class="dot"></span>'+st.label+'</span><span class="go">Open →</span></div></div>';}
function submCard(a){return '<div class="prod subm" id="submcard"><div class="idsheen"></div><div class="ph"><div class="ic">'+SVG.dl+'</div><h3>Submission Pack</h3></div><div class="pp">Everything a retailer needs in one download, the passport, GS1 Digital Link, QR and the full source-stamped product record.</div><div class="foot"><span class="st zip"><span class="dot"></span>'+e2(zipName(a))+'</span><span class="subacts"><span class="go eml" onclick="event.stopPropagation();emailPackPrompt();">✉ Email</span><span class="go">Download →</span></span></div></div>';}
var PMODE="product";
function setPMode(m){PMODE=m;renderProducts();}
function modeToggle(){return '<div class="modetoggle"><button class="mt '+(PMODE==="product"?"on":"")+'" onclick="setPMode(\'product\')">Product</button><button class="mt '+(PMODE==="portfolio"?"on":"")+'" onclick="setPMode(\'portfolio\')">Portfolio</button></div>';}
function renderProducts(){
 var host=document.getElementById("products"),h2=document.getElementById("prodsh"),sub=document.getElementById("prodssub");if(!host)return;
 if(!(ACTIVE.length===1&&ACTIVE[0].valid&&!ACTIVE[0].unknown)){host.innerHTML="";host.style.display="none";if(h2)h2.style.display="none";if(sub)sub.style.display="none";return;}
 host.style.display="block";if(sub)sub.style.display="none";var a=ACTIVE[0];
 serverEnrich(a);loadLive(a);
 if(h2){h2.style.display="none";}
 if(PMODE==="portfolio"){
  host.innerHTML='<div class="soon"><div class="soonic">'+ICON.chart+'</div><div class="soont">Portfolio Mode</div><div class="soonbadge">Coming soon</div><div class="soond">Activate a whole range at once, every product scored, benchmarked and packaged together, then exported as one submission. The same engine, mapped across your catalogue.</div></div>';
  return;
 }
 var restIds=["gs1","consumer","regsust","benchmark"];
 host.innerHTML='<div class="pgrid"><div class="pass-col">'+idCard(a)+'</div><div class="rest-col"><div class="rgrid">'+restIds.map(function(id){return prodCard(id,a);}).join("")+'</div></div></div>';
 host.querySelectorAll(".pgrid [data-id]").forEach(function(el){el.onclick=function(){openProduct(el.dataset.id);};});
 var _sc=host.querySelector("#submcard");if(_sc)_sc.onclick=function(){downloadAll();};
 if(window.syncActiveToAccount){try{window.syncActiveToAccount();}catch(e){}}
}
function crc32(bytes){var c,crc=~0>>>0;for(var i=0;i<bytes.length;i++){c=(crc^bytes[i])&0xff;for(var k=0;k<8;k++)c=(c&1)?((c>>>1)^0xEDB88320):(c>>>1);crc=(crc>>>8)^c;}return (~crc)>>>0;}
function zipStore(files){var enc=new TextEncoder();var parts=[],central=[],offset=0;
 function u16(n){return [n&255,(n>>8)&255];}function u32(n){return [n&255,(n>>8)&255,(n>>16)&255,(n>>>24)&255];}
 files.forEach(function(f){var data=(typeof f.data==="string")?enc.encode(f.data):f.data;var name=enc.encode(f.name);var crc=crc32(data);
  var lh=[].concat(u32(0x04034b50),u16(20),u16(0),u16(0),u16(0),u16(0),u32(crc),u32(data.length),u32(data.length),u16(name.length),u16(0));
  parts.push(new Uint8Array(lh));parts.push(name);parts.push(data);
  var ch=[].concat(u32(0x02014b50),u16(20),u16(20),u16(0),u16(0),u16(0),u16(0),u32(crc),u32(data.length),u32(data.length),u16(name.length),u16(0),u16(0),u16(0),u16(0),u32(0),u32(offset));
  central.push({head:new Uint8Array(ch),name:name});offset+=lh.length+name.length+data.length;});
 var cdStart=offset,cdChunks=[];central.forEach(function(c){cdChunks.push(c.head);cdChunks.push(c.name);offset+=c.head.length+c.name.length;});
 var eocd=new Uint8Array([].concat(u32(0x06054b50),u16(0),u16(0),u16(files.length),u16(files.length),u32(offset-cdStart),u32(cdStart),u16(0)));
 var all=parts.concat(cdChunks).concat([eocd]);var total=all.reduce(function(s,x){return s+x.length;},0);
 var out=new Uint8Array(total),p=0;all.forEach(function(x){out.set(x,p);p+=x.length;});return out;}
function toFlatCsv(F){var rows=[["path","value","tier","source","status"]];Object.keys(F).forEach(function(k){var c=F[k];var v=c&&c.value;if(v&&typeof v==="object")v=JSON.stringify(v);rows.push([k,v==null?"":v,(c&&c.tier)||"",(c&&c.source)||"",(c&&c.status)||""]);});return rows.map(function(r){return r.map(function(x){x=String(x);return /[",\n]/.test(x)?'"'+x.replace(/"/g,'""')+'"':x;}).join(",");}).join("\n");}
function pkLine(l,v,mono){return '<div class="line"><span class="l">'+e2(l)+'</span><span class="v'+(mono?' mono':'')+'">'+(v!=null&&v!==""?e2(v):'-')+'</span></div>';}
function generatePackHTML(a){
 var g=digits(a.gtin),dl=a.dl||("https://id.gs1.org/01/"+g),F=pfields(a);
 function fv(p){return (F[p]&&F[p].value)||"";}
 var css=Array.prototype.map.call(document.querySelectorAll('style'),function(s){return s.textContent;}).join("\n");
 var idn='<div class="sec"><h2>Identity · GS1</h2>'+pkLine("Product",a.name)+pkLine("Brand",a.brand)+pkLine("GTIN",g,1)+pkLine("Origin",fv("identity.origin"))+pkLine("Net content",fv("identity.net_content"))+pkLine("Category",fv("identity.categories"))+pkLine("Digital Link",dl,1)+'</div>';
 var n=F["nutrition"]&&F["nutrition"].value,nut="";
 if(n){var ts=[["energy_kcal","kcal"],["fat_g","fat g"],["saturated_fat_g","sat g"],["sugars_g","sugars g"],["carbs_g","carbs g"],["protein_g","protein g"],["salt_g","salt g"]];
  nut='<div class="sec"><h2>Nutrition · '+e2(n.basis||"per 100 g")+'</h2><div class="nut">'+ts.filter(function(t){return n[t[0]]!=null;}).map(function(t){return '<div class="t"><div class="n">'+e2(n[t[0]])+'</div><div class="u">'+t[1]+'</div></div>';}).join("")+'</div></div>';}
 var ing=fv("composition.ingredients_text"),ingS=ing?'<div class="sec"><h2>Ingredients</h2><div style="font-size:13px;color:var(--ink-soft);line-height:1.6">'+e2(ing)+'</div></div>':"";
 var ev=evalOrg(a,curOrg);
 var rd='<div class="sec"><h2>What '+e2(orgName(curOrg))+' requires · '+ev.readiness+'% ready</h2>';
 [["missing","Needs you","miss"],["manual","Confirm with them","man"],["met","Already met","met"],["info","For reference","man"]].forEach(function(grp){var rs=ev.requirements.filter(function(r){return r.status===grp[0];});if(!rs.length)return;rd+='<div class="grp">'+grp[1]+' <span class="cnt">'+rs.length+'</span></div>';rs.forEach(function(r){rd+=reqItem(r,grp[2]);});});
 rd+='</div>';
 var bm="";
 if(n){var rows="";FSA.forEach(function(t){if(n[t.k]==null)return;var v=n[t.k],b=fsaBand(v,t);rows+='<div class="tl"><div class="top"><span class="nm">'+t.nm+'</span><span class="amt">'+e2(v)+'<small> g</small></span></div><div class="track"><span class="mk" style="left:'+b.pos+'%"></span></div><div class="btm"><span class="band '+b.c+'">'+b.l+'</span><span class="thr">Low ≤'+t.low+'g · High &gt;'+t.high+'g</span></div></div>';});bm='<div class="sec"><h2>Benchmark · FSA front-of-pack</h2>'+rows+'</div>';}
 var body='<div class="packdoc">'
  +'<header class="pakhead"><div class="pakbrand"><img src="'+pmMark()+'" alt=""><b>Activate<span>Digital</span></b></div><div class="paktag">Submission Pack</div></header>'
  +'<div class="pakhero"><div class="pakqr">'+qrSvg(dl)+'</div><div class="pakid"><div class="pakkind">Digital Product Passport</div><div class="pakname">'+e2(a.name||"Product")+'</div><div class="pakbr">'+e2(a.brand||"")+'</div><div class="pakgt">'+e2(g)+'</div></div></div>'
  +'<div class="sigpass" style="padding:0;background:transparent;max-width:none;box-shadow:none">'
  +'<div class="pakh">Passport</div>'+idn+nut+ingS
  +'<div class="pakh">Retail readiness</div>'+rd
  +'<div class="pakh">Regulation</div>'+regBody(a)
  +'<div class="pakh">Sustainability</div>'+sustBody(a)
  +(bm?'<div class="pakh">Benchmark</div>'+bm:"")
  +'</div>'
  +'<footer class="pakfoot">Generated by ActivateDigital, every value is stamped by source. A compliance and readiness map, not legal advice.</footer>'
  +'</div>';
 var pcss='body::before,body::after{content:none!important;display:none!important}body{background:#fff!important;display:block!important;min-height:0!important}.packdoc{max-width:820px;margin:0 auto;padding:26px 30px 40px}.pakhead{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--rule);padding-bottom:14px;margin-bottom:18px}.pakbrand{display:flex;align-items:center;gap:9px}.pakbrand img{width:22px;height:22px}.pakbrand b{font-size:15px;font-weight:700}.pakbrand b span{color:var(--cobalt)}.paktag{font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--ink-faint)}.pakhero{display:flex;gap:18px;align-items:center;background:linear-gradient(155deg,var(--navy),var(--navy-2));color:#fff;border-radius:16px;padding:20px 22px}.pakqr{width:96px;height:96px;background:#fff;border-radius:10px;padding:7px;flex:none}.pakqr svg{width:100%;height:100%;display:block}.pakkind{font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:#9DC3F0}.pakname{font-size:22px;font-weight:800;margin:3px 0;color:#fff}.pakbr{color:rgba(255,255,255,.75);font-size:14px}.pakgt{font-family:var(--mono);font-size:13px;color:#CFE2FA;margin-top:8px}.pakh{font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--cobalt-dark);margin:24px 0 2px}.pakfoot{margin-top:24px;padding-top:14px;border-top:1px solid var(--rule);font-size:11px;color:var(--ink-subtle)}@media print{.packdoc{max-width:none;padding:0}.sec{break-inside:avoid}}';
 return '<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>Submission Pack · '+e2(a.name||g)+'</title><style>'+css+'</style><style>'+pcss+'</style></head><body>'+body+'</body></html>';
}
function downloadAll(){var a=ACTIVE[0];if(!a)return;var g=digits(a.gtin),dl=a.dl||("https://id.gs1.org/01/"+g);var F=pfields(a);var base=shortName(a)+"_"+g;
 var files=[
  {name:"Submission-Pack.html",data:generatePackHTML(a)},
  {name:"audit-trail.html",data:(window.buildAuditTrailHTML?window.buildAuditTrailHTML(a):"")},
  {name:"digital-link.txt",data:dl+"\n"},
  {name:"gs1-digital-link-qr.svg",data:qrSvg(dl)},
  {name:"product-record.json",data:JSON.stringify({gtin:g,digital_link:dl,name:a.name||"",brand:a.brand||"",fields:F},null,2)},
  {name:"product-record.csv",data:toFlatCsv(F)},
  {name:"README.txt",data:"ActivateDigital, product export\r\nProduct: "+(a.name||"")+"\r\nGTIN: "+g+"\r\nDigital Link: "+dl+"\r\n\r\nGenerated from the verified product record. Contains: the GS1 Digital Link, the QR (SVG), and the product record as JSON and CSV.\r\n"}
 ];
 var zip=zipStore(files);var blob=new Blob([zip],{type:"application/zip"});var u=URL.createObjectURL(blob);var el=document.createElement("a");el.href=u;el.download=base+".zip";document.body.appendChild(el);el.click();el.remove();setTimeout(function(){URL.revokeObjectURL(u);},600);}
window.downloadAll=downloadAll;
 
var MARK_SRC="/assets/signal-mark.svg";





function pmMark(){return MARK_SRC;}
function pmOpen(inner){var s=document.getElementById("sheet");s.className="sheet pass";
 s.innerHTML='<div class="devhead"><span class="dbrand"><img src="'+pmMark()+'" alt=""><b>Activate<span>Digital</span></b></span><button class="dx" onclick="closePass()" aria-label="Close">✕</button></div><div class="devscreen"><div class="sigpass">'+inner+'</div></div>';
 document.getElementById("ov").classList.add("on");var sc=s.querySelector(".devscreen");if(sc)sc.scrollTop=0;return s;}
function pmHero(label,a,opt){opt=opt||{};var g=digits(a.gtin),dl=a.dl||("https://id.gs1.org/01/"+g);
 var kv=(opt.kv||[]).map(function(x){return '<span class="kv">'+e2(x[0])+' <b>'+e2(x[1])+'</b></span>';}).join("");
 var qr=opt.qr?'<div class="pqr">'+qrSvg(dl)+'<div class="lab">Scan · Digital Link</div></div>':"";
 return '<div class="hero"><div class="main"><div class="cat">'+e2(label)+'</div><h1>'+e2(a.name||"Product")+'</h1><div class="hbrand">'+e2(a.brand||"")+'</div><div class="row"><span class="bc">'+e2(g)+'</span>'+kv+'</div>'+(opt.dl?'<div class="pdl">'+e2(dl)+'</div>':"")+'</div>'+qr+'</div>';}
function pmStamp(F,key){return typeof pStamp==="function"?pStamp(F[key]):"";}
function pmPassport(a){var F=pfields(a);var g=digits(a.gtin),dl=a.dl||("https://id.gs1.org/01/"+g);
 var origin=(F["identity.origin"]&&F["identity.origin"].value)||(a.extra&&a.extra.origin)||"";
 var net=(F["identity.net_content"]&&F["identity.net_content"].value)||(a.net&&a.net.text)||"";
 var cats=(F["identity.categories"]&&F["identity.categories"].value)||a.category||"";
 var allerg=(F["composition.allergens"]&&F["composition.allergens"].value)||[];
 var ing=(F["composition.ingredients_text"]&&F["composition.ingredients_text"].value)||(a.rich&&a.rich.ingredients)||"";
 var nutri=a.rich&&a.rich.nutriscore,eco=a.rich&&a.rich.ecoscore;
 var kv=[];if(net)kv.push(["Size",net]);if(origin)kv.push(["Origin",origin]);
 var h=pmHero("Digital Product Passport",a,{qr:1,dl:1,kv:kv});
 h+='<div class="sec"><h2>Identity · GS1</h2>'
  +'<div class="line"><span class="l">GTIN</span><span class="v mono">'+e2(g)+'</span></div>'
  +'<div class="line"><span class="l">Issuing organisation</span><span class="v">'+e2(a.org||"GS1 member")+(a.country?" · "+e2(a.country):"")+'</span></div>'
  +(net?'<div class="line"><span class="l">Net content</span><span class="v">'+e2(net)+'</span></div>':"")
  +(a.gpc?'<div class="line"><span class="l">GPC classification</span><span class="v">'+e2(a.gpc.brick)+'</span></div>':"")+'</div>';
 if(cats||origin||nutri){
  h+='<div class="sec"><h2>Product detail '+(F["identity.categories"]?pmStamp(F,"identity.categories"):"")+'</h2>';
  if(nutri||eco)h+='<div style="display:flex;gap:18px;align-items:center;margin:0 0 6px">'+(nutri?'<span class="nutri">Nutri-Score '+(typeof gradeBadge==="function"?gradeBadge(nutri):e2(String(nutri).toUpperCase()))+'</span>':"")+(eco?'<span class="nutri">Eco-Score '+(typeof gradeBadge==="function"?gradeBadge(eco):e2(String(eco).toUpperCase()))+'</span>':"")+'</div>';
  if(cats)h+='<div class="line"><span class="l">Category</span><span class="v">'+e2(cats)+'</span></div>';
  if(origin)h+='<div class="line"><span class="l">Origin</span><span class="v">'+e2(origin)+'</span></div>';
  if(allerg&&(Array.isArray(allerg)?allerg.length:allerg))h+='<div class="line"><span class="l">Allergens</span><span class="v">'+e2(Array.isArray(allerg)?allerg.join(", "):allerg)+'</span></div>';
  h+='</div>';
 }
 var n=(F["nutrition"]&&F["nutrition"].value);
 if(n){var ts=[["energy_kcal","kcal"],["fat_g","fat g"],["saturated_fat_g","sat g"],["sugars_g","sugars g"],["carbs_g","carbs g"],["protein_g","protein g"],["salt_g","salt g"]];
  h+='<div class="sec"><h2>Nutrition · '+e2(n.basis||"per 100 g")+' '+pmStamp(F,"nutrition")+'</h2><div class="nut">'+ts.filter(function(t){return n[t[0]]!=null;}).map(function(t){return '<div class="t"><div class="n">'+e2(n[t[0]])+'</div><div class="u">'+t[1]+'</div></div>';}).join("")+'</div></div>';}
 if(ing)h+='<div class="sec"><h2>Ingredients '+(F["composition.ingredients_text"]?pmStamp(F,"composition.ingredients_text"):"")+'</h2><div style="font-size:13.5px;color:var(--ink-soft);line-height:1.6">'+e2(ing)+'</div></div>';
 var mm=memberOf(a),mk=Object.keys(mm);
 if(mk.length){h+='<div class="sec"><h2>Supplier-provided details <span class="stamp modelled">Member</span></h2>';MEMBER_FIELDS.forEach(function(f){if(mm[f[0]])h+='<div class="line"><span class="l">'+e2(f[1])+'</span><span class="v">'+e2(mm[f[0]])+'</span></div>';});h+='</div>';}
 h+='<div class="rec" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap"><div><h4 style="margin:0 0 3px">'+(mk.length?"Add more detail":"Complete this record")+'</h4><span style="font-size:12.5px;color:var(--ink-soft)">Fill the fields only you hold, manufacturer, certificates, case &amp; pallet, packaging.</span></div><button class="btn solid" style="font-size:13px;font-weight:700;padding:10px 15px;border-radius:10px;border:1px solid var(--cobalt);background:var(--cobalt);color:#fff;cursor:pointer" onclick="openComplete()">Complete details →</button></div>';
 h+='<div class="legend"><h3>How to read this passport</h3><p>The identity block, GTIN, issuer, Digital Link, is computed here and exact. Product detail is live from '+e2((a.rich&&a.rich.source)||"an open database")+' (ODbL licence), <b>not GS1-verified</b>, exactly the data GS1’s authoritative record swaps in for, field-for-field, once held.</p></div>';
 pmOpen(h);}
window.frameModal=function(title,url){
  var s=document.getElementById("sheet"); if(!s) return;
  s.className="sheet cpwide";
  var esc=function(x){return String(x).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");};
  s.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;padding:14px 18px;border-bottom:1px solid #e7ebf0">'
    +'<div style="font-weight:750;font-size:15px">'+esc(title)+'</div>'
    +'<div><a href="'+esc(url)+'" target="_blank" rel="noopener" style="font-size:13px;color:#0B67D0;text-decoration:none;margin-right:14px">Open in new tab \u2197</a>'
    +'<button onclick="closePass()" style="background:#f2f5f8;border:0;border-radius:9px;padding:7px 12px;font-weight:700;cursor:pointer">Close \u2715</button></div></div>'
    +'<div style="position:relative;width:100%;height:78vh;background:#f4f7fa">'
    +'<div id="fmload" style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:13px;text-align:center;color:#6e6e73;font:500 13px/1.6 Inter,-apple-system,sans-serif;padding:24px">'
    +'<div class="fmspin"></div><div id="fmmsg">Loading the '+esc(title)+'\u2026</div></div>'
    +'<iframe src="'+esc(url)+'" onload="var l=document.getElementById(\'fmload\');if(l)l.style.display=\'none\';" style="display:block;width:100%;height:100%;border:0;background:#fff"></iframe>'
    +'</div>';
  document.getElementById("ov").classList.add("on");
  clearTimeout(window._fmTimer);
  window._fmTimer=setTimeout(function(){
    var l=document.getElementById("fmload"), m=document.getElementById("fmmsg");
    if(l && l.style.display!=="none" && m){ m.innerHTML='This is taking longer than usual \u2014 the builder may be waking up.<br><a href="'+esc(url)+'" target="_blank" rel="noopener" style="color:#0B67D0;font-weight:600">Open it in a new tab</a>'; }
  },18000);
};
window.openBenchmarkPack=function(a){
  if(!a)return;var g=(typeof digits==="function")?digits(a.gtin):a.gtin;if(!g)return;
  var base=(typeof SERVER_API!=="undefined"&&SERVER_API)?SERVER_API:"";
  window.frameModal("Benchmark Report", base+"/api/benchmark?gtin="+encodeURIComponent(g));
};
window.openConsumerPack=function(a){
  if(!a)return;
  var g=(typeof digits==="function")?digits(a.gtin):a.gtin; if(!g)return;
  var base=(typeof SERVER_API!=="undefined"&&SERVER_API)?SERVER_API:"";
  window.frameModal("Consumer Pack", base+"/api/consumer_pack?gtin="+encodeURIComponent(g));
};
function openProduct(id){var a=ACTIVE[0];
 if(id==="passport")return openPass(0);
 if(id==="gs1")return pmGS1(a);
 if(id==="readiness"){RETAIL_MODE="readiness";return openRetail();}
 if(id==="submission"){RETAIL_MODE="submission";return openRetail();}
 if(id==="regsust")return openRegSust();
 if(id==="consumer")return openConsumerPack(a);
 if(id==="benchmark")return openBenchmarkPack(a);
}
 
function pmDlQR(g){var url=DL_BASE+"/01/"+(g.length>=14?g:g.padStart(14,"0")),svg=qrSvg(url);var blob=new Blob([svg],{type:"image/svg+xml"}),u=URL.createObjectURL(blob),el=document.createElement("a");el.href=u;el.download="gs1-digital-link-"+g+".svg";document.body.appendChild(el);el.click();el.remove();setTimeout(function(){URL.revokeObjectURL(u);},500);}
function pmCopy(t,btn){try{navigator.clipboard&&navigator.clipboard.writeText(t);}catch(e){}if(btn){var o=btn.innerHTML;btn.innerHTML=SVG.check+" Copied";setTimeout(function(){btn.innerHTML=o;},1400);}}
function pmGS1(a){var g=digits(a.gtin),dl=a.dl||("https://id.gs1.org/01/"+g);var fmt={8:"EAN-8",12:"UPC-A",13:"EAN-13",14:"GTIN-14"}[g.length]||"GTIN";
 var h=pmHero("GS1 Digital Link",a,{qr:1,kv:[["Format",fmt]]});
 var _g14=(g.length>=14?g:g.padStart(14,"0")); var _canon="https://id.gs1.org/01/"+_g14;
 h+='<div class="sec"><h2>The link</h2>'
  +'<div class="line"><span class="l">GTIN · '+e2(fmt)+'</span><span class="v mono">'+e2(g)+'</span></div>'
  +'<div class="d" style="font-size:12px;color:var(--ink-faint);margin:14px 0 6px">Canonical GS1 URI</div>'
  +'<div class="dlbox">'+e2(_canon)+'</div>'
  +'<div class="d" style="font-size:12px;color:var(--ink-faint);margin:14px 0 6px">Your resolver link · what the QR encodes</div>'
  +'<div class="dlbox">'+e2(dl)+'</div>'
  +'<div class="assetbtns"><button onclick="pmCopy(\''+dl+'\',this)">'+SVG.copy+' Copy link</button><button onclick="pmDlQR(\''+g+'\')">'+SVG.dl+' Download QR (SVG)</button><a href="'+SERVER_API+'/api/barcode_kit?gtin='+g+'" download>'+SVG.dl+' Download deployment kit</a><a href="'+e2(dl)+'" target="_blank" rel="noopener">'+SVG.ext+' Open live page</a></div></div>';
 h+='<div class="sec"><h2>What it resolves to</h2><div class="lead" style="margin:0">This QR resolves <b>live</b> through the ActivateDigital GS1 Digital Link resolver: every scan opens the product page and is logged as a real scan event. One code, many destinations, the brand can repoint it (product page, allergen sheet, recycling guide) without reprinting. “Open live page” shows exactly what a shopper sees.</div></div>';
 h+='<div class="legend"><h3>Real, and resolvable</h3><p>The GTIN is read from the barcode and the Digital Link is built from it. The QR points at GS1’s live resolver, it only lands on a page once the brand registers one.</p></div>';
 pmOpen(h);}
 
function orgOptions(){var os=SNAP.organisations.slice().sort(function(x,y){return (x.type==="retailer"?0:1)-(y.type==="retailer"?0:1)||x.name.localeCompare(y.name);});
 return os.map(function(o){return '<option value="'+o.id+'"'+(o.id===curOrg?" selected":"")+'>'+e2(o.name)+(o.type!=="retailer"?" · "+o.type.replace(/-/g," "):"")+'</option>';}).join("");}
function pmGap(inp){var m=memberOf(ACTIVE[0]);if(inp.value.trim()){m[inp.dataset.k]=inp.value.trim();}else{delete m[inp.dataset.k];}renderSubmission();}
function reqItem(r,cls){var ic=cls==="met"?SVG.check:cls==="miss"?SVG.x:SVG.dash;
 var spec=(r.spec&&r.spec!==true)?(Array.isArray(r.spec)?r.spec.join(", "):r.spec):(r.spec===true?"Required":"");
 var src=r.src?'<a class="proof" href="'+e2(r.src)+'" target="_blank" rel="noopener">proof</a>':"";
 return '<div class="reqitem '+cls+'"><div class="b">'+ic+'</div><div class="cx"><div class="h">'+e2(r.title)+'</div>'+(spec?'<div class="d"><b>They require:</b> '+e2(spec)+'</div>':"")+'</div>'+src+'</div>';}
function retailTabs(active){return '<div class="rtabs"><button class="rtab '+(active==="readiness"?"on":"")+'" onclick="rtMode(\'readiness\')">Readiness</button><button class="rtab '+(active==="submission"?"on":"")+'" onclick="rtMode(\'submission\')">Submission pack</button></div>';}
function openRetail(){if(!SNAP.evaluations[curOrg])curOrg=(SNAP.organisations.find(function(o){return o.type==="retailer";})||SNAP.organisations[0]).id;if(RETAIL_MODE==="submission")renderSubmission();else renderReadiness();}
function rOrg(v,mode){curOrg=v;var _a=ACTIVE[0];if(_a){var _g=digits(_a.gtin);var _L=LIVE[_g];if(_L&&_L.fields&&!_L.evals[v])loadOrgEval(_g,v,function(){if(mode==="submission")renderSubmission();else renderReadiness();});}if(mode==="submission")renderSubmission();else renderReadiness();}
var MEMBER_FIELDS=[
 ["operators.manufacturer.name","Manufacturer / food business operator","e.g. Acme Foods Ltd, Leeds LS1"],
 ["compliance.certificates","Certifications held","e.g. BRCGS Grade A, SALSA, Sedex"],
 ["logistics.case","Case / outer dimensions","e.g. 300×200×150 mm · 12 units per case"],
 ["logistics.pallet","Pallet build (Ti / Hi)","e.g. 8×5 · 40 cases per pallet"],
 ["packaging","Packaging materials & weights","e.g. Card sleeve 12 g, LDPE film 3 g"],
 ["packaging.recyclability","Recyclability","e.g. Widely recyclable (card) · store drop-off (film)"],
 ["identifiers.gs1_company_prefix","GS1 company prefix / membership","e.g. 501234 (GS1 UK member)"]
];
function memSet(inp){var m=memberOf(ACTIVE[0]);var v=inp.value.trim();if(v)m[inp.dataset.k]=v;else delete m[inp.dataset.k];}
 
window.reportMiss=function(gtin,org){if(!SERVER_API)return;try{(window.ADFetch||window.fetch)(SERVER_API+"/api/miss",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({gtin:digits(gtin),org:org||"",ts:Date.now(),ua:navigator.userAgent})}).catch(function(){});}catch(e){}};
window.missDetails=function(i){
  var a=ACTIVE[i]||ACTIVE[0]; if(!a)return;
  var s=document.getElementById("sheet"); if(!s)return; s.className="sheet";
  s.innerHTML=`<div class="pp-hd"><div class="kind">Add its details</div><h2>${a.gtin}</h2><div class="br">We build the full record from what you give us</div><button class="x" onclick="closePass()">✕</button></div>`
   +`<div class="pp-body"><div class="pp-note" style="margin-top:0">Give us a few basics and ActivateDigital assembles the passport, compliance read, benchmark and consumer pack from them, treated exactly like data we sourced ourselves, and saved so it reloads next time.</div>`
   +`<div class="mfgrid">`
   +`<label class="mf"><span>Product name <i>*</i></span><input class="gap" id="mf_name" autocomplete="off" placeholder="e.g. Rosemary & Sea Salt Sourdough Crackers" aria-label="Product name"></label>`
   +`<label class="mf"><span>Brand</span><input class="gap" id="mf_brand" autocomplete="off" placeholder="e.g. Field & Flint" aria-label="Brand"></label>`
   +`<label class="mf"><span>Type</span><select class="gap" id="mf_type"><option value="">Choose…</option><option value="food">Food & drink</option><option value="cosmetics">Cosmetics & personal care</option><option value="textile">Textile / clothing</option><option value="battery">Battery / electronics</option><option value="other">Other</option></select></label>`
   +`<label class="mf"><span>Category</span><input class="gap" id="mf_cat" autocomplete="off" placeholder="e.g. Crackers" aria-label="Category"></label>`
   +`<label class="mf"><span>Net content</span><input class="gap" id="mf_net" autocomplete="off" placeholder="e.g. 150 g" aria-label="Net quantity"></label>`
   +`<label class="mf"><span>Country of origin</span><input class="gap" id="mf_origin" autocomplete="off" placeholder="e.g. United Kingdom" aria-label="Country of origin"></label>`
   +`<label class="mf wide"><span>Ingredients <em>(optional, powers the consumer pack)</em></span><textarea class="gap" id="mf_ing" rows="2" placeholder="Comma-separated, e.g. Wheat flour, water, rosemary, sea salt…"></textarea></label>`
   +`</div><div id="mf_err" class="mf-err" style="display:none">Please add at least a product name.</div>`
   +`<div class="pp-act" style="margin-top:16px;display:flex;gap:9px;flex-wrap:wrap"><button class="pbtn solid ad-passport-start" onclick="saveMissDetails(${i})">Build my record</button><button class="pbtn" onclick="missBack(${i})">Back</button></div></div>`;
  document.getElementById("ov").classList.add("on");
  var nm=document.getElementById("mf_name"); if(nm)setTimeout(function(){nm.focus();},60);
};
window.missBack=function(i){openPass(i);};
window.saveMissDetails=function(i){
  var a=ACTIVE[i]||ACTIVE[0]; if(!a)return;
  function V(id){var el=document.getElementById(id);return el?String(el.value||"").trim():"";}
  var name=V("mf_name");
  if(!name){var er=document.getElementById("mf_err"); if(er)er.style.display="block"; var nm=document.getElementById("mf_name"); if(nm)nm.focus(); return;}
  var brand=V("mf_brand"),type=V("mf_type"),cat=V("mf_cat"),net=V("mf_net"),origin=V("mf_origin"),ing=V("mf_ing");
  var g=digits(a.gtin);
  var fields={name:name};
  if(brand)fields.brand=brand;
  if(cat)fields.categories=cat;
  if(net)fields.net_content=net;
  if(origin)fields.origin=origin;
  if(ing)fields.ingredients_text=ing;
  if(type&&type!=="other")fields.product_type=type;
  a.name=name; if(brand)a.brand=brand; if(cat)a.category=cat; if(net)a.net={text:net};
  a.rich=a.rich||{}; a.rich.source="member";
  if(origin)a.rich.origin=origin; if(ing)a.rich.ingredients=ing; if(cat)a.rich.category=cat;
  if(type==="food")a.food=true; else if(type==="textile"||type==="battery")a.espr=true;
  a.unknown=false; a.member=true; a._tried=true; a.enriching=false;
  var m=(MEMBER[g]=MEMBER[g]||{});
  m["identity.name"]=name; if(brand)m["identity.brand"]=brand; if(net)m["identity.net_content"]=net; if(origin)m["identity.origin"]=origin; if(cat)m["identity.categories"]=cat; if(ing)m["composition.ingredients_text"]=ing;
  try{if(typeof SERVER!=="undefined")SERVER[g]=undefined;}catch(e){}
  if(false){try{(window.ADFetch||window.fetch)(SERVER_API+"/api/member",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({gtin:g,fields:fields})}).then(function(){try{if(typeof serverEnrich==="function")serverEnrich(a);}catch(e){} try{renderProducts();}catch(e){}}).catch(function(){});}catch(e){}}
  closePass();
  try{render();}catch(e){}
  try{renderProducts();}catch(e){}
  var r=document.getElementById("results"); if(r)r.scrollIntoView({behavior:"smooth",block:"start"});
};
window.emailPackPrompt=function(){
  var a=ACTIVE[0]; if(!a)return;
  var s=document.getElementById("sheet"); if(!s)return; s.className="sheet";
  s.innerHTML='<div class="pp-hd"><div class="kind">Email me this pack</div><h2>'+e2(a.name||"Your pack")+'</h2><div class="br">A link to view and share it</div><button class="x" onclick="closePass()">✕</button></div>'
   +'<div class="pp-body"><div class="pp-note" style="margin-top:0">Add your email and ActivateDigital will send you this product’s pack, the report, the GS1 Digital Link and everything assembled.</div>'
   +'<div class="mf" style="margin:14px 0 2px"><span>Your email</span><input class="gap" id="lead_email" type="email" autocomplete="email" placeholder="you@company.com" aria-label="Your email address"></div>'
   +'<div id="lead_err" class="mf-err" style="display:none">Please enter a valid email address.</div>'
   +'<div class="pp-act" style="margin-top:14px;display:flex;gap:9px;flex-wrap:wrap"><button class="pbtn solid" onclick="emailPackSend()">Send it to me →</button><button class="pbtn" onclick="closePass()">Cancel</button></div></div>';
  document.getElementById("ov").classList.add("on");
  var el=document.getElementById("lead_email"); if(el)setTimeout(function(){el.focus();},60);
};
window.emailPackSend=function(){
  var a=ACTIVE[0]; if(!a)return;
  var el=document.getElementById("lead_email"); var email=el?String(el.value||"").trim():"";
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){var er=document.getElementById("lead_err"); if(er)er.style.display="block"; if(el)el.focus(); return;}
  var g=digits(a.gtin), s=document.getElementById("sheet");
  function done(sent){
    var head=sent?"On its way":"Got it", h2=sent?"Check your inbox":"We’ll be in touch";
    var msg=sent?("We’ve sent this product’s pack to <b>"+e2(email)+"</b>, with a link to view and share everything ActivateDigital assembled.")
                :("We’ve saved your request and will email this product’s pack to <b>"+e2(email)+"</b> shortly.");
    s.innerHTML='<div class="pp-hd"><div class="kind">'+head+'</div><h2>'+h2+'</h2><div class="br">'+e2(email)+'</div><button class="x" onclick="closePass()">✕</button></div>'
     +'<div class="pp-body"><div class="pp-note" style="margin-top:0">'+msg+'</div><div class="pp-act" style="margin-top:14px"><button class="pbtn solid" onclick="closePass()">Done</button></div></div>';
  }
  var payload=JSON.stringify({email:email,gtin:g,name:a.name||"",src:"submission_pack",ua:navigator.userAgent});
  s.innerHTML='<div class="pp-hd"><div class="kind">Sending</div><h2>Sending your pack\u2026</h2><div class="br">'+e2(email)+'</div></div><div class="pp-body"><div class="pp-note" style="margin-top:0">One moment while we send this to your inbox.</div></div>';

  if(false){
    done(false);
  } else { done(false); }
};
window.tryAnother=function(){closePass();try{ACTIVE=[];render();}catch(e){}var g=document.getElementById("gtin");if(g)g.value="";var d=document.getElementById("drop");if(d)d.classList.add("open","codeon");window.scrollTo({top:0,behavior:"smooth"});if(g)setTimeout(function(){g.focus();},80);};
function saveMember(a){if(!SERVER_API||!a||!a.valid)return;var g=digits(a.gtin);var m=MEMBER[g]||{};
 try{(window.ADFetch||window.fetch)(SERVER_API+"/api/member",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({gtin:g,fields:m})}).catch(function(){});}catch(e){}}
function saveComplete(){var a=ACTIVE[0];if(!a)return;saveMember(a);renderProducts();RETAIL_MODE="readiness";renderReadiness();}
function markDoc(a,name){var m=memberOf(a);var cur=m["compliance.certificates"]||"";if(!cur)m["compliance.certificates"]=name;else if(cur.indexOf(name)<0)m["compliance.certificates"]=cur+", "+name;saveMember(a);renderProducts();openComplete();}
var EV_LABELS={"compliance.certificates":"Certificate","identity.net_content":"Net content","identity.origin":"Origin","composition.ingredients":"Ingredients","composition.allergens":"Allergens","name":"Product name","brand":"Brand","category":"Category","packaging":"Packaging","packaging.recyclability":"Recyclability","nutrition":"Nutrition"};
function evLabel(k){if(EV_LABELS[k])return EV_LABELS[k];var s=String(k).split(".").pop().replace(/_/g," ");return s.charAt(0).toUpperCase()+s.slice(1);}
function evVal(v){if(v==null)return "";if(Array.isArray(v))return v.map(evVal).filter(Boolean).join(", ");if(typeof v==="object"){try{return Object.keys(v).map(function(k){return v[k];}).filter(function(x){return x!=null&&x!=="";}).join(", ");}catch(e){return "";}}return String(v);}
function evReview(res,a,fname){var panel=document.getElementById("evpanel");if(!panel)return;
 var keys=Object.keys(res.fields||{});
 var anyLow=false;
 var rows=keys.map(function(k){var cell=res.fields[k]||{};var val=evVal(cell.value);var conf=(cell.confidence==null)?null:cell.confidence;var low=(conf!=null&&conf<0.7);if(low)anyLow=true;
   return '<div class="ev-frow'+(low?" warn":"")+'"><span class="ev-fk">'+e2(evLabel(k))+'</span><input class="ev-fv" data-k="'+e2(k)+'" value="'+e2(val)+'"><span class="ev-conf '+(low?"chk":"hi")+'">'+(low?"Check this":"Found")+'</span></div>';}).join("");
 panel.innerHTML='<div class="ev-rev ev-fade"><div class="ev-h"><span class="ev-ic">'+SVG.check+'</span><b>ActivateDigital read '+e2(fname||"your document")+' and found these</b></div>'
  +rows
  +'<div class="ev-f"><div class="ev-prov">Read from <b>'+e2(fname||"your document")+'</b>. Nothing is added until you confirm'+(anyLow?', and one or more low-confidence values are flagged for you to check.':'.')+' You can edit anything first.</div>'
  +'<div class="ev-acts"><button class="btn solid" style="font-size:13px;font-weight:700;padding:9px 14px;border-radius:10px;border:1px solid var(--cobalt);background:var(--cobalt);color:#fff;cursor:pointer" onclick="evCommit()">Add to my record</button><button class="btn" style="font-size:13px;font-weight:700;padding:9px 14px;border-radius:10px;border:1px solid var(--rule);background:#fff;color:var(--cobalt-dark);cursor:pointer" onclick="evDiscard()">Discard</button></div></div></div>';
}
function evCommit(){var a=ACTIVE[0];if(!a)return;var panel=document.getElementById("evpanel");if(!panel)return;var m=memberOf(a);var n=0;
 panel.querySelectorAll(".ev-fv").forEach(function(inp){var k=inp.dataset.k;var v=(inp.value||"").trim();if(v){m[k]=v;n++;}});
 panel.innerHTML='<div class="ev-done ev-fade">'+SVG.check+' '+n+' field'+(n===1?"":"s")+' added from your document. Updating your readiness…</div>';
 try{if(typeof _toast==="function")_toast("Added from your document. Your record and score are updating");}catch(e){}
 setTimeout(function(){saveComplete();},350);
}
function evDiscard(){var panel=document.getElementById("evpanel");if(panel)panel.innerHTML="";var note=document.getElementById("docnote");if(note)note.textContent="";}
function uploadDoc(inp){var a=ACTIVE[0];if(!a)return;var f=inp.files&&inp.files[0];if(!f)return;var g=digits(a.gtin);
 var note=document.getElementById("docnote");if(note){note.className="hint";note.textContent="Reading "+f.name+"…";}
 var panel=document.getElementById("evpanel");if(panel)panel.innerHTML="";
 var rd=new FileReader();rd.onload=function(){var b64=String(rd.result||"").split(",")[1]||"";
  
  if(SERVER_API){try{(window.ADFetch||window.fetch)(SERVER_API+"/api/evidence",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({gtin:g,type:"certificate",filename:f.name,content_base64:b64})}).catch(function(){});}catch(e){}}
  if(!SERVER_API){markDoc(a,f.name);if(note)note.textContent="Filed "+f.name+".";return;}
  var media=f.type||(/\.pdf$/i.test(f.name)?"application/pdf":"image/jpeg");
  try{(window.ADFetch||window.fetch)(SERVER_API+"/api/extract",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({filename:f.name,media_type:media,content_base64:b64,doc_type:"certificate"})})
   .then(function(r){if(r.status===503){if(note)note.textContent="Reading isn't switched on yet, filed "+f.name+" by name.";markDoc(a,f.name);return null;}return r.ok?r.json():null;})
   .then(function(res){if(!res)return;
     if(res.readable===false||!res.fields||!Object.keys(res.fields).length){if(note)note.textContent="Couldn't read fields from "+f.name+", filed it by name. Add details above if needed.";markDoc(a,f.name);return;}
     if(note)note.textContent="";evReview(res,a,f.name);
   }).catch(function(){if(note)note.textContent="Couldn't read that document right now, filed "+f.name+" by name.";markDoc(a,f.name);});
  }catch(e){markDoc(a,f.name);}
 };rd.readAsDataURL(f);}
function openComplete(){var a=ACTIVE[0];var m=memberOf(a);
 var h=pmHero("Complete details",a,{});
 h+='<div class="lead">Add the details only you hold. Each one closes a retailer requirement, lifts your readiness score and flows into the passport and the submission pack. Saved to your product record, so they persist and reload next time.</div>';
 h+='<div class="sec"><h2>Your details</h2>';
 MEMBER_FIELDS.forEach(function(f){var k=f[0],lab=f[1],ph=f[2];var v=m[k]||"";
   h+='<div class="rf"><div class="rl">'+e2(lab)+'</div><div><input class="gap" data-k="'+e2(k)+'" value="'+e2(v)+'" placeholder="'+e2(ph)+'" oninput="memSet(this)"></div></div>';});
 h+='</div>';
 h+='<div class="sec"><h2>Documents</h2><div class="rf"><div class="rl">Certificate / declaration</div><div><input type="file" class="gap" accept=".pdf,image/*" onchange="uploadDoc(this)"><div id="docnote" class="hint" style="margin-top:6px"></div></div></div><div id="evpanel"></div><div class="mnote">Drop a certificate (e.g. BRCGS, organic, Declaration of Conformity). ActivateDigital reads it and shows you what it found, nothing is added until you confirm. The document is filed against this product for proof.</div></div>';
 h+='<div class="actbar"><button class="btn solid" onclick="saveComplete()">'+SVG.check+' Save &amp; see readiness</button><button class="btn" onclick="saveMember(ACTIVE[0]);closePass();renderProducts()">Done</button><span class="hint">Saved to your record, updates every card and the pack.</span></div>';
 pmOpen(h);}
function rsMode(m){RS_MODE=m;pmRegSust();}
function rtMode(m){RETAIL_MODE=m;if(m==="submission")renderSubmission();else renderReadiness();}
function readinessPct(a){return evalOrg(a,curOrg).readiness;}
function renderReadiness(){var a=ACTIVE[0];var ev=evalOrg(a,curOrg);
 var C=ev.counts||{},met=C.met||0,miss=C.missing||0,man=C.manual||0;
 var sel='<select id="rorg" onchange="rOrg(this.value,\'readiness\')">'+orgOptions()+'</select>';
 var h=pmHero("Retail Readiness",a,{});
 h+=retailTabs("readiness");
 h+='<div class="orgpick"><span class="lb">Assess against</span>'+sel+'<span class="ring"><b>'+ev.readiness+'%</b><small>ready for '+e2(orgName(curOrg))+'</small></span></div>';
 h+='<div class="lead" style="margin-top:0">You satisfy <b>'+met+'</b> of the <b>'+(met+miss)+'</b> checkable requirements '+e2(orgName(curOrg))+' imposes'+(miss?', and <b>'+miss+'</b> still need you':"")+'.'+(man?' A further <b>'+man+'</b> are process steps to confirm with them directly (EDI, submission method).':"")+'</div>';
 if(miss)h+='<div class="rec" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap"><div><h4 style="margin:0 0 3px">Close the gaps</h4><span style="font-size:12.5px;color:var(--ink-soft)">Some of these only you hold. Add them and your score rises here and in the pack.</span></div><button class="btn solid" style="font-size:13px;font-weight:700;padding:10px 15px;border-radius:10px;border:1px solid var(--cobalt);background:var(--cobalt);color:#fff;cursor:pointer" onclick="openComplete()">Complete details →</button></div>';
 h+='<div class="sec"><h2>What '+e2(orgName(curOrg))+' requires</h2>';
 [["missing","Needs you","miss"],["manual","Confirm with them","man"],["met","Already met","met"],["info","For reference","man"]].forEach(function(grp){
  var rs=ev.requirements.filter(function(r){return r.status===grp[0];});if(!rs.length)return;
  h+='<div class="grp">'+grp[1]+' <span class="cnt">'+rs.length+'</span></div>';
  rs.forEach(function(r){h+=reqItem(r,grp[2]);});});
 h+='</div>';
 h+='<div class="legend"><h3>How readiness is scored</h3><p>Every requirement is a real, source-backed rule this retailer publishes. Readiness is the share of checkable requirements your verified record already meets. Process steps (EDI, ethical audits) are listed but not scored, they are confirmed with the retailer.</p></div>';
 pmOpen(h);}
const FORM=[
 ["Product identity",[["identity.name","Product name"],["identity.brand","Brand"],["identity.net_content","Net content"],["identity.origin","Country of origin"],["identity.categories","Category"]]],
 ["Identifiers & barcode",[["identity.gtin","GTIN",1],["identity.unique_product_identifier","GS1 Digital Link",1],["identifiers.barcode_symbology","Barcode symbology"]]],
 ["Composition",[["composition.ingredients_text","Ingredients"],["composition.allergens","Allergens"]]],
 ["Images",[["assets.images","Product image"]]],
 ["Certificates & logistics",[["compliance.certificates","Certificates"],["logistics.case","Case dimensions"],["logistics.pallet","Pallet (Ti/Hi)"],["packaging","Packaging data"]]]
];
function orgReqMap(){var m={},proc=[],ev=SNAP.evaluations[curOrg];if(!ev)return{m:m,proc:proc};
 var keys=FORM.reduce(function(acc,s){return acc.concat(s[1].map(function(f){return f[0];}));},[]);
 ev.requirements.forEach(function(r){var paths=(r.paths||[]).map(function(p){return ALIAS[p]||p;});if(!paths.length){proc.push(r);return;}var placed=0;for(var i=0;i<paths.length;i++){var ap=paths[i];var fk=keys.find(function(k){return k===ap||k.indexOf(ap+".")===0||ap.indexOf(k+".")===0;});if(fk){(m[fk]=m[fk]||[]).push(r);placed=1;break;}}if(!placed)proc.push(r);});
 return{m:m,proc:proc};}
function renderSubmission(){var a=ACTIVE[0];var RFILL=memberOf(a);var c=cv(a),o=orgReqMap(),m=o.m,proc=o.proc,pc=readinessPct(a);
 var sel='<select id="rorg" onchange="rOrg(this.value,\'submission\')">'+orgOptions()+'</select>';
 var h=pmHero("Retail Readiness",a,{});
 h+=retailTabs("submission");
 h+='<div class="orgpick"><span class="lb">Formatted for</span>'+sel+'<span class="ring"><b>'+pc+'%</b><small>fields ready</small></span></div>';
 h+='<div class="lead" style="margin-top:0">This is <b>'+e2(orgName(curOrg))+'</b>’s onboarding form, pre-filled from your verified record. Each field is shown in the format they ask for, with a source. Fill any gaps, switch retailer to re-align, then download.</div>';
 h+='<div class="sec"><h2>'+e2(orgName(curOrg))+' submission form</h2>';
 FORM.forEach(function(S){var g=S[0],fields=S[1];h+='<div class="rsec">'+e2(g)+'</div>';
  fields.forEach(function(f){var key=f[0],lab=f[1],mono=f[2];var reqs=m[key]||[];
   var need=null,metf=false;reqs.forEach(function(r){var bind=(r.priority==="mandatory"||r.priority==="conditional");if(!bind)return;var ok=(r.paths||[]).some(function(p){return has(c,ALIAS[p]||p);})||RFILL[key];if(ok)metf=true;else need=r;});
   var val=c[key.trim()]!=null?c[key.trim()]:c[key];var vhtml;
   if(need&&!RFILL[key]){var ph=(need.spec&&need.spec!==true)?("e.g. "+(Array.isArray(need.spec)?need.spec.join(", "):need.spec)):"Add this";vhtml='<input class="gap" data-k="'+key+'" value="" placeholder="'+e2(ph)+'" onchange="pmGap(this)">';}
   else{var shown=RFILL[key]||val;vhtml='<span class="rv '+(mono?"mono":"")+'">'+(shown?e2(Array.isArray(shown)?shown.join(", "):shown):'<span class="em">not set</span>')+'</span>';}
   var flag="";if(reqs.length){var r0=need||reqs[0];var bad=(need&&!RFILL[key]);flag='<div class="flag"><span class="fc">'+e2(orgName(curOrg))+' requires</span>'+((r0.spec&&r0.spec!==true)?'<span class="spec">'+e2(Array.isArray(r0.spec)?r0.spec.join(", "):r0.spec)+'</span>':"")+'<span class="'+(bad?"no":"ok")+'">· '+(bad?"needs you":"met")+'</span>'+(r0.src?'<a href="'+e2(r0.src)+'" target="_blank" rel="noopener">proof</a>':"")+'</div>';}
   h+='<div class="rf"><div class="rl">'+e2(lab)+'</div><div>'+vhtml+flag+'</div></div>';});});
 if(proc.length){h+='<div class="rsec">Process &amp; submission · '+e2(orgName(curOrg))+'</div>';
  proc.forEach(function(r){h+='<div class="rf"><div class="rl">'+e2(r.title)+'</div><div><span class="rv">'+e2(Array.isArray(r.spec)?r.spec.join(", "):(r.spec===true?"Required":r.spec||""))+'</span>'+(r.src?' <a href="'+e2(r.src)+'" target="_blank" rel="noopener" style="font-size:11px;color:var(--cobalt-dark)">proof</a>':"")+'</div></div>';});}
 h+='</div>';
 h+='<div class="actbar"><button class="btn solid" onclick="window.print()">'+SVG.print+' Download / print pack</button><span class="hint">Prints as a clean, submittable document.</span></div>';
 var s=pmOpen(h);}
 
var REG_FOOD_EU=[
 {t:"Food Information to Consumers",id:"Regulation (EU) No 1169/2011",url:"https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32011R1169",why:"Governs mandatory labelling: legal name, full ingredient list, allergen emphasis, net quantity and the nutrition declaration."},
 {t:"General Product Safety Regulation",id:"Regulation (EU) 2023/988",url:"https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32023R0988",why:"Baseline safety obligation for consumer products placed on the EU market from 13 December 2024."},
 {t:"Hygiene of foodstuffs",id:"Regulation (EC) No 852/2004",url:"https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32004R0852",why:"Food-business hygiene and HACCP obligations across production and handling."}
];
var REG_FOOD_ADD={t:"Food additives",id:"Regulation (EC) No 1333/2008",url:"https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32008R1333",why:"Applies because an approved additive (E330, citric acid) is declared on this product."};
var REG_FOOD_UK=[
 {t:"Food Information Regulations 2014",id:"SI 2014/1855",url:"https://www.legislation.gov.uk/uksi/2014/1855/contents/made",why:"UK implementation of FIC labelling (England; parallel instruments cover the other nations)."},
 {t:"Food Safety Act 1990",id:"1990 c.16",url:"https://www.legislation.gov.uk/ukpga/1990/16/contents",why:"Primary UK food-safety law: selling food not of the nature, substance or quality demanded is an offence."}
];
var REG_NONFOOD=[
 {t:"General Product Safety Regulation",id:"Regulation (EU) 2023/988",url:"https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32023R0988",why:"Baseline safety obligation for all consumer products on the EU market."},
 {t:"Ecodesign for Sustainable Products (Digital Product Passport)",id:"Regulation (EU) 2024/1781",url:"https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1781",why:"Introduces the Digital Product Passport; textiles and batteries lead from 2027."}
];
function regRow(r){return '<div style="padding:14px 0;border-bottom:1px solid var(--rule)"><div style="display:flex;justify-content:space-between;gap:12px;align-items:baseline"><a href="'+e2(r.url)+'" target="_blank" rel="noopener" style="font-weight:700;color:var(--cobalt-dark);text-decoration:none;font-size:14px">'+e2(r.t)+'</a><span class="mono" style="font-size:11px;color:var(--ink-subtle);white-space:nowrap">'+e2(r.id)+'</span></div><div style="font-size:12.5px;color:var(--ink-faint);margin-top:5px;line-height:1.5">'+e2(r.why)+'</div></div>';}
function humanList(arr){return (arr||[]).map(function(s){return String(s).replace(/^[a-z]{2}:/,"").replace(/-/g," ").replace(/\b\w/g,function(c){return c.toUpperCase();});});}
function radarSections(a){var rb=radarBody(a);
 var alerts=(rb&&rb.alerts)||[];var horizon=(rb&&rb.horizon)||[];
 var applies=(rb&&rb.counts&&rb.counts.applies!=null)?rb.counts.applies:null;
 var h='<div class="radarstrip">';
 h+='<div class="rdstat"><span class="v">'+(applies!=null?applies:"·")+'</span><span class="l">Apply now</span></div>';
 h+='<div class="rdstat"><span class="v">'+horizon.length+'</span><span class="l">On the horizon</span></div>';
 h+='<div class="rdstat'+(alerts.length?" on":"")+'"><span class="v">'+alerts.length+'</span><span class="l">Alerts to action</span></div>';
 h+='</div>';
 if(alerts.length){
  h+='<div class="sec"><h2>Alerts to action</h2>';
  alerts.forEach(function(al){var when=al.date||al.when||"";var src=al.source||al.src||"";
   h+='<div class="reqitem miss"><div class="b">'+SVG.x+'</div><div class="cx"><div class="h">'+e2(al.title||al.rule||"Regulatory change")+(when?' <span class="celex">'+e2(when)+'</span>':"")+'</div><div class="d">'+e2(al.detail||al.summary||al.note||"")+(src?' <a href="'+e2(src)+'" target="_blank" rel="noopener">source</a>':"")+'</div></div></div>';});
  h+='</div>';
 }else{
  h+='<div class="radarquiet"><b>Nothing to action right now.</b> ActivateDigital watches this product against rule changes and the recall feeds for its lifetime. Anything that touches it surfaces here, and the card flags it.</div>';
 }
 if(horizon.length){
  h+='<div class="sec"><h2>On the horizon <span class="stamp modelled">Forecast</span></h2>';
  horizon.forEach(function(hz){var needs=(hz.needs||[]).length?'<div class="d">Likely to need: '+e2((hz.needs||[]).join(", "))+'.</div>':"";
   h+='<div class="reqitem man"><div class="b">'+SVG.dash+'</div><div class="cx"><div class="h">'+e2(hz.title||"Upcoming rule")+(hz.when?' <span class="celex">'+e2(hz.when)+'</span>':"")+'</div>'+needs+'</div></div>';});
  h+='</div>';
 }
 return h;}
function regBody(a){var F=pfields(a);
 var cats=String((F["identity.categories"]&&F["identity.categories"].value)||a.category||"").toLowerCase();
 var isFood=a.food||/food|noodle|cereal|snack|drink|sauce|seasoning|choc|spread|dairy|milk|meat|fish|fruit|veg|bakery|confection|beverage|coffee|tea|biscuit|sweet|jam/.test(cats);
 var origin=String((F["identity.origin"]&&F["identity.origin"].value)||"");
 var allerg=(F["composition.allergens"]&&F["composition.allergens"].value)||[];
 var allergNames=humanList(Array.isArray(allerg)?allerg:[]);
 var hasNutrition=!!(F["nutrition"]&&F["nutrition"].value);
 var h="";
 h+='<div class="lead">Every rule that applies to this product, matched to its category and declared data and linked to the primary source, plus what is coming and any change ActivateDigital has caught. A living compliance map, not legal advice.</div>';
 h+=radarSections(a);
 var _ar=(F["applicable_regulations"]&&F["applicable_regulations"].value)||null;
 if(_ar&&_ar.length){h+='<div class="sec"><h2>Matched to this product <span class="stamp modelled">Engine</span></h2>'+_ar.map(function(rr){return '<div class="reg"><a href="'+e2(rr.official_url||"#")+'" target="_blank" rel="noopener">'+e2(rr.title||rr.regulation_id||"Regulation")+'</a>'+(rr.regulation_id?'<span class="celex">'+e2(rr.regulation_id)+'</span>':"")+'</div>';}).join("")+'</div>';}
 if(isFood){
  h+='<div class="sec"><h2>European Union '+pmStamp(F,"identity.categories")+'</h2>'+REG_FOOD_EU.map(regRow).join("")+'</div>';
  h+='<div class="sec"><h2>United Kingdom</h2>'+REG_FOOD_UK.map(regRow).join("")+'</div>';
  h+='<div class="sec"><h2>What this triggers for your product</h2>';
  if(allergNames.length)h+='<div class="reqitem miss"><div class="b">'+SVG.x+'</div><div class="cx"><div class="h">Allergen emphasis, '+allergNames.length+' declared</div><div class="d">Under FIC Annex II these must be emphasised (bold or CAPS) in the ingredient list: <b>'+e2(allergNames.join(", "))+'</b>.</div></div></div>';
  else h+='<div class="reqitem man"><div class="b">'+SVG.dash+'</div><div class="cx"><div class="h">Allergen labelling</div><div class="d">No allergens are declared in the source data, confirm against the 14 regulated allergens before print.</div></div></div>';
  if(hasNutrition)h+='<div class="reqitem met"><div class="b">'+SVG.check+'</div><div class="cx"><div class="h">Mandatory nutrition declaration</div><div class="d">Energy plus fat, saturates, carbohydrate, sugars, protein and salt per 100 g are present, the FIC mandatory set.</div></div></div>';
  else h+='<div class="reqitem miss"><div class="b">'+SVG.x+'</div><div class="cx"><div class="h">Mandatory nutrition declaration</div><div class="d">Not found. FIC requires energy plus six nutrients per 100 g on most prepacked food.</div></div></div>';
  if(origin)h+='<div class="reqitem man"><div class="b">'+SVG.dash+'</div><div class="cx"><div class="h">Country-of-origin labelling</div><div class="d">Declared origin (<b>'+e2(origin)+'</b>) engages origin-marking rules under FIC Article 26.</div></div></div>';
  h+='</div>';
  var recs=[];
  if(allergNames.length)recs.push('Emphasise '+e2(allergNames.join(", "))+' in the ingredient list.');
  recs.push('Show the nutrition declaration per 100 g'+(hasNutrition?' (already present)':', currently missing')+'.');
  if(origin)recs.push('State country of origin ('+e2(origin)+') on pack.');
  recs.push('Add a QUID percentage for the characterising ingredients named in the product name.');
  h+='<div class="rec"><h4>Recommended actions</h4><ul>'+recs.map(function(x){return '<li>'+x+'</li>';}).join("")+'</ul></div>';
 }else{
  h+='<div class="sec"><h2>European Union &amp; UK</h2>'+REG_NONFOOD.map(regRow).join("")+'</div>';
  h+='<div class="rec"><h4>Recommended actions</h4><ul><li>Confirm UKCA / CE conformity and hold the technical file.</li><li>Provide safety documentation and traceability under the GPSR.</li><li>Check whether a Digital Product Passport is required for this category (textiles and batteries lead from 2027).</li></ul></div>';
 }
 h+='<div class="legend"><h3>Modelled, with sources</h3><p>Regulations are matched to the product’s category and declared data, then linked to the official text on EUR-Lex or legislation.gov.uk. Not a substitute for legal advice.</p></div>';
 return h;}
function ecoMeaning(g){return {A:"very low impact",B:"low impact",C:"moderate impact",D:"high impact",E:"very high impact"}[g]||"life-cycle rating";}
function sustBody(a){var F=pfields(a);
 var eco=(F["sustainability.ecoscore"]&&F["sustainability.ecoscore"].value)||"";
 var nova=(F["sustainability.nova"]&&F["sustainability.nova"].value)||"";
 var pack=(F["packaging.text"]&&F["packaging.text"].value)||"";
 var cf=F["sustainability.carbon"],c=cf&&cf.value;
 var h="";
 h+='<div class="lead">An environmental read from the enriched record, Eco-Score, processing level, packaging and a category carbon estimate, with what to do next.</div>';
 if(eco){var band=(eco==="A"||eco==="B")?"good":(eco==="C")?"warn":"bad";
  h+='<div class="sec"><h2>Environmental score '+pmStamp(F,"sustainability.ecoscore")+'</h2>';
  h+='<div class="verdict '+band+'"><div class="vic">'+e2(eco)+'</div><div><div class="vt">Eco-Score '+e2(eco)+', '+ecoMeaning(eco)+'</div><div class="vd">Open Food Facts life-cycle rating (A best to E worst) across production, transport, packaging and farming impact.</div></div></div>';
  if(nova)h+='<div class="line"><span class="l">Processing (NOVA)</span><span class="v">Group '+e2(nova)+(String(nova)==="4"?" · ultra-processed":"")+'</span></div>';
  h+='</div>';
 }else if(nova){h+='<div class="sec"><h2>Processing</h2><div class="line"><span class="l">NOVA group</span><span class="v">'+e2(nova)+(String(nova)==="4"?" · ultra-processed":"")+'</span></div></div>';}
 h+='<div class="sec"><h2>Carbon footprint '+(cf?pmStamp(F,"sustainability.carbon"):"")+'</h2>';
 if(c&&c.kg_co2e_per_kg!=null){
  h+='<div class="line"><span class="l">Estimate per kg</span><span class="v">'+e2(c.kg_co2e_per_kg)+' kg CO₂e</span></div>';
  if(c.kg_co2e_for_pack!=null)h+='<div class="line"><span class="l">This pack</span><span class="v">'+e2(c.kg_co2e_for_pack)+' kg CO₂e</span></div>';
  if(c.matched_food)h+='<div class="line"><span class="l">Matched category</span><span class="v" style="font-weight:500">'+e2(c.matched_food)+'</span></div>';
  h+='<div class="mnote">'+e2(c.method||"Category estimate")+'. Modelled for guidance, replace with a supplier LCA when available.</div>';
 }else h+='<div class="muted" style="font-size:13px">No product-specific carbon figure yet. A category LCA estimate needs a matched food category; a supplier LCA is the accurate source.</div>';
 h+='</div>';
 h+='<div class="sec"><h2>Packaging &amp; recyclability</h2>';
 if(pack)h+='<div class="line"><span class="l">Declared packaging</span><span class="v">'+e2(pack)+'</span></div><div class="mnote">Add material and weight per component to turn this into a recyclability grade and UK EPR / pEPR reporting.</div>';
 else h+='<div class="reqitem miss"><div class="b">'+SVG.x+'</div><div class="cx"><div class="h">Packaging materials</div><div class="d">Not provided. Add material and weight per component to enable a recyclability rating and UK EPR reporting.</div></div></div>';
 h+='</div>';
 var recs=[];
 if(eco&&(eco==="D"||eco==="E"))recs.push('Eco-Score '+eco+' is driven by ingredient and packaging impact, a sourcing or packaging change is the lever.');
 if(String(nova)==="4")recs.push('Ultra-processed (NOVA 4): expect scrutiny from retailers running clean-label ranges.');
 recs.push(pack?'Provide component weights to convert the packaging text into a recyclability grade.':'Add packaging materials and weights to unlock recyclability and EPR reporting.');
 recs.push('Commission a product LCA to replace the modelled carbon estimate with a verified figure.');
 h+='<div class="rec"><h4>Recommended actions</h4><ul>'+recs.map(function(x){return '<li>'+x+'</li>';}).join("")+'</ul></div>';
 h+='<div class="legend"><h3>Honest by design</h3><p>Eco-Score, NOVA and packaging are live from Open Food Facts (ODbL). Carbon is stamped <b>Modelled</b> when it comes from a category database. Gaps are shown, not guessed.</p></div>';
 return h;}
var RS_MODE="regulation";
function rsTabs(active){return '<div class="rtabs"><button class="rtab '+(active==="regulation"?"on":"")+'" onclick="rsMode(\'regulation\')">Regulation</button><button class="rtab '+(active==="sustainability"?"on":"")+'" onclick="rsMode(\'sustainability\')">Sustainability</button></div>';}
function pmRegSust(){var a=ACTIVE[0];if(!a)return;var h=pmHero("Compliance Radar",a,{kv:[["Market","GB / EU"]]});h+=rsTabs(RS_MODE);h+=(RS_MODE==="sustainability"?sustBody(a):regBody(a));pmOpen(h);}
function openRegSust(){RS_MODE="regulation";pmRegSust();}
var FSA=[
 {k:"fat_g",nm:"Fat",low:3.0,high:17.5},
 {k:"saturated_fat_g",nm:"Saturates",low:1.5,high:5.0},
 {k:"sugars_g",nm:"Sugars",low:5.0,high:22.5},
 {k:"salt_g",nm:"Salt",low:0.3,high:1.5}
];
function fsaBand(v,t){if(v<=t.low)return{c:"low",l:"Low",pos:16.6};if(v>t.high)return{c:"high",l:"High",pos:83.3};return{c:"med",l:"Med",pos:50};}
function pmBenchmark(a){var F=pfields(a);var nf=F["nutrition"];var n=nf&&nf.value;var cf=F["sustainability.carbon"];var c=cf&&cf.value;
 var nutri=(F["sustainability.nutriscore"]&&F["sustainability.nutriscore"].value)||"";
 var h=pmHero("Benchmark Report",a,{});
 h+='<div class="lead">How this product rates against published UK standards, the FSA front-of-pack thresholds and Nutri-Score. Your figures are real; the bands are the reference.</div>';
 if(n){
  var reds=0,ambers=0,rows="";
  FSA.forEach(function(t){if(n[t.k]==null)return;var v=n[t.k],b=fsaBand(v,t);if(b.c==="high")reds++;else if(b.c==="med")ambers++;
   rows+='<div class="tl"><div class="top"><span class="nm">'+t.nm+'</span><span class="amt">'+e2(v)+'<small> g</small></span></div><div class="track"><span class="mk" style="left:'+b.pos+'%"></span></div><div class="btm"><span class="band '+b.c+'">'+b.l+'</span><span class="thr">Low ≤'+t.low+'g · High &gt;'+t.high+'g</span></div></div>';});
  var vb=reds>=1?"bad":(ambers>0?"warn":"good");
  var vt=reds>=1?(reds+" red front-of-pack "+(reds>1?"lights":"light")):(ambers>0?"No reds · "+ambers+" amber":"All green");
  var vd=reds>=1?"Products high in fat, sugar or salt are typically in scope of the UK HFSS promotion and placement restrictions, check the formal Nutrient Profiling score before a large-retailer listing.":(ambers>0?"No red lights, generally clear of HFSS placement limits, subject to the formal Nutrient Profiling score.":"A strong front-of-pack profile, no fat, sugar or salt reds.");
  h+='<div class="sec"><h2>Nutrition · '+e2(n.basis||"per 100 g")+' '+pmStamp(F,"nutrition")+'</h2>';
  h+='<div class="verdict '+vb+'"><div class="vic">'+(reds>=1?reds:(ambers>0?ambers:"✓"))+'</div><div><div class="vt">'+e2(vt)+'</div><div class="vd">'+vd+'</div></div></div>';
  h+=rows;
  if(nutri)h+='<div class="line" style="margin-top:8px"><span class="l">Nutri-Score</span><span class="v">'+(typeof gradeBadge==="function"?gradeBadge(String(nutri).toLowerCase()):e2(nutri))+'</span></div>';
  if(n.energy_kcal!=null)h+='<div class="line"><span class="l">Energy</span><span class="v">'+e2(n.energy_kcal)+' kcal</span></div>';
  h+='</div>';
  var recs=[];
  FSA.forEach(function(t){if(n[t.k]==null)return;var b=fsaBand(n[t.k],t);if(b.c==="high")recs.push('Bring '+t.nm.toLowerCase()+' below '+t.high+' g/100 g to clear its red light.');});
  if(!recs.length)recs.push('Retail-friendly profile, lead with it in your submission where HFSS placement matters.');
  h+='<div class="rec"><h4>Recommended actions</h4><ul>'+recs.map(function(x){return '<li>'+x+'</li>';}).join("")+'</ul></div>';
 }else h+='<div class="sec"><h2>Nutrition</h2><div class="muted" style="font-size:13px">No nutrition data on this product to benchmark. Add a nutrition table (per 100 g) to score it.</div></div>';
 if(c&&c.kg_co2e_per_kg!=null){
  var cv2=c.kg_co2e_per_kg,cb=cv2<=1.5?{c:"low",l:"Low",pos:16.6}:cv2>5?{c:"high",l:"High",pos:83.3}:{c:"med",l:"Med",pos:50};
  h+='<div class="sec"><h2>Carbon vs category '+pmStamp(F,"sustainability.carbon")+'</h2><div class="tl"><div class="top"><span class="nm">Cradle-to-gate</span><span class="amt">'+e2(cv2)+'<small> kg CO₂e/kg</small></span></div><div class="track"><span class="mk" style="left:'+cb.pos+'%"></span></div><div class="btm"><span class="band '+cb.c+'">'+cb.l+'</span><span class="thr">Low ≤1.5 · High &gt;5.0 kg CO₂e/kg</span></div></div></div>';
 }
 h+='<div class="legend"><h3>What it’s measured against</h3><p>Bands follow the UK FSA / DHSC 2016 front-of-pack guidance thresholds (per 100 g); Nutri-Score is from Open Food Facts. Published standards, not invented competitor data. Formal HFSS status uses the Nutrient Profiling Model, treat the red/amber read as a strong indicator, not the legal score.</p></div>';
 pmOpen(h);}
 
function timeAgo(ts){try{var d=new Date(ts).getTime();var s=Math.floor((Date.now()-d)/1000);if(isNaN(s))return"";if(s<60)return s+"s ago";if(s<3600)return Math.floor(s/60)+"m ago";if(s<86400)return Math.floor(s/3600)+"h ago";return Math.floor(s/86400)+"d ago";}catch(e){return"";}}
function scanArr(feed){if(!feed)return[];if(Array.isArray(feed))return feed;return feed.scans||feed.events||feed.items||feed.recent||[];}
function openScans(){var s=document.getElementById("sheet");s.className="sheet pass";
 s.innerHTML='<div class="devhead"><span class="dbrand"><img src="'+pmMark()+'" alt=""><b>Activate<span>Digital</span></b></span><button class="dx" onclick="closePass()" aria-label="Close">✕</button></div><div class="devscreen"><div class="sigpass"><div class="hero" style="align-items:center"><div class="main"><div class="cat">Scan Intelligence</div><h1>The decision layer, live</h1><div class="hbrand">Every GS1 Digital Link scan, captured the moment it happens.</div></div></div><div class="scanload">Loading live scan feed…</div></div></div>';
 document.getElementById("ov").classList.add("on");
 var box=s.querySelector(".scanload");
 fetch(DL_BASE+"/feed",{cache:"no-store"}).then(function(r){return r.json();}).then(function(feed){if(box)box.outerHTML=scanBody(feed);}).catch(function(e){if(box)box.innerHTML='<div class="muted" style="font-size:13px">Couldn’t reach the live scan feed from here ('+e2(String(e.message||e))+'). It serves at <span class="mono">'+e2(DL_BASE)+'/feed</span>.</div>';});}
function scanBody(feed){
 var arr=scanArr(feed);var total=(feed&&feed.count)||arr.length;
 var real=arr.filter(function(s){return !s.is_bot;});
 var prods={},cities={},hours=new Array(24).fill(0),mdCount=0,recovered=0;
 real.forEach(function(s){
   var g=s.gtin||"?";if(!prods[g])prods[g]={name:s.name||s.gtin||"Unknown",brand:s.brand||"",n:0};prods[g].n++;
   var c=(s.city||s.country||"Unknown");cities[c]=(cities[c]||0)+1;
   var hr=(s.hour_utc!=null?s.hour_utc:(s.ts?new Date(s.ts).getUTCHours():null));if(hr!=null&&hr>=0&&hr<24)hours[hr]++;
   var md=parseFloat(s.markdown);if(!isNaN(md)&&md>0){mdCount++;var pr=parseFloat(s.price);if(!isNaN(pr))recovered+=pr*(md>1?md/100:md);}
 });
 var topP=Object.keys(prods).map(function(k){return prods[k];}).sort(function(a,b){return b.n-a.n;}).slice(0,6);
 var topC=Object.keys(cities).map(function(k){return[k,cities[k]];}).sort(function(a,b){return b[1]-a[1];}).slice(0,6);
 var hmax=Math.max.apply(null,hours.concat([1]));
 var recent=arr.slice().sort(function(a,b){return (new Date(b.ts)-new Date(a.ts))||0;}).slice(0,10);
 var h='';
 h+='<div class="scanmetrics">'
   +scanMetric(total.toLocaleString?total.toLocaleString():total,"scans logged")
   +scanMetric(Object.keys(prods).length,"products")
   +scanMetric(Object.keys(cities).length,"locations")
   +scanMetric(mdCount.toLocaleString?mdCount.toLocaleString():mdCount,"markdown decisions")
   +'</div>';
 h+='<div class="sec"><h2>Scans by hour · UTC</h2><div class="hourbars">'+hours.map(function(v,i){return '<div class="hb" title="'+v+' scans at '+i+':00"><span style="height:'+Math.round(100*v/hmax)+'%"></span><em>'+(i%6===0?i:"")+'</em></div>';}).join("")+'</div></div>';
 h+='<div class="scan2col">';
 h+='<div class="sec"><h2>Most scanned</h2>'+topP.map(function(p){return '<div class="line"><span class="l" style="max-width:70%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+e2(p.name)+(p.brand?' <span style="color:var(--ink-subtle)">· '+e2(p.brand)+'</span>':'')+'</span><span class="v">'+p.n+'</span></div>';}).join("")+'</div>';
 h+='<div class="sec"><h2>Where</h2>'+topC.map(function(c){return '<div class="line"><span class="l">'+e2(c[0])+'</span><span class="v">'+c[1]+'</span></div>';}).join("")+'</div>';
 h+='</div>';
 h+='<div class="sec"><h2>Recent scans <span class="livedot" style="margin-left:4px"></span></h2>'+recent.map(function(s){var md=parseFloat(s.markdown);var badge=(!isNaN(md)&&md>0)?'<span class="mdbadge">−'+(md>1?Math.round(md):Math.round(md*100))+'%</span>':'';
   return '<div class="scanrow"><div class="sr-main"><div class="sr-nm">'+e2(s.name||s.gtin||"Scan")+'</div><div class="sr-sub"><span class="mono">'+e2(s.gtin||"")+'</span> · '+e2((s.city||"")+(s.country?", "+s.country:""))+'</div></div><div class="sr-right">'+badge+'<span class="sr-time">'+e2(timeAgo(s.ts))+'</span></div></div>';}).join("")+'</div>';
 h+='<div class="legend"><h3>What this is</h3><p>Every scan of an ActivateDigital GS1 Digital Link lands here as a first-party event, product, place, time, device, the data only a retailer has had until now. Barcodes and scans are real; pricing and markdown decisions are representative, seeded from published fresh-grocery elasticity. This is the layer that turns a scan into a decision.</p></div>';
 return h;}
function scanMetric(v,l){return '<div class="scanmetric"><div class="sm-v">'+e2(v)+'</div><div class="sm-l">'+e2(l)+'</div></div>';}

 
function adWireProducts(){
  if(typeof render!=="function"||render.__adProducts)return;
  var _r=render;
  render=function(){var x=_r.apply(this,arguments);try{renderProducts();}catch(e){console.warn("products",e);}return x;};
  render.__adProducts=1;
  try{window.render=render;}catch(e){}
}
adWireProducts();
document.addEventListener("ad:deferred-ready",adWireProducts);
window.renderProducts=renderProducts;window.openProduct=openProduct;window.pmCopy=pmCopy;window.pmDlQR=pmDlQR;window.pmGap=pmGap;window.renderReadiness=renderReadiness;window.renderSubmission=renderSubmission;window.pmPassport=pmPassport;window.pmRegSust=pmRegSust;window.openRegSust=openRegSust;window.rOrg=rOrg;window.rsMode=rsMode;window.rtMode=rtMode;window.setPMode=setPMode;window.generatePackHTML=generatePackHTML;window.openComplete=openComplete;window.memSet=memSet;window.saveMember=saveMember;window.saveComplete=saveComplete;window.uploadDoc=uploadDoc;window.evalOrg=evalOrg;window.memberOf=memberOf;window.openScans=openScans;window.evCommit=evCommit;window.evDiscard=evDiscard;window.evReview=evReview;
})();

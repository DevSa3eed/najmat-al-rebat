#!/usr/bin/env python3
"""Regenerate data/woocommerce-import.csv from data/products.json."""

import csv
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PRODUCTS_PATH = ROOT / "data" / "products.json"
OUTPUT_PATH = ROOT / "data" / "woocommerce-import.csv"

CATEGORY_LABELS = {
    "moroccan-bath": "Moroccan Bath",
    "hair-care": "Hair Care",
    "skin-care": "Skin Care",
    "salon-equipment": "Salon Equipment",
    "wholesale-bundles": "Wholesale Bundles",
}

DEMO_IMAGES = {
    "moroccan-black-soap-olive-oil": "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&q=80",
    "pure-argan-oil": "https://images.unsplash.com/photo-1620916567509-9ee3d6f8e0f5?w=800&q=80",
    "argan-oil-shampoo": "https://images.unsplash.com/photo-1527798200503-62ebd42a7293?w=800&q=80",
    "moroccan-mud-hair-mask": "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=800&q=80",
    "moroccan-rose-water-neela-blue": "https://images.unsplash.com/photo-1615485925511-ef3f779c8c82?w=800&q=80",
    "moroccan-bath-cream-5-in-1": "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&q=80",
    "single-wax-heater-machine": "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80",
    "complete-hammam-body-care-kit": "https://images.unsplash.com/photo-1608248543809-ba3f4c4abfaf?w=800&q=80",
}

FEATURED_SLUGS = {
    "pure-argan-oil",
    "moroccan-black-soap-olive-oil",
    "complete-hammam-body-care-kit",
}


def main() -> None:
    products = json.loads(PRODUCTS_PATH.read_text(encoding="utf-8"))
    rows = []
    for product in products:
        slug = product["slug"]
        category = CATEGORY_LABELS.get(product["category"], product["category"])
        wholesale_note = (
            f"\n\n<strong>Salon wholesale:</strong> from {product['price_wholesale']} AED "
            f"(retail {product['price_retail']} AED). Contact us on WhatsApp for B2B orders."
        )
        description_en = product["description_en"] + wholesale_note
        description_ar_block = (
            f'<p dir="rtl"><strong>{product["title_ar"]}</strong><br>'
            f'{product["description_ar"]}</p>'
        )
        full_description = description_en + "<hr>" + description_ar_block
        rows.append(
            {
                "Type": "simple",
                "SKU": product["id"],
                "Name": product["title_en"],
                "Published": "1",
                "Is featured?": "1" if slug in FEATURED_SLUGS else "0",
                "Visibility in catalog": "visible",
                "Short description": product["short_en"],
                "Description": full_description,
                "Tax status": "taxable",
                "Tax class": "",
                "In stock?": "1",
                "Stock": "50",
                "Regular price": str(product["price_retail"]),
                "Sale price": "",
                "Categories": category,
                "Tags": "Moroccan, UAE, Najmat Al Rebat",
                "Images": DEMO_IMAGES.get(slug, ""),
                "Brands": product["brand"],
                "Meta: title_ar": product["title_ar"],
                "Meta: short_ar": product["short_ar"],
                "Meta: wholesale_price": str(product["price_wholesale"]),
                "Meta: google_product_category": product["google_product_category"],
            }
        )

    fieldnames = list(rows[0].keys())
    with OUTPUT_PATH.open("w", newline="", encoding="utf-8") as outfile:
        writer = csv.DictWriter(outfile, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(rows)

    print(f"Wrote {len(rows)} products to {OUTPUT_PATH}")


if __name__ == "__main__":
    main()

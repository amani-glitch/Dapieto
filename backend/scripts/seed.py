"""Seed Firestore with the DaPietro menu (categories + products).

Run from the backend directory:  python -m scripts.seed
Idempotent: documents use stable ids and are overwritten on each run.

Prices are integer minor units of the Tunisian dinar (1 DT = 100), e.g. a
20 DT pizza is ``2000``. Product images are local assets under /images/.
"""
from __future__ import annotations

from datetime import UTC, datetime

from app.core.firestore import get_db

NOW = datetime.now(UTC)

CATEGORIES = [
    {"id": "pizza", "name": "Pizza", "sort_order": 10, "is_active": True},
    {"id": "pasta", "name": "Pasta", "sort_order": 20, "is_active": True},
    {"id": "plats", "name": "Plats", "sort_order": 30, "is_active": True},
    {"id": "burger", "name": "Burger", "sort_order": 40, "is_active": True},
    {"id": "salades", "name": "Salades", "sort_order": 50, "is_active": True},
    {"id": "desserts", "name": "Desserts", "sort_order": 60, "is_active": True},
    {"id": "drinks", "name": "Boisson", "sort_order": 70, "is_active": True},
]

IMG = {
    "pizza_marg": "/images/dapietro-cat-pizza.png",
    "pizza_pep": "/images/dapietro-pizza-peperoni.webp",
    "pizza_veg": "/images/dapietro-pizza-veg.jpg",
    "pizza_bianca": "/images/dapietro-pizza-bianca.webp",
    "pizza_tonno": "/images/dapietro-pizza-tonno.jpg",
    "pizza_mare": "/images/dapietro-pizza-mare.jpg",
    "pizza_white": "/images/dapietro-hero.jpg",
    "burger1": "/images/dapietro-burger-1.jpg",
    "burger2": "/images/dapietro-burger-2.jpg",
    "burger3": "/images/dapietro-burger-3.jpg",
    "burger4": "/images/dapietro-burger-4.jpg",
    "plat": "/images/dapietro-plat.jpg",
    "cat_plats": "/images/dapietro-cat-plats.png",
    "cat_salades": "/images/dapietro-cat-salades.png",
    "pasta1": "/images/dapietro-pasta-1.jpg",
    "pasta2": "/images/dapietro-pasta-2.jpg",
    "cat_pasta": "/images/dapietro-cat-pasta.png",
    "cat_desserts": "/images/dapietro-cat-desserts.png",
    "cat_boisson": "/images/dapietro-cat-boisson.png",
}

# Optional extras for pizzas.
PIZZA_EXTRAS = [
    {
        "id": "extras",
        "name": "Suppléments",
        "min": 0,
        "max": 6,
        "multi_select": True,
        "options": [
            {"id": "mozza", "name": "Mozzarella", "price_cents": 200},
            {"id": "gorgonzola", "name": "Gorgonzola", "price_cents": 250},
            {"id": "jambon", "name": "Jambon de dinde", "price_cents": 250},
            {"id": "champ", "name": "Champignons", "price_cents": 150},
            {"id": "roquette", "name": "Roquette", "price_cents": 150},
            {"id": "tomates", "name": "Tomates séchées", "price_cents": 200},
            {"id": "olives", "name": "Olives", "price_cents": 100},
            {"id": "oeuf", "name": "Œuf", "price_cents": 150},
        ],
    }
]


def _p(pid, name, description, category, image_key, price, sort_order, extras=None):
    return {
        "id": pid,
        "name": name,
        "description": description,
        "category": category,
        "image_url": IMG.get(image_key),
        "base_price_cents": price,
        "sizes": [{"id": "one", "name": "Portion", "price_cents": price}],
        "topping_groups": extras or [],
        "sort_order": sort_order,
    }


PRODUCTS = [
    # ── Pizza ─────────────────────────────────────────────────────
    _p("prod_pizza_margherita", "Marguerita Authentique",
       "Sauce tomate, mozzarella fior di latte, basilic frais.", "pizza", "pizza_marg", 2000, 1, PIZZA_EXTRAS),
    _p("prod_pizza_napoletana", "Napoletana",
       "Tomate, mozzarella, anchois et origan.", "pizza", "pizza_marg", 2200, 2, PIZZA_EXTRAS),
    _p("prod_pizza_peperoni", "Peperoni Nostalgique",
       "Sauce tomate, mozzarella, peperoni et basilic.", "pizza", "pizza_pep", 2500, 3, PIZZA_EXTRAS),
    _p("prod_pizza_siciliana", "Siciliana Nostalgique",
       "Tomate, mozzarella, anchois, câpres, olives, origan.", "pizza", "pizza_veg", 2500, 4, PIZZA_EXTRAS),
    _p("prod_pizza_vegetariana", "Vegetariana 5 Cinque Terre",
       "Légumes grillés, roquette, tomates séchées et oignons.", "pizza", "pizza_veg", 2600, 5, PIZZA_EXTRAS),
    _p("prod_pizza_quattro_stagioni", "Quattro Staggioni",
       "Champignons, artichauts, jambon de dinde et olives.", "pizza", "pizza_bianca", 2600, 6, PIZZA_EXTRAS),
    _p("prod_pizza_calzone", "Calzone",
       "Chausson garni : tomate, mozzarella, jambon et champignons.", "pizza", "pizza_tonno", 2600, 7, PIZZA_EXTRAS),
    _p("prod_pizza_miel", "Miel Magique",
       "Mozzarella, gorgonzola, noix et miel.", "pizza", "pizza_bianca", 2700, 8, PIZZA_EXTRAS),
    _p("prod_pizza_quattro_formaggi", "Quattro Formaggi",
       "Mozzarella, gorgonzola, parmesan et scamorza.", "pizza", "pizza_white", 2700, 9, PIZZA_EXTRAS),
    _p("prod_pizza_tonno", "Al Tonno « La vita è Bella »",
       "Thon, oignons rouges, tomates, olives et mozzarella.", "pizza", "pizza_tonno", 2800, 10, PIZZA_EXTRAS),
    _p("prod_pizza_torino", "Torino Magique",
       "Mozzarella, viande hachée, poivrons et oignons.", "pizza", "pizza_tonno", 2800, 11, PIZZA_EXTRAS),
    _p("prod_pizza_monte", "Monte Magique",
       "Mozzarella, jambon de dinde, champignons et œuf.", "pizza", "pizza_white", 2900, 12, PIZZA_EXTRAS),
    _p("prod_pizza_pollo", "Pollo Peperoni & Funghi",
       "Poulet, peperoni, champignons et mozzarella.", "pizza", "pizza_bianca", 2900, 13, PIZZA_EXTRAS),
    _p("prod_pizza_frutti_mare", "Frutti di Mare",
       "Fruits de mer, tomate, ail et persil.", "pizza", "pizza_mare", 3200, 14, PIZZA_EXTRAS),

    # ── Pasta ─────────────────────────────────────────────────────
    _p("prod_pasta_arrabiata", "Penne Arrabiata",
       "Sauce tomate épicée, ail et persil.", "pasta", "cat_pasta", 1800, 20),
    _p("prod_pasta_carbonara", "Spaghetti Carbonara",
       "Crème, œuf, pancetta de dinde et parmesan.", "pasta", "pasta2", 2000, 21),
    _p("prod_pasta_funghi_pollo", "Penne Funghi & Pollo",
       "Poulet, champignons et sauce crémeuse.", "pasta", "pasta1", 2200, 22),
    _p("prod_pasta_lasagne", "Lasagne Bolognese",
       "Lasagnes à la bolognaise et béchamel.", "pasta", "cat_pasta", 2400, 23),

    # ── Plats ─────────────────────────────────────────────────────
    _p("prod_plat_poulet_grille", "Poulet Grillé & Frites",
       "Filet de poulet grillé, frites et salade.", "plats", "plat", 2200, 30),
    _p("prod_plat_milanaise", "Escalope Milanaise",
       "Escalope panée, spaghetti à la napolitaine.", "plats", "plat", 2600, 31),
    _p("prod_plat_scaloppine", "Scaloppine al Limone",
       "Escalopes de veau, sauce citron et légumes.", "plats", "cat_plats", 2800, 32),

    # ── Burger ────────────────────────────────────────────────────
    _p("prod_burger_cheese", "Cheese Burger",
       "Steak, cheddar, salade, tomate et sauce maison.", "burger", "burger3", 1800, 40),
    _p("prod_burger_chicken", "Chicken Burger",
       "Poulet grillé, cheddar, crudités et sauce.", "burger", "burger2", 1900, 41),
    _p("prod_burger_dapietro", "DaPietro Burger",
       "Double cheddar, bacon de dinde et oignons confits.", "burger", "burger4", 2400, 42),
    _p("prod_burger_double", "Double Burger",
       "Double steak, double fromage et sauce burger.", "burger", "burger1", 2600, 43),

    # ── Salades ───────────────────────────────────────────────────
    _p("prod_salade_verte", "Salade Verte",
       "Mesclun, tomates, concombre et vinaigrette.", "salades", "cat_salades", 1200, 50),
    _p("prod_salade_cesar", "Salade César",
       "Poulet grillé, croûtons, parmesan et sauce César.", "salades", "cat_salades", 1600, 51),
    _p("prod_salade_caprese", "Salade Caprese",
       "Tomates, mozzarella di bufala et basilic.", "salades", "cat_salades", 1700, 52),

    # ── Desserts ──────────────────────────────────────────────────
    _p("prod_dessert_pannacotta", "Panna Cotta",
       "Crème vanille et coulis de fruits rouges.", "desserts", "cat_desserts", 1100, 60),
    _p("prod_dessert_tiramisu", "Tiramisu",
       "Mascarpone, café et cacao.", "desserts", "cat_desserts", 1200, 61),
    _p("prod_dessert_fondant", "Fondant al Cioccolato",
       "Fondant tiède au cœur coulant.", "desserts", "cat_desserts", 1300, 62),

    # ── Boisson ───────────────────────────────────────────────────
    _p("prod_drink_eau", "Eau minérale 50cl", "Bouteille d'eau minérale.", "drinks", "cat_boisson", 200, 70),
    _p("prod_drink_cafe", "Café Espresso", "Espresso italien.", "drinks", "cat_boisson", 350, 71),
    _p("prod_drink_soda", "Soda 33cl", "Canette bien fraîche.", "drinks", "cat_boisson", 400, 72),
    _p("prod_drink_limonata", "Limonata", "Limonade maison, citron frais.", "drinks", "cat_boisson", 500, 73),
    _p("prod_drink_jus", "Jus d'orange frais", "Orange pressée minute.", "drinks", "cat_boisson", 600, 74),
]


def seed() -> None:
    db = get_db()

    for category in CATEGORIES:
        db.collection("categories").document(category["id"]).set(category)
    print(f"Seeded {len(CATEGORIES)} categories.")

    for product in PRODUCTS:
        doc = {**product, "is_active": True, "created_at": NOW, "updated_at": NOW}
        db.collection("products").document(product["id"]).set(doc)
    print(f"Seeded {len(PRODUCTS)} products.")


if __name__ == "__main__":
    seed()

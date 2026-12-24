var CATEGORIES = [
    {
        "id": "all",
        "name": "All Products"
    },
    {
        "id": "fridge",
        "name": "Refrigeration Series"
    },
    {
        "id": "oven",
        "name": "Bakery Equipment"
    },
    {
        "id": "worktable",
        "name": "Food Processor"
    },
    {
        "id": "dishwasher",
        "name": "Bar&Coffee Series"
    },
    {
        "id": "cabinet",
        "name": "Kitchen Equipment"
    },
    {
        "id": "fryer",
        "name": "Fryer Series",
        "parent": "cabinet"
    },
    {
        "id": "stainless",
        "name": "Stainless Steel Equipment"
    },
    {
        "id": "bar-cooler",
        "name": "Bar Cooler",
        "parent": "fridge"
    },
    {
        "id": "beverage-cabinet",
        "name": "Beverage Cabinet",
        "parent": "fridge"
    },
    {
        "id": "cake-showcase",
        "name": "Cake Showcase",
        "parent": "fridge"
    },
    {
        "id": "chiller",
        "name": "Chiller",
        "parent": "fridge"
    },
    {
        "id": "pizza-counter",
        "name": "Pizza Counter",
        "parent": "fridge"
    },
    {
        "id": "pizza-display",
        "name": "Gastronomie Pizza Display",
        "parent": "fridge"
    },
    {
        "id": "ice-maker",
        "name": "Ice Maker",
        "parent": "fridge"
    },
    {
        "id": "ice-cream-machine",
        "name": "Ice Cream Machine",
        "parent": "fridge"
    },
    {
        "id": "convection-oven",
        "name": "Convection Oven",
        "parent": "oven"
    },
    {
        "id": "pizza-oven",
        "name": "Pizza Oven",
        "parent": "oven"
    },
    {
        "id": "pizza-machine",
        "name": "Pizza Machine",
        "parent": "oven"
    },
    {
        "id": "dough-mixer",
        "name": "Dough Mixer",
        "parent": "oven"
    },
    {
        "id": "planetary-mixer",
        "name": "Planetary Mixer",
        "parent": "oven"
    },
    {
        "id": "dough-sheeter",
        "name": "Dough Sheeter",
        "parent": "oven"
    },
    {
        "id": "egg-beater",
        "name": "Egg Beater",
        "parent": "oven"
    },
    {
        "id": "proofer",
        "name": "Proofer & Fermentation",
        "parent": "oven"
    },
    {
        "id": "microwave-oven",
        "name": "Microwave Oven",
        "parent": "oven"
    },
    {
        "id": "food-smoker",
        "name": "Food Smoker",
        "parent": "oven"
    },
    {
        "id": "food-cutters",
        "name": "Food Cutters",
        "parent": "worktable"
    },
    {
        "id": "slicers",
        "name": "Slicers",
        "parent": "worktable"
    },
    {
        "id": "meat-grinder",
        "name": "Meat Grinder",
        "parent": "worktable"
    },
    {
        "id": "meat-mixer",
        "name": "Meat Mixer",
        "parent": "worktable"
    },
    {
        "id": "meat-tenderizer",
        "name": "Meat Tenderizer",
        "parent": "worktable"
    },
    {
        "id": "bone-saw",
        "name": "Bone Saw",
        "parent": "worktable"
    },
    {
        "id": "commercial-blender",
        "name": "Commercial Blender",
        "parent": "worktable"
    },
    {
        "id": "hamburger-machine",
        "name": "Hamburger Press & Machine",
        "parent": "worktable"
    },
    {
        "id": "packaging-machine",
        "name": "Vacuum & Packaging Machine",
        "parent": "worktable"
    },
    {
        "id": "potato-peeler",
        "name": "Potato Peeler",
        "parent": "worktable"
    },
    {
        "id": "powder-mill",
        "name": "Powder Mill",
        "parent": "worktable"
    },
    {
        "id": "vacuum-pickling",
        "name": "Vacuum Pickling Machine",
        "parent": "worktable"
    },
    {
        "id": "coffee-machine",
        "name": "Coffee Machine & Grinder",
        "parent": "dishwasher"
    },
    {
        "id": "coffee-boiler",
        "name": "Coffee Boiler",
        "parent": "dishwasher"
    },
    {
        "id": "water-boiler",
        "name": "Water Boiler",
        "parent": "dishwasher"
    },
    {
        "id": "juice-dispenser",
        "name": "Juice Dispenser",
        "parent": "dishwasher"
    },
    {
        "id": "slush-machine",
        "name": "Slush Machine",
        "parent": "dishwasher"
    },
    {
        "id": "ice-crusher",
        "name": "Ice Crusher",
        "parent": "dishwasher"
    },
    {
        "id": "juicer",
        "name": "Orange & Sugar Cane Juicer",
        "parent": "dishwasher"
    },
    {
        "id": "griddle",
        "name": "Grill & Griddle",
        "parent": "cabinet"
    },
    {
        "id": "gas-stove",
        "name": "Gas Burner & Stove",
        "parent": "cabinet"
    },
    {
        "id": "combination-oven",
        "name": "Combination Oven",
        "parent": "cabinet"
    },
    {
        "id": "induction-cooker",
        "name": "Induction Cooker",
        "parent": "cabinet"
    },
    {
        "id": "salamander",
        "name": "Salamander",
        "parent": "cabinet"
    },
    {
        "id": "stir-fry-machine",
        "name": "Stir Fry Machine",
        "parent": "cabinet"
    },
    {
        "id": "oil-filter-cart",
        "name": "Oil Filter Cart",
        "parent": "cabinet"
    },
    {
        "id": "food-warmer",
        "name": "Food Warmer",
        "parent": "cabinet"
    },
    {
        "id": "bain-marie",
        "name": "Bain Marie",
        "parent": "cabinet"
    },
    {
        "id": "display-warmer",
        "name": "Food Display Warmer",
        "parent": "cabinet"
    },
    {
        "id": "soup-sauce-warmer",
        "name": "Soup Kettle & Sauce Warmer",
        "parent": "cabinet"
    },
    {
        "id": "sous-vide",
        "name": "Sous Vide",
        "parent": "cabinet"
    },
    {
        "id": "waffle-maker",
        "name": "Waffle Maker",
        "parent": "cabinet"
    },
    {
        "id": "crepe-maker",
        "name": "Crepe Maker",
        "parent": "cabinet"
    },
    {
        "id": "pasta-cooker",
        "name": "Pasta Cooker",
        "parent": "cabinet"
    },
    {
        "id": "snack-machine",
        "name": "Snack Food Equipment",
        "parent": "cabinet"
    },
    {
        "id": "electric-fryer",
        "name": "Electric Fryer",
        "parent": "fryer"
    },
    {
        "id": "gas-fryer",
        "name": "Gas Fryer",
        "parent": "fryer"
    },
    {
        "id": "donut-fryer",
        "name": "Donut Fryer",
        "parent": "fryer"
    },
    {
        "id": "pressure-fryer",
        "name": "Pressure Fryer",
        "parent": "fryer"
    },
    {
        "id": "ss-work-table",
        "name": "Work Table",
        "parent": "stainless"
    },
    {
        "id": "single-double-sink",
        "name": "Single & Double Sink",
        "parent": "stainless"
    },
    {
        "id": "hand-sink",
        "name": "Hand Sink",
        "parent": "stainless"
    },
    {
        "id": "wall-shelf-cabinet",
        "name": "Wall Shelf & Cabinet",
        "parent": "stainless"
    },
    {
        "id": "ss-shelf",
        "name": "Shelf",
        "parent": "stainless"
    },
    {
        "id": "cart-trolley",
        "name": "Cart & Trolley",
        "parent": "stainless"
    },
    {
        "id": "buffet-service",
        "name": "Buffet Service",
        "parent": "stainless"
    },
    {
        "id": "cup-dispenser",
        "name": "Cup Dispenser",
        "parent": "stainless"
    },
    {
        "id": "waste-bin-holder",
        "name": "Waste Bin & Holder",
        "parent": "stainless"
    }
];

var PRODUCTS = [
    {
        "id": "combination-oven-EOA-61-CMP",
        "name": "6 layer combi-oven with manual control With boiler",
        "category": "combination-oven",
        "description": "6 layer combi-oven with manual control With boiler",
        "image": "/products/product_images/img_1797914948991.webp"
    },
    {
        "id": "combination-oven-EOA-61-AC",
        "name": "6 layer combi-oven with 10.1 inch touch screen digital control With boiler",
        "category": "combination-oven",
        "description": "6 layer combi-oven with 10.1 inch touch screen digital control With boiler",
        "image": "/products/product_images/img_1797914898719.webp"
    },
    {
        "id": "combination-oven-EOA-101-CMP",
        "name": "10 layer combi-oven with manual control With boiler",
        "category": "combination-oven",
        "description": "10 layer combi-oven with manual control With boiler",
        "image": "/products/product_images/img_1797914366366.webp",
        "isHot": true
    },
    {
        "id": "combination-oven-EOA-101-AC",
        "name": "10 layer combi-oven with 10.1 inch touch screen digital control With boiler",
        "category": "combination-oven",
        "description": "10 layer combi-oven with 10.1 inch touch screen digital control With boiler",
        "image": "/products/product_images/img_1797914379235.webp",
        "isHot": true
    },
    {
        "id": "combination-oven-EOA-401-CMP",
        "name": "20 layer -40 1/1 pan combi-oven with manual control With boiler",
        "category": "combination-oven",
        "description": "20 layer -40 1/1 pan combi-oven with manual control With boiler",
        "image": "/products/product_images/img_1797914397177.webp"
    },
    {
        "id": "combination-oven-EOA-401-AC",
        "name": "20 layer -40 1/1 pan combi-oven with 10.1 inch touch screen digital control With boiler",
        "category": "combination-oven",
        "description": "20 layer -40 1/1 pan combi-oven with 10.1 inch touch screen digital control With boiler",
        "image": "/products/product_images/img_1797914409240.webp"
    },
    {
        "id": "combination-oven-EOA-201-CMP",
        "name": "20 layer combi-oven with manual control With boiler",
        "category": "combination-oven",
        "description": "20 layer combi-oven with manual control With boiler",
        "image": "/products/product_images/img_1797914423329.webp",
        "isHot": true
    },
    {
        "id": "combination-oven-EOA-201-AC",
        "name": "20 layer combi-oven with 10.1 inch touch screen digital control With boiler",
        "category": "combination-oven",
        "description": "20 layer combi-oven with 10.1 inch touch screen digital control With boiler",
        "image": "/products/product_images/img_1797914462388.webp",
        "isHot": true
    },
    {
        "id": "coffee-machine-k302t",
        "name": "Italian Semi-automatic Coffee Machine K302T",
        "category": "coffee-machine",
        "description": "780×550×570mm · 220V/50Hz · 3.8kW",
        "image": "/products/product_images/img_1797932946547.webp",
        "isHot": true
    },
    {
        "id": "coffee-machine-k301t",
        "name": "Italian Semi-automatic Coffee Machine K301T",
        "category": "coffee-machine",
        "description": "490×550×570mm · 220V/50Hz · 2.5kW",
        "image": "/products/product_images/img_1797933256460.webp"
    },
    {
        "id": "coffee-machine-k202t",
        "name": "Italian Semi-automatic Coffee Machine K202T",
        "category": "coffee-machine",
        "description": "780×550×570mm · 220V/50Hz · 3.8kW",
        "image": "/products/product_images/img_1797933823278.webp",
        "isHot": true
    },
    {
        "id": "coffee-machine-k201t",
        "name": "Italian Semi-automatic Coffee Machine K201T",
        "category": "coffee-machine",
        "description": "490×550×570mm · 220V/50Hz · 2.5kW",
        "image": "/products/product_images/img_1797934239181.webp"
    },
    {
        "id": "coffee-machine-k402t",
        "name": "Italian Semi-automatic Coffee Machine K402T",
        "category": "coffee-machine",
        "description": "780×550×570mm · 220V/50Hz · 3.8kW",
        "image": "/products/product_images/img_1797934699421.webp",
        "isHot": true
    },
    {
        "id": "coffee-machine-k401t",
        "name": "Italian Semi-automatic Coffee Machine K401T",
        "category": "coffee-machine",
        "description": "490×550×570mm · 220V/50Hz · 2.5kW",
        "image": "/products/product_images/img_1797935042508.webp",
        "isHot": true
    },
    {
        "id": "coffee-machine-k400a",
        "name": "Italian Semi-automatic Coffee Machine K400A",
        "category": "coffee-machine",
        "description": "390×550×570mm · 220V/50Hz · 2.5kW",
        "image": "/products/product_images/img_1797935257575.webp"
    },
    {
        "id": "coffee-machine-k102t",
        "name": "Italian Semi-automatic Coffee Machine K102T",
        "category": "coffee-machine",
        "description": "500×530×515mm · 220V/50Hz · 3.8kW",
        "image": "/products/product_images/img_1797935461286.webp"
    },
    {
        "id": "coffee-machine-k101t",
        "name": "Italian Semi-automatic Coffee Machine K101T",
        "category": "coffee-machine",
        "description": "355×530×515mm · 220V/50Hz · 2.5kW",
        "image": "/products/product_images/img_1797935779730.webp"
    },
    {
        "id": "coffee-machine-km700b",
        "name": "Electric Coffee Grinder KM700B",
        "category": "coffee-machine",
        "description": "400×275×570mm · 220V/50Hz · 0.36kW",
        "image": "/products/product_details/product_images/coffee-machine/img_1797924521224.webp"
    },
    {
        "id": "coffee-machine-km900n",
        "name": "Electric Coffee Grinder KM900N",
        "category": "coffee-machine",
        "description": "250×400×590mm · 220V/50Hz · 0.36kW",
        "image": "/products/product_images/img_1797936144538.webp"
    },
    {
        "id": "electric-fryer-kf-81",
        "name": "6L Single Tank Commercial Restaurant Electric Fryer KF-81",
        "category": "electric-fryer",
        "description": "6L Single Tank Commercial Restaurant Electric Fryer KF-81",
        "image": "/products/product_images/img_1798088890739.webp"
    },
    {
        "id": "electric-fryer-kf-82",
        "name": "6L+6L Double Tank Commercial Restaurant Electric Fryer KF-82",
        "category": "electric-fryer",
        "description": "6L+6L Double Tank Commercial Restaurant Electric Fryer KF-82",
        "image": "/products/product_images/img_1798090078578.webp"
    },
    {
        "id": "electric-fryer-kf-81a",
        "name": "6L Single Tank Commercial Restaurant Electric Fryer KF-81A",
        "category": "electric-fryer",
        "description": "6L Single Tank Commercial Restaurant Electric Fryer KF-81A",
        "image": "/products/product_images/img_1797957218722.webp"
    },
    {
        "id": "electric-fryer-KF-82-A",
        "name": "6L+6L Double Tank Commercial Restaurant Electric Fryer KF-82-A",
        "category": "electric-fryer",
        "description": "6L+6L Double Tank Commercial Restaurant Electric Fryer KF-82-A",
        "image": "/products/product_images/img_1797957182378.webp"
    },
    {
        "id": "electric-fryer-KF-131V",
        "name": "L Single Tank Commercial Restaurant Electric Fryer KF-131V",
        "category": "electric-fryer",
        "description": "6L Single Tank Commercial Restaurant Electric Fryer KF-131V",
        "image": "/products/product_images/img_1798089121926.webp"
    },
    {
        "id": "proofer-kf-sh-16c",
        "name": "Commercial 16 Trays Proofer SH-16C",
        "category": "proofer",
        "description": "Commercial 16 Trays Proofer SH-16C",
        "image": "/products/product_images/img_1797951552815.webp"
    },
    {
        "id": "proofer-kf-SH-32C",
        "name": "Commercial 32 Trays Proofer SH-32C",
        "category": "proofer",
        "description": "Commercial 32 Trays Proofer SH-32C",
        "image": "/products/product_images/img_1797953074629.webp"
    },
    {
        "id": "proofer-kf-sh-6d",
        "name": "Commercial 6 Trays Proofer SH-6D",
        "category": "proofer",
        "description": "Commercial 6 Trays Proofer SH-6D",
        "image": "/products/product_images/img_1797953690711.webp"
    },
    {
        "id": "proofer-SH-6D-A",
        "name": "Commercial 6 Trays Proofer SH-6D-A",
        "category": "proofer",
        "description": "Commercial 6 Trays Proofer SH-6D-A",
        "image": "/products/product_images/img_1797953912133.webp"
    },
    {
        "id": "proofer-SH-6D-B",
        "name": "Commercial 6 Trays Proofer SH-6D-B",
        "category": "proofer",
        "description": "Commercial 6 Trays Proofer SH-6D-B",
        "image": "/products/product_images/img_1797954157941.webp"
    },
    {
        "id": "electric-fryer-kf-8l",
        "name": "8L Single Tank Commercial Restaurant Electric Fryer KF-8L",
        "category": "electric-fryer",
        "description": "8L Single Tank Commercial Restaurant Electric Fryer KF-8L",
        "image": "/products/product_images/img_1798088632860.webp"
    },
    {
        "id": "electric-fryer-kf-8l-2",
        "name": "8L+8L Double Tank Commercial Restaurant Electric Fryer KF-8L-2",
        "category": "electric-fryer",
        "description": "8L+8L Double Tank Commercial Restaurant Electric Fryer KF-8L-2",
        "image": "/products/product_images/img_1798089905240.webp"
    },
    {
        "id": "griddle-kf-822",
        "name": "1/2 Groove Electric Griddle KF-822",
        "category": "griddle",
        "description": "Dual-zone electric griddle · 50-300°C control · Stainless steel body",
        "image": "/products/product_images/img_1798091593182.webp"
    },
    {
        "id": "griddle-kf-722",
        "name": "1/2 Groove Gas Griddle KF-722",
        "category": "griddle",
        "description": "Half flat, half ridged plate · Dual knob heat control · LPG powered",
        "image": "/products/product_images/img_1798095223826.webp"
    }
];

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
    },
    {
        "id": "other",
        "name": "Other Products"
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
    },
    {
        "id": "hamburger-machine-kf-811a",
        "name": "Contact Grill (Double Size Groove) KF-811A",
        "category": "hamburger-machine",
        "description": "50-300°C temp control · Double groove plates · 1.8kW power",
        "image": "/products/product_images/img_1798095822337.webp"
    },
    {
        "id": "other-kf-812a",
        "name": "Contact Grill (Double Side Groove) KF-812A",
        "category": "griddle",
        "description": "Double-side groove plates · 50-300°C adjustable · 2.2kW",
        "image": "/products/product_details/product_images/griddle/img_1798095396021.webp"
    },
    {
        "id": "other-kf-812b",
        "name": "Contact Grill (Top Groove+ Bottom Flat) KF-812B",
        "category": "griddle",
        "description": "Grooved top + flat bottom · 50-300°C control · 1.8kW",
        "image": "/products/product_details/product_images/griddle/img_1798095396500.webp"
    },
    {
        "id": "other-kf-813a",
        "name": "Double Plates Grill (Double Size Groove) KF-813A",
        "category": "griddle",
        "description": "Dual ridged grill plates · Flat griddle zone · 50-300°C control",
        "image": "/products/product_images/img_1798127093284.webp"
    },
    {
        "id": "other-kf-810",
        "name": "Flat Grill with Fryer KF-810",
        "category": "fryer",
        "description": "Flat grill and fryer combo · 50-300°C control · Stainless steel",
        "image": "/products/product_details/product_images/fryer/img_1798095397478.webp"
    },
    {
        "id": "other-kf-1f",
        "name": "Single Plate Heart Shap Waffle Maker KF-1F",
        "category": "waffle-maker",
        "description": "Single plate waffle maker · 50-300°C control · 2kW power",
        "image": "/products/product_details/product_images/waffle-maker/img_1798095397958.webp"
    },
    {
        "id": "other-kf-qq-11",
        "name": "Single Plate Egg Waffle Maker KF-QQ-11",
        "category": "waffle-maker",
        "description": "Non-stick plates · 50-300°C control · 1.4kW power",
        "image": "/products/product_details/product_images/waffle-maker/img_1798095398443.webp"
    },
    {
        "id": "other-kf-1e",
        "name": "Single Plate Waffle Maker KF-1E",
        "category": "waffle-maker",
        "description": "Single round plate · Non-stick coating · 50-300°C control",
        "image": "/products/product_details/product_images/waffle-maker/img_1798095398948.webp"
    },
    {
        "id": "other-kf-1d",
        "name": "Single Plate Cream Cone Maker KF-1D",
        "category": "other",
        "description": "Single plate cream cone maker · 50-300°C adjustable · 1.0kW",
        "image": "/products/product_details/product_images/other/img_1798095399435.webp"
    },
    {
        "id": "other-kf-10a-d",
        "name": "4 Pieces Waffle Maker KF-10A-D",
        "category": "waffle-maker",
        "description": "4-Square Waffle Maker · 50-300°C Adjustable · 2kW Stainless Body",
        "image": "/products/product_details/product_images/waffle-maker/img_1798095399946.webp"
    },
    {
        "id": "other-kf-802",
        "name": "Popcorn Machine KF-802",
        "category": "snack-machine",
        "description": "Compact popcorn machine · Stainless kettle · Clear glass display",
        "image": "/products/product_details/product_images/snack-machine/img_1798095400442.webp"
    },
    {
        "id": "other-kf-eb11",
        "name": "Popcorn Machine with warmer KF-EB11",
        "category": "snack-machine",
        "description": "Popcorn Machine with Warmer · Stainless Kettle · 1.7kW",
        "image": "/products/product_details/product_images/snack-machine/img_1798095400924.webp"
    },
    {
        "id": "other-kf-2x2",
        "name": "Food Warming Display Cabinet KF-2X2",
        "category": "food-warmer",
        "description": "Two-tier glass display · 30-85°C warming · stainless steel body",
        "image": "/products/product_details/product_images/food-warmer/img_1798095401429.webp"
    },
    {
        "id": "other-kf-2x3",
        "name": "Food Warming Display Cabinet KF-2X3",
        "category": "food-warmer",
        "description": "Slanted glass display · 2-tier warming · 30-85°C control",
        "image": "/products/product_details/product_images/food-warmer/img_1798095401914.webp"
    },
    {
        "id": "other-kf-2x4",
        "name": "Food Warming Display Cabinet KF-2X4",
        "category": "food-warmer",
        "description": "Dual-Tier Heated Display · 30-85°C Control · Stainless Steel",
        "image": "/products/product_details/product_images/food-warmer/img_1798095402423.webp"
    },
    {
        "id": "other-kf-6pb",
        "name": "Food Warming Display Cabinet KF-6PB",
        "category": "food-warmer",
        "description": "Dual-Tier Glass Display · 30-85°C Adjustable · Stainless Steel",
        "image": "/products/product_details/product_images/food-warmer/img_1798095402926.webp"
    },
    {
        "id": "other-kf-vf-v6",
        "name": "Counter Top Chips Warmer Station KF-VF-V6",
        "category": "food-warmer",
        "description": "Counter Top Chips Warmer Station · Stainless Steel · Glass Guard",
        "image": "/products/product_details/product_images/food-warmer/img_1798095403435.webp"
    },
    {
        "id": "other-kf-211",
        "name": "Double Layer Hamburger Machine KF-211",
        "category": "food-warmer",
        "description": "Double-Layer Press · 50-300°C Control · Stainless Steel Body",
        "image": "/products/product_details/product_images/food-warmer/img_1798095404103.webp"
    },
    {
        "id": "other-kf-75a",
        "name": "Marinated Machine KF-75A",
        "category": "other",
        "description": "40L drum marinator · Digital control panel · Stainless steel body",
        "image": "/products/product_details/product_images/other/img_1798095404602.webp"
    },
    {
        "id": "other-kf-71a",
        "name": "Single Tank Gas Fryer KF-71A",
        "category": "fryer",
        "description": "18L Single Tank Gas Fryer · Stainless Steel Body · LPG Powered",
        "image": "/products/product_details/product_images/fryer/img_1798095405109.webp"
    },
    {
        "id": "other-kf-1st",
        "name": "Single Deck Electric Pizza Oven KF-1ST",
        "category": "oven",
        "description": "Single Deck Electric Oven · Stainless Steel Body · 2kW Power",
        "image": "/products/product_details/product_images/oven/img_1798095405628.webp"
    },
    {
        "id": "other-kf-2st",
        "name": "Double Deck Electric Pizza Oven KF-2ST",
        "category": "oven",
        "description": "Double Deck Oven · Independent Upper/Lower Control · 3kW",
        "image": "/products/product_details/product_images/oven/img_1798095406106.webp"
    },
    {
        "id": "other-kf-26a",
        "name": "Single Tank Electrci Fryer with Mechanical Panel KF-26A",
        "category": "fryer",
        "description": "400×730×1070mm · 380V/50Hz/Three Phase · 17kW",
        "image": "/products/product_details/product_images/fryer/img_1798095406599.webp"
    },
    {
        "id": "other-kf-26c",
        "name": "Single Tank Electrci Fryer with Computer Panel KF-26C",
        "category": "fryer",
        "description": "400×800×1070mm · 380V/50Hz/Three Phase · 17kW",
        "image": "/products/product_details/product_images/fryer/img_1798095407102.webp"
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
        "id": "fryer-kf-82a",
        "name": "Countertop Electric Fryer KF-82A",
        "category": "fryer",
        "description": "550×420×300mm · 220V/50Hz · 2.5kW+2.5kW",
        "image": "/products/product_details/product_images/fryer/img_1798095395046.webp"
    }
];

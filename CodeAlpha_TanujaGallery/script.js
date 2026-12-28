// TANUJA Gallery: gallery data, UI filtering and interactive lightbox.
const photos = [
  {
    "id": "alpine",
    "title": "Alpine reflections",
    "category": "Nature",
    "description": "Snow-capped mountains mirrored in a quiet alpine lake.",
    "image": "assets/images/alpine.jpg",
    "source": "https://unsplash.com/photos/forest-between-clouds-and-water-HMT5XIUctUE"
  },
  {
    "id": "forest",
    "title": "Into the mist",
    "category": "Nature",
    "description": "A dense pine forest wrapped in a soft veil of fog.",
    "image": "assets/images/forest.jpg",
    "source": "https://unsplash.com/photos/aerial-view-of-pine-trees-in-mist-OYFHT4X5isg"
  },
  {
    "id": "ocean",
    "title": "Ocean rhythm",
    "category": "Nature",
    "description": "Turquoise waves meeting the shoreline from above.",
    "image": "assets/images/ocean.jpg",
    "source": "https://unsplash.com/photos/an-aerial-view-of-a-wave-breaking-on-a-beach-r_FNlKOxxos"
  },
  {
    "id": "facade",
    "title": "Concrete symphony",
    "category": "Architecture",
    "description": "Angular architectural details and strong geometric patterns.",
    "image": "assets/images/facade.jpg",
    "source": "https://unsplash.com/photos/architectural-photography-of-high-rise-building-xHPn28ulyN8"
  },
  {
    "id": "geometry",
    "title": "Between the lines",
    "category": "Architecture",
    "description": "Parallel concrete buildings reaching toward the sky.",
    "image": "assets/images/geometry.jpg",
    "source": "https://unsplash.com/photos/u0kdcWHusQg"
  },
  {
    "id": "spiral",
    "title": "The upward curve",
    "category": "Architecture",
    "description": "A fluid white spiral staircase in a modern interior.",
    "image": "assets/images/spiral.jpg",
    "source": "https://unsplash.com/photos/HP9_I-pIqy4"
  },
  {
    "id": "coast",
    "title": "Where land meets sea",
    "category": "Travel",
    "description": "A coastal highway winding alongside the turquoise sea.",
    "image": "assets/images/coast.jpg",
    "source": "https://images.unsplash.com/photo-1646174825745-c0706eb45ec2"
  },
  {
    "id": "kyoto",
    "title": "Quiet Kyoto",
    "category": "Travel",
    "description": "A traditional street framed by historic wooden buildings.",
    "image": "assets/images/kyoto.jpg",
    "source": "https://unsplash.com/photos/a-narrow-street-in-kyoto-japan-7Z_A-hqqKRU"
  },
  {
    "id": "desert",
    "title": "The long road",
    "category": "Travel",
    "description": "A winding track crossing a golden desert landscape.",
    "image": "assets/images/desert.jpg",
    "source": "https://unsplash.com/photos/a-dirt-road-with-a-car-on-it-by-a-beach-HRnjFD3Sswk"
  },
  {
    "id": "coffee",
    "title": "Slow mornings",
    "category": "Everyday",
    "description": "Coffee, soft daylight, and a moment of stillness.",
    "image": "assets/images/coffee.jpg",
    "source": "https://unsplash.com/photos/GqSaqxWOEPQ"
  },
  {
    "id": "vase",
    "title": "Soft simplicity",
    "category": "Everyday",
    "description": "Dried flowers arranged in a minimal ceramic vase.",
    "image": "assets/images/vase.jpg",
    "source": "https://unsplash.com/photos/zTM_XfKAK6U"
  },
  {
    "id": "plant",
    "title": "A little green",
    "category": "Everyday",
    "description": "A green houseplant catching light by a window.",
    "image": "assets/images/plant.jpg",
    "source": "https://unsplash.com/photos/a-potted-plant-sits-on-a-windowsill-mSB_ADpEVX0"
  },
  {
    "id": "nature-04",
    "title": "Mountain waterfall",
    "category": "Nature",
    "description": "A powerful waterfall cascades down steep, mossy cliffs into a misty pool below, framed by dense green forest.",
    "image": "assets/images/nature-04.jpg",
    "source": "https://unsplash.com/photos/a-large-waterfall-surrounded-by-lush-green-mountains-ZUGfUqdidjE"
  },
  {
    "id": "architecture-04",
    "title": "London glass towers",
    "category": "Architecture",
    "description": "In the heart of London’s business district, three modern high-rise buildings soar into a clear sky, their blue-tinted glass facades reflecting the urban environment.",
    "image": "assets/images/architecture-04.jpg",
    "source": "https://images.unsplash.com/photo-1581814723372-bae6bac6faca"
  },
  {
    "id": "travel-04",
    "title": "Cobblestone street",
    "category": "Travel",
    "description": "A vibrant cobblestone street winds through a historic European neighborhood, bordered by tall, narrow buildings in shades of red, orange, and beige.",
    "image": "assets/images/travel-04.jpg",
    "source": "https://unsplash.com/photos/a-cobblestone-street-in-a-european-city-WQGIBzIP1mQ"
  },
  {
    "id": "everyday-04",
    "title": "Breakfast table",
    "category": "Everyday",
    "description": "A rustic wooden table is set with a simple yet inviting breakfast.",
    "image": "assets/images/everyday-04.jpg",
    "source": "https://unsplash.com/photos/a-table-with-plates-of-food-and-a-drink-on-it-iGZT6VK10Y4"
  },
  {
    "id": "nature-05",
    "title": "Waterfall on green cliffs",
    "category": "Nature",
    "description": "A tall waterfall cascades down a steep, rocky cliff, surrounded by dense green foliage.",
    "image": "assets/images/nature-05.jpg",
    "source": "https://unsplash.com/s/photos/green-waterfall"
  },
  {
    "id": "architecture-05",
    "title": "Reflective skyscrapers",
    "category": "Architecture",
    "description": "A trio of modern skyscrapers stretches skyward, their glass facades mirroring the vibrant blue sky and wispy clouds.",
    "image": "assets/images/architecture-05.jpg",
    "source": "https://unsplash.com/photos/skyscrapers-reach-towards-a-blue-sky-MA0rWkG7BWE"
  },
  {
    "id": "travel-05",
    "title": "Kyoto pagoda",
    "category": "Travel",
    "description": "A narrow cobblestone street in Kyoto bustles with visitors exploring traditional wooden buildings.",
    "image": "assets/images/travel-05.jpg",
    "source": "https://unsplash.com/photos/a-woman-in-a-kimono-walking-in-front-of-a-pagoda-v_O1KA75E60"
  },
  {
    "id": "everyday-05",
    "title": "Coffee and croissant",
    "category": "Everyday",
    "description": "A glass coffee pot brimming with freshly brewed dark coffee stands next to a vibrant blue enamel mug, ready to be filled.",
    "image": "assets/images/everyday-05.jpg",
    "source": "https://images.unsplash.com/photo-1645286795561-7f2089b8bc6f"
  },
  {
    "id": "nature-06",
    "title": "Misty waterfall",
    "category": "Nature",
    "description": "A slender waterfall descends a rocky slope, framed by dense, vibrant green vegetation.",
    "image": "assets/images/nature-06.jpg",
    "source": "https://images.unsplash.com/photo-1695150383041-a5b2f6db9ac8"
  },
  {
    "id": "architecture-06",
    "title": "Twin towers",
    "category": "Architecture",
    "description": "Two adjacent high-rise office towers with reflective glass facades rise into a pale sky.",
    "image": "assets/images/architecture-06.jpg",
    "source": "https://unsplash.com/photos/a-couple-of-tall-buildings-sitting-next-to-each-other-cqdYJtwCIxs"
  },
  {
    "id": "travel-06",
    "title": "Tokyo alley",
    "category": "Travel",
    "description": "A narrow, rain-slicked alley in Tokyo is framed by concrete buildings covered in colorful signage.",
    "image": "assets/images/travel-06.jpg",
    "source": "https://images.unsplash.com/photo-1724767277484-fb0c1012c518"
  },
  {
    "id": "everyday-06",
    "title": "Morning breakfast",
    "category": "Everyday",
    "description": "A rustic wooden table hosts an inviting breakfast arrangement featuring assorted breads, a flaky croissant, and a steaming cup of black coffee.",
    "image": "assets/images/everyday-06.jpg",
    "source": "https://unsplash.com/photos/assorted-bread-with-coffee-and-drinks-pDC7vQrW-EM"
  },
  {
    "id": "nature-07",
    "title": "Wildflower meadow",
    "category": "Nature",
    "description": "A sprawling meadow brims with clusters of delicate white wildflowers swaying in tall green grass under the warm glow of a setting sun.",
    "image": "assets/images/nature-07.jpg",
    "source": "https://unsplash.com/photos/a-field-full-of-white-flowers-with-the-sun-setting-in-the-background-kcdjB-n7KZQ"
  },
  {
    "id": "architecture-07",
    "title": "Looking up",
    "category": "Architecture",
    "description": "A dynamic perspective shot by Vadim Danilov showcases multiple high-rise buildings from ground level, emphasizing their towering glass facades and sharp geometric lines.",
    "image": "assets/images/architecture-07.jpg",
    "source": "https://unsplash.com/photos/low-angle-photography-of-high-rise-building-under-blue-sky-during-daytime-pTuu2qmsmRg"
  },
  {
    "id": "travel-07",
    "title": "Mediterranean village",
    "category": "Travel",
    "description": "A vibrant coastal settlement unfolds along steep cliffs, where pastel-painted houses stack above a tranquil turquoise bay.",
    "image": "assets/images/travel-07.jpg",
    "source": "https://unsplash.com/s/photos/mediterranean-coast"
  },
  {
    "id": "everyday-07",
    "title": "Flowers in glass",
    "category": "Everyday",
    "description": "A clear glass vase cradles a petite arrangement of orange daisies, purple chrysanthemums, and silvery-green eucalyptus stems set against a warm yellow background.",
    "image": "assets/images/everyday-07.jpg",
    "source": "https://unsplash.com/photos/a-small-bouquet-of-flowers-in-a-glass-vase-_5H8TIast-I"
  },
  {
    "id": "nature-08",
    "title": "Winter sunrise",
    "category": "Nature",
    "description": "A snow-blanketed mountain range towers above a dense forest of frost-covered evergreens, all bathed in the soft pastel glow of early morning light.",
    "image": "assets/images/nature-08.jpg",
    "source": "https://unsplash.com/photos/a-mountain-covered-in-snow-next-to-a-forest-26vqdxpuOYA"
  },
  {
    "id": "architecture-08",
    "title": "Blue stairway",
    "category": "Architecture",
    "description": "A modern building interior showcases a striking, multi-level staircase illuminated by cool blue lighting.",
    "image": "assets/images/architecture-08.jpg",
    "source": "https://unsplash.com/photos/a-set-of-stairs-in-a-building-with-blue-lighting-APxZtITpw6c"
  },
  {
    "id": "travel-08",
    "title": "Cefalù rooftops",
    "category": "Travel",
    "description": "A vibrant seaside town in Sicily, Cefalù’s pastel buildings cascade down rugged limestone cliffs toward a calm, turquoise sea.",
    "image": "assets/images/travel-08.jpg",
    "source": "https://unsplash.com/photos/coastal-village-with-colorful-buildings-nestled-against-cliffs-vtfotiww4Qg"
  },
  {
    "id": "everyday-08",
    "title": "Pink blooms",
    "category": "Everyday",
    "description": "A cluster of soft pink, peony-style flowers is artfully arranged in a simple gray ceramic vase, set against a muted, textured backdrop.",
    "image": "assets/images/everyday-08.jpg",
    "source": "https://unsplash.com/photos/pink-flowers-on-gray-ceramic-vase-8dmtbpJJJ7k"
  },
  {
    "id": "nature-09",
    "title": "Snowy alpine forest",
    "category": "Nature",
    "description": "A pristine winter landscape showcases a majestic mountain peak cloaked in fresh snow, its rocky ridges sharply defined against a deep blue sky.",
    "image": "assets/images/nature-09.jpg",
    "source": "https://unsplash.com/photos/snow-covered-mountain-peak-with-evergreen-forest-below-scllV511cQA"
  },
  {
    "id": "architecture-09",
    "title": "Marble staircase",
    "category": "Architecture",
    "description": "An expansive marble staircase rises through a neoclassical interior, bordered by white Corinthian columns and ornate balustrades.",
    "image": "assets/images/architecture-09.jpg",
    "source": "https://images.unsplash.com/photo-1761558730307-ca81f9457520"
  },
  {
    "id": "travel-09",
    "title": "Sunset road",
    "category": "Travel",
    "description": "A solitary asphalt road extends straight into the horizon, flanked by a barren desert landscape and distant mountain ranges.",
    "image": "assets/images/travel-09.jpg",
    "source": "https://unsplash.com/fr/s/photos/route-du-d%C3%A9sert"
  },
  {
    "id": "everyday-09",
    "title": "Sunflowers in a blue vase",
    "category": "Everyday",
    "description": "A striking still-life photograph showcases a bouquet of vivid yellow sunflowers arranged in a smooth, rounded blue vase.",
    "image": "assets/images/everyday-09.jpg",
    "source": "https://unsplash.com/de/fotos/eine-blaue-vase-gefullt-mit-gelben-sonnenblumen-auf-einem-tisch-YxBWcnt0iu0"
  },
  {
    "id": "nature-10",
    "title": "Winter river",
    "category": "Nature",
    "description": "A dense stand of snow-covered evergreen trees fills the lower half of the frame, their dark green needles dusted with white.",
    "image": "assets/images/nature-10.jpg",
    "source": "https://images.unsplash.com/photo-1761429569563-7d1013b9b3b9"
  },
  {
    "id": "architecture-10",
    "title": "Monochrome stairs",
    "category": "Architecture",
    "description": "A spacious interior hall features a wide, symmetrical staircase rising between two curved railings.",
    "image": "assets/images/architecture-10.jpg",
    "source": "https://unsplash.com/photos/reflection-of-light-in-granite-texture-flooring-BgT2dF0_TnU"
  },
  {
    "id": "travel-10",
    "title": "Road trip",
    "category": "Travel",
    "description": "A lone car winds its way along a smooth asphalt highway that snakes through an endless expanse of golden sand and rocky outcrops.",
    "image": "assets/images/travel-10.jpg",
    "source": "https://unsplash.com/photos/a-car-driving-down-a-winding-road-in-the-desert-8C-w99PAud8"
  },
  {
    "id": "everyday-10",
    "title": "Pink and red flowers",
    "category": "Everyday",
    "description": "A clear glass vase rests on a rustic wooden table, cradling a lush bouquet of red and pink blooms.",
    "image": "assets/images/everyday-10.jpg",
    "source": "https://unsplash.com/photos/a-vase-filled-with-red-and-pink-flowers-on-top-of-a-wooden-table-P_zo9C8MIeA"
  },
  {
    "id": "nature-11",
    "title": "Pines and snowy peaks",
    "category": "Nature",
    "description": "A lush expanse of green pine trees stretches across the lower portion of the frame, their dark needles contrasting sharply with the pale, rocky slopes above.",
    "image": "assets/images/nature-11.jpg",
    "source": "https://unsplash.com/photos/green-pine-trees-near-snow-covered-mountain-during-daytime-WxBXQWb6adA"
  },
  {
    "id": "architecture-11",
    "title": "Arched hallway",
    "category": "Architecture",
    "description": "A pristine marble staircase rises through a narrow corridor, flanked by smooth stone walls and metal handrails.",
    "image": "assets/images/architecture-11.jpg",
    "source": "https://unsplash.com/photos/marble-staircase-leading-up-to-an-arched-hallway-BpZZPnEybAY"
  },
  {
    "id": "travel-11",
    "title": "Tropical island",
    "category": "Travel",
    "description": "An aerial photograph captures a secluded tropical island ringed by white sand and swaying palm trees.",
    "image": "assets/images/travel-11.jpg",
    "source": "https://unsplash.com/photos/a-tropical-island-with-trees-cHt0zzN4KZc"
  },
  {
    "id": "everyday-11",
    "title": "Citrus still life",
    "category": "Everyday",
    "description": "A vibrant yellow bowl rests on a wooden countertop, filled with a plump orange and a halved lime.",
    "image": "assets/images/everyday-11.jpg",
    "source": "https://unsplash.com/photos/bowl-of-orange-citrus-fruit-CxnqBysx_VM"
  },
  {
    "id": "nature-12",
    "title": "Deer among the trees",
    "category": "Nature",
    "description": "A brown deer reclines in a sunlit grassy field as a small black bird perches on its back, clutching a tuft of fluff in its beak.",
    "image": "assets/images/nature-12.jpg",
    "source": "https://unsplash.com/photos/black-bird-on-brown-deer-6abocgnQWog"
  },
  {
    "id": "architecture-12",
    "title": "Cathedral at twilight",
    "category": "Architecture",
    "description": "A striking photograph by Tanya Barrow showcases the elaborate stone façade of a Gothic cathedral against a deepening twilight sky.",
    "image": "assets/images/architecture-12.jpg",
    "source": "https://unsplash.com/photos/gothic-cathedral-architecture-against-a-twilight-sky-3_UQYUbFW-k"
  },
  {
    "id": "travel-12",
    "title": "Island pier",
    "category": "Travel",
    "description": "A wooden pier reaches out over crystal-clear turquoise water, guiding the eye toward a secluded tropical island resort.",
    "image": "assets/images/travel-12.jpg",
    "source": "https://unsplash.com/s/photos/tropical-island"
  },
  {
    "id": "everyday-12",
    "title": "Kitchen counter",
    "category": "Everyday",
    "description": "A speckled ceramic bowl brimming with ripe grapefruits rests on a wooden countertop in front of a white subway tile backsplash.",
    "image": "assets/images/everyday-12.jpg",
    "source": "https://unsplash.com/s/photos/backsplash-for-kitchens"
  },
  {
    "id": "nature-13",
    "title": "Deer and birds",
    "category": "Nature",
    "description": "A reddish-brown deer stands amid a softly lit forest, its velvety antlers visible at the top of the frame.",
    "image": "assets/images/nature-13.jpg",
    "source": "https://unsplash.com/photos/a-deer-standing-next-to-a-bird-on-top-of-a-tree-AtkDOBhmAms"
  },
  {
    "id": "architecture-13",
    "title": "Palma cathedral",
    "category": "Architecture",
    "description": "A striking low-angle photograph by Markus Winkler presents the grand facade of a Gothic cathedral in Palma, Spain.",
    "image": "assets/images/architecture-13.jpg",
    "source": "https://unsplash.com/es/fotos/foto-de-angulo-bajo-de-la-iglesia-m0HdCh3qJ80"
  },
  {
    "id": "travel-13",
    "title": "Beach from above",
    "category": "Travel",
    "description": "A lush tropical island is bordered by a narrow strip of white sand that gently transitions into crystal-clear turquoise waters.",
    "image": "assets/images/travel-13.jpg",
    "source": "https://images.unsplash.com/photo-1518950957614-73ac0a001408"
  },
  {
    "id": "everyday-13",
    "title": "Daily essentials",
    "category": "Everyday",
    "description": "A compact Rollei 35 film camera takes center stage on a warm wooden tabletop, flanked by two film canisters labeled ILFORD and Kodak.",
    "image": "assets/images/everyday-13.jpg",
    "source": "https://unsplash.com/photos/a-wooden-table-topped-with-a-camera-and-other-items-eGaI0hptma4"
  },
  {
    "id": "nature-14",
    "title": "Deer in the grasslands",
    "category": "Nature",
    "description": "A young spotted deer and a white egret share a sunlit clearing in a dry grass field.",
    "image": "assets/images/nature-14.jpg",
    "source": "https://unsplash.com/photos/brown-deer-on-brown-grass-field-during-daytime-3iXkm406CFA"
  },
  {
    "id": "architecture-14",
    "title": "Gothic facade",
    "category": "Architecture",
    "description": "A striking photograph captures the front of a Gothic cathedral bathed in sunlight, its pale stonework contrasting with a vivid blue sky.",
    "image": "assets/images/architecture-14.jpg",
    "source": "https://unsplash.com/photos/ornate-gothic-cathedral-facade-against-a-clear-blue-sky-EWXVYMW6pa0"
  },
  {
    "id": "travel-14",
    "title": "Indian market lanes",
    "category": "Travel",
    "description": "A lively market street in India is lined with colorful stalls shaded by striped and multicolored umbrellas.",
    "image": "assets/images/travel-14.jpg",
    "source": "https://unsplash.com/s/photos/indian-markets"
  },
  {
    "id": "everyday-14",
    "title": "Vintage travel pieces",
    "category": "Everyday",
    "description": "A retro film camera rests in its open leather case on a weathered wooden table, accompanied by scattered coins, a notebook, and a spare lens cap.",
    "image": "assets/images/everyday-14.jpg",
    "source": "https://unsplash.com/photos/a-hat-glasses-and-a-pair-of-luggage-on-a-table-NfxcgVECCpA"
  },
  {
    "id": "nature-15",
    "title": "Coastal view from above",
    "category": "Nature",
    "description": "This high-resolution aerial photograph by Karsten Winegeart captures a serene coastal scene.",
    "image": "assets/images/nature-15.jpg",
    "source": "https://unsplash.com/photos/aerial-view-of-a-beautiful-beach-and-ocean-bOnO3RPdc1Y"
  },
  {
    "id": "architecture-15",
    "title": "Concrete pillars",
    "category": "Architecture",
    "description": "A striking architectural photograph by Janke Laskowski captures towering concrete pillars set against a clear blue sky in Lisbon, Portugal.",
    "image": "assets/images/architecture-15.jpg",
    "source": "https://unsplash.com/photos/a-person-standing-next-to-a-couple-of-tall-pillars-9p9F5gYJiL4"
  },
  {
    "id": "travel-15",
    "title": "Indian bazaar",
    "category": "Travel",
    "description": "A sprawling open-air market in India buzzes with activity as vendors display colorful clothing and textiles under makeshift canopies.",
    "image": "assets/images/travel-15.jpg",
    "source": "https://unsplash.com/de/s/fotos/indischer-markt"
  },
  {
    "id": "everyday-15",
    "title": "Vintage camera",
    "category": "Everyday",
    "description": "A carefully arranged flat lay displays an assortment of vintage DSLR cameras, light meters, film boxes, and leather cases on a dark wooden surface.",
    "image": "assets/images/everyday-15.jpg",
    "source": "https://unsplash.com/photos/flat-lay-photography-of-assorted-dslr-cameras-yTQsbjsNlhg"
  },
  {
    "id": "nature-16",
    "title": "Where the tide meets land",
    "category": "Nature",
    "description": "An aerial photograph by Griffin Wooldridge showcases a pristine stretch of golden sand flanked by verdant cliffs and the rolling turquoise surf of the ocean.",
    "image": "assets/images/nature-16.jpg",
    "source": "https://unsplash.com/photos/aerial-view-of-ocean-waves-E9YoQjLw6A4"
  },
  {
    "id": "architecture-16",
    "title": "Concrete shapes",
    "category": "Architecture",
    "description": "A raw concrete structure presents a minimalist composition of walls, floors, and open spaces under a clear blue sky.",
    "image": "assets/images/architecture-16.jpg",
    "source": "https://unsplash.com/s/photos/raw-concrete"
  },
  {
    "id": "travel-16",
    "title": "Cappadocia balloons",
    "category": "Travel",
    "description": "Dozens of colorful hot air balloons ascend over the surreal rock formations of Göreme Historical National Park in Nevşehir, Türkiye.",
    "image": "assets/images/travel-16.jpg",
    "source": "https://unsplash.com/photos/a-bunch-of-hot-air-balloons-flying-in-the-sky-zsI9Ef0VKeQ"
  },
  {
    "id": "everyday-16",
    "title": "Pottery in progress",
    "category": "Everyday",
    "description": "A senior bearded man leans over a spinning potter’s wheel, his hands expertly guiding wet clay into the shape of a bowl.",
    "image": "assets/images/everyday-16.jpg",
    "source": "https://unsplash.com/photos/a-potter-molds-clay-on-a-wheel-in-his-workshop-xUlNEFpNIaY"
  },
  {
    "id": "nature-17",
    "title": "Aerial seashore",
    "category": "Nature",
    "description": "An aerial photograph by Drew Dau showcases a sandy beach meeting vivid turquoise ocean waters.",
    "image": "assets/images/nature-17.jpg",
    "source": "https://unsplash.com/photos/high-angle-photography-of-seashore-8LuoGiFK02E"
  },
  {
    "id": "architecture-17",
    "title": "Minimalist overhang",
    "category": "Architecture",
    "description": "A modern concrete structure showcases a bold overhanging slab that extends outward, forming a sharp, angular profile against a pale sky.",
    "image": "assets/images/architecture-17.jpg",
    "source": "https://unsplash.com/s/photos/ARCHITECTURE-MINIMALIST"
  },
  {
    "id": "travel-17",
    "title": "Paris café",
    "category": "Travel",
    "description": "A charming Paris street corner comes alive with the café \"Le Recrutemen,\" its red awning and lush floral display drawing the eye.",
    "image": "assets/images/travel-17.jpg",
    "source": "https://unsplash.com/photos/a-view-of-the-eiffel-tower-from-a-street-corner-2o9Y-2qx8Mw"
  },
  {
    "id": "everyday-17",
    "title": "Fresh orange slices",
    "category": "Everyday",
    "description": "A collection of fresh orange slices is artfully arranged in an overlapping pattern, filling the frame with vibrant circular cross-sections.",
    "image": "assets/images/everyday-17.jpg",
    "source": "https://unsplash.com/fr/s/photos/orange"
  },
  {
    "id": "nature-18",
    "title": "Autumn by the river",
    "category": "Nature",
    "description": "A tranquil river meanders through a forest ablaze with autumn colors.",
    "image": "assets/images/nature-18.jpg",
    "source": "https://unsplash.com/es/fotos/arboles-marrones-y-amarillos-junto-al-rio-durante-el-dia-99qgriRFa2I"
  },
  {
    "id": "architecture-18",
    "title": "Apartment windows",
    "category": "Architecture",
    "description": "A contemporary residential block displays a repetitive pattern of beige concrete modules outlined by striking blue window frames and doors.",
    "image": "assets/images/architecture-18.jpg",
    "source": "https://images.unsplash.com/photo-1469022563428-aa04fef9f5a2"
  },
  {
    "id": "travel-18",
    "title": "Evening in Paris",
    "category": "Travel",
    "description": "A vibrant Parisian street café glows under a canopy of flowers and warm lights, inviting passersby to enjoy a leisurely evening.",
    "image": "assets/images/travel-18.jpg",
    "source": "https://unsplash.com/photos/eiffel-tower-view-from-a-parisian-street-cafe-KpUEwDK7NMU"
  },
  {
    "id": "everyday-18",
    "title": "Reading with roses",
    "category": "Everyday",
    "description": "A rustic straw mat supports an open Italian novel, its pages revealing the heading “CAPITOLO NONO” and flowing text.",
    "image": "assets/images/everyday-18.jpg",
    "source": "https://unsplash.com/photos/red-roses-on-white-table-cloth-hICipH37zwk"
  },
  {
    "id": "nature-19",
    "title": "Woodland stream",
    "category": "Nature",
    "description": "A long-exposure photograph by Nathan Anderson captures a river flowing through a forest in peak autumn colors.",
    "image": "assets/images/nature-19.jpg",
    "source": "https://unsplash.com/es/fotos/fotografia-de-larga-exposicion-de-rio-Le5HDAFAj1U"
  },
  {
    "id": "architecture-19",
    "title": "Colorful buildings",
    "category": "Architecture",
    "description": "Three adjacent multi-story buildings are captured in soft pastel tones of pink, orange, and gray.",
    "image": "assets/images/architecture-19.jpg",
    "source": "https://unsplash.com/photos/concrete-houses-hWNnF3OEybo"
  },
  {
    "id": "travel-19",
    "title": "Paris at golden hour",
    "category": "Travel",
    "description": "A cyclist pedals across a crosswalk while a pedestrian in a brown coat strides past a corner café.",
    "image": "assets/images/travel-19.jpg",
    "source": "https://unsplash.com/photos/a-couple-of-people-that-are-walking-down-a-street-AkgzcsdzMsg"
  },
  {
    "id": "everyday-19",
    "title": "Fresh ingredients",
    "category": "Everyday",
    "description": "A wooden countertop displays a vibrant selection of cooking essentials: five plump red tomatoes rest on a round wooden board, while a freshly sliced loaf of bread sits on a nearby cuttin…",
    "image": "assets/images/everyday-19.jpg",
    "source": "https://unsplash.com/photos/fresh-ingredients-for-cooking-on-a-kitchen-counter-gpcx-mOXC8Y"
  },
  {
    "id": "nature-20",
    "title": "Autumn reflections",
    "category": "Nature",
    "description": "A serene woodland river flows gently through a forest ablaze with fall colors.",
    "image": "assets/images/nature-20.jpg",
    "source": "https://images.unsplash.com/photo-1668096489667-d3ed3f9376b0"
  },
  {
    "id": "architecture-20",
    "title": "Saigon apartments",
    "category": "Architecture",
    "description": "A tightly packed row of narrow, multi-level apartments forms a vibrant patchwork of pastel hues and greenery.",
    "image": "assets/images/architecture-20.jpg",
    "source": "https://unsplash.com/photos/white-and-blue-concrete-building-nhNts6piSPY"
  },
  {
    "id": "travel-20",
    "title": "Big Ben phone booth",
    "category": "Travel",
    "description": "A bright red telephone booth marked “TELEPHONE” sits at the edge of a London pavement, its weathered paint and classic design evoking the city’s heritage.",
    "image": "assets/images/travel-20.jpg",
    "source": "https://unsplash.com/photos/a-red-phone-booth-sitting-on-the-side-of-a-street--XzLZsymvIw"
  },
  {
    "id": "everyday-20",
    "title": "Preparing bread",
    "category": "Everyday",
    "description": "A pair of hands carefully slices a crusty loaf of bread on a wooden cutting board, surrounded by essential breakfast and baking items.",
    "image": "assets/images/everyday-20.jpg",
    "source": "https://unsplash.com/es/fotos/una-persona-cortando-una-barra-de-pan-en-una-tabla-de-cortar-a9lz2pwqUgY"
  },
  {
    "id": "nature-21",
    "title": "Butterfly on a yellow flower",
    "category": "Nature",
    "description": "A vibrant orange butterfly with black-spotted wings perches gently atop a bright yellow flower, its slender legs gripping the central disk.",
    "image": "assets/images/nature-21.jpg",
    "source": "https://unsplash.com/photos/a-butterfly-sitting-on-top-of-a-yellow-flower-pKjmNZMxmmE"
  },
  {
    "id": "architecture-21",
    "title": "Modern residence",
    "category": "Architecture",
    "description": "A contemporary apartment building displays a striking facade composed of alternating white and orange brick bands.",
    "image": "assets/images/architecture-21.jpg",
    "source": "https://unsplash.com/fr/s/photos/Complexe-r%C3%A9sidentiel"
  },
  {
    "id": "travel-21",
    "title": "Santorini village",
    "category": "Travel",
    "description": "A stunning summer photograph by Dawid Tkocz captures the iconic white-washed buildings of Fira, Santorini, perched on a steep cliff above the Aegean Sea.",
    "image": "assets/images/travel-21.jpg",
    "source": "https://unsplash.com/photos/a-view-of-a-village-on-a-cliff-overlooking-the-ocean-72HM7CFGcMw"
  },
  {
    "id": "everyday-21",
    "title": "Taking notes",
    "category": "Everyday",
    "description": "A pair of hands clad in a gray dress shirt grips a pen and writes in a lined notebook resting on a wooden table.",
    "image": "assets/images/everyday-21.jpg",
    "source": "https://images.unsplash.com/photo-1610050731821-f58da5e8abc6"
  },
  {
    "id": "nature-22",
    "title": "Butterfly on a pink flower",
    "category": "Nature",
    "description": "A painted lady butterfly delicately balances on the central disk of a vibrant pink zinnia flower, its wings spread to reveal striking orange, black, and white markings.",
    "image": "assets/images/nature-22.jpg",
    "source": "https://unsplash.com/photos/a-butterfly-sitting-on-top-of-a-pink-flower-yiuZ3Jj2D2I"
  },
  {
    "id": "architecture-22",
    "title": "Bridge corridor",
    "category": "Architecture",
    "description": "A teal-hued steel suspension bridge towers between two parallel rows of red brick buildings, forming a dramatic urban passageway.",
    "image": "assets/images/architecture-22.jpg",
    "source": "https://unsplash.com/fr/s/photos/Pont-entre-les-villes"
  },
  {
    "id": "travel-22",
    "title": "Venetian canal",
    "category": "Travel",
    "description": "A narrow waterway winds between rows of pastel-hued buildings in Venice, Italy, their shuttered windows and wrought-iron balconies reflecting in the calm canal.",
    "image": "assets/images/travel-22.jpg",
    "source": "https://unsplash.com/photos/boat-on-river-between-buildings-during-daytime-DHLQxYw1GkQ"
  },
  {
    "id": "everyday-22",
    "title": "Minimal workspace",
    "category": "Everyday",
    "description": "A sleek black over-ear cordless headphone set lies next to a partially open silver laptop and a black smartphone on a pristine white desk.",
    "image": "assets/images/everyday-22.jpg",
    "source": "https://unsplash.com/s/photos/electronic-devices"
  },
  {
    "id": "nature-23",
    "title": "Golden dunes",
    "category": "Nature",
    "description": "A series of rolling orange sand dunes extend into the distance, their rippled surfaces sculpted by the wind.",
    "image": "assets/images/nature-23.jpg",
    "source": "https://unsplash.com/photos/desert-mound-LG4GH5ote6U"
  },
  {
    "id": "architecture-23",
    "title": "Red bridge at night",
    "category": "Architecture",
    "description": "A striking red suspension bridge spans a tranquil river under the cover of night, its structural cables and truss bathed in vibrant lighting.",
    "image": "assets/images/architecture-23.jpg",
    "source": "https://unsplash.com/photos/a-large-bridge-over-a-river-with-a-city-in-the-background-3RidJBze4Xc"
  },
  {
    "id": "travel-23",
    "title": "Gondolas in Venice",
    "category": "Travel",
    "description": "A serene summer scene unfolds as traditional gondolas glide through a clear turquoise canal in Venice.",
    "image": "assets/images/travel-23.jpg",
    "source": "https://unsplash.com/photos/gondolas-glide-along-a-canal-in-venice-FCBOd63kQQQ"
  },
  {
    "id": "everyday-23",
    "title": "Headphones and notebooks",
    "category": "Everyday",
    "description": "A crisp pair of white over-ear headphones rests on a stack of three notebooks, with a pencil placed neatly on the top notebook.",
    "image": "assets/images/everyday-23.jpg",
    "source": "https://unsplash.com/photos/a-pair-of-headphones-sitting-on-top-of-a-book-q5ZwVNDCYP4"
  },
  {
    "id": "nature-24",
    "title": "Stars over the mountains",
    "category": "Nature",
    "description": "A breathtaking astrophotography shot captures the Milky Way’s luminous band rising above a jagged mountain horizon.",
    "image": "assets/images/nature-24.jpg",
    "source": "https://unsplash.com/s/photos/star"
  },
  {
    "id": "architecture-24",
    "title": "Scott Library interior",
    "category": "Architecture",
    "description": "Diljot Singh’s photograph showcases the modern, brutalist interior of Scott Library at York University in Toronto, Canada.",
    "image": "assets/images/architecture-24.jpg",
    "source": "https://unsplash.com/photos/a-modern-building-displays-concrete-staircases-and-windows-v7ZC8XrxMxU"
  },
  {
    "id": "travel-24",
    "title": "Dubai skyline",
    "category": "Travel",
    "description": "A vibrant orange sky bathes Dubai’s skyline as the sun dips below the horizon.",
    "image": "assets/images/travel-24.jpg",
    "source": "https://unsplash.com/photos/a-view-of-a-city-skyline-at-sunset-3oYZAXCYhZs"
  },
  {
    "id": "everyday-24",
    "title": "Sunlit living room",
    "category": "Everyday",
    "description": "A grey upholstered couch rests beneath a wide bay window, bathed in warm natural light.",
    "image": "assets/images/everyday-24.jpg",
    "source": "https://unsplash.com/photos/a-living-room-with-a-couch-and-plants-fgLen78-7ro"
  },
  {
    "id": "nature-25",
    "title": "Night in the mountains",
    "category": "Nature",
    "description": "A breathtaking long-exposure photograph captures the Milky Way’s bright, star-filled band arching across a clear night sky.",
    "image": "assets/images/nature-25.jpg",
    "source": "https://unsplash.com/es/s/fotos/cielo-de-la-v%C3%ADa-l%C3%A1ctea"
  },
  {
    "id": "architecture-25",
    "title": "Marble museum hall",
    "category": "Architecture",
    "description": "A group of visitors wearing face masks walks through an expansive museum corridor adorned with marble columns and classical busts.",
    "image": "assets/images/architecture-25.jpg",
    "source": "https://unsplash.com/s/photos/museums"
  },
  {
    "id": "travel-25",
    "title": "Bali rice terraces",
    "category": "Travel",
    "description": "A series of lush green rice paddies cascade down the hillsides of Bali, forming intricate, layered terraces that follow the land’s natural contours.",
    "image": "assets/images/travel-25.jpg",
    "source": "https://images.unsplash.com/photo-1622833065251-be0d3ceaea04"
  },
  {
    "id": "everyday-25",
    "title": "Reading by the window",
    "category": "Everyday",
    "description": "A serene moment unfolds as a woman sits by a sunlit window, engrossed in the pages of a book.",
    "image": "assets/images/everyday-25.jpg",
    "source": "https://unsplash.com/photos/a-woman-reading-a-book-by-a-window-wOF3bVgkMq0"
  }
];

const $ = selector => document.querySelector(selector);
const gallery = $('#gallery');
const dialog = $('#lightbox');
const searchInput = $('#searchInput');
const filters = [...document.querySelectorAll('.filter')];
const storage = {
  get(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Gallery still works without storage. */ } }
};
let saved = new Set(storage.get('tanuja-gallery-favorites', []));
let state = { category: 'All', query: '', savedOnly: false, compact: storage.get('tanuja-gallery-compact', false) };
let visiblePhotos = [];
let viewerPhotos = [];
let viewerIndex = 0;
let previousFocus = null;
let toastTimer;
let touchStart = null;

function getVisiblePhotos() {
  const query = state.query.trim().toLowerCase();
  return photos.filter(photo => {
    const matchesCategory = state.category === 'All' || photo.category === state.category;
    const matchesSearch = [photo.title, photo.category, photo.description].some(value => value.toLowerCase().includes(query));
    return matchesCategory && matchesSearch && (!state.savedOnly || saved.has(photo.id));
  });
}
function makeCard(photo, index) {
  const card = document.createElement('article');
  card.className = 'photo-card';
  card.style.animationDelay = Math.min(index * 24, 150) + 'ms';
  const media = document.createElement('div');
  media.className = 'photo-media';
  const open = document.createElement('button');
  open.className = 'photo-open';
  open.type = 'button';
  open.setAttribute('aria-label', 'View ' + photo.title);
  const img = document.createElement('img');
  img.src = photo.image;
  img.alt = photo.description;
  img.loading = index < 3 ? 'eager' : 'lazy';
  const overlay = document.createElement('span');
  overlay.className = 'open-overlay';
  overlay.setAttribute('aria-hidden', 'true');
  overlay.textContent = '↗';
  open.append(img, overlay);
  open.addEventListener('click', () => openViewer(photo.id, visiblePhotos));
  const favorite = document.createElement('button');
  favorite.type = 'button';
  favorite.className = 'favorite';
  updateFavoriteButton(favorite, photo.id);
  favorite.addEventListener('click', () => {
    toggleSaved(photo.id, false);
    // Preserve focus on the same card while browsing.
    const current = gallery.querySelector('[data-favorite="' + photo.id + '"]');
    if (current) current.focus({preventScroll:true});
  });
  favorite.dataset.favorite = photo.id;
  media.append(open, favorite);
  const info = document.createElement('div');
  info.className = 'photo-info';
  const title = document.createElement('h3');
  title.className = 'photo-title';
  title.textContent = photo.title;
  const category = document.createElement('span');
  category.className = 'photo-category';
  category.textContent = photo.category;
  info.append(title, category);
  card.append(media, info);
  return card;
}
function updateFavoriteButton(button, id) {
  const isSaved = saved.has(id);
  button.classList.toggle('saved', isSaved);
  button.textContent = isSaved ? '♥' : '♡';
  button.setAttribute('aria-pressed', String(isSaved));
  button.setAttribute('aria-label', isSaved ? 'Remove from saved photos' : 'Save photo');
  button.title = isSaved ? 'Remove from saved photos' : 'Save photo';
}
function renderGallery() {
  visiblePhotos = getVisiblePhotos();
  gallery.replaceChildren(...visiblePhotos.map(makeCard));
  gallery.classList.toggle('compact', state.compact);
  $('#resultCount').textContent = visiblePhotos.length + (visiblePhotos.length === 1 ? ' photograph' : ' photographs');
  $('#savedCount').textContent = saved.size;
  $('#gallery-title').textContent = state.savedOnly ? 'Saved photographs' : 'Explore the collection';
  $('#hero').hidden = state.savedOnly;
  $('#emptyState').hidden = visiblePhotos.length !== 0;
  $('#emptyTitle').textContent = state.savedOnly && saved.size === 0 ? 'Your collection is empty' : 'No photos found';
  $('#emptyText').textContent = state.savedOnly && saved.size === 0 ? 'Tap a heart on any photograph to save it here.' : 'Try another search or category.';
  $('#exploreNav').classList.toggle('is-active', !state.savedOnly);
  $('#savedNav').classList.toggle('is-active', state.savedOnly);
  $('#exploreNav').setAttribute('aria-pressed', String(!state.savedOnly));
  $('#savedNav').setAttribute('aria-pressed', String(state.savedOnly));
  filters.forEach(button => {
    const active = button.dataset.category === state.category;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  $('#viewToggle').setAttribute('aria-label', state.compact ? 'Switch to standard grid view' : 'Switch to compact view');
  $('#viewToggle .view-label').textContent = state.compact ? 'Compact' : 'Grid';
  $('#viewToggle').setAttribute('aria-pressed', String(state.compact));
}
function announce(message) {
  const toast = $('#toast');
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('show');
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
}
function toggleSaved(id, fromViewer) {
  const isSaved = saved.has(id);
  if (isSaved) saved.delete(id); else saved.add(id);
  storage.set('tanuja-gallery-favorites', [...saved]);
  renderGallery();
  if (dialog.open) updateFavoriteButton($('#viewerFavorite'), id);
  if (!fromViewer) announce(isSaved ? 'Removed from saved photos' : 'Photo saved');
}
function resetFilters(savedOnly = false) {
  state.savedOnly = savedOnly;
  state.category = 'All';
  state.query = '';
  searchInput.value = '';
  renderGallery();
}
filters.forEach(button => button.addEventListener('click', () => {
  state.category = button.dataset.category;
  renderGallery();
}));
searchInput.addEventListener('input', event => {
  state.query = event.target.value;
  renderGallery();
});
$('#exploreNav').addEventListener('click', () => {resetFilters(); window.scrollTo({top:0,behavior:'smooth'});});
$('#savedNav').addEventListener('click', () => {resetFilters(true); window.scrollTo({top:0,behavior:'smooth'});});
$('#brand').addEventListener('click', event => {event.preventDefault(); resetFilters(); window.scrollTo({top:0,behavior:'smooth'});});
$('#browseButton').addEventListener('click', () => $('#collection').scrollIntoView({behavior:'smooth'}));
$('#resetButton').addEventListener('click', () => resetFilters());
$('#viewToggle').addEventListener('click', () => {
  state.compact = !state.compact;
  storage.set('tanuja-gallery-compact', state.compact);
  renderGallery();
});

// Persist the theme using localStorage.
function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
  $('#themeToggle').textContent = isDark ? '☀' : '☾';
  $('#themeToggle').setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
}
applyTheme(storage.get('tanuja-gallery-theme', 'light'));
$('#themeToggle').addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(theme);
  storage.set('tanuja-gallery-theme', theme);
});

// Open a fullscreen viewer and keep the current collection order.
function openViewer(id, list) {
  viewerPhotos = [...list];
  viewerIndex = viewerPhotos.findIndex(photo => photo.id === id);
  if (viewerIndex < 0) return;
  previousFocus = document.activeElement;
  dialog.showModal();
  document.body.style.overflow = 'hidden';
  renderThumbnails();
  updateViewer();
  $('#closeViewer').focus();
}
function renderThumbnails() {
  $('#thumbnails').replaceChildren(...viewerPhotos.map((photo, index) => {
    const thumb = document.createElement('button');
    thumb.className = 'thumb';
    thumb.type = 'button';
    thumb.setAttribute('aria-label', 'View ' + photo.title);
    const img = document.createElement('img');
    img.src = photo.image;
    img.alt = '';
    img.loading = 'lazy';
    thumb.append(img);
    thumb.addEventListener('click', () => {viewerIndex = index; updateViewer();});
    return thumb;
  }));
}
function updateViewer() {
  const photo = viewerPhotos[viewerIndex];
  if (!photo) return;
  const image = $('#viewerImage');
  image.src = photo.image;
  image.alt = photo.description;
  $('#viewerTitle').textContent = photo.title;
  $('#viewerCategory').textContent = photo.category;
  $('#viewerDescription').textContent = photo.description;
  $('#viewerCount').textContent = (viewerIndex + 1) + ' / ' + viewerPhotos.length;
  $('#downloadPhoto').href = photo.image;
  $('#downloadPhoto').download = 'tanuja-gallery-' + photo.id + '.jpg';
  $('#viewerSource').href = photo.source;
  updateFavoriteButton($('#viewerFavorite'), photo.id);
  $('#prevPhoto').disabled = viewerPhotos.length <= 1;
  $('#nextPhoto').disabled = viewerPhotos.length <= 1;
  [...$('#thumbnails').children].forEach((thumb, index) => {
    thumb.classList.toggle('current', index === viewerIndex);
    thumb.setAttribute('aria-current', String(index === viewerIndex));
  });
  $('#thumbnails').children[viewerIndex]?.scrollIntoView({behavior:'smooth',block:'nearest',inline:'nearest'});
}
function navigate(direction) {
  viewerIndex = (viewerIndex + direction + viewerPhotos.length) % viewerPhotos.length;
  updateViewer();
}
function closeViewer() { if (dialog.open) dialog.close(); }
$('#prevPhoto').addEventListener('click', () => navigate(-1));
$('#nextPhoto').addEventListener('click', () => navigate(1));
$('#closeViewer').addEventListener('click', closeViewer);
$('#viewerFavorite').addEventListener('click', () => toggleSaved(viewerPhotos[viewerIndex].id, true));
dialog.addEventListener('close', () => {
  document.body.style.overflow = '';
  if(previousFocus?.isConnected) previousFocus.focus({preventScroll:true});
  else $('#gallery-title').scrollIntoView({block:'nearest'});
});
document.addEventListener('keydown', event => {
  if (!dialog.open) return;
  if (event.key === 'ArrowLeft') {event.preventDefault();navigate(-1);}
  if (event.key === 'ArrowRight') {event.preventDefault();navigate(1);}
  if (event.key === 'Escape') {event.preventDefault();closeViewer();}
});
$('#viewerStage').addEventListener('touchstart', event => {
  touchStart = event.changedTouches[0].clientX;
}, {passive:true});
$('#viewerStage').addEventListener('touchend', event => {
  if (touchStart === null) return;
  const distance = event.changedTouches[0].clientX - touchStart;
  if (Math.abs(distance) > 55) navigate(distance < 0 ? 1 : -1);
  touchStart = null;
}, {passive:true});
$('#viewerStage').addEventListener('touchcancel', () => { touchStart = null; });
renderGallery();


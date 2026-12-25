import type { Reel } from "./Example";

/*
 * What the server would send: the six groups of the static example, and the
 * reels under them. A picture is its name — its files are made from it, with
 * PICTURES below: the widths there are of it, and its own size. On a site the
 * CMS sends those with the picture.
 */
export const reels: Reel[] = [
    {
        id: "enginar",
        account: {
            name: "enginardunyasi",
            avatar: "avatar-enginardunyasi",
            profile: "https://www.instagram.com/enginardunyasi/"
        },
        clips: [
            {
                caption: "Artichokes at their tastiest",
                video: "/media/enginar-1.mp4",
                cover: "enginar-1-poster",
                product: {
                    name: "Marinated Artichoke Salad, 425 g",
                    category: {
                        name: "Pantry",
                        href: "https://www.google.com"
                    },
                    href: "https://www.google.com",
                    image: "product-enginar",
                    price: "$9",
                    about: "Artichoke hearts, marinated in olive oil and lemon — ready to eat, straight from the jar.",
                    images: [
                        "product-enginar",
                        "photo-artichoke-1",
                        "photo-artichoke-2",
                        "photo-artichoke-3",
                        "photo-artichoke-4",
                        "photo-artichoke-5",
                        "photo-artichoke-6",
                        "photo-artichoke-7",
                        "photo-artichoke-8"
                    ]
                },
                views: {
                    short: "12.4K",
                    full: "12,400"
                },
                post: "Our artichoke salad: hearts marinated in olive oil and lemon, ready the moment you open the jar.\n\n#artichoke #oliveoil #pantry",
                postFrom: "instagram"
            },
            {
                caption: "From Nazilli, dried in the sun",
                video: "/media/enginar-2.mp4",
                cover: "enginar-2-poster",
                product: {
                    name: "Nazilli Baby Mountain Figs (Natural), 5 kg",
                    category: {
                        name: "Pantry",
                        href: "https://www.google.com"
                    },
                    href: "https://www.google.com",
                    image: "product-incir",
                    price: "$64",
                    about: "Small mountain figs from Nazilli, sun-dried with nothing added.",
                    images: [
                        "product-incir",
                        "photo-fig-1",
                        "photo-fig-2",
                        "photo-fig-3"
                    ]
                },
                views: {
                    short: "8.1K",
                    full: "8,100"
                },
                post: "Baby figs from the hills of Nazilli, dried in the sun with nothing added. A 5 kg box, shipped free.\n\n#figs #nazilli #driedfruit",
                postFrom: "instagram"
            },
            {
                caption: "Field tomatoes, chopped",
                video: "/media/enginar-3.mp4",
                cover: "enginar-3-poster",
                product: {
                    name: "Chopped Tomato Sauce, 400 g × 6",
                    category: {
                        name: "Pantry",
                        href: "https://www.google.com"
                    },
                    href: "https://www.google.com",
                    image: "product-domates-sosu",
                    price: "$21",
                    about: "Field tomatoes, chopped and cooked down — six jars for the pantry.",
                    images: [
                        "product-domates-sosu",
                        "photo-tomato-sauce-1",
                        "photo-tomato-sauce-2",
                        "photo-tomato-sauce-3"
                    ]
                },
                views: {
                    short: "5.6K",
                    full: "5,600"
                },
                post: "Tomatoes from our own fields, chopped and cooked down — six jars for the winter.\n\n#tomatosauce #homemade #pantry",
                postFrom: "instagram"
            }
        ]
    },
    {
        id: "esarp",
        account: {
            name: "nuverascarfs",
            avatar: "avatar-nuverascarfs",
            profile: "https://www.instagram.com/nuverascarfs/"
        },
        clips: [
            {
                caption: "Polka dots at their most elegant",
                video: "/media/esarp-1.mp4",
                cover: "esarp-1-poster",
                product: {
                    name: "Cotton Voile Polka Dot Scarf",
                    category: {
                        name: "Scarves & shawls",
                        href: "https://www.google.com"
                    },
                    href: "https://www.google.com",
                    image: "product-esarp-1",
                    price: "$24",
                    about: "Cotton voile, light and airy, with a red-and-white polka dot. 70 × 180 cm.",
                    images: [
                        "product-esarp-1",
                        "esarp-1-poster"
                    ]
                },
                views: {
                    short: "3.1K",
                    full: "3,100"
                },
                post: "Red and white polka dots on light cotton voile — our most elegant scarf yet.\n\n#scarf #polkadot #cottonvoile",
                postFrom: "tiktok"
            },
            {
                caption: "Naia cotton, so soft",
                video: "/media/esarp-2.mp4",
                cover: "esarp-2-poster",
                product: {
                    name: "Naia Cotton Shawl",
                    category: {
                        name: "Scarves & shawls",
                        href: "https://www.google.com"
                    },
                    href: "https://www.google.com",
                    image: "product-esarp-2",
                    price: "$29",
                    about: "A soft cotton shawl with a woven pattern that catches the light. 75 × 200 cm.",
                    images: [
                        "product-esarp-2",
                        "esarp-2-poster"
                    ]
                },
                views: {
                    short: "18.7K",
                    full: "18,700"
                },
                post: "Naia cotton: soft and warm, with a weave that catches the light.\n\n#shawl #cotton #naia",
                postFrom: "tiktok"
            },
            {
                caption: "Modal ombré, with a sheen",
                video: "/media/esarp-3.mp4",
                cover: "esarp-3-poster",
                product: {
                    name: "Modal Ombré Scarf",
                    category: {
                        name: "Scarves & shawls",
                        href: "https://www.google.com"
                    },
                    href: "https://www.google.com",
                    image: "product-esarp-3",
                    price: "$27",
                    about: "Modal with a satin sheen, its colour fading from one edge to the other.",
                    images: [
                        "product-esarp-3",
                        "esarp-3-poster"
                    ]
                },
                views: {
                    short: "2.4K",
                    full: "2,400"
                },
                post: "Modal with a satin sheen, its colour fading from one edge to the other. Our favourites, reviewed.\n\n#modal #ombre #scarf",
                postFrom: "tiktok"
            },
            {
                caption: "Naia Vera, in burgundy",
                video: "/media/esarp-4.mp4",
                cover: "esarp-4-poster",
                product: {
                    name: "Naia Vera Shawl",
                    category: {
                        name: "Scarves & shawls",
                        href: "https://www.google.com"
                    },
                    href: "https://www.google.com",
                    image: "product-esarp-4",
                    price: "$29",
                    about: "Deep burgundy with a tone-on-tone pattern; drapes and holds its shape.",
                    images: [
                        "product-esarp-4",
                        "esarp-4-poster"
                    ]
                },
                views: {
                    short: "9.8K",
                    full: "9,800"
                },
                post: "Naia Vera in deep burgundy — it drapes beautifully and holds its shape all day.\n\n#burgundy #shawl #naiavera",
                postFrom: "tiktok"
            },
            {
                caption: "Silky Elegance",
                video: "/media/esarp-5.mp4",
                cover: "esarp-5-poster",
                product: {
                    name: "Silky Elegance Shawl",
                    category: {
                        name: "Scarves & shawls",
                        href: "https://www.google.com"
                    },
                    href: "https://www.google.com",
                    image: "product-esarp-5",
                    price: "$32",
                    about: "A silky shawl with a fine texture and soft fringed ends.",
                    images: [
                        "product-esarp-5",
                        "esarp-5-poster"
                    ]
                },
                views: {
                    short: "1.2K",
                    full: "1,200"
                },
                post: "Silky Elegance: a fine texture and soft fringed ends, for the evenings that matter.\n\n#silk #elegance #shawl",
                postFrom: "tiktok"
            }
        ]
    },
    {
        id: "elmacioglu",
        account: {
            name: "elmacioglu",
            avatar: "avatar-elmacioglu",
            profile: "https://www.instagram.com/elmacioglu/",
            verified: true
        },
        clips: [
            {
                caption: "How to make flour soup",
                video: "/media/elmaci-1.mp4",
                cover: "elmaci-1-poster",
                product: {
                    name: "Elmacıoğlu Flour Soup",
                    category: {
                        name: "Home cooking",
                        href: "https://www.google.com"
                    },
                    href: "https://www.google.com",
                    image: "product-elmaci-1",
                    price: "$6",
                    about: "A flour soup mix from Kayseri, the chef's way: ready in minutes, warm and filling.",
                    images: [
                        "product-elmaci-1",
                        "elmaci-1-poster"
                    ]
                },
                views: {
                    short: "860",
                    full: "860"
                },
                post: "Elmacıoğlu's legendary flour soup — how is it made? Our chef Osman shows you, step by step.\n\nWant to make it at home? Order from our online shop.\n\n#elmacıoğlu #kayseri #soup",
                postFrom: "instagram"
            },
            {
                caption: "How to make Kayseri noodles",
                video: "/media/elmaci-2.mp4",
                cover: "elmaci-2-poster",
                product: {
                    name: "Kayseri Egg Noodles",
                    category: {
                        name: "Home cooking",
                        href: "https://www.google.com"
                    },
                    href: "https://www.google.com",
                    image: "product-elmaci-2",
                    price: "$5",
                    about: "Egg noodles rolled and cut as in Kayseri, dried slowly; cook, then toss with butter.",
                    images: [
                        "product-elmaci-2",
                        "elmaci-2-poster"
                    ]
                },
                views: {
                    short: "10.2K",
                    full: "10,200"
                },
                post: "Kayseri egg noodles, rolled and cut by hand and dried slowly. Cook them, then toss with butter.\n\n#kayseri #noodles #erişte",
                postFrom: "instagram"
            },
            {
                caption: "How to make yumacık mantı",
                video: "/media/elmaci-3.mp4",
                cover: "elmaci-3-poster",
                product: {
                    name: "Yumacık Mantı",
                    category: {
                        name: "Home cooking",
                        href: "https://www.google.com"
                    },
                    href: "https://www.google.com",
                    image: "product-elmaci-3",
                    price: "$9",
                    about: "Small round mantı, filled and folded by hand; serve with yoghurt and red pepper butter.",
                    images: [
                        "product-elmaci-3",
                        "elmaci-3-poster"
                    ]
                },
                views: {
                    short: "37.1K",
                    full: "37,100"
                },
                post: "Yumacık mantı: small, round, folded one by one. Serve with yoghurt and red pepper butter.\n\n#mantı #kayseri #homecooking",
                postFrom: "instagram"
            },
            {
                caption: "How to make bohça mantı",
                video: "/media/elmaci-4.mp4",
                cover: "elmaci-4-poster",
                product: {
                    name: "Bohça Mantı",
                    category: {
                        name: "Home cooking",
                        href: "https://www.google.com"
                    },
                    href: "https://www.google.com",
                    image: "product-elmaci-4",
                    price: "$10",
                    about: "Bundle-shaped mantı, baked then simmered — the Kayseri classic for a table of guests.",
                    images: [
                        "product-elmaci-4",
                        "elmaci-4-poster"
                    ]
                },
                views: {
                    short: "82.4K",
                    full: "82,400"
                },
                post: "Bohça mantı, baked then simmered — the Kayseri classic for a table of guests.\n\n#mantı #bohça #kayseri",
                postFrom: "instagram"
            }
        ]
    },
    {
        id: "2aaltin",
        account: {
            name: "2aaltin",
            avatar: "avatar-2aaltin",
            profile: "https://www.instagram.com/2aaltin/",
            verified: true
        },
        clips: [
            {
                caption: "Elegant, modern bangles",
                video: "/media/altin-1.mp4",
                cover: "altin-1-poster",
                product: {
                    name: "14K Gold Bangle, 2.32 g",
                    category: {
                        name: "Gold jewellery",
                        href: "https://www.google.com"
                    },
                    href: "https://www.google.com",
                    image: "product-altin-1",
                    price: "11.590 ₺",
                    about: "Slim 14-carat gold bangles with a fine engraved edge — for every day, or as a gift.",
                    images: [
                        "product-altin-1",
                        "altin-1-poster"
                    ]
                },
                views: {
                    short: "27K",
                    full: "27,000"
                },
                post: "Slim 14K gold bangles with a finely engraved edge. Which is yours — for you, for your daughter, or for a bride? Tell us in the comments.\n\n#gold #bangles #14k",
                postFrom: "youtube"
            },
            {
                caption: "A precious investment in your future",
                video: "/media/altin-2.mp4",
                cover: "altin-2-poster",
                product: {
                    name: "22K Gold Bar Necklace, 1.50 g",
                    category: {
                        name: "Gold jewellery",
                        href: "https://www.google.com"
                    },
                    href: "https://www.google.com",
                    image: "product-altin-2",
                    price: "12.990 ₺",
                    about: "A 22-carat gold bar pendant, 999.9 fine: jewellery and saving at once.",
                    images: [
                        "product-altin-2",
                        "altin-2-poster"
                    ]
                },
                views: {
                    short: "14.3K",
                    full: "14,300"
                },
                post: "A 22K gold bar pendant, 999.9 fine. Jewellery or an investment — what do you think?\n\n#gold #investment #22k",
                postFrom: "youtube"
            },
            {
                caption: "Made for everyday elegance",
                video: "/media/altin-3.mp4",
                cover: "altin-3-poster",
                product: {
                    name: "14K Gold Ring",
                    category: {
                        name: "Gold jewellery",
                        href: "https://www.google.com"
                    },
                    href: "https://www.google.com",
                    image: "product-altin-1",
                    price: "8.490 ₺",
                    about: "A plain 14-carat gold band with a softly faceted edge, made to be worn every day.",
                    images: [
                        "product-altin-1",
                        "altin-3-poster"
                    ]
                },
                views: {
                    short: "6.9K",
                    full: "6,900"
                },
                post: "A plain 14K gold band with a softly faceted edge, made to be worn every day.\n\n#goldring #everyday #14k",
                postFrom: "youtube"
            },
            {
                caption: "Handmade diamond sparkle for special moments",
                video: "/media/altin-4.mp4",
                cover: "altin-4-poster",
                product: {
                    name: "14K Diamond Chain Bracelet, 10.92 g",
                    category: {
                        name: "Gold jewellery",
                        href: "https://www.google.com"
                    },
                    href: "https://www.google.com",
                    image: "product-altin-4",
                    price: "54.590 ₺",
                    about: "A hand-made 14-carat gold curb chain with a stone-set clasp — style and value in one.",
                    images: [
                        "product-altin-4",
                        "altin-4-poster"
                    ]
                },
                views: {
                    short: "41.2K",
                    full: "41,200"
                },
                post: "A handmade 14K curb chain bracelet with a stone-set clasp, for the moments that matter.\n\n#bracelet #diamond #handmade",
                postFrom: "youtube"
            }
        ]
    },
    {
        id: "peskur",
        account: {
            name: "peskurkuruyemis",
            avatar: "avatar-peskurkuruyemis",
            profile: "https://www.instagram.com/peskurkuruyemis/"
        },
        clips: [
            {
                caption: "Turkish coffee, from grandfather to grandson",
                video: "/media/peskur-1.mp4",
                cover: "peskur-1-poster",
                product: {
                    name: "Peşeker Turkish Coffee",
                    category: {
                        name: "Delicatessen",
                        href: "https://www.google.com"
                    },
                    href: "https://www.google.com",
                    image: "product-peskur-kahve",
                    price: "₺850",
                    about: "Turkish coffee roasted and ground the old way — from grandfather to grandson since 1948.",
                    variants: [
                        {
                            id: "1kg",
                            label: "1 kg",
                            price: "₺850",
                            href: "https://www.google.com/search?q=peseker+turk+kahvesi+1kg",
                            images: [
                                "product-peskur-kahve",
                                "peskur-kahve-100g-1",
                                "peskur-kahve-100g-3"
                            ]
                        },
                        {
                            id: "500g",
                            label: "500 g",
                            price: "₺450",
                            href: "https://www.google.com/search?q=peseker+turk+kahvesi+500g",
                            images: [
                                "peskur-kahve-100g-1",
                                "peskur-kahve-100g-3",
                                "product-peskur-kahve"
                            ]
                        },
                        {
                            id: "250g",
                            label: "250 g",
                            price: "₺240",
                            href: "https://www.google.com/search?q=peseker+turk+kahvesi+250g",
                            images: [
                                "peskur-kahve-100g-3",
                                "product-peskur-kahve",
                                "peskur-kahve-100g-1"
                            ]
                        },
                        {
                            id: "100g",
                            label: "100 g",
                            price: "₺110",
                            href: "https://www.google.com/search?q=peseker+turk+kahvesi+100g",
                            images: [
                                "peskur-kahve-100g-1",
                                "product-peskur-kahve",
                                "peskur-kahve-100g-3"
                            ]
                        }
                    ]
                },
                views: {
                    short: "5.2K",
                    full: "5,200"
                },
                post: "From grandfather to grandson since 1948: Turkish coffee roasted and ground the old way.\n\n#turkishcoffee #peşeker #coffee",
                postFrom: "tiktok"
            },
            {
                caption: "I ate tahini, and my stomach ached",
                video: "/media/peskur-2.mp4",
                cover: "peskur-2-poster",
                product: {
                    name: "Tahini",
                    category: {
                        name: "Delicatessen",
                        href: "https://www.google.com"
                    },
                    href: "https://www.google.com",
                    image: "product-peskur-tahin",
                    about: "Traditional taste, modern twists — stone-ground sesame, single and double roasted.",
                    images: [
                        "product-peskur-tahin"
                    ],
                    list: {
                        count: "6 products",
                        items: [
                            {
                                name: "Peşkur Tahini, 300 g",
                                price: "₺180",
                                image: "product-peskur-tahin",
                                href: "https://www.google.com"
                            },
                            {
                                name: "Peşkur Tahini, 600 g",
                                price: "₺320",
                                image: "product-peskur-tahin",
                                href: "https://www.google.com"
                            },
                            {
                                name: "Double-Roasted Tahini",
                                price: "₺260",
                                image: "peskur-2-poster",
                                href: "https://www.google.com"
                            },
                            {
                                name: "Wholegrain Tahini",
                                price: "₺210",
                                image: "peskur-2-poster",
                                href: "https://www.google.com"
                            }
                        ]
                    }
                },
                views: {
                    short: "2.8K",
                    full: "2,800"
                },
                post: "Stone-ground sesame, single or double roasted — have you tried them all?\n\n#tahini #sesame #peşkur",
                postFrom: "tiktok"
            },
            {
                caption: "Welcome to Peşkur",
                video: "/media/peskur-3.mp4",
                cover: "peskur-3-poster",
                product: {
                    name: "Dried Fruit",
                    category: {
                        name: "Delicatessen",
                        href: "https://www.google.com"
                    },
                    href: "https://www.google.com",
                    image: "product-peskur-meyve",
                    about: "Sweet, natural snacks — fruit dried slowly, nothing added.",
                    images: [
                        "product-peskur-meyve"
                    ],
                    list: {
                        count: "39 products",
                        items: [
                            {
                                name: "Dried Pineapple, 250 g",
                                price: "₺240",
                                image: "product-peskur-meyve",
                                href: "https://www.google.com"
                            },
                            {
                                name: "Dried Strawberries, 250 g",
                                price: "₺260",
                                image: "product-peskur-meyve",
                                href: "https://www.google.com"
                            },
                            {
                                name: "Dried Apple, 250 g",
                                price: "₺190",
                                image: "product-peskur-meyve",
                                href: "https://www.google.com"
                            },
                            {
                                name: "Dried Mango, 250 g",
                                price: "₺280",
                                image: "product-peskur-meyve",
                                href: "https://www.google.com"
                            }
                        ]
                    }
                },
                views: {
                    short: "11.6K",
                    full: "11,600"
                },
                post: "Welcome to Peşkur! Fruit dried slowly with nothing added — 39 kinds to choose from.\n\n#driedfruit #snacks #peşkur",
                postFrom: "tiktok"
            },
            {
                caption: "Chocolates, carefully chosen",
                video: "/media/peskur-4.mp4",
                cover: "peskur-4-poster",
                product: {
                    name: "Chocolate & Sweets",
                    category: {
                        name: "Delicatessen",
                        href: "https://www.google.com"
                    },
                    href: "https://www.google.com",
                    image: "product-peskur-cikolata",
                    about: "For your sweet tooth — dragées, pralines and gift boxes.",
                    images: [
                        "product-peskur-cikolata"
                    ],
                    list: {
                        count: "98 products",
                        items: [
                            {
                                name: "Chocolate Gift Box",
                                price: "₺650",
                                image: "product-peskur-cikolata",
                                href: "https://www.google.com"
                            },
                            {
                                name: "Hazelnut Dragées, 250 g",
                                price: "₺290",
                                image: "peskur-4-poster",
                                href: "https://www.google.com"
                            },
                            {
                                name: "Praline Box",
                                price: "₺480",
                                image: "product-peskur-cikolata",
                                href: "https://www.google.com"
                            },
                            {
                                name: "Dark Chocolate",
                                price: "₺220",
                                image: "peskur-4-poster",
                                href: "https://www.google.com"
                            }
                        ]
                    }
                },
                views: {
                    short: "4.1K",
                    full: "4,100"
                },
                post: "Chocolates, carefully chosen: dragées, pralines and gift boxes for every sweet tooth.\n\n#chocolate #gifts #peşkur",
                postFrom: "tiktok"
            }
        ]
    },
    {
        id: "sadopastirma",
        account: {
            name: "sadopastirma",
            avatar: "avatar-sadopastirma",
            profile: "https://www.instagram.com/sadopastirma/"
        },
        clips: [
            {
                caption: "Even the teleporting man is one of ours",
                video: "/media/kaleonu-1.mp4",
                cover: "kaleonu-1-poster",
                product: {
                    name: "Kayseri Pastırma, 250 g",
                    category: {
                        name: "Cured meats",
                        href: "https://www.google.com"
                    },
                    href: "https://www.google.com",
                    image: "kaleonu-photo",
                    price: "₺650",
                    about: "Kayseri pastırma, cured and coated in çemen the old way, sliced thin for the table.",
                    images: [
                        "kaleonu-photo",
                        "product-kaleonu-1",
                        "kaleonu-1-poster"
                    ]
                },
                views: {
                    short: "1.9K",
                    full: "1,900"
                },
                post: "Kayseri pastırma, cured and coated in çemen the old way, sliced thin for your table.\n\n#pastırma #kayseri #curedmeat",
                postFrom: "youtube"
            },
            {
                caption: "The sucuk is hanging — take your pick",
                video: "/media/kaleonu-2.mp4",
                cover: "kaleonu-2-poster",
                product: {
                    name: "Kayseri Sucuk, 500 g",
                    category: {
                        name: "Cured meats",
                        href: "https://www.google.com"
                    },
                    href: "https://www.google.com",
                    image: "product-kaleonu-2",
                    price: "₺480",
                    about: "Beef sucuk with garlic and red pepper, dried in the shop — for the pan at breakfast.",
                    images: [
                        "product-kaleonu-2",
                        "kaleonu-2-poster"
                    ]
                },
                views: {
                    short: "7.3K",
                    full: "7,300"
                },
                post: "The sucuk is hanging — take your pick. Beef, garlic and red pepper, dried right here in the shop.\n\n#sucuk #kayseri #breakfast",
                postFrom: "youtube"
            },
            {
                caption: "Careful when you cook this precious sucuk",
                video: "/media/kaleonu-3.mp4",
                cover: "kaleonu-3-poster",
                product: {
                    name: "Butcher's Sucuk, 500 g",
                    category: {
                        name: "Cured meats",
                        href: "https://www.google.com"
                    },
                    href: "https://www.google.com",
                    image: "product-kaleonu-3",
                    price: "₺520",
                    about: "The butcher's own sucuk, coarser and juicier — cook it slowly in its own fat.",
                    images: [
                        "product-kaleonu-3",
                        "kaleonu-3-poster"
                    ]
                },
                views: {
                    short: "3.5K",
                    full: "3,500"
                },
                post: "Our butcher's sucuk: coarser and juicier. Cook it slowly in its own fat — carefully!\n\n#sucuk #butcher #kayseri",
                postFrom: "youtube"
            }
        ]
    }
];

/*
 * The flow under them: the same clips, mixed, as reels by people who love
 * the shop. "original" is the reel on Instagram; here, its account.
 */
export type UgcReel = { video: string; cover: string; who: string; views: string; edge: "rose" | "sun" | "mint" | "lilac"; tilt: string };
const ugcClip = (clip: string, who: string, views: string, edge: UgcReel["edge"], tilt: string): UgcReel => ({
    video: `/media/${clip}.mp4`,
    cover: `${clip}-poster`,
    who,
    views,
    edge,
    tilt,
});
export const ugc: UgcReel[] = [
    ugcClip("enginar-1", "enginardunyasi", "124,091", "rose", "-1.2deg"),
    ugcClip("esarp-2", "nuverascarfs", "383,975", "lilac", "1.2deg"),
    ugcClip("elmaci-1", "elmacioglu", "156,868", "sun", "-0.7deg"),
    ugcClip("altin-1", "2aaltin", "156,666", "mint", "0.8deg"),
    ugcClip("peskur-1", "peskurkuruyemis", "129,963", "rose", "-1deg"),
    ugcClip("kaleonu-1", "sadopastirma", "1,647,714", "lilac", "0.6deg"),
    ugcClip("esarp-4", "nuverascarfs", "241,380", "mint", "-1.2deg"),
    ugcClip("elmaci-3", "elmacioglu", "98,412", "sun", "1.2deg"),
    ugcClip("altin-3", "2aaltin", "312,507", "rose", "-0.7deg"),
    ugcClip("peskur-3", "peskurkuruyemis", "187,224", "lilac", "0.8deg"),
];

export const PICTURES: Record<string, { widths: number[]; width: number; height: number }> = {
    "altin-1-poster": { widths: [160, 360, 540], width: 540, height: 960 },
    "altin-2-poster": { widths: [160, 360, 540], width: 540, height: 960 },
    "altin-3-poster": { widths: [160, 360, 540], width: 540, height: 960 },
    "altin-4-poster": { widths: [160, 360, 540], width: 540, height: 960 },
    "avatar-2aaltin": { widths: [80, 160], width: 240, height: 240 },
    "avatar-elmacioglu": { widths: [80, 150], width: 150, height: 150 },
    "avatar-enginardunyasi": { widths: [80, 160], width: 240, height: 240 },
    "avatar-nuverascarfs": { widths: [80, 160], width: 222, height: 222 },
    "avatar-peskurkuruyemis": { widths: [80, 160], width: 240, height: 240 },
    "avatar-sadopastirma": { widths: [80, 160], width: 240, height: 240 },
    "elmaci-1-poster": { widths: [160, 360, 540], width: 540, height: 960 },
    "elmaci-2-poster": { widths: [160, 360, 540], width: 540, height: 960 },
    "elmaci-3-poster": { widths: [160, 360, 540], width: 540, height: 960 },
    "elmaci-4-poster": { widths: [160, 360, 540], width: 540, height: 960 },
    "enginar-1-poster": { widths: [360, 540], width: 540, height: 960 },
    "enginar-2-poster": { widths: [360, 540], width: 540, height: 960 },
    "enginar-3-poster": { widths: [360, 540], width: 540, height: 960 },
    "esarp-1-poster": { widths: [160, 360, 540], width: 540, height: 960 },
    "esarp-2-poster": { widths: [160, 360, 540], width: 540, height: 960 },
    "esarp-3-poster": { widths: [160, 360, 540], width: 540, height: 960 },
    "esarp-4-poster": { widths: [160, 360, 540], width: 540, height: 960 },
    "esarp-5-poster": { widths: [160, 360, 540], width: 540, height: 960 },
    "kaleonu-1-poster": { widths: [160, 360, 540], width: 540, height: 960 },
    "kaleonu-2-poster": { widths: [160, 360, 540], width: 540, height: 960 },
    "kaleonu-3-poster": { widths: [160, 360, 540], width: 540, height: 960 },
    "kaleonu-photo": { widths: [160, 480, 600], width: 600, height: 600 },
    "peskur-1-poster": { widths: [360, 540], width: 540, height: 960 },
    "peskur-2-poster": { widths: [160, 360, 540], width: 540, height: 960 },
    "peskur-3-poster": { widths: [360, 540], width: 540, height: 960 },
    "peskur-4-poster": { widths: [160, 360, 540], width: 540, height: 960 },
    "peskur-kahve-100g-1": { widths: [160, 480, 667], width: 667, height: 1000 },
    "peskur-kahve-100g-3": { widths: [160, 480, 667], width: 667, height: 1000 },
    "photo-artichoke-1": { widths: [160, 480, 750], width: 750, height: 1000 },
    "photo-artichoke-2": { widths: [160, 480, 667], width: 667, height: 1000 },
    "photo-artichoke-3": { widths: [160, 480, 960], width: 1000, height: 667 },
    "photo-artichoke-4": { widths: [160, 480, 960], width: 1000, height: 878 },
    "photo-artichoke-5": { widths: [160, 480, 960], width: 1000, height: 651 },
    "photo-artichoke-6": { widths: [160, 480, 667], width: 667, height: 1000 },
    "photo-artichoke-7": { widths: [160, 480, 667], width: 667, height: 1000 },
    "photo-artichoke-8": { widths: [160, 480, 960], width: 1000, height: 665 },
    "photo-fig-1": { widths: [160, 480, 563], width: 563, height: 1000 },
    "photo-fig-2": { widths: [160, 480, 667], width: 667, height: 1000 },
    "photo-fig-3": { widths: [160, 480, 960], width: 1000, height: 667 },
    "photo-tomato-sauce-1": { widths: [160, 480, 960], width: 1000, height: 666 },
    "photo-tomato-sauce-2": { widths: [160, 480, 667], width: 667, height: 1000 },
    "photo-tomato-sauce-3": { widths: [160, 480, 960], width: 1000, height: 667 },
    "product-altin-1": { widths: [160, 480, 896], width: 896, height: 1195 },
    "product-altin-2": { widths: [160, 480, 960], width: 1086, height: 1449 },
    "product-altin-4": { widths: [160, 480, 960], width: 1122, height: 1402 },
    "product-domates-sosu": { widths: [160, 540], width: 540, height: 540 },
    "product-elmaci-1": { widths: [160, 480, 750], width: 750, height: 500 },
    "product-elmaci-2": { widths: [160, 480, 750], width: 750, height: 500 },
    "product-elmaci-3": { widths: [160, 480, 796], width: 796, height: 531 },
    "product-elmaci-4": { widths: [160, 480, 750], width: 750, height: 500 },
    "product-enginar": { widths: [160, 540], width: 540, height: 540 },
    "product-esarp-1": { widths: [160, 480, 960], width: 1080, height: 1440 },
    "product-esarp-2": { widths: [160, 480, 960], width: 1080, height: 1620 },
    "product-esarp-3": { widths: [160, 480, 960], width: 1080, height: 1440 },
    "product-esarp-4": { widths: [160, 480, 960], width: 1080, height: 1620 },
    "product-esarp-5": { widths: [160, 480, 848], width: 848, height: 1264 },
    "product-incir": { widths: [160, 480, 960], width: 1080, height: 1440 },
    "product-kaleonu-1": { widths: [160, 480, 600], width: 600, height: 600 },
    "product-kaleonu-2": { widths: [160, 480, 700], width: 700, height: 700 },
    "product-kaleonu-3": { widths: [160, 480, 650], width: 650, height: 650 },
    "product-peskur-cikolata": { widths: [160, 480, 667], width: 667, height: 1000 },
    "product-peskur-kahve": { widths: [160, 480, 667], width: 667, height: 1000 },
    "product-peskur-meyve": { widths: [160, 480, 667], width: 667, height: 1000 },
    "product-peskur-tahin": { widths: [160, 480, 667], width: 667, height: 1000 },
};

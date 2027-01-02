"use strict";

const visualCases = [
  {
    id: "product",
    name: "Product advertisement",
    title: "Still Arc cold-brew advertisement",
    description: "A fictional cold-brew brand concept",
    prompt: "I’m building a design portfolio and need a cold-brew coffee advertisement for a fictional brand called STILL ARC. Show a clear bottle of dark coffee concentrate and make the brand and product category easy to recognize. Label it as a fictional brand concept."
  },
  {
    id: "seasonal",
    name: "Seasonal poster",
    title: "Pumpkin Days",
    description: "An autumn harvest poster for a community garden",
    prompt: "I’d like a seasonal poster celebrating our community garden’s autumn pumpkin harvest. Show a ripe pumpkin with its vine, leaves, and tendrils, and use the title “Pumpkin Days.” Add a short welcoming message for visitors, without turning it into a dated event announcement."
  },
  {
    id: "menu",
    name: "Café menu",
    title: "Japanese tea and desserts",
    description: "A café portfolio study",
    prompt: "Make a Japanese tea-and-dessert menu study: matcha latte, hojicha latte, iced matcha and iced hojicha ¥620 each; cold-brew green tea and cold-brew hojicha ¥550 each. Desserts: hojicha roll cake, matcha cheesecake and matcha chocolate cake ¥770 each; matcha mochi parfait ¥1,250. It's for my café design portfolio, not a live offer."
  },
  {
    id: "ceramics",
    name: "Ceramics presentation",
    title: "Mo Jing ceramics studio",
    description: "Opening slides from the reference and output decks",
    prompt: "Make one opening PowerPoint slide for Mo Jing, a contemporary ceramics studio. It introduces ceramic incense vessels and quiet moments at home to visitors at a craft fair, with a calm, welcoming feel."
  }
];

const visualViews = [
  { id: "reference", label: "Style reference" },
  { id: "unconditioned", label: "GPT Image", caption: "Prompt only" },
  { id: "astra", label: "GPT-6 Astra", caption: "Programmatic design", pptx: true },
  { id: "editable", label: "DesignX (Ours)", caption: "Editable reconstruction", pptx: true, featured: true }
];

const decompositionCases = [
  { id: "decomp-1", name: "Math study sheet" },
  { id: "decomp-6", name: "Rainforest infographic" },
  { id: "decomp-4", name: "Iced-latte poster" }
];

const decompositionViews = [
  { id: "reference", label: "Input raster" },
  { id: "astra", label: "GPT-6 Astra", pptx: true },
  { id: "qwen", label: "Qwen-Image-Layered", pptx: true },
  { id: "magiclayer", label: "MagicLayer", pptx: true },
  { id: "designx", label: "DesignX (Ours)", pptx: true, featured: true }
];

const svgCases = [
  { id: "svg-computer", name: "Computer icon" },
  { id: "svg-puppy", name: "Puppy" },
  { id: "svg-clown", name: "Clown with a ball" }
];

const svgViews = [
  { id: "starvector", label: "StarVector" },
  { id: "omnisvg", label: "OmniSVG" },
  { id: "internsvg", label: "InternSVG" },
  { id: "designx", label: "DesignX (Ours)", featured: true }
];

const powerPointRelease = "https://github.com/Zj-BinXia/designx-project-page/releases/download/powerpoint-examples/";
const latestPowerPointRelease = "https://github.com/Zj-BinXia/designx-project-page/releases/download/latest-cases/";
/* Embedded manifest fallback keeps the gallery available when index.html is opened with file://. */
const latestCasesManifestFallback = {"generated":"2026-12-30","delivery":"all-repaired-20261230","totalCases":39,"totalPages":231,"cases":[{"id":"01","title":"11000 Meters Below","category":"deck","categoryLabel":"Decks","pageCount":18,"cover":"assets/latest-cases/pages/01_1.jpg","pages":["assets/latest-cases/pages/01_1.jpg","assets/latest-cases/pages/01_2.jpg","assets/latest-cases/pages/01_3.jpg","assets/latest-cases/pages/01_4.jpg","assets/latest-cases/pages/01_5.jpg","assets/latest-cases/pages/01_6.jpg","assets/latest-cases/pages/01_7.jpg","assets/latest-cases/pages/01_8.jpg","assets/latest-cases/pages/01_9.jpg","assets/latest-cases/pages/01_10.jpg","assets/latest-cases/pages/01_11.jpg","assets/latest-cases/pages/01_12.jpg","assets/latest-cases/pages/01_13.jpg","assets/latest-cases/pages/01_14.jpg","assets/latest-cases/pages/01_15.jpg","assets/latest-cases/pages/01_16.jpg","assets/latest-cases/pages/01_17.jpg","assets/latest-cases/pages/01_18.jpg"],"sha256":"587d2d0ed85aeeccfdb6f7143a0cb804024683a398b92ec93f52aadec4a37a64","fixed":"p3 编号拉正","source":"01-多页课件\\11000 Meters Below.pptx"},{"id":"02","title":"AI History","category":"deck","categoryLabel":"Decks","pageCount":9,"cover":"assets/latest-cases/pages/02_1.jpg","pages":["assets/latest-cases/pages/02_1.jpg","assets/latest-cases/pages/02_2.jpg","assets/latest-cases/pages/02_3.jpg","assets/latest-cases/pages/02_4.jpg","assets/latest-cases/pages/02_5.jpg","assets/latest-cases/pages/02_6.jpg","assets/latest-cases/pages/02_7.jpg","assets/latest-cases/pages/02_8.jpg","assets/latest-cases/pages/02_9.jpg"],"sha256":"6a0d4c5766bb800978bcb1e703bc1b48bb45879767e7ac9704872f0de7528441","fixed":"p3 蓝线左移","source":"01-多页课件\\AI History.pptx"},{"id":"03","title":"Christmas in China","category":"deck","categoryLabel":"Decks","pageCount":7,"cover":"assets/latest-cases/pages/03_1.jpg","pages":["assets/latest-cases/pages/03_1.jpg","assets/latest-cases/pages/03_2.jpg","assets/latest-cases/pages/03_3.jpg","assets/latest-cases/pages/03_4.jpg","assets/latest-cases/pages/03_5.jpg","assets/latest-cases/pages/03_6.jpg","assets/latest-cases/pages/03_7.jpg"],"sha256":"9f5a4e312a73ed9c3924583f5e2eb608feac3e436137c1bfba13214752495caf","fixed":"","source":"01-多页课件\\Christmas in China.pptx"},{"id":"04","title":"How Global Supply Chains Work","category":"deck","categoryLabel":"Decks","pageCount":6,"cover":"assets/latest-cases/pages/04_1.jpg","pages":["assets/latest-cases/pages/04_1.jpg","assets/latest-cases/pages/04_2.jpg","assets/latest-cases/pages/04_3.jpg","assets/latest-cases/pages/04_4.jpg","assets/latest-cases/pages/04_5.jpg","assets/latest-cases/pages/04_6.jpg"],"sha256":"a544d19d66311d7f17c121a1ce4fc2339c9a8d36fba33ccf3899af4499feaa90","fixed":"","source":"03-供应链动画和视频\\How Global Supply Chains Work.pptx"},{"id":"05","title":"How Microchips Are Made","category":"deck","categoryLabel":"Decks","pageCount":22,"cover":"assets/latest-cases/pages/05_1.jpg","pages":["assets/latest-cases/pages/05_1.jpg","assets/latest-cases/pages/05_2.jpg","assets/latest-cases/pages/05_3.jpg","assets/latest-cases/pages/05_4.jpg","assets/latest-cases/pages/05_5.jpg","assets/latest-cases/pages/05_6.jpg","assets/latest-cases/pages/05_7.jpg","assets/latest-cases/pages/05_8.jpg","assets/latest-cases/pages/05_9.jpg","assets/latest-cases/pages/05_10.jpg","assets/latest-cases/pages/05_11.jpg","assets/latest-cases/pages/05_12.jpg","assets/latest-cases/pages/05_13.jpg","assets/latest-cases/pages/05_14.jpg","assets/latest-cases/pages/05_15.jpg","assets/latest-cases/pages/05_16.jpg","assets/latest-cases/pages/05_17.jpg","assets/latest-cases/pages/05_18.jpg","assets/latest-cases/pages/05_19.jpg","assets/latest-cases/pages/05_20.jpg","assets/latest-cases/pages/05_21.jpg","assets/latest-cases/pages/05_22.jpg"],"sha256":"b6de319ddcbb5ce993dd0d3b9d7d069b70113b49cd0ccc0740f8905e0d6630d1","fixed":"p6/p20 引线颜色","source":"01-多页课件\\How Microchips Are Made.pptx"},{"id":"06","title":"Interstellar Migration Plan 2077","category":"deck","categoryLabel":"Decks","pageCount":15,"cover":"assets/latest-cases/pages/06_1.jpg","pages":["assets/latest-cases/pages/06_1.jpg","assets/latest-cases/pages/06_2.jpg","assets/latest-cases/pages/06_3.jpg","assets/latest-cases/pages/06_4.jpg","assets/latest-cases/pages/06_5.jpg","assets/latest-cases/pages/06_6.jpg","assets/latest-cases/pages/06_7.jpg","assets/latest-cases/pages/06_8.jpg","assets/latest-cases/pages/06_9.jpg","assets/latest-cases/pages/06_10.jpg","assets/latest-cases/pages/06_11.jpg","assets/latest-cases/pages/06_12.jpg","assets/latest-cases/pages/06_13.jpg","assets/latest-cases/pages/06_14.jpg","assets/latest-cases/pages/06_15.jpg"],"sha256":"316bf1b1875b0f0abbb4cd7b7267a4b9929f6c87a1b9f9b033ecbeb7d3c882a0","fixed":"","source":"01-多页课件\\Interstellar Migration Plan 2077.pptx"},{"id":"07","title":"One Nearside","category":"deck","categoryLabel":"Decks","pageCount":13,"cover":"assets/latest-cases/pages/07_1.jpg","pages":["assets/latest-cases/pages/07_1.jpg","assets/latest-cases/pages/07_2.jpg","assets/latest-cases/pages/07_3.jpg","assets/latest-cases/pages/07_4.jpg","assets/latest-cases/pages/07_5.jpg","assets/latest-cases/pages/07_6.jpg","assets/latest-cases/pages/07_7.jpg","assets/latest-cases/pages/07_8.jpg","assets/latest-cases/pages/07_9.jpg","assets/latest-cases/pages/07_10.jpg","assets/latest-cases/pages/07_11.jpg","assets/latest-cases/pages/07_12.jpg","assets/latest-cases/pages/07_13.jpg"],"sha256":"8f8bdee180a87b2d4d9806e1f7b08ebd99c9c5733403c0b3a5c33feeb213f163","fixed":"p4 时间线节点","source":"01-多页课件\\One Nearside.pptx"},{"id":"08","title":"Speed Awakens - Gallery","category":"deck","categoryLabel":"Decks","pageCount":13,"cover":"assets/latest-cases/pages/08_1.jpg","pages":["assets/latest-cases/pages/08_1.jpg","assets/latest-cases/pages/08_2.jpg","assets/latest-cases/pages/08_3.jpg","assets/latest-cases/pages/08_4.jpg","assets/latest-cases/pages/08_5.jpg","assets/latest-cases/pages/08_6.jpg","assets/latest-cases/pages/08_7.jpg","assets/latest-cases/pages/08_8.jpg","assets/latest-cases/pages/08_9.jpg","assets/latest-cases/pages/08_10.jpg","assets/latest-cases/pages/08_11.jpg","assets/latest-cases/pages/08_12.jpg","assets/latest-cases/pages/08_13.jpg"],"sha256":"f0db81de48876d9928d71128cdf100cb28e284680c1e9c4d11b092bf8edcb6dd","fixed":"","source":"01-多页课件\\Speed Awakens - Gallery.pptx"},{"id":"09","title":"Speed Awakens","category":"deck","categoryLabel":"Decks","pageCount":13,"cover":"assets/latest-cases/pages/09_1.jpg","pages":["assets/latest-cases/pages/09_1.jpg","assets/latest-cases/pages/09_2.jpg","assets/latest-cases/pages/09_3.jpg","assets/latest-cases/pages/09_4.jpg","assets/latest-cases/pages/09_5.jpg","assets/latest-cases/pages/09_6.jpg","assets/latest-cases/pages/09_7.jpg","assets/latest-cases/pages/09_8.jpg","assets/latest-cases/pages/09_9.jpg","assets/latest-cases/pages/09_10.jpg","assets/latest-cases/pages/09_11.jpg","assets/latest-cases/pages/09_12.jpg","assets/latest-cases/pages/09_13.jpg"],"sha256":"5c833d60c0448e9a7b17735e14444a819871a57350f98cffb634376a7fd23166","fixed":"p2 删除横线","source":"01-多页课件\\Speed Awakens.pptx"},{"id":"10","title":"The Global Journey of a Coffee Bean","category":"deck","categoryLabel":"Decks","pageCount":13,"cover":"assets/latest-cases/pages/10_1.jpg","pages":["assets/latest-cases/pages/10_1.jpg","assets/latest-cases/pages/10_2.jpg","assets/latest-cases/pages/10_3.jpg","assets/latest-cases/pages/10_4.jpg","assets/latest-cases/pages/10_5.jpg","assets/latest-cases/pages/10_6.jpg","assets/latest-cases/pages/10_7.jpg","assets/latest-cases/pages/10_8.jpg","assets/latest-cases/pages/10_9.jpg","assets/latest-cases/pages/10_10.jpg","assets/latest-cases/pages/10_11.jpg","assets/latest-cases/pages/10_12.jpg","assets/latest-cases/pages/10_13.jpg"],"sha256":"f5acc7bf73dafb751700508c05711d0df5dc32e131176d9d47b54d853d4c3bce","fixed":"p13 地名改大写","source":"01-多页课件\\The Global Journey of a Coffee Bean.pptx"},{"id":"11","title":"The Human Augmentation Project","category":"deck","categoryLabel":"Decks","pageCount":15,"cover":"assets/latest-cases/pages/11_1.jpg","pages":["assets/latest-cases/pages/11_1.jpg","assets/latest-cases/pages/11_2.jpg","assets/latest-cases/pages/11_3.jpg","assets/latest-cases/pages/11_4.jpg","assets/latest-cases/pages/11_5.jpg","assets/latest-cases/pages/11_6.jpg","assets/latest-cases/pages/11_7.jpg","assets/latest-cases/pages/11_8.jpg","assets/latest-cases/pages/11_9.jpg","assets/latest-cases/pages/11_10.jpg","assets/latest-cases/pages/11_11.jpg","assets/latest-cases/pages/11_12.jpg","assets/latest-cases/pages/11_13.jpg","assets/latest-cases/pages/11_14.jpg","assets/latest-cases/pages/11_15.jpg"],"sha256":"713122c999667ec80b30529fbd48c3e920eb5ec365e094d6a32a4c6d75130c67","fixed":"p4/p5/p8 圆环和压线","source":"01-多页课件\\The Human Augmentation Project.pptx"},{"id":"12","title":"The Scale of the Universe","category":"deck","categoryLabel":"Decks","pageCount":13,"cover":"assets/latest-cases/pages/12_1.jpg","pages":["assets/latest-cases/pages/12_1.jpg","assets/latest-cases/pages/12_2.jpg","assets/latest-cases/pages/12_3.jpg","assets/latest-cases/pages/12_4.jpg","assets/latest-cases/pages/12_5.jpg","assets/latest-cases/pages/12_6.jpg","assets/latest-cases/pages/12_7.jpg","assets/latest-cases/pages/12_8.jpg","assets/latest-cases/pages/12_9.jpg","assets/latest-cases/pages/12_10.jpg","assets/latest-cases/pages/12_11.jpg","assets/latest-cases/pages/12_12.jpg","assets/latest-cases/pages/12_13.jpg"],"sha256":"9ddfdca13f912ab0e4de1a2bc8053e4be5c52fb289352177433fd3bf2ed46ab6","fixed":"","source":"01-多页课件\\The Scale of the Universe.pptx"},{"id":"13","title":"The World of Pokémon","category":"deck","categoryLabel":"Decks","pageCount":8,"cover":"assets/latest-cases/pages/13_1.jpg","pages":["assets/latest-cases/pages/13_1.jpg","assets/latest-cases/pages/13_2.jpg","assets/latest-cases/pages/13_3.jpg","assets/latest-cases/pages/13_4.jpg","assets/latest-cases/pages/13_5.jpg","assets/latest-cases/pages/13_6.jpg","assets/latest-cases/pages/13_7.jpg","assets/latest-cases/pages/13_8.jpg"],"sha256":"d87c2d6819125dfa27dbab7eb12581b52c4892719443af63780f32589322911a","fixed":"","source":"01-多页课件\\The World of Pokémon.pptx"},{"id":"14","title":"四次工业革命","category":"deck","categoryLabel":"Decks","pageCount":20,"cover":"assets/latest-cases/pages/14_1.jpg","pages":["assets/latest-cases/pages/14_1.jpg","assets/latest-cases/pages/14_2.jpg","assets/latest-cases/pages/14_3.jpg","assets/latest-cases/pages/14_4.jpg","assets/latest-cases/pages/14_5.jpg","assets/latest-cases/pages/14_6.jpg","assets/latest-cases/pages/14_7.jpg","assets/latest-cases/pages/14_8.jpg","assets/latest-cases/pages/14_9.jpg","assets/latest-cases/pages/14_10.jpg","assets/latest-cases/pages/14_11.jpg","assets/latest-cases/pages/14_12.jpg","assets/latest-cases/pages/14_13.jpg","assets/latest-cases/pages/14_14.jpg","assets/latest-cases/pages/14_15.jpg","assets/latest-cases/pages/14_16.jpg","assets/latest-cases/pages/14_17.jpg","assets/latest-cases/pages/14_18.jpg","assets/latest-cases/pages/14_19.jpg","assets/latest-cases/pages/14_20.jpg"],"sha256":"3dbd7ec465763ce3e67c9a58e1670c44ace56a1947fdd0b26eb12ff41e2b635b","fixed":"","source":"01-多页课件\\四次工业革命.pptx"},{"id":"15","title":"火影忍者·第七班集结","category":"deck","categoryLabel":"Decks","pageCount":8,"cover":"assets/latest-cases/pages/15_1.jpg","pages":["assets/latest-cases/pages/15_1.jpg","assets/latest-cases/pages/15_2.jpg","assets/latest-cases/pages/15_3.jpg","assets/latest-cases/pages/15_4.jpg","assets/latest-cases/pages/15_5.jpg","assets/latest-cases/pages/15_6.jpg","assets/latest-cases/pages/15_7.jpg","assets/latest-cases/pages/15_8.jpg"],"sha256":"650c5b5a5cc613b12463acfa65153344a0c9bc652672234d507676755005dece","fixed":"","source":"01-多页课件\\火影忍者·第七班集结.pptx"},{"id":"16","title":"走进宝可梦世界","category":"deck","categoryLabel":"Decks","pageCount":6,"cover":"assets/latest-cases/pages/16_1.jpg","pages":["assets/latest-cases/pages/16_1.jpg","assets/latest-cases/pages/16_2.jpg","assets/latest-cases/pages/16_3.jpg","assets/latest-cases/pages/16_4.jpg","assets/latest-cases/pages/16_5.jpg","assets/latest-cases/pages/16_6.jpg"],"sha256":"ef4b1a4cb232a139d0d7ea5034806f6b64731bca1df0caa4774f0f26b673e782","fixed":"p4 时间线节点","source":"01-多页课件\\走进宝可梦世界.pptx"},{"id":"17","title":"2049 - The Human Exodus","category":"poster","categoryLabel":"Posters and detail pages","pageCount":1,"cover":"assets/latest-cases/pages/17_1.jpg","pages":["assets/latest-cases/pages/17_1.jpg"],"sha256":"8d3edf7567cbf8e7b07fa07e0ee59c466f63813980b80c3d1d2411984f23e58d","fixed":"","source":"02-海报与详情页\\2049 - The Human Exodus.pptx"},{"id":"18","title":"An Ocean One Centimetre Deep","category":"poster","categoryLabel":"Posters and detail pages","pageCount":1,"cover":"assets/latest-cases/pages/18_1.jpg","pages":["assets/latest-cases/pages/18_1.jpg"],"sha256":"4b90da994337c3c01047353c0ca20dbf3d86bbe79dc74a38458570b8823bec05","fixed":"","source":"02-海报与详情页\\An Ocean One Centimetre Deep.pptx"},{"id":"19","title":"Day 8 Mart","category":"poster","categoryLabel":"Posters and detail pages","pageCount":1,"cover":"assets/latest-cases/pages/19_1.jpg","pages":["assets/latest-cases/pages/19_1.jpg"],"sha256":"28e20be4c2fa280f3f33a543d1d6ad4b138ead19199ff0f39408a6bb6118be72","fixed":"","source":"02-海报与详情页\\Day 8 Mart.pptx"},{"id":"20","title":"FROSTIDE - Alpine Shell","category":"poster","categoryLabel":"Posters and detail pages","pageCount":1,"cover":"assets/latest-cases/pages/20_1.jpg","pages":["assets/latest-cases/pages/20_1.jpg"],"sha256":"920dba5091fa1d00796c580c19b244df0dbf372569c75d98f766fec5f4712a2c","fixed":"","source":"02-海报与详情页\\FROSTIDE - Alpine Shell.pptx"},{"id":"21","title":"LUMORA","category":"poster","categoryLabel":"Posters and detail pages","pageCount":1,"cover":"assets/latest-cases/pages/21_1.jpg","pages":["assets/latest-cases/pages/21_1.jpg"],"sha256":"80d59a635d1e70fd98004879e77aaae771e56665fb7265d9bac154e4b12e8a6b","fixed":"","source":"02-海报与详情页\\LUMORA.pptx"},{"id":"22","title":"Mist Island Lab - Cedarwood Body Wash","category":"poster","categoryLabel":"Posters and detail pages","pageCount":1,"cover":"assets/latest-cases/pages/22_1.jpg","pages":["assets/latest-cases/pages/22_1.jpg"],"sha256":"e476ea616439fe888bd603ef118d3b6598b36ab5eb85e9f0d450b74cee1e84e5","fixed":"","source":"02-海报与详情页\\Mist Island Lab - Cedarwood Body Wash.pptx"},{"id":"23","title":"NIVORA","category":"poster","categoryLabel":"Posters and detail pages","pageCount":1,"cover":"assets/latest-cases/pages/23_1.jpg","pages":["assets/latest-cases/pages/23_1.jpg"],"sha256":"5555569b556c6d0ec6462d2b83d655d918f250f5aab533f12fde4e275440f922","fixed":"","source":"02-海报与详情页\\NIVORA.pptx"},{"id":"24","title":"Plants Have Something to Say","category":"poster","categoryLabel":"Posters and detail pages","pageCount":1,"cover":"assets/latest-cases/pages/24_1.jpg","pages":["assets/latest-cases/pages/24_1.jpg"],"sha256":"77b32ec77db1c80f8d2dff879b116dc8b27b444f778edb83db783d097122aa94","fixed":"","source":"02-海报与详情页\\Plants Have Something to Say.pptx"},{"id":"25","title":"Project Zero-G","category":"poster","categoryLabel":"Posters and detail pages","pageCount":1,"cover":"assets/latest-cases/pages/25_1.jpg","pages":["assets/latest-cases/pages/25_1.jpg"],"sha256":"b6b942e3a25e30ae0201b715699218c172ef9a458d681cd759668a547abe2e1b","fixed":"","source":"02-海报与详情页\\Project Zero-G.pptx"},{"id":"26","title":"Sugar Cube Planet","category":"poster","categoryLabel":"Posters and detail pages","pageCount":1,"cover":"assets/latest-cases/pages/26_1.jpg","pages":["assets/latest-cases/pages/26_1.jpg"],"sha256":"bfae675a36a34d8894c151af569df018120180e7436a41ea7cd54a47c776cebe","fixed":"","source":"02-海报与详情页\\Sugar Cube Planet.pptx"},{"id":"27","title":"The Mountain Spirit Walks by Night","category":"poster","categoryLabel":"Posters and detail pages","pageCount":1,"cover":"assets/latest-cases/pages/27_1.jpg","pages":["assets/latest-cases/pages/27_1.jpg"],"sha256":"6f1f1b6ae3ddbea26e0b944923d0bafd15ea3318cf52d49411ded38aed2062d0","fixed":"","source":"02-海报与详情页\\The Mountain Spirit Walks by Night.pptx"},{"id":"28","title":"WILDORDER","category":"poster","categoryLabel":"Posters and detail pages","pageCount":1,"cover":"assets/latest-cases/pages/28_1.jpg","pages":["assets/latest-cases/pages/28_1.jpg"],"sha256":"26bf6d2e48acdeb5fa3f28a56f4b327261bf191503b9d8307d111943f0d993d7","fixed":"","source":"02-海报与详情页\\WILDORDER.pptx"},{"id":"29","title":"How Global Supply Chains Work","category":"video","categoryLabel":"Animation and video","pageCount":6,"cover":"assets/latest-cases/pages/29_1.jpg","pages":["assets/latest-cases/pages/29_1.jpg","assets/latest-cases/pages/29_2.jpg","assets/latest-cases/pages/29_3.jpg","assets/latest-cases/pages/29_4.jpg","assets/latest-cases/pages/29_5.jpg","assets/latest-cases/pages/29_6.jpg"],"sha256":"a544d19d66311d7f17c121a1ce4fc2339c9a8d36fba33ccf3899af4499feaa90","fixed":"","source":"03-供应链动画和视频\\How Global Supply Chains Work.pptx"},{"id":"30","title":"Baizhou-Resume-Editable","category":"sample","categoryLabel":"Other editable samples","sampleType":"resume","pageCount":1,"cover":"assets/latest-cases/pages/30_1.jpg","pages":["assets/latest-cases/pages/30_1.jpg"],"sha256":"c51c92bedad20180f82836ccdf01e00d9f68efda8a30f3cceaeeee5cfe940d35","fixed":"","source":"04-今日其他样例\\Baizhou-Resume-Editable.pptx"},{"id":"31","title":"Cocktail-Forecast-Editable","category":"sample","categoryLabel":"Other editable samples","sampleType":"menu","pageCount":1,"cover":"assets/latest-cases/pages/31_1.jpg","pages":["assets/latest-cases/pages/31_1.jpg"],"sha256":"36493eca0083f73e1fa71e18a70ab7f8e7054344385f04b2d59ba6a9b6e05d59","fixed":"","source":"04-今日其他样例\\Cocktail-Forecast-Editable.pptx"},{"id":"32","title":"Garden-in-Half-Bloom-Editable","category":"sample","categoryLabel":"Other editable samples","sampleType":"menu","pageCount":1,"cover":"assets/latest-cases/pages/32_1.jpg","pages":["assets/latest-cases/pages/32_1.jpg"],"sha256":"fccddd913027c67cc0de0661d381a254b530a03393b1439655f0b13a98e8b416","fixed":"","source":"04-今日其他样例\\Garden-in-Half-Bloom-Editable.pptx"},{"id":"33","title":"Lunar-Canteen-Editable","category":"sample","categoryLabel":"Other editable samples","sampleType":"menu","pageCount":1,"cover":"assets/latest-cases/pages/33_1.jpg","pages":["assets/latest-cases/pages/33_1.jpg"],"sha256":"080f80234c0b0ecab58ac8e09e3321f7625716f30655383f6eae6f2b5d92f63d","fixed":"","source":"04-今日其他样例\\Lunar-Canteen-Editable.pptx"},{"id":"34","title":"MORPH-LAB-Editable","category":"sample","categoryLabel":"Other editable samples","sampleType":"business-card","pageCount":2,"cover":"assets/latest-cases/pages/34_1.jpg","pages":["assets/latest-cases/pages/34_1.jpg","assets/latest-cases/pages/34_2.jpg"],"sha256":"3a8f9326d8709de91e905fb691a464b5cf9ef13eb09dd0cc37cdbe562d5dd57e","fixed":"","source":"04-今日其他样例\\MORPH-LAB-Editable.pptx"},{"id":"35","title":"Odd-Orbit-Editable","category":"sample","categoryLabel":"Other editable samples","sampleType":"packaging","pageCount":1,"cover":"assets/latest-cases/pages/35_1.jpg","pages":["assets/latest-cases/pages/35_1.jpg"],"sha256":"157b4f69286ef1fed76a127777646f85dfaca2e2152ffe3b6208348d1fc805e1","fixed":"","source":"04-今日其他样例\\Odd-Orbit-Editable.pptx"},{"id":"36","title":"Recipe-No-37-Editable","category":"sample","categoryLabel":"Other editable samples","sampleType":"packaging","pageCount":1,"cover":"assets/latest-cases/pages/36_1.jpg","pages":["assets/latest-cases/pages/36_1.jpg"],"sha256":"9658b97777201bd623683eed447d1d7c58817c5bc6e8ede579b56c18b5f52685","fixed":"","source":"04-今日其他样例\\Recipe-No-37-Editable.pptx"},{"id":"37","title":"Xingye-He-Level-Designer-Sample-Editable","category":"sample","categoryLabel":"Other editable samples","sampleType":"resume","pageCount":1,"cover":"assets/latest-cases/pages/37_1.jpg","pages":["assets/latest-cases/pages/37_1.jpg"],"sha256":"8905f86be6aea890a2a297f0c6b98f545a7414ecc2055526f82eda6c51d097a5","fixed":"","source":"04-今日其他样例\\Xingye-He-Level-Designer-Sample-Editable.pptx"},{"id":"38","title":"Zhiye-Shen-Editable","category":"sample","categoryLabel":"Other editable samples","sampleType":"resume","pageCount":2,"cover":"assets/latest-cases/pages/38_1.jpg","pages":["assets/latest-cases/pages/38_1.jpg","assets/latest-cases/pages/38_2.jpg"],"sha256":"bc964f19253dcb053d07ceb5763fe822fd70670325c9ff00278c7b19270341c0","fixed":"","source":"04-今日其他样例\\Zhiye-Shen-Editable.pptx"},{"id":"39","title":"山月入杯-英文茶礼盒-可编辑图层","category":"sample","categoryLabel":"Other editable samples","sampleType":"packaging","pageCount":3,"cover":"assets/latest-cases/pages/39_1.jpg","pages":["assets/latest-cases/pages/39_1.jpg","assets/latest-cases/pages/39_2.jpg","assets/latest-cases/pages/39_3.jpg"],"sha256":"61af515598e0790f0e3941e1f28c7dbb40994ee4b5a74a09397396d3aa741074","fixed":"","source":"04-今日其他样例\\山月入杯-英文茶礼盒-可编辑图层.pptx"}],"video":{"title":"Last Train","label":"Code-to-video example","video":"https://github.com/Zj-BinXia/designx-project-page/releases/download/latest-cases/code2video-last-train.mp4","pptx":"https://github.com/Zj-BinXia/designx-project-page/releases/download/latest-cases/code2video-last-train.pptx","poster":"assets/latest-cases/code/last-train-cover.jpg","description":"Rendered MP4, editable PPTX, and a code-to-video storyboard example."},"codeProjects":[{"id":"tideglass","title":"Tideglass Canvas","duration":"16s review frame","cover":"assets/latest-cases/code/tideglass-16s.jpg","mobile":"assets/latest-cases/code/tideglass-mobile-16s.jpg","source":"assets/latest-cases/code/tideglass-source.zip","description":"Editable Canvas2D and Web Audio motion study."},{"id":"bezier","title":"Bézier SVG explainer","duration":"21s review frame","cover":"assets/latest-cases/code/bezier-21s.jpg","mobile":"assets/latest-cases/code/bezier-mobile-21s.jpg","source":"assets/latest-cases/code/bezier-source.zip","description":"Editable SVG and CSS motion study."}]};
const homepageFeaturedVideoId = "anc-12";
const codeVideoPromptDescriptions = {
  "last-train": "a cinematic story about editing a train-chase scene and screen-direction rhythm",
  "ai-future-society": "how artificial intelligence may shape society and everyday life",
  "anc-12": "how active noise cancellation uses microphones and inverse sound waves",
  "basketball-rules": "the core rules, positions, and flow of a basketball game",
  "blue-white-porcelain": "the history, craft, and visual language of blue-and-white porcelain",
  "chang-an": "a visual introduction to ChangAn and its cultural story",
  "football-rules": "the core rules, positions, and flow of a football game",
  "multimodal-llm": "how text, images, audio, and video work together in multimodal AI",
  "okr": "what objectives and key results are and how teams use them",
  "lifetime": "a reflective explainer about how a human lifetime is spent across time and milestones"
};
const deckPromptDescriptions = {
  "01": "a deep-sea expedition into the Mariana Trench",
  "02": "a timeline of major milestones in artificial intelligence",
  "03": "how Christmas is celebrated in China",
  "04": "how a pair of sneakers moves through factories, shipping, and inventory",
  "05": "how semiconductor wafers become finished microchips",
  "06": "a speculative plan for human migration across space by 2077",
  "07": "a visual concept presentation centered on a near-future world",
  "08": "a cinematic gallery about speed, motion, and acceleration",
  "09": "a cinematic story about speed, motion, and acceleration",
  "10": "the global journey of a coffee bean from farm to cup",
  "11": "the future of technology-enhanced human capabilities",
  "12": "a visual journey across the scales of the universe",
  "13": "an introduction to the world, characters, and evolution of Pokémon",
  "14": "an overview of the four industrial revolutions",
  "15": "an introduction to Team 7 and their story in Naruto",
  "16": "an introduction to the world, characters, and evolution of Pokémon",
  "17": "a science-fiction story about humanity leaving Earth in 2049",
  "18": "an ocean-themed concept poster built around depth and perspective",
  "19": "a playful Martian day poster with a bold space-travel identity",
  "20": "a winter alpine shell product detail page for a cold-weather outdoor brand",
  "21": "a luminous product detail page built around glow, color, and product identity",
  "22": "a cedarwood body wash product detail page with a misty island mood",
  "23": "a premium beauty product detail page with a clean visual language",
  "24": "an editorial poster about plant communication and hidden signals",
  "25": "a zero-gravity science-fiction poster about space and weightlessness",
  "26": "a whimsical miniature planet product detail page built around sweet planetary imagery",
  "27": "a night-time mountain folklore poster with a mysterious spirit",
  "28": "a bold outdoor product detail page about wild energy and visual contrast",
  "29": "how sneakers move through factories, shipping, and inventory",
  "30": "an editable resume and portfolio for Baizhou",
  "31": "a cocktail menu presenting drinks and tasting details",
  "32": "a botanical menu about a garden in bloom",
  "33": "a lunar-themed food menu set in a canteen on the moon",
  "34": "a modern business card identity for a creative studio",
  "35": "a playful packaging concept with an offbeat orbital theme",
  "36": "a recipe-led packaging design with a crafted editorial feel",
  "37": "an editable resume and portfolio for a level designer",
  "38": "an editable resume and portfolio for Zhiye Shen",
  "39": "an English tea gift-box packaging concept with layered editable artwork"
};
const extraCodeVideoProjects = [
  ["last-train", "Last Train"],
  ["ai-future-society", "How AI Could Shape Our Future"],
  ["anc-12", "How Noise-Cancelling Headphones Work"],
  ["basketball-rules", "Basketball Rules Explained"],
  ["blue-white-porcelain", "Blue and White Porcelain"],
  ["chang-an", "ChangAn"],
  ["football-rules", "Football Rules"],
  ["multimodal-llm", "Multimodal AI"],
  ["okr", "What Is an OKR?"],
  ["lifetime", "Where Does a Lifetime Go?"]
].map(([id, title]) => ({
  id,
  title,
  duration: "Rendered MP4 · Editable PPTX",
  cover: `assets/latest-cases/code/${id}-cover.jpg`,
  video: latestPowerPointRelease + `code2video-${id}.mp4`,
  pptx: latestPowerPointRelease + `code2video-${id}.pptx`,
  description: "Code-to-video example with a rendered animation and editable PowerPoint source.",
  promptDescription: codeVideoPromptDescriptions[id]
}));

const codeVideoCodexEntries = extraCodeVideoProjects.map((project) => ({
  id: "code2video-" + project.id,
  title: project.title,
  category: "video",
  categoryLabel: "Code-to-video",
  cover: project.cover,
  pages: [project.cover],
  pageCount: project.id === "last-train" ? 13 : 1,
  download: project.pptx,
  video: project.video,
  codeProject: true,
  promptDescription: project.promptDescription,
  codexMeta: project.id === "last-train"
    ? "13 pages · Editable PowerPoint · Code-to-video example"
    : "Rendered MP4 · Editable PowerPoint · Code-to-video example"
}));

function setUpShowcase() {
  const strip = document.querySelector("#featured-templates");
  if (!strip) return;
  const frame = strip.parentElement;
  const previous = frame.querySelector(".previous");
  const next = frame.querySelector(".next");
  const toggle = document.querySelector(".strip-toggle");
  const preview = document.querySelector("#lightbox");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");

  // Keep the opening selection in the HTML, then include every other design once.
  const featured = [...strip.children];
  const seen = new Set(featured.map(item => item.href));
  for (const link of document.querySelectorAll(".template-grid .enlarge-figure")) {
    if (!seen.has(link.href)) {
      strip.append(link.cloneNode(true));
      seen.add(link.href);
    }
  }
  strip.classList.add("looping");
  previous.hidden = next.hidden = toggle.hidden = false;

  function offset(item) {
    return item.offsetLeft + (item.offsetWidth - strip.clientWidth) / 2;
  }

  // Move only offscreen cards. Measure the same visible side before and after
  // the move so mixed widths and responsive gaps don't produce a jump.
  function rebalance(left = strip.scrollLeft) {
    const limit = strip.scrollWidth - strip.clientWidth;
    if (limit < strip.clientWidth || (left > limit * .1 && left < limit * .9)) return;
    const items = [...strip.children];
    const count = Math.floor(items.length / 4);
    const nearStart = left <= limit * .1;
    const anchor = items[nearStart ? 0 : count];
    const before = anchor.getBoundingClientRect().left;
    if (nearStart) strip.prepend(...items.slice(-count));
    else strip.append(...items.slice(0, count));
    strip.scrollLeft += anchor.getBoundingClientRect().left - before;
  }

  const initial = Math.floor(featured.length / 2) + (window.innerWidth <= 760 ? 1 : 0);
  strip.scrollLeft = offset(featured[initial]);
  rebalance();
  strip.addEventListener("scroll", () => {
    // Leave the tab order stable while a keyboard user moves through the links.
    if (!strip.querySelector("a:focus-visible")) rebalance();
  }, { passive: true });

  let paused = reduced.matches;
  let visible = false;
  let hovering = false;
  let touching = false;
  let resumeTimer;
  let animation;
  let lastTime;
  let remainder = 0;

  function advance(now) {
    const elapsed = Math.max(0, Math.min(64, now - lastTime));
    lastTime = now;
    // Carry fractional pixels across frames, including on high-refresh displays.
    const distance = remainder + elapsed * (strip.clientWidth <= 760 ? .034 : .052);
    const start = strip.scrollLeft;
    strip.scrollLeft = start + distance;
    remainder = distance - (strip.scrollLeft - start);
    animation = requestAnimationFrame(advance);
  }

  function syncPlayback() {
    cancelAnimationFrame(animation);
    if (paused || !visible || hovering || touching || resumeTimer || preview.open ||
        document.hidden || frame.querySelector(":focus-visible")) return;
    rebalance();
    lastTime = performance.now();
    animation = requestAnimationFrame(advance);
  }

  function setPaused(value) {
    paused = value;
    toggle.toggleAttribute("data-paused", paused);
    toggle.setAttribute("aria-label", paused ? "Play carousel" : "Pause carousel");
    syncPlayback();
  }

  function pauseForInteraction() {
    clearTimeout(resumeTimer);
    resumeTimer = setTimeout(() => {
      resumeTimer = null;
      syncPlayback();
    }, 1800);
    syncPlayback();
  }

  function step(direction) {
    pauseForInteraction();
    rebalance();
    const items = [...strip.children];
    if (direction < 0) items.reverse();
    const target = items.find(item => (offset(item) - strip.scrollLeft) * direction > 2);
    if (!target) return;
    // Make room before the smooth scroll, so it is never interrupted mid-step.
    rebalance(offset(target));
    if (strip.querySelector("a:focus-visible")) target.focus({ preventScroll: true });
    strip.scrollTo({ left: offset(target), behavior: reduced.matches ? "instant" : "smooth" });
  }

  previous.addEventListener("click", () => step(-1));
  next.addEventListener("click", () => step(1));
  strip.addEventListener("keydown", event => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      step(event.key === "ArrowRight" ? 1 : -1);
    }
  });
  toggle.addEventListener("click", () => setPaused(!paused));
  reduced.addEventListener("change", () => setPaused(reduced.matches));
  frame.addEventListener("pointerenter", event => {
    hovering = event.pointerType === "mouse";
    syncPlayback();
  });
  frame.addEventListener("pointerleave", () => {
    hovering = false;
    syncPlayback();
  });
  strip.addEventListener("wheel", pauseForInteraction, { passive: true });
  for (const type of ["touchstart", "touchend", "touchcancel"]) {
    strip.addEventListener(type, event => {
      touching = event.touches.length > 0;
      pauseForInteraction();
    }, { passive: true });
  }
  frame.addEventListener("focusin", syncPlayback);
  frame.addEventListener("focusout", () => queueMicrotask(syncPlayback));
  preview.addEventListener("focusin", syncPlayback);
  preview.addEventListener("close", syncPlayback);
  document.addEventListener("visibilitychange", syncPlayback);
  setPaused(paused);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncPlayback();
  }).observe(strip);
}

setUpShowcase();

function createPowerPointControl(id, context) {
  const link = document.createElement("a");
  link.className = "download-control";
  link.href = `${powerPointRelease}${id}.pptx`;
  link.download = `${id}.pptx`;
  link.textContent = "Download PPTX";
  link.setAttribute("aria-label", `${context} · Download PPTX`);
  return link;
}

const dialog = document.querySelector("#lightbox");
const dialogTitle = document.querySelector("#lightbox-title");
const dialogImage = document.querySelector("#lightbox-img");
const dialogOriginal = document.querySelector("#lightbox-original");
const dialogDownload = document.querySelector("#lightbox-download");
const dialogTemplate = document.querySelector("#lightbox-template");
// Reuse the grid's download paths when a template also appears in the opening strip.
const templateBundles = new Map(
  Array.from(document.querySelectorAll("a[data-bundle]"), link => [link.href, link.dataset.bundle])
);

function showPreview(title, imagePath, downloadPath, downloadLabel) {
  dialogTitle.textContent = title;
  dialogImage.removeAttribute("src");
  dialogImage.src = imagePath;
  dialogImage.alt = title;
  dialogOriginal.href = imagePath;
  dialogDownload.href = downloadPath;
  dialogDownload.textContent = downloadLabel;
  const bundle = templateBundles.get(imagePath);
  dialogTemplate.hidden = !bundle;
  dialogDownload.classList.toggle("button-primary", !bundle);
  if (bundle) {
    dialogTemplate.href = `https://huggingface.co/datasets/AIXIO/DesignX/resolve/main/${bundle}?download=true`;
  } else {
    dialogTemplate.removeAttribute("href");
  }
  dialog.showModal();
}

document.querySelectorAll(".enlarge-figure").forEach((figure) => {
  figure.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    showPreview(figure.dataset.title, figure.href, figure.href, "Save image");
    dialogImage.alt = figure.querySelector("img").alt;
  });
});

dialog.querySelector(".close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    const area = dialog.getBoundingClientRect();
    if (event.clientX < area.left || event.clientX > area.right || event.clientY < area.top || event.clientY > area.bottom) {
      dialog.close();
    }
  }
});

function renderGallery(container, selectedCase, views, format) {
  container.dataset.example = selectedCase.id;
  const cards = views.map((view) => {
    const stem = `assets/${selectedCase.id}-${view.id}`;
    const previewPath = `${stem}.webp?v=hd`;
    const hasPdf = view.pptx || selectedCase.id === "ceramics";
    const originalPath = format === "svg"
      ? `${stem}.svg`
      : `assets/detail/${selectedCase.id}-${view.id}.${hasPdf ? "pdf" : "webp"}`;
    const name = view.caption ? `${view.label} · ${view.caption}` : view.label;
    const title = `${selectedCase.title || selectedCase.name} · ${name}`;

    const card = document.createElement("figure");
    card.className = view.featured ? "gallery-card featured" : "gallery-card";

    const media = document.createElement(hasPdf ? "a" : "button");
    media.className = "gallery-media";
    if (hasPdf) {
      media.href = originalPath;
      media.target = "_blank";
      media.rel = "noopener";
      media.setAttribute("aria-label", `Open PDF of ${name} in a new tab`);
    } else {
      media.type = "button";
      media.setAttribute("aria-label", `Enlarge ${name}`);
      media.addEventListener("click", () => {
        showPreview(title, originalPath, originalPath, format === "svg" ? "Download SVG" : "Download image");
      });
    }

    const image = document.createElement("img");
    image.src = previewPath;
    image.alt = title;
    image.loading = "lazy";
    image.decoding = "async";
    media.append(image);

    const caption = document.createElement("figcaption");
    const label = document.createElement("div");
    label.className = "gallery-label";
    label.textContent = view.label;
    caption.append(label);

    if (view.caption) {
      const context = document.createElement("div");
      context.className = "gallery-caption";
      context.textContent = view.caption;
      caption.append(context);
    }

    card.append(media, caption);
    if (hasPdf) {
      const actions = document.createElement("div");
      actions.className = "gallery-actions";
      const pdf = document.createElement("a");
      pdf.className = "download-control";
      pdf.href = originalPath;
      pdf.target = "_blank";
      pdf.rel = "noopener";
      pdf.textContent = "Open PDF";
      pdf.setAttribute("aria-label", `${title} · Open PDF in a new tab`);
      actions.append(pdf);
      if (view.pptx) {
        actions.append(createPowerPointControl(`${selectedCase.id}-${view.id}`, title));
      }
      card.append(actions);
    }

    return card;
  });
  container.replaceChildren(...cards);
}

function setUpTabs(prefix, cases, onSelect) {
  const list = document.querySelector(`#${prefix}-tabs`);
  const panel = document.querySelector(`#${prefix}-panel`);
  if (!list || !panel) return;
  const buttons = cases.map((entry) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("role", "tab");
    button.setAttribute("aria-controls", panel.id);
    button.id = `${entry.id}-tab`;
    button.textContent = entry.name;
    return button;
  });

  function select(index, focus = false) {
    buttons.forEach((button, position) => {
      const selected = index === position;
      button.setAttribute("aria-selected", String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
    panel.setAttribute("aria-labelledby", buttons[index].id);
    onSelect(cases[index]);
    if (focus) buttons[index].focus();
  }

  list.append(...buttons);
  buttons.forEach((button, index) => {
    button.addEventListener("click", () => select(index));
    button.addEventListener("keydown", (event) => {
      const options = {
        ArrowLeft: (index + buttons.length - 1) % buttons.length,
        ArrowRight: (index + 1) % buttons.length,
        Home: 0,
        End: buttons.length - 1
      };
      if (!Object.hasOwn(options, event.key)) return;
      event.preventDefault();
      select(options[event.key], true);
    });
  });
  select(0);
}

setUpTabs("visual", visualCases, (selectedCase) => {
  document.querySelector("#visual-title").textContent = selectedCase.title;
  document.querySelector("#visual-description").textContent = selectedCase.description;
  document.querySelector("#visual-prompt").textContent = selectedCase.prompt;
  renderGallery(document.querySelector("#visual-gallery"), selectedCase, visualViews, "webp");
});

setUpTabs("decomp", decompositionCases, (selectedCase) => {
  renderGallery(document.querySelector("#decomp-gallery"), selectedCase, decompositionViews, "webp");
});

setUpTabs("svg", svgCases, (selectedCase) => {
  renderGallery(document.querySelector("#svg-gallery"), selectedCase, svgViews, "svg");
});

async function initLatestCases() {
  const grid = document.querySelector("#latest-case-grid");
  const filters = [...document.querySelectorAll("button.latest-filter")];
  const sampleFilters = [...document.querySelectorAll(".latest-sample-filter")];
  const pageFilter = document.body?.dataset.latestFilter || "all";
  const summary = document.querySelector("#latest-cases-summary");
  const viewer = document.querySelector("#latest-viewer");
  const viewerTitle = document.querySelector("#latest-viewer-title");
  const viewerCount = document.querySelector("#latest-viewer-count");
  const viewerImage = document.querySelector("#latest-viewer-image");
  const viewerFull = document.querySelector("#latest-viewer-full");
  const viewerThumbs = document.querySelector("#latest-viewer-thumbs");
  const viewerClose = document.querySelector("#latest-viewer-close");
  const codeProjectsPanel = document.querySelector("#latest-code-projects");
  const codeCategoryHeading = document.querySelector("#examples-code2video");
  const codexSelect = document.querySelector("#codex-case-select");
  const codexPrompt = document.querySelector("#codex-prompt");
  const codexOutputCover = document.querySelector("#codex-output-cover");
  const codexOutputTitle = document.querySelector("#codex-output-title");
  const codexOutputMeta = document.querySelector("#codex-output-meta");
  const codexOutputView = document.querySelector("#codex-output-view");
  const codexOutputDownload = document.querySelector("#codex-output-download");
  const codexOutputLabel = document.querySelector("#codex-output-label");
  const codexOutputStatus = document.querySelector("#codex-output-status");
  if (!grid || !viewer) return;

  let manifest;
  try {
    const response = await fetch("assets/latest-cases/manifest.json");
    if (!response.ok) throw new Error("manifest request failed");
    manifest = await response.json();
  } catch (error) {
    manifest = latestCasesManifestFallback;
  }

  const categoryNames = {
    deck: "Deck",
    poster: "Poster",
    video: "Code-to-video",
    "product-detail": "Product detail",
    sample: "Editable sample"
  };
  const categoryDescriptions = {
    deck: "Latest repaired deck export",
    poster: "Latest repaired poster export",
    video: "Code-to-video · Latest repaired storyboard",
    "product-detail": "Product detail page · Latest repaired export",
    sample: "Latest editable sample export"
  };
  const sampleTypeNames = {
    resume: "Resume / portfolio",
    menu: "Menu",
    packaging: "Packaging",
    "business-card": "Business card"
  };
  const productDetailIds = new Set(["20", "21", "22", "23", "26", "28"]);
  const isProductDetail = (entry) => entry.category === "poster" && productDetailIds.has(String(entry.id));
  const effectiveCategory = (entry) => isProductDetail(entry) ? "product-detail" : entry.category;

  const resolveAssetPath = (path) => new URL(path, document.baseURI).href;
  const restrictToPage = (entries) => {
    if (pageFilter === "all") return entries;
    return entries.filter((entry) => entry.category === pageFilter);
  };
  const homepageCodexEntries = (() => {
    const featured = codeVideoCodexEntries.find((entry) => entry.id === "code2video-" + homepageFeaturedVideoId);
    return featured
      ? [featured, ...codeVideoCodexEntries.filter((entry) => entry !== featured)]
      : codeVideoCodexEntries;
  })();
  const codexEntries = pageFilter === "video"
    ? codeVideoCodexEntries
    : pageFilter === "deck"
      ? manifest.cases.filter((entry) => entry.category === "deck")
      : [...homepageCodexEntries, ...manifest.cases];
  const pageCases = restrictToPage(manifest.cases);

  if (summary) {
    if (pageFilter === "video") {
      summary.innerHTML = "<span><strong>" + codeVideoCodexEntries.length + "</strong> examples</span><span><strong>" + codeVideoCodexEntries.length + "</strong> MP4 videos</span><span>editable PPTX sources</span>";
    } else {
      const pagePages = pageFilter === "all" ? manifest.totalPages : pageCases.reduce((total, entry) => total + entry.pageCount, 0);
      summary.innerHTML = "<span><strong>" + (pageFilter === "all" ? manifest.totalCases : pageCases.length) + "</strong> cases</span><span><strong>" + pagePages + "</strong> pages</span><span>latest repaired renders</span>";
    }
  }

  function openViewer(entry) {
    viewerTitle.textContent = entry.title;
    viewerCount.textContent = entry.pageCount + (entry.pageCount === 1 ? " page" : " pages");
    viewerThumbs.replaceChildren();
    entry.pages.forEach((path, index) => {
      const thumb = document.createElement("button");
      thumb.className = "latest-viewer-thumb";
      thumb.type = "button";
      thumb.setAttribute("aria-label", "Open page " + (index + 1));
      thumb.setAttribute("aria-current", String(index === 0));
      const image = document.createElement("img");
      image.src = resolveAssetPath(path);
      image.alt = entry.title + ", page " + (index + 1);
      image.loading = "lazy";
      image.decoding = "async";
      thumb.append(image);
      thumb.addEventListener("click", () => {
        viewerImage.src = resolveAssetPath(path);
        viewerImage.alt = entry.title + ", page " + (index + 1);
        viewerFull.href = resolveAssetPath(path);
        viewerThumbs.querySelectorAll(".latest-viewer-thumb").forEach((item) => {
          item.setAttribute("aria-current", String(item === thumb));
        });
      });
      viewerThumbs.append(thumb);
    });
    viewerImage.src = resolveAssetPath(entry.pages[0]);
    viewerImage.alt = entry.title + ", page 1";
    viewerFull.href = resolveAssetPath(entry.pages[0]);
    viewer.showModal();
  }

  function makeCaseCard(entry) {
    const card = document.createElement("article");
    card.className = "latest-case-card";
    const entryCategory = effectiveCategory(entry);
    card.dataset.kind = entryCategory;

    const media = document.createElement("button");
    media.className = "latest-case-media";
    media.type = "button";
    media.setAttribute("aria-label", "Open " + entry.title);
    const image = document.createElement("img");
    // These cards are rendered after a filter click. Resolve the asset against
    // the current page and load it eagerly so the newly inserted preview is
    // requested immediately instead of waiting on a lazy-loading viewport
    // calculation.
    image.src = resolveAssetPath(entry.cover);
    image.alt = entry.title + " preview";
    image.loading = "eager";
    image.fetchPriority = "high";
    image.decoding = "async";
    const badge = document.createElement("span");
    badge.className = "latest-case-badge";
    badge.textContent = entryCategory === "sample" ? (sampleTypeNames[entry.sampleType] || "Other sample") : (categoryNames[entryCategory] || "Case");
    media.append(image, badge);
    media.addEventListener("click", () => openViewer(entry));

    const body = document.createElement("div");
    body.className = "latest-case-body";
    const title = document.createElement("h3");
    title.textContent = entry.title;
    const meta = document.createElement("p");
    meta.className = "latest-case-meta";
    const sampleLabel = entry.category === "sample" ? (sampleTypeNames[entry.sampleType] || "Other sample") : null;
    const categoryLabel = entryCategory === "sample" ? "Other sample · " + sampleLabel + " · Editable PowerPoint" : (categoryNames[entryCategory] || "Case");
    meta.textContent = categoryLabel + " · " + entry.pageCount + (entry.pageCount === 1 ? " page" : " pages") + " · " + (categoryDescriptions[entryCategory] || "Latest export");
    const promptDescription = entry.promptDescription || deckPromptDescriptions[String(entry.id)];
    const prompt = document.createElement("p");
    prompt.className = "latest-case-prompt";
    const promptOutput = entryCategory === "deck"
      ? "an editable presentation deck"
      : entryCategory === "product-detail"
        ? "a product detail page"
        : entryCategory === "poster"
          ? "a poster"
          : entryCategory === "video"
            ? "an editable storyboard"
            : entryCategory === "sample"
              ? (entry.sampleType === "resume" ? "a resume layout" : entry.sampleType === "menu" ? "a menu layout" : entry.sampleType === "business-card" ? "a business card layout" : entry.sampleType === "packaging" ? "a packaging layout" : "an editable design layout")
              : "an editable design";
    prompt.textContent = "User prompt · Use the skill https://github.com/Aixio-AI/DesignX to create " + promptOutput + " for “" + entry.title + "”" + (promptDescription ? ", " + promptDescription : "") + ".";
    const note = document.createElement("p");
    note.className = "latest-case-note";
    note.textContent = entry.fixed ? "Adjusted in latest pass · " + entry.fixed : "Re-exported from the latest repaired delivery";
    const actions = document.createElement("div");
    actions.className = "latest-case-actions";
    const view = document.createElement("button");
    view.className = "button button-primary";
    view.type = "button";
    view.textContent = "View pages";
    view.addEventListener("click", () => openViewer(entry));
    actions.append(view);
    if (entry.source) {
      const download = document.createElement("a");
      const assetName = "latest-case-" + String(entry.id).padStart(2, "0") + ".pptx";
      download.className = "button";
      download.href = latestPowerPointRelease + assetName;
      download.download = "";
      download.textContent = "Download PPTX";
      download.setAttribute("aria-label", entry.title + " · Download PowerPoint");
      actions.append(download);
    }
    body.append(title, meta, prompt, note, actions);
    card.append(media, body);
    return card;
  }

  function updateCodexConversation(entry) {
    if (!codexSelect || !codexPrompt || !codexOutputCover || !codexOutputTitle || !codexOutputMeta || !codexOutputView || !codexOutputDownload) return;
    codexPrompt.replaceChildren();
    codexPrompt.append(document.createTextNode("Use the skill "));
    const skillLink = document.createElement("a");
    skillLink.href = "https://github.com/Aixio-AI/DesignX";
    skillLink.target = "_blank";
    skillLink.rel = "noopener";
    skillLink.textContent = "https://github.com/Aixio-AI/DesignX";
    const outputType = entry.codeProject ? "introduction video" : "introduction PPT";
    const promptDescription = entry.promptDescription || deckPromptDescriptions[entry.id];
    const descriptionSuffix = promptDescription ? `, ${promptDescription}` : "";
    codexPrompt.append(skillLink, document.createTextNode(` to create an ${outputType} for “${entry.title}”${descriptionSuffix}.`));
    codexOutputCover.src = resolveAssetPath(entry.cover);
    codexOutputCover.alt = entry.title + (entry.codeProject ? " · Generated video preview" : " · Generated PowerPoint preview");
    codexOutputTitle.textContent = entry.title;
    codexOutputMeta.textContent = entry.codexMeta || (entry.pageCount + (entry.pageCount === 1 ? " page" : " pages") + " · Repaired editable PowerPoint");
    codexOutputView.textContent = entry.codeProject ? "View preview" : "View pages";
    codexOutputView.onclick = () => openViewer(entry);
    codexOutputDownload.href = entry.download || entry.pptx || (latestPowerPointRelease + "latest-case-" + String(entry.id).padStart(2, "0") + ".pptx");
    codexOutputDownload.setAttribute("aria-label", entry.title + " · Download PowerPoint");
    if (codexOutputLabel) codexOutputLabel.textContent = entry.codeProject ? "Generated video" : "Generated PPT";
    if (codexOutputStatus) codexOutputStatus.textContent = entry.codeProject ? "Ready to play" : "Ready to download";
    const outputActions = codexOutputView.parentElement;
    outputActions?.querySelector("[data-codex-video-link]")?.remove();
    if (entry.codeProject && entry.video && outputActions) {
      const videoLink = document.createElement("a");
      videoLink.className = "button button-primary";
      videoLink.href = entry.video;
      videoLink.target = "_blank";
      videoLink.rel = "noopener";
      videoLink.dataset.codexVideoLink = "";
      videoLink.textContent = "Play video";
      videoLink.setAttribute("aria-label", entry.title + " · Play video");
      outputActions.append(videoLink);
    }
  }

  function renderCases(filter) {
    let entries;
    if (filter === "all") {
      entries = restrictToPage(manifest.cases);
    } else if (filter === "sample") {
      entries = restrictToPage(manifest.cases.filter((entry) => entry.category === "sample"));
    } else if (filter.startsWith("sample-")) {
      const sampleType = filter.slice("sample-".length);
      entries = restrictToPage(manifest.cases.filter((entry) => entry.category === "sample" && entry.sampleType === sampleType));
    } else {
      entries = restrictToPage(manifest.cases.filter((entry) => entry.category === filter));
    }
    const categoryGroups = [
      { key: "deck", label: "Deck", kicker: "DECK EXAMPLES", description: "Editable presentation decks with repaired layouts, typography, and visual hierarchy.", id: "examples-deck", match: (entry) => entry.category === "deck" },
      { key: "poster", label: "Poster", kicker: "POSTER EXAMPLES", description: "Single-page poster designs with the exported artwork and editable PowerPoint source.", id: "examples-poster", match: (entry) => entry.category === "poster" && !isProductDetail(entry) },
      { key: "product-detail", label: "Product detail", kicker: "PRODUCT DETAIL EXAMPLES", description: "Long-form product pages that explain features, materials, usage, and the product story.", id: "examples-product-detail", match: (entry) => isProductDetail(entry) },
      { key: "resume", label: "Resume", kicker: "RESUME EXAMPLES", description: "Editable resume and portfolio layouts for presenting experience and selected work.", id: "examples-resume", match: (entry) => entry.category === "sample" && entry.sampleType === "resume" },
      { key: "menu", label: "Menu", kicker: "MENU EXAMPLES", description: "Editable menu layouts for drinks, dishes, and other hospitality concepts.", id: "examples-menu", match: (entry) => entry.category === "sample" && entry.sampleType === "menu" },
      { key: "business-card", label: "Business card", kicker: "BUSINESS CARD EXAMPLES", description: "Compact identity layouts with editable typography, shapes, and print-ready composition.", id: "examples-business-card", match: (entry) => entry.category === "sample" && entry.sampleType === "business-card" },
      { key: "packaging", label: "Packaging", kicker: "PACKAGING EXAMPLES", description: "Editable packaging concepts with product labels, panels, and presentation details.", id: "examples-packaging", match: (entry) => entry.category === "sample" && entry.sampleType === "packaging" },
      { key: "other", label: "Other examples", kicker: "OTHER EXAMPLES", description: "Additional editable design samples from the latest repaired delivery.", id: "examples-other", match: (entry) => entry.category === "sample" && !["resume", "menu", "business-card", "packaging"].includes(entry.sampleType) }
    ];
    const groupedContent = [];
    categoryGroups.forEach((group) => {
      const groupEntries = entries.filter(group.match);
      if (!groupEntries.length) return;
      const heading = document.createElement("div");
      heading.className = "latest-case-category";
      heading.id = group.id;
      const kicker = document.createElement("p");
      kicker.className = "latest-cases-kicker";
      kicker.textContent = group.kicker || group.label;
      const description = document.createElement("p");
      description.className = "latest-case-category-description";
      description.textContent = group.description || "Latest editable examples.";
      heading.append(kicker, description);
      groupedContent.push(heading, ...groupEntries.map(makeCaseCard));
    });
    grid.replaceChildren(...groupedContent);
    filters.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.filter === filter)));
    sampleFilters.forEach((button) => {
      const sampleFilter = button.dataset.filter;
      button.setAttribute("aria-pressed", String(sampleFilter === filter || (sampleFilter === "sample" && filter === "sample")));
    });
    const showCodeToVideo = pageFilter === "video" || (pageFilter === "all" && (filter === "all" || filter === "video"));
    if (codeCategoryHeading) codeCategoryHeading.hidden = !showCodeToVideo;
    if (codeProjectsPanel) codeProjectsPanel.hidden = !showCodeToVideo;
  }
  filters.forEach((button) => button.addEventListener("click", () => renderCases(button.dataset.filter)));
  sampleFilters.forEach((button) => button.addEventListener("click", () => renderCases(button.dataset.filter)));
  if (pageFilter === "video" && grid) grid.hidden = true;
  renderCases(pageFilter === "all" ? "all" : pageFilter);

  if (codexSelect) {
    codexSelect.replaceChildren(...codexEntries.map((entry) => {
      const option = document.createElement("option");
      option.value = entry.id;
      option.textContent = entry.title;
      return option;
    }));
    const initialCase = codexEntries[0];
    codexSelect.value = initialCase.id;
    updateCodexConversation(initialCase);
    codexSelect.addEventListener("change", () => {
      const entry = codexEntries.find((item) => item.id === codexSelect.value);
      if (entry) updateCodexConversation(entry);
    });
  }

  const homepageFeaturedVideo = pageFilter === "all"
    ? extraCodeVideoProjects.find((project) => project.id === homepageFeaturedVideoId)
    : null;

  const supplementalCodeProjects = Array.isArray(manifest.codeProjects)
    ? manifest.codeProjects.filter((project) => !["tideglass", "bezier"].includes(project.id))
    : [];
  // Keep manifest-backed Code-to-video storyboards in the opening Code-to-video
  // section so they do not appear again as a separate later category.
  const manifestCodeVideoProjects = manifest.cases
    .filter((entry) => entry.category === "video")
    .map((entry) => ({
      id: "manifest-code2video-" + entry.id,
      title: entry.title,
      duration: entry.pageCount + (entry.pageCount === 1 ? " page" : " pages") + " · Editable PPTX",
      cover: entry.cover,
      pages: entry.pages,
      pageCount: entry.pageCount,
      video: String(entry.id) === "29"
        ? "assets/latest-cases/video/How-Global-Supply-Chains-Work.mp4"
        : null,
      pptx: latestPowerPointRelease + "latest-case-" + String(entry.id).padStart(2, "0") + ".pptx",
      description: "Code-to-video storyboard example with an editable PowerPoint source.",
      promptDescription: deckPromptDescriptions[String(entry.id)]
    }));
  const codeProjects = pageFilter === "all" && homepageFeaturedVideo
    ? [homepageFeaturedVideo, ...extraCodeVideoProjects.filter((project) => project.id !== homepageFeaturedVideoId), ...manifestCodeVideoProjects, ...supplementalCodeProjects]
    : [...extraCodeVideoProjects, ...manifestCodeVideoProjects, ...supplementalCodeProjects];
  if (codeProjects.length && codeProjectsPanel) {
    codeProjectsPanel.hidden = false;
    codeProjects.forEach((project) => {
      const card = document.createElement("article");
      card.className = "latest-code-project";
      let media;
      if (project.video) {
        media = document.createElement("video");
        media.controls = true;
        media.preload = "metadata";
        media.poster = resolveAssetPath(project.cover);
        media.setAttribute("playsinline", "");
        const source = document.createElement("source");
        source.src = project.video;
        source.type = "video/mp4";
        media.append(source);
      } else {
        media = document.createElement("button");
        media.type = "button";
        media.setAttribute("aria-label", "Preview " + project.title);
        const image = document.createElement("img");
        image.src = project.cover;
        image.alt = project.title + " motion frame";
        image.loading = "lazy";
        media.append(image);
        media.addEventListener("click", () => {
          if (project.pages?.length) {
            openViewer({ title: project.title, pages: project.pages, pageCount: project.pageCount || project.pages.length });
          } else {
            showPreview(project.title, project.cover, project.cover, "Save image");
          }
        });
      }
      const copy = document.createElement("div");
      const title = document.createElement("h3");
      title.textContent = project.title;
      const meta = document.createElement("p");
      meta.textContent = project.duration + " · " + project.description;
      const promptDescription = project.promptDescription;
      const prompt = promptDescription ? document.createElement("p") : null;
      if (prompt) {
        prompt.className = "latest-code-project-prompt";
        prompt.textContent = "User prompt · Use the skill https://github.com/Aixio-AI/DesignX to create an introduction video for “" + project.title + "”, " + promptDescription + ".";
      }
      const actions = document.createElement("div");
      actions.className = "latest-code-project-actions";
      if (project.pages?.length) {
        const viewPages = document.createElement("button");
        viewPages.className = "button button-primary";
        viewPages.type = "button";
        viewPages.textContent = "View pages";
        viewPages.addEventListener("click", () => openViewer({ title: project.title, pages: project.pages, pageCount: project.pageCount || project.pages.length }));
        actions.append(viewPages);
      }
      if (project.video) {
        const playLink = document.createElement("a");
        playLink.className = "button button-primary";
        playLink.href = project.video;
        playLink.target = "_blank";
        playLink.rel = "noopener";
        playLink.textContent = "Play video";
        actions.append(playLink);
        const videoLink = document.createElement("a");
        videoLink.className = "button";
        videoLink.href = project.video;
        videoLink.download = "";
        videoLink.textContent = "Download MP4";
        actions.append(videoLink);
      }
      if (project.pptx) {
        const pptxLink = document.createElement("a");
        pptxLink.className = "button";
        pptxLink.href = project.pptx;
        pptxLink.download = "";
        pptxLink.textContent = "Download PPTX";
        actions.append(pptxLink);
      }
      if (project.source) {
        const source = document.createElement("a");
        source.className = "button button-primary";
        source.href = project.source;
        source.download = "";
        source.textContent = "Download source";
        actions.append(source);
      }
      copy.append(title, meta);
      if (prompt) copy.append(prompt);
      copy.append(actions);
      card.append(media, copy);
      codeProjectsPanel.append(card);
    });
  }

  viewerClose.addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", (event) => {
    if (event.target !== viewer) return;
    const area = viewer.getBoundingClientRect();
    if (event.clientX < area.left || event.clientX > area.right || event.clientY < area.top || event.clientY > area.bottom) {
      viewer.close();
    }
  });
}

initLatestCases();

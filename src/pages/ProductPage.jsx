import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductByHandle } from '../utils/shopify.js';
import { ArrowLeft, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';

const colorDictionary = {
  'noir': '#111111', 'black': '#111111',
  'blanc': '#F9FAFB', 'white': '#F9FAFB',
  'rouge': '#EF4444', 'red': '#EF4444',
  'bleu': '#3B82F6', 'blue': '#3B82F6',
  'gris': '#9CA3AF', 'grey': '#9CA3AF', 'argent': '#9CA3AF', 'silver': '#9CA3AF',
  'carbon': '#27272A', 'carbone': '#27272A'
};



const PRODUCT_WEIGHTS = {
  'lcg071': {
    49: '1110g',
    52: '1140g',
    55: '1170g',
    58: '1200g',
  },
  'lcgo074-d': {
    52: '1230g',
    55: '1280g',
  },
};

const PRODUCT_SPECS = {
  'lcg071': [
    { category: 'CADRE', specs: [
      { label: 'Matériau', value: 'Carbone Toray T700+T800 module élevé' },
      { label: 'Tailles', value: '49 / 52 / 55 / 58 cm' },
      { label: 'Poids (± 40g)', value: '1110g / 49cm · 1140g / 52cm · 1170g / 55cm · 1200g / 58cm' },
      { label: 'Boîtier de pédalier', value: 'Fileté T47 ×P1.0 — largeur 85,5 mm' },
      { label: 'Dégagement pneus', value: '700×50C · 650B×2,1″ · 29er×1,95″' },
    ]},
    { category: 'FOURCHE & COCKPIT', specs: [
      { label: 'Fourche', value: 'Carbone LightCarbon gravel — 495g ± 15g' },
      { label: 'Tube de direction', value: '1½″ droit — Ø52mm haut/bas' },
      { label: 'Guidon intégré', value: 'HBR08 — T49 : 400×90 · T52 : 420×100 · T55 : 420×110' },
      { label: 'Longueur potence', value: '90 / 100 / 110 / 120 mm' },
      { label: 'Tige de selle', value: 'SP02 (déport 25mm, 193g) · SP03 (déport 15mm, 192g)' },
    ]},
    { category: 'TRANSMISSION & FREINAGE', specs: [
      { label: 'Shimano max plateau', value: '2× 54-40T · 1× 42T' },
      { label: 'SRAM max plateau', value: '2× 54-41T · 1× 42T' },
      { label: 'Compatibilité groupe', value: 'Mécanique & Di2 (hors 105 5800 sans B-LINK)' },
      { label: 'Frein', value: 'Disque fixation plate — boulons 38,2 mm' },
      { label: 'Axe avant / arrière', value: '12×100 mm · 12×142 mm — Patte UDH' },
    ]},
    { category: 'NORMES', specs: [
      { label: 'Norme de test', value: 'ISO 4210' },
      { label: 'Garantie', value: '2 ans' },
    ]},
  ],
  'lcgo074-d': [
    { category: 'CADRE', specs: [
      { label: 'Matériau', value: 'Carbone Toray T700+T800 module élevé' },
      { label: 'Tailles', value: '49 / 52 / 55 / 58 cm' },
      { label: 'Poids (± 4%)', value: '1230g / 52cm · 1280g / 55cm (couvercle tube inclus)' },
      { label: 'Boîtier de pédalier', value: 'Fileté T47 × P1.0 — largeur 85,5 mm' },
      { label: 'Dégagement pneus', value: '700×50C · 650B×2,1″ · 29er×1,95″' },
      { label: 'Frein', value: 'Disque fixation plate — boulons 38,2 mm' },
      { label: 'Axe avant / arrière', value: '12×100 mm · 12×142 mm — Patte UDH' },
    ]},
    { category: 'FOURCHE & COCKPIT', specs: [
      { label: 'Fourche', value: 'Carbone LightCarbon gravel — 495g ± 4%' },
      { label: 'Tube de direction', value: '1½″ droit — Ø52mm haut/bas' },
      { label: 'Guidon intégré', value: 'HBR08 — T49 : 400×90 · T52 : 420×100 · T55 : 420×110' },
      { label: 'Longueur potence', value: '90 / 100 / 110 / 120 mm' },
      { label: 'Tige de selle', value: 'SP03 carbone rond — déport 15 mm, 192g ± 4%' },
    ]},
    { category: 'TRANSMISSION & FREINAGE', specs: [
      { label: 'Shimano max plateau', value: '2× 54-40T · 1× 42T' },
      { label: 'SRAM max plateau', value: '2× 54-41T · 1× 42T' },
      { label: 'Compatibilité groupe', value: 'Mécanique & Di2 (hors 105 5800 sans B-LINK)' },
    ]},
    { category: 'MICRO SUSPENSION', specs: [
      { label: 'Débattement', value: '≈ 20 mm (vertical & horizontal)' },
      { label: 'Système', value: 'Axe traversant dans le tube de selle · roulements bilatéraux · triangle arrière en carbone à déformation élastique contrôlée' },
      { label: 'Effet', value: 'Traction arrière améliorée · absorption des vibrations · confort longue distance' },
    ]},
    { category: 'NORMES', specs: [
      { label: 'Norme de test', value: 'ISO 4210' },
      { label: 'Garantie', value: '2 ans' },
    ]},
  ],
  'lcr-018-d': [
    { category: 'CADRE', specs: [
      { label: 'Matériau', value: 'Carbone Toray T800+T1100+M40J' },
      { label: 'Poids frameset', value: '1040g (47) · 1070g (50) · 1100g (52) · 1130g (54) · 1160g (56) · 1190g (58) — ±4%' },
      { label: 'Tige de selle', value: 'Déport 0 mm / 15 mm en option — 180 ± 10 g' },
      { label: 'Rail selle', value: 'Compatible 7×7 mm alu & 7×9 mm carbone' },
      { label: 'Boîtier de pédalier', value: 'Fileté T47 × P1.0 — largeur 85,5 mm' },
      { label: 'Dégagement pneus', value: '700C × 38C (largeur mesurée)' },
      { label: 'Frein', value: 'Fixation plate 140 mm ou 160 mm' },
      { label: 'Axe avant / arrière', value: '12×100 mm TA · 12×142 mm TA · Patte UDH' },
    ]},
    { category: 'FOURCHE & COCKPIT', specs: [
      { label: 'Fourche', value: 'Carbone LightCarbon aero — ≈ 430g ±4%' },
      { label: 'Tube de direction', value: '1½″ droit — Ø52 mm haut/bas' },
      { label: 'Guidon intégré', value: 'HBR17 — ≈ 300g · 47/50 cm : 380×100 · 52 cm : 380/400×100 · 54 cm : 400×100/110 · 56 cm : 400/420×110 · 58 cm : 420×110' },
    ]},
    { category: 'TRANSMISSION', specs: [
      { label: 'Shimano max plateau', value: '2× 54-40T · 1× 42T' },
      { label: 'SRAM max plateau', value: '2× 56-43T · 1× 54T' },
    ]},
    { category: 'GÉOMÉTRIE', specs: [
      { label: 'Trail', value: '61 – 68 mm' },
      { label: 'Drop BB', value: '74 – 78 mm' },
      { label: 'Base', value: '415 mm' },
      { label: 'Angle direction (HT)', value: '71° – 72,6°' },
      { label: 'Ratio Stack / Reach', value: '≈ 1,45 – 1,50' },
    ]},
    { category: 'CONTENU & NORMES', specs: [
      { label: 'Frameset inclus', value: 'Cadre · fourche · tige de selle · collier · roulements de direction · espaceurs · axes traversants · guidon intégré HBR17 (~300g)' },
      { label: 'Norme de test', value: 'ISO 4210' },
      { label: 'Garantie', value: '2 ans' },
    ]},
  ],
};

const PRODUCT_VIDEOS = {
  'lcgo074-d': [
    { id: 'B_lZBtXyGKA', title: 'LCG074 — Micro Suspension Pivot en action' },
  ],
  'lcr-018-d': [
    { id: '61VoyEI4CPo', title: 'LCR018-D — Vue d\'ensemble' },
    { id: 'ZkK8HYG_L8g', title: 'HBR17 — Guidon intégré' },
    { id: 'YoK2zUibV-U', title: 'LCR018-D — En route' },
  ],
};

const PRODUCT_GEOMETRY = {
  'lcgo074-d': [
    {
      title: 'Micro Suspension Pivot',
      body: 'Un axe traversant relie le tube de selle aux bases via des roulements bilatéraux. Le triangle arrière en carbone subit une déformation élastique contrôlée — environ 20 mm de débattement vertical et horizontal pour une traction accrue et un confort inégalé sur route dégradée.',
    },
    {
      title: 'Tige de selle à absorption',
      body: 'SP03 en carbone rond, déport 15 mm, design évidé au sommet. Conçue pour travailler en synergie avec le pivot de microsuspension et amplifier l\'amortissement sur les surfaces dégradées.',
    },
    {
      title: 'Clearance 700×50C',
      body: '700×50C · 650B×2,1″ · 29er×1,95″ — une permissivité pneumatique parmi les plus larges du segment gravel. Aucune limite de terrain.',
    },
    {
      title: 'Compatibilité universelle',
      body: 'T47 fileté, patte UDH, fixation plate, Di2 & mécanique. Le LCG074 s\'adapte à tous les groupes du marché sans compromis ni adaptateur.',
    },
  ],
  'lcr-018-d': [
    {
      title: 'Design "Eagle Eye"',
      body: 'Profils de tubes sculptés en forme d\'œil d\'aigle — chaque section fend l\'air avec précision. Fibres Toray T800+T1100+M40J, les plus avancées de la gamme LightCarbon, pour un cadre aéro sans concession sur le confort d\'endurance.',
    },
    {
      title: 'Stabilité & agilité équilibrées',
      body: 'Trail de 61–68 mm combiné à un empattement progressivement accordé. Direction précise et comportement prévisible sur terrain complexe, équilibre parfait entre stabilité sur route et agilité sur gravier léger.',
    },
    {
      title: 'Réactivité à l\'accélération',
      body: 'Drop BB de 74–78 mm et base de 415 mm abaissent le centre de gravité. Accélération vive sous les coups de pédale, stabilité accrue en virage à grande vitesse.',
    },
    {
      title: 'Position rider naturelle',
      body: 'Angle de direction entre 71° et 72,6°, ratio Stack/Reach ≈ 1,45–1,50. Posture relâchée sans sacrifier le rendement — moins de tension lombaire, cervicale et sur les épaules sur la longue distance.',
    },
    {
      title: 'Clearance 700×38C',
      body: '32C pour exploser sur le bitume · 35C pour lisser les surfaces dégradées · 38C pour glisser entre asphalte et gravier et multiplier les aventures.',
    },
  ],
};

const PRODUCT_DESCRIPTIONS = {
  'lcg071': {
    intro: 'Le LCG071-PRO repousse les limites du gravel en combinant une construction en fibre Toray T700+T800 haute modulus avec un système de rangement intégré dans le tube diagonal — une première dans la gamme LightCarbon. Guidon intégré HBR08, câbles entièrement cachés, dégagement pneumatique exceptionnel : tout est pensé pour les longues aventures sans compromis.',
    highlights: [
      {
        title: 'Compartiment de rangement intégré',
        body: 'Tube diagonal conçu pour accueillir des accessoires essentiels lors des raids longue distance. Capacité 2 bidons de 200 ml — le kit de réparation, les snacks, l\'essentiel. Toujours là, jamais dans les jambes.',
      },
      {
        title: 'Guidon intégré HBR08',
        body: 'Câbles entièrement cachés, routage optimisé, transition cadre-cockpit parfaite. L\'HBR08 offre 12° d\'ouverture supplémentaire par rapport aux cintres drop standards pour une meilleure ergonomie sur terrain accidenté.',
      },
      {
        title: 'Clearance 700×50C / 650B×2,1"',
        body: '700×50C · 650B×2,1″ · 29er×1,95″ — la permissivité pneumatique la plus large du segment. Asphalte, gravel fin, piste forestière : aucune limite de terrain pour ce frameset.',
      },
      {
        title: 'Compatibilité universelle',
        body: 'Boîtier T47 fileté, patte UDH, freins flat mount 140/160 mm, Di2 & mécanique. Le LCG071-PRO s\'adapte à tous les groupes du marché sans compromis ni adaptateur.',
      },
    ],
    weightNote: 'Poids frameset (cadre + fourche) : 1110g (49 cm) → 1200g (58 cm) ±40g — fourche incluse ≈495g',
  },
  'lcgo074-d': {
    intro: 'Le LCG074-D pousse la philosophie gravel plus loin avec son Micro Suspension Pivot — un pivot carbone à roulements bilatéraux qui offre ~20 mm de débattement vertical et horizontal. Même architecture que le LCG071-PRO, avec en plus un niveau de confort inégalé sur terrain dégradé et une traction arrière nettement améliorée.',
    highlights: [
      {
        title: 'Micro Suspension Pivot',
        body: 'Un axe traversant relie le tube de selle aux bases via des roulements bilatéraux. Le triangle arrière subit une déformation élastique contrôlée : ~20 mm de débattement pour absorber les vibrations sans sacrifier la rigidité en pédalage.',
      },
      {
        title: 'Compartiment de rangement intégré',
        body: 'Tube diagonal avec couvercle déportable pour ranger l\'essentiel lors des raids longue distance. L\'autonomie en gravier commence par l\'accessibilité du matériel.',
      },
      {
        title: 'Clearance 700×50C / 650B×2,1"',
        body: '700×50C · 650B×2,1″ · 29er×1,95″ — une permissivité pneumatique parmi les plus larges du segment. Aucune limite de terrain, quelle que soit la configuration de roues choisie.',
      },
    ],
    weightNote: 'Poids frameset (cadre + fourche) : 1230g (52 cm) / 1280g (55 cm) ±4% — fourche incluse ≈495g',
  },
  'lcr-018-d': {
    intro: 'Le LCR018-D incarne l\'aérodynamisme au service de l\'endurance. Construit avec les fibres Toray T800+T1100+M40J — les plus avancées de la gamme LightCarbon — ce frameset intègre un guidon aéro HBR17 dédié pour une transition cadre-cockpit sans jonction visible et sans prise au vent superflue. Le résultat : un vélo qui va vite sans te mettre en souffrance sur la longue distance.',
    highlights: [
      {
        title: 'Design "Eagle Eye"',
        body: 'Chaque tube est sculpté en profil d\'œil d\'aigle. Tube de direction slim-waist, arêtes 3D, plaque déflectrice sur fourche et conception axe noyé — chaque surface travaille activement pour réduire la traînée aérodynamique.',
      },
      {
        title: 'Guidon intégré HBR17',
        body: 'Environ 300g, développé spécifiquement pour le LCR018-D. Élimine les jonctions et les prises au vent superflues. Chaque taille reçoit sa propre combinaison de largeur et de longueur de potence pour une position optimale.',
      },
      {
        title: 'Géométrie endurance équilibrée',
        body: 'Ratio Stack/Reach entre 1,45 et 1,50. Posture relâchée sans sacrifier le rendement — moins de tension lombaire, cervicale et sur les épaules sur les longues distances. Direction précise à grande vitesse.',
      },
      {
        title: 'Clearance 700×38C',
        body: '32C pour l\'asphalte pur · 35C pour les surfaces dégradées · 38C pour repousser les limites. Le LCR018-D s\'adapte à chaque terrain sans compromis mécanique.',
      },
    ],
    weightNote: 'Poids frameset (cadre + fourche) : 1040g (47 cm) → 1190g (58 cm) ±4%',
  },
};

const PRODUCT_GEOMETRY_TABLE = {
  'lcg071': {
    sizes: ['49', '52', '55', '58'],
    heightReco: [],
    rows: [
      { label: 'Reach',                   unit: 'mm', values: [374.1, 377.5, 386.0, 397.1] },
      { label: 'Stack',                   unit: 'mm', values: [542.6, 563.4, 598.6, 627.1] },
      { label: 'Top tube (horizontal)',   unit: 'mm', values: [535,   550,   575,   595]   },
      { label: 'Tube de selle',           unit: 'mm', values: [490,   520,   550,   580]   },
      { label: 'Tube de direction',       unit: 'mm', values: [120,   140,   175,   205]   },
      { label: 'Angle direction',         unit: '°',  values: [71.0,  71.5,  72.0,  72.0]  },
      { label: 'Angle tube selle',        unit: '°',  values: [73.5,  73.0,  72.5,  72.5]  },
      { label: 'Bases (chainstay)',       unit: 'mm', values: [430,   430,   430,   430]   },
      { label: 'Empattement',             unit: 'mm', values: [1008.9,1014.5,1029.6,1049.8]},
      { label: 'Drop BB',                 unit: 'mm', values: [70,    70,    70,    70]    },
      { label: 'Hauteur BB',              unit: 'mm', values: [285,   285,   285,   285]   },
      { label: 'Front center',            unit: 'mm', values: [593.8, 599.4, 614.5, 634.5] },
      { label: 'Offset fourche',          unit: 'mm', values: [50,    50,    50,    50]    },
      { label: 'Longueur fourche',        unit: 'mm', values: [397,   397,   397,   397]   },
      { label: 'Trail',                   unit: 'mm', values: [69.3,  66.1,  62.7,  62.7]  },
      { label: 'Standover (700C×53C)',    unit: 'mm', values: [776.4, 793.4, 833.4, 863.9] },
      { label: 'Standover (650B×2,1")',   unit: 'mm', values: [766.4, 783.4, 823.4, 853.9] },
    ],
    weightPerSize: ['1110g', '1140g', '1170g', '1200g'],
  },
  'lcgo074-d': {
    sizes: ['49', '52', '55', '58'],
    heightReco: [],
    rows: [
      { label: 'Reach',                   unit: 'mm', values: [374.1, 377.5, 386.0, 397.1] },
      { label: 'Stack',                   unit: 'mm', values: [542.6, 563.4, 598.6, 627.1] },
      { label: 'Top tube (horizontal)',   unit: 'mm', values: [535,   550,   575,   595]   },
      { label: 'Tube de selle',           unit: 'mm', values: [490,   520,   550,   580]   },
      { label: 'Tube de direction',       unit: 'mm', values: [120,   140,   175,   205]   },
      { label: 'Angle direction',         unit: '°',  values: [71.0,  71.5,  72.0,  72.0]  },
      { label: 'Angle tube selle',        unit: '°',  values: [73.5,  73.0,  72.5,  72.5]  },
      { label: 'Bases (chainstay)',       unit: 'mm', values: [430,   430,   430,   430]   },
      { label: 'Empattement',             unit: 'mm', values: [1008.9,1014.5,1029.6,1049.8]},
      { label: 'Drop BB',                 unit: 'mm', values: [70,    70,    70,    70]    },
      { label: 'Hauteur BB',              unit: 'mm', values: [285,   285,   285,   285]   },
      { label: 'Front center',            unit: 'mm', values: [593.8, 599.4, 614.5, 634.5] },
      { label: 'Offset fourche',          unit: 'mm', values: [50,    50,    50,    50]    },
      { label: 'Longueur fourche',        unit: 'mm', values: [397,   397,   397,   397]   },
      { label: 'Trail',                   unit: 'mm', values: [69.3,  66.1,  62.7,  62.7]  },
      { label: 'Standover (700C×53C)',    unit: 'mm', values: [776.4, 793.4, 833.4, 863.9] },
      { label: 'Standover (650B×2,1")',   unit: 'mm', values: [766.4, 783.4, 823.4, 853.9] },
    ],
    weightPerSize: ['—', '1230g', '1280g', '—'],
  },
  'lcr-018-d': {
    sizes: ['47', '50', '52', '54', '56', '58'],
    heightReco: ['156–165 cm', '166–172 cm', '173–179 cm', '180–186 cm', '187–193 cm', '194–199 cm'],
    rows: [
      { label: 'Reach',                unit: 'mm', values: [365,   371,   377,   383,   389,   396]   },
      { label: 'Stack',                unit: 'mm', values: [519.6, 538.1, 552,   569,   586.8, 605.8] },
      { label: 'Top tube (horizontal)',unit: 'mm', values: [503.9, 520,   535,   549.7, 563.1, 579.2] },
      { label: 'Tube de selle',        unit: 'mm', values: [440,   460,   480,   500,   518,   530]   },
      { label: 'Tube de direction',    unit: 'mm', values: [107,   125,   137,   157,   172,   194]   },
      { label: 'Angle direction',      unit: '°',  values: [70.9,  71.3,  72.0,  72.0,  72.6,  72.6]  },
      { label: 'Angle tube selle',     unit: '°',  values: [75.0,  74.5,  74.0,  73.7,  73.5,  73.2]  },
      { label: 'Bases (chainstay)',    unit: 'mm', values: [415,   415,   415,   415,   415,   415]   },
      { label: 'Empattement',          unit: 'mm', values: [983.3, 992.0, 992.2, 1004.8,1006.3,1020.3]},
      { label: 'Drop BB',              unit: 'mm', values: [78,    78,    78,    76,    76,    74]    },
      { label: 'Hauteur BB',           unit: 'mm', values: [274,   274,   274,   276,   276,   278]   },
      { label: 'Front center',         unit: 'mm', values: [580.9, 589.5, 589.8, 601.6, 603.1, 606.4] },
      { label: 'Offset fourche',       unit: 'mm', values: [51,    51,    51,    51,    47,    47]    },
      { label: 'Longueur fourche',     unit: 'mm', values: [378,   378,   378,   378,   378,   378]   },
      { label: 'Trail',                unit: 'mm', values: [67.9,  65.3,  60.7,  60.7,  61.0,  61.0]  },
      { label: 'Standover (700×32C)',  unit: 'mm', values: [713.5, 740.5, 758.6, 779.4, 797.0, 812.5] },
      { label: 'Insert tige de selle', unit: 'mm', values: [160,   160,   160,   170,   200,   200]   },
    ],
    weightPerSize: ['1040g', '1070g', '1100g', '1130g', '1160g', '1190g'],
  },
};

const FRAME_HANDLEBAR_MAP = {
  'lcr-018-d': {
    '49': ['HBR17 380×100'],
    '50': ['HBR17 380×100'],
    '52': ['HBR17 380×100', 'HBR17 400×100'],
    '54': ['HBR17 400×100', 'HBR17 400×110'],
    '56': ['HBR17 400×110', 'HBR17 420×110'],
    '58': ['HBR17 420×110'],
  },
  'lcg071': {
    '49': ['HBR08 400×90'],
    '52': ['HBR08 420×100'],
    '55': ['HBR08 420×110'],
  },
  'lcgo074-d': {
    '49': ['HBR08 400×90'],
    '52': ['HBR08 420×100'],
    '55': ['HBR08 420×110'],
  },
};

function resolveWeight(handle, selectedOptions, variant) {
  const lowerHandle = handle?.toLowerCase() || '';
  const matchKey = Object.keys(PRODUCT_WEIGHTS).find(k => lowerHandle.startsWith(k));
  const map = matchKey ? PRODUCT_WEIGHTS[matchKey] : null;
  if (map) {
    for (const val of Object.values(selectedOptions)) {
      const key = parseInt(String(val), 10);
      if (map[key]) return map[key];
    }
  }
  return variant?.weight > 0 ? `${variant.weight}${variant.weightUnit.toLowerCase()}` : 'N/A';
}

const getHexColor = (colorName) => {
  const normalized = colorName.toLowerCase();
  for (const [key, hex] of Object.entries(colorDictionary)) {
    if (normalized.includes(key)) return hex;
  }
  return '#3F3F46';
};

export default function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem, loading: cartLoading } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [activeTab, setActiveTab] = useState('description');

  useEffect(() => {
    async function fetchProductData() {
      try {
        const data = await getProductByHandle(id);
        if (data) {
          setProduct(data);
          const defaultOptions = {};
          if (data.options) {
            data.options.forEach(opt => {
              defaultOptions[opt.name] = opt.values[0];
            });
          }
          setSelectedOptions(defaultOptions);
        } else {
          setFetchError(true);
        }
      } catch (error) {
        console.error("Erreur critique lors du traitement du produit :", error);
        setFetchError(true);
      } finally {
        setLoading(false);
      }
    }

    if (id) { fetchProductData(); setActiveTab('description'); }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen page-shell flex items-center justify-center text-white">
        <span className="font-azeret text-xs text-zinc-600 uppercase tracking-widest animate-pulse">
          Téléchargement des spécifications de la pièce...
        </span>
      </div>
    );
  }

  if (fetchError || !product) {
    return (
      <div className="min-h-screen page-shell flex flex-col items-center justify-center text-white space-y-4">
        <span className="font-azeret text-xs text-red-400 uppercase tracking-widest">
          {fetchError ? 'ERREUR : Connexion à Shopify impossible' : 'ERREUR : COMPOSANT INTROUVABLE DANS LA MATRICE'}
        </span>
        <button
          onClick={() => navigate('/catalogue')}
          className="text-xs font-azeret text-zinc-500 uppercase tracking-widest underline hover:text-white transition-colors"
        >
          Retour au catalogue
        </button>
      </div>
    );
  }

  const currentVariant = product.variants?.edges?.find(({ node }) => {
    return node.selectedOptions.every(
      opt => selectedOptions[opt.name] === opt.value
    );
  })?.node;

  const price = currentVariant ? Math.round(parseFloat(currentVariant.price.amount)) : "N/A";
  const weight = resolveWeight(product.handle, selectedOptions, currentVariant);
  const imageNodes = product.images?.edges?.map(e => e.node) || [];
  const images = imageNodes.map(n => n.url);
  const mainTag = product.tags?.find(t => !t.includes(':')) || "NEC SPEC";
  const weightLabel = product.productType === 'wheel' ? 'Poids de la Paire' : 'Poids Cadre';

  const handleOptionChange = (optionName, value) => {
    setSelectedOptions({ ...selectedOptions, [optionName]: value });
  };

  return (
    <div className="min-h-screen page-shell text-white pt-24 pb-20 relative">

      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      <div className="relative z-10 max-w-[1600px] mx-auto px-5 sm:px-10 lg:px-15">

        <button
          onClick={() => navigate('/catalogue')}
          className="flex items-center gap-2 font-azeret text-xs uppercase text-zinc-500 hover:text-white transition-colors mt-5 mb-8 group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          <span>Retour au Catalogue</span>
        </button>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">

          <div className="w-full lg:w-3/5 space-y-4">
            <div className="bg-[#111213] border border-[#3A3A3A] aspect-[4/3] relative flex items-center justify-center p-8 group overflow-hidden rounded-sm">
              <div className="absolute top-6 left-6 font-azeret text-[9px] text-zinc-500 bg-white/[0.03] border border-white/5 px-2 py-0.5 tracking-wider uppercase">
                {mainTag}
              </div>

              <img
                src={images[activeImageIndex] || "/assets/placeholder.png"}
                alt={product.title}
                onError={(e) => { e.target.onerror = null; e.target.src = '/assets/placeholder.png'; }}
                className="max-h-full max-w-full object-contain transform group-hover:scale-102 transition-transform duration-500"
              />
              <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-emerald-400 to-cyan-400" />
            </div>

            {images.length > 1 && (
              <div className="flex gap-4 overflow-x-auto pt-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-24 h-20 bg-[#111213] border p-2 flex items-center justify-center transition-all rounded-none shrink-0 ${
                      activeImageIndex === idx ? 'border-white bg-zinc-900' : 'border-white/5 hover:border-white/20'
                    }`}
                  >
                    <img src={img} alt="miniature" loading="lazy" className="max-h-full max-w-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="w-full lg:w-2/5 flex flex-col justify-between space-y-10">
            <div className="space-y-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-heming font-black uppercase tracking-tight leading-none mb-3">
                  {product.title}
                </h1>
                <span className="text-3xl font-heming font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500">
                  {price}€
                </span>
              </div>

              {product.handle?.toLowerCase() !== 'lcr-018-d' && (
                <p className="font-outfit text-[15px] font-azeret font-light text-zinc-300 leading-7 border-b border-white/10 pb-6 tracking-[0.02em]">
                  {product.description}
                </p>
              )}

              <div className="space-y-6">
                {product.options?.map((option) => {
                  const isColor = option.name.toLowerCase().includes('coul') || option.name.toLowerCase().includes('color');

                  const isOptionAvailable = (optName, optVal) =>
                    product.variants?.edges?.some(({ node }) =>
                      node.availableForSale &&
                      node.selectedOptions.some(o => o.name === optName && o.value === optVal)
                    );

                  return (
                    <div key={option.name} className="space-y-3">
                      <span className="block font-azeret text-[11px] text-zinc-500 uppercase tracking-widest">
                        {option.name}
                      </span>

                      {isColor ? (
                        <div className="flex gap-3 flex-wrap">
                          {option.values.map((val) => {
                            const isSelected = selectedOptions[option.name] === val;
                            return (
                              <button
                                key={val}
                                title={val}
                                onClick={() => handleOptionChange(option.name, val)}
                                className={`w-8 h-8 rounded-full border transition-all flex items-center justify-center p-0.5 ${
                                  isSelected ? 'border-emerald-400 scale-110 shadow-[0_0_15px_rgba(52,211,153,0.3)]' : 'border-white/10 hover:border-white/30'
                                }`}
                              >
                                <div className="w-full h-full rounded-full" style={{ backgroundColor: getHexColor(val) }} />
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <>
                          <div className="flex gap-2 flex-wrap -skew-x-6">
                            {option.values.map((val) => {
                              const isSelected = selectedOptions[option.name] === val;
                              const available = isOptionAvailable(option.name, val);
                              return (
                                <button
                                  key={val}
                                  disabled={!available}
                                  onClick={() => available && handleOptionChange(option.name, val)}
                                  className={`px-5 py-2 font-azeret text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                                    !available
                                      ? 'opacity-25 cursor-not-allowed line-through bg-white/[0.01] text-zinc-600 border border-white/5'
                                      : isSelected
                                      ? 'bg-white text-black font-black'
                                      : 'bg-white/[0.02] text-zinc-400 border border-white/10 hover:bg-white/5 hover:text-white'
                                  }`}
                                >
                                  <div className="skew-x-6">{val}</div>
                                </button>
                              );
                            })}
                          </div>
                          {(() => {
                            const mapKey = Object.keys(FRAME_HANDLEBAR_MAP).find(k => product.handle?.toLowerCase().startsWith(k));
                            const map = mapKey ? FRAME_HANDLEBAR_MAP[mapKey] : null;
                            if (!map) return null;
                            const sizeVal = selectedOptions[option.name];
                            const numVal = parseInt(String(sizeVal), 10).toString();
                            const handlebars = map[sizeVal] || map[numVal];
                            if (!handlebars) return null;
                            return (
                              <div className="mt-3 flex items-center gap-3 bg-white/[0.02] border border-white/5 px-4 py-2.5">
                                <span className="font-azeret text-[9px] uppercase tracking-widest text-zinc-600 shrink-0">Guidon inclus</span>
                                <div className="w-px h-3 bg-white/10 shrink-0" />
                                <div className="flex gap-3 flex-wrap">
                                  {handlebars.map((h, i) => (
                                    <span key={i} className="font-azeret text-[10px] text-zinc-300">{h}</span>
                                  ))}
                                </div>
                              </div>
                            );
                          })()}
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="space-y-6 pt-6 border-t border-white/10">
              <div className="grid grid-cols-2 gap-4 bg-[#111213]/40 border border-[#3A3A3A] p-4 font-azeret">
                <div className="border-l-2 border-zinc-700 pl-3">
                  <span className="block text-[9px] text-zinc-500 uppercase tracking-widest mb-0.5">{weightLabel}</span>
                  <span className="text-sm font-medium text-white">{weight}</span>
                </div>
                <div className="border-l-2 border-zinc-700 pl-3">
                  <span className="block text-[9px] text-zinc-500 uppercase tracking-widest mb-0.5">Statut stock</span>
                  <span className={`text-sm font-medium uppercase tracking-tight ${currentVariant?.availableForSale ? 'text-emerald-400' : 'text-red-400'}`}>
                    {currentVariant?.availableForSale ? 'DISPONIBLE' : 'RUPTURE'}
                  </span>
                </div>
              </div>

              <button
                type="button"
                disabled={!currentVariant?.availableForSale || cartLoading}
                onClick={() => currentVariant && addItem(currentVariant.id)}
                className="w-full relative hover:bg-zinc-200 hover:text-zinc-900 bg-cyan-300/30 text-zinc-200 font-azeret border border-white/10 transition-colors duration-300 py-5 flex items-center justify-center gap-4 overflow-hidden group disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.8)_50%,transparent_75%)] translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-700 ease-in-out" />
                <ShoppingCart size={16} className="relative z-10" />
                <span className="font-heming text-xs uppercase tracking-[0.2em] relative z-10 pt-0.5 font-bold">
                  {cartLoading ? "Ajout en cours..." : currentVariant?.availableForSale ? "Ajouter au panier" : "Indisponible"}
                </span>
              </button>
            </div>

          </div>
        </div>

        {/* ===== CONTENU BAS DE PAGE ===== */}
        {(() => {
          const descKey  = Object.keys(PRODUCT_DESCRIPTIONS).find(k => product.handle?.toLowerCase().startsWith(k));
          const desc     = descKey  ? PRODUCT_DESCRIPTIONS[descKey]  : null;
          const specKey  = Object.keys(PRODUCT_SPECS).find(k => product.handle?.toLowerCase().startsWith(k));
          const specs    = specKey  ? PRODUCT_SPECS[specKey]          : null;
          const geoKey   = Object.keys(PRODUCT_GEOMETRY).find(k => product.handle?.toLowerCase().startsWith(k));
          const geo      = geoKey   ? PRODUCT_GEOMETRY[geoKey]        : null;
          const tableKey = Object.keys(PRODUCT_GEOMETRY_TABLE).find(k => product.handle?.toLowerCase().startsWith(k));
          const geoTable = tableKey ? PRODUCT_GEOMETRY_TABLE[tableKey]: null;

          const SpecsGrid = ({ data }) => (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#3A3A3A] border border-[#3A3A3A]">
              {data.map((group, gi) => (
                <div key={gi} className="bg-[#111213] p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-1 h-4 bg-gradient-to-b from-emerald-400 to-cyan-400" />
                    <span className="font-azeret text-[10px] uppercase tracking-[0.35em] text-zinc-400 font-bold">{group.category}</span>
                  </div>
                  <div>
                    {group.specs.map((spec, si) => (
                      <div key={si} className={`flex gap-4 py-3 ${si < group.specs.length - 1 ? 'border-b border-white/[0.04]' : ''}`}>
                        <span className="font-azeret text-[10px] uppercase tracking-widest text-zinc-600 w-36 shrink-0 pt-0.5">{spec.label}</span>
                        <span className="font-azeret text-xs text-zinc-200 leading-relaxed">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          );

          const GeoPillars = ({ data }) => (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#3A3A3A] border border-[#3A3A3A]">
              {data.map((pillar, i) => (
                <div key={i} className="bg-[#111213] p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-1 h-4 bg-gradient-to-b from-emerald-400 to-cyan-400 shrink-0" />
                    <span className="font-heming text-sm uppercase tracking-tight text-white font-black">{pillar.title}</span>
                  </div>
                  <p className="font-azeret text-xs text-zinc-400 leading-relaxed pl-4">{pillar.body}</p>
                </div>
              ))}
            </div>
          );

          const SectionTitle = ({ label }) => (
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px flex-1 bg-white/10" />
              <h2 className="font-heming text-xs uppercase tracking-[0.4em] text-zinc-500">{label}</h2>
              <div className="h-px flex-1 bg-white/10" />
            </div>
          );

          if (!desc) {
            return (
              <>
                {specs && (
                  <div className="mt-20 mb-10">
                    <SectionTitle label="Spécifications techniques" />
                    <SpecsGrid data={specs} />
                  </div>
                )}
                {geo && (
                  <div className="mt-16 mb-10">
                    <SectionTitle label="Philosophie de géométrie" />
                    <GeoPillars data={geo} />
                  </div>
                )}
              </>
            );
          }

          return (
            <div className="mt-20 mb-10">
              <div className="flex border-b border-white/10 mb-10">
                {[['description', 'Description'], ['fiche', 'Fiche Technique']].map(([tab, label]) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-8 py-3 font-azeret text-xs uppercase tracking-widest font-bold transition-all duration-200 border-b-2 -mb-px ${
                      activeTab === tab
                        ? 'text-white border-white'
                        : 'text-zinc-500 border-transparent hover:text-zinc-300'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {activeTab === 'description' && (
                <div className="space-y-12">
                  <div className="max-w-3xl space-y-4">
                    <p className="font-azeret text-sm text-zinc-300 leading-relaxed">{desc.intro}</p>
                    {desc.weightNote && (
                      <p className="font-azeret text-[11px] text-zinc-500 border-l-2 border-white/10 pl-3">{desc.weightNote}</p>
                    )}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#3A3A3A] border border-[#3A3A3A]">
                    {desc.highlights.map((h, i) => (
                      <div key={i} className="bg-[#111213] p-6 md:p-8">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-1 h-4 bg-gradient-to-b from-emerald-400 to-cyan-400 shrink-0" />
                          <span className="font-heming text-sm uppercase tracking-tight text-white font-black">{h.title}</span>
                        </div>
                        <p className="font-azeret text-xs text-zinc-400 leading-relaxed pl-4">{h.body}</p>
                      </div>
                    ))}
                  </div>
                  {geo && (
                    <div>
                      <SectionTitle label="Philosophie de géométrie" />
                      <GeoPillars data={geo} />
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'fiche' && (
                <div className="space-y-12">
                  {specs && (
                    <div>
                      <SectionTitle label="Spécifications techniques" />
                      <SpecsGrid data={specs} />
                    </div>
                  )}
                  {geoTable && (
                    <div>
                      <SectionTitle label="Tableau de géométrie" />
                      <div className="overflow-x-auto border border-[#3A3A3A]">
                        <table className="w-full font-azeret text-xs border-collapse min-w-[720px]">
                          <thead>
                            <tr className="bg-white/[0.03] border-b border-white/10">
                              <th className="text-left px-4 py-3 text-zinc-500 uppercase tracking-widest text-[10px] font-bold w-44">Mesure</th>
                              {geoTable.sizes.map(s => (
                                <th key={s} className="text-center px-3 py-3 text-zinc-300 uppercase tracking-widest text-[10px] font-bold">{s} cm</th>
                              ))}
                            </tr>
                            {geoTable.heightReco.length > 0 && (
                              <tr className="bg-emerald-950/20 border-b border-white/5">
                                <td className="px-4 py-2 text-zinc-600 text-[9px] uppercase tracking-widest">Taille pilote</td>
                                {geoTable.heightReco.map((h, i) => (
                                  <td key={i} className="text-center px-3 py-2 text-zinc-500 text-[9px]">{h}</td>
                                ))}
                              </tr>
                            )}
                            <tr className="border-b border-white/10">
                              <td className="px-4 py-2 text-zinc-600 text-[9px] uppercase tracking-widest">Poids frameset</td>
                              {geoTable.weightPerSize.map((w, i) => (
                                <td key={i} className="text-center px-3 py-2 text-zinc-300 text-[10px] font-medium">{w}</td>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {geoTable.rows.map((row, ri) => (
                              <tr key={ri} className={`border-b border-white/[0.04] ${ri % 2 === 0 ? 'bg-[#111213]' : 'bg-white/[0.015]'}`}>
                                <td className="px-4 py-2.5 text-zinc-500 text-[10px] uppercase tracking-wider">{row.label}</td>
                                {row.values.map((v, vi) => (
                                  <td key={vi} className="text-center px-3 py-2.5 text-zinc-200 text-xs tabular-nums">{v}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })()}

        {/* ===== VIDÉOS ===== */}
        {(() => {
          const vidKey = Object.keys(PRODUCT_VIDEOS).find(k => product.handle?.toLowerCase().startsWith(k));
          const videos = vidKey ? PRODUCT_VIDEOS[vidKey] : null;
          if (!videos) return null;
          return (
            <div className="mt-16 mb-10">
              <div className="flex items-center gap-4 mb-10">
                <div className="h-px flex-1 bg-white/10" />
                <h2 className="font-heming text-xs uppercase tracking-[0.4em] text-zinc-500">Vidéos</h2>
                <div className="h-px flex-1 bg-white/10" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {videos.map((video, i) => (
                  <div key={i} className="bg-[#111213] border border-white/5 overflow-hidden">
                    <div className="relative w-full" style={{ paddingTop: '56.25%' }}>
                      <iframe
                        src={`https://www.youtube.com/embed/${video.id}`}
                        title={video.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="absolute inset-0 w-full h-full"
                      />
                    </div>
                    <div className="px-4 py-3 border-t border-white/5">
                      <span className="font-azeret text-[10px] uppercase tracking-widest text-zinc-500">{video.title}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })()}

      </div>
    </div>
  );
}

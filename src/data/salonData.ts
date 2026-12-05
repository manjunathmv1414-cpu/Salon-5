import {
  BeautyProduct,
  BridalPackage,
  GalleryItem,
  GlowCategory,
  GuestReview,
  HairStudioTab,
  JournalArticle,
  OfferItem,
  ServiceCategory,
} from '../types';

import heroIndianBeautyImg from '../assets/images/hero_indian_beauty_1795602772584.jpg';
import bridalRoyalImg from '../assets/images/bridal_royal_portrait_1795602774478.jpg';
import bridalDetailImg from '../assets/images/bridal_detail_makeup_1795602774775.jpg';
import hairWavesImg from '../assets/images/hair_artistry_waves_1795602776182.jpg';
import hairSalonImg from '../assets/images/hair_styling_salon_1795602775538.jpg';
import spaSanctuaryImg from '../assets/images/spa_sanctuary_wide_1795602780041.jpg';
import spaBotanicalsImg from '../assets/images/spa_ritual_botanicals_1795602779346.jpg';
import nailMacroImg from '../assets/images/nail_artistry_macro_1795602780459.jpg';
import facialGlowImg from '../assets/images/facial_glow_ritual_1795602782105.jpg';
import beautyFlatlayImg from '../assets/images/beauty_essentials_flatlay_1795602784018.jpg';
import salonInteriorImg from '../assets/images/salon_interior_lounge_1795602783970.jpg';

export const IMAGES = {
  heroIndianBeauty: heroIndianBeautyImg,
  bridalRoyal: bridalRoyalImg,
  bridalDetail: bridalDetailImg,
  hairWaves: hairWavesImg,
  hairSalon: hairSalonImg,
  spaSanctuary: spaSanctuaryImg,
  spaBotanicals: spaBotanicalsImg,
  nailMacro: nailMacroImg,
  facialGlow: facialGlowImg,
  beautyFlatlay: beautyFlatlayImg,
  salonInterior: salonInteriorImg,
} as const;

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export const SALON_CONTACT = {
  brand: 'Aaranya',
  tagline: 'Your Beauty. Your Ritual. Your Signature.',
  phoneDisplay: '+91 22 4892 7410',
  phoneHref: 'tel:+912248927410',
  whatsappNumber: '919820417410',
  whatsappDisplay: '+91 98204 17410',
  email: 'concierge@aaranyaatelier.in',
  instagramHandle: '@aaranya.atelier',
  addressLine1: '14th Road, Off Pali Hill, Bandra West',
  addressLine2: 'Mumbai, Maharashtra 400050',
  mapsUrl: 'https://maps.google.com/?q=Pali+Hill+Bandra+West+Mumbai',
  hours: [
    { days: 'Tuesday – Sunday', time: '10:00 AM – 8:30 PM' },
    { days: 'Monday', time: '11:00 AM – 7:00 PM' },
  ],
  stylists: [
    'No Preference (First Available Senior Artist)',
    'Meera Deshmukh — Creative Hair Director',
    'Kavya Nair — Lead Bridal & Makeup Artist',
    'Rohan Kulkarni — Master Colourist',
    'Ananya Sen — Senior Dermal & Spa Therapist',
  ],
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'hair',
    index: '01',
    title: 'Hair Artistry',
    shortTitle: 'Hair',
    tagline: 'Precision cutting, dimensional Indian colour, and restorative scalp rituals.',
    summary:
      'From precision haircuts to expressive styling, explore hair services designed to complement your personality and individual look.',
    editorialIntro:
      'Every texture carries its own movement. Our hair studio begins with an unhurried consultation around your face geometry, natural density, and everyday routine—crafting silhouettes and luminous colour that grow out gracefully.',
    ctaLabel: 'Explore Hair Services',
    image: IMAGES.hairWaves,
    secondaryImage: IMAGES.hairSalon,
    imageAlt: 'Indian woman with voluminous glossy dark hair and subtle sunlit caramel balayage waves',
    startingPrice: 1400,
    offeringsList: [
      'Precision Haircuts',
      'Signature Blowouts & Styling',
      'Dimensional Balayage & Colour',
      'Root Touch-Up & Gloss',
      'Keratin & Smoothening Care',
      'Botanical Hair Spa',
    ],
    treatments: [
      {
        id: 'hair-cut-signature',
        name: 'Signature Consultation & Haircut',
        group: 'Haircuts',
        duration: '60 mins',
        price: 1800,
        description:
          'Tailored wash, scalp relaxation massage, precision cut sculpted to natural fall, and polished blowout finish.',
        highlights: ['Face-framing geometry', 'Texture balancing', 'Home-styling guidance'],
      },
      {
        id: 'hair-styling-editorial',
        name: 'Editorial Blowout & Occasion Waves',
        group: 'Hair Styling',
        duration: '50 mins',
        price: 1400,
        description:
          'Sculpted bouncy waves, sleek glass-hair finishes, or festive floral chignons styled for long-lasting hold.',
        highlights: ['Heat-protected prep', 'Humidity-resistant finish', 'Custom pinning available'],
      },
      {
        id: 'hair-colour-balayage',
        name: 'Sunlit Caramel & Espresso Balayage',
        group: 'Hair Colour',
        duration: '150 mins',
        price: 7500,
        priceLabel: 'From ₹7,500',
        description:
          'Hand-painted warm ribbons blended seamlessly into rich Indian dark bases for soft dimension without harsh regrowth lines.',
        highlights: ['Ammonia-free gloss tone', 'Bond-protecting additive', 'Custom shade mapping'],
      },
      {
        id: 'hair-colour-global',
        name: 'Luminous Global Hair Colour',
        group: 'Hair Colour',
        duration: '110 mins',
        price: 5200,
        priceLabel: 'From ₹5,200',
        description:
          'Rich root-to-tip coverage with multi-tonal shine and post-colour cuticle sealing mask.',
        highlights: ['Full grey coverage option', 'Silky lustre seal', 'Custom undertone match'],
      },
      {
        id: 'hair-treatment-smooth',
        name: 'Silk-Infusion Frizz Control & Smoothening',
        group: 'Hair Treatments',
        duration: '150 mins',
        price: 6800,
        priceLabel: 'From ₹6,800',
        description:
          'Formaldehyde-free smoothing care tailored for humid Indian weather, retaining natural volume while taming frizz.',
        highlights: ['Soft natural movement', 'Reduced daily styling time', 'Nourishing amino complex'],
      },
      {
        id: 'hair-spa-ritual',
        name: 'Deep Botanical Scalp & Hair Spa',
        group: 'Hair Spa',
        duration: '65 mins',
        price: 2600,
        description:
          'Warm hibiscus and argan oil scalp infusion, micro-mist steam therapy, and slow pressure-point massage.',
        highlights: ['Micro-mist hydration', 'Tension-relieving massage', 'Restored softness & sheen'],
      },
    ],
    benefits: [
      'One-on-one texture and face-shape consultation before every appointment',
      'Bond-respecting colour formulas suited to rich Indian hair undertones',
      'Unhurried wash-house rituals with warm towels and calming scalp massage',
    ],
    faqs: [
      {
        question: 'How do I choose between highlights and balayage for dark Indian hair?',
        answer:
          'Balayage is hand-painted for soft, sunlit dimension with gentle grow-out, whereas traditional foil highlights create brighter, more uniform lift from the roots. During your consultation, our colourist assesses your hair history and undertone to recommend the ideal shade.',
      },
      {
        question: 'Can I book a hair spa on the same day as my haircut?',
        answer:
          'Yes. Pairing our Deep Botanical Hair Spa with a precision haircut is one of our most requested combinations and adds approximately 45 minutes to your visit.',
      },
    ],
  },
  {
    id: 'nails',
    index: '02',
    title: 'Nail Artistry',
    shortTitle: 'Nails',
    tagline: 'Minimalist luxury manicures, sculpted extensions, and refined nail art.',
    summary:
      'Discover beautiful nail artistry, polished finishes, and grooming experiences that add a refined touch to your personal style.',
    editorialIntro:
      'Clean cuticle work, architectural shaping, and luminous colour are the quiet signature of well-groomed hands. Our nail studio blends hygienic precision with editorial artistry—from sheer rose-nude finishes to delicate gold-foil festive accents.',
    ctaLabel: 'Discover Nail Services',
    image: IMAGES.nailMacro,
    secondaryImage: IMAGES.salonInterior,
    imageAlt: 'Macro photograph of manicured Indian hands with sheer rose-nude gel polish and 24k gold leaf accents',
    startingPrice: 950,
    offeringsList: [
      'Signature Spa Manicure',
      'Botanical Pedicure',
      'Gel Polish Finish',
      'Soft-Gel & Acrylic Extensions',
      'Minimalist & Bridal Nail Art',
      'Cuticle & Nail Strengthening',
    ],
    treatments: [
      {
        id: 'nail-manicure-classic',
        name: 'Aaranya Velvet Spa Manicure',
        group: 'Manicure',
        duration: '45 mins',
        price: 1100,
        description:
          'Detailed nail shaping, gentle cuticle care, warm sugar-almond exfoliation, nourishing hand massage, and high-gloss polish.',
        highlights: ['Sanitised single-use files', 'Warm paraffin wrap option', 'Cuticle oil finish'],
      },
      {
        id: 'nail-pedicure-spa',
        name: 'Warm Botanical Foot & Pedicure Ritual',
        group: 'Pedicure',
        duration: '60 mins',
        price: 1650,
        description:
          'Rose-salt soak, heel smoothing, lower-leg pressure massage with aromatic balm, and meticulous polish application.',
        highlights: ['Fresh herbal foot soak', 'Gentle callus buffing', 'Relaxing calf massage'],
      },
      {
        id: 'nail-gel-polish',
        name: 'Luminous Gel Colour Manicure',
        group: 'Manicure',
        duration: '50 mins',
        price: 1450,
        description:
          'Chip-resistant mirror-shine gel manicure curated across warm neutrals, deep vermilions, and translucent rose shades.',
        highlights: ['LED cured high gloss', 'Gentle soak-off care', 'Over 80 curated shades'],
      },
      {
        id: 'nail-extensions-soft',
        name: 'Sculpted Soft-Gel Nail Extensions',
        group: 'Nail Extensions',
        duration: '90 mins',
        price: 3200,
        description:
          'Lightweight, natural-feeling almond, oval, or square extensions finished with your chosen solid gel colour.',
        highlights: ['Balanced apex structure', 'Natural lightweight feel', 'Custom length & shape'],
      },
      {
        id: 'nail-art-editorial',
        name: 'Editorial & Bridal Nail Artistry',
        group: 'Nail Art',
        duration: '75 mins',
        price: 2200,
        priceLabel: 'From ₹2,200',
        description:
          'Bespoke micro-French tips, 24k gold-leaf accents, pearl glazing, or fine hand-painted bridal motifs.',
        highlights: ['Custom motif design', 'Outfit-matched tones', 'Delicate metallic detailing'],
      },
    ],
    benefits: [
      'Hospital-grade tool sterilisation and fresh buffers for every guest',
      'Wide curation of flattering undertones for Indian skin complexions',
      'Calm, ventilated nail lounge designed for relaxed conversation or quiet rest',
    ],
    faqs: [
      {
        question: 'How long do soft-gel nail extensions typically last?',
        answer:
          'With mindful everyday care and regular cuticle oil application, soft-gel extensions generally stay neat for 3 to 4 weeks before an infill or gentle soak-off removal.',
      },
      {
        question: 'Do you offer bridal nail trials matched to wedding outfits?',
        answer:
          'Yes. You are welcome to bring a swatch or photograph of your bridal lehenga or saree so our nail artist can recommend complementary nudes, shimmers, or fine gold accents.',
      },
    ],
  },
  {
    id: 'facials',
    index: '03',
    title: 'Skincare & Facials',
    shortTitle: 'Facials',
    tagline: 'Unhurried dermal rituals designed around natural skin comfort and luminosity.',
    summary:
      'Explore facial and skincare experiences designed around different skin-care preferences and individual beauty needs.',
    editorialIntro:
      'Skin flourishes when treated with patience rather than haste. In our softly lit facial suites, every treatment begins with an attentive skin check—pairing gentle exfoliation, soothing lymphatic touch, and botanical hydration tailored to how your skin feels today.',
    ctaLabel: 'Explore Facial Treatments',
    image: IMAGES.facialGlow,
    secondaryImage: IMAGES.spaBotanicals,
    imageAlt: 'Indian woman relaxing peacefully during a warm sunlit salon facial ritual with golden serum',
    startingPrice: 1800,
    offeringsList: [
      'Deep Cleansing Clean-Up',
      'Classic Balancing Facial',
      'Intensive Hydration Ritual',
      'Rejuvenating Glow Facial',
      'Kansa & Sculpting Massage Facial',
      'Specialised Pre-Event Skincare',
    ],
    treatments: [
      {
        id: 'facial-cleanup',
        name: 'Essential Pore-Refining Clean-Up',
        group: 'Everyday Skincare',
        duration: '40 mins',
        price: 1800,
        description:
          'Gentle double cleanse, enzymatic steam exfoliation, careful extraction where needed, and calming botanical mask.',
        highlights: ['Breathable clean feel', 'Non-stripping cleansers', 'Ideal monthly upkeep'],
      },
      {
        id: 'facial-hydration',
        name: 'Dew & Barrier Hydration Facial',
        group: 'Hydration Treatments',
        duration: '60 mins',
        price: 3200,
        description:
          'Designed for tired, air-conditioned, or travel-fatigued skin using layered hyaluronic serums and cooling rose-quartz strokes.',
        highlights: ['Multi-layer moisture lock', 'Soothing rose-quartz ritual', 'Supple dewy finish'],
      },
      {
        id: 'facial-kansa-glow',
        name: 'Saffron & Kansa Wand Rejuvenating Facial',
        group: 'Rejuvenating Facials',
        duration: '75 mins',
        price: 4500,
        description:
          'Traditional Indian bronze kansa facial massage with saffron-infused botanical nectar to ease facial tension and awaken radiance.',
        highlights: ['Traditional kansa sculpting', 'Neck & shoulder release', 'Warm saffron botanical oil'],
      },
      {
        id: 'facial-specialised',
        name: 'Bespoke Pre-Celebration Luminosity Ritual',
        group: 'Specialised Facials',
        duration: '80 mins',
        price: 5400,
        description:
          'A calm, gentle brightening and plumping facial tailored 5–7 days ahead of weddings, shoots, or evening occasions.',
        highlights: ['Gentle lactic radiance polish', 'Lymphatic drainage massage', 'Makeup-ready smooth canvas'],
      },
    ],
    benefits: [
      'Private, quiet facial suites with warm linen and soft ambient lighting',
      'Every treatment is adjusted to skin sensitivity after an in-person check',
      'Focus on barrier comfort, gentle touch, and natural radiance—never harsh over-exfoliation',
    ],
    faqs: [
      {
        question: 'How many days before a wedding or party should I book a facial?',
        answer:
          'We recommend scheduling a brightening or hydration facial 4 to 7 days prior to your event so your skin settles comfortably and looks fresh under makeup.',
      },
      {
        question: 'Are your facials suitable for sensitive skin?',
        answer:
          'Yes. Please share any skin sensitivities or active topical routines during your consultation so our therapist can choose fragrance-gentle, barrier-soothing formulas.',
      },
    ],
  },
  {
    id: 'beauty-essentials',
    index: '04',
    title: 'Beauty Essentials',
    shortTitle: 'Beauty Essentials',
    tagline: 'Refined occasion makeup, precision brow artistry, and artisanal self-care.',
    summary:
      'Discover beauty essentials and professional grooming services that help you express your personal style.',
    editorialIntro:
      'From effortless evening glamour to meticulously shaped brows and small-batch Indian botanical formulations you can carry home, Beauty Essentials brings daily elegance into focus.',
    ctaLabel: 'Explore Beauty Services',
    image: IMAGES.beautyFlatlay,
    secondaryImage: IMAGES.heroIndianBeauty,
    imageAlt: 'Editorial flatlay of amber glass saffron serum, brushed brass hair elixir, natural makeup brushes, and terracotta lipstick',
    startingPrice: 650,
    offeringsList: [
      'Party & Evening Makeup',
      'Editorial & Photoshoot Makeup',
      'Eyebrow Sculpting & Lamination',
      'Eyelash Lift & Tint',
      'Everyday Grooming Services',
      'Curated Salon Retail Essentials',
    ],
    treatments: [
      {
        id: 'beauty-party-makeup',
        name: 'Signature Evening & Party Makeup',
        group: 'Professional Makeup',
        duration: '75 mins',
        price: 6500,
        description:
          'Skin-like, luminous makeup tailored to lighting, outfit palette, and comfort—complete with soft eye definition and lash placement.',
        highlights: ['Skin-prep hydration', 'True-to-tone Indian shade matching', 'Long-wear comfortable finish'],
      },
      {
        id: 'beauty-brow-sculpt',
        name: 'Architectural Brow Sculpt & Tint',
        group: 'Eyebrow & Eyelash Services',
        duration: '30 mins',
        price: 950,
        description:
          'Precision mapping, gentle threading or tweezing, and subtle custom tint to frame the eyes naturally.',
        highlights: ['Proportion mapping', 'Soothing aloe finish', 'Natural feathered fullness'],
      },
      {
        id: 'beauty-lash-lift',
        name: 'Keratin Lash Lift & Velvet Tint',
        group: 'Eyebrow & Eyelash Services',
        duration: '55 mins',
        price: 2400,
        description:
          'Lifts and curls your natural lashes from the base for an effortlessly awake, mascara-free look.',
        highlights: ['Conditioning keratin veil', 'No extensions required', 'Low-maintenance upkeep'],
      },
      {
        id: 'beauty-grooming-ritual',
        name: 'Gentle Botanical Waxing & Grooming',
        group: 'Grooming',
        duration: '45 mins',
        price: 1200,
        priceLabel: 'From ₹1,200',
        description:
          'Comfort-focused full-arm, leg, or delicate area grooming using low-temperature botanical cream waxes and calming post-care lotion.',
        highlights: ['Single-use applicators', 'Warm botanical wax', 'Calming calendula mist'],
      },
    ],
    benefits: [
      'Skin-first makeup artistry celebrating natural Indian undertones',
      'Sanitised brushes, fresh disposables, and comfortable private grooming rooms',
      'Small-batch botanical serums and tools available at our studio counter',
    ],
    faqs: [
      {
        question: 'Does Party Makeup include hairstyling or draping?',
        answer:
          'Our Signature Evening Makeup focuses on skin prep and makeup artistry. You may easily add an Editorial Blowout, Waves, or Saree/Dupatta Draping during booking.',
      },
      {
        question: 'Can I reserve Beauty Essentials products online for studio pick-up?',
        answer:
          'Yes. Add any essential from our Beauty Essentials edit to your bag and submit a reservation request—we will hold your order ready at our Bandra studio or arrange Mumbai courier delivery.',
      },
    ],
  },
  {
    id: 'spa',
    index: '05',
    title: 'Spa & Wellness',
    shortTitle: 'Spa & Wellness',
    tagline: 'Candlelit sanctuaries, warm herbal potlis, and deeply restorative bodywork.',
    summary:
      'Step away from your everyday routine and explore relaxing spa and wellness experiences in a calming environment.',
    editorialIntro:
      'Beyond the styling floor, carved teakwood doors open onto quiet stone-and-linen suites scented with mogra, vetiver, and warm sesame oil. Here, clocks soften and every therapy is paced to restore deep stillness.',
    ctaLabel: 'Discover Spa & Wellness',
    image: IMAGES.spaSanctuary,
    secondaryImage: IMAGES.spaBotanicals,
    imageAlt: 'Serene luxury Indian spa treatment room with carved teakwood massage bed, glowing brass diyas, and floating lotus bowl',
    startingPrice: 2200,
    offeringsList: [
      'Aromatherapy Relaxation Massage',
      'Warm Herbal Potli Therapy',
      'Deep Tissue Bodywork',
      'Ubtan & Botanical Body Polish',
      'Traditional Champi Head Massage',
      'Signature Half-Day Wellness Ritual',
    ],
    treatments: [
      {
        id: 'spa-aroma-massage',
        name: 'Mogra & Sandalwood Relaxation Massage',
        group: 'Massage Experiences',
        duration: '60 / 90 mins',
        price: 3800,
        description:
          'Flowing, rhythmic palm strokes using warm custom-blended essential oils to soften muscular fatigue and quiet a busy mind.',
        highlights: ['Custom warm oil blend', 'Heated linen bed', 'Herbal ginger-tulsi infusion'],
      },
      {
        id: 'spa-potli-ritual',
        name: 'Warm Herbal Potli Compress Therapy',
        group: 'Spa Treatments',
        duration: '75 mins',
        price: 4900,
        description:
          'Hand-tied linen bundles filled with fragrant Indian herbs and warm oils pressed rhythmically along shoulders, spine, and joints.',
        highlights: ['Fresh steamed botanical potlis', 'Deep comforting warmth', 'Ideal for travel & desk tension'],
      },
      {
        id: 'spa-ubtan-polish',
        name: 'Saffron, Sandalwood & Almond Body Polish',
        group: 'Body Treatments',
        duration: '60 mins',
        price: 3600,
        description:
          'A luxurious contemporary tribute to traditional Indian ubtan—gently buffing dullness away followed by warm body butter.',
        highlights: ['Finely milled natural grains', 'Private warm rain shower', 'Velvety satin skin feel'],
      },
      {
        id: 'spa-champi',
        name: 'Royal Warm-Oil Champi & Back Release',
        group: 'Wellness Services',
        duration: '45 mins',
        price: 2200,
        description:
          'Focused scalp, neck, and upper-back ritual with warm bhringraj and sweet almond oil to dissolve everyday stress.',
        highlights: ['Warm herbal oil infusion', 'Pressure-point scalp release', 'Optional hair wash add-on'],
      },
      {
        id: 'spa-signature-escape',
        name: 'The Aaranya Sanctuary Escape',
        group: 'Wellness Services',
        duration: '120 mins',
        price: 7800,
        description:
          'Our signature two-hour immersion combining a botanical foot wash, body polish, 75-minute warm aromatherapy massage, and herbal tea.',
        highlights: ['Complete head-to-toe calm', 'Private suite immersion', 'Artisanal kahwa & dates service'],
      },
    ],
    benefits: [
      'Sound-softened private spa suites with fresh organic cotton linens',
      'Choice of pressure intensity and bespoke botanical oil blend before every ritual',
      'Complimentary warm herbal infusion in our quiet lounge before and after treatment',
    ],
    faqs: [
      {
        question: 'How early should I arrive for a spa appointment?',
        answer:
          'We invite you to arrive 15 minutes ahead of your scheduled time so you can change comfortably, enjoy a warm herbal tea, and select your preferred aroma blend without rushing.',
      },
      {
        question: 'Can pressure and oil temperature be customised?',
        answer:
          'Always. Your therapist confirms pressure preference, focus areas, and room warmth before beginning and checks in gently during the opening minutes of your ritual.',
      },
    ],
  },
  {
    id: 'bridal',
    index: '06',
    title: 'Bridal Beauty Studio',
    shortTitle: 'Bridal Makeup',
    tagline: 'Heirloom Indian bridal artistry, contemporary glamour, and bespoke wedding prep.',
    summary:
      'Make your special moments unforgettable with thoughtfully styled bridal beauty experiences designed to complement your look, outfit, and celebration.',
    editorialIntro:
      'An Indian wedding unfolds across light—morning haldi sun, glowing mehendi afternoons, candlelit pheras, and late-night receptions. Our Bridal Studio designs every brushstroke, hair ornament, and veil drape so you look unmistakably like yourself at your most radiant.',
    ctaLabel: 'Explore Bridal Experiences',
    image: IMAGES.bridalRoyal,
    secondaryImage: IMAGES.bridalDetail,
    imageAlt: 'Radiant Indian bride in embroidered crimson and antique gold lehenga with kundan jewellery and mogra floral bun',
    startingPrice: 16000,
    offeringsList: [
      'Wedding Day Bridal Makeup',
      'Engagement & Sangeet Glamour',
      'Reception Couture Styling',
      'Pre-Wedding Skincare & Hair Prep',
      'Bridal Hair & Floral Styling',
      'Complete Multi-Event Bridal Packages',
    ],
    treatments: [
      {
        id: 'bridal-wedding-day',
        name: 'Signature Wedding Day Bridal Look',
        group: 'Bridal Makeup',
        duration: '180 mins',
        price: 38000,
        description:
          'HD or Airbrush skin-true bridal makeup, custom bridal hairstyling with fresh mogra/floral setting, jewellery placement, and precision dupatta & lehenga draping.',
        highlights: ['Private bridal suite access', 'Outfit & jewellery harmony', 'Touch-up lip & blot kit'],
      },
      {
        id: 'bridal-engagement',
        name: 'Engagement & Roka Soft Glamour',
        group: 'Engagement Makeup',
        duration: '120 mins',
        price: 18500,
        description:
          'Luminous, contemporary makeup with sculpted soft waves or half-up romantic styling tailored for daytime or twilight celebrations.',
        highlights: ['Dewy photo-friendly base', 'Custom eye detailing', 'Outfit draping included'],
      },
      {
        id: 'bridal-reception',
        name: 'Reception Evening Couture Look',
        group: 'Reception Makeup',
        duration: '135 mins',
        price: 24000,
        description:
          'High-editorial sculpted glamour—smoky bronze or jewel-toned eyes, glass skin luminosity, and modern sleek or voluminous waves.',
        highlights: ['Flash-photography tested', 'Precision lash customisation', 'Statement hairstyling'],
      },
      {
        id: 'bridal-prewedding',
        name: 'Haldi & Mehendi Fresh Botanical Look',
        group: 'Pre-Wedding Beauty',
        duration: '105 mins',
        price: 16000,
        description:
          'Breathable sun-lit skin, playful braids adorned with fresh blooms, and heat-resistant setting for joyful daytime festivities.',
        highlights: ['Featherlight long-wear base', 'Fresh floral braid styling', 'Outdoor daylight balance'],
      },
    ],
    benefits: [
      'Dedicated private bridal suite with soft daylight-calibrated lighting',
      'Thoughtful look-planning around lehenga embroidery, jewellery metals, and venue lighting',
      'Calm, punctual bridal team available in-studio or on-location by enquiry',
    ],
    faqs: [
      {
        question: 'How far in advance should I reserve my wedding dates?',
        answer:
          'For peak Indian wedding months (November to February and April to May), we suggest enquiring 3 to 6 months ahead. Earlier or last-minute bookings are welcome subject to date availability.',
      },
      {
        question: 'Do you offer pre-bridal trials and consultation sessions?',
        answer:
          'Yes. Every Wedding Day or Complete Bridal Experience includes a look-planning consultation, and dedicated makeup & hair trial sessions can be scheduled 4 to 6 weeks prior to your wedding.',
      },
    ],
  },
];

export const HAIR_STUDIO_TABS: HairStudioTab[] = [
  {
    id: 'haircuts',
    title: 'Haircuts',
    subtitle: 'Architectural precision for natural Indian movement',
    description:
      'Long fluid layers, soft face-framing curtain contours, or crisp contemporary bobs—cut to hold their elegance effortlessly between salon visits.',
    startingPrice: 1800,
    duration: '60 mins',
    signatureItems: [
      { name: 'Senior Stylist Signature Cut & Blowout', price: 1800 },
      { name: 'Creative Director Restyle Consultation', price: 2800 },
      { name: 'Fringe & Face-Frame Sculpt', price: 650 },
    ],
    image: IMAGES.hairSalon,
    imageAlt: 'Master stylist finishing a glossy blowout inside Aaranya luxury Indian hair salon',
  },
  {
    id: 'hair-colour',
    title: 'Hair Colour',
    subtitle: 'Sunlit caramel, toasted espresso & warm chestnut tones',
    description:
      'Dimensional colour artistry crafted specifically for rich dark bases—lifting softly with bond protection for luminous shine and seamless grow-out.',
    startingPrice: 5200,
    duration: '120 – 160 mins',
    signatureItems: [
      { name: 'Hand-Painted Caramel Balayage', price: 7500 },
      { name: 'Global Gloss & Rich Undertone Colour', price: 5200 },
      { name: 'Root Touch-Up & Botanical Shine Seal', price: 2400 },
    ],
    image: IMAGES.hairWaves,
    imageAlt: 'Indian model showcasing lustrous dark espresso hair with sunlit warm caramel balayage ribbons',
  },
  {
    id: 'hair-styling',
    title: 'Hair Styling',
    subtitle: 'Editorial waves, sleek silk finishes & festive updos',
    description:
      'From red-carpet brushed waves to fresh-jasmine low buns and effortless everyday blowouts engineered to withstand coastal humidity.',
    startingPrice: 1400,
    duration: '45 – 75 mins',
    signatureItems: [
      { name: 'Signature Volume Blowout', price: 1400 },
      { name: 'Sculpted Editorial Waves / Curls', price: 2100 },
      { name: 'Festive & Sangeet Updo with Floral Setting', price: 3200 },
    ],
    image: IMAGES.heroIndianBeauty,
    imageAlt: 'Indian beauty model with sculpted glossy dark waves and warm sunlit styling',
  },
  {
    id: 'hair-treatments',
    title: 'Hair Treatments',
    subtitle: 'Bond repair, mirror gloss & humidity control',
    description:
      'Targeted restorative infusions designed to mend heat fatigue, tame frizz without flattening volume, and restore mirror-like softness.',
    startingPrice: 3200,
    duration: '75 – 150 mins',
    signatureItems: [
      { name: 'Intensive Bond-Repair Infusion', price: 3200 },
      { name: 'Silk-Protein Frizz Smoothening Care', price: 6800 },
      { name: 'Post-Colour Mirror Gloss Ritual', price: 2800 },
    ],
    image: IMAGES.hairWaves,
    imageAlt: 'Close-up editorial lighting highlighting mirror-like healthy dark hair shine and wave texture',
  },
  {
    id: 'hair-spa',
    title: 'Hair Spa',
    subtitle: 'Warm botanical oils, micro-mist & scalp stillness',
    description:
      'An unhurried retreat at our wash-house combining warm hibiscus-argan elixirs, gentle scalp exfoliation, micro-mist steam, and slow acupressure.',
    startingPrice: 2600,
    duration: '65 mins',
    signatureItems: [
      { name: 'Deep Botanical Scalp & Hair Spa', price: 2600 },
      { name: 'Detox Clay & Rosemary Scalp Ritual', price: 3100 },
      { name: 'Royal Warm-Oil Nourishment & Blowdry', price: 3400 },
    ],
    image: IMAGES.hairSalon,
    imageAlt: 'Relaxing hair styling and botanical hair spa service in warm walnut and brass salon suite',
  },
];

export const BRIDAL_PACKAGES: BridalPackage[] = [
  {
    id: 'engagement-beauty',
    title: 'Engagement Beauty',
    occasion: 'Roka · Ring Ceremony',
    price: 18500,
    duration: '2 Hours',
    description:
      'Fresh, sunlit elegance with luminous skin prep, soft smoky bronze eyes, sculpted waves, and effortless outfit pinning.',
    inclusions: [
      'HD soft-glam makeup & skin hydration prep',
      'Custom hairstyling & accessory setting',
      'Saree, gown, or dupatta precision draping',
      'Custom natural-look lash placement',
    ],
  },
  {
    id: 'wedding-day-bridal',
    title: 'Wedding Day Bridal',
    occasion: 'Pheras · Muhurtham',
    price: 38000,
    duration: '3 Hours',
    featured: true,
    description:
      'Our signature couture bridal ritual crafted around your heirloom lehenga, jewellery palette, and ceremony lighting—timeless in person and in portraits.',
    inclusions: [
      'HD or Airbrush Couture Bridal Makeup',
      'Bespoke Bridal Hair & fresh floral mogra setting',
      'Double dupatta, veil & heirloom jewellery setting',
      'Pre-wedding look consultation & personal touch-up kit',
    ],
  },
  {
    id: 'reception-glamour',
    title: 'Reception Glamour',
    occasion: 'Cocktail · Evening Reception',
    price: 24000,
    duration: '2.5 Hours',
    description:
      'Modern high-fashion Indian glamour designed for evening chandeliers and flash photography—bold editorial eyes or classic crimson lips.',
    inclusions: [
      'Evening couture makeup with luminous highlight',
      'Hollywood waves, sleek bun, or textured pony',
      'Precision outfit draping & jewellery styling',
      'Long-wear transfer-resistant lip curation',
    ],
  },
  {
    id: 'pre-wedding-beauty',
    title: 'Pre-Wedding Beauty',
    occasion: '4 Weeks Before Celebrations',
    price: 16000,
    duration: '3 Curated Visits',
    description:
      'A gentle month-long preparation ritual focused on natural skin luminosity, silky manageable hair, and manicured bridal hands.',
    inclusions: [
      'Saffron & Kansa Wand Rejuvenating Facial',
      'Deep Botanical Scalp & Hair Spa + Trim',
      'Saffron & Almond Ubtan Body Polish',
      'Velvet Gel Manicure & Botanical Pedicure',
    ],
  },
  {
    id: 'complete-bridal-experience',
    title: 'Complete Bridal Experience',
    occasion: 'Pre-Wedding · 3 Celebration Looks',
    price: 85000,
    duration: 'Full Wedding Journey',
    description:
      'End-to-end bridal curation from pre-wedding skincare and hair prep to Haldi/Mehendi, Wedding Day Bridal, and Reception Glamour.',
    inclusions: [
      'Dedicated Bridal Trial & Lookbook Planning',
      'Pre-Wedding Skincare, Hair Spa & Ubtan Ritual',
      'Haldi / Mehendi, Wedding Day & Reception Looks',
      'Bridal Nail Extensions & Custom Gold-Leaf Art',
    ],
  },
];

export const GLOW_CATEGORIES: GlowCategory[] = [
  {
    id: 'everyday-skincare',
    title: 'Everyday Skincare',
    subtitle: 'Monthly clarity & calm maintenance',
    description:
      'Thoughtful cleansing, gentle enzymatic exfoliation, and barrier-friendly hydration to keep skin balanced through urban heat and pollution.',
    startingPrice: 1800,
    duration: '40 mins',
    rituals: ['Pore-Refining Botanical Clean-Up', 'Gentle Enzyme Polish & Soothing Mask'],
    image: IMAGES.facialGlow,
    imageAlt: 'Indian woman enjoying a calm natural skincare treatment in sunlit room',
  },
  {
    id: 'hydration-treatments',
    title: 'Hydration Treatments',
    subtitle: 'Replenishing moisture for tired skin',
    description:
      'Multi-weight botanical humectants paired with cooling rose-quartz drainage to revive dull, dehydrated skin with a soft dewy comfort.',
    startingPrice: 3200,
    duration: '60 mins',
    rituals: ['Dew & Barrier Hydration Facial', 'Rosewater & Hyaluronic Moisture Veil'],
    image: IMAGES.spaBotanicals,
    imageAlt: 'Botanical skincare oils, warm linen towels, and floral infusion bowls on stone',
  },
  {
    id: 'rejuvenating-facials',
    title: 'Rejuvenating Facials',
    subtitle: 'Traditional kansa touch meets modern skin care',
    description:
      'Slow sculpting facial massage using pure bronze kansa wands and saffron-rich botanical oils to ease jaw tension and awaken natural warmth.',
    startingPrice: 4500,
    duration: '75 mins',
    rituals: ['Saffron & Kansa Wand Ritual', 'Sculpting Lymphatic Awakening Facial'],
    image: IMAGES.facialGlow,
    imageAlt: 'Warm golden botanical serum applied gently during a rejuvenating salon facial',
  },
  {
    id: 'specialised-facials',
    title: 'Specialised Facial Experiences',
    subtitle: 'Curated ahead of milestone celebrations',
    description:
      'Unhurried 80-minute studio rituals tailored after an in-person skin check to leave your complexion smooth, calm, and luminous before events.',
    startingPrice: 5400,
    duration: '80 mins',
    rituals: ['Pre-Celebration Luminosity Ritual', 'Custom Dermal Barrier Comfort Protocol'],
    image: IMAGES.beautyFlatlay,
    imageAlt: 'Artisanal saffron facial elixir and skincare botanicals arranged on travertine stone',
  },
];

export const SPA_JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Arrive',
    description:
      'Leave the city rhythm at our arched timber doors. Settle into warm ivory linen with a cup of freshly steeped Kashmiri kahwa or tulsi-ginger infusion.',
  },
  {
    step: '02',
    title: 'Unwind',
    description:
      'Choose your botanical oil blend—mogra, sandalwood, vetiver, or sweet orange—and share your comfort and pressure preferences with your therapist.',
  },
  {
    step: '03',
    title: 'Relax',
    description:
      'Surrender to unhurried candlelit bodywork, warm herbal potli compresses, and gentle rhythmic strokes designed to release deep physical tension.',
  },
  {
    step: '04',
    title: 'Reconnect',
    description:
      'Linger in our quiet sanctuary lounge with warm scented towels and slow stillness before returning to your day feeling restored and grounded.',
  },
];

export const BEAUTY_PRODUCTS: BeautyProduct[] = [
  {
    id: 'prod-saffron-elixir',
    name: 'Kashmiri Saffron & Kumkumadi Radiance Elixir',
    category: 'Skincare',
    volume: '30 ml',
    price: 2850,
    description:
      'Cold-infused night facial oil steeped with hand-picked Pampore saffron strands, sandalwood, and sweet almond for supple evening nourishment.',
    notes: 'Saffron · Manjistha · Cold-Pressed Almond',
    image: IMAGES.beautyFlatlay,
    imageAlt: 'Frosted amber glass Kashmiri saffron facial elixir dropper bottle on travertine stone',
  },
  {
    id: 'prod-hibiscus-hair-oil',
    name: 'Hibiscus & Cold-Pressed Moringa Hair Serum',
    category: 'Haircare',
    volume: '50 ml',
    price: 1950,
    description:
      'Featherlight smoothing elixir that softens frizz, shields lengths before styling, and imparts a warm satin sheen without heaviness.',
    notes: 'Moringa Seed · Red Hibiscus · Golden Jojoba',
    image: IMAGES.hairWaves,
    imageAlt: 'Glossy dark Indian hair nourished with botanical hair serum',
  },
  {
    id: 'prod-terracotta-velvet',
    name: 'Satin Terracotta Lip Velvet — Shade 04 Sindoor Rose',
    category: 'Makeup',
    volume: '3.8 g',
    price: 1650,
    description:
      'Richly pigmented warm rose-terracotta lip colour crafted specifically to flatter medium, olive, and deep Indian skin tones with shea butter comfort.',
    notes: 'Kokum Butter · Vitamin E · Matte-Satin Finish',
    image: IMAGES.beautyFlatlay,
    imageAlt: 'Matte satin terracotta lipstick in brushed bronze tube on natural stone',
  },
  {
    id: 'prod-mogra-bath-oil',
    name: 'Mogra & Warm Sandalwood Sanctuary Body Oil',
    category: 'Spa & Body',
    volume: '100 ml',
    price: 2200,
    description:
      'The signature aroma of our spa suites—an enveloping post-shower botanical body oil that leaves skin velvety and softly scented.',
    notes: 'Madurai Jasmine · Mysore Sandalwood · Sesame',
    image: IMAGES.spaBotanicals,
    imageAlt: 'Amber glass botanical spa oil bottles with fresh mogra jasmine petals on stone',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Royal Crimson & Antique Gold Bridal Edit',
    category: 'Bridal',
    caption: 'Soft bronze-amber eyes, luminous skin, and fresh mogra floral chignon.',
    aspect: 'landscape',
    image: IMAGES.bridalRoyal,
    imageAlt: 'Indian bride in zardozi crimson lehenga with kundan jewellery and floral low bun',
  },
  {
    id: 'gal-2',
    title: 'Sunlit Caramel Ribbons on Espresso Waves',
    category: 'Hair',
    caption: 'Hand-painted warm balayage blended for seamless dark-hair movement.',
    aspect: 'tall',
    image: IMAGES.hairWaves,
    imageAlt: 'Indian woman with voluminous dark waves and warm caramel balayage highlights',
  },
  {
    id: 'gal-3',
    title: 'Sheer Rose-Nude & 24k Gold Leaf Manicure',
    category: 'Nails',
    caption: 'Almond soft-gel sculpting finished with minimalist hand-placed gold foil.',
    aspect: 'portrait',
    image: IMAGES.nailMacro,
    imageAlt: 'Close-up of almond rose-nude manicured hands with delicate gold leaf accents',
  },
  {
    id: 'gal-4',
    title: 'Veil & Kundan Bridal Close-Up',
    category: 'Bridal',
    caption: 'Warm golden-hour shimmer eye artistry paired with delicate heirloom nath.',
    aspect: 'portrait',
    image: IMAGES.bridalDetail,
    imageAlt: 'Close-up bridal portrait showcasing bronze eye makeup and bridal mehendi hands',
  },
  {
    id: 'gal-5',
    title: 'Teakwood & Jali Candlelit Spa Suite',
    category: 'Spa',
    caption: 'Quiet sanctuary room prepared with warm basalt stones and lotus urli.',
    aspect: 'landscape',
    image: IMAGES.spaSanctuary,
    imageAlt: 'Luxury Indian spa suite with carved wooden bed, brass diyas, and lotus petals',
  },
  {
    id: 'gal-6',
    title: 'Modern Editorial Bronze & Soft Kohl',
    category: 'Makeup',
    caption: 'Skin-true luminous evening makeup with warm terracotta rose lip.',
    aspect: 'landscape',
    image: IMAGES.heroIndianBeauty,
    imageAlt: 'Editorial portrait of modern Indian woman with natural luminous makeup and waves',
  },
  {
    id: 'gal-7',
    title: 'Signature Volume Blowout Studio',
    category: 'Hair',
    caption: 'Silky humidity-resistant blowout crafted at our walnut & brass stations.',
    aspect: 'landscape',
    image: IMAGES.hairSalon,
    imageAlt: 'Stylist finishing a glossy blowout on thick dark hair inside Aaranya salon',
  },
  {
    id: 'gal-8',
    title: 'Warm Herbal Potli & Mogra Ritual',
    category: 'Spa',
    caption: 'Freshly steamed linen herbal bundles and aromatic botanical oils.',
    aspect: 'landscape',
    image: IMAGES.spaBotanicals,
    imageAlt: 'Herbal potli bundles, brass floral bowl, and rolled champagne spa towels',
  },
  {
    id: 'gal-9',
    title: 'Botanical Saffron Serum Facial',
    category: 'Makeup',
    caption: 'Calm pre-event skin preparation for natural, breathable radiance.',
    aspect: 'landscape',
    image: IMAGES.facialGlow,
    imageAlt: 'Peaceful facial ritual applying warm golden serum to radiant Indian skin',
  },
];

export const SALON_PILLARS = [
  {
    index: '01',
    title: 'Personalised Consultations',
    description:
      'Every hair colour, facial, and bridal look begins with an unhurried conversation around your preferences, daily routine, and comfort.',
  },
  {
    index: '02',
    title: 'Meticulous Hygiene Standards',
    description:
      'Freshly laundered organic linens, hospital-grade instrument sterilisation, and single-use applicators across our nail, facial, and spa suites.',
  },
  {
    index: '03',
    title: 'Curated Indian & Global Formulations',
    description:
      'Thoughtfully chosen professional hair, skin, and botanical wellness preparations selected specifically for Indian textures and climate.',
  },
  {
    index: '04',
    title: 'Unhurried Sanctuary Atmosphere',
    description:
      'Acoustic calm, sunlit curved plaster architecture, and private bridal and spa rooms designed so your visit feels genuinely restorative.',
  },
];

export const INITIAL_REVIEWS: GuestReview[] = [
  {
    id: 'rev-1',
    name: 'Rhea Deshpande',
    service: 'Wedding Day Bridal & Pre-Wedding Beauty',
    location: 'Bandra, Mumbai',
    featured: true,
    quote:
      'I wanted my wedding makeup to feel timeless and breathable—never heavy or cakey. Kavya listened closely to every detail of my crimson Benarasi lehenga and temple jewellery. From the morning pheras to midnight portraits, my skin still looked luminous and completely like myself.',
  },
  {
    id: 'rev-2',
    name: 'Nandini Iyer',
    service: 'Caramel Balayage & Hair Spa',
    location: 'Juhu, Mumbai',
    quote:
      'Finally found a colourist who understands dark Indian hair without turning highlights brassy. The warm espresso-to-caramel blend grew out so naturally, and the hibiscus hair spa felt like a quiet afternoon vacation.',
  },
  {
    id: 'rev-3',
    name: 'Tanya Malhotra',
    service: 'Herbal Potli Spa & Saffron Facial',
    location: 'Worli, Mumbai',
    quote:
      'Stepping past the styling lounge into the candlelit spa room changes your entire pace. The warm potli compress melted weeks of travel stiffness, and the kansa facial left my skin calm and rested.',
  },
  {
    id: 'rev-4',
    name: 'Shreya Kulkarni',
    service: 'Soft-Gel Nail Artistry',
    location: 'Pali Hill, Mumbai',
    quote:
      'Cleanest cuticle work and the most refined sheer rose-nude shade with fine gold leaf for my sister’s engagement. Calm atmosphere and punctual service.',
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'bridal-makeup-timeline-indian-weddings',
    title: 'The 6-Week Indian Bridal Beauty Calendar: Calm Skin, Glossy Hair & Zero Rush',
    category: 'Bridal Studio',
    readTime: '5 min read',
    date: 'November 2026',
    featured: true,
    excerpt:
      'How to pace facials, hair colour, ubtan rituals, and bridal trials so you walk into your wedding week rested rather than overwhelmed.',
    image: IMAGES.bridalDetail,
    imageAlt: 'Close-up editorial portrait of an Indian bride adjusting her gold-bordered silk veil',
    body: [
      'Indian wedding calendars are joyous, layered, and wonderfully full—which is precisely why beauty preparation works best when planned gently ahead of time rather than compressed into the final forty-eight hours.',
      'Six weeks before your first celebration is the ideal window for dimensional hair colour or a gloss refresh, alongside your bridal makeup and hair trial. Testing your jewellery placement and veil weight during the trial allows us to calibrate eye intensity and bun balance comfortably.',
      'At three weeks out, focus on barrier hydration: a Saffron & Kansa Wand Facial paired with a Deep Botanical Hair Spa nurtures sheen without introducing sudden active ingredients. Keep home skincare steady and familiar—this is never the moment to experiment with strong new peels.',
      'Five to seven days before the celebrations begin, schedule your final brightening hydration facial and saffron-almond ubtan body polish. Reserve nail extensions, manicure, and brow sculpting for two days ahead so every detail looks crisp and fresh right through the reception.',
    ],
  },
  {
    slug: 'dimensional-balayage-for-indian-hair',
    title: 'Caramel, Toasted Espresso & Honey: Choosing Dimensional Colour for Dark Indian Hair',
    category: 'Hair Artistry',
    readTime: '4 min read',
    date: 'October 2026',
    excerpt:
      'Why warm undertone mapping and ammonia-free glossing create mirror-like movement without brassiness or harsh regrowth.',
    image: IMAGES.hairWaves,
    imageAlt: 'Indian woman with glossy dark waves and warm caramel balayage highlights',
    body: [
      'Rich Indian hair carries extraordinary depth and lustre, which means the most flattering colour work enhances that natural darkness rather than fighting against it.',
      'When hand-painting balayage on level-two or level-three dark bases, staying within two to three harmonious levels—think roasted hazelnut, warm amber, and espresso-caramel—preserves fibre integrity and reflects light beautifully in both Indian sunlight and warm evening interiors.',
      'Between appointments, weekly micro-mist hydration or a lightweight moringa hair oil keeps the cuticle sealed so colour tones stay luminous rather than dry in coastal humidity.',
    ],
  },
  {
    slug: 'art-of-slow-ayurvedic-spa-rituals',
    title: 'Slow Down & Breathe: Inside the Warm Herbal Potli and Kansa Ritual',
    category: 'Spa & Wellness',
    readTime: '4 min read',
    date: 'October 2026',
    excerpt:
      'How rhythmic warmth, aromatic botanicals, and unhurried stillness turn a ninety-minute spa visit into a genuine nervous-system reset.',
    image: IMAGES.spaSanctuary,
    imageAlt: 'Serene candlelit Indian spa sanctuary with teakwood massage bed and lotus bowl',
    body: [
      'True luxury in wellness is rarely loud. It lives in the warmth of an organic cotton towel, the subtle fragrance of fresh mogra and crushed cardamom, and the relief of an hour where nothing asks for your attention.',
      'Our Herbal Potli Compress therapy uses hand-tied linen pouches filled with warming botanicals steeped in gentle oil. Applied in slow, rhythmic pulses along the shoulders and spine, moist heat encourages tight muscles to let go far more comfortably than harsh pressure alone.',
      'Following bodywork with ten quiet minutes over warm herbal kahwa lets your body integrate that calm—so you step back into the city feeling anchored rather than hurried.',
    ],
  },
  {
    slug: 'minimalist-bridal-festive-nail-ideas',
    title: 'Quiet Glamour: Five Minimalist Nail Finishes for Festive & Wedding Season',
    category: 'Nail Artistry',
    readTime: '3 min read',
    date: 'September 2026',
    excerpt:
      'From sheer rose-quartz glazing to delicate 24k gold-leaf tips that pair effortlessly with mehendi and heirloom gold jewellery.',
    image: IMAGES.nailMacro,
    imageAlt: 'Macro beauty shot of manicured Indian hands with rose-nude polish and gold leaf accents',
    body: [
      'When your hands are already adorned with intricate bridal mehendi and heirloom rings, minimalist nail artistry provides the most refined visual balance.',
      'Translucent blush-nude bases elongate the fingers and keep focus on your jewellery, while a whisper of hand-placed gold leaf along the almond tip catches candlelight without competing with rich silk embroidery.',
      'For sangeet and cocktail evenings, glazed pearl champagne or deep burnished maroon on neat short-almond nails feels effortlessly editorial.',
    ],
  },
];

export const SPECIAL_OFFERS: OfferItem[] = [
  {
    id: 'offer-bridal-preview',
    title: 'The Wedding Season Bridal Curation',
    serviceCategory: 'Bridal Makeup',
    price: 76500,
    originalPrice: 85000,
    validity: 'Valid for bookings confirmed through 31 March 2027',
    description:
      'Reserve our Complete Bridal Experience (Pre-Wedding Ritual + 3 Celebration Looks + Bridal Nails) with a complimentary bridal hair & veil trial session.',
    terms: 'Subject to date availability. 25% advance confirms dates for the bridal calendar.',
    image: IMAGES.bridalRoyal,
    imageAlt: 'Indian bride in crimson and gold lehenga for wedding season bridal curation',
  },
  {
    id: 'offer-hair-ritual',
    title: 'Signature Cut, Gloss & Botanical Hair Spa',
    serviceCategory: 'Hair',
    price: 3800,
    originalPrice: 4400,
    validity: 'Available Tuesday – Friday, 10:00 AM – 4:00 PM',
    description:
      'Combine a tailored consultation haircut with our Deep Botanical Scalp & Hair Spa and signature blowout for a complete midweek hair refresh.',
    terms: 'Valid on weekday appointments prior to 4:00 PM. Cannot be combined with other offers.',
    image: IMAGES.hairSalon,
    imageAlt: 'Luxury salon hair styling blowout and botanical hair spa offer',
  },
  {
    id: 'offer-spa-escape',
    title: 'Twilight Sanctuary: Potli Massage & Kansa Facial',
    serviceCategory: 'Spa & Wellness',
    price: 7900,
    originalPrice: 9400,
    validity: 'Valid through 31 January 2027',
    description:
      'Two and a half hours of uninterrupted serenity pairing our 75-minute Warm Herbal Potli Therapy with the 75-minute Saffron & Kansa Wand Facial.',
    terms: 'Prior reservation required at least 24 hours in advance. Includes herbal kahwa lounge service.',
    image: IMAGES.spaSanctuary,
    imageAlt: 'Candlelit Indian spa sanctuary suite for twilight spa offer',
  },
];

export const GENERAL_FAQS = [
  {
    question: 'Do I need a prior appointment, or do you welcome walk-in guests?',
    answer:
      'We recommend reserving your appointment in advance—particularly for hair colour, spa therapies, and bridal consultations—so your preferred artist and suite are prepared exclusively for you. Same-day visits are accommodated whenever slots are open.',
  },
  {
    question: 'Are all prices displayed inclusive of consultation and refreshments?',
    answer:
      'Yes. All listed Rupee (₹) tariffs include a personalised pre-service consultation and complimentary artisanal teas or coffee. Applicable GST is billed transparently at checkout.',
  },
  {
    question: 'How does the Bridal Studio handle outstation or venue-side wedding bookings?',
    answer:
      'Our bridal team is available both inside our private Bandra West Bridal Suite and on-location across Mumbai and destination venues across India. Share your wedding dates and venue details in the booking form for a tailored itinerary.',
  },
  {
    question: 'What is your rescheduling or cancellation policy?',
    answer:
      'Plans shift—we kindly ask for at least 12 hours notice for standard salon and spa rescheduling so we may offer the slot to waiting guests.',
  },
  {
    question: 'Can I purchase gift experiences for weddings or birthdays?',
    answer:
      'Yes. Bespoke linen-wrapped Aaranya Gift Invitations can be prepared for any value starting from ₹3,000 or for specific spa and hair rituals. Reach out via WhatsApp or our booking desk to arrange studio pick-up or courier.',
  },
];

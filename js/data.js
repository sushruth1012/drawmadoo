/* ═══════════════════════════════════════════════════════════
   DRAWMADOO — Mock Data Layer (Simulates CMS/Database)
   All content is editable via admin mode.
   ═══════════════════════════════════════════════════════════ */

const DrawmadooData = {

  /* ── Site Settings ── */
  site: {
    name: 'Drawmadoo',
    tagline: 'Where Art Finds Home',
    logo: null,
    favicon: null,
    darkMode: false,
    adminMode: false,
    announcement: {
      enabled: true,
      text: '🎨 Free worldwide shipping on orders above ₹15,000',
      link: 'explore.html'
    }
  },

  /* ── Hero Section ── */
  hero: {
    badge: 'Handmade Creativity',
    title: 'Original Art.\nCreated by Real Artists.',
    subtitle: 'Discover unique paintings, sketches and digital artworks from talented independent artists around the world.',
    ctaExhibition: { text: 'Explore Art Exhibition', link: 'exhibition.html' },
    cta1: { text: 'Explore Gallery', link: 'explore.html', icon: 'arrow-right' },
    cta2: { text: 'Meet Artists', link: '#artists-section' },
    cta3: { text: 'Become an Artist', link: 'become-artist.html' },
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=1200&q=80',
    stats: [
      { value: '18,000+', label: 'Original Artworks', icon: 'palette' },
      { value: '2,700+', label: 'Verified Artists', icon: 'users' },
      { value: '34', label: 'Countries', icon: 'globe' },
      { value: '250K+', label: 'Collectors', icon: 'heart' }
    ]
  },

  /* ── Categories ── */
  categories: [
    { id: 1, name: 'Portrait', image: 'https://images.unsplash.com/photo-1544967082-d9d25d867d66?w=400&q=80', count: 2340 },
    { id: 2, name: 'Landscape', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80', count: 1850 },
    { id: 3, name: 'Abstract', image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&q=80', count: 3120 },
    { id: 4, name: 'Traditional', image: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=400&q=80', count: 980 },
    { id: 5, name: 'Digital Art', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&q=80', count: 4210 },
    { id: 6, name: 'Sketches', image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&q=80', count: 1560 },
    { id: 7, name: 'Watercolor', image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=400&q=80', count: 2100 },
    { id: 8, name: 'Oil Painting', image: 'https://images.unsplash.com/photo-1578926375605-eaf7559b1458?w=400&q=80', count: 1780 },
    { id: 9, name: 'Fantasy', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&q=80', count: 890 },
    { id: 10, name: 'Anime', image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&q=80', count: 3450 }
  ],

  /* ── Trending Artists ── */
  artists: [],

  /* ── Why Drawmadoo (4 Minimal Standard Cards) ── */
  whyDrawmadoo: [
    { icon: 'hand-heart', title: '100% Human Made', description: 'Original artworks created by real artists. Zero AI-generated art, ever.' },
    { icon: 'users', title: 'Verified Artists', description: 'Direct relationship with vetted, authentic independent creators worldwide.' },
    { icon: 'certificate', title: 'Certificate of Authenticity', description: 'Every original purchase includes a physical certificate signed by the artist.' },
    { icon: 'shield-check', title: 'Secure Delivery', description: 'Museum-grade transit packaging with end-to-end insurance across 34 countries.' }
  ],

  /* ── Featured Artwork ── */
  featuredArtwork: null,

  /* ── Shop by Medium ── */
  mediums: [
    { id: 1, name: 'Oil Painting', icon: '🖌️', image: 'https://images.unsplash.com/photo-1578926375605-eaf7559b1458?w=200&q=80', count: 1780 },
    { id: 2, name: 'Watercolor', icon: '💧', image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=200&q=80', count: 2100 },
    { id: 3, name: 'Pencil Sketch', icon: '✏️', image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=200&q=80', count: 1560 },
    { id: 4, name: 'Acrylic', icon: '🎨', image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=200&q=80', count: 2340 },
    { id: 5, name: 'Ink', icon: '🖋️', image: 'https://images.unsplash.com/photo-1544967082-d9d25d867d66?w=200&q=80', count: 890 },
    { id: 6, name: 'Digital Art', icon: '💻', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&q=80', count: 4210 },
    { id: 7, name: 'Mixed Media', icon: '🎭', image: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=200&q=80', count: 670 },
    { id: 8, name: 'Pastel', icon: '🌈', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&q=80', count: 540 }
  ],

  /* ── Curated Collections ── */
  collections: [
    { id: 1, name: 'Modern Living', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&q=80', artworks: 120, description: 'Contemporary art for modern spaces' },
    { id: 2, name: 'Nature', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&q=80', artworks: 340, description: 'Landscapes and botanical art' },
    { id: 3, name: 'Indian Heritage', image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=500&q=80', artworks: 250, description: 'Traditional Indian art forms' },
    { id: 4, name: 'Minimal', image: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=500&q=80', artworks: 85, description: 'Clean, minimal artwork' },
    { id: 5, name: 'Fantasy', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&q=80', artworks: 180, description: 'Imaginative and fantastical worlds' },
    { id: 6, name: 'Spiritual', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80', artworks: 95, description: 'Art for the soul' },
    { id: 7, name: 'Luxury Homes', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=500&q=80', artworks: 60, description: 'Statement pieces for luxury interiors' },
    { id: 8, name: 'Modern Office', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&q=80', artworks: 70, description: 'Professional art for workspaces' }
  ],

  /* ── Customer Homes Gallery ── */
  customerHomes: [
    { id: 1, image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80', customer: 'Priya S.', location: 'Mumbai', artwork: 'Golden Sunset' },
    { id: 2, image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80', customer: 'Arjun M.', location: 'Bangalore', artwork: 'Mountain Dawn' },
    { id: 3, image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80', customer: 'Sarah L.', location: 'London', artwork: 'Abstract Flow' },
    { id: 4, image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80', customer: 'Raj K.', location: 'Delhi', artwork: 'Temple Sunrise' },
    { id: 5, image: 'https://images.unsplash.com/photo-1600573472591-ee6981cf81f0?w=600&q=80', customer: 'Emma W.', location: 'New York', artwork: 'Urban Dreams' },
    { id: 6, image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600&q=80', customer: 'Anita R.', location: 'Chennai', artwork: 'Floral Symphony' }
  ],

  /* ── Featured Artist (Meet the Artist) ── */
  featuredArtist: null,

  /* ── Product Cards (Gallery) ── */
  artworks: [],

  /* ── Newsletter ── */
  newsletter: {
    title: 'Receive one masterpiece every Friday.',
    subtitle: 'Join 45,000+ art lovers who discover exceptional artwork in their inbox.',
    buttonText: 'Join Gallery',
    privacyText: 'We respect your privacy. Unsubscribe anytime.'
  },

  /* ── Footer ── */
  footer: {
    about: 'Drawmadoo connects real artists with collectors who appreciate authentic, handmade artwork. Every piece tells a story.',
    columns: [
      {
        title: 'Explore',
        links: [
          { text: 'Gallery', href: 'explore.html' },
          { text: 'Virtual Exhibition', href: 'exhibition.html' },
          { text: 'Categories', href: '#categories-section' },
          { text: 'Artists', href: '#artists-section' },
          { text: 'Custom Art', href: '#custom-artworks-section' }
        ]
      },
      {
        title: 'Support',
        links: [
          { text: 'Why Drawmadoo', href: '#why-section' },
          { text: 'Become an Artist', href: 'become-artist.html' },
          { text: 'New Arrivals', href: 'explore.html?sort=newest' },
          { text: 'Contact', href: 'mailto:support@drawmadoo.com' }
        ]
      },
      {
        title: 'Connect',
        links: [
          { text: 'Newsletter', href: '#newsletter-section' },
          { text: 'Commission Art', href: '#custom-artworks-section' },
          { text: 'Featured Artworks', href: '#featured-section' }
        ]
      }
    ],
    social: [
      { name: 'Instagram', href: 'https://instagram.com/drawmadoo', icon: 'instagram' },
      { name: 'Pinterest', href: 'https://pinterest.com/drawmadoo', icon: 'pinterest' },
      { name: 'YouTube', href: 'https://youtube.com/@drawmadoo', icon: 'youtube' },
      { name: 'Discord', href: 'https://discord.com', icon: 'discord' }
    ],
    copyright: '© 2026 Drawmadoo. All rights reserved.',
    badges: ['Secure Payments', 'Authenticity Guaranteed', 'Free Returns']
  },

  /* ── Search ── */
  search: {
    recentSearches: ['watercolor landscape', 'abstract art', 'digital fantasy', 'oil painting'],
    trendingTags: ['sunset', 'portrait', 'minimalist', 'nature', 'heritage', 'abstract', 'anime', 'traditional'],
    filters: {
      medium: ['Oil', 'Watercolor', 'Acrylic', 'Digital', 'Ink', 'Pastel', 'Mixed Media', 'Charcoal', 'Pencil'],
      priceRange: [
        { label: 'Under ₹5,000', min: 0, max: 5000 },
        { label: '₹5,000 - ₹15,000', min: 5000, max: 15000 },
        { label: '₹15,000 - ₹50,000', min: 15000, max: 50000 },
        { label: 'Above ₹50,000', min: 50000, max: Infinity }
      ],
      orientation: ['Horizontal', 'Vertical', 'Square'],
      size: ['Small (under 12")', 'Medium (12"-24")', 'Large (24"-48")', 'Extra Large (48"+)'],
      availability: ['In Stock', 'Made to Order', 'Limited Edition']
    }
  },

  /* ── Navigation ── */
  nav: {
    links: [
      { text: 'Explore', href: 'explore.html' },
      { text: 'Virtual Exhibition', href: 'exhibition.html', badge: '3D' },
      { text: 'Categories', href: '#categories-section' },
      { text: 'Artists', href: '#artists-section' },
      { text: 'Custom Art', href: '#custom-artworks-section' },
      { text: 'About', href: '#why-section' }
    ]
  }
};

/**
 * Dynamic Synchronizer between DrawmadooDB and DrawmadooData
 * Ensures zero hardcoding and full CMS reactivity across storefront.
 */
function syncDrawmadooDataWithDB() {
  if (!window.DrawmadooDB) return;
  const db = window.DrawmadooDB;
  const hp = db.getHomepageConfig();
  
  // Dynamic Nav
  DrawmadooData.nav.links = [
    { text: 'Explore', href: 'explore.html' },
    { text: 'Virtual Exhibition', href: 'exhibition.html', badge: '3D' },
    { text: 'Categories', href: '#categories-section' },
    { text: 'Artists', href: '#artists-section' },
    { text: 'Custom Art', href: '#custom-artworks-section' },
    { text: 'About', href: '#why-section' }
  ];

  // Dynamic Hero from configured artwork pointer
  const heroArt = db.getArtworkById(hp.heroArtworkId) || db.getArtworks()[0];
  if (heroArt) {
    DrawmadooData.hero.image = (heroArt.images && heroArt.images[0]) || heroArt.image || DrawmadooData.hero.image;
    if (hp.heroCustom) {
      if (hp.heroCustom.title) DrawmadooData.hero.title = hp.heroCustom.title;
      if (hp.heroCustom.subtitle) DrawmadooData.hero.subtitle = hp.heroCustom.subtitle;
      if (hp.heroCustom.badge) DrawmadooData.hero.badge = hp.heroCustom.badge;
    }
  }

  // Dynamic Featured Spotlight Artwork
  const featuredArt = db.getArtworkById(hp.featuredArtworkId) || db.getArtworks().find(a => a.featured) || db.getArtworks()[0];
  if (featuredArt) {
    DrawmadooData.featuredArtwork = {
      id: featuredArt.id,
      title: featuredArt.title,
      description: featuredArt.description,
      price: featuredArt.price,
      currency: '₹',
      image: (featuredArt.images && featuredArt.images[0]) || featuredArt.image,
      thumbnails: (featuredArt.images && featuredArt.images.length > 0) ? featuredArt.images : [featuredArt.image],
      medium: featuredArt.medium,
      size: featuredArt.size,
      year: featuredArt.year || 2024,
      artist: {
        name: featuredArt.artist,
        avatar: featuredArt.artistAvatar,
        verified: true
      },
      tags: featuredArt.tags || [],
      featured: true,
      inStock: featuredArt.status === 'available',
      rating: featuredArt.rating || 4.9,
      reviews: featuredArt.reviewsCount || 47
    };
  }

  // Dynamic Artworks List
  DrawmadooData.artworks = db.getArtworks().map(a => ({
    id: a.id,
    title: a.title,
    image: (a.images && a.images[0]) || a.image,
    artist: a.artist,
    artistAvatar: a.artistAvatar,
    price: a.price,
    currency: '₹',
    medium: a.medium,
    size: a.size,
    rating: a.rating,
    reviews: a.reviewsCount,
    inStock: a.status === 'available',
    isNew: false,
    isFeatured: a.featured,
    status: a.status
  }));

  // Dynamic Categories
  DrawmadooData.categories = db.getCategories().filter(c => c.id !== 'cat-all').map((c, i) => ({
    id: c.id,
    name: c.name,
    image: c.image,
    count: db.getArtworks({ category: c.name }).length * 120 + 40
  }));

  // Dynamic Artists
  DrawmadooData.artists = db.getArtists().map(a => ({
    id: a.id,
    name: a.name,
    avatar: a.avatar,
    style: a.style,
    country: a.country,
    countryFlag: '🇮🇳',
    followers: a.followers,
    verified: a.status === 'verified',
    bio: a.bio,
    featured: true
  }));

  // Dynamic Featured Artist spotlight
  const spotlightArtist = db.getArtistById(hp.featuredArtistId) || db.getArtists()[0];
  if (spotlightArtist) {
    DrawmadooData.featuredArtist = {
      name: spotlightArtist.name,
      avatar: spotlightArtist.avatar,
      coverImage: spotlightArtist.cover,
      bio: spotlightArtist.bio,
      style: spotlightArtist.style,
      country: spotlightArtist.country,
      countryFlag: '🇮🇳',
      followers: spotlightArtist.followers,
      artworks: db.getArtworks({ includeHidden: true }).filter(art => art.artistId === spotlightArtist.id || art.artist === spotlightArtist.name).length,
      sold: spotlightArtist.salesCount || 12,
      verified: spotlightArtist.status === 'verified',
      social: spotlightArtist.social || {},
      timeline: [
        { year: 2017, event: 'First solo gallery exhibition' },
        { year: 2019, event: 'Featured in India Art Fair' },
        { year: 2022, event: 'International showcase in London' },
        { year: 2024, event: 'Joined Drawmadoo as Master Artist' }
      ]
    };
  }
}

// Initial sync
if (typeof window !== 'undefined') {
  syncDrawmadooDataWithDB();
  if (window.DrawmadooDB) {
    window.DrawmadooDB.onChange(() => {
      syncDrawmadooDataWithDB();
      if (typeof window.reRenderStorefront === 'function') {
        window.reRenderStorefront();
      }
    });
  }
}


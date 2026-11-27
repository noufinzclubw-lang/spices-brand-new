/**
 * MALABAR & OUDH / HERITAGE SPICES - LUXURY E-COMMERCE ENGINE
 * Full client-side cart, pincode estimator, WhatsApp builder, audio synth & modals
 */

// ==========================================
// 1. DATA REPOSITORY & PRODUCT SPECS
// ==========================================
const PRODUCTS_DATA = {
  'elaichi': {
    id: 'elaichi',
    category: 'Spices',
    name: 'Kerala Green Cardamom 8mm (Elaichi)',
    hindiName: 'केरल हरी इलायची (८ मिमी)',
    tagline: 'Jumbo 8mm Pods · Grade TGSEB · High Volatile Oil',
    origin: 'Idukki Western Ghats, Kerala (Elevation 1,150m)',
    harvest: 'Current Season Winter Harvest (Late 2026)',
    desc: 'Hand-picked bold 8mm+ pods with intense aroma and high essential oil content (~8.5%). Plump, emerald green pods packed with 20-26 aromatic dark seeds.',
    culinary: 'Masala chai, Awadhi Shahi Kheer, Dum Biryani, Garam Masala.',
    oilContent: '8.4% Essential Volatile Oils',
    sizes: [
      { label: '50g', price: 290, mrp: 350, stock: 'In Stock' },
      { label: '100g', price: 540, mrp: 650, stock: 'In Stock' },
      { label: '250g', price: 1250, mrp: 1550, stock: 'Only 8 left' },
      { label: '500g', price: 2380, mrp: 2900, stock: 'In Stock' }
    ],
    img: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=800&q=80',
    fallbackColor: '#3a5027',
    badge: '8mm Grade A Jumbo',
    sensoryNotes: ['Sweet Camphorous', 'Citrus Blossom', 'Warm Eucalyptus']
  },
  'kali-mirch': {
    id: 'kali-mirch',
    category: 'Spices',
    name: 'Kerala Bold Black Pepper (Kali Mirch)',
    hindiName: 'केरल ताज़ा काली मिर्च (बोल्ड ग्रेड)',
    tagline: 'Tellicherry Garbled Special Extra Bold (TGSEB)',
    origin: 'Wayanad Estate, Kerala (Sun-Dried Naturally)',
    harvest: 'Late 2026 Small-Batch Harvest',
    desc: 'Uncompromisingly bold black pepper berries, vine-ripened and dried on traditional bamboo mats. Possesses a ferocious piperine warmth balanced by deep citrus and pine undertones.',
    culinary: 'Punjabi Kali Mirch Paneer/Chicken, Ayurvedic Kadha, Chai Masala, Soups & Rubs.',
    oilContent: '6.2% Piperine Alkaloids',
    sizes: [
      { label: '100g', price: 195, mrp: 240, stock: 'In Stock' },
      { label: '250g', price: 460, mrp: 560, stock: 'In Stock' },
      { label: '500g', price: 880, mrp: 1080, stock: 'In Stock' },
      { label: '1kg', price: 1690, mrp: 2100, stock: 'Bulk Savings' }
    ],
    img: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
    fallbackColor: '#2b1c14',
    badge: 'Tellicherry Bold Extra',
    sensoryNotes: ['Fiery Piperine', 'Smoky Cedar', 'Crisp Pine']
  },
  'millets': {
    id: 'millets',
    category: 'Millets',
    name: 'Ancient Millets (Bajra, Jowar, Ragi, Sama)',
    hindiName: 'प्राचीन मिलेट्स (बाजरा, ज्वार, रागी, समा)',
    tagline: '100% Unpolished · Stone Cleaned · High Fiber & Calcium',
    origin: 'Deccan & Rajasthan Certified Native Clusters',
    harvest: 'Fresh 2026 Cold-Crop Processing',
    desc: 'Traditional whole grains untouched by chemical polishing. Perfect nutrient-dense replacements for refined wheat and white rice. Naturally gluten-free, low-GI and cooling or warming for seasonal diets.',
    culinary: 'Winter Bajra Rotla, Crisp Ragi Dosa, Jowar Bhakri, Vrat-friendly Sama Pulao.',
    oilContent: 'Zero Trans Fat · Rich Dietary Fiber',
    sizes: [
      { label: '500g', price: 145, mrp: 180, stock: 'In Stock' },
      { label: '1kg', price: 270, mrp: 340, stock: 'In Stock' },
      { label: 'Combo 4x500g', price: 520, mrp: 680, stock: 'Best Value' }
    ],
    img: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
    fallbackColor: '#6a512d',
    badge: '100% Unpolished',
    sensoryNotes: ['Nutty & Earthy', 'Slow Burning Energy', 'Natural Mineral Rich']
  },
  'mixed-seeds': {
    id: 'mixed-seeds',
    category: 'Seeds',
    name: '5-in-1 Daily Super Seeds Pack',
    hindiName: 'पंच-बीज सुपर सीड्स पैक (ओमेगा-३ समृद्ध)',
    tagline: 'Flax, Chia, Pumpkin, Sunflower & White Sesame',
    origin: 'Triple-Cleaned, Sun-Dried & Lightly Dry Roasted',
    harvest: 'Roasted in Small Batches Every Week',
    desc: 'Synergistic powerhouse mix packed with natural plant Omega-3, magnesium, zinc, and fiber. Free from added salt, sugars, or oils. Crunchy, fresh and clean.',
    culinary: 'Daily spoonful on morning yogurt/curd, overnight oats, salads, smoothies, or rotis.',
    oilContent: 'Rich ALA Omega-3 & Zinc',
    sizes: [
      { label: '200g', price: 225, mrp: 275, stock: 'In Stock' },
      { label: '500g', price: 490, mrp: 600, stock: 'In Stock' },
      { label: '1kg Value Jar', price: 920, mrp: 1150, stock: 'Eco Glass Pack' }
    ],
    img: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=800&q=80',
    fallbackColor: '#7a603a',
    badge: 'Raw & Dry-Roasted',
    sensoryNotes: ['Delicate Nutty Crunch', 'Zero Salt', 'Powerhouse Nutrition']
  },
  'royal-box': {
    id: 'royal-box',
    category: 'Bundles',
    name: 'The Royal North India Spice Chest',
    hindiName: 'शाही मसाला संदूक (उपहार पैक)',
    tagline: 'Elaichi 100g + Kali Mirch 100g + Saffron 1g + Ceylon Cinnamon',
    origin: 'Exclusive Handcrafted Wooden Gift Presentation',
    harvest: 'Limited Batch Presentation',
    desc: 'The consummate luxury gift for North Indian weddings, housewarmings, or royal kitchen enthusiasts. Four heritage whole spices sealed in gold-stamped glass decanters.',
    culinary: 'Royal banquets, Biryani, Sheermal, Rogan Josh, and Festive Sweets.',
    oilContent: 'Master Blender Selection',
    sizes: [
      { label: 'Luxury Chest (4 Spices)', price: 1000, mrp: 1350, stock: 'Limited 14 Boxes' }
    ],
    img: 'images/royal-chest.jpg',
    fallbackColor: '#8a4b28',
    badge: 'Luxury Gift Hamper',
    sensoryNotes: ['Opulent Saffron Flora', 'Pungent Pepper', 'Royal Elaichi']
  },
  'wellness-combo': {
    id: 'wellness-combo',
    category: 'Bundles',
    name: 'Winter Wellness & Millet Feast Combo',
    hindiName: 'शीतकालीन स्वास्थ्य मिलेट्स कॉम्बो',
    tagline: 'Bajra 1kg + Ragi 1kg + Super Seeds 500g + Kali Mirch 100g',
    origin: 'Farm Direct Bundle',
    harvest: 'Winter 2026 Curated',
    desc: 'Everything you need for traditional, warming winter breakfasts and dinners across Punjab, Haryana and Delhi NCR. Wholesome nutrition for the entire family.',
    culinary: 'Bajra Rotla with Ghee, Kali Mirch Kadha, Morning Superseed Bowls.',
    oilContent: 'Complete Nutrition Matrix',
    sizes: [
      { label: 'Family Pack (2.6kg Total)', price: 890, mrp: 1120, stock: 'Popular Choice' }
    ],
    img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80',
    fallbackColor: '#4f3c25',
    badge: 'Winter Special',
    sensoryNotes: ['Immunity Booster', 'Wholesome Grains', 'Warm Spices']
  }
};

// Regional Pincode Lookup Data for North India
const PINCODE_MAP = {
  // Delhi NCR
  '11': { region: 'Delhi NCR', eta: 'Same-Day / Next-Day (Within 24 Hours)', speed: 'Express Lightning', freeShippingOver: 499 },
  '201': { region: 'Noida / Greater Noida / Ghaziabad (UP)', eta: 'Next-Day Delivery (24 Hours)', speed: 'Express 24h', freeShippingOver: 499 },
  '122': { region: 'Gurugram / Faridabad (Haryana)', eta: 'Next-Day Delivery (24 Hours)', speed: 'Express 24h', freeShippingOver: 499 },
  // Punjab
  '160': { region: 'Chandigarh / Mohali / Panchkula', eta: 'Next-Day Delivery (24-36 Hours)', speed: 'Priority Transit', freeShippingOver: 499 },
  '141': { region: 'Ludhiana, Punjab', eta: '24-48 Hours Express Transit', speed: 'Priority Transit', freeShippingOver: 499 },
  '143': { region: 'Amritsar, Punjab', eta: '24-48 Hours Express Transit', speed: 'Priority Transit', freeShippingOver: 499 },
  '144': { region: 'Jalandhar, Punjab', eta: '24-48 Hours Express Transit', speed: 'Priority Transit', freeShippingOver: 499 },
  '147': { region: 'Patiala, Punjab', eta: '24-48 Hours Express Transit', speed: 'Priority Transit', freeShippingOver: 499 },
  '151': { region: 'Bathinda, Punjab', eta: '36-48 Hours Transit', speed: 'Standard Express', freeShippingOver: 499 },
  // Haryana
  '132': { region: 'Panipat / Karnal (Haryana)', eta: '24-36 Hours Express Transit', speed: 'Priority Transit', freeShippingOver: 499 },
  '131': { region: 'Sonipat (Haryana)', eta: 'Next-Day Delivery', speed: 'Express 24h', freeShippingOver: 499 },
  '124': { region: 'Rohtak (Haryana)', eta: '24-36 Hours Transit', speed: 'Express 24h', freeShippingOver: 499 },
  // Uttar Pradesh
  '226': { region: 'Lucknow, Uttar Pradesh', eta: '24-48 Hours Express Air', speed: 'Priority Transit', freeShippingOver: 499 },
  '208': { region: 'Kanpur, Uttar Pradesh', eta: '24-48 Hours Express', speed: 'Priority Transit', freeShippingOver: 499 },
  '282': { region: 'Agra, Uttar Pradesh', eta: '24-36 Hours Express', speed: 'Priority Transit', freeShippingOver: 499 },
  '250': { region: 'Meerut, Uttar Pradesh', eta: 'Next-Day Delivery', speed: 'Express 24h', freeShippingOver: 499 },
  '221': { region: 'Varanasi, Uttar Pradesh', eta: '36-48 Hours Transit', speed: 'Priority Transit', freeShippingOver: 499 },
  // Rajasthan
  '302': { region: 'Jaipur, Rajasthan', eta: '24-36 Hours Express Transit', speed: 'Priority Transit', freeShippingOver: 499 },
  '342': { region: 'Jodhpur, Rajasthan', eta: '36-48 Hours Transit', speed: 'Standard Express', freeShippingOver: 499 },
  // Uttarakhand & Himachal
  '248': { region: 'Dehradun / Rishikesh, Uttarakhand', eta: '24-48 Hours Express', speed: 'Priority Transit', freeShippingOver: 499 },
  '171': { region: 'Shimla, Himachal Pradesh', eta: '48 Hours Express Hill Transit', speed: 'Hills Express', freeShippingOver: 499 }
};

// ==========================================
// 2. APPLICATION STATE
// ==========================================
const AppState = {
  cart: [],
  selectedWeights: {}, // { productId: selectedSizeIndex }
  appliedCoupon: null,
  activeFilter: 'all',
  currentPincode: '110001',
  pincodeInfo: PINCODE_MAP['11'],
  brandConfig: {
    brandName: 'ARYA & MALABAR',
    subTitle: 'ESTATE SPICES · KERALA TO NORTH INDIA',
    phone: '+91 98765 43210',
    whatsapp: '919876543210',
    address: 'Estate Dispatch Hub: Khari Baoli, Old Delhi & Mattancherry, Kochi'
  },
  soundEnabled: true,
  ambientSoundPlaying: false
};

// ==========================================
// 3. AUDIO ENGINE (Web Audio API Synthesizer)
// ==========================================
class LuxuryAudioEngine {
  constructor() {
    this.ctx = null;
    this.ambientSource = null;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Soft crystal brass chime when adding item to cart
  playChime() {
    if (!AppState.soundEnabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      
      const freqs = [587.33, 880, 1174.66, 1760]; // D5, A5, D6, A6 (warm royal chord)
      freqs.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.04);

        gain.gain.setValueAtTime(0, now + idx * 0.04);
        gain.gain.linearRampToValueAtTime(0.08 / (idx + 1), now + idx * 0.04 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.04 + 0.9);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now + idx * 0.04);
        osc.stop(now + idx * 0.04 + 0.95);
      });
    } catch (e) {
      console.log('Audio chime ignored');
    }
  }

  // Soft monsoon drizzle & gentle brass resonance (synthesized ambience)
  toggleAmbient(buttonEl) {
    this.init();
    if (!this.ctx) return;

    if (AppState.ambientSoundPlaying) {
      if (this.ambientSource) {
        try { this.ambientSource.stop(); } catch(e){}
        this.ambientSource = null;
      }
      AppState.ambientSoundPlaying = false;
      if (buttonEl) buttonEl.classList.remove('playing');
      return false;
    }

    try {
      const bufferSize = this.ctx.sampleRate * 2;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + (0.02 * white)) / 1.02;
        lastOut = data[i];
        data[i] *= 0.12; // gentle pink noise rain simulation
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 650;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.06, this.ctx.currentTime);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      noise.start();
      this.ambientSource = noise;
      AppState.ambientSoundPlaying = true;
      if (buttonEl) buttonEl.classList.add('playing');
      return true;
    } catch (e) {
      console.error(e);
      return false;
    }
  }
}

const AudioController = new LuxuryAudioEngine();

// ==========================================
// 4. CART & COMMERCE LOGIC
// ==========================================
function loadCartFromStorage() {
  try {
    const saved = localStorage.getItem('spice_brand_cart_v2');
    if (saved) {
      AppState.cart = JSON.parse(saved);
    } else {
      // Default initial welcome cart item to show off the drawer
      AppState.cart = [
        {
          id: 'elaichi',
          name: PRODUCTS_DATA['elaichi'].name,
          weight: '100g',
          price: 540,
          qty: 1,
          img: PRODUCTS_DATA['elaichi'].img
        }
      ];
    }
  } catch(e) {
    AppState.cart = [];
  }
}

function saveCartToStorage() {
  try {
    localStorage.setItem('spice_brand_cart_v2', JSON.stringify(AppState.cart));
  } catch(e){}
}

function addToCart(productId, sizeIndex = null) {
  const product = PRODUCTS_DATA[productId];
  if (!product) return;

  const currentSizeIdx = sizeIndex !== null ? sizeIndex : (AppState.selectedWeights[productId] || 0);
  const sizeObj = product.sizes[currentSizeIdx] || product.sizes[0];

  const existingIdx = AppState.cart.findIndex(
    item => item.id === productId && item.weight === sizeObj.label
  );

  if (existingIdx > -1) {
    AppState.cart[existingIdx].qty += 1;
  } else {
    AppState.cart.push({
      id: productId,
      name: product.name,
      weight: sizeObj.label,
      price: sizeObj.price,
      qty: 1,
      img: product.img
    });
  }

  saveCartToStorage();
  updateCartUI();
  AudioController.playChime();
  openCartDrawer();
}

function updateCartItemQty(index, change) {
  if (!AppState.cart[index]) return;
  AppState.cart[index].qty += change;
  if (AppState.cart[index].qty <= 0) {
    AppState.cart.splice(index, 1);
  }
  saveCartToStorage();
  updateCartUI();
}

function removeCartItem(index) {
  AppState.cart.splice(index, 1);
  saveCartToStorage();
  updateCartUI();
}

function calculateCartTotals() {
  const subtotal = AppState.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  let discount = 0;

  if (AppState.appliedCoupon === 'HERITAGE10' || AppState.appliedCoupon === 'KERALA10') {
    discount = Math.round(subtotal * 0.10);
  } else if (AppState.appliedCoupon === 'SPECIAL50') {
    discount = 50;
  }

  // Free shipping over ₹499
  const shippingThreshold = 499;
  const isFreeShipping = subtotal >= shippingThreshold || AppState.appliedCoupon === 'DELHIFREE';
  const shipping = subtotal === 0 ? 0 : (isFreeShipping ? 0 : 49);
  const total = Math.max(0, subtotal - discount + shipping);

  return { subtotal, discount, shipping, total, isFreeShipping, shippingThreshold };
}

function updateCartUI() {
  // Update header cart counter badge
  const totalItems = AppState.cart.reduce((sum, item) => sum + item.qty, 0);
  const badgeEls = document.querySelectorAll('.cart-badge');
  badgeEls.forEach(b => {
    b.textContent = totalItems;
    b.style.display = totalItems > 0 ? 'grid' : 'none';
  });

  // Drawer items rendering
  const itemsContainer = document.getElementById('cartItemsContainer');
  const emptyState = document.getElementById('cartEmptyState');
  const footerEl = document.getElementById('cartFooter');

  if (!itemsContainer) return;

  if (AppState.cart.length === 0) {
    itemsContainer.innerHTML = '';
    if (emptyState) emptyState.style.display = 'block';
    if (footerEl) footerEl.style.display = 'none';
    return;
  }

  if (emptyState) emptyState.style.display = 'none';
  if (footerEl) footerEl.style.display = 'block';

  itemsContainer.innerHTML = AppState.cart.map((item, idx) => `
    <div class="cart-item">
      <img src="${item.img}" alt="${item.name} - ${item.weight}" width="64" height="64" loading="lazy" decoding="async" class="cart-item-thumb" onerror="this.src='https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=200&q=80'">
      <div class="cart-item-details">
        <h4 class="cart-item-title">${item.name}</h4>
        <div class="cart-item-weight">Weight: <strong>${item.weight}</strong></div>
        <div class="cart-item-price">₹${item.price.toLocaleString('en-IN')}</div>
      </div>
      <div class="cart-item-qty">
        <button class="qty-btn" onclick="updateCartItemQty(${idx}, -1)" aria-label="Decrease quantity">−</button>
        <span class="qty-val">${item.qty}</span>
        <button class="qty-btn" onclick="updateCartItemQty(${idx}, 1)" aria-label="Increase quantity">+</button>
      </div>
      <button class="btn-remove-item" onclick="removeCartItem(${idx})" title="Remove item">×</button>
    </div>
  `).join('');

  // Update summary numbers
  const { subtotal, discount, shipping, total, isFreeShipping, shippingThreshold } = calculateCartTotals();
  
  const subtotalEl = document.getElementById('cartSubtotal');
  const discountEl = document.getElementById('cartDiscount');
  const discountRow = document.getElementById('cartDiscountRow');
  const shippingEl = document.getElementById('cartShipping');
  const totalEl = document.getElementById('cartTotal');
  const progressFill = document.getElementById('shippingProgressFill');
  const progressText = document.getElementById('shippingProgressText');

  if (subtotalEl) subtotalEl.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
  
  if (discountRow && discountEl) {
    if (discount > 0) {
      discountRow.style.display = 'flex';
      discountEl.textContent = `-₹${discount.toLocaleString('en-IN')}`;
    } else {
      discountRow.style.display = 'none';
    }
  }

  if (shippingEl) {
    shippingEl.textContent = shipping === 0 ? 'FREE' : `₹${shipping}`;
    if (shipping === 0) shippingEl.style.color = '#7ea349';
    else shippingEl.style.color = 'var(--ink-secondary)';
  }

  if (totalEl) totalEl.textContent = `₹${total.toLocaleString('en-IN')}`;

  // Shipping progress bar
  if (progressFill && progressText) {
    if (isFreeShipping) {
      progressFill.style.width = '100%';
      progressText.innerHTML = `✨ <strong>You unlocked FREE Express Delivery</strong> across North India!`;
    } else {
      const remaining = shippingThreshold - subtotal;
      const pct = Math.min(100, Math.round((subtotal / shippingThreshold) * 100));
      progressFill.style.width = `${pct}%`;
      progressText.innerHTML = `Add <strong>₹${remaining}</strong> more for <strong>FREE Delivery</strong> to Delhi NCR, Punjab & UP!`;
    }
  }
}

function applyPromoCode() {
  const input = document.getElementById('cartPromoInput');
  if (!input) return;
  const code = input.value.trim().toUpperCase();
  if (code === 'HERITAGE10' || code === 'KERALA10') {
    AppState.appliedCoupon = code;
    alert(`Success! Coupon "${code}" applied: 10% OFF your entire order.`);
  } else if (code === 'DELHIFREE') {
    AppState.appliedCoupon = code;
    alert(`Coupon "${code}" applied: Free Delivery Unlocked!`);
  } else {
    alert(`Invalid Coupon Code. Try using "HERITAGE10" for 10% off.`);
  }
  updateCartUI();
}

function openCartDrawer() {
  const drawer = document.getElementById('cartDrawerOverlay');
  if (drawer) drawer.classList.add('active');
}

function closeCartDrawer() {
  const drawer = document.getElementById('cartDrawerOverlay');
  if (drawer) drawer.classList.remove('active');
}

// ==========================================
// 5. WHATSAPP COMMERCE ORDER BUILDER
// ==========================================
function generateWhatsAppOrderMessage(customerName = '', customerPhone = '', deliveryAddress = '', pincode = '') {
  const { subtotal, discount, shipping, total } = calculateCartTotals();
  const phone = AppState.brandConfig.whatsapp || '919876543210';
  
  if (AppState.cart.length === 0) {
    return `https://wa.me/${phone}?text=${encodeURIComponent("Namaste! I would like to inquire about your Kerala 8mm Elaichi, Kali Mirch, Millets & Mixed Seeds.")}`;
  }

  let msg = `🌿 *NEW ORDER - ${AppState.brandConfig.brandName}*\n`;
  msg += `------------------------------------\n`;
  msg += `Namaste! I want to order the following premium spices:\n\n`;

  AppState.cart.forEach((item, idx) => {
    msg += `*${idx + 1}. ${item.name}*\n`;
    msg += `   • Size: ${item.weight}\n`;
    msg += `   • Qty: ${item.qty} pack(s)\n`;
    msg += `   • Price: ₹${(item.price * item.qty).toLocaleString('en-IN')}\n\n`;
  });

  msg += `------------------------------------\n`;
  msg += `*Subtotal:* ₹${subtotal.toLocaleString('en-IN')}\n`;
  if (discount > 0) {
    msg += `*Discount Applied:* -₹${discount.toLocaleString('en-IN')}\n`;
  }
  msg += `*Express Delivery:* ${shipping === 0 ? 'FREE' : '₹' + shipping}\n`;
  msg += `*GRAND TOTAL:* ₹${total.toLocaleString('en-IN')}\n`;
  msg += `------------------------------------\n`;

  if (customerName || pincode) {
    msg += `*Deliver To:*\n`;
    if (customerName) msg += `Name: ${customerName}\n`;
    if (customerPhone) msg += `Phone: ${customerPhone}\n`;
    if (deliveryAddress) msg += `Address: ${deliveryAddress}\n`;
    if (pincode) msg += `PIN Code: ${pincode} (${AppState.pincodeInfo?.region || 'North India'})\n`;
  } else {
    msg += `*Delivery Destination:*\n`;
    msg += `PIN Code: ${AppState.currentPincode} (${AppState.pincodeInfo?.region || 'North India'})\n`;
    msg += `_(Please reply with my final total and delivery time)_\n`;
  }

  msg += `\nPlease confirm and share UPI QR / Payment link. Dhanyawad! 🙏`;

  return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
}

function checkoutViaWhatsApp() {
  const waUrl = generateWhatsAppOrderMessage();
  window.open(waUrl, '_blank');
}

// Direct Buy Now button for single product
function buyNowWhatsApp(productId) {
  const product = PRODUCTS_DATA[productId];
  if (!product) return;
  const currentSizeIdx = AppState.selectedWeights[productId] || 0;
  const sizeObj = product.sizes[currentSizeIdx] || product.sizes[0];

  const phone = AppState.brandConfig.whatsapp || '919876543210';
  let msg = `Namaste ${AppState.brandConfig.brandName}! 🙏\n\n`;
  msg += `I want to order:\n`;
  msg += `*${product.name}*\n`;
  msg += `• Weight: ${sizeObj.label}\n`;
  msg += `• Price: ₹${sizeObj.price}\n`;
  msg += `• My PIN Code: ${AppState.currentPincode}\n\n`;
  msg += `Please confirm availability and dispatch date to North India.`;

  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank');
}

// ==========================================
// 6. PINCODE DELIVERY ESTIMATOR
// ==========================================
function lookupPincode(pincode) {
  const cleanPin = pincode.toString().trim();
  if (cleanPin.length < 2) return null;

  // Search 3-digit prefix, then 2-digit prefix
  const p3 = cleanPin.substring(0, 3);
  const p2 = cleanPin.substring(0, 2);

  if (PINCODE_MAP[p3]) return PINCODE_MAP[p3];
  if (PINCODE_MAP[p2]) return PINCODE_MAP[p2];

  // Generic North Indian Fallback
  const firstDigit = cleanPin.charAt(0);
  if (firstDigit === '1' || firstDigit === '2' || firstDigit === '3') {
    return {
      region: 'North India Hubs (Delhi, Punjab, Haryana, UP, Rajasthan)',
      eta: '2-3 Business Days via Express Bluedart / Delhivery',
      speed: 'Express Surface / Air',
      freeShippingOver: 499
    };
  }

  return {
    region: 'All India Priority Dispatch',
    eta: '3-4 Business Days Express',
    speed: 'All India Delivery',
    freeShippingOver: 499
  };
}

function handlePincodeCheck() {
  const input = document.getElementById('pincodeInput');
  const resultBox = document.getElementById('pincodeResult');
  if (!input || !resultBox) return;

  const pin = input.value.trim();
  if (pin.length !== 6 || isNaN(pin)) {
    resultBox.className = 'pincode-result active';
    resultBox.style.background = 'rgba(192, 57, 43, 0.2)';
    resultBox.style.borderColor = 'rgba(192, 57, 43, 0.5)';
    resultBox.style.color = '#f1a9a0';
    resultBox.innerHTML = `⚠️ Please enter a valid 6-digit Indian PIN code (e.g. 110001, 141001, 160017).`;
    return;
  }

  const info = lookupPincode(pin);
  AppState.currentPincode = pin;
  AppState.pincodeInfo = info;

  resultBox.className = 'pincode-result active';
  resultBox.style.background = 'rgba(78, 107, 50, 0.25)';
  resultBox.style.borderColor = 'rgba(126, 163, 73, 0.6)';
  resultBox.style.color = '#c6f299';
  resultBox.innerHTML = `✓ <strong>Express Delivery Available for ${pin} (${info.region})</strong>: ${info.eta}. Free shipping on orders over ₹${info.freeShippingOver}!`;

  // Update top bar pin status
  const topPin = document.getElementById('topBarPincode');
  if (topPin) topPin.textContent = `${pin} - ${info.region}`;
}

// ==========================================
// 7. PRODUCT RENDERING & WEIGHT SELECTORS
// ==========================================
function renderProducts(filter = 'all') {
  const container = document.getElementById('productsGrid');
  if (!container) return;

  const keys = Object.keys(PRODUCTS_DATA);
  const filtered = filter === 'all' 
    ? keys 
    : keys.filter(k => PRODUCTS_DATA[k].category.toLowerCase() === filter.toLowerCase());

  container.innerHTML = filtered.map(key => {
    const p = PRODUCTS_DATA[key];
    const selIdx = AppState.selectedWeights[key] || 0;
    const currentSize = p.sizes[selIdx] || p.sizes[0];

    const chipsHtml = p.sizes.map((s, idx) => `
      <button class="weight-chip ${idx === selIdx ? 'active' : ''}" 
              onclick="selectProductWeight('${key}', ${idx})"
              type="button">
        ${s.label}
      </button>
    `).join('');

    return `
      <article class="product-card reveal-on-scroll" data-product-id="${key}">
        <div class="product-card-top">
          <img src="${p.img}" alt="${p.name} - ${p.tagline}" width="400" height="300" class="product-card-img" loading="lazy" decoding="async" onerror="this.src='https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&q=80'">
          <div class="product-badge-group">
            <span class="badge-tag">${p.badge}</span>
            <span class="badge-origin">${p.origin.split(',')[0]}</span>
          </div>
          <button class="btn-quick-view" onclick="openQuickView('${key}')">Quick View</button>
        </div>
        <div class="product-card-body">
          <div>
            <span class="product-category">${p.category}</span>
            <h3 class="product-card-title">${p.name}</h3>
            <p class="product-card-desc">${p.desc}</p>
          </div>
          
          <div>
            <div class="weight-selector-label">
              <span>Select Pack Weight:</span>
              <span class="stock-status">${currentSize.stock}</span>
            </div>
            <div class="weight-chips">
              ${chipsHtml}
            </div>

            <div class="product-card-footer">
              <div class="price-display">
                <span class="current-price" id="price_${key}">₹${currentSize.price.toLocaleString('en-IN')}</span>
                <span class="strike-price" id="mrp_${key}">MRP ₹${currentSize.mrp.toLocaleString('en-IN')}</span>
              </div>
              <div class="product-action-btns">
                <button class="btn-add-cart" onclick="addToCart('${key}')" title="Add to cart">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                  Add
                </button>
                <button class="btn-whatsapp-sm" onclick="buyNowWhatsApp('${key}')" title="Order directly on WhatsApp">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');

  setupScrollObserver();
}

function selectProductWeight(productId, sizeIndex) {
  AppState.selectedWeights[productId] = sizeIndex;
  const product = PRODUCTS_DATA[productId];
  const sizeObj = product.sizes[sizeIndex];

  // Update card DOM
  const card = document.querySelector(`[data-product-id="${productId}"]`);
  if (!card) return;

  const chips = card.querySelectorAll('.weight-chip');
  chips.forEach((c, idx) => {
    c.classList.toggle('active', idx === sizeIndex);
  });

  const priceEl = document.getElementById(`price_${productId}`);
  const mrpEl = document.getElementById(`mrp_${productId}`);
  if (priceEl) priceEl.textContent = `₹${sizeObj.price.toLocaleString('en-IN')}`;
  if (mrpEl) mrpEl.textContent = `MRP ₹${sizeObj.mrp.toLocaleString('en-IN')}`;
}

// ==========================================
// 8. QUICK VIEW MODAL
// ==========================================
function openQuickView(productId) {
  const p = PRODUCTS_DATA[productId];
  if (!p) return;

  const modal = document.getElementById('quickViewModal');
  const imgEl = document.getElementById('qvImage');
  const titleEl = document.getElementById('qvTitle');
  const hindiEl = document.getElementById('qvHindi');
  const tagEl = document.getElementById('qvTagline');
  const originEl = document.getElementById('qvOrigin');
  const oilEl = document.getElementById('qvOil');
  const descEl = document.getElementById('qvDesc');
  const culinaryEl = document.getElementById('qvCulinary');
  const sensoryEl = document.getElementById('qvSensory');
  const priceEl = document.getElementById('qvPrice');
  const addBtn = document.getElementById('qvAddBtn');
  const waBtn = document.getElementById('qvWaBtn');

  if (imgEl) imgEl.src = p.img;
  if (titleEl) titleEl.textContent = p.name;
  if (hindiEl) hindiEl.textContent = p.hindiName;
  if (tagEl) tagEl.textContent = p.tagline;
  if (originEl) originEl.textContent = p.origin;
  if (oilEl) oilEl.textContent = p.oilContent;
  if (descEl) descEl.textContent = p.desc;
  if (culinaryEl) culinaryEl.textContent = p.culinary;

  if (sensoryEl) {
    sensoryEl.innerHTML = p.sensoryNotes.map(n => `<span class="badge-tag">${n}</span>`).join(' ');
  }

  const currentSizeIdx = AppState.selectedWeights[productId] || 0;
  const sizeObj = p.sizes[currentSizeIdx] || p.sizes[0];
  if (priceEl) priceEl.textContent = `₹${sizeObj.price.toLocaleString('en-IN')} (${sizeObj.label})`;

  if (addBtn) {
    addBtn.onclick = () => {
      addToCart(productId, currentSizeIdx);
      closeQuickView();
    };
  }

  if (waBtn) {
    waBtn.onclick = () => {
      buyNowWhatsApp(productId);
    };
  }

  if (modal) modal.classList.add('active');
}

function closeQuickView() {
  const modal = document.getElementById('quickViewModal');
  if (modal) modal.classList.remove('active');
}

// ==========================================
// 9. DIRECT CHECKOUT & SIMULATED ORDER CONFIRMATION
// ==========================================
function openCheckoutModal() {
  closeCartDrawer();
  const modal = document.getElementById('directCheckoutModal');
  const totalVal = document.getElementById('checkoutOrderTotal');
  const { total } = calculateCartTotals();
  if (totalVal) totalVal.textContent = `₹${total.toLocaleString('en-IN')}`;
  if (modal) modal.classList.add('active');
}

function closeCheckoutModal() {
  const modal = document.getElementById('directCheckoutModal');
  if (modal) modal.classList.remove('active');
}

function handleCheckoutSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const name = form.name.value.trim();
  const phone = form.phone.value.trim();
  const address = form.address.value.trim();
  const pin = form.pincode.value.trim();
  const paymentMethod = form.paymentMethod.value;

  if (!name || !phone || !address || !pin) {
    alert('Please fill out all delivery address fields.');
    return;
  }

  const orderId = 'EST-' + Math.floor(100000 + Math.random() * 900000);
  const { total } = calculateCartTotals();

  // If user chooses WhatsApp, redirect with populated credentials
  if (paymentMethod === 'whatsapp') {
    const waUrl = generateWhatsAppOrderMessage(name, phone, address, pin);
    window.open(waUrl, '_blank');
    closeCheckoutModal();
    AppState.cart = [];
    saveCartToStorage();
    updateCartUI();
    return;
  }

  // Simulated instant order placement for COD / UPI
  closeCheckoutModal();
  AppState.cart = [];
  saveCartToStorage();
  updateCartUI();

  alert(`🎉 Thank you, ${name}!\n\nYour Order #${orderId} is confirmed for ₹${total.toLocaleString('en-IN')}.\nPayment Mode: ${paymentMethod.toUpperCase()}.\n\nOur dispatch team is packing your Kerala spices. Tracking link will be sent to +91 ${phone}.`);
}

// ==========================================
// 10. RECIPES TAB INTERACTIVITY
// ==========================================
const RECIPES_DATA = {
  'chai': {
    title: 'Purani Dilli Royal Kadak Chai',
    tag: 'Winter Morning Ritual · Delhi NCR Favorite',
    lead: 'The secret to authentic Old Delhi tea stalls: gently crushing whole 8mm Elaichi pods along with freshly cracked Tellicherry Kali Mirch in rolling whole milk.',
    img: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80',
    steps: [
      'Lightly crush two 8mm Kerala cardamom pods with their green husk intact to release the aromatic volatile oils.',
      'Crack 3 whole Tellicherry black peppercorns to provide a gentle lingering throat warmth.',
      'Boil 1 cup water with a small knob of crushed ginger for 2 minutes, then add 2 tsp strong Assam CTC tea.',
      'Pour 1 cup rich whole milk and simmer on low flame for 4 minutes until a deep saffron caramel froth appears.'
    ]
  },
  'paneer': {
    title: 'Punjabi Dhaba Kali Mirch Paneer',
    tag: 'Restaurant Style · Rich Peppery Gravy',
    lead: 'Coarsely crushed sun-dried Tellicherry black pepper combined with fresh curd and roasted cashews forms this legendary North Indian celebration curry.',
    img: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
    steps: [
      'Dry roast 1 tablespoon of Kerala bold black pepper for 45 seconds, then grind into a coarse cracked texture.',
      'Marinate 250g paneer cubes with hung curd, cracked black pepper, crushed elaichi seeds, and ginger paste.',
      'Sauté sliced onions, cashew paste and green chilies in desi ghee until aromatic and translucent.',
      'Fold in the marinated paneer, finish with a sprinkle of roasted crushed pepper and fresh cream.'
    ]
  },
  'rotla': {
    title: 'Warm Bajra Rotla with Desi Ghee & Gur',
    tag: 'Ancient Millet Superfood · Punjab & Haryana Classic',
    lead: 'Stone-milled unpolished pearl millet (Bajra) rotis baked crisp over iron tawas, bathed in golden ghee and eaten with organic jaggery or sarson ka saag.',
    img: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
    steps: [
      'Take 2 cups unpolished Bajra flour and knead with warm water using the base of your palms until pliable.',
      'Pat the dough between damp palms into round flat discs of medium thickness.',
      'Roast on a hot clay tawa or cast iron skillet on medium flame until golden brown spots blossom.',
      'Puff directly on flame, then generously slather with white homemade butter (makhan) or warm desi ghee.'
    ]
  },
  'bowl': {
    title: 'Panch-Beej Superseed Morning Bowl',
    tag: 'High Omega-3 Breakfast · Sustained Energy',
    lead: 'The ultimate daily breakfast topper: crunchy raw & dry-roasted chia, pumpkin, sunflower, flax and sesame seeds over warm dahi or steel-cut oats.',
    img: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=800&q=80',
    steps: [
      'Take 1 bowl of fresh Greek yogurt, creamy curd, or warm oatmeal.',
      'Sprinkle 2 heaping tablespoons of the 5-in-1 Daily Super Seeds mix.',
      'Add a pinch of freshly ground green cardamom powder for natural sweet aroma without sugar.',
      'Drizzle with raw forest honey and sliced almonds for all-day focus and heart-healthy energy.'
    ]
  }
};

function switchRecipe(key) {
  const r = RECIPES_DATA[key];
  if (!r) return;

  const buttons = document.querySelectorAll('.recipe-tab-btn');
  buttons.forEach(b => b.classList.toggle('active', b.dataset.recipe === key));

  const imgEl = document.getElementById('recipeImg');
  const tagEl = document.getElementById('recipeTag');
  const titleEl = document.getElementById('recipeTitle');
  const leadEl = document.getElementById('recipeLead');
  const stepsEl = document.getElementById('recipeSteps');

  if (imgEl) imgEl.src = r.img;
  if (tagEl) tagEl.textContent = r.tag;
  if (titleEl) titleEl.textContent = r.title;
  if (leadEl) leadEl.textContent = r.lead;

  if (stepsEl) {
    stepsEl.innerHTML = r.steps.map((s, idx) => `
      <div class="recipe-step-item">
        <span class="step-num">${idx + 1}</span>
        <p>${s}</p>
      </div>
    `).join('');
  }
}

// ==========================================
// 11. FAQ ACCORDION & SEARCH
// ==========================================
function setupFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach(item => {
    const q = item.querySelector('.faq-question');
    if (!q) return;
    q.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      items.forEach(i => i.classList.remove('active'));
      if (!isActive) item.classList.add('active');
    });
  });

  const search = document.getElementById('faqSearchInput');
  if (search) {
    search.addEventListener('input', (e) => {
      const term = e.target.value.toLowerCase();
      items.forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(term) ? 'block' : 'none';
      });
    });
  }
}

// ==========================================
// 12. CANVAS GOLD & SPICE DUST PARTICLE SYSTEM
// ==========================================
function initHeroParticleCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = canvas.width = canvas.offsetWidth;
  let height = canvas.height = canvas.offsetHeight;

  window.addEventListener('resize', () => {
    if (!canvas) return;
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  });

  const particles = [];
  const colors = ['#e6b349', '#f7d688', '#e67e22', '#7ea349'];

  for (let i = 0; i < 45; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2.2 + 0.6,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 0.4,
      vy: -Math.random() * 0.6 - 0.2,
      alpha: Math.random() * 0.7 + 0.2
    });
  }

  function render() {
    ctx.clearRect(0, 0, width, height);
    for (let p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < 0) {
        p.y = height + 10;
        p.x = Math.random() * width;
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();
    }
    ctx.globalAlpha = 1.0;
    requestAnimationFrame(render);
  }
  render();
}

// ==========================================
// 13. SCROLL REVEAL OBSERVER
// ==========================================
function setupScrollObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal-on-scroll').forEach(el => {
    observer.observe(el);
  });
}

// ==========================================
// 14. BRAND WHITELABEL MODAL / CUSTOMIZER
// ==========================================
function openBrandCustomizer() {
  const current = AppState.brandConfig.brandName;
  const newName = prompt('Customize Store Brand Name (Current: ' + current + '):', current);
  if (newName && newName.trim() !== '') {
    AppState.brandConfig.brandName = newName.trim();
    document.querySelectorAll('.dynamic-brand-name').forEach(el => {
      el.textContent = newName.trim();
    });
    alert(`Brand name updated to "${newName.trim()}" across the entire website!`);
  }
}

// ==========================================
// 15. HERO IMAGE SLIDER ENGINE
// ==========================================
let heroCurrentSlide = 0;
const HERO_TOTAL_SLIDES = 5;
let heroAutoplayTimer = null;

function heroGoToSlide(index) {
  heroCurrentSlide = (index + HERO_TOTAL_SLIDES) % HERO_TOTAL_SLIDES;
  const track = document.getElementById('heroSlideTrack');
  if (track) track.style.transform = `translateX(-${heroCurrentSlide * 20}%)`;
  document.querySelectorAll('.slider-dot').forEach((d, i) =>
    d.classList.toggle('active', i === heroCurrentSlide)
  );
  heroResetAutoplay();
}

function heroSliderNext() { heroGoToSlide(heroCurrentSlide + 1); }
function heroSliderPrev() { heroGoToSlide(heroCurrentSlide - 1); }

function heroResetAutoplay() {
  if (heroAutoplayTimer) clearInterval(heroAutoplayTimer);
  heroAutoplayTimer = setInterval(() => heroGoToSlide(heroCurrentSlide + 1), 4800);
}

// Touch/swipe support for hero slider
(function initHeroSwipe() {
  let touchStartX = 0;
  document.addEventListener('touchstart', e => {
    const wrap = e.target.closest('#heroSliderWrap');
    if (wrap) touchStartX = e.touches[0].clientX;
  }, { passive: true });
  document.addEventListener('touchend', e => {
    const wrap = e.target.closest('#heroSliderWrap');
    if (!wrap) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) diff > 0 ? heroSliderNext() : heroSliderPrev();
  }, { passive: true });
})();

// ==========================================
// 16. INITIALIZATION ON DOM READY
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  loadCartFromStorage();
  renderProducts('all');
  updateCartUI();
  setupFaqAccordion();
  initHeroParticleCanvas();
  setupScrollObserver();
  heroResetAutoplay(); // Start hero slider autoplay

  // Sticky header class toggle
  window.addEventListener('scroll', () => {
    const header = document.querySelector('header.site-header');
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 40);
    }
  });

  // Filter tabs listeners
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts(btn.dataset.filter);
    });
  });

  // City pills click handler
  const cityPills = document.querySelectorAll('.city-pill');
  cityPills.forEach(pill => {
    pill.addEventListener('click', () => {
      cityPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const pin = pill.dataset.pin || '110001';
      const input = document.getElementById('pincodeInput');
      if (input) {
        input.value = pin;
        handlePincodeCheck();
      }
    });
  });
});


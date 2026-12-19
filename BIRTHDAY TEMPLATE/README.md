# Birthday Website Template (Phone-Friendly Edition) ✨

Ek pyaari, aesthetic aur **100% phone-friendly** interactive birthday wish website — WhatsApp par link bhejne aur phone me kholne ke liye specially design ki gayi hai!

## 1. Preview Kaise Dekhein
- **`index.html`** par double-click karo.
- Mobile view test karne ke liye browser me `F12` dabao → phone icon (Toggle Device Toolbar) select karo (`390×844` ya `iPhone`).

## 2. Apni Dost Ke Liye Customize Kaise Karein
Saara text, naam, message, memories, scratch gift aur wish jar notes ek hi file me hain: **`config.js`**.

- `friendName`: Apni dost ka naam (e.g. `"Ananya"`)
- `senderName`: Apna naam (e.g. `"Rahul"`)
- `hero.stickers`: Bouquet ke around floating stickers
- `marqueeItems`: Scrolling golden birthday ribbon ke words
- `compliments`: 6 flip keepsake cards ke sweet notes
- `memories`: 4 swipeable Polaroid photos, captions aur stories
- `letter.paragraphs`: Wax-sealed envelope ke andar ka personal letter
- `cakeSection.candleCount`: Candles ka count (1–8)
- `jarSection.notes`: Wish jar ke sweet reminders & coupons
- `scratchSection`: **Secret Rose-Gold Scratch Ticket** ka gift message

### Apni Real Photos Lagana
1. Photos **`assets/`** folder me daalo (e.g. `photo1.jpg`).
2. `config.js` me `memories` ke andar `image: "assets/photo1.jpg"` update kar do.

## 3. Phone Par Bhejne Ke Liye Live Link (Free!)
1. [Netlify Drop](https://app.netlify.com/drop) open karo.
2. Poora **`BIRTHDAY TEMPLATE`** folder drag-and-drop karo.
3. Kuch seconds me HTTPS link mil jayega — WhatsApp par bhej do!
   - *(HTTPS link hone se **Blow with Mic** feature bhi phone par seamlessly kaam karta hai, aur Open Graph preview card bhi dikhta hai!)*

## Phone-Friendly & Creative Features Included
- **Safe-Area Support + Floating Bottom Navigation Dock** (`Home · Notes · Photos · Letter · Wish`)
- **Arched Wax-Sealed Curtain** with cute ribbon bow & tactile pulsing heart seal
- **Interactive Bouquet** (tap karke floating hearts & sparkles udaao!) + **Editorial Scrolling Marquee**
- **2-Column Thumb-Friendly Flip Keepsake Cards** with live progress bar
- **Swipeable Polaroid Memory Carousel** (4 custom watercolor scenes + snap dots + native **bottom-sheet** lightbox modal!)
- **Cleanly Expanding Wax-Sealed Letter** (phone par zero nested scrollbar!)
- **Midnight Candlelight Vintage Cake** with **floating glowing wish lanterns** + tap ya mic se candle blow-out
- **Tactile Glass Wishing Jar** (shake animation + coupon screenshot stamp)
- **NEW: Rose-Gold Foil Scratch Card** — ungli se scratch karke secret VIP Birthday Pass unlock karo!
- **Haptic vibration feedback** (supported Android phones par), **offline music-box melody**, aur **Send Hearts** footer celebration!

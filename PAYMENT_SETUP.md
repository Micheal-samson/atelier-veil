# Payment & Social Media Integration Setup

This document outlines how to configure payment processing and social media links for your Atelier Veil website.

## Social Media Links

Social media links have been added to the footer and are configured in `/src/data/socialLinks.ts`. 

**To update your social media URLs:**

1. Edit `src/data/socialLinks.ts`
2. Update the `url` field for each social platform
3. The TikTok link is already set to: `https://www.tiktok.com/@itachisolos6`

Example:
```typescript
{
  name: 'instagram',
  url: 'https://www.instagram.com/yourhandle',  // Update this
  label: 'Instagram',
},
```

## Payment Processing (Stripe)

### Step 1: Get Stripe API Keys

1. Go to [Stripe Dashboard](https://dashboard.stripe.com/)
2. Sign up for a free account or log in
3. Navigate to **Developers** → **API Keys**
4. Copy your **Publishable Key** (starts with `pk_`)

### Step 2: Configure Environment Variables

1. Create a `.env.local` file in the project root (copy from `.env.local.example`)
2. Add your Stripe Publishable Key:

```env
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_YOUR_KEY_HERE
```

### Step 3: Install Stripe Packages (Optional for Full Integration)

If you want to use Stripe's full payment processing:

```bash
npm install @stripe/react-stripe-js @stripe/js stripe
```

## Feature Overview

### ✅ Features Implemented

1. **Shopping Cart**
   - Add products to cart from product cards
   - Cart persists during session
   - View cart from top navigation
   - Cart badge shows item count

2. **Checkout Modal**
   - Customer information form
   - Card payment form with validation
   - Order summary display
   - Success/error messaging

3. **Social Media Integration**
   - Social icons in footer with clickable links
   - All major platforms supported: Instagram, TikTok, Pinterest, Twitter, LinkedIn, Facebook
   - Icons from lucide-react
   - Opens links in new tab

### 🛒 How to Use

**For Customers:**
1. Browse products in the "Shop" section
2. Click "Add to Cart" on any product
3. Click the shopping cart icon in the top navigation
4. Review cart items and click "Proceed to Checkout"
5. Fill in contact and payment information
6. Submit to complete the order

**For Business:**
- Update social media URLs in `src/data/socialLinks.ts`
- Configure Stripe keys for real payment processing
- Monitor orders through your Stripe dashboard

## Testing the Checkout

The checkout form currently validates input but doesn't process real payments. To test:

1. Use any email address
2. Use any 16-digit card number (test cards from Stripe)
3. Use any future date for expiry (MM/YY format)
4. Use any 3-4 digit CVC

**Common Stripe Test Cards:**
- `4242 4242 4242 4242` (Success)
- `4000 0000 0000 0002` (Decline)
- `4000 0025 0000 3155` (Require authentication)

## Next Steps for Production

1. **Backend Integration**
   - Create API endpoint to handle payment processing
   - Integrate Stripe server-side verification
   - Store orders in database

2. **Full Stripe Integration**
   - Use `@stripe/react-stripe-js` for secure payment form
   - Implement payment intent workflow
   - Add webhook handlers for payment events

3. **Admin Dashboard**
   - Order management system
   - Inventory tracking
   - Customer management

4. **Email Notifications**
   - Order confirmation emails
   - Shipping updates
   - Customer support emails

## File Structure

```
src/
├── components/
│   ├── TopNav.tsx           # Updated with cart button
│   ├── ProductCard.tsx       # Updated with "Add to Cart" button
│   ├── CheckoutModal.tsx     # New payment modal
│   ├── CartPanel.tsx         # New cart sidebar
│   └── Footer.tsx            # Updated with social links
├── data/
│   └── socialLinks.ts        # New social media configuration
├── hooks/
│   └── useCart.ts            # New cart management hook
└── pages/
    └── Home.tsx              # Updated with cart state
```

## Support

For issues or questions:
1. Check the `.env.local` file is properly configured
2. Verify all social media URLs are correct
3. Test payment form with Stripe test cards
4. Check browser console for any JavaScript errors

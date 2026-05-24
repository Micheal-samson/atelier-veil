import { useState } from 'react';
import { X } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  total: number;
  itemCount: number;
  items?: Array<{ id: string; title: string; quantity: number; price: string }>;
}

interface Order {
  id: string;
  date: string;
  items: Array<{ id: string; title: string; quantity: number; price: string }>;
  total: number;
  status: 'completed' | 'pending';
}

export default function CheckoutModal({ isOpen, onClose, total, itemCount, items = [] }: CheckoutModalProps) {
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [country, setCountry] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvc, setCvc] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [orderNumber, setOrderNumber] = useState('');
  const [showAddressSection, setShowAddressSection] = useState(true);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setErrorMessage('');
    setSuccessMessage('');

    // Validate form
    if (!email || !fullName || !address || !city || !zipCode || !country || !cardNumber || !expiryDate || !cvc) {
      setErrorMessage('Please fill in all fields');
      setIsProcessing(false);
      return;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorMessage('Please enter a valid email');
      setIsProcessing(false);
      return;
    }

    // Validate card number (basic check)
    if (cardNumber.replace(/\s/g, '').length !== 16) {
      setErrorMessage('Card number must be 16 digits');
      setIsProcessing(false);
      return;
    }

    // Validate expiry
    const expiryRegex = /^\d{2}\/\d{2}$/;
    if (!expiryRegex.test(expiryDate)) {
      setErrorMessage('Expiry must be MM/YY format');
      setIsProcessing(false);
      return;
    }

    // Validate CVC
    if (cvc.length < 3 || cvc.length > 4) {
      setErrorMessage('CVC must be 3-4 digits');
      setIsProcessing(false);
      return;
    }

    // Simulate payment processing
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Generate order number and save to localStorage
      const newOrderNumber = `ORD-${Date.now()}`;
      const order: Order = {
        id: newOrderNumber,
        date: new Date().toISOString(),
        items: items,
        total: total,
        status: 'completed',
      };

      // Save order to user's order history
      const orders = JSON.parse(localStorage.getItem('orders') || '[]');
      orders.push(order);
      localStorage.setItem('orders', JSON.stringify(orders));

      // Save user data
      const userData = {
        email,
        fullName,
        address,
        city,
        zipCode,
        country,
      };
      localStorage.setItem('lastShippingAddress', JSON.stringify(userData));

      setOrderNumber(newOrderNumber);
      setSuccessMessage(`Order #${newOrderNumber} confirmed! Total: $${total.toFixed(2)}`);
      setTimeout(() => {
        onClose();
        setEmail('');
        setFullName('');
        setAddress('');
        setCity('');
        setZipCode('');
        setCountry('');
        setCardNumber('');
        setExpiryDate('');
        setCvc('');
        setSuccessMessage('');
        setOrderNumber('');
      }, 3000);
    } catch {
      setErrorMessage('Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\s/g, '');
    if (/^\d*$/.test(value) && value.length <= 16) {
      const formatted = value.replace(/(\d{4})/g, '$1 ').trim();
      setCardNumber(formatted);
    }
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
      value = value.slice(0, 2) + '/' + value.slice(2, 4);
    }
    if (value.length <= 5) {
      setExpiryDate(value);
    }
  };

  const handleCvcChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    if (value.length <= 4) {
      setCvc(value);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-obsidian rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto border border-[rgba(245,240,235,0.1)]">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[rgba(245,240,235,0.1)]">
          <h2 className="font-display text-2xl font-medium text-alabaster">Checkout</h2>
          <button
            onClick={onClose}
            className="text-mist hover:text-alabaster transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Order Summary */}
          <div className="mb-6 pb-6 border-b border-[rgba(245,240,235,0.1)]">
            <p className="text-sm text-mist mb-2">Order Summary</p>
            <p className="text-alabaster font-display text-lg">{itemCount} item(s)</p>
            <p className="text-gold font-display text-2xl mt-2">${total.toFixed(2)}</p>
          </div>

          {/* Messages */}
          {successMessage && (
            <div className="mb-4 p-3 bg-green-900 bg-opacity-30 border border-green-700 rounded text-green-300 text-sm">
              {successMessage}
            </div>
          )}

          {errorMessage && (
            <div className="mb-4 p-3 bg-red-900 bg-opacity-30 border border-red-700 rounded text-red-300 text-sm">
              {errorMessage}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Shipping Address Section */}
            {showAddressSection && (
              <>
                <div className="mb-4 pb-4 border-b border-[rgba(245,240,235,0.2)]">
                  <h3 className="text-alabaster font-medium text-sm mb-4">Shipping Address</h3>
                  
                  {/* Full Name */}
                  <div className="mb-3">
                    <label className="block text-xs text-gold uppercase tracking-wider mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your Full Name"
                      className="w-full bg-transparent border-b border-[rgba(245,240,235,0.2)] text-alabaster text-sm py-2 outline-none placeholder:text-[rgba(245,240,235,0.25)] focus:border-gold transition-colors"
                      disabled={isProcessing}
                    />
                  </div>

                  {/* Email */}
                  <div className="mb-3">
                    <label className="block text-xs text-gold uppercase tracking-wider mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="w-full bg-transparent border-b border-[rgba(245,240,235,0.2)] text-alabaster text-sm py-2 outline-none placeholder:text-[rgba(245,240,235,0.25)] focus:border-gold transition-colors"
                      disabled={isProcessing}
                    />
                  </div>

                  {/* Address */}
                  <div className="mb-3">
                    <label className="block text-xs text-gold uppercase tracking-wider mb-2">
                      Street Address
                    </label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="123 Main Street"
                      className="w-full bg-transparent border-b border-[rgba(245,240,235,0.2)] text-alabaster text-sm py-2 outline-none placeholder:text-[rgba(245,240,235,0.25)] focus:border-gold transition-colors"
                      disabled={isProcessing}
                    />
                  </div>

                  {/* City */}
                  <div className="mb-3">
                    <label className="block text-xs text-gold uppercase tracking-wider mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="New York"
                      className="w-full bg-transparent border-b border-[rgba(245,240,235,0.2)] text-alabaster text-sm py-2 outline-none placeholder:text-[rgba(245,240,235,0.25)] focus:border-gold transition-colors"
                      disabled={isProcessing}
                    />
                  </div>

                  {/* Zip Code */}
                  <div className="mb-3">
                    <label className="block text-xs text-gold uppercase tracking-wider mb-2">
                      Zip Code
                    </label>
                    <input
                      type="text"
                      value={zipCode}
                      onChange={(e) => setZipCode(e.target.value)}
                      placeholder="10001"
                      className="w-full bg-transparent border-b border-[rgba(245,240,235,0.2)] text-alabaster text-sm py-2 outline-none placeholder:text-[rgba(245,240,235,0.25)] focus:border-gold transition-colors"
                      disabled={isProcessing}
                    />
                  </div>

                  {/* Country */}
                  <div>
                    <label className="block text-xs text-gold uppercase tracking-wider mb-2">
                      Country
                    </label>
                    <input
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      placeholder="United States"
                      className="w-full bg-transparent border-b border-[rgba(245,240,235,0.2)] text-alabaster text-sm py-2 outline-none placeholder:text-[rgba(245,240,235,0.25)] focus:border-gold transition-colors"
                      disabled={isProcessing}
                    />
                  </div>
                </div>
              </>
            )}

            {/* Payment Section */}
            <div className="mb-4 pb-4 border-b border-[rgba(245,240,235,0.2)]">
              <h3 className="text-alabaster font-medium text-sm mb-4">Payment</h3>
              
              {/* Card Number */}
              <div className="mb-3">
                <label className="block text-xs text-gold uppercase tracking-wider mb-2">
                  Card Number
                </label>
                <input
                  type="text"
                  value={cardNumber}
                  onChange={handleCardNumberChange}
                  placeholder="1234 5678 9012 3456"
                  className="w-full bg-transparent border-b border-[rgba(245,240,235,0.2)] text-alabaster text-sm py-2 outline-none placeholder:text-[rgba(245,240,235,0.25)] focus:border-gold transition-colors font-mono"
                  disabled={isProcessing}
                />
              </div>

              {/* Expiry and CVC */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gold uppercase tracking-wider mb-2">
                    Expiry
                  </label>
                  <input
                    type="text"
                    value={expiryDate}
                    onChange={handleExpiryChange}
                    placeholder="MM/YY"
                    className="w-full bg-transparent border-b border-[rgba(245,240,235,0.2)] text-alabaster text-sm py-2 outline-none placeholder:text-[rgba(245,240,235,0.25)] focus:border-gold transition-colors font-mono"
                    disabled={isProcessing}
                  />
                </div>
                <div>
                  <label className="block text-xs text-gold uppercase tracking-wider mb-2">
                    CVC
                  </label>
                  <input
                    type="text"
                    value={cvc}
                    onChange={handleCvcChange}
                    placeholder="123"
                    className="w-full bg-transparent border-b border-[rgba(245,240,235,0.2)] text-alabaster text-sm py-2 outline-none placeholder:text-[rgba(245,240,235,0.25)] focus:border-gold transition-colors font-mono"
                    disabled={isProcessing}
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isProcessing}
              className="w-full mt-6 font-display text-sm font-medium uppercase tracking-[0.12em] text-obsidian bg-gold px-8 py-3.5 rounded hover:bg-opacity-90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? 'Processing...' : `Pay $${total.toFixed(2)}`}
            </button>
          </form>

          {/* Payment Methods */}
          <div className="mt-6 pt-6 border-t border-[rgba(245,240,235,0.1)]">
            <p className="text-xs text-mist text-center">
              🔒 Your payment information is secure and encrypted
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

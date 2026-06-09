/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { motion } from 'motion/react';
import PageTransition from '../components/PageTransition';
import { CreditCard, CheckCircle, ShieldCheck, Mail, ArrowRight, Tag, HelpCircle, Smartphone, Wallet, Shield, Fingerprint } from 'lucide-react';

export default function Checkout() {
  const { plans, purchaseMembership, showToast } = useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Selected details from search parameters
  const planId = searchParams.get('plan') || 'pro';
  const billingCycle = searchParams.get('billing') === 'yearly' ? 'yearly' : 'monthly';

  const matchedPlan = plans.find(p => p.id === planId) || plans[1]; // default to VIP-Pro
  
  const basePrice = billingCycle === 'monthly' ? matchedPlan.priceMonthly : matchedPlan.priceYearly;

  // Invoice calculations
  const [promoCode, setPromoCode] = useState('');
  const [discountValue, setDiscountValue] = useState(0);
  const [processing, setProcessing] = useState(false);

  const finalTotalAmount = Math.max(0, basePrice - discountValue);

  // Active payment method
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'applepay' | 'googlepay' | 'paypal'>('card');

  // Alternative payment inputs
  const [paypalEmail, setPaypalEmail] = useState('');
  const [isSimulatingNfc, setIsSimulatingNfc] = useState(false);

  // Card Metadata Card Inputs
  const [cardHolder, setCardHolder] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExp, setCardExp] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Apply code computations
  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'PRIMEFIT20') {
      const computedDiscount = Math.round(basePrice * 0.2); // 20% Discount
      setDiscountValue(computedDiscount);
      showToast('Coupon applied successfully! You received 20% off.', 'success');
    } else {
      showToast('Invalid coupon code.', 'error');
    }
  };

  // Safe masks formatting helper
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '');
    const formatted = raw.match(/.{1,4}/g)?.join(' ') || raw;
    setCardNumber(formatted.substring(0, 19)); // Max 16 digits + 3 spaces
  };

  const handleExpChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '');
    let formatted = raw;
    if (raw.length > 2) {
      formatted = `${raw.substring(0, 2)}/${raw.substring(2, 4)}`;
    }
    setCardExp(formatted.substring(0, 5));
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '');
    setCardCvv(raw.substring(0, 4));
  };

  // Complete Payment Action
  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cardHolder.trim() || cardNumber.length < 19 || cardExp.length < 5 || cardCvv.length < 3) {
      showToast('Please complete all payment details.', 'error');
      return;
    }

    setProcessing(true);
    try {
      // Execute Context membership checkout triggers
      await purchaseMembership(matchedPlan.id, billingCycle);
      navigate(`/success?plan=${matchedPlan.id}&billing=${billingCycle}&amount=${finalTotalAmount}`);
    } catch (err) {
      showToast('Payment failed. Please try again.', 'error');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <PageTransition className="bg-zinc-950 text-white min-h-screen pt-32 pb-24 font-sans select-none relative overflow-hidden">
      {/* Background radial bubbles */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-cyan-950/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-purple-950/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Page title */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase block text-glow-blue">Membership Checkout</span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight leading-tight">
           Complete Your Membership Purchase
          </h1>
          <p className="text-zinc-500 text-xs sm:text-sm">
            Review your membership details and complete your payment securely.
          </p>
        </div>

        {/* Dynamic Splits Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Cardholder Details Left Panel (Width 7 cols) */}
          <div className="lg:col-span-7 glass-panel p-8 rounded-none border border-white/10 text-left space-y-6">
            <h3 className="font-display font-medium text-white text-md border-b border-white/5 pb-3 uppercase tracking-widest">
              Choose Payment Method
            </h3>

            {/* Payment Options Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                type="button"
                id="payment-method-card"
                onClick={() => setPaymentMethod('card')}
                className={`py-3.5 px-2 border font-mono text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer flex flex-col items-center justify-center space-y-1.5 ${
                  paymentMethod === 'card'
                    ? 'bg-white text-black border-white'
                    : 'bg-[#050505] border-white/10 text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <CreditCard className="w-4 h-4 shrink-0" />
                <span>Card</span>
              </button>

              <button
                type="button"
                id="payment-method-applepay"
                onClick={() => setPaymentMethod('applepay')}
                className={`py-3.5 px-2 border font-mono text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer flex flex-col items-center justify-center space-y-1.5 ${
                  paymentMethod === 'applepay'
                    ? 'bg-white text-black border-white'
                    : 'bg-[#050505] border-white/10 text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Smartphone className="w-4 h-4 shrink-0" />
                <span>Apple Pay</span>
              </button>

              <button
                type="button"
                id="payment-method-googlepay"
                onClick={() => setPaymentMethod('googlepay')}
                className={`py-3.5 px-2 border font-mono text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer flex flex-col items-center justify-center space-y-1.5 ${
                  paymentMethod === 'googlepay'
                    ? 'bg-white text-black border-white'
                    : 'bg-[#050505] border-white/10 text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Wallet className="w-4 h-4 shrink-0" />
                <span>Google Pay</span>
              </button>

              <button
                type="button"
                id="payment-method-paypal"
                onClick={() => setPaymentMethod('paypal')}
                className={`py-3.5 px-2 border font-mono text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer flex flex-col items-center justify-center space-y-1.5 ${
                  paymentMethod === 'paypal'
                    ? 'bg-white text-black border-white'
                    : 'bg-[#050505] border-white/10 text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Shield className="w-4 h-4 shrink-0" />
                <span>PayPal</span>
              </button>
            </div>

            {/* Dynamic Panel renderer */}
            {paymentMethod === 'card' && (
              <div className="space-y-6">
                {/* Simulated Visa/Mastercard support badges */}
                <div className="flex justify-between items-center bg-[#050505]/40 p-4 border border-white/10 rounded-none">
                  <span className="text-xxs font-mono text-zinc-500 uppercase tracking-widest">SUPPORTED NETWORKS:</span>
                  <div className="flex gap-2">
                    {['VISA', 'MASTERCARD', 'AMEX', 'STRIPE'].map((badge) => (
                      <span
                        key={badge}
                        className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-none text-[9px] font-mono text-zinc-400 font-bold tracking-wider"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Direct Form Submit */}
                <form onSubmit={handlePay} className="space-y-5">
                  <div className="space-y-1.5">
                    <label className="text-xxs font-mono text-white/40 uppercase tracking-widest block font-semibold">CARDHOLDER NAME</label>
                    <input
                      id="checkout-holder-input"
                      type="text"
                      required
                      placeholder="Adrian Sterling"
                      value={cardHolder}
                      onChange={(e) => setCardHolder(e.target.value)}
                      className="w-full bg-[#050505] border border-white/10 rounded-none px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-700 focus:border-cyan-400 focus:outline-none transition-all font-sans"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xxs font-mono text-white/40 uppercase tracking-widest block font-semibold">Card Number</label>
                    <div className="relative font-mono">
                      <CreditCard className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-white/30" />
                      <input
                        id="checkout-number-input"
                        type="text"
                        required
                        placeholder="4000 1234 5678 9010"
                        value={cardNumber}
                        onChange={handleCardNumberChange}
                        className="w-full bg-[#050505] border border-white/10 rounded-none pl-11 pr-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-700 focus:border-cyan-400 focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xxs font-mono text-white/40 uppercase tracking-widest block font-semibold">Expiry Date</label>
                      <input
                        id="checkout-exp-input"
                        type="text"
                        required
                        placeholder="MM/YY"
                        value={cardExp}
                        onChange={handleExpChange}
                        className="w-full bg-[#050505] border border-white/10 rounded-none px-4 py-3 text-xs text-zinc-100 placeholder:text-zinc-700 focus:border-cyan-400 focus:outline-none transition-all font-mono"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xxs font-mono text-white/40 uppercase tracking-widest block font-semibold">CVV</label>
                      <input
                        id="checkout-cvv-input"
                        type="password"
                        required
                        maxLength={3}
                        placeholder="123"
                        value={cardCvv}
                        onChange={handleCvvChange}
                        className="w-full bg-[#050505] border border-white/10 rounded-none px-4 py-3 text-xs text-zinc-100 placeholder:text-zinc-700 focus:border-cyan-400 focus:outline-none transition-all font-mono"
                      />
                    </div>
                  </div>

                  <button
                    id="checkout-submit-pay"
                    type="submit"
                    disabled={processing}
                    className="w-full py-4 bg-white text-black font-mono text-xs font-bold uppercase rounded-none tracking-widest transition-all hover:bg-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] cursor-pointer flex items-center justify-center space-x-1"
                  >
                    <span>{processing ? 'Processing Payment...' : `Pay Now • $${finalTotalAmount}`}</span>
                    <ArrowRight className="w-4 h-4 ml-1 shrink-0" />
                  </button>
                </form>
              </div>
            )}

            {paymentMethod === 'applepay' && (
              <div className="space-y-6 bg-[#050505] border border-white/5 p-6 rounded-none text-center">
                <div className="flex flex-col items-center justify-center space-y-4 py-8">
                  <div className="relative">
                    <div className={`p-5 rounded-full border ${isSimulatingNfc ? 'bg-cyan-400/10 border-cyan-400 animate-pulse font-bold' : 'bg-white/5 border-white/10'} transition-all duration-300`}>
                      <Fingerprint className={`w-12 h-12 ${isSimulatingNfc ? 'text-cyan-400' : 'text-zinc-400'}`} />
                    </div>
                    {isSimulatingNfc && (
                      <span className="absolute -inset-2 rounded-full border border-cyan-400/30 animate-ping" />
                    )}
                  </div>
                  
                  <div className="space-y-1">
                    <h4 className="font-display font-semibold text-white text-sm uppercase tracking-widest">
                      {isSimulatingNfc ? 'Authorizing Payment' : 'Apple Pay'}
                    </h4>
                    <p className="text-zinc-500 font-mono text-[10px] leading-relaxed max-w-xs mx-auto uppercase">
                      {isSimulatingNfc ? 'Verifying your payment securely.' : 'Use Face ID or Touch ID to complete payment.'}
                    </p>
                  </div>
                </div>

                <button
                  id="checkout-applepay-btn"
                  type="button"
                  disabled={processing || isSimulatingNfc}
                  onClick={async () => {
                    setIsSimulatingNfc(true);
                    setProcessing(true);
                    setTimeout(async () => {
                      try {
                        await purchaseMembership(matchedPlan.id, billingCycle);
                        navigate(`/success?plan=${matchedPlan.id}&billing=${billingCycle}&amount=${finalTotalAmount}&gateway=applepay`);
                      } catch (err) {
                        showToast('Apple Pay payment failed.', 'error');
                      } finally {
                        setIsSimulatingNfc(false);
                        setProcessing(false);
                      }
                    }, 1500);
                  }}
                  className="w-full py-4 bg-white text-black font-mono text-xs font-bold uppercase rounded-none tracking-widest transition-all hover:bg-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] cursor-pointer flex items-center justify-center space-x-1"
                >
                  <span>{isSimulatingNfc ? 'Verifying...' : `PAY WITH APPLE PAY • $${finalTotalAmount}`}</span>
                </button>
              </div>
            )}

            {paymentMethod === 'googlepay' && (
              <div className="space-y-6 bg-[#050505] border border-white/5 p-6 rounded-none text-center">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 p-4 bg-white/5 border border-white/10 rounded-none text-left">
                    <Shield className="w-5 h-5 text-cyan-400 shrink-0" />
                    <div>
                      <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest block">Secure Checkout</span>
                      <h5 className="text-white text-xs font-bold uppercase tracking-wider">Pay with Google Pay</h5>
                    </div>
                  </div>
                  
                  <div className="py-6 text-zinc-550 font-mono text-[10px] leading-relaxed uppercase">
                    Complete your purchase using Google Pay.
                  </div>
                </div>

                <button
                  id="checkout-googlepay-btn"
                  type="button"
                  disabled={processing}
                  onClick={async () => {
                    setProcessing(true);
                    setTimeout(async () => {
                      try {
                        await purchaseMembership(matchedPlan.id, billingCycle);
                        navigate(`/success?plan=${matchedPlan.id}&billing=${billingCycle}&amount=${finalTotalAmount}&gateway=googlepay`);
                      } catch (err) {
                        showToast('Google Pay transaction tunnel failed.', 'error');
                      } finally {
                        setProcessing(false);
                      }
                    }, 1200);
                  }}
                  className="w-full py-4 bg-white text-black font-mono text-xs font-bold uppercase rounded-none tracking-widest transition-all hover:bg-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] cursor-pointer flex items-center justify-center space-x-1"
                >
                  <span>{processing ? 'Processing Payment...' : `PAY WITH GPAY • $${finalTotalAmount}`}</span>
                </button>
              </div>
            )}

            {paymentMethod === 'paypal' && (
              <div className="space-y-6 bg-[#050505] border border-white/5 p-6 rounded-none text-left">
                <div className="space-y-1.5">
                  <label className="text-xxs font-mono text-white/40 uppercase tracking-widest block font-semibold">PayPal Email Address</label>
                  <div className="relative font-mono">
                    <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-white/30" />
                    <input
                      id="checkout-paypal-input"
                      type="email"
                      required
                      placeholder="adrian@primefit-member.com"
                      value={paypalEmail}
                      onChange={(e) => setPaypalEmail(e.target.value)}
                      className="w-full bg-[#050505] border border-white/10 rounded-none pl-11 pr-4 py-3 text-sm text-zinc-200 placeholder:text-zinc-600 focus:border-cyan-400 focus:outline-none transition-all font-sans"
                    />
                  </div>
                </div>

                <div className="py-2 text-zinc-550 font-mono text-[10px] leading-relaxed uppercase">
                  You will be redirected to PayPal to complete your payment securely.
                </div>

                <button
                  id="checkout-paypal-btn"
                  type="button"
                  disabled={processing}
                  onClick={async () => {
                    if (!paypalEmail.trim() || !paypalEmail.includes('@')) {
                      showToast('Please specify a valid PayPal profile address.', 'error');
                      return;
                    }
                    setProcessing(true);
                    setTimeout(async () => {
                      try {
                        await purchaseMembership(matchedPlan.id, billingCycle);
                        navigate(`/success?plan=${matchedPlan.id}&billing=${billingCycle}&amount=${finalTotalAmount}&gateway=paypal`);
                      } catch (err) {
                        showToast('PayPal payment failed.', 'error');
                      } finally {
                        setProcessing(false);
                      }
                    }, 1200);
                  }}
                  className="w-full py-4 bg-white text-black font-mono text-xs font-bold uppercase rounded-none tracking-widest transition-all hover:bg-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] cursor-pointer flex items-center justify-center space-x-1"
                >
                  <span>{processing ? 'Processing Payment...' : `Continue with PayPal • $${finalTotalAmount}`}</span>
                </button>
              </div>
            )}
          </div>

          {/* Cart summary Right Side (Width 5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Plan item summary card */}
            <div className="glass-panel p-6 rounded-none border border-white/10 text-left space-y-6 bg-[#050505]">
              <h3 className="font-display font-medium text-white text-sm border-b border-white/5 pb-2 uppercase tracking-widest">
                Order Summary
              </h3>

              <div className="p-4 bg-[#050505] border border-white/10 rounded-none space-y-1 font-mono text-xs text-zinc-400">
                <span className="text-xxs text-cyan-400 font-bold uppercase block tracking-wider">Selected Plan</span>
                <h4 className="font-display font-bold text-white text-md tracking-normal mt-1 uppercase">{matchedPlan.name}</h4>
                <span>Billing Cycle: {billingCycle.toUpperCase()} Monthly</span>
              </div>

              {/* Promo input field */}
              <form onSubmit={handleApplyPromo} className="space-y-2">
                <div className="relative font-mono">
                  <Tag className="absolute left-3.5 top-3 w-4 h-4 text-white/30" />
                  <input
                    id="checkout-promo-input"
                    type="text"
                    placeholder="Enter Coupon (e.g. PRIMEFIT20)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="w-full bg-[#050505] border border-white/10 rounded-none pl-11 pr-24 py-2.5 text-xs text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-cyan-400 uppercase"
                  />
                  <button
                    id="checkout-apply-promo-btn"
                    type="submit"
                    className="absolute right-2 top-2 px-3 py-1 bg-white text-black font-bold text-[10px] hover:bg-cyan-400 rounded-none border border-white cursor-pointer transition-colors"
                  >
                    APPLY
                  </button>
                </div>
                <p className="text-[10px] text-zinc-500 font-mono text-left uppercase tracking-wide">Code: PRIMEFIT20 unlocks 20% off all physical sequences.</p>
              </form>

              {/* Subtotal metrics list */}
              <div className="space-y-3.5 border-t border-white/5 pt-4 font-mono text-xs text-zinc-500">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-zinc-300 font-bold">${basePrice}.00</span>
                </div>
                
                {discountValue > 0 && (
                  <div className="flex justify-between text-cyan-400">
                    <span>Discount (20%)</span>
                    <span className="font-bold">-${discountValue}.00</span>
                  </div>
                )}

                <div className="flex justify-between text-white font-sans text-sm font-bold border-t border-white/5 pt-4 uppercase tracking-wider">
                  <span>Total</span>
                  <span className="text-cyan-400 text-base font-mono">${finalTotalAmount}.00</span>
                </div>
              </div>
            </div>

            {/* Direct biosecurity checks details */}
            <div className="flex items-start space-x-3 text-xxs text-zinc-650 leading-relaxed max-w-sm mx-auto font-mono text-left">
              <ShieldCheck className="w-5 h-5 text-cyan-500 shrink-0 mt-0.5" />
              <span>
                By completing your purchase, you agree to the selected billing cycle. You can cancel your membership anytime.
              </span>
            </div>

          </div>

        </div>

      </div>
    </PageTransition>
  );
}

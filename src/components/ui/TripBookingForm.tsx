import React, { useMemo, useState } from 'react';
import { ShieldCheck, Calendar, Users, Building2, User, Phone, Mail } from 'lucide-react';
import Button from './Button';
import { Trip } from '../../types';
import { calculateTripPricing } from '../../utils/pricing';
import { formatCurrency } from '../../utils/helpers';

interface TripBookingFormProps {
  trip: Trip;
  onConfirm: (booking: {
    customerName: string;
    phone: string;
    email: string;
    travelDate: string;
    adults: number;
    children: number;
    rooms: number;
    hotelCategory: '3-star' | '4-star' | '5-star';
    totalAmount: number;
  }) => void;
  onCancel: () => void;
}

const inputClass = 'w-full px-3 py-2 rounded-lg bg-navy-800/60 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition';

const TripBookingForm: React.FC<TripBookingFormProps> = ({ trip, onConfirm, onCancel }) => {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);
  const [hotelCategory, setHotelCategory] = useState<'3-star' | '4-star' | '5-star'>('3-star');
  const [showSummary, setShowSummary] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const pricing = useMemo(
    () => calculateTripPricing(trip, adults, children, rooms, hotelCategory),
    [trip, adults, children, rooms, hotelCategory]
  );

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (!customerName.trim()) e.name = 'Please enter your name';
    if (!/^[6-9]\d{9}$/.test(phone.replace(/\s/g, ''))) e.phone = 'Enter a valid 10-digit Indian mobile number';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Enter a valid email address';
    if (!travelDate) e.travelDate = 'Select your travel date';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleReview = () => {
    if (validate()) setShowSummary(true);
  };

  const handleConfirm = () => {
    onConfirm({
      customerName,
      phone,
      email,
      travelDate,
      adults,
      children,
      rooms,
      hotelCategory,
      totalAmount: pricing.total
    });
  };

  return (
    <div className="space-y-6">
      {!showSummary ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-2 text-sm text-gray-300 mb-1"><User className="h-4 w-4 text-purple-400" />Full Name</label>
              <input className={inputClass} value={customerName} onChange={e => setCustomerName(e.target.value)} placeholder="e.g. Arjun Sharma" />
              {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm text-gray-300 mb-1"><Phone className="h-4 w-4 text-purple-400" />Phone (10-digit)</label>
              <input className={inputClass} value={phone} onChange={e => setPhone(e.target.value)} placeholder="98765 43210" maxLength={12} />
              {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm text-gray-300 mb-1"><Mail className="h-4 w-4 text-purple-400" />Email</label>
              <input className={inputClass} type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.in" />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm text-gray-300 mb-1"><Calendar className="h-4 w-4 text-purple-400" />Travel Date</label>
              <input className={inputClass} type="date" min={new Date().toISOString().split('T')[0]} value={travelDate} onChange={e => setTravelDate(e.target.value)} />
              {errors.travelDate && <p className="text-red-400 text-xs mt-1">{errors.travelDate}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="flex items-center gap-2 text-sm text-gray-300 mb-1"><Users className="h-4 w-4 text-purple-400" />Adults</label>
              <select className={inputClass} value={adults} onChange={e => setAdults(Number(e.target.value))}>
                {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} adult{n > 1 ? 's' : ''}</option>)}
              </select>
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm text-gray-300 mb-1"><Users className="h-4 w-4 text-purple-400" />Children (2–11 yrs)</label>
              <select className={inputClass} value={children} onChange={e => setChildren(Number(e.target.value))}>
                {[0,1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} child{n !== 1 ? 'ren' : ''}</option>)}
              </select>
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm text-gray-300 mb-1"><Building2 className="h-4 w-4 text-purple-400" />Rooms</label>
              <select className={inputClass} value={rooms} onChange={e => setRooms(Number(e.target.value))}>
                {[1,2,3,4,5].map(n => <option key={n} value={n}>{n} room{n > 1 ? 's' : ''}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-2">Hotel Preference</label>
            <div className="grid grid-cols-3 gap-3">
              {(['3-star', '4-star', '5-star'] as const).map(cat => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setHotelCategory(cat)}
                  className={`p-3 rounded-xl border text-center transition-all ${
                    hotelCategory === cat
                      ? 'border-purple-500 bg-purple-500/10 text-white shadow-lg shadow-purple-500/10'
                      : 'border-white/10 bg-navy-800/40 text-gray-400 hover:border-purple-500/40'
                  }`}
                >
                  <span className="block font-semibold">{cat.charAt(0).toUpperCase() + cat.slice(1)}</span>
                  <span className="block text-xs mt-1 text-gray-400">
                    {cat === '3-star' ? 'Included' : `+${formatCurrency(calculateTripPricing(trip, adults, children, rooms, cat).hotelUpgradePerPerson)}/person`}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-navy-800/60 border border-white/10 p-4 space-y-2">
            <h4 className="font-semibold text-white mb-3">Price Summary</h4>
            <PriceRow label={`Adults (${adults} × ${formatCurrency(pricing.basePerPerson + pricing.hotelUpgradePerPerson)})`} value={formatCurrency(pricing.adultTotal)} />
            {children > 0 && <PriceRow label={`Children (${children} × 60% fare)`} value={formatCurrency(pricing.childrenTotal)} />}
            {pricing.roomsExtraCharge > 0 && <PriceRow label={`Extra rooms (${pricing.roomsAddOn})`} value={formatCurrency(pricing.roomsExtraCharge)} />}
            {pricing.hotelUpgradePerPerson > 0 && <PriceRow label={`${hotelCategory} hotel upgrade`} value="Included above" muted />}
            <PriceRow label="Convenience fee" value={formatCurrency(pricing.convenienceFee)} />
            <PriceRow label="GST (5%)" value={formatCurrency(pricing.taxes)} />
            <div className="border-t border-white/10 pt-2 flex justify-between items-center">
              <span className="font-semibold text-white">Total</span>
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-fuchsia-400 bg-clip-text text-transparent">{formatCurrency(pricing.total)}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button variant="outline" fullWidth onClick={onCancel}>Cancel</Button>
            <Button fullWidth onClick={handleReview}>Review Booking</Button>
          </div>
        </>
      ) : (
        <div className="space-y-5">
          <div className="rounded-xl bg-gradient-to-br from-purple-500/10 to-fuchsia-500/5 border border-purple-500/30 p-5 space-y-3">
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
              <h4 className="font-semibold text-white">Booking Summary</h4>
              <span className="ml-auto text-xs px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">Demo booking — not a real payment</span>
            </div>
            <SummaryRow label="Package" value={trip.title} />
            <SummaryRow label="Destination" value={`${trip.destination}, ${trip.state}`} />
            <SummaryRow label="Duration" value={`${trip.days} Days / ${trip.nights} Nights`} />
            <SummaryRow label="Name" value={customerName} />
            <SummaryRow label="Phone" value={phone} />
            <SummaryRow label="Email" value={email} />
            <SummaryRow label="Travel Date" value={new Date(travelDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })} />
            <SummaryRow label="Travellers" value={`${adults} adult${adults > 1 ? 's' : ''}${children > 0 ? `, ${children} child${children > 1 ? 'ren' : ''}` : ''}`} />
            <SummaryRow label="Rooms" value={`${rooms} × ${hotelCategory}`} />
            <div className="border-t border-purple-500/20 pt-3 flex justify-between items-center">
              <span className="font-semibold text-white">Amount Payable</span>
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-fuchsia-400 bg-clip-text text-transparent">{formatCurrency(pricing.total)}</span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button variant="outline" fullWidth onClick={() => setShowSummary(false)}>Edit Details</Button>
            <Button fullWidth onClick={handleConfirm}>Confirm Booking</Button>
          </div>
        </div>
      )}
    </div>
  );
};

const PriceRow = ({ label, value, muted }: { label: string; value: string; muted?: boolean }) => (
  <div className="flex justify-between text-sm">
    <span className="text-gray-400">{label}</span>
    <span className={muted ? 'text-gray-500' : 'text-gray-200'}>{value}</span>
  </div>
);

const SummaryRow = ({ label, value }: { label: string; value: string }) => (
  <div className="flex justify-between text-sm gap-4">
    <span className="text-gray-400 shrink-0">{label}</span>
    <span className="text-gray-100 text-right">{value}</span>
  </div>
);

export default TripBookingForm;

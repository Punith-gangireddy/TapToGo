import React, { useMemo, useState } from 'react';
import { MapPin, Calendar, Clock, Users, Car, UserCheck } from 'lucide-react';
import Button from './Button';
import { Vehicle } from '../../types';
import { calculateRentalDays, calculateRentalPricing } from '../../utils/pricing';
import { formatCurrency } from '../../utils/helpers';

interface RentalBookingFormProps {
  vehicle: Vehicle;
  onConfirm: (booking: {
    pickupLocation: string;
    dropLocation: string;
    pickupDate: string;
    pickupTime: string;
    dropDate: string;
    dropTime: string;
    passengers: number;
    serviceMode: 'self-drive' | 'chauffeur';
    totalAmount: number;
    customerName: string;
  }) => void;
  onCancel: () => void;
}

const inputClass = 'w-full px-3 py-2 rounded-lg bg-navy-800/60 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition';

const RentalBookingForm: React.FC<RentalBookingFormProps> = ({ vehicle, onConfirm, onCancel }) => {
  const [pickupLocation, setPickupLocation] = useState(vehicle.rentalLocation.city);
  const [dropLocation, setDropLocation] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [pickupTime, setPickupTime] = useState('10:00');
  const [dropDate, setDropDate] = useState('');
  const [dropTime, setDropTime] = useState('10:00');
  const [passengers, setPassengers] = useState(2);
  const [serviceMode, setServiceMode] = useState<'self-drive' | 'chauffeur'>('self-drive');
  const [customerName, setCustomerName] = useState('');
  const [showSummary, setShowSummary] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const days = useMemo(() => calculateRentalDays(pickupDate, dropDate), [pickupDate, dropDate]);
  const pricing = useMemo(() => calculateRentalPricing(vehicle.pricePerDay, days, serviceMode), [vehicle.pricePerDay, days, serviceMode]);

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (!pickupLocation.trim()) e.pickupLocation = 'Enter a pickup location';
    if (!dropLocation.trim()) e.dropLocation = 'Enter a drop location';
    if (!pickupDate) e.pickupDate = 'Select pickup date';
    if (!dropDate) e.dropDate = 'Select drop date';
    if (pickupDate && dropDate && days < 1) e.dropDate = 'Drop date must be after pickup date';
    if (!customerName.trim()) e.customerName = 'Enter your name';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleReview = () => {
    if (validate()) setShowSummary(true);
  };

  const handleConfirm = () => {
    onConfirm({
      pickupLocation,
      dropLocation,
      pickupDate,
      pickupTime,
      dropDate,
      dropTime,
      passengers,
      serviceMode,
      totalAmount: pricing.total,
      customerName
    });
  };

  return (
    <div className="space-y-5">
      {!showSummary ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-2 text-sm text-gray-300 mb-1"><MapPin className="h-4 w-4 text-purple-400" />Pickup Location</label>
              <input className={inputClass} value={pickupLocation} onChange={e => setPickupLocation(e.target.value)} placeholder="e.g. Hyderabad Airport" />
              {errors.pickupLocation && <p className="text-red-400 text-xs mt-1">{errors.pickupLocation}</p>}
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm text-gray-300 mb-1"><MapPin className="h-4 w-4 text-purple-400" />Drop Location</label>
              <input className={inputClass} value={dropLocation} onChange={e => setDropLocation(e.target.value)} placeholder="e.g. Gachibowli, Hyderabad" />
              {errors.dropLocation && <p className="text-red-400 text-xs mt-1">{errors.dropLocation}</p>}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="flex items-center gap-2 text-sm text-gray-300 mb-1"><Calendar className="h-4 w-4 text-purple-400" />Pickup Date</label>
              <input className={inputClass} type="date" min={new Date().toISOString().split('T')[0]} value={pickupDate} onChange={e => setPickupDate(e.target.value)} />
              {errors.pickupDate && <p className="text-red-400 text-xs mt-1">{errors.pickupDate}</p>}
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm text-gray-300 mb-1"><Clock className="h-4 w-4 text-purple-400" />Pickup Time</label>
              <input className={inputClass} type="time" value={pickupTime} onChange={e => setPickupTime(e.target.value)} />
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm text-gray-300 mb-1"><Calendar className="h-4 w-4 text-purple-400" />Drop Date</label>
              <input className={inputClass} type="date" min={pickupDate || new Date().toISOString().split('T')[0]} value={dropDate} onChange={e => setDropDate(e.target.value)} />
              {errors.dropDate && <p className="text-red-400 text-xs mt-1">{errors.dropDate}</p>}
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm text-gray-300 mb-1"><Clock className="h-4 w-4 text-purple-400" />Drop Time</label>
              <input className={inputClass} type="time" value={dropTime} onChange={e => setDropTime(e.target.value)} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-2 text-sm text-gray-300 mb-1"><Users className="h-4 w-4 text-purple-400" />Passengers</label>
              <select className={inputClass} value={passengers} onChange={e => setPassengers(Number(e.target.value))}>
                {Array.from({ length: vehicle.seats }, (_, i) => i + 1).map(n => (
                  <option key={n} value={n}>{n} passenger{n > 1 ? 's' : ''}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm text-gray-300 mb-1"><UserCheck className="h-4 w-4 text-purple-400" />Your Name</label>
              <input className={inputClass} value={customerName} onChange={e => setCustomerName(e.target.value)} placeholder="e.g. Priya Reddy" />
              {errors.customerName && <p className="text-red-400 text-xs mt-1">{errors.customerName}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-2">Service Mode</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setServiceMode('self-drive')}
                className={`p-4 rounded-xl border text-left transition-all ${
                  serviceMode === 'self-drive'
                    ? 'border-purple-500 bg-purple-500/10 shadow-lg shadow-purple-500/10'
                    : 'border-white/10 bg-navy-800/40 hover:border-purple-500/40'
                }`}
              >
                <Car className={`h-5 w-5 mb-1 ${serviceMode === 'self-drive' ? 'text-purple-400' : 'text-gray-500'}`} />
                <span className="block font-semibold text-white">Self-Drive</span>
                <span className="block text-xs text-gray-400 mt-0.5">Drive yourself, freedom to stop anywhere</span>
              </button>
              <button
                type="button"
                onClick={() => setServiceMode('chauffeur')}
                className={`p-4 rounded-xl border text-left transition-all ${
                  serviceMode === 'chauffeur'
                    ? 'border-purple-500 bg-purple-500/10 shadow-lg shadow-purple-500/10'
                    : 'border-white/10 bg-navy-800/40 hover:border-purple-500/40'
                }`}
              >
                <UserCheck className={`h-5 w-5 mb-1 ${serviceMode === 'chauffeur' ? 'text-purple-400' : 'text-gray-500'}`} />
                <span className="block font-semibold text-white">With Chauffeur</span>
                <span className="block text-xs text-gray-400 mt-0.5">+{formatCurrency(1200)}/day, sit back & relax</span>
              </button>
            </div>
          </div>

          <div className="rounded-xl bg-navy-800/60 border border-white/10 p-4 space-y-2">
            <h4 className="font-semibold text-white mb-3">Rental Cost Breakdown</h4>
            {days > 0 && (
              <>
                <PriceRow label={`Rental days`} value={`${days} day${days > 1 ? 's' : ''}`} />
                <PriceRow label={`${formatCurrency(pricing.dailyPrice)} × ${days} days`} value={formatCurrency(pricing.baseTotal)} />
                {pricing.chauffeurFee > 0 && <PriceRow label="Chauffeur charges" value={formatCurrency(pricing.chauffeurFee)} />}
                <PriceRow label="Security deposit (refundable)" value={formatCurrency(pricing.deposit)} />
                <PriceRow label="Taxes & fees (12%)" value={formatCurrency(pricing.taxes)} />
                <div className="border-t border-white/10 pt-2 flex justify-between items-center">
                  <span className="font-semibold text-white">Final Cost</span>
                  <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-fuchsia-400 bg-clip-text text-transparent">{formatCurrency(pricing.total)}</span>
                </div>
              </>
            )}
            {days === 0 && <p className="text-sm text-gray-400">Select pickup and drop dates to see pricing.</p>}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button variant="outline" fullWidth onClick={onCancel}>Cancel</Button>
            <Button fullWidth onClick={handleReview} disabled={days < 1}>Review Booking</Button>
          </div>
        </>
      ) : (
        <div className="space-y-5">
          <div className="rounded-xl bg-gradient-to-br from-purple-500/10 to-fuchsia-500/5 border border-purple-500/30 p-5 space-y-3">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">Demo booking — not a real payment</span>
            </div>
            <SummaryRow label="Vehicle" value={vehicle.name} />
            <SummaryRow label="Service" value={serviceMode === 'self-drive' ? 'Self-Drive' : 'With Chauffeur'} />
            <SummaryRow label="Pickup" value={`${pickupLocation}, ${new Date(pickupDate).toLocaleDateString('en-IN')} ${pickupTime}`} />
            <SummaryRow label="Drop" value={`${dropLocation}, ${new Date(dropDate).toLocaleDateString('en-IN')} ${dropTime}`} />
            <SummaryRow label="Passengers" value={`${passengers}`} />
            <SummaryRow label="Name" value={customerName} />
            <SummaryRow label="Rental Days" value={`${days}`} />
            <SummaryRow label="Security Deposit" value={`${formatCurrency(pricing.deposit)} (refundable)`} />
            <div className="border-t border-purple-500/20 pt-3 flex justify-between items-center">
              <span className="font-semibold text-white">Total (incl. deposit & taxes)</span>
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

const PriceRow = ({ label, value }: { label: string; value: string }) => (
  <div className="flex justify-between text-sm">
    <span className="text-gray-400">{label}</span>
    <span className="text-gray-200">{value}</span>
  </div>
);

const SummaryRow = ({ label, value }: { label: string; value: string }) => (
  <div className="flex justify-between text-sm gap-4">
    <span className="text-gray-400 shrink-0">{label}</span>
    <span className="text-gray-100 text-right">{value}</span>
  </div>
);

export default RentalBookingForm;

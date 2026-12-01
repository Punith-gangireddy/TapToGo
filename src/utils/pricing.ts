import { Trip } from '../types';

export const GST_RATE = 0.05;
export const CONVENIENCE_FEE = 199;

export interface TripPricingBreakdown {
  hotelUpgradePerPerson: number;
  basePerPerson: number;
  adultTotal: number;
  childrenTotal: number;
  roomsAddOn: number;
  convenienceFee: number;
  taxes: number;
  total: number;
  roomsExtraCharge: number;
}

// hotelCategory upgrade over base 3-star package price, per person per night
export const HOTEL_CATEGORY_UPLIFT: Record<'3-star' | '4-star' | '5-star', number> = {
  '3-star': 0,
  '4-star': 1500,
  '5-star': 3500
};

export const CHILD_PRICE_FACTOR = 0.6;

export const calculateTripPricing = (
  trip: Trip,
  adults: number,
  children: number,
  rooms: number,
  hotelCategory: '3-star' | '4-star' | '5-star'
): TripPricingBreakdown => {
  const upliftPerPersonPerNight = HOTEL_CATEGORY_UPLIFT[hotelCategory];
  const nights = trip.nights;

  const basePerPerson = trip.price;
  const hotelUpgradePerPerson = upliftPerPersonPerNight * nights;
  const perAdult = basePerPerson + hotelUpgradePerPerson;
  const perChild = perAdult * CHILD_PRICE_FACTOR;

  const adultTotal = perAdult * adults;
  const childrenTotal = perChild * children;

  // Base package is priced for 2 people sharing 1 room; extra rooms are extra
  const roomsIncluded = Math.max(1, Math.ceil((adults + children) / 2));
  const extraRooms = Math.max(0, rooms - roomsIncluded);
  const roomsExtraCharge = extraRooms * 1200 * nights;

  const convenienceFee = CONVENIENCE_FEE;
  const taxable = adultTotal + childrenTotal + roomsExtraCharge + convenienceFee;
  const taxes = Math.round(taxable * GST_RATE);

  return {
    hotelUpgradePerPerson,
    basePerPerson,
    adultTotal: Math.round(adultTotal),
    childrenTotal: Math.round(childrenTotal),
    roomsExtraCharge,
    convenienceFee,
    taxes,
    total: Math.round(taxable + taxes),
    roomsAddOn: extraRooms
  };
};

export interface RentalPricingBreakdown {
  days: number;
  dailyPrice: number;
  baseTotal: number;
  chauffeurFee: number;
  deposit: number;
  taxes: number;
  total: number;
}

export const CHAUFFEUR_FEE_PER_DAY = 1200;
export const RENTAL_TAX_RATE = 0.12;

export const calculateRentalDays = (pickupDate: string, dropDate: string): number => {
  if (!pickupDate || !dropDate) return 0;
  const pickup = new Date(pickupDate);
  const drop = new Date(dropDate);
  const diff = Math.ceil((drop.getTime() - pickup.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(0, diff);
};

export const calculateRentalPricing = (
  dailyPrice: number,
  days: number,
  serviceMode: 'self-drive' | 'chauffeur'
): RentalPricingBreakdown => {
  const baseTotal = dailyPrice * days;
  const chauffeurFee = serviceMode === 'chauffeur' ? CHAUFFEUR_FEE_PER_DAY * days : 0;
  const deposit = Math.round(dailyPrice * 2);
  const taxable = baseTotal + chauffeurFee;
  const taxes = Math.round(taxable * RENTAL_TAX_RATE);

  return {
    days,
    dailyPrice,
    baseTotal,
    chauffeurFee,
    deposit,
    taxes,
    total: taxable + taxes + deposit
  };
};

import { SyskodePricing, Vendor } from '../types';
import { mockPricings, mockVendors } from '../data/mockData';
import { activityService } from './activityService';

const PRICING_KEY = 'syskode_pricings_store';
const VENDOR_KEY = 'syskode_vendors_store';
import { databaseService, createDatabaseId } from './databaseService';

function loadPricings(): SyskodePricing[] {
  const stored = localStorage.getItem(PRICING_KEY);
  if (stored) {
    try { return JSON.parse(stored); } catch (e) {}
  }
  localStorage.setItem(PRICING_KEY, JSON.stringify(mockPricings));
  return mockPricings;
}

function savePricings(pricings: SyskodePricing[]) {
  localStorage.setItem(PRICING_KEY, JSON.stringify(pricings));
  databaseService.queueSync(PRICING_KEY, pricings);
}

function loadVendors(): Vendor[] {
  const stored = localStorage.getItem(VENDOR_KEY);
  if (stored) {
    try { return JSON.parse(stored); } catch (e) {}
  }
  localStorage.setItem(VENDOR_KEY, JSON.stringify(mockVendors));
  return mockVendors;
}

function saveVendors(vendors: Vendor[]) {
  localStorage.setItem(VENDOR_KEY, JSON.stringify(vendors));
  databaseService.queueSync(VENDOR_KEY, vendors);
}

export const pricingService = {
  getSyskodePricingByLead(leadId: string): SyskodePricing | undefined {
    return loadPricings().find(p => p.leadId === leadId && p.isCurrent);
  },

  getAllSyskodePricingsByLead(leadId: string): SyskodePricing[] {
    return loadPricings().filter(p => p.leadId === leadId);
  },

  createSyskodePricing(data: Omit<SyskodePricing, 'id' | 'uploadedDate' | 'isCurrent' | 'vatAmount' | 'total' | 'finalAmount'>): SyskodePricing {
    const pricings = loadPricings();
    pricings.filter(p => p.leadId === data.leadId).forEach(p => (p.isCurrent = false));

    const totalBeforeVat =
      data.developmentPrice +
      data.hostingPrice +
      data.supportPrice +
      data.amcPrice +
      data.otherCharges -
      data.discount;

    const vatAmount = Math.round((totalBeforeVat * (data.vatPercentage || 10)) / 100);
    const finalAmount = totalBeforeVat + vatAmount;

    const newPricing: SyskodePricing = {
      ...data,
      id: createDatabaseId(),
      vatAmount,
      total: totalBeforeVat,
      finalAmount,
      uploadedDate: new Date().toISOString().split('T')[0],
      isCurrent: true
    };

    pricings.unshift(newPricing);
    savePricings(pricings);

    activityService.logActivity(
      data.uploadedBy || 'Sales User',
      'Pricing Created',
      'pricing',
      newPricing.id,
      `Created Syskode pricing (${newPricing.version}) total: BHD ${finalAmount}`
    );

    return newPricing;
  },

  deleteSyskodePricing(id: string) {
    const pricings = loadPricings().filter(p => p.id !== id);
    localStorage.setItem(PRICING_KEY, JSON.stringify(pricings));
    databaseService.queueDelete('syskode_pricings', id);
  },

  getVendorsByLead(leadId: string): Vendor[] {
    return loadVendors().filter(v => v.leadId === leadId);
  },

  addVendor(leadId: string, vendorName: string, contactPerson?: string, email?: string, phone?: string, notes?: string): Vendor {
    const vendors = loadVendors();
    const newVendor: Vendor = {
      id: createDatabaseId(),
      leadId,
      vendorName,
      contactPerson,
      email,
      phone,
      notes,
      proposals: [],
      pricings: []
    };

    vendors.unshift(newVendor);
    saveVendors(vendors);

    activityService.logActivity(
      'Sales User',
      'Vendor Added',
      'vendor',
      newVendor.id,
      `Added competitor/vendor "${vendorName}" for lead comparison`
    );

    return newVendor;
  },

  deleteVendor(id: string) {
    const vendors = loadVendors().filter(v => v.id !== id);
    localStorage.setItem(VENDOR_KEY, JSON.stringify(vendors));
    databaseService.queueDelete('vendors', id);
  },

  addVendorPricing(vendorId: string, price: number, finalPrice: number, notes?: string): Vendor {
    const vendors = loadVendors();
    const vendor = vendors.find(v => v.id === vendorId);
    if (!vendor) throw new Error('Vendor not found');

    const version = `V${vendor.pricings.length + 1}.0`;
    vendor.pricings.push({
      id: createDatabaseId(),
      version,
      price,
      currency: 'BHD',
      vat: Math.round(price * 0.1),
      discount: 0,
      finalPrice: finalPrice || Math.round(price * 1.1),
      notes,
      uploadedDate: new Date().toISOString().split('T')[0]
    });

    saveVendors(vendors);
    return vendor;
  }
};

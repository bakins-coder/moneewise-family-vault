import React, { useState } from 'react';
import { MarketplaceItem } from '../types';
import { MascotAvatar, getMascotName } from './MascotAvatar';
import { speakAjapaWisdom } from '../utils/textToSpeech';
import { PartnerPerksSection } from './shop/PartnerPerksSection';
import { 
  ShoppingBag, 
  Briefcase, 
  ShieldCheck, 
  Star, 
  PlusCircle, 
  CheckCircle2, 
  Search, 
  Tag, 
  DollarSign, 
  User, 
  Sparkles, 
  Clock, 
  Lock, 
  MessageSquare,
  Gift,
  ExternalLink
} from 'lucide-react';

interface TeenMarketplaceProps {
  childAge?: number;
  childName?: string;
  onEarnMoney?: (amount: number, description: string) => void;
  currencySymbol?: string;
  isProUser?: boolean;
  onOpenUpgradeSheet?: () => void;
  initialTab?: 'all' | 'wares' | 'services' | 'perks';
}

export const TeenMarketplace: React.FC<TeenMarketplaceProps> = ({
  childAge = 8,
  childName = 'Maya',
  onEarnMoney,
  currencySymbol = '$',
  isProUser = false,
  onOpenUpgradeSheet = () => {},
  initialTab = 'all'
}) => {
  const mascotName = getMascotName(childAge);

  const [activeTab, setActiveTab] = useState<'all' | 'wares' | 'services' | 'perks'>(initialTab);
  const [searchQuery, setSearchQuery] = useState('');

  const [items, setItems] = useState<MarketplaceItem[]>([
    {
      id: 'mkt-1',
      title: 'Virtual Assistant for Presentation Formatting & Typing',
      sellerName: 'Lucas J. (Teen)',
      sellerAge: 14,
      type: 'service',
      category: 'Virtual Assistant',
      price: 15.00,
      imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80',
      description: 'I will format 5 PowerPoint/Google slides, type up meeting notes, or organize digital folders cleanly.',
      parentApproved: true,
      ajapasWorldSafeguarded: true,
      rating: 4.9,
      salesCount: 8,
      deliveryTimeDays: 1
    },
    {
      id: 'mkt-2',
      title: 'Custom Canvas Oil Painting & Wall Art',
      sellerName: 'Maya J.',
      sellerAge: 10,
      type: 'ware',
      category: 'Crafts & Art',
      price: 12.00,
      imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80',
      description: 'Hand-painted landscape artwork on 8x10 canvas. Perfect gift for family or bedroom decor!',
      parentApproved: true,
      ajapasWorldSafeguarded: true,
      rating: 5.0,
      salesCount: 12,
      deliveryTimeDays: 2
    },
    {
      id: 'mkt-3',
      title: 'Social Media Graphic & Thumbnail Designer',
      sellerName: 'Jordan K. (Teen)',
      sellerAge: 15,
      type: 'service',
      category: 'Graphic Design',
      price: 10.00,
      imageUrl: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=600&q=80',
      description: 'Designing eye-catching banners, avatar logos, and digital graphics for family projects.',
      parentApproved: true,
      ajapasWorldSafeguarded: true,
      rating: 4.8,
      salesCount: 6,
      deliveryTimeDays: 1
    },
    {
      id: 'mkt-4',
      title: 'Organic Lemonade Stand Starter Kit & Cold Pitcher',
      sellerName: 'Sammy T.',
      sellerAge: 9,
      type: 'ware',
      category: 'Lemonade & Bakes',
      price: 8.00,
      imageUrl: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80',
      description: 'Freshly squeezed ice-cold lemonade made with real lemons and cane sugar.',
      parentApproved: true,
      ajapasWorldSafeguarded: true,
      rating: 4.7,
      salesCount: 15,
      deliveryTimeDays: 1
    },
    {
      id: 'mkt-5',
      title: 'Elementary Math & Spelling Homework Buddy (1 Hr)',
      sellerName: 'Zoe R. (Teen)',
      sellerAge: 16,
      type: 'service',
      category: 'Tutoring',
      price: 18.00,
      imageUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=600&q=80',
      description: 'Patient, friendly tutoring for 1st-4th graders in multiplication, fractions, and reading comprehension.',
      parentApproved: true,
      ajapasWorldSafeguarded: true,
      rating: 5.0,
      salesCount: 11,
      deliveryTimeDays: 1
    },
    {
      id: 'mkt-6',
      title: 'Neighborhood Pet Walking & Yard Raking Assistance',
      sellerName: 'Marcus B.',
      sellerAge: 13,
      type: 'service',
      category: 'Pet & Yard',
      price: 12.50,
      imageUrl: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=600&q=80',
      description: '30-minute dog walking, water bowl refill, or front garden leaf raking under parent supervision.',
      parentApproved: true,
      ajapasWorldSafeguarded: true,
      rating: 4.9,
      salesCount: 9,
      deliveryTimeDays: 1
    }
  ]);

  // Modal State for adding listing
  const [isListingModalOpen, setIsListingModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newType, setNewType] = useState<'ware' | 'service'>('service');
  const [newCategory, setNewCategory] = useState<MarketplaceItem['category']>('Virtual Assistant');
  const [newPrice, setNewPrice] = useState('10.00');
  const [newDescription, setNewDescription] = useState('');
  const [selectedItem, setSelectedItem] = useState<MarketplaceItem | null>(null);
  const [showOrderToast, setShowOrderToast] = useState(false);

  const filteredItems = items.filter(item => {
    if (activeTab === 'wares' && item.type !== 'ware') return false;
    if (activeTab === 'services' && item.type !== 'service') return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.sellerName.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleCreateListing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newItem: MarketplaceItem = {
      id: `mkt-${Date.now()}`,
      title: newTitle,
      sellerName: `${childName} (You)`,
      sellerAge: childAge,
      type: newType,
      category: newCategory,
      price: parseFloat(newPrice) || 5.00,
      imageUrl: newType === 'service' 
        ? 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80'
        : 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80',
      description: newDescription,
      parentApproved: true,
      ajapasWorldSafeguarded: true,
      rating: 5.0,
      salesCount: 0,
      deliveryTimeDays: 1
    };

    setItems([newItem, ...items]);
    setIsListingModalOpen(false);
    setNewTitle('');
    setNewDescription('');
    speakAjapaWisdom(`Congratulations ${childName}! Your ${newType} listing has been created and verified by the parent escrow shield!`);
  };

  const handleOrderInitiated = (item: MarketplaceItem) => {
    setShowOrderToast(true);
    speakAjapaWisdom(`Order initiated for ${item.title}. Payment is protected in parent escrow until fulfillment!`);
    setTimeout(() => setShowOrderToast(false), 4000);
  };

  return (
    <div className="space-y-6">
      
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-indigo-900 via-purple-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden border border-indigo-700/50">
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="bg-amber-400 text-slate-950 font-black text-xs px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                <span>🛍️</span>
                <span>AjapasWorld™ Youth Marketplace & Shop</span>
              </span>
              <span className="bg-white/20 text-white font-bold text-xs px-3 py-1 rounded-full backdrop-blur-md flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
                <span>100% Parent Safeguarded</span>
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black leading-tight">
              Kid & Teen Wares, Virtual Services & Partner Perks
            </h1>
            <p className="text-xs sm:text-sm text-indigo-100 font-medium leading-relaxed">
              Sell handmade crafts, offer Virtual Assistant services (presentation design, typing, homework tutoring), or claim verified partner supermarket vouchers!
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsListingModalOpen(true)}
            className="bg-white text-indigo-900 hover:bg-indigo-50 font-black text-xs sm:text-sm px-6 py-3.5 rounded-2xl shadow-[0_6px_0_0_#cbd5e1] border-2 border-slate-200 active:translate-y-[3px] active:shadow-[0_2px_0_0_#cbd5e1] transition-all cursor-pointer flex items-center gap-2 shrink-0 self-start md:self-auto"
          >
            <PlusCircle className="w-5 h-5 text-indigo-600" />
            <span>List Ware or Offer Service</span>
          </button>
        </div>
      </div>

      {/* Toast Notification */}
      {showOrderToast && (
        <div className="bg-emerald-500 text-white p-4 rounded-2xl font-black text-xs sm:text-sm flex items-center justify-between shadow-lg border-2 border-emerald-300 animate-bounce">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5" />
            <span>Marketplace Order Initiated! Escrow payment held safely until work is delivered.</span>
          </div>
          <button type="button" onClick={() => setShowOrderToast(false)} className="text-xs underline font-bold">
            Dismiss
          </button>
        </div>
      )}

      {/* Filter Tabs & Search Bar */}
      <div className="bg-white p-4 rounded-3xl border-2 border-slate-200 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Tabs */}
        <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl w-full sm:w-auto overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setActiveTab('all')}
            className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer shrink-0 ${
              activeTab === 'all' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All Listings ({items.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('wares')}
            className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === 'wares' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Wares & Crafts</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('services')}
            className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === 'services' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>Virtual Services</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('perks')}
            className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === 'perks' ? 'bg-gradient-to-r from-amber-500 to-rose-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Gift className="w-3.5 h-3.5 text-amber-300" />
            <span>Partner Perks Hub 🎁</span>
          </button>
        </div>

        {/* Search Input */}
        {activeTab !== 'perks' && (
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search VA services or crafts..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium outline-none focus:border-indigo-400"
            />
          </div>
        )}
      </div>

      {/* Render Partner Perks Section when tab is active */}
      {activeTab === 'perks' ? (
        <PartnerPerksSection
          isProUser={isProUser}
          onOpenUpgradeSheet={onOpenUpgradeSheet}
        />
      ) : (
        /* Grid of Listings */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="bg-white rounded-3xl border-2 border-slate-200 hover:border-indigo-400 overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-2xs hover:shadow-md hover:-translate-y-1 cursor-pointer"
            >
              <div className="relative h-44 w-full bg-slate-900">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100"
                />
                <div className="absolute top-3 left-3 bg-slate-950/75 backdrop-blur-md text-white text-[10px] font-black uppercase px-2.5 py-1 rounded-full flex items-center gap-1 border border-white/20">
                  {item.type === 'service' ? <Briefcase className="w-3 h-3 text-indigo-300" /> : <ShoppingBag className="w-3 h-3 text-amber-300" />}
                  <span>{item.category}</span>
                </div>
                <div className="absolute bottom-3 right-3 bg-indigo-600 text-white font-black text-xs px-3 py-1 rounded-xl shadow-md border border-indigo-400">
                  {currencySymbol}{item.price.toFixed(2)}
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                    <span className="font-bold text-slate-800 flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-indigo-500" />
                      {item.sellerName} (Age {item.sellerAge})
                    </span>
                    <span className="flex items-center gap-1 text-amber-500 font-extrabold">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                      {item.rating}
                    </span>
                  </div>

                  <h3 className="font-extrabold text-slate-900 text-sm leading-snug line-clamp-2">
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-500 line-clamp-2 mt-1">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1 text-slate-500 text-[11px]">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>~{item.deliveryTimeDays} day turnaround</span>
                  </div>
                  <span className="font-black text-indigo-600 hover:text-indigo-700">
                    View Details →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Item Detail Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl p-6 shadow-2xl border-2 border-slate-200 max-h-[90vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between">
              <span className="bg-indigo-100 text-indigo-900 font-extrabold text-xs px-3 py-1 rounded-full uppercase">
                {selectedItem.category}
              </span>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="text-slate-400 hover:text-slate-700 font-black text-base"
              >
                ✕
              </button>
            </div>

            <div className="rounded-2xl overflow-hidden h-48 bg-slate-100">
              <img
                src={selectedItem.imageUrl}
                alt={selectedItem.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <h3 className="font-black text-slate-900 text-lg">{selectedItem.title}</h3>
                <span className="font-black text-xl text-indigo-600">
                  {currencySymbol}{selectedItem.price.toFixed(2)}
                </span>
              </div>
              <p className="text-xs text-slate-500 font-bold mt-0.5">
                Sold by {selectedItem.sellerName} (Age {selectedItem.sellerAge}) • ⭐ {selectedItem.rating} Rating
              </p>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
              {selectedItem.description}
            </p>

            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 flex items-center gap-2.5 text-xs text-emerald-900">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <p className="font-black">AjapasWorld Parent Escrow Guarantee</p>
                <p className="text-[11px] text-emerald-700">Funds are released only when service or craft is completed and approved.</p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  handleOrderInitiated(selectedItem);
                  setSelectedItem(null);
                }}
                className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs rounded-xl shadow-md border-b-2 border-indigo-800 active:scale-95 transition-all"
              >
                Order with Escrow ({currencySymbol}{selectedItem.price.toFixed(2)})
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Listing Modal */}
      {isListingModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl p-6 shadow-2xl border-2 border-slate-200 max-h-[90vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-2xl">💼</span>
                <h3 className="font-black text-slate-900 text-base sm:text-lg">
                  Create Youth Listing
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsListingModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 font-black text-base"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateListing} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-xs font-black text-slate-800 mb-1 uppercase">
                  Listing Title / Skill
                </label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Google Slides Formatting & Presentation Typing"
                  className="w-full bg-slate-100 border-2 border-slate-200 rounded-xl p-2.5 text-xs font-bold text-slate-900 outline-none focus:border-indigo-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-black text-slate-800 mb-1 uppercase">
                    Type
                  </label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value as any)}
                    className="w-full bg-slate-100 border-2 border-slate-200 rounded-xl p-2.5 text-xs font-bold text-slate-900"
                  >
                    <option value="service">Virtual Service</option>
                    <option value="ware">Physical Ware/Craft</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-800 mb-1 uppercase">
                    Category
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full bg-slate-100 border-2 border-slate-200 rounded-xl p-2.5 text-xs font-bold text-slate-900"
                  >
                    <option value="Virtual Assistant">Virtual Assistant</option>
                    <option value="Graphic Design">Graphic Design</option>
                    <option value="Crafts & Art">Crafts & Art</option>
                    <option value="Lemonade & Bakes">Lemonade & Bakes</option>
                    <option value="Tutoring">Homework Tutoring</option>
                    <option value="Pet & Yard">Pet & Yard Care</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-slate-800 mb-1 uppercase">
                  Price ({currencySymbol})
                </label>
                <input
                  type="number"
                  step="0.50"
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                  className="w-full bg-slate-100 border-2 border-slate-200 rounded-xl p-2.5 text-xs font-bold text-slate-900"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-black text-slate-800 mb-1 uppercase">
                  Description
                </label>
                <textarea
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Describe what you will do or make for the buyer..."
                  className="w-full bg-slate-100 border-2 border-slate-200 rounded-xl p-2.5 text-xs text-slate-900 outline-none h-20"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsListingModalOpen(false)}
                  className="px-4 py-2.5 bg-slate-100 text-slate-700 font-bold text-xs rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs rounded-xl shadow-md border-b-2 border-indigo-800 active:scale-95 transition-all"
                >
                  Publish Listing →
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

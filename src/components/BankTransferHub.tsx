import React, { useState } from 'react';
import { BankAccountItem, BankTransferRecord, JarBalance } from '../types';
import { MascotAvatar, getMascotName } from './MascotAvatar';
import { speakAjapaWisdom } from '../utils/textToSpeech';
import { 
  Building2, 
  ArrowRightLeft, 
  CheckCircle2, 
  CreditCard, 
  ShieldCheck, 
  PlusCircle, 
  Receipt, 
  Coins, 
  Clock, 
  DollarSign,
  AlertCircle
} from 'lucide-react';

interface BankTransferHubProps {
  childAge?: number;
  childName?: string;
  jars: JarBalance[];
  onDeductFromJar?: (jarId: string, amount: number) => void;
  currencySymbol?: string;
}

export const BankTransferHub: React.FC<BankTransferHubProps> = ({
  childAge = 8,
  childName = 'Maya',
  jars,
  onDeductFromJar,
  currencySymbol = '$'
}) => {
  const mascotName = getMascotName(childAge);

  const [bankAccounts, setBankAccounts] = useState<BankAccountItem[]>([
    {
      id: 'ba-0',
      bankName: 'Tortoise First Youth High-Yield Bank (4.25% APY)',
      accountName: `${childName}'s Patience Shell Vault`,
      accountType: 'Youth Savings',
      last4: '4821',
      logoUrl: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=200&q=80',
      isParticipating: true,
      verified: true,
      availableBalance: 285.00
    },
    {
      id: 'ba-1',
      bankName: 'Chase First Banking',
      accountName: `${childName}'s Debit Card`,
      accountType: 'Youth Savings',
      last4: '4821',
      logoUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=200&q=80',
      isParticipating: true,
      verified: true,
      availableBalance: 120.50
    },
    {
      id: 'ba-2',
      bankName: 'Greenlight Kids Card',
      accountName: 'Greenlight Smart Allowance',
      accountType: 'Prepaid Debit Card',
      last4: '9902',
      logoUrl: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=200&q=80',
      isParticipating: true,
      verified: true,
      availableBalance: 45.00
    },
    {
      id: 'ba-3',
      bankName: 'Revolut Junior / Pocket Money',
      accountName: 'Revolut <18 Vault',
      accountType: 'Kids Vault',
      last4: '1140',
      logoUrl: 'https://images.unsplash.com/photo-1601597111158-2fceff292cdc?auto=format&fit=crop&w=200&q=80',
      isParticipating: true,
      verified: true,
      availableBalance: 60.00
    }
  ]);

  const [transferHistory, setTransferHistory] = useState<BankTransferRecord[]>([
    {
      id: 'tx-101',
      date: '2026-07-22',
      amount: 15.00,
      fromJar: 'Spend Jar (Savva)',
      toBankName: 'Chase First Banking',
      toAccountLast4: '4821',
      status: 'Completed',
      referenceNumber: 'MW-TRF-88912',
      purposeNote: 'Chore earnings transferred for weekend museum entry ticket.'
    }
  ]);

  const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);
  const [selectedJarId, setSelectedJarId] = useState<string>('spend');
  const [selectedBankId, setSelectedBankId] = useState<string>('ba-1');
  const [transferAmount, setTransferAmount] = useState('10.00');
  const [purposeNote, setPurposeNote] = useState('Chore allowance transfer');
  const [showTransferSuccess, setShowTransferSuccess] = useState(false);

  const activeJar = jars.find(j => j.id === selectedJarId) || jars[0];
  const activeBank = bankAccounts.find(b => b.id === selectedBankId) || bankAccounts[0];

  const handleExecuteTransfer = (e: React.FormEvent) => {
    e.preventDefault();

    const amt = parseFloat(transferAmount);
    if (amt > activeJar.amount) {
      alert(`Insufficient funds in ${activeJar.name}. Available balance is ${currencySymbol}${activeJar.amount.toFixed(2)}.`);
      return;
    }

    // Record transfer
    const newRecord: BankTransferRecord = {
      id: `tx-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      amount: amt,
      fromJar: `${activeJar.name} (${activeJar.character})`,
      toBankName: activeBank.bankName,
      toAccountLast4: activeBank.last4,
      status: 'Completed',
      referenceNumber: `MW-TRF-${Math.floor(10000 + Math.random() * 90000)}`,
      purposeNote: purposeNote || 'Bank Transfer from MoneeWise Jar'
    };

    setTransferHistory(prev => [newRecord, ...prev]);

    // Update bank balance
    setBankAccounts(prev => prev.map(b => {
      if (b.id === activeBank.id) {
        return { ...b, availableBalance: b.availableBalance + amt };
      }
      return b;
    }));

    if (onDeductFromJar) {
      onDeductFromJar(activeJar.id, amt);
    }

    setIsTransferModalOpen(false);
    setShowTransferSuccess(true);

    speakAjapaWisdom(`Transfer of ${currencySymbol}${amt.toFixed(2)} from your ${activeJar.name} to ${activeBank.bankName} ended in ending digits ${activeBank.last4} was completed successfully!`);

    setTimeout(() => setShowTransferSuccess(false), 5000);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border-2 border-cyan-300">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="bg-cyan-300 text-cyan-950 font-black text-xs px-3 py-1 rounded-full uppercase flex items-center gap-1 shadow-2xs">
                <Building2 className="w-3.5 h-3.5" />
                <span>Participating Bank Account Integration</span>
              </span>
              <span className="bg-white/20 text-white font-bold text-xs px-3 py-1 rounded-full backdrop-blur-md">
                Direct Money Transfer
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black leading-tight">
              Transfer Jar Funds to Participating Bank Accounts
            </h1>
            <p className="text-xs sm:text-sm text-cyan-100 font-medium leading-relaxed">
              Link your family youth bank account (Chase First, Greenlight, Revolut Junior) and transfer allowance earnings safely with parent authorization and transaction records!
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsTransferModalOpen(true)}
            className="bg-white text-cyan-950 hover:bg-cyan-50 font-black text-xs sm:text-sm px-6 py-3.5 rounded-2xl shadow-[0_6px_0_0_#cbd5e1] border-2 border-slate-200 active:translate-y-[3px] active:shadow-[0_2px_0_0_#cbd5e1] transition-all cursor-pointer flex items-center gap-2 shrink-0 self-start md:self-auto"
          >
            <ArrowRightLeft className="w-5 h-5 text-cyan-600" />
            <span>Initiate Bank Transfer</span>
          </button>
        </div>
      </div>

      {/* Success Notification Toast */}
      {showTransferSuccess && (
        <div className="bg-emerald-500 text-white p-4 rounded-2xl font-black text-xs sm:text-sm flex items-center justify-between shadow-lg border-2 border-emerald-300 animate-bounce">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5" />
            <span>Bank Transfer Processed! Funds successfully sent to participating account.</span>
          </div>
          <button type="button" onClick={() => setShowTransferSuccess(false)} className="text-xs underline font-bold">
            Dismiss
          </button>
        </div>
      )}

      {/* Linked Participating Bank Accounts */}
      <div className="bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h2 className="font-black text-slate-900 text-lg flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-cyan-600" />
            <span>Linked Participating Bank Accounts</span>
          </h2>
          <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
            {bankAccounts.length} Connected
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {bankAccounts.map((acc) => (
            <div
              key={acc.id}
              className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-cyan-950 text-white space-y-4 shadow-md border-2 border-cyan-400/40 relative overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase bg-cyan-400 text-cyan-950 px-2.5 py-0.5 rounded-full">
                  {acc.accountType}
                </span>
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Verified Bank
                </span>
              </div>

              <div>
                <h3 className="font-black text-base text-white">{acc.bankName}</h3>
                <p className="text-xs text-slate-300 font-medium">•••• •••• •••• {acc.last4}</p>
              </div>

              <div className="pt-2 border-t border-slate-700 flex items-center justify-between">
                <span className="text-[10px] text-slate-400 font-bold uppercase">Account Balance</span>
                <span className="text-base font-black text-amber-300">{currencySymbol}{acc.availableBalance.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Transfer History Log */}
      <div className="bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h2 className="font-black text-slate-900 text-lg flex items-center gap-2">
            <Receipt className="w-5 h-5 text-indigo-600" />
            <span>Bank Transfer Receipts & Audit Log</span>
          </h2>
        </div>

        <div className="space-y-3">
          {transferHistory.map((tx) => (
            <div
              key={tx.id}
              className="p-4 rounded-2xl bg-slate-50 border-2 border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black uppercase bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    {tx.status}
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-500">{tx.referenceNumber}</span>
                </div>

                <h3 className="font-extrabold text-slate-900 text-sm">
                  Transferred {currencySymbol}{tx.amount.toFixed(2)} from {tx.fromJar} to {tx.toBankName} (*{tx.toAccountLast4})
                </h3>
                <p className="text-xs text-slate-500 font-medium">{tx.purposeNote}</p>
              </div>

              <div className="text-right shrink-0">
                <span className="text-xs font-bold text-slate-400 block">{tx.date}</span>
                <span className="text-sm font-black text-emerald-600">-{currencySymbol}{tx.amount.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* TRANSFER EXECUTION MODAL */}
      {isTransferModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border-4 border-cyan-300 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-black uppercase text-cyan-800 bg-cyan-100 px-2.5 py-0.5 rounded-full">
                  Transfer Money
                </span>
                <h2 className="text-lg font-black text-slate-900 mt-1">Move Money to Bank Account</h2>
              </div>
              <button
                type="button"
                onClick={() => setIsTransferModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleExecuteTransfer} className="space-y-4">
              
              {/* Select Source Jar */}
              <div>
                <label className="block text-xs font-black text-slate-800 mb-1 uppercase">
                  From Jar Source
                </label>
                <select
                  value={selectedJarId}
                  onChange={(e) => setSelectedJarId(e.target.value)}
                  className="w-full bg-slate-100 border-2 border-slate-200 rounded-xl p-3 text-xs font-bold text-slate-900"
                >
                  {jars.map(j => (
                    <option key={j.id} value={j.id}>
                      {j.name} ({j.character}) — Available: {currencySymbol}{j.amount.toFixed(2)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Select Destination Bank */}
              <div>
                <label className="block text-xs font-black text-slate-800 mb-1 uppercase">
                  To Destination Bank Account
                </label>
                <select
                  value={selectedBankId}
                  onChange={(e) => setSelectedBankId(e.target.value)}
                  className="w-full bg-slate-100 border-2 border-slate-200 rounded-xl p-3 text-xs font-bold text-slate-900"
                >
                  {bankAccounts.map(b => (
                    <option key={b.id} value={b.id}>
                      {b.bankName} (*{b.last4}) — {b.accountType}
                    </option>
                  ))}
                </select>
              </div>

              {/* Amount */}
              <div>
                <label className="block text-xs font-black text-slate-800 mb-1 uppercase">
                  Transfer Amount ({currencySymbol})
                </label>
                <input
                  type="number"
                  step="1.00"
                  min="1.00"
                  max={activeJar.amount}
                  value={transferAmount}
                  onChange={(e) => setTransferAmount(e.target.value)}
                  className="w-full bg-slate-100 border-2 border-slate-200 rounded-xl p-3 text-xs font-black text-slate-900"
                  required
                />
                <p className="text-[10px] text-slate-500 mt-1">
                  Available in {activeJar.name}: {currencySymbol}{activeJar.amount.toFixed(2)}
                </p>
              </div>

              {/* Purpose Note */}
              <div>
                <label className="block text-xs font-black text-slate-800 mb-1 uppercase">
                  Transfer Note
                </label>
                <input
                  type="text"
                  value={purposeNote}
                  onChange={(e) => setPurposeNote(e.target.value)}
                  placeholder="e.g. Card reload for field trip"
                  className="w-full bg-slate-100 border-2 border-slate-200 rounded-xl p-3 text-xs text-slate-900"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsTransferModalOpen(false)}
                  className="px-4 py-2.5 bg-slate-100 text-slate-700 font-bold text-xs rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white font-black text-xs rounded-xl shadow-[0_4px_0_0_#0891b2] border-b-2 border-cyan-800 active:translate-y-[2px] active:shadow-none transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <ArrowRightLeft className="w-4 h-4" />
                  <span>Execute Bank Transfer</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};

import React, { useState } from 'react';
import { 
  BookOpen, 
  ExternalLink, 
  Copy, 
  Check, 
  Search, 
  Sparkles, 
  FileText, 
  Download, 
  ShieldCheck, 
  HelpCircle, 
  Bot, 
  Layers, 
  Coins, 
  Building2, 
  UserCheck, 
  Lightbulb, 
  GraduationCap, 
  Share2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  MessageSquareQuote,
  Terminal,
  Bookmark,
  Volume2
} from 'lucide-react';
import { MascotAvatar, getMascotName } from './MascotAvatar';
import { speakAjapaWisdom } from '../utils/textToSpeech';
import confetti from 'canvas-confetti';

interface ParentHelpAndResourcesProps {
  childAge?: number;
  currency?: string;
}

interface DocSection {
  id: string;
  category: 'architecture' | 'tortoise-bank' | 'banking' | 'coaching' | 'curriculum';
  title: string;
  summary: string;
  tag: string;
  icon: string;
  details: string[];
  suggestedPrompt: string;
}

const DOCUMENTATION_INDEX: DocSection[] = [
  {
    id: 'doc-5jars',
    category: 'architecture',
    title: 'The 5-Jar Smart Allocation Framework (20/45/20/10/5)',
    tag: 'Core System',
    icon: '🏺',
    summary: 'The foundational formula dividing all incoming earnings into 5 purposeful buckets with pre-planned budgeting and needs-first priority.',
    details: [
      'Spend Jar (20%): Short-term needs & wants. Governed by a pre-created budgeted item list with cost of each so every dollar has a job. Priority goes strictly to Needs before Wants to build critical reasoning.',
      'Save Jar / Patience Shell (45%): Dedicated to medium and long-term dream savings. Serves as the primary sinking fund engine. The tactile Dual-Chamber Tortoise Bank is positioned as a premium hardware edition for families who upgrade.',
      'Invest Jar (20%): Wealth creation, index fund simulations, and compound growth compounding.',
      'Give Jar (10%): Charitable community donations, family gifts, and empathy modeling.',
      'Emergency Shield (5%): Reserved protection buffer for unexpected accidents and repairs (requires parent approval).'
    ],
    suggestedPrompt: 'Explain how the MoneeWise 5-Jar system (20% Spend with needs-first budgeting, 45% Savings Shell, 20% Invest, 10% Give, 5% Emergency) teaches children zero-based budgeting and critical reasoning.'
  },
  {
    id: 'doc-spend-budgeting',
    category: 'architecture',
    title: '20% Spend Jar Budgeting: "Every Dollar Has a Job"',
    tag: 'Critical Reasoning',
    icon: '🛍️',
    summary: 'Kids never spend randomly; they create a pre-planned list of items with exact costs and enforce Needs before Wants.',
    details: [
      'Core Philosophy: "Either plan where your money goes, or spend time wondering where it went."',
      'Needs vs Wants Prioritization: If Spend Jar funds are insufficient for both, the engine locks funds to essential Needs first.',
      'Critical Reasoning Loop: Children evaluate whether to wait 24 hours for a Want, pick a lower-cost alternative, or earn chore money.',
      'Interactive Allocation: Children assign every unit of currency to a specific line item before executing purchases.'
    ],
    suggestedPrompt: 'How does the MoneeWise Spend Jar budgeting tool help children practice critical reasoning when choosing between needs and wants?'
  },
  {
    id: 'doc-tortoise-bank',
    category: 'tortoise-bank',
    title: '45% Patience Shell ("Tortoise Bank") & Premium Hardware',
    tag: 'Hardware & Visuals',
    icon: '🐢',
    summary: 'Unified 45% medium and long-term savings engine with digital shell plates and optional premium physical dual-slot hardware bank.',
    details: [
      'Unified 45% Mission: Both the digital Savings Jar and physical Patience Shell serve the exact same medium and long-term savings purpose.',
      'Premium Hardware Edition: The deluxe physical dual-chamber Tortoise Bank is positioned as a premium collector item eligible for purchase.',
      'Slot 1 (🍃 Medium Term): 1 to 6 months savings horizon (e.g. video games, art kits, camera).',
      'Slot 2 (🏔️ Long Term): 6 to 12+ months horizon (e.g. bicycles, laptops, educational computers).',
      'Front Storage Drawer: Holds physical Want Cards with 52 color-in progress plates and postal stamp certifications.'
    ],
    suggestedPrompt: 'Explain the relationship between the 45% Savings Jar and the Premium Dual-Slot Tortoise Bank hardware in cultivating delayed gratification.'
  },
  {
    id: 'doc-banking-apy',
    category: 'banking',
    title: 'Simulated External Youth High-Yield Bank (+4.25% APY)',
    tag: 'Banking & APY',
    icon: '🏦',
    summary: 'Teaches children the critical difference between idle bedroom cash and interest-earning institutional vaults.',
    details: [
      'Account Title: Tortoise First Youth High-Yield Bank (Custodial Account).',
      'Interest Rate: High-yield compound rate of +4.25% APY compounded monthly.',
      'Physical vs Bank Ledger: Visual real-time split tracking cash in drawer vs funds safe in the bank vault.',
      'Internal Wire Transfer: Children can move funds from bedroom cash to bank to earn interest, or withdraw for purchase.',
      'Interest Simulator: Real-time projection visualizer showing 1-month to 3-year compound growth curves.'
    ],
    suggestedPrompt: 'What mathematical concepts and real-world banking habits does the simulated 4.25% APY Tortoise Bank teach?'
  },
  {
    id: 'doc-parent-coaching',
    category: 'coaching',
    title: 'Parental Guidance, Match Rates & Chore Governance',
    tag: 'Parent Portal',
    icon: '🌱',
    summary: 'Empowers parents as chief money coaches with matching bonuses, chore verification, and behavioral modeling.',
    details: [
      'Savings Match Rates: Parents configure 25%, 50%, or 100% matching boosts on child deposits to simulate employer 401(k) matches.',
      'Chore Allowance Ledger: One-click verification and digital payout approval for completed household duties.',
      '24-Hour Wait Rule: Built-in impulse brake tool that encourages waiting before non-essential purchases.',
      'Parent Growth Badges: 7 certified badges (Consistency Champion, Wise Guide, Match Master, etc.) rewarding parental consistency.'
    ],
    suggestedPrompt: 'How can parents use MoneeWise match rates and weekly scorecards to coach healthy financial habits at home?'
  },
  {
    id: 'doc-curriculum',
    category: 'curriculum',
    title: 'MoneePedia & 12 Financial Literacy Episodes',
    tag: 'Curriculum',
    icon: '📚',
    summary: 'Interactive comic and narrative-driven financial literacy curriculum guided by Ajapa the Tortoise.',
    details: [
      'Episode 1–4: Foundations (Needs vs Wants, 5-Jar Golden Split, Delayed Gratification, Earning Allowance).',
      'Episode 5–8: Banking & Growth (Savings Accounts, APY Compounding, Debit vs Credit Cards, Investing Basics).',
      'Episode 9–12: Advanced Stewardship (Smart Shopping & Pre-Planned Budgeting, Digital Security, Taxes, Family Legacy).',
      'Interactive Quizzes: 3-question comprehension check with digital coin and XP rewards at every episode.'
    ],
    suggestedPrompt: 'Summarize the 12-episode MoneeWise curriculum and suggest discussion questions for family dinner conversations.'
  }
];

export const ParentHelpAndResources: React.FC<ParentHelpAndResourcesProps> = ({
  childAge = 10,
  currency = '$'
}) => {
  const mascotName = getMascotName(childAge);

  // Link Constants
  const PUBLISHED_DOCS_URL = 'https://ais-pre-q776q24mvbvxz237xidyv5-144359193059.europe-west3.run.app';
  const NOTEBOOKLM_BASE_URL = 'https://notebooklm.google.com/';

  // UI State
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedMarkdown, setCopiedMarkdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedSectionId, setExpandedSectionId] = useState<string | null>('doc-6jars');
  const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);

  // Filtered docs
  const filteredDocs = DOCUMENTATION_INDEX.filter(doc => {
    const matchesCat = selectedCategory === 'all' || doc.category === selectedCategory;
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          doc.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          doc.details.some(d => d.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  // Handle Copy URL
  const handleCopyUrl = () => {
    navigator.clipboard.writeText(PUBLISHED_DOCS_URL);
    setCopiedUrl(true);
    confetti({ particleCount: 40, spread: 50, origin: { y: 0.6 } });
    setTimeout(() => setCopiedUrl(false), 2500);
  };

  // Generate Full Markdown Documentation for 1-Click Ingestion in NotebookLM
  const generateFullMarkdown = () => {
    return `# MoneeWise System Documentation & Pedagogical Specification
Generated for NotebookLM Knowledge Base Indexing
URL: ${PUBLISHED_DOCS_URL}

## 1. Executive Overview
MoneeWise is an interactive, gamified family financial literacy platform designed for children aged 4–18+ and their parents. Guided by the wise folklore tortoise Ajapa (and younger buddy Ajapsi), the system transforms complex personal finance concepts—including budget allocation, zero-based budgeting, compound interest, sinking funds, delayed gratification, and banking—into tactile, intuitive learning loops.

## 2. The 5-Jar Smart Allocation Framework (20% Spend • 45% Save • 20% Invest • 10% Give • 5% Emergency)
All incoming earnings, chores, and gift monies are distributed across five structured jars:

1. **Spend Jar (20%) — Short-Term Needs & Wants Budgeting**:
   - **The Golden Quote**: *"Either plan where your money goes, or spend time wondering where it went."*
   - **Pre-Created Budgeting List**: Children do not spend money randomly. Every dollar is assigned to a pre-created line item with an exact cost.
   - **Critical Reasoning & Needs-First Priority**: If available funds in the Spend Jar cannot cover both needs and discretionary wants, the system gives 100% funding priority to **Essential Needs** (e.g. school supplies, transit pass, essential snack). Wants are only funded with remaining dollars, prompting children to think critically, choose priorities, or wait 24 hours.

2. **Save Jar / Patience Shell (45%) — Medium & Long-Term Savings**:
   - **Unified Purpose**: The digital Savings Jar and physical Patience Shell serve the exact same medium and long-term savings goals.
   - **Premium Hardware Positioning**: The physical dual-chamber Tortoise Bank with its 52-plate shell and Want Card drawer is a deluxe, premium companion available as a tangible upgrade for serious savers.
   - **Dual Time Horizons**: Divided into Slot 1 (Medium Term, 1–6 months) and Slot 2 (Long Term, 6–12+ months).

3. **Invest Jar (20%) — Long-Term Wealth Growth**:
   - Simulated compound interest (+1% to +5% weekly bonuses), index funds, and asset growth simulations.

4. **Give Jar (10%) — Empathy & Generosity**:
   - Dedicated to charitable giving, community impact, and birthday/holiday gifts for family.

5. **Emergency Shield Jar (5%) — Safety Buffer**:
   - Reserved protection fund for unexpected repairs or accidents (requires parental approval).

## 3. The Dual-Slot Patience Shell ("Tortoise Bank") & Want Cards
- **Visual Design**: Deluxe dual-slot bank styled as a wise African tortoise with brass nameplates, glowing chamber meters, and an integrated Want Card storage drawer.
- **Slot 1 (🍃 Medium-Term / Green)**: 1–6 month goal horizon (e.g. video games, art kits, camera).
- **Slot 2 (🏔️ Long-Term / Blue)**: 6+ months to multi-year goal horizon (e.g. bicycles, laptops, college savings).
- **Want Cards & Postal Stamps**: Custom printable goal cards with 52 color-in plates and official certified postal stamps validating milestone progress.

## 4. Simulated External Youth High-Yield Bank (+4.25% APY)
- **Institution**: Tortoise First Youth High-Yield Bank (Custodial Account).
- **Compounding Rate**: +4.25% APY compounded monthly.
- **Ledger Separation**: Real-time tracking differentiating bedroom cash from high-yield vault holdings.
- **Simulated Wire Transfers**: Instant deposits from shell cash to bank vault and withdrawals back to cash.

## 5. Parent Coaching & Behavioral Modeling
- **Match Rates**: Configurable 25% to 100% parental savings match bonuses.
- **Chore Governance**: Verified ledger with child chore requests and parent approval stamps.
- **24-Hour Wait Rule**: Impulse control timer for non-essential purchase requests.
- **Parent Growth Path**: 7 certified badges celebrating parental consistency and mentorship.

## 6. MoneePedia & 12 Financial Literacy Episodes
Narrative-driven interactive comic lessons covering Budgeting, Needs vs Wants, 5 Jars, Delayed Gratification, Banking, Credit vs Debit, APY Compounding, Taxes, and Scam Protection.
`;
  };

  // Generate 10-Slide Presentation Deck Specification for NotebookLM
  const generateSlideDeckSpec = () => {
    return `# MoneeWise: Complete Visual Slide Deck Specification & Presentation Blueprint
Generated for NotebookLM to create an Illustrated 10-Slide Explainer Presentation Deck
System URL: ${PUBLISHED_DOCS_URL}

---

### SLIDE 1: Title & Vision
- **Slide Title**: MoneeWise — Gamified Financial Literacy for Future Leaders
- **Subtitle**: Turning Delayed Gratification into a Superpower with Ajapa the Wise Tortoise
- **Visual Layout & Imagery**:
  * Hero illustration of Ajapa the Tortoise wearing round golden spectacles and an emerald scholar cap.
  * The Deluxe Dual-Chamber Tortoise Bank glowing on a warm wooden tabletop.
  * Tagline: "Spend with Purpose • Save with Patience • Invest with Vision".
- **Speaker Notes**: Introduce MoneeWise as the bridge between theoretical financial education and hands-on family money habits for kids ages 4 to 18+.

---

### SLIDE 2: The Core Problem — The "Invisible Money" Epidemic
- **Slide Title**: The Cashless Dilemma & Instant Gratification
- **Key Points**:
  * Digital taps and online shopping make money feel abstract and unlimited to kids.
  * The decline of physical coins diminishes spatial awareness of budgeting.
  * Impulse buying habits form early without structured delay mechanisms.
- **Visual Layout**:
  * Contrast diagram: Tap-to-pay credit card with question marks vs. tactile, structured visual jars with clear progress bars.
- **Speaker Notes**: Explain how MoneeWise restores tangible financial reality in an increasingly cashless world.

---

### SLIDE 3: The 5-Jar Smart Allocation Architecture
- **Slide Title**: The 5-Jar Framework: Every Dollar Has a Mission
- **Visual Diagram & Color Coding**:
  * 🛍️ **Spend Jar (20% • Golden Amber)**: Short-term needs & wants. Enforces pre-created budget lists with costs.
  * 🐢 **Save Jar / Patience Shell (45% • Crimson Red)**: Medium & long-term savings engine and sinking fund.
  * 📈 **Invest Jar (20% • Emerald Green)**: Compound growth and index fund simulator (+1% to +5% bonuses).
  * 💖 **Give Jar (10% • Rose Pink)**: Community charity and family gifts.
  * 🛡️ **Emergency Shield (5% • Royal Blue)**: Safety buffer for unexpected repairs.
- **Speaker Notes**: Emphasize the balanced formula: 20% Spend, 45% Save, 20% Invest, 10% Give, and 5% Emergency.

---

### SLIDE 4: The 20% Spend Jar: Pre-Planned Budgeting & Needs-First Reasoning
- **Slide Title**: "Every Dollar Has a Job" — Pre-Planned Spend Budgeting
- **Key Principles & Features**:
  * **The Golden Quote**: *"Either plan where your money goes, or spend time wondering where it went."*
  * **Pre-Created Budget Line Items**: Every item has a planned cost and priority rank before a single coin is spent.
  * **Critical Reasoning Prioritizer**: When funds are limited, the system funds **Needs first** (e.g. school supplies, bus tokens) before allocating to Wants.
  * **Decision Challenge**: Kids learn to pause, evaluate trade-offs, and master self-regulation.
- **Visual Elements**:
  * Split-screen interface showing Essential Needs (green checkmarks) funded before Discretionary Wants.
- **Speaker Notes**: Budgeting isn't deprivation; it's intentional decision-making where every dollar has a clear job.

---

### SLIDE 5: The 45% Patience Shell: Medium & Long-Term Savings Hardware
- **Slide Title**: The 45% Savings Shell & Premium Hardware Edition
- **Visual Elements & Hardware Blueprint**:
  * **Unified Mission**: The digital Savings Jar and physical Patience Shell serve the exact same medium and long-term goals.
  * **Premium Hardware Upgrade**: The physical dual-chamber Tortoise Bank is a deluxe tactile collector item with dual top slots and a Want Card drawer.
  * **Slot 1 (Medium Term, 1–6 mo)** vs **Slot 2 (Long Term, 6–12+ mo)**.
  * **52-Plate Shell Visualizer**: 52 segments color in step-by-step as savings grow toward Want Cards.
- **Speaker Notes**: The 45% savings allocation provides the patience backbone of wealth building.

---

### SLIDE 6: Want Cards & Certified Postal Stamp Milestones
- **Slide Title**: Want Cards: Visualizing Dreams & Earning Postal Stamps
- **Visual Elements**:
  * Realistic printed Want Card with the child's target item (e.g. $150 Mountain Bike or $35 Science Kit).
  * 52-Plate Tortoise Shell grid colored in progressively as savings are logged.
  * Official Certified Postal Stamp: "VERIFIED WANT CARD • LEVEL 3 MILESTONE".
  * Milestone Confetti Badges at 25%, 50%, 75%, and 100% completion.
- **Speaker Notes**: Breaking large goals into 52 visual plates turns daunting multi-month savings into an achievable game.

---

### SLIDE 7: Simulated Youth High-Yield Bank (+4.25% APY)
- **Slide Title**: Bedroom Cash vs. Institutional Wealth (+4.25% APY)
- **Visual Layout & Chart**:
  * Side-by-side comparison:
    - **Physical Drawer Cash**: 0% return (vulnerable to impulse spending).
    - **Bank Vault Account**: +4.25% APY compound interest (funds locked & multiplying).
  * 36-Month Growth Curve chart demonstrating the power of monthly compounding.
  * Simulated Wire Transfer slip transferring $25 from shell cash to vault.
- **Speaker Notes**: Children learn the foundational lesson of capitalism: money in the bank works for you 24/7.

---

### SLIDE 8: Parent Co-Pilot, Match Rates & 24-Hour Wait Rule
- **Slide Title**: Parent Portal: The Chief Money Coach
- **Key Parent Features**:
  * **Savings Match Booster**: 25%, 50%, or 100% match on child deposits (simulating employer 401k matching).
  * **Chore Allowance Verification**: 1-click ledger approvals for completed chores.
  * **24-Hour Wait Impulse Brake**: Built-in cooling-off timer for spur-of-the-moment purchase requests.
  * **Parent Growth Badges**: 7 certified coaching badges honoring parental modeling.
- **Speaker Notes**: Parents are equipped with automated tools to reward consistency rather than simply handing out unstructured cash.

---

### SLIDE 9: MoneePedia & 12-Episode Narrative Curriculum
- **Slide Title**: Storytelling Meets Financial Science
- **Visual Roadmap**:
  * 12-Episode Comic Pathway:
    - Ep 1–4: Needs vs. Wants, 5 Jars, Delayed Gratification, Earning Allowance.
    - Ep 5–8: Banking & APY, Debit vs Credit Cards, Intro to Investing, Taxes.
    - Ep 9–12: Smart Shopping & Pre-Planned Budgeting, Digital Scam Defense, Family Legacy.
  * Interactive 3-question comprehension check with digital gold coins and XP drops.
- **Speaker Notes**: Learning happens through story, empathy, and relatable animal characters.

---

### SLIDE 10: Summary & Next Steps for Families
- **Slide Title**: Join the MoneeWise Family Movement
- **Key Actions for Parents & Kids**:
  1. Set up the 5-Jar initial split: 20% Spend, 45% Save, 20% Invest, 10% Give, 5% Emergency.
  2. Create a pre-planned Spend budget list assigning every dollar a job (Needs first!).
  3. Pick a first Want Card goal and slide it into the 45% Patience Shell.
  4. Turn on the 50% Parent Match Rate and explore Episode 1 together.
- **Closing Tagline**: "Plan where your money goes. Build patience with Ajapa."
`;
  };

  const [copiedSlideDeck, setCopiedSlideDeck] = useState(false);

  const handleCopySlideDeck = () => {
    const deck = generateSlideDeckSpec();
    navigator.clipboard.writeText(deck);
    setCopiedSlideDeck(true);
    confetti({ particleCount: 70, spread: 70, origin: { y: 0.6 } });
    setTimeout(() => setCopiedSlideDeck(false), 2500);
    speakAjapaWisdom('Visual 10-slide deck specification copied! Paste it into NotebookLM or Google Slides to generate your illustrated presentation.');
  };

  // Handle Copy Full Markdown
  const handleCopyMarkdown = () => {
    const md = generateFullMarkdown();
    navigator.clipboard.writeText(md);
    setCopiedMarkdown(true);
    confetti({ particleCount: 60, spread: 60, origin: { y: 0.6 } });
    setTimeout(() => setCopiedMarkdown(false), 2500);
    speakAjapaWisdom('Complete MoneeWise system documentation copied to clipboard! You can now paste it directly into NotebookLM as a source.');
  };

  // Handle Copy Prompt
  const handleCopyPrompt = (prompt: string, id: string) => {
    navigator.clipboard.writeText(prompt);
    setCopiedPromptId(id);
    setTimeout(() => setCopiedPromptId(null), 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* 1. HERO BANNER: NOTEBOOKLM INTEGRATION & VERIFIED LINK */}
      <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-blue-950 rounded-3xl p-6 sm:p-8 text-white border-2 border-indigo-500/40 shadow-2xl relative overflow-hidden">
        
        {/* Glow & Watermark */}
        <div className="absolute -right-6 -bottom-8 opacity-10 text-white pointer-events-none text-9xl">
          🧠
        </div>

        <div className="relative z-10 space-y-6">
          
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-[10px] font-black uppercase px-3 py-1 rounded-full shadow-xs flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3" />
                  NotebookLM AI Knowledge Hub
                </span>
                <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 text-[10px] font-black px-2.5 py-1 rounded-full flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  Verified & Indexed for AI Studio
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white font-serif flex items-center gap-2.5">
                <span>MoneeWise Help & NotebookLM Documentation</span>
              </h2>

              <p className="text-xs sm:text-sm text-indigo-200/90 max-w-2xl leading-relaxed">
                Connect MoneeWise to Google <strong>NotebookLM</strong> to generate instant personalized audio podcasts, family lesson plans, custom quizzes, and AI-guided financial tutoring grounded in your exact family settings.
              </p>
            </div>

            {/* Launch NotebookLM External CTA & Exporters */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
              <a
                href={NOTEBOOKLM_BASE_URL}
                target="_blank"
                rel="noreferrer"
                className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-black text-xs px-5 py-3 rounded-2xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 border border-indigo-400/40 cursor-pointer"
              >
                <span>Launch NotebookLM</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={handleCopySlideDeck}
                className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs px-4 py-3 rounded-2xl shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 border border-amber-300"
              >
                {copiedSlideDeck ? (
                  <>
                    <Check className="w-4 h-4 text-slate-950" />
                    <span>Copied 10-Slide Deck Spec!</span>
                  </>
                ) : (
                  <>
                    <span>📊</span>
                    <span>Copy 10-Slide Visual Deck Spec</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleCopyMarkdown}
                className="bg-white/10 hover:bg-white/20 text-white font-bold text-xs px-4 py-3 rounded-2xl border border-white/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
              >
                {copiedMarkdown ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-300 font-black">Copied System Doc!</span>
                  </>
                ) : (
                  <>
                    <FileText className="w-4 h-4 text-amber-300" />
                    <span>Copy System Spec (.md)</span>
                  </>
                )}
              </button>
            </div>

          </div>

          {/* Direct Verified Link Box */}
          <div className="bg-slate-900/90 rounded-2xl p-4 border border-indigo-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            
            <div className="space-y-1 w-full md:max-w-xl">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-indigo-300">
                  Verified Documentation Source Link:
                </span>
                <span className="bg-emerald-500/20 text-emerald-300 text-[9px] font-bold px-2 py-0.5 rounded-md">
                  Active
                </span>
              </div>
              <p className="text-xs font-mono text-white bg-slate-950/80 px-3 py-2 rounded-xl border border-slate-800 break-all select-all">
                {PUBLISHED_DOCS_URL}
              </p>
            </div>

            <div className="flex items-center gap-2 w-full md:w-auto">
              <button
                type="button"
                onClick={handleCopyUrl}
                className="flex-1 md:flex-initial bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs px-4 py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 shadow-md"
              >
                {copiedUrl ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-300" />
                    <span>Copied URL!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>

              <a
                href={PUBLISHED_DOCS_URL}
                target="_blank"
                rel="noreferrer"
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs px-3.5 py-2.5 rounded-xl transition-all border border-slate-700 flex items-center justify-center gap-1"
              >
                <span>Visit</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

          {/* Quick 3-Step NotebookLM Ingestion Guide */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            
            <div className="bg-white/5 rounded-2xl p-3.5 border border-white/10 space-y-1">
              <div className="flex items-center gap-2 text-amber-300 text-xs font-black">
                <span className="w-5 h-5 rounded-full bg-amber-400/20 text-amber-300 flex items-center justify-center text-[11px] font-mono">1</span>
                <span>Open NotebookLM</span>
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                Click <strong>Launch NotebookLM</strong> above to create a new dedicated notebook titled <em>"MoneeWise Family Hub"</em>.
              </p>
            </div>

            <div className="bg-white/5 rounded-2xl p-3.5 border border-white/10 space-y-1">
              <div className="flex items-center gap-2 text-indigo-300 text-xs font-black">
                <span className="w-5 h-5 rounded-full bg-indigo-400/20 text-indigo-300 flex items-center justify-center text-[11px] font-mono">2</span>
                <span>Add Source</span>
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                Select <strong>"Pasted Text"</strong> and click <strong>Copy Full System Doc</strong> to instantly index all 6 Jars & Bank formulas.
              </p>
            </div>

            <div className="bg-white/5 rounded-2xl p-3.5 border border-white/10 space-y-1">
              <div className="flex items-center gap-2 text-emerald-300 text-xs font-black">
                <span className="w-5 h-5 rounded-full bg-emerald-400/20 text-emerald-300 flex items-center justify-center text-[11px] font-mono">3</span>
                <span>Audio Podcast & QA</span>
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                Click <strong>"Audio Overview"</strong> to generate a 2-host deep-dive podcast for your kids or ask customized questions!
              </p>
            </div>

          </div>

        </div>

      </div>

      {/* 2. DOCUMENTATION EXPLORER & INDEXED KNOWLEDGE BASE */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-6">
        
        {/* Header & Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b pb-4">
          <div>
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2 font-serif">
              <BookOpen className="w-5 h-5 text-indigo-600" />
              <span>MoneeWise Indexed Knowledge Base</span>
            </h3>
            <p className="text-xs text-slate-500">
              Browse the structured components, rules, and mathematical specifications indexed in your NotebookLM source.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search concepts, jars, APY..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs font-medium text-slate-800 focus:outline-indigo-500"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 text-xs font-bold">
          {[
            { id: 'all', label: 'All Modules' },
            { id: 'architecture', label: '🏺 6-Jar Architecture' },
            { id: 'tortoise-bank', label: '🐢 Tortoise Bank & Shell' },
            { id: 'banking', label: '🏦 +4.25% APY Bank Vault' },
            { id: 'coaching', label: '🌱 Parent Guidance & Match' },
            { id: 'curriculum', label: '📚 12-Episode Curriculum' }
          ].map(cat => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-indigo-600 text-white font-black shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Accordion List of Indexed Modules */}
        <div className="space-y-3">
          {filteredDocs.map((doc) => {
            const isExpanded = expandedSectionId === doc.id;
            return (
              <div 
                key={doc.id}
                className={`rounded-2xl border transition-all ${
                  isExpanded ? 'border-indigo-300 bg-indigo-50/20 shadow-xs' : 'border-slate-200 bg-slate-50/60 hover:bg-slate-50'
                }`}
              >
                {/* Header Clickable Row */}
                <div 
                  onClick={() => setExpandedSectionId(isExpanded ? null : doc.id)}
                  className="p-4 flex items-center justify-between gap-3 cursor-pointer select-none"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl p-2 bg-white rounded-xl border border-slate-200 shadow-2xs">
                      {doc.icon}
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-black text-sm text-slate-900">{doc.title}</h4>
                        <span className="text-[10px] font-extrabold bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-md">
                          {doc.tag}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{doc.summary}</p>
                    </div>
                  </div>

                  <div className="shrink-0 text-slate-400">
                    {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </div>

                {/* Expanded Details Body */}
                {isExpanded && (
                  <div className="px-4 pb-5 pt-1 border-t border-indigo-100/60 space-y-4">
                    
                    {/* Bullet Points */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                      {doc.details.map((item, idx) => (
                        <div key={idx} className="bg-white p-3 rounded-xl border border-slate-200 flex items-start gap-2 shadow-2xs">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="text-slate-800 leading-relaxed font-medium">{item}</span>
                        </div>
                      ))}
                    </div>

                    {/* Suggested NotebookLM Prompt Box */}
                    <div className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white p-4 rounded-2xl border border-indigo-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 text-[10px] font-black text-amber-300 uppercase">
                          <MessageSquareQuote className="w-3.5 h-3.5" />
                          <span>Suggested NotebookLM AI Prompt:</span>
                        </div>
                        <p className="text-xs text-indigo-100 italic">
                          "{doc.suggestedPrompt}"
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopyPrompt(doc.suggestedPrompt, doc.id);
                        }}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-3.5 py-2 rounded-xl shrink-0 transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                      >
                        {copiedPromptId === doc.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-300" />
                            <span>Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Prompt</span>
                          </>
                        )}
                      </button>
                    </div>

                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>

      {/* 3. READY-TO-USE NOTEBOOKLM PROMPTS PACK */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-6 border-2 border-amber-300 shadow-xs space-y-4">
        
        <div className="flex items-center justify-between border-b border-amber-200 pb-3">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl">⚡</span>
            <div>
              <h3 className="font-black text-slate-900 text-base font-serif">
                Parent Power Prompts for NotebookLM
              </h3>
              <p className="text-xs text-amber-900/80">
                Copy and paste any of these high-leverage prompts directly into your NotebookLM chat.
              </p>
            </div>
          </div>
          <span className="text-[10px] font-black bg-amber-200 text-amber-950 px-2.5 py-1 rounded-full uppercase">
            Curated Prompts
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            {
              title: '🎙️ Family Podcast Generator',
              prompt: 'Generate an engaging 5-minute conversation script between a financial guide and an inquisitive 10-year-old explaining how the Tortoise Bank and 6 Jars work.'
            },
            {
              title: '🍽️ Dinner Table Question Guide',
              prompt: 'Create a list of 7 dinner table discussion questions based on the MoneeWise curriculum that teach kids about needs vs wants and delayed gratification without feeling like a lecture.'
            },
            {
              title: '🎯 Custom Chore & Match Plan',
              prompt: 'Design a personalized weekly chore allowance and savings matching schedule for a child saving for a $150 bicycle using the Long-Term Tortoise Bank slot.'
            },
            {
              title: '🛡️ Impulse Purchase Roleplay',
              prompt: 'Give me a compassionate script to use when my child has an impulse urge in the toy aisle, using the MoneeWise 24-Hour Wait Rule and Want Card system.'
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-4 rounded-2xl border border-amber-200 shadow-2xs space-y-2 flex flex-col justify-between">
              <div className="space-y-1">
                <h4 className="font-extrabold text-xs text-slate-900">{item.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed italic">"{item.prompt}"</p>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => handleCopyPrompt(item.prompt, `power-${idx}`)}
                  className="bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-xs px-3 py-1.5 rounded-lg transition-all flex items-center gap-1 cursor-pointer"
                >
                  {copiedPromptId === `power-${idx}` ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-700" />
                      <span className="text-emerald-700 font-black">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy Prompt</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* 4. VISUAL SLIDE DECK & SCREENSHOT EXPLAINER GUIDE */}
      <div className="bg-gradient-to-br from-indigo-900 via-slate-900 to-purple-950 rounded-3xl p-6 border-2 border-indigo-500/40 text-white shadow-xl space-y-4">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-indigo-800/80 pb-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl p-2 bg-indigo-800/60 rounded-2xl border border-indigo-700">📽️</span>
            <div>
              <h3 className="font-black text-lg text-white font-serif">
                How to Create a Visual Slide Deck Explainer in NotebookLM
              </h3>
              <p className="text-xs text-indigo-200">
                Turn MoneeWise into an illustrated, presenter-ready presentation deck using NotebookLM & Google Slides.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopySlideDeck}
            className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs px-4 py-2.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 shrink-0"
          >
            {copiedSlideDeck ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Copied 10-Slide Deck Spec!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy 10-Slide Spec</span>
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          
          <div className="bg-slate-950/60 p-4 rounded-2xl border border-indigo-500/30 space-y-2">
            <div className="flex items-center gap-2 font-black text-amber-300">
              <span className="w-5 h-5 rounded-full bg-amber-400/20 flex items-center justify-center text-[10px]">1</span>
              <span>Method A: Print to PDF (Screenshots)</span>
            </div>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              Open the app and press <strong>`Ctrl+P` / `Cmd+P`</strong> $\rightarrow$ Save as PDF. Upload the PDF into NotebookLM so it can read every visual label, jar balance, and tortoise bank meter!
            </p>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-2xl border border-indigo-500/30 space-y-2">
            <div className="flex items-center gap-2 font-black text-indigo-300">
              <span className="w-5 h-5 rounded-full bg-indigo-400/20 flex items-center justify-center text-[10px]">2</span>
              <span>Method B: 10-Slide Visual Blueprint</span>
            </div>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              Click <strong>Copy 10-Slide Spec</strong> above and paste it as a text source in NotebookLM. It includes complete layout blueprints, graphic cues, color palettes, and speaker notes.
            </p>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-2xl border border-indigo-500/30 space-y-2">
            <div className="flex items-center gap-2 font-black text-emerald-300">
              <span className="w-5 h-5 rounded-full bg-emerald-400/20 flex items-center justify-center text-[10px]">3</span>
              <span>Ask NotebookLM for Presentation</span>
            </div>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              In NotebookLM chat, prompt: <em>"Generate a slide-by-slide script for a Google Slides deck explaining MoneeWise with visual descriptions for every slide."</em>
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};

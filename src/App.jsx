import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  BarChart2, 
  Lightbulb, 
  TrendingUp, 
  Bell, 
  ArrowUpRight, 
  ArrowDownRight, 
  Briefcase, 
  Repeat, 
  DollarSign, 
  Target, 
  ShieldCheck, 
  Percent, 
  Search, 
  MapPin, 
  Phone as PhoneIcon, 
  X, 
  AlertTriangle, 
  RefreshCw, 
  TrendingDown, 
  Gift, 
  ShieldAlert, 
  Calendar, 
  CheckCircle, 
  UserPlus, 
  LogOut, 
  XCircle,
  ArrowRight,
  Info,
  Mic,
  Send,
  MessageSquare,
  Sparkles,
  Share2,
  FileText,
  Mail,
  Copy,
  Sliders,
  Award,
  Globe,
  Building,
  Compass,
  Map,
  UserCheck,
  ArrowLeft,
  BookOpen,
  Image,
  Menu,
  Brain,
  PieChart
} from 'lucide-react';
import { Line, Doughnut, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler
} from 'chart.js';
import { DATA } from './data';

// Register ChartJS modules
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Filler,
  Title,
  Tooltip,
  Legend
);

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState('ifa'); // 'ifa' | 'rm' | 'admin'
  const [currentUser, setCurrentUser] = useState(null);

  // Admin-specific states
  const [pendingApprovals, setPendingApprovals] = useState([
    { id: 'PA001', arn: 'ARN-119283', name: 'Vikas Mehta', city: 'Mumbai', state: 'Maharashtra', region: 'West', experience: '5 Yrs', phone: '+91 98200 48211', requestedDate: '2026-05-18' },
    { id: 'PA002', arn: 'ARN-882734', name: 'Nalini Sengupta', city: 'Kolkata', state: 'West Bengal', region: 'East', experience: '8 Yrs', phone: '+91 98311 00293', requestedDate: '2026-05-19' },
    { id: 'PA003', arn: 'ARN-902834', name: 'Rakesh Yadav', city: 'Bhopal', state: 'Madhya Pradesh', region: 'Central', experience: '3 Yrs', phone: '+91 97554 11283', requestedDate: '2026-05-20' },
  ]);
  const [distributorsList, setDistributorsList] = useState(DATA.distributors || []);

  const [policyRates, setPolicyRates] = useState({
    defaultSipInterest: 12,
    defaultStepUpPercent: 10,
    trailCommissionMultiplier: 1.0,
    marketingTemplate: 'Namaste {name}, secure compounding benefits with Shriram AMC. Enjoy wealth accumulation!'
  });
  const [auditLogs, setAuditLogs] = useState([
    { id: 1, time: '16:15:32', type: 'INFO', message: 'System startup verified. Connection pools active.' },
    { id: 2, time: '16:18:44', type: 'SECURITY', message: 'RM Amit Sharma logged in from Chennai (IP: 10.220.15.82)' },
    { id: 3, time: '16:21:05', type: 'DATA', message: 'MFD Rajesh Kumar added new client Suresh Kumar (ARN-78245)' },
    { id: 4, time: '16:25:12', type: 'CAMPAIGN', message: 'Campaign SIP_RECOVERY shared on WhatsApp by MFD Rajesh Kumar' }
  ]);

  const [currentTab, setCurrentTab] = useState('dashboard');
  
  // Calendar & Tasks States
  const [calendarTasks, setCalendarTasks] = useState([
    { id: 1, title: 'Portfolio Review with Ananya', date: '2026-05-22', time: '10:00 AM', type: 'Review', status: 'pending' },
    { id: 2, title: 'Follow-up on lapsed SIP - Vijay', date: '2026-05-23', time: '02:00 PM', type: 'Follow-up', status: 'pending' },
    { id: 3, title: 'Tax Harvesting call - Suresh', date: '2026-05-24', time: '11:30 AM', type: 'Call', status: 'pending' }
  ]);
  const [newTaskData, setNewTaskData] = useState({ title: '', date: '', time: '', type: 'Call' });
  
  // Wealth Goal Step-up Calculator States
  const [projSipAmount, setProjSipAmount] = useState(25000);
  const [projYears, setProjYears] = useState(15);
  const [projRate, setProjRate] = useState(12);
  const [projStepUp, setProjStepUp] = useState(10);
  const [showRoadmapSim, setShowRoadmapSim] = useState(false);

  // Sync default rates from Admin policy whenever the user updates them or logs in
  useEffect(() => {
    setProjRate(policyRates.defaultSipInterest);
    setProjStepUp(policyRates.defaultStepUpPercent);
  }, [policyRates.defaultSipInterest, policyRates.defaultStepUpPercent]);

  // RM Distributor intelligence filters
  const [rmTerritoryFilter, setRmTerritoryFilter] = useState('all');
  const [rmWellnessFilter, setRmWellnessFilter] = useState('all');
  const [rmSearchQuery, setRmSearchQuery] = useState('');
  const [activeDistributorModal, setActiveDistributorModal] = useState(null);
  
  // Clients page states
  const [clientsList, setClientsList] = useState(DATA.clients);
  const [showAddClientModal, setShowAddClientModal] = useState(false);
  const [newClientData, setNewClientData] = useState({
    name: '',
    phone: '',
    city: 'Chennai',
    riskProfile: 'Moderate',
    sipAmount: 5000,
    aum: 2.0, // in Lakhs
    kycStatus: 'valid',
    goals: 'Wealth Creation'
  });
  const [clientSearch, setClientSearch] = useState('');
  const [riskFilter, setRiskFilter] = useState('all');
  const [sipFilter, setSipFilter] = useState('all');
  const [healthFilter, setHealthFilter] = useState('all');
  const [activeClientModal, setActiveClientModal] = useState(null);
  const [isEditingClient, setIsEditingClient] = useState(false);
  const [editClientData, setEditClientData] = useState(null);

  // Funds page states
  const [fundCatFilter, setFundCatFilter] = useState('all');
  const [compareSelections, setCompareSelections] = useState(['', '', '']);

  // Insights page states
  const [insightPriority, setInsightPriority] = useState('all');
  const [insightCategory, setInsightCategory] = useState('all');

  // Notifications
  const [showNotiPanel, setShowNotiPanel] = useState(false);
  const [unreadNotifications, setUnreadNotifications] = useState(
    DATA.insights.filter(i => i.priority === 'critical')
  );

  // ----------------------------------------------------
  // FEATURE 2: CUSTOMER RECOMMENDATION ENGINE STATES
  // ----------------------------------------------------
  const [recMode, setRecMode] = useState('short'); // 'short' or 'detailed'
  const [recShortData, setRecShortData] = useState({
    name: '',
    riskProfile: 'Moderate',
    goal: 'Wealth Creation',
    horizon: '5'
  });
  const [recDetailedData, setRecDetailedData] = useState({
    name: '',
    age: '30',
    monthlyIncome: '100000',
    riskProfile: 'Moderate',
    goal: 'Retirement',
    horizon: '10',
    currentAum: '500000',
    monthlySurplus: '20000'
  });
  const [recommendations, setRecommendations] = useState(null);

  // ----------------------------------------------------
  // FEATURE 3: AI STRATEGY CHATBOT STATES
  // ----------------------------------------------------
  const [chatMessages, setChatMessages] = useState([
    {
      sender: 'bot',
      text: 'Namaste Rajesh! I am Shriram AMC MFD AI Strategist. Ask me anything about portfolio structures, SIP recovery, tax layouts, or custom client scripts.',
      time: 'Just now'
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTimer, setRecordingTimer] = useState(0);

  // ----------------------------------------------------
  // FEATURE 4: PERSONALIZED MARKETING CAMPAIGNS
  // ----------------------------------------------------
  const [campaignTemplate, setCampaignTemplate] = useState('sip_recovery');
  const [campaignData, setCampaignData] = useState({
    clientName: 'Suresh Patel',
    fundName: 'Shriram Flexi Cap Fund',
    note: 'Let us secure your long-term compounding benefits today!',
    customLink: 'https://shriramamc.in/mfd-portal/arn-78245'
  });
  const [copiedSuccess, setCopiedSuccess] = useState(false);
  const [shareStatus, setShareStatus] = useState('');
  const [showCopilot, setShowCopilot] = useState(false);

  // Marketing Central States
  const [coBrandName, setCoBrandName] = useState('Rajesh Kumar (ARN-12345)');
  const [coBrandPhone, setCoBrandPhone] = useState('+91 98765 43210');
  const [selectedBanner, setSelectedBanner] = useState('tax_season');
  const [socialLanguage, setSocialLanguage] = useState('English');

  // Quick Links / Transaction Links State
  const [txFund, setTxFund] = useState('flexi_cap');
  const [txClient, setTxClient] = useState('');

  // Resources State
  const [locatorSearch, setLocatorSearch] = useState('');

  // Dummy Proposal UI States
  const [posterGenerated, setPosterGenerated] = useState(false);
  const [isGeneratingPoster, setIsGeneratingPoster] = useState(false);
  const [locatorResults, setLocatorResults] = useState(null);
  const [qaStatus, setQaStatus] = useState('');
  const [qaError, setQaError] = useState(false);
  const [qaInput, setQaInput] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [linkCopiedStatus, setLinkCopiedStatus] = useState(false);
  const [captionCopiedStatus, setCaptionCopiedStatus] = useState(false);
  const [downloadedForm, setDownloadedForm] = useState(null);
  const [viewedPdf, setViewedPdf] = useState(null);
  const [genericStatus, setGenericStatus] = useState({});
  const [activeQuiz, setActiveQuiz] = useState(false);
  const [quizStep, setQuizStep] = useState(0); // 0 = start, 1, 2, 3, 4 = completed
  const [quizScore, setQuizScore] = useState(0);
  const [selectedQuizAnswer, setSelectedQuizAnswer] = useState(null);
  const [showFullPreview, setShowFullPreview] = useState(false);

  // Market indices
  const markets = DATA.marketData;

  const handlePortalModeChange = (mode) => {
    setUserRole(mode);
    setCurrentTab('dashboard');
  };

  const handleAddClient = (e) => {
    e.preventDefault();
    const newId = 'C' + String(clientsList.length + 1).padStart(3, '0');
    const name = newClientData.name.trim();
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase() || 'CN';
    const aum = parseFloat(newClientData.aum) || 0;
    const sipAmount = parseInt(newClientData.sipAmount) || 0;
    
    // Generate initial mock fund allocations based on Risk Profile
    let funds = [];
    if (newClientData.riskProfile === 'Aggressive') {
      funds = [
        { name: "Shriram Flexi Cap Fund", allocation: 45, value: aum * 0.45 },
        { name: "Shriram Small Cap Fund", allocation: 30, value: aum * 0.30 },
        { name: "Shriram Mid Cap Fund", allocation: 25, value: aum * 0.25 }
      ];
    } else if (newClientData.riskProfile === 'Moderate') {
      funds = [
        { name: "Shriram Flexi Cap Fund", allocation: 40, value: aum * 0.40 },
        { name: "Shriram Hybrid Advantage", allocation: 40, value: aum * 0.40 },
        { name: "Shriram Short Duration Fund", allocation: 20, value: aum * 0.20 }
      ];
    } else { // Conservative
      funds = [
        { name: "Shriram Short Duration Fund", allocation: 50, value: aum * 0.50 },
        { name: "Shriram Liquid Fund", allocation: 30, value: aum * 0.30 },
        { name: "Shriram Hybrid Advantage", allocation: 20, value: aum * 0.20 }
      ];
    }

    const newClient = {
      id: newId,
      name,
      initials,
      city: newClientData.city,
      phone: newClientData.phone,
      aum,
      sipAmount,
      sipStatus: sipAmount > 0 ? 'active' : 'lapsed',
      riskProfile: newClientData.riskProfile,
      healthScore: 85,
      portfolioReturn: newClientData.riskProfile === 'Aggressive' ? 18.5 : newClientData.riskProfile === 'Moderate' ? 12.4 : 7.2,
      lastInteraction: "Just now",
      kycStatus: newClientData.kycStatus,
      goals: [newClientData.goals],
      funds,
      insights: [
        `Investment goal: ${newClientData.goals} is successfully mapped.`,
        `Review portfolio in 3 months to check on trail accumulation.`
      ]
    };

    setClientsList([newClient, ...clientsList]);
    setShowAddClientModal(false);
    setNewClientData({
      name: '',
      phone: '',
      city: 'Chennai',
      riskProfile: 'Moderate',
      sipAmount: 5000,
      aum: 2.0,
      kycStatus: 'valid',
      goals: 'Wealth Creation'
    });
  };

  const handleDeleteClient = (clientId) => {
    if (window.confirm("Are you sure you want to delete this client? This will remove all their systematic plans and AUM from your distributor dashboard.")) {
      setClientsList(clientsList.filter(c => c.id !== clientId));
      setActiveClientModal(null);
      setIsEditingClient(false);
    }
  };

  const handleEditClientStart = (client) => {
    setEditClientData({
      ...client,
      goalsString: client.goals.join(', ')
    });
    setIsEditingClient(true);
  };

  const handleEditClientSave = (e) => {
    e.preventDefault();
    const aum = parseFloat(editClientData.aum) || 0;
    const sipAmount = parseInt(editClientData.sipAmount) || 0;
    
    // Scale existing fund absolute values relative to the new AUM
    const updatedFunds = editClientData.funds.map(f => ({
      ...f,
      value: aum * (f.allocation / 100)
    }));

    const updatedClient = {
      ...editClientData,
      aum,
      sipAmount,
      sipStatus: sipAmount > 0 ? (editClientData.sipStatus === 'lapsed' ? 'active' : editClientData.sipStatus) : 'lapsed',
      goals: editClientData.goalsString.split(',').map(g => g.trim()).filter(Boolean),
      funds: updatedFunds
    };

    setClientsList(clientsList.map(c => c.id === editClientData.id ? updatedClient : c));
    setActiveClientModal(updatedClient);
    setIsEditingClient(false);
    setEditClientData(null);
  };

  const calculateStepUpSIP = (sip, years, rate, stepup) => {
    let totalInvestment = 0;
    let accumulatedValue = 0;
    const monthlyRate = rate / 12 / 100;
    
    for (let year = 1; year <= years; year++) {
      const currentSip = sip * Math.pow(1 + stepup / 100, year - 1);
      for (let month = 1; month <= 12; month++) {
        totalInvestment += currentSip;
        accumulatedValue += currentSip;
        accumulatedValue *= (1 + monthlyRate);
      }
    }
    
    // Normal SIP (without step up)
    let normalInvestment = sip * 12 * years;
    let normalValue = 0;
    for (let i = 0; i < years * 12; i++) {
      normalValue += sip;
      normalValue *= (1 + monthlyRate);
    }

    return {
      totalInvestment: Math.round(totalInvestment),
      futureValue: Math.round(accumulatedValue),
      normalInvestment: Math.round(normalInvestment),
      normalValue: Math.round(normalValue)
    };
  };

  const navigateTo = (tab) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClearNoti = () => {
    setUnreadNotifications([]);
  };

  const handleSelectCompare = (index, value) => {
    const next = [...compareSelections];
    next[index] = value;
    setCompareSelections(next);
  };

  const quickAddToCompare = (fundId) => {
    const next = [...compareSelections];
    const openIndex = next.findIndex(id => id === '');
    if (openIndex !== -1) {
      next[openIndex] = fundId;
    } else {
      next.shift();
      next.push(fundId);
    }
    setCompareSelections(next);
    document.querySelector('.compare-container')?.scrollIntoView({ behavior: 'smooth' });
  };

  const triggerWhatsappNudge = (insight) => {
    let shareText = `Dear Client, this is Rajesh, your MFD from Shriram AMC. I noticed some critical updates needed for your investment portal to secure your SIP and optimize your tax layout. Let's align on a quick brief call.`;
    if (insight.type === 'lapsation') {
      shareText = `Important mandate alert from Shriram AMC: Your monthly investment mandate is due for renewal soon. To keep compounding active without breaks, let's complete the renewal form online: https://www.shriramamc.in/`;
    } else if (insight.type === 'rebalancing') {
      shareText = `Hello, your Shriram AMC portfolio has become equity overweight due to the recent bull run. It's safe to switch partial allocation to hybrid assets to lock in gains. Let me share the pre-filled switch mandate form.`;
    }
    window.open(`https://wa.me/919840012345?text=${encodeURIComponent(shareText)}`, '_blank');
  };

  // ----------------------------------------------------
  // FEATURE 2: RECOMMENDATION GENERATION LOGIC
  // ----------------------------------------------------
  const generateRecommendations = (e) => {
    e.preventDefault();
    const data = recMode === 'short' ? recShortData : recDetailedData;
    const risk = data.riskProfile;
    const horizon = parseInt(data.horizon);
    
    let suggested = [];
    let reasoning = "";

    if (risk === 'Aggressive') {
      if (horizon >= 7) {
        suggested = [
          { fund: "Shriram Small Cap Fund", allocation: 40 },
          { fund: "Shriram Mid Cap Fund", allocation: 35 },
          { fund: "Shriram Flexi Cap Fund", allocation: 25 }
        ];
        reasoning = "Targeting high growth indices with mid/small cap weightings suitable for long horizons.";
      } else {
        suggested = [
          { fund: "Shriram Flexi Cap Fund", allocation: 50 },
          { fund: "Shriram Hybrid Advantage", allocation: 30 },
          { fund: "Shriram Mid Cap Fund", allocation: 20 }
        ];
        reasoning = "Moderate equity tilt with high flexibility across market capitalizations to manage shorter exposure window.";
      }
    } else if (risk === 'Moderate') {
      suggested = [
        { fund: "Shriram Flexi Cap Fund", allocation: 40 },
        { fund: "Shriram Hybrid Advantage", allocation: 40 },
        { fund: "Shriram Short Duration Fund", allocation: 20 }
      ];
      reasoning = "Diversified hybrid asset blend maintaining robust growth potential while protecting downside with debt assets.";
    } else { // Conservative
      if (horizon >= 3) {
        suggested = [
          { fund: "Shriram Hybrid Advantage", allocation: 30 },
          { fund: "Shriram Short Duration Fund", allocation: 50 },
          { fund: "Shriram Liquid Fund", allocation: 20 }
        ];
        reasoning = "High debt dominance with minimal hybrid equity to shield the portfolio from major short-term swings.";
      } else {
        suggested = [
          { fund: "Shriram Liquid Fund", allocation: 70 },
          { fund: "Shriram Short Duration Fund", allocation: 30 }
        ];
        reasoning = "Capital preservation priority. Liquid-heavy structure for immediate safety and accessibility.";
      }
    }

    setRecommendations({
      clientName: data.name || "Valued Customer",
      horizon,
      risk,
      suggested,
      reasoning
    });
  };

  // ----------------------------------------------------
  // FEATURE 3: CHATBOT INTERACTIVE INTELLIGENCE
  // ----------------------------------------------------
  const handleSendMessage = (textToSend = null) => {
    const query = textToSend || chatInput;
    if (!query.trim()) return;

    // Add user message
    const nextMessages = [...chatMessages, { sender: 'user', text: query, time: 'Just now' }];
    setChatMessages(nextMessages);
    setChatInput('');

    // Simulate AI strategist response matching MFD operational guidelines
    setTimeout(() => {
      let reply = "I've analyzed that strategic parameter. For MFD growth, Shriram recommends balancing trail income with systematic client communication.";
      const q = query.toLowerCase();

      if (q.includes('lapse') || q.includes('expired')) {
        reply = "To secure lapsed SIPs: \n1. Identify client root cause via template campaign.\n2. Share pre-filled online mandates on WhatsApp.\n3. Position Shriram Flexi Cap Fund as a core compounding compounder to build recurring inflows.";
      } else if (q.includes('harvest') || q.includes('tax')) {
        reply = "Tax loss harvesting action script:\n• Re-allocate capital gains under ₹1.25L limits.\n• Redeem short-term equity losses, reinvesting immediately in Shriram ELSS Tax Saver to lock in both tax efficiency and compounding.";
      } else if (q.includes('suggest') || q.includes('aggressive')) {
        reply = "For aggressive portfolios, Shriram suggests a dynamic model: 40% Small Cap Fund, 30% Mid Cap Fund, and 30% Flexi Cap. Advise your clients to commit to Systematic Investment Plans (SIPs) for a minimum 7+ year horizon.";
      } else if (q.includes('trail') || q.includes('commission') || q.includes('aum')) {
        reply = "To boost your trail commission model:\n• Upgrade liquid asset holding clients to Shriram Hybrid Advantage.\n• Implement 10% annual SIP step-up mandates to capture client salary increments automatically.";
      }

      setChatMessages(prev => [...prev, { sender: 'bot', text: reply, time: 'Just now' }]);
    }, 800);
  };

  // Audio mock voice simulation
  useEffect(() => {
    let interval;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTimer(prev => prev + 1);
      }, 1000);
    } else {
      setRecordingTimer(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const toggleRecording = () => {
    if (isRecording) {
      // Stop recording and simulate audio text query
      setIsRecording(false);
      const simulatedQueries = [
        "Suggest a model portfolio mix for a moderate risk client with 5 year goal",
        "How do I prevent trail commission drops from client redemptions?",
        "What are the top marketing angles for Shriram ELSS Tax Saver right now?",
        "Show me a customer pitch for active SIP renewal"
      ];
      const randomQuery = simulatedQueries[Math.floor(Math.random() * simulatedQueries.length)];
      handleSendMessage(randomQuery);
    } else {
      setIsRecording(true);
    }
  };

  // ----------------------------------------------------
  // FEATURE 4: CAMPAIGN PITCH MESSAGING GENERATORS
  // ----------------------------------------------------
  const templates = {
    sip_recovery: {
      label: "SIP Renewal Call-To-Action",
      subject: "Action Required: Re-activate your Shriram SIP",
      text: `Hello ${campaignData.clientName},\n\nThis is Rajesh, your Mutual Fund Advisor. I noticed your active SIP in ${campaignData.fundName} is due for renewal. Regular investments are crucial for compounding growth.\n\nRenew instantly here: ${campaignData.customLink}\n\n${campaignData.note}`
    },
    elss_tax: {
      label: "Tax Season Savings (ELSS)",
      subject: "Save up to ₹46,800 in taxes before March 31st!",
      text: `Dear ${campaignData.clientName},\n\nTax season is here! Save up to ₹46,800 under Section 80C by investing in Shriram ELSS Tax Saver Fund. Secure wealth creation and tax rebate benefits at once.\n\nInvest instantly here: ${campaignData.customLink}\n\n${campaignData.note}`
    },
    market_dip: {
      label: "Systematic Allocation Top-up",
      subject: "Strategic investment window in Shriram Funds",
      text: `Hello ${campaignData.clientName},\n\nThe market index dip presents a strategic entry window for long-term investors. We recommend a dynamic top-up in ${campaignData.fundName} to optimize your cost averaging.\n\nTop up allocation: ${campaignData.customLink}\n\n${campaignData.note}`
    }
  };

  const getCampaignMessage = () => {
    return templates[campaignTemplate]?.text || '';
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(getCampaignMessage());
    setCopiedSuccess(true);
    setTimeout(() => setCopiedSuccess(false), 2000);
  };

  const shareWhatsApp = () => {
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(getCampaignMessage())}`, '_blank');
    setShareStatus('WhatsApp distribution trigger dispatched!');
    setTimeout(() => setShareStatus(''), 4000);
  };

  const shareSMS = () => {
    window.open(`sms:?body=${encodeURIComponent(getCampaignMessage())}`, '_blank');
    setShareStatus('SMS composer launched with campaign message!');
    setTimeout(() => setShareStatus(''), 4000);
  };

  const shareEmail = () => {
    const subject = templates[campaignTemplate]?.subject || 'Portfolio Advisory from Shriram AMC';
    window.open(`mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(getCampaignMessage())}`, '_blank');
    setShareStatus('Email composition window initialized!');
    setTimeout(() => setShareStatus(''), 4000);
  };

  const shareRCS = () => {
    navigator.clipboard.writeText(getCampaignMessage());
    setCopiedSuccess(true);
    setShareStatus('Copied! Message payload ready for RCS/Chat apps.');
    setTimeout(() => {
      setCopiedSuccess(false);
      setShareStatus('');
    }, 4000);
  };

  // Setup Charts configurations
  const aumChartData = {
    labels: DATA.aumTrend.labels,
    datasets: [
      {
        label: 'Total AUM (₹ in Crs)',
        data: DATA.aumTrend.data,
        borderColor: '#ffb400',
        backgroundColor: 'rgba(255, 180, 0, 0.1)',
        fill: true,
        tension: 0.4,
        yAxisID: 'y'
      },
      {
        label: 'SIP Inflows (₹ in Lakhs)',
        data: DATA.sipInflows.data,
        borderColor: '#4d9eff',
        backgroundColor: 'rgba(77, 158, 255, 0.05)',
        borderDash: [5, 5],
        fill: false,
        tension: 0.3,
        yAxisID: 'y1'
      }
    ]
  };

  const aumChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: '#0f172a', font: { family: 'Inter', weight: 600 } } }
    },
    scales: {
      x: { grid: { color: 'rgba(15, 23, 42, 0.08)' }, ticks: { color: '#475569' } },
      y: { grid: { color: 'rgba(15, 23, 42, 0.08)' }, ticks: { color: '#475569' }, position: 'left' },
      y1: { grid: { drawOnChartArea: false }, ticks: { color: '#475569' }, position: 'right' }
    }
  };

  const assetAllocationData = {
    labels: DATA.assetAllocation.labels,
    datasets: [{
      data: DATA.assetAllocation.data,
      backgroundColor: DATA.assetAllocation.colors,
      borderWidth: 0
    }]
  };

  const assetAllocationOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'right', labels: { color: '#0f172a', boxWidth: 12, font: { weight: 500 } } }
    },
    cutout: '70%'
  };

  const commissionChartData = {
    labels: DATA.commissions.labels,
    datasets: [
      {
        label: 'Trail Commission (₹ in Lakhs)',
        data: DATA.commissions.trail,
        backgroundColor: '#c2410c',
        borderRadius: 6
      },
      {
        label: 'Upfront / Brokerage (₹ in Lakhs)',
        data: DATA.commissions.upfront,
        backgroundColor: '#2563eb',
        borderRadius: 6
      }
    ]
  };

  const commissionChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: '#0f172a', font: { weight: 600 } } }
    },
    scales: {
      x: { stacked: true, grid: { color: 'rgba(15, 23, 42, 0.08)' }, ticks: { color: '#475569' } },
      y: { stacked: true, grid: { color: 'rgba(15, 23, 42, 0.08)' }, ticks: { color: '#475569' } }
    }
  };

  // Helper icons mapper for activities
  const renderActivityIcon = (iconName, color) => {
    const style = { width: '16px', height: '16px' };
    const wrapperStyle = { color, backgroundColor: `${color}15`, border: `1px solid ${color}30`, padding: '6px', borderRadius: '8px', display: 'flex' };
    switch(iconName) {
      case 'CheckCircle': return <div style={wrapperStyle}><CheckCircle style={style} /></div>;
      case 'UserPlus': return <div style={wrapperStyle}><UserPlus style={style} /></div>;
      case 'LogOut': return <div style={wrapperStyle}><LogOut style={style} /></div>;
      case 'XCircle': return <div style={wrapperStyle}><XCircle style={style} /></div>;
      case 'ShieldAlert': return <div style={wrapperStyle}><ShieldAlert style={style} /></div>;
      default: return <div style={wrapperStyle}><Info style={style} /></div>;
    }
  };

  // Filters calculation
  const filteredClients = clientsList.filter(c => {
    const text = `${c.name} ${c.city} ${c.riskProfile} ${c.funds.map(f=>f.name).join(' ')}`.toLowerCase();
    const matchesSearch = text.includes(clientSearch.toLowerCase());
    const matchesRisk = riskFilter === 'all' || c.riskProfile === riskFilter;
    const matchesSIP = sipFilter === 'all' || c.sipStatus === sipFilter;
    
    let matchesHealth = true;
    if (healthFilter === 'high') matchesHealth = c.healthScore >= 80;
    else if (healthFilter === 'medium') matchesHealth = c.healthScore >= 50 && c.healthScore < 80;
    else if (healthFilter === 'low') matchesHealth = c.healthScore < 50;

    return matchesSearch && matchesRisk && matchesSIP && matchesHealth;
  });

  const filteredFunds = DATA.funds.filter(f => fundCatFilter === 'all' || f.category === fundCatFilter);

  const filteredInsights = DATA.insights.filter(i => {
    const matchPri = insightPriority === 'all' || i.priority === insightPriority;
    const matchCat = insightCategory === 'all' || i.type === insightCategory;
    return matchPri && matchCat;
  });

  // Dynamic side by side fund comparison values
  const comparedFunds = compareSelections.map(id => DATA.funds.find(f => f.id === id)).filter(Boolean);

  // DYNAMIC CALCULATIONS FOR CLIENT METRICS
  const totalClients = clientsList.length;
  const activeClients = clientsList.filter(c => c.sipStatus === 'active' || c.sipStatus === 'at_risk').length;
  const activeClientsPct = totalClients > 0 ? parseFloat(((activeClients / totalClients) * 100).toFixed(1)) : 0;
  const activeSipCount = clientsList.filter(c => c.sipStatus === 'active').length;

  const portalMode = userRole;

  if (!isLoggedIn) {
    return (
      <div className="login-screen-bg" style={{
        minHeight: '100vh',
        width: '100%',
        background: 'linear-gradient(135deg, #f1f5f9 0%, #cbd5e1 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Background elements */}
        <div style={{ position: 'absolute', width: '600px', height: '600px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(194, 65, 12, 0.05) 0%, transparent 70%)', top: '-100px', left: '-100px', zIndex: 0 }} />
        <div style={{ position: 'absolute', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(37, 99, 235, 0.04) 0%, transparent 70%)', bottom: '-50px', right: '-50px', zIndex: 0 }} />
        
        <div className="glass-card" style={{
          maxWidth: '850px',
          width: '100%',
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          border: '1px solid rgba(194, 65, 12, 0.15)',
          borderRadius: '24px',
          padding: '40px',
          boxShadow: '0 20px 40px rgba(15, 23, 42, 0.08)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '32px',
          position: 'relative',
          zIndex: 1
        }}>
          
          {/* Header */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <img src="/src/assets/logo.png" alt="Shriram AMC Logo" style={{ height: '44px', borderRadius: '8px' }} onError={(e) => {e.target.src = 'https://placehold.co/100x100/c2410c/ffffff?text=S'}} />
              <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'Outfit' }}>Shriram AMC</h1>
            </div>
            <h2 style={{ fontSize: '1.1rem', color: 'var(--accent-gold)', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 700 }}>
              Intelligence Operations Center
            </h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '580px', fontSize: '0.9rem', marginTop: '4px' }}>
              Select a mock profile below to explore the custom dashboard analytics, calculations, and operational perks built for each role.
            </p>
          </div>

          {/* Quick Mock Login Profiles */}
          <div style={{ width: '100%' }}>
            <h3 style={{ fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '16px', textAlign: 'center', fontWeight: 600 }}>
              Select a Mock Profile for Quick Login
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '20px', width: '100%' }}>
              
              {/* MFD Profile Card */}
              <div 
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  border: userRole === 'ifa' ? '2.5px solid var(--accent-gold)' : '1px solid var(--glass-border)',
                  borderRadius: '16px',
                  padding: '20px',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                  boxShadow: userRole === 'ifa' ? '0 10px 20px var(--accent-gold-glow)' : '0 4px 6px rgba(0,0,0,0.02)',
                  transform: userRole === 'ifa' ? 'translateY(-4px)' : 'none',
                  transition: 'all 0.3s ease'
                }}
                onClick={() => {
                  setUserRole('ifa');
                  setCurrentUser({
                    name: 'Rajesh Kumar',
                    code: 'ARN-78245',
                    avatar: 'RK',
                    tier: 'Gold Partner'
                  });
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div className="avatar" style={{ width: '38px', height: '38px', fontSize: '0.9rem' }}>RK</div>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-primary)' }}>Rajesh Kumar</span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>ARN-78245</span>
                  </div>
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--accent-gold)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  Distributor (MFD) Perks:
                </div>
                <ul style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', paddingLeft: '14px', margin: 0, display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  <li>Stateful Client Intelligence CRM</li>
                  <li>Wealth Goals Step-up Calculator</li>
                  <li>Customer Risk Model Portfolios</li>
                  <li>Active Campaigns & AI Chatbot</li>
                </ul>
              </div>

              {/* RM Profile Card */}
              <div 
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  border: userRole === 'rm' ? '2.5px solid var(--accent-gold)' : '1px solid var(--glass-border)',
                  borderRadius: '16px',
                  padding: '20px',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                  boxShadow: userRole === 'rm' ? '0 10px 20px var(--accent-gold-glow)' : '0 4px 6px rgba(0,0,0,0.02)',
                  transform: userRole === 'rm' ? 'translateY(-4px)' : 'none',
                  transition: 'all 0.3s ease'
                }}
                onClick={() => {
                  setUserRole('rm');
                  setCurrentUser({
                    name: 'Amit Sharma',
                    code: 'RM-Chennai',
                    avatar: 'AS',
                    tier: 'Zonal Manager'
                  });
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div className="avatar" style={{ width: '38px', height: '38px', fontSize: '0.9rem', background: 'radial-gradient(circle, var(--color-info) 0%, #1d4ed8 100%)', boxShadow: 'none' }}>AS</div>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-primary)' }}>Amit Sharma</span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>RM-Chennai</span>
                  </div>
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-info)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  Manager (RM) Perks:
                </div>
                <ul style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', paddingLeft: '14px', margin: 0, display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  <li>Regional KPIs & AUM targets</li>
                  <li>Distributor Directory & Audits</li>
                  <li>Zonal SIP Systematic Maps</li>
                  <li>RM Performance Leaderboard</li>
                </ul>
              </div>

              {/* Admin Profile Card */}
              <div 
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  border: userRole === 'admin' ? '2.5px solid var(--accent-gold)' : '1px solid var(--glass-border)',
                  borderRadius: '16px',
                  padding: '20px',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                  boxShadow: userRole === 'admin' ? '0 10px 20px var(--accent-gold-glow)' : '0 4px 6px rgba(0,0,0,0.02)',
                  transform: userRole === 'admin' ? 'translateY(-4px)' : 'none',
                  transition: 'all 0.3s ease'
                }}
                onClick={() => {
                  setUserRole('admin');
                  setCurrentUser({
                    name: 'Priya Nair',
                    code: 'SuperAdmin',
                    avatar: 'PN',
                    tier: 'Platform Admin'
                  });
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div className="avatar" style={{ width: '38px', height: '38px', fontSize: '0.9rem', background: 'radial-gradient(circle, var(--color-success) 0%, #0f766e 100%)', boxShadow: 'none' }}>PN</div>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-primary)' }}>Priya Nair</span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>SuperAdmin</span>
                  </div>
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-success)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  Super Admin Perks:
                </div>
                <ul style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', paddingLeft: '14px', margin: 0, display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  <li>Global Platform KPIs</li>
                  <li>IFA Onboarding approvals desk</li>
                  <li>Default interest rates adjuster</li>
                  <li>Live Security Audit log console</li>
                </ul>
              </div>

            </div>
          </div>

          {/* Secure Form Fill */}
          <form 
            style={{ width: '100%', maxWidth: '380px', display: 'flex', flexDirection: 'column', gap: '14px' }}
            onSubmit={(e) => {
              e.preventDefault();
              let selected = currentUser;
              if (!selected) {
                selected = {
                  name: 'Rajesh Kumar',
                  code: 'ARN-78245',
                  avatar: 'RK',
                  tier: 'Gold Partner'
                };
                setCurrentUser(selected);
                setUserRole('ifa');
              }
              setIsLoggedIn(true);
              if (userRole === 'admin') {
                setCurrentTab('admin_dashboard');
              } else {
                setCurrentTab('dashboard');
              }
              
              // Push security audit log
              const newLog = {
                id: auditLogs.length + 1,
                time: new Date().toTimeString().split(' ')[0],
                type: 'SECURITY',
                message: `${selected.name} (${selected.code}) authenticated securely.`
              };
              setAuditLogs(prev => [newLog, ...prev]);
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Username / Secure Identifier</label>
              <input 
                type="text" 
                readOnly
                value={currentUser ? currentUser.code : 'ARN-78245'} 
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: '8px',
                  border: '1px solid var(--glass-border)',
                  backgroundColor: 'var(--bg-tertiary)',
                  color: 'var(--text-primary)',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  outline: 'none'
                }} 
              />
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Security Key Phrase</label>
              <input 
                type="password" 
                readOnly
                value="password123" 
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: '8px',
                  border: '1px solid var(--glass-border)',
                  backgroundColor: 'var(--bg-tertiary)',
                  color: 'var(--text-primary)',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  outline: 'none'
                }} 
              />
            </div>

            <button 
              type="submit"
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: '8px',
                fontSize: '0.9rem',
                fontWeight: 700,
                backgroundColor: 'var(--accent-gold)',
                color: '#ffffff',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: '0 4px 12px rgba(194, 65, 12, 0.2)'
              }}
            >
              <ShieldCheck style={{ width: '16px', height: '16px' }} />
              Initiate Secure Connection
            </button>
          </form>

          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
            Authorized access only. Shriram AMC Fintech Cryptographic Shield active.
          </span>
          
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      
      {/* ==================== LEFT SIDEBAR ==================== */}
      <aside className={`sidebar ${isMobileMenuOpen ? 'active' : ''}`}>
        <div className="sidebar-header">
          <div className="brand">
            <img src="/src/assets/logo.png" alt="Shriram AMC Logo" className="brand-logo" onError={(e) => {e.target.src = 'https://placehold.co/100x100/12243d/ffffff?text=S'}} />
            <div className="brand-text">
              <span className="brand-title">Shriram AMC</span>
              <span className="brand-subtitle">MFD Intelligence</span>
            </div>
          </div>
        </div>
        
        <div className="mfd-profile-brief">
          <div className="avatar" style={{
            background: userRole === 'rm' ? 'radial-gradient(circle, var(--color-info) 0%, #1d4ed8 100%)' : userRole === 'admin' ? 'radial-gradient(circle, var(--color-success) 0%, #0f766e 100%)' : 'radial-gradient(circle, var(--accent-gold) 0%, #a13205 100%)',
            boxShadow: 'none'
          }}>
            {currentUser?.avatar || 'RK'}
          </div>
          <div className="mfd-info">
            <span className="mfd-name">{currentUser?.name || 'Rajesh Kumar'}</span>
            <span className="mfd-code">{currentUser?.code || 'ARN-78245'}</span>
            <span className="mfd-tier" style={{
              background: userRole === 'rm' ? 'var(--color-info-bg)' : userRole === 'admin' ? 'var(--color-success-bg)' : 'var(--accent-gold-glow)',
              color: userRole === 'rm' ? 'var(--color-info)' : userRole === 'admin' ? 'var(--color-success)' : 'var(--accent-gold)',
              border: userRole === 'rm' ? '1px solid rgba(37,99,235,0.2)' : userRole === 'admin' ? '1px solid rgba(13,148,136,0.2)' : '1px solid rgba(194,65,12,0.2)'
            }}>
              {currentUser?.tier || 'Gold Partner'}
            </span>
          </div>
        </div>
        {/* ==================== PORTAL SWITCHER REMOVED ==================== */}
        
        <ul className="nav-menu">
          {userRole === 'ifa' && (
            <>
              {/* === GROWTH & MARKETING HUB === */}
              <div style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: 'var(--text-secondary)', padding: '16px 16px 8px', letterSpacing: '0.05em', fontWeight: '700' }}>Growth & Marketing</div>
              <li className={`nav-item ${currentTab === 'marketing_central' ? 'active' : ''}`} onClick={() => navigateTo('marketing_central')}>
                <a>
                  <Sparkles className="nav-icon" style={{ color: 'var(--accent-gold)' }} />
                  Marketing Central
                </a>
              </li>
              <li className={`nav-item ${currentTab === 'campaigns' ? 'active' : ''}`} onClick={() => navigateTo('campaigns')}>
                <a>
                  <MessageSquare className="nav-icon" style={{ color: 'var(--color-purple)' }} />
                  Campaign Builder
                </a>
              </li>

              {/* === OPERATIONS HUB === */}
              <div style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: 'var(--text-secondary)', padding: '16px 16px 8px', letterSpacing: '0.05em', fontWeight: '700' }}>Operations</div>
              <li className={`nav-item ${currentTab === 'dashboard' ? 'active' : ''}`} onClick={() => navigateTo('dashboard')}>
                <a>
                  <LayoutDashboard className="nav-icon" />
                  Dashboard & Quick Links
                </a>
              </li>
              <li className={`nav-item ${currentTab === 'clients' ? 'active' : ''}`} onClick={() => navigateTo('clients')}>
                <a>
                  <Users className="nav-icon" />
                  Client Rolodex
                </a>
              </li>
              <li className={`nav-item ${currentTab === 'calendar' ? 'active' : ''}`} onClick={() => navigateTo('calendar')}>
                <a>
                  <Calendar className="nav-icon" style={{ color: 'var(--color-purple)' }} />
                  Calendar & Tasks
                </a>
              </li>
              <li className={`nav-item ${currentTab === 'goals' ? 'active' : ''}`} onClick={() => navigateTo('goals')}>
                <a>
                  <Target className="nav-icon" style={{ color: 'var(--color-success)' }} />
                  Wealth Goals
                </a>
              </li>
              <li className={`nav-item ${currentTab === 'resources' ? 'active' : ''}`} onClick={() => navigateTo('resources')}>
                <a>
                  <Compass className="nav-icon" style={{ color: 'var(--color-info)' }} />
                  Resources & Support
                </a>
              </li>

              {/* === KNOWLEDGE & STRATEGY HUB === */}
              <div style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: 'var(--text-secondary)', padding: '16px 16px 8px', letterSpacing: '0.05em', fontWeight: '700' }}>Knowledge & Strategy</div>
              <li className={`nav-item ${currentTab === 'funds' ? 'active' : ''}`} onClick={() => navigateTo('funds')}>
                <a>
                  <PieChart className="nav-icon" style={{ color: 'var(--accent-gold)' }} />
                  Fund Research
                </a>
              </li>
              <li className={`nav-item ${currentTab === 'recommender' ? 'active' : ''}`} onClick={() => navigateTo('recommender')}>
                <a>
                  <TrendingUp className="nav-icon" style={{ color: 'var(--color-info)' }} />
                  Fund Recommender
                </a>
              </li>
              <li className={`nav-item ${currentTab === 'fm_desk' ? 'active' : ''}`} onClick={() => navigateTo('fm_desk')}>
                <a>
                  <BarChart2 className="nav-icon" style={{ color: 'var(--color-success)' }} />
                  Fund Manager Desk
                </a>
              </li>
              <li className={`nav-item ${currentTab === 'insights' ? 'active' : ''}`} onClick={() => navigateTo('insights')}>
                <a>
                  <Brain className="nav-icon" style={{ color: 'var(--color-purple)' }} />
                  AI Hub
                </a>
              </li>
              <li className={`nav-item ${currentTab === 'chatbot' ? 'active' : ''}`} onClick={() => navigateTo('chatbot')}>
                <a>
                  <Lightbulb className="nav-icon" />
                  AI Voice Bot
                </a>
              </li>
            </>
          )}

          <li className="nav-item" style={{ marginTop: 'auto', borderTop: '1px solid var(--glass-border)', paddingTop: '12px' }} onClick={() => {
            // Push security logout event log
            const logoutLog = {
              id: auditLogs.length + 1,
              time: new Date().toTimeString().split(' ')[0],
              type: 'SECURITY',
              message: `${currentUser?.name} logged out from the system.`
            };
            setAuditLogs(prev => [logoutLog, ...prev]);

            setIsLoggedIn(false);
            setCurrentUser(null);
            setUserRole('ifa');
          }}>
            <a style={{ color: 'var(--color-danger)' }}>
              <LogOut className="nav-icon" />
              Sign Out
            </a>
          </li>
        </ul>
        
        <div className="sidebar-footer">
          Powered by Shriram AMC © 2026
        </div>
      </aside>

      {/* ==================== MAIN WRAPPER ==================== */}
      <main className="main-wrapper">
        
        <header className="top-header">
          <div className="page-title-area" style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
            <button className="mobile-menu-btn" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label="Toggle Menu">
              <Menu style={{ width: '24px', height: '24px' }} />
            </button>
            <div>
              <h2 className="page-title" style={{ textTransform: 'capitalize', margin: 0 }}>
                {currentTab === 'funds' ? 'Fund Research' : currentTab === 'marketing_central' ? 'Marketing Central' : currentTab === 'resources' ? 'Resources & Support' : currentTab === 'fm_desk' ? 'Fund Manager Desk' : currentTab === 'insights' ? 'AI Hub' : currentTab === 'calendar' ? 'Calendar & Tasks' : currentTab === 'recommender' ? 'Fund Recommender' : currentTab === 'chatbot' ? 'AI Strategy Chat' : currentTab === 'campaigns' ? 'Marketing Campaigns' : currentTab === 'goals' ? 'Wealth Goals' : currentTab === 'ifas' ? 'Distributor Directory' : currentTab === 'sip' ? 'SIP Mobilization Map' : currentTab === 'performance' ? 'Performance Board' : currentTab === 'admin_dashboard' ? 'Admin Command Center' : currentTab === 'admin_approvals' ? 'Distributor Onboarding Desk' : currentTab === 'admin_policies' ? 'System Policy Manager' : currentTab === 'admin_logs' ? 'System Audit Logs' : currentTab}
              </h2>
            <span className="page-subtitle">
              {currentTab === 'dashboard' && 'Welcome back, Rajesh | Business overview & real-time analytics.'}
              {currentTab === 'clients' && 'A lightweight rolodex for generating personalized transaction links and tracking client interactions.'}
              {currentTab === 'marketing_central' && 'Co-branding enablement, campaign ideas, and social media captions ready to share.'}
              {currentTab === 'resources' && 'Central repository for forms, mandates, and AMC/CAMS Service Centre locators.'}
              {currentTab === 'fm_desk' && 'Direct access to Fund Manager commentary videos, insights, and monthly factsheets.'}
              {currentTab === 'recommender' && 'Generate custom Shriram AMC investment model mixes based on client criteria.'}
              {currentTab === 'calendar' && 'Manage your scheduled client reviews, follow-ups, and daily operational tasks.'}
              {currentTab === 'funds' && 'Detailed portfolio tracking, multi-fund comparison metrics, and insights.'}
              {currentTab === 'chatbot' && 'Strategize AUM targets & recovery campaigns instantly using Text & Voice.'}
              {currentTab === 'campaigns' && 'Personalized brand materials ready to share via SMS, WhatsApp, and RCS.'}
              {currentTab === 'insights' && 'Predictive alerts covering AUM lapsation, tax-harvesting opportunities, and upselling.'}
              {currentTab === 'analytics' && 'Revenue analysis, trail vs upfront commission models, and performance indices.'}
              {currentTab === 'goals' && 'Simulate compound SIP projections and present step-up wealth benefits to clients.'}
              {currentTab === 'ifas' && 'Zonal directory, commission tiers, and AUM wellness scores for relationship management.'}
              {currentTab === 'sip' && 'Track territory-wise systematic plans, region shares, and mobilization maps.'}
              {currentTab === 'performance' && 'Team rankings, annual target progress, and regional performance scorecard.'}
            </span>
            </div>
          </div>
          
          <div className="header-right">
            <div className="market-ticker">
              <div className="ticker-item">
                <span className="ticker-name">NIFTY 50</span>
                <span className="ticker-value">₹{markets.nifty50.value.toLocaleString('en-IN')}</span>
                <span className="ticker-change up">
                  <ArrowUpRight style={{ width: '12px', height: '12px', display: 'inline', marginRight: '2px' }} />
                  +{markets.nifty50.change}%
                </span>
              </div>
              <span style={{ color: 'var(--glass-border)' }}>|</span>
              <div className="ticker-item">
                <span className="ticker-name">MIDCAP</span>
                <span className="ticker-value">₹{markets.niftyMidcap.value.toLocaleString('en-IN')}</span>
                <span className="ticker-change up">
                  <ArrowUpRight style={{ width: '12px', height: '12px', display: 'inline', marginRight: '2px' }} />
                  +{markets.niftyMidcap.change}%
                </span>
              </div>
            </div>
            
            <div className="notification-trigger" onClick={() => setShowNotiPanel(!showNotiPanel)}>
              <Bell style={{ width: '20px', height: '20px' }} />
              {unreadNotifications.length > 0 && (
                <span className="notification-badge">{unreadNotifications.length}</span>
              )}
            </div>
            
            {showNotiPanel && (
              <div className="notifications-panel active" style={{ display: 'block' }}>
                <div className="notifications-header">
                  <span className="notifications-title">Critical Alerts</span>
                  <span className="mark-all-read" onClick={handleClearNoti}>Mark all read</span>
                </div>
                <div className="notification-list-items">
                  {unreadNotifications.length === 0 ? (
                    <div style={{ padding: '20px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                      No critical alerts pending!
                    </div>
                  ) : (
                    unreadNotifications.map((c) => (
                      <div className="noti-item" key={c.id} onClick={() => { navigateTo('insights'); setShowNotiPanel(false); }}>
                        <div className="noti-icon-box" style={{ backgroundColor: 'var(--color-danger-bg)', color: 'var(--color-danger)' }}>
                          <AlertTriangle style={{ width: '16px', height: '16px' }} />
                        </div>
                        <div className="noti-details">
                          <span className="noti-text" style={{ fontWeight: 600 }}>{c.title}</span>
                          <span className="noti-text" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{c.description}</span>
                          <span className="noti-time">Urgent action needed</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </header>

        <div className="content-body">

          {/* ==================== 1. DASHBOARD PAGE ==================== */}
          {currentTab === 'dashboard' && (
            <div className="page-route">
              
              {/* === DASHBOARD NOTIFICATIONS === */}
              <div className="action-banner">
                <span className="banner-badge">Urgent Update</span>
                <span className="banner-text">Market correction alert: Engage High-Net-Worth clients regarding top-up opportunities in Shriram Flexi Cap Fund.</span>
                <button className="banner-action-btn" onClick={() => navigateTo('insights')}>View Client List <ArrowRight style={{ width: '14px', height: '14px' }} /></button>
              </div>

              {/* === IDEA & FEEDBACK SHARING (New) === */}
              <div className="glass-card" style={{ marginBottom: '24px', padding: '16px', background: 'linear-gradient(135deg, rgba(255, 180, 0, 0.05) 0%, rgba(13, 148, 136, 0.05) 100%)' }}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '8px', color: 'var(--text-primary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <MessageSquare style={{ width: '18px', height: '18px', color: 'var(--accent-gold)' }} />
                  Share Ideas & Thoughts
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>Have an idea for a new product, or feedback on our services? Let the Shriram AMC team know directly.</p>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input type="text" className="form-input" placeholder="Type your suggestion here..." />
                  <button className="action-btn" onClick={() => {
                    setGenericStatus({...genericStatus, feedback: 'success'});
                    setTimeout(() => setGenericStatus(prev => ({...prev, feedback: null})), 3000);
                  }}>
                    {genericStatus.feedback ? 'Shared!' : 'Share'}
                  </button>
                </div>
                {genericStatus.feedback && <p style={{ fontSize: '0.8rem', color: 'var(--color-success)', marginTop: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}><CheckCircle style={{ width: '14px', height: '14px' }} /> Your feedback has been sent to the AMC team.</p>}
              </div>

              {/* CRM CLIENT COMPONENT UPGRADES */}
              <div className="grid-metrics">
                {portalMode === 'ifa' ? (
                  <>
                    <div className="glass-card" style={{ borderLeft: '4px solid var(--accent-gold)' }}>
                      <div className="metric-header">
                        <span className="metric-title">Total Customers</span>
                        <div className="metric-icon-box info"><Users style={{ width: '18px', height: '18px' }} /></div>
                      </div>
                      <div className="metric-value">{totalClients}</div>
                      <div className="metric-footer">
                        <span className="metric-footer-text">Registered ARN book</span>
                      </div>
                    </div>

                    <div className="glass-card" style={{ borderLeft: '4px solid var(--color-success)' }}>
                      <div className="metric-header">
                        <span className="metric-title">Active Customers</span>
                        <div className="metric-icon-box success"><ShieldCheck style={{ width: '18px', height: '18px' }} /></div>
                      </div>
                      <div className="metric-value">{activeClients}</div>
                      <div className="metric-footer">
                        <span className="trend-badge up">{activeClientsPct}%</span>
                        <span className="metric-footer-text">of ARN total portfolio</span>
                      </div>
                    </div>

                    <div className="glass-card" style={{ borderLeft: '4px solid var(--color-purple)' }}>
                      <div className="metric-header">
                        <span className="metric-title">SIP Active Customers</span>
                        <div className="metric-icon-box purple"><Repeat style={{ width: '18px', height: '18px' }} /></div>
                      </div>
                      <div className="metric-value">{activeSipCount}</div>
                      <div className="metric-footer">
                        <span className="metric-footer-text">Inflow: ₹18.6L monthly book</span>
                      </div>
                    </div>

                    <div className="glass-card">
                      <div className="metric-header">
                        <span className="metric-title">Total AUM Managed</span>
                        <div className="metric-icon-box success"><Briefcase style={{ width: '18px', height: '18px' }} /></div>
                      </div>
                      <div className="metric-value">₹{DATA.summary.totalAUM.toFixed(1)} Cr</div>
                      <div className="metric-footer">
                        <span className="trend-badge up"><ArrowUpRight style={{ width: '12px', height: '12px' }} /> 12.4%</span>
                        <span className="metric-footer-text">vs last month</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="glass-card" style={{ borderLeft: '4px solid var(--accent-gold)' }}>
                      <div className="metric-header">
                        <span className="metric-title">Active Zonal IFAs</span>
                        <div className="metric-icon-box info"><Building style={{ width: '18px', height: '18px', color: 'var(--accent-gold)' }} /></div>
                      </div>
                      <div className="metric-value">{DATA.rmPerformance.activeDistributorsCount}</div>
                      <div className="metric-footer">
                        <span className="metric-footer-text">Managed distributors in territory</span>
                      </div>
                    </div>

                    <div className="glass-card" style={{ borderLeft: '4px solid var(--color-success)' }}>
                      <div className="metric-header">
                        <span className="metric-title">Zonal AUM Achieved</span>
                        <div className="metric-icon-box success"><Briefcase style={{ width: '18px', height: '18px', color: 'var(--color-success)' }} /></div>
                      </div>
                      <div className="metric-value">₹{DATA.rmPerformance.territoryActual.toFixed(1)} Cr</div>
                      <div className="metric-footer">
                        <span className="trend-badge up">99.1%</span>
                        <span className="metric-footer-text">of ₹{DATA.rmPerformance.territoryTarget.toFixed(1)}Cr target</span>
                      </div>
                    </div>

                    <div className="glass-card" style={{ borderLeft: '4px solid var(--color-purple)' }}>
                      <div className="metric-header">
                        <span className="metric-title">Zone Ranking</span>
                        <div className="metric-icon-box purple"><Award style={{ width: '18px', height: '18px', color: 'var(--color-purple)' }} /></div>
                      </div>
                      <div className="metric-value">#3 / 12</div>
                      <div className="metric-footer">
                        <span className="trend-badge up" style={{ color: 'var(--accent-gold)' }}>Podium</span>
                        <span className="metric-footer-text">in South Zone RM group</span>
                      </div>
                    </div>

                    <div className="glass-card" style={{ borderLeft: '4px solid var(--color-info)' }}>
                      <div className="metric-header">
                        <span className="metric-title">Territory SIP Book</span>
                        <div className="metric-icon-box info"><Repeat style={{ width: '18px', height: '18px', color: 'var(--color-info)' }} /></div>
                      </div>
                      <div className="metric-value">₹8.4 Lakhs</div>
                      <div className="metric-footer">
                        <span className="trend-badge up">+14.2%</span>
                        <span className="metric-footer-text">Monthly systematic inflows</span>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Quick Links / Transaction Link Generator */}
              {userRole === 'ifa' && (
                <div className="glass-card" style={{ marginBottom: '24px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '8px', color: 'var(--text-primary)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Share2 style={{ width: '18px', height: '18px', color: 'var(--accent-gold)' }} />
                    Quick Transaction Link Generator
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Generate ARN-embedded direct investment links for clients to share via WhatsApp or Email.</p>
                  
                  <div className="quick-links-grid">
                    <div>
                      <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Select Scheme</label>
                      <select className="form-select" value={txFund} onChange={e => setTxFund(e.target.value)}>
                        <option value="flexi_cap">Shriram Flexi Cap Fund</option>
                        <option value="balanced_adv">Shriram Balanced Advantage Fund</option>
                        <option value="liquid">Shriram Liquid Fund</option>
                        <option value="elss">Shriram ELSS Tax Saver Fund</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Client Name / ID (Optional)</label>
                      <input type="text" className="form-input" placeholder="e.g. Ramesh" value={txClient} onChange={e => setTxClient(e.target.value)} />
                    </div>
                    <div>
                      <button className="fund-btn fund-btn-primary" style={{ width: '100%', display: 'flex', justifyContent: 'center', gap: '8px' }} onClick={() => {
                        const baseUrl = 'https://invest.shriramamc.in/quick-invest';
                        const arn = '12345';
                        const link = `${baseUrl}?arn=${arn}&scheme=${txFund}${txClient ? '&ref=' + encodeURIComponent(txClient) : ''}`;
                        navigator.clipboard.writeText(link);
                        setLinkCopiedStatus(true);
                        setTimeout(() => setLinkCopiedStatus(false), 2000);
                      }}>
                        {linkCopiedStatus ? <CheckCircle style={{ width: '16px', height: '16px' }} /> : <Copy style={{ width: '16px', height: '16px' }} />}
                        {linkCopiedStatus ? 'Link Copied!' : 'Copy Link'}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div className="split-analytics">
                <div className="glass-card">
                  <div className="card-title-bar">
                    <div>
                      <h3 className="card-title-main">AUM & SIP Inflow Growth</h3>
                      <span className="card-subtitle-main">Monthly tracking of assets under management</span>
                    </div>
                  </div>
                  <div className="chart-container">
                    <Line data={aumChartData} options={aumChartOptions} />
                  </div>
                </div>

                <div className="glass-card">
                  <div className="card-title-bar">
                    <div>
                      <h3 className="card-title-main">Asset Allocation</h3>
                      <span className="card-subtitle-main">Diversification across asset categories</span>
                    </div>
                  </div>
                  <div className="chart-container">
                    <Doughnut data={assetAllocationData} options={assetAllocationOptions} />
                  </div>
                </div>
              </div>

              <div className="split-analytics">
                <div className="glass-card">
                  <div className="card-title-bar">
                    <div>
                      <h3 className="card-title-main">Top Performing Shriram Funds</h3>
                      <span className="card-subtitle-main">Funds with highest returns in the Shriram basket</span>
                    </div>
                  </div>
                  <div className="table-responsive">
                    <table className="premium-table">
                      <thead>
                        <tr>
                          <th>Fund Name</th>
                          <th>Category</th>
                          <th>NAV</th>
                          <th>1Y Return</th>
                          <th>3Y Return</th>
                          <th>Rating</th>
                        </tr>
                      </thead>
                      <tbody>
                        {DATA.funds.slice(0, 3).map((f) => (
                          <tr key={f.id}>
                            <td><span style={{ fontWeight: 600, color: 'var(--accent-gold)' }}>{f.name}</span></td>
                            <td><span className="badge badge-info">{f.category}</span></td>
                            <td>₹{f.nav.toFixed(2)}</td>
                            <td style={{ color: 'var(--color-success)', fontWeight: 600 }}>+{f.returns["1Y"]}%</td>
                            <td style={{ color: 'var(--color-success)' }}>+{f.returns["3Y"]}%</td>
                            <td><span style={{ color: 'var(--accent-gold)' }}>{'★'.repeat(f.starRating)}</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="glass-card">
                  <div className="card-title-bar">
                    <div>
                      <h3 className="card-title-main">Recent Activity Feed</h3>
                      <span className="card-subtitle-main">Real-time status updates</span>
                    </div>
                  </div>
                  <div className="nudges-list" style={{ maxHeight: '330px', overflowY: 'auto' }}>
                    {DATA.recentActivity.map((act, i) => (
                      <div className="nudge-item" key={i}>
                        {renderActivityIcon(act.icon, act.color)}
                        <div className="nudge-content">
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span className="nudge-title">{act.client}</span>
                            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{act.time}</span>
                          </div>
                          <span className="nudge-desc">
                            {act.type === 'new_client' && `Onboarded client with primary investment of ${act.amount} in ${act.fund}`}
                            {act.type === 'sip_success' && `SIP Inflow of ${act.amount} succeeded for ${act.fund}`}
                            {act.type === 'sip_failure' && `SIP failed. Bank mandate rejected auto-debit of ${act.amount}`}
                            {act.type === 'redemption' && `Redemption of ${act.amount} executed from ${act.fund}`}
                            {act.type === 'kyc_alert' && `KYC flagged as expiring soon.`}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================== 2. CLIENT INTELLIGENCE PAGE ==================== */}
          {/* ==================== CALENDAR & TASKS PAGE ==================== */}
          {currentTab === 'calendar' && (
            <div className="page-route">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                <div className="glass-card">
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', color: 'var(--text-primary)', fontWeight: 700 }}>Upcoming Tasks</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {calendarTasks.map(task => (
                      <div key={task.id} style={{ padding: '16px', border: '1px solid var(--glass-border)', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{task.title}</div>
                          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Calendar style={{ width: '14px', height: '14px' }} /> {task.date} at {task.time}
                          </div>
                        </div>
                        <span className="trend-badge" style={{ backgroundColor: 'var(--color-info-bg)', color: 'var(--color-info)' }}>{task.type}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass-card">
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', color: 'var(--text-primary)', fontWeight: 700 }}>Schedule New Task</h3>
                  <form onSubmit={(e) => {
                    e.preventDefault();
                    if (!newTaskData.title) return;
                    setCalendarTasks([...calendarTasks, { ...newTaskData, id: Date.now(), status: 'pending' }]);
                    setNewTaskData({ title: '', date: '', time: '', type: 'Call' });
                  }} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <input type="text" className="form-input" placeholder="Task Title (e.g. Call Rajesh)" value={newTaskData.title} onChange={e => setNewTaskData({...newTaskData, title: e.target.value})} required />
                    <div style={{ display: 'flex', gap: '12px' }}>
                      <input type="date" className="form-input" value={newTaskData.date} onChange={e => setNewTaskData({...newTaskData, date: e.target.value})} required />
                      <input type="time" className="form-input" value={newTaskData.time} onChange={e => setNewTaskData({...newTaskData, time: e.target.value})} required />
                    </div>
                    <select className="form-select" value={newTaskData.type} onChange={e => setNewTaskData({...newTaskData, type: e.target.value})}>
                      <option value="Call">Call</option>
                      <option value="Review">Portfolio Review</option>
                      <option value="Follow-up">Follow-up</option>
                      <option value="Meeting">Meeting</option>
                    </select>
                    <button type="submit" className="action-btn" style={{ width: '100%', justifyContent: 'center' }}>Add Task</button>
                  </form>
                </div>
              </div>
            </div>
          )}

          {currentTab === 'clients' && (
            <div className="page-route">
              <div className="glass-card" style={{ marginBottom: '24px' }}>
                <div className="filters-bar">
                  <div className="search-input-wrapper">
                    <Search className="search-icon-inside" />
                    <input 
                      type="text" 
                      className="search-input" 
                      placeholder="Search clients..." 
                      value={clientSearch}
                      onChange={(e) => setClientSearch(e.target.value)}
                    />
                  </div>
                  
                  <select className="filter-select" value={riskFilter} onChange={(e) => setRiskFilter(e.target.value)}>
                    <option value="all">All Risk Profiles</option>
                    <option value="Aggressive">Aggressive</option>
                    <option value="Moderate">Moderate</option>
                    <option value="Conservative">Conservative</option>
                  </select>

                  <select className="filter-select" value={sipFilter} onChange={(e) => setSipFilter(e.target.value)}>
                    <option value="all">All SIP Statuses</option>
                    <option value="active">Active</option>
                    <option value="at_risk">At Risk</option>
                    <option value="lapsed">Lapsed</option>
                  </select>

                  <select className="filter-select" value={healthFilter} onChange={(e) => setHealthFilter(e.target.value)}>
                    <option value="all">All Health Scores</option>
                    <option value="high">Good Health (&gt;80)</option>
                    <option value="medium">Average (50-80)</option>
                    <option value="low">Needs Attention (&lt;50)</option>
                  </select>

                  <button 
                    className="fund-btn fund-btn-primary" 
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '8px', 
                      maxWidth: '160px', 
                      padding: '10px 16px', 
                      marginLeft: 'auto',
                      fontWeight: 600,
                      boxShadow: '0 0 10px rgba(255, 180, 0, 0.2)'
                    }}
                    onClick={() => setShowAddClientModal(true)}
                  >
                    <UserPlus style={{ width: '16px', height: '16px' }} />
                    Add Client
                  </button>
                </div>

                <div className="table-responsive">
                  <table className="premium-table">
                    <thead>
                      <tr>
                        <th>Client Name</th>
                        <th>Risk Profile</th>
                        <th>AUM Managed</th>
                        <th>Monthly SIP</th>
                        <th>SIP Status</th>
                        <th>Portfolio Return</th>
                        <th>Health Score</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredClients.map((client) => (
                        <tr key={client.id}>
                          <td>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                              <div className="avatar" style={{ width: '32px', height: '32px', fontSize: '0.8rem', boxShadow: 'none' }}>{client.initials}</div>
                              <div>
                                <div style={{ fontWeight: 600 }}>{client.name}</div>
                                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{client.city}</div>
                              </div>
                            </div>
                          </td>
                          <td><span className="badge badge-info">{client.riskProfile}</span></td>
                          <td style={{ fontWeight: 600 }}>₹{client.aum.toFixed(1)}L</td>
                          <td>₹{client.sipAmount.toLocaleString('en-IN')}</td>
                          <td>
                            {client.sipStatus === 'active' && <span className="badge badge-success">Active</span>}
                            {client.sipStatus === 'at_risk' && <span className="badge badge-warning">Expiry Risk</span>}
                            {client.sipStatus === 'lapsed' && <span className="badge badge-danger">Lapsed</span>}
                          </td>
                          <td style={{ color: 'var(--color-success)', fontWeight: 600 }}>+{client.portfolioReturn}%</td>
                          <td>
                            <div className="health-indicator">
                              <div className="health-bar-bg">
                                <div className="health-bar-fill" style={{ 
                                  width: `${client.healthScore}%`, 
                                  backgroundColor: client.healthScore < 50 ? 'var(--color-danger)' : client.healthScore < 80 ? 'var(--color-warning)' : 'var(--color-success)' 
                                }}></div>
                              </div>
                              <span className="health-val">{client.healthScore}%</span>
                            </div>
                          </td>
                          <td>
                            <button className="fund-btn fund-btn-outline" style={{ padding: '6px 12px', fontSize: '0.75rem' }} onClick={() => setActiveClientModal(client)}>
                              Analyze
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ==================== FEATURE 2: DYNAMIC FUND RECOMMENDER ==================== */}
          {currentTab === 'recommender' && (
            <div className="page-route">
              <div className="split-analytics">
                
                {/* Form profile entry */}
                <div className="glass-card">
                  <div className="card-title-bar">
                    <div>
                      <h3 className="card-title-main">Dynamic Customer Risk Evaluator</h3>
                      <span className="card-subtitle-main">Select short profiling or detailed comprehensive models</span>
                    </div>
                  </div>
                  
                  <div className="filter-tabs" style={{ marginBottom: '24px' }}>
                    <button className={`filter-tab ${recMode === 'short' ? 'active' : ''}`} onClick={() => setRecMode('short')}>
                      Short Profile Form
                    </button>
                    <button className={`filter-tab ${recMode === 'detailed' ? 'active' : ''}`} onClick={() => setRecMode('detailed')}>
                      Detailed Audit Form
                    </button>
                  </div>

                  <form onSubmit={generateRecommendations}>
                    {recMode === 'short' ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div>
                          <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Client Name</label>
                          <input 
                            type="text" 
                            className="search-input" 
                            style={{ paddingLeft: '16px' }}
                            placeholder="Enter client name..."
                            value={recShortData.name}
                            onChange={(e) => setRecShortData({...recShortData, name: e.target.value})}
                            required
                          />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                          <div>
                            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Risk Appetite</label>
                            <select 
                              className="compare-dropdown"
                              value={recShortData.riskProfile}
                              onChange={(e) => setRecShortData({...recShortData, riskProfile: e.target.value})}
                            >
                              <option value="Aggressive">Aggressive (High Equity)</option>
                              <option value="Moderate">Moderate (Hybrid Balanced)</option>
                              <option value="Conservative">Conservative (Debt Safeguard)</option>
                            </select>
                          </div>
                          <div>
                            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Investment Goal</label>
                            <select 
                              className="compare-dropdown"
                              value={recShortData.goal}
                              onChange={(e) => setRecShortData({...recShortData, goal: e.target.value})}
                            >
                              <option value="Wealth Creation">Wealth Creation</option>
                              <option value="Tax Saving">Tax Saving (80C)</option>
                              <option value="Capital Preservation">Capital Preservation</option>
                              <option value="Children Education">Children Education</option>
                            </select>
                          </div>
                        </div>
                        <div>
                          <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Investment Horizon (Years)</label>
                          <select 
                            className="compare-dropdown"
                            value={recShortData.horizon}
                            onChange={(e) => setRecShortData({...recShortData, horizon: e.target.value})}
                          >
                            <option value="1">Short Term (&lt; 3 Years)</option>
                            <option value="5">Medium Term (3 - 5 Years)</option>
                            <option value="10">Long Term (5+ Years)</option>
                          </select>
                        </div>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                          <div>
                            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Client Name</label>
                            <input 
                              type="text" 
                              className="search-input" 
                              style={{ paddingLeft: '16px' }}
                              placeholder="Name..."
                              value={recDetailedData.name}
                              onChange={(e) => setRecDetailedData({...recDetailedData, name: e.target.value})}
                              required
                            />
                          </div>
                          <div>
                            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Age (Years)</label>
                            <input 
                              type="number" 
                              className="search-input" 
                              style={{ paddingLeft: '16px' }}
                              placeholder="Age..."
                              value={recDetailedData.age}
                              onChange={(e) => setRecDetailedData({...recDetailedData, age: e.target.value})}
                            />
                          </div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                          <div>
                            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Monthly Income (₹)</label>
                            <input 
                              type="number" 
                              className="search-input" 
                              style={{ paddingLeft: '16px' }}
                              value={recDetailedData.monthlyIncome}
                              onChange={(e) => setRecDetailedData({...recDetailedData, monthlyIncome: e.target.value})}
                            />
                          </div>
                          <div>
                            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Monthly Surplus (₹)</label>
                            <input 
                              type="number" 
                              className="search-input" 
                              style={{ paddingLeft: '16px' }}
                              value={recDetailedData.monthlySurplus}
                              onChange={(e) => setRecDetailedData({...recDetailedData, monthlySurplus: e.target.value})}
                            />
                          </div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                          <div>
                            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Risk Tolerance</label>
                            <select 
                              className="compare-dropdown"
                              value={recDetailedData.riskProfile}
                              onChange={(e) => setRecDetailedData({...recDetailedData, riskProfile: e.target.value})}
                            >
                              <option value="Aggressive">Aggressive</option>
                              <option value="Moderate">Moderate</option>
                              <option value="Conservative">Conservative</option>
                            </select>
                          </div>
                          <div>
                            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Primary Goal</label>
                            <select 
                              className="compare-dropdown"
                              value={recDetailedData.goal}
                              onChange={(e) => setRecDetailedData({...recDetailedData, goal: e.target.value})}
                            >
                              <option value="Retirement">Retirement Wealth</option>
                              <option value="Tax Rebates">Tax Rebates</option>
                              <option value="Education fund">Children Education</option>
                            </select>
                          </div>
                        </div>
                        <div>
                          <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Horizon Duration (Years)</label>
                          <input 
                            type="number" 
                            className="search-input" 
                            style={{ paddingLeft: '16px' }}
                            value={recDetailedData.horizon}
                            onChange={(e) => setRecDetailedData({...recDetailedData, horizon: e.target.value})}
                          />
                        </div>
                      </div>
                    )}
                    
                    <button className="fund-btn fund-btn-primary" style={{ marginTop: '24px', width: '100%', padding: '14px' }}>
                      Generate Customized Model Allocation
                    </button>
                  </form>
                </div>

                {/* Recommendations Results output */}
                <div className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
                  {recommendations ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                      <div className="card-title-bar" style={{ marginBottom: '10px' }}>
                        <div>
                          <span className="badge badge-success" style={{ marginBottom: '6px' }}>Suggested Portfolio Allocation</span>
                          <h3 className="card-title-main">{recommendations.clientName}'s Mix</h3>
                          <span className="card-subtitle-main">Profile: {recommendations.risk} | Horizon: {recommendations.horizon} Years</span>
                        </div>
                      </div>

                      <div style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--glass-border)', padding: '16px', borderRadius: '12px' }}>
                        <h4 style={{ color: 'var(--accent-gold)', marginBottom: '12px', fontSize: '0.9rem' }}>Strategic Allocation Map</h4>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                          {recommendations.suggested.map((item, i) => (
                            <div key={i}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                                <span style={{ fontWeight: 600 }}>{item.fund}</span>
                                <span style={{ color: 'var(--accent-gold)', fontWeight: 700 }}>{item.allocation}%</span>
                              </div>
                              <div className="health-bar-bg" style={{ width: '100%', height: '8px' }}>
                                <div className="health-bar-fill" style={{ 
                                  width: `${item.allocation}%`, 
                                  backgroundColor: i === 0 ? 'var(--accent-gold)' : i === 1 ? 'var(--color-info)' : 'var(--color-purple)' 
                                }}></div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>Advisor Portfolio Strategy Reasoning</h4>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>{recommendations.reasoning}</p>
                      </div>

                      {/* AI Allocation Sentiment Score & Commentary */}
                      <div style={{ 
                        backgroundColor: 'rgba(255, 180, 0, 0.05)', 
                        border: '1px solid rgba(255, 180, 0, 0.25)', 
                        padding: '16px', 
                        borderRadius: '12px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '12px'
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '0.85rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-primary)' }}>
                            <Sparkles style={{ width: '14px', height: '14px', color: 'var(--accent-gold)' }} />
                            AI Allocation Sentiment & Momentum
                          </span>
                          <span style={{ 
                            fontSize: '0.75rem', 
                            fontWeight: 'bold', 
                            padding: '3px 8px', 
                            borderRadius: '4px',
                            backgroundColor: recommendations.risk === 'Aggressive' ? 'rgba(0, 200, 150, 0.1)' : recommendations.risk === 'Moderate' ? 'rgba(255, 180, 0, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                            color: recommendations.risk === 'Aggressive' ? 'var(--color-success)' : recommendations.risk === 'Moderate' ? 'var(--accent-gold)' : '#3b82f6'
                          }}>
                            {recommendations.risk === 'Aggressive' ? '86/100 • Strong Momentum' : recommendations.risk === 'Moderate' ? '68/100 • Stable Moderate' : '48/100 • Defensive Anchoring'}
                          </span>
                        </div>

                        <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                          {recommendations.risk === 'Aggressive' && (
                            <span>
                              <strong>Thematic Exposures:</strong> Financial Services (26%), Domestic Capital Goods & Infra (22%), Digital Services (16%).<br />
                              <strong>Strategic Insight:</strong> Sector weights are optimized for high beta capture. Small/Mid cap momentum remains robust. However, due to standard-deviation deviations above 3-year means, fresh lump sums should be phased via a 6-month STP rather than direct single-tranche allocation.
                            </span>
                          )}
                          {recommendations.risk === 'Moderate' && (
                            <span>
                              <strong>Thematic Exposures:</strong> Private Banking (20%), Consumption Staples (18%), High-yield Sovereign Debt (16%).<br />
                              <strong>Strategic Insight:</strong> Neutral position established. The hybrid component is strategically positioned to capture equity upside while the debt overlay hedges against near-term macro volatility. Rebalance threshold trigger set at a 7% asset drift.
                            </span>
                          )}
                          {recommendations.risk === 'Conservative' && (
                            <span>
                              <strong>Thematic Exposures:</strong> Triple-A Corporate Bonds (42%), Central Government G-Secs (38%), Liquid Reserves (20%).<br />
                              <strong>Strategic Insight:</strong> Asset layout prioritizes liquid yield curve optimization. Zero credit-risk duration posture. AI analysis projects a stable yield-to-maturity (YTM) of 6.82% with absolute capital preservation.
                            </span>
                          )}
                        </div>
                      </div>

                      <button 
                        className="fund-btn fund-btn-outline" 
                        style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                        onClick={() => {
                          setCampaignTemplate('sip_recovery');
                          setCampaignData({
                            clientName: recommendations.clientName,
                            fundName: recommendations.suggested[0]?.fund || 'Shriram Flexi Cap Fund',
                            note: `Based on your ${recommendations.risk} profile, we suggested: ${recommendations.suggested.map(s => `${s.allocation}% ${s.fund}`).join(', ')}.`,
                            customLink: 'https://shriramamc.in/mfd-portal/arn-78245'
                          });
                          navigateTo('campaigns');
                        }}
                      >
                        Create Personalized Marketing Message <ArrowRight style={{ width: '14px', height: '14px' }} />
                      </button>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '40px', color: 'var(--text-muted)' }}>
                      <Award style={{ width: '48px', height: '48px', color: 'var(--glass-border)', marginBottom: '16px' }} />
                      <p style={{ fontSize: '0.9rem', textAlign: 'center' }}>Complete the Risk Evaluator questionnaire on the left to display model Shriram AMC portfolio results here.</p>
                    </div>
                  )}
                </div>

              </div>
            </div>
          )}

          {/* ==================== 3. FUND RESEARCH PAGE ==================== */}
          {currentTab === 'funds' && (
            <div className="page-route">
              
              <div className="compare-container">
                <h3 className="card-title-main" style={{ marginBottom: '12px' }}>Fund Comparison Workspace</h3>
                <span className="card-subtitle-main" style={{ display: 'block', marginBottom: '20px' }}>Compare up to 3 Shriram funds side by side.</span>
                
                <div className="compare-selectors">
                  {[0, 1, 2].map((idx) => (
                    <select 
                      key={idx}
                      className="compare-dropdown" 
                      value={compareSelections[idx]} 
                      onChange={(e) => handleSelectCompare(idx, e.target.value)}
                    >
                      <option value="">Select Shriram Fund</option>
                      {DATA.funds.map((f) => (
                        <option value={f.id} key={f.id}>{f.name}</option>
                      ))}
                    </select>
                  ))}
                </div>

                {comparedFunds.length > 0 && (
                  <div className="compare-table-wrapper">
                    <table className="compare-table">
                      <thead>
                        <tr>
                          <th style={{ width: '25%' }}>Parameters</th>
                          <th style={{ width: '25%' }}>{comparedFunds[0] ? comparedFunds[0].name : 'Select Fund'}</th>
                          <th style={{ width: '25%' }}>{comparedFunds[1] ? comparedFunds[1].name : 'Select Fund'}</th>
                          <th style={{ width: '25%' }}>{comparedFunds[2] ? comparedFunds[2].name : 'Select Fund'}</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>Category</td>
                          <td>{comparedFunds[0]?.category}</td>
                          <td>{comparedFunds[1]?.category}</td>
                          <td>{comparedFunds[2]?.category}</td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>NAV</td>
                          <td>₹{comparedFunds[0]?.nav.toFixed(2)}</td>
                          <td>₹{comparedFunds[1]?.nav.toFixed(2)}</td>
                          <td>₹{comparedFunds[2]?.nav.toFixed(2)}</td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>AUM</td>
                          <td>{comparedFunds[0]?.aum}</td>
                          <td>{comparedFunds[1]?.aum}</td>
                          <td>{comparedFunds[2]?.aum}</td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>1Y Return</td>
                          <td style={{ color: 'var(--color-success)', fontWeight: 600 }}>+{comparedFunds[0]?.returns["1Y"]}%</td>
                          <td style={{ color: 'var(--color-success)', fontWeight: 600 }}>+{comparedFunds[1]?.returns["1Y"]}%</td>
                          <td style={{ color: 'var(--color-success)', fontWeight: 600 }}>+{comparedFunds[2]?.returns["1Y"]}%</td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>Expense Ratio</td>
                          <td>{comparedFunds[0]?.expenseRatio}%</td>
                          <td>{comparedFunds[1]?.expenseRatio}%</td>
                          <td>{comparedFunds[2]?.expenseRatio}%</td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>Risk-O-Meter</td>
                          <td>{comparedFunds[0]?.riskometer}</td>
                          <td>{comparedFunds[1]?.riskometer}</td>
                          <td>{comparedFunds[2]?.riskometer}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              <div className="card-title-bar">
                <div>
                  <h3 className="card-title-main">Shriram Mutual Fund Catalog</h3>
                </div>
                <div className="filter-tabs">
                  {['all', 'Equity', 'Debt', 'Hybrid', 'ELSS'].map((cat) => (
                    <div 
                      key={cat}
                      className={`filter-tab ${fundCatFilter === cat ? 'active' : ''}`}
                      onClick={() => setFundCatFilter(cat)}
                    >
                      {cat === 'all' ? 'All Funds' : cat}
                    </div>
                  ))}
                </div>
              </div>

              <div className="funds-grid">
                {filteredFunds.map((fund) => (
                  <div className="fund-card" key={fund.id} style={{ borderTop: `4px solid ${fund.color}` }}>
                    <div className="fund-card-header">
                      <div className="fund-cat-box">
                        <span className="fund-cat">{fund.category}</span>
                        <span className="fund-subcat">{fund.subCategory}</span>
                      </div>
                      <div className="fund-rating">{'★'.repeat(fund.starRating)}</div>
                    </div>
                    <h4 className="fund-name">{fund.name}</h4>
                    
                    <div className="fund-stats">
                      <div className="fund-stat-item">
                        <span className="fund-stat-label">NAV</span>
                        <span className="fund-stat-val">₹{fund.nav.toFixed(2)}</span>
                      </div>
                      <div className="fund-stat-item">
                        <span className="fund-stat-label">Expense Ratio</span>
                        <span className="fund-stat-val">{fund.expenseRatio}%</span>
                      </div>
                      <div className="fund-stat-item">
                        <span className="fund-stat-label">Total AUM</span>
                        <span className="fund-stat-val">{fund.aum}</span>
                      </div>
                      <div className="fund-stat-item">
                        <span className="fund-stat-label">Risk-O-Meter</span>
                        <span className="fund-stat-val" style={{ color: 'var(--color-danger)' }}>{fund.riskometer}</span>
                      </div>
                    </div>

                    <div className="fund-returns-brief">
                      <div className="fund-return-box">
                        <span className="fund-return-lbl">1Y Return</span>
                        <span className="fund-return-val">+{fund.returns["1Y"]}%</span>
                      </div>
                      <div className="fund-return-box">
                        <span className="fund-return-lbl">3Y Return</span>
                        <span className="fund-return-val">+{fund.returns["3Y"]}%</span>
                      </div>
                      <div className="fund-return-box">
                        <span className="fund-return-lbl">5Y Return</span>
                        <span className="fund-return-val">+{fund.returns["5Y"]}%</span>
                      </div>
                    </div>

                    <div className="fund-card-footer">
                      <a href="https://www.shriramamc.in/" target="_blank" className="fund-btn fund-btn-outline" style={{ textDecoration: 'none' }}>Factsheet</a>
                      <button className="fund-btn fund-btn-primary" onClick={() => quickAddToCompare(fund.id)}>Compare</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================== FEATURE 3: AI CHATBOT (TEXT & AUDIO) ==================== */}
          {currentTab === 'chatbot' && (
            <div className="page-route">
              <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', height: '65vh', maxHeight: '550px', padding: '0' }}>
                
                {/* Chat Panel Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', borderBottom: '1px solid var(--glass-border)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--color-success)' }}></div>
                    <span style={{ fontWeight: 600 }}>Shriram MFD AI Strategy Room</span>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--accent-gold)' }}>Ask about recovery, tax saving or commissions!</div>
                </div>

                {/* Chat Messages Log */}
                <div style={{ flexGrow: 1, padding: '24px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {chatMessages.map((msg, i) => (
                    <div 
                      key={i} 
                      style={{ 
                        alignSelf: msg.sender === 'bot' ? 'flex-start' : 'flex-end',
                        maxWidth: '70%',
                        backgroundColor: msg.sender === 'bot' ? 'var(--bg-tertiary)' : 'var(--accent-gold-glow)',
                        border: msg.sender === 'bot' ? '1px solid var(--glass-border)' : '1px solid rgba(255,180,0,0.2)',
                        padding: '12px 16px',
                        borderRadius: '12px',
                        fontSize: '0.85rem',
                        lineHeight: '1.4',
                        whiteSpace: 'pre-line'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', marginBottom: '4px', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        <span style={{ fontWeight: 600, color: msg.sender === 'bot' ? 'var(--accent-gold)' : 'var(--text-primary)' }}>
                          {msg.sender === 'bot' ? 'AI STRATEGIST' : 'MFD DISTRIBUTOR (YOU)'}
                        </span>
                        <span>{msg.time}</span>
                      </div>
                      <div style={{ color: 'var(--text-primary)' }}>{msg.text}</div>
                    </div>
                  ))}
                </div>

                {/* Recording Waveform Mockup */}
                {isRecording && (
                  <div style={{ backgroundColor: 'rgba(255, 71, 87, 0.1)', borderTop: '1px solid rgba(255, 71, 87, 0.2)', padding: '12px 24px', display: 'flex', alignItems: 'center', justifySpace: 'space-between', gap: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span className="badge badge-danger">REC</span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--color-danger)', fontWeight: 600 }}>0:0{recordingTimer}</span>
                    </div>
                    <div style={{ flexGrow: 1, height: '20px', display: 'flex', alignItems: 'center', gap: '3px' }}>
                      {[...Array(24)].map((_, i) => (
                        <div 
                          key={i} 
                          style={{ 
                            flexGrow: 1, 
                            height: `${Math.sin(i * 0.5 + recordingTimer) * 12 + 14}px`, 
                            backgroundColor: 'var(--color-danger)', 
                            borderRadius: '2px',
                            transition: 'height 0.15s ease'
                          }}
                        ></div>
                      ))}
                    </div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Listening strategic query...</span>
                  </div>
                )}

                {/* Input Bar Form */}
                <div style={{ padding: '16px 24px', borderTop: '1px solid var(--glass-border)', display: 'flex', gap: '12px', backgroundColor: 'var(--bg-secondary)' }}>
                  <button 
                    className={`fund-btn ${isRecording ? 'fund-btn-primary' : 'fund-btn-outline'}`}
                    style={{ 
                      maxWidth: '50px', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      backgroundColor: isRecording ? 'var(--color-danger)' : '',
                      color: isRecording ? '#fff' : ''
                    }}
                    onClick={toggleRecording}
                    title="Toggle audio recording strategy query"
                  >
                    <Mic style={{ width: '18px', height: '18px' }} />
                  </button>
                  
                  <input 
                    type="text"
                    className="search-input"
                    style={{ paddingLeft: '16px' }}
                    placeholder="Ask about model mixes, SIP renewals, tax harvesting guides..."
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  />
                  
                  <button 
                    className="fund-btn fund-btn-primary" 
                    style={{ maxWidth: '50px', display: 'flex', alignItems: 'center', justify: 'center' }}
                    onClick={() => handleSendMessage()}
                  >
                    <Send style={{ width: '18px', height: '18px' }} />
                  </button>
                </div>

              </div>

              {/* Action Suggestion quick buttons */}
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '16px' }}>
                <button className="fund-btn fund-btn-outline" style={{ padding: '8px 14px', fontSize: '0.75rem' }} onClick={() => handleSendMessage("How do I recover lapsed SIPs?")}>
                  💡 Lapsed SIP Recovery Script
                </button>
                <button className="fund-btn fund-btn-outline" style={{ padding: '8px 14px', fontSize: '0.75rem' }} onClick={() => handleSendMessage("Explain tax loss harvesting portfolio setup")}>
                  📈 Tax Loss Harvesting Guide
                </button>
                <button className="fund-btn fund-btn-outline" style={{ padding: '8px 14px', fontSize: '0.75rem' }} onClick={() => handleSendMessage("Suggest an aggressive 7+ year horizon mix")}>
                  🔥 Aggressive Model Portfolio
                </button>
              </div>
            </div>
          )}

          {/* ==================== RESOURCES HUB PAGE ==================== */}
          {currentTab === 'resources' && (
            <div className="page-route">
              <div className="resources-grid">
                <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '8px', color: 'var(--text-primary)', fontWeight: 700 }}>Forms & Mandates Library</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {['KYC Update Form', 'Common Transaction Form', 'SIP Mandate Form', 'Nomination Form', 'Change of Bank Form'].map((form, idx) => (
                      <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', border: '1px solid var(--glass-border)', borderRadius: '8px', background: 'var(--bg-secondary)' }}>
                        <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: 500 }}>{form}</span>
                        <button className="fund-btn fund-btn-outline" style={{ padding: '6px 12px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px' }} onClick={() => {
                          setDownloadedForm(form);
                          setTimeout(() => setDownloadedForm(null), 2000);
                        }}>
                          {downloadedForm === form ? <CheckCircle style={{ width: '14px', height: '14px', color: 'var(--color-success)' }} /> : <FileText style={{ width: '14px', height: '14px' }} />}
                          {downloadedForm === form ? 'Downloaded' : 'Download'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '8px', color: 'var(--text-primary)', fontWeight: 700 }}>AMC & CAMS Locator</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Find your nearest Shriram AMC branch or CAMS service centre.</p>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input type="text" className="form-input" placeholder="Enter PIN code or City" value={locatorSearch} onChange={(e) => setLocatorSearch(e.target.value)} />
                    <button className="action-btn" onClick={() => setLocatorResults([
                      { name: 'Shriram AMC Branch - Andheri East', address: 'B-Wing, 101, Acme Plaza, Andheri Kurla Road', distance: '1.2 km' },
                      { name: 'CAMS Service Center - Borivali', address: 'Hirji Heritage, 4th Floor, Off SV Road', distance: '4.5 km' }
                    ])}>Search</button>
                  </div>
                  {locatorResults ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
                       {locatorResults.map((res, i) => (
                         <div key={i} style={{ padding: '12px', border: '1px solid var(--glass-border)', borderRadius: '8px', background: 'var(--bg-secondary)' }}>
                           <h4 style={{ fontSize: '0.9rem', marginBottom: '4px' }}>{res.name}</h4>
                           <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{res.address}</p>
                           <span style={{ fontSize: '0.75rem', color: 'var(--color-success)', fontWeight: 600, marginTop: '6px', display: 'block' }}>{res.distance} away</span>
                         </div>
                       ))}
                    </div>
                  ) : (
                    <div style={{ padding: '24px', textAlign: 'center', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', border: '1px dashed var(--glass-border)', marginTop: '8px' }}>
                      <MapPin style={{ width: '24px', height: '24px', color: 'var(--text-muted)', margin: '0 auto 8px' }} />
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Enter a location above to find branches</p>
                    </div>
                  )}
                </div>

                {/* === NEW SUPPORT & ENGAGEMENT MODULE === */}
                <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '8px', color: 'var(--text-primary)', fontWeight: 700 }}>Connect & Support</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Quick access to relationship management and service requests.</p>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ padding: '16px', background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)', borderRadius: '8px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <span style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}><Users style={{ width: '16px', height: '16px', color: 'var(--accent-gold)' }} /> Relationship Manager</span>
                        <button className="fund-btn fund-btn-outline" style={{ padding: '4px 12px', fontSize: '0.75rem' }} onClick={() => {
                          setGenericStatus({...genericStatus, rm: 'success'});
                          setTimeout(() => setGenericStatus(prev => ({...prev, rm: null})), 3000);
                        }}>
                          {genericStatus.rm ? 'Notified!' : 'Contact'}
                        </button>
                      </div>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Amit Sharma (+91 98765 43210)</p>
                      {genericStatus.rm && <p style={{ fontSize: '0.75rem', color: 'var(--color-success)', marginTop: '4px' }}>Notification sent to RM.</p>}
                    </div>

                    <div style={{ padding: '16px', background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)', borderRadius: '8px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <span style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}><Info style={{ width: '16px', height: '16px', color: 'var(--color-info)' }} /> IT & Portal Support</span>
                        <button className="fund-btn fund-btn-outline" style={{ padding: '4px 12px', fontSize: '0.75rem' }} onClick={() => {
                          setGenericStatus({...genericStatus, support: 'success'});
                          setTimeout(() => setGenericStatus(prev => ({...prev, support: null})), 3000);
                        }}>
                          {genericStatus.support ? 'Ticket Raised' : 'Raise Ticket'}
                        </button>
                      </div>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Get technical assistance for the portal.</p>
                      {genericStatus.support && <p style={{ fontSize: '0.75rem', color: 'var(--color-success)', marginTop: '4px' }}>Ticket #49281 created.</p>}
                    </div>

                    <div style={{ padding: '16px', background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)', borderRadius: '8px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <span style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}><Map style={{ width: '16px', height: '16px', color: 'var(--color-success)' }} /> Request for IAP</span>
                        <button className="fund-btn fund-btn-outline" style={{ padding: '4px 12px', fontSize: '0.75rem' }} onClick={() => {
                          setGenericStatus({...genericStatus, iap: 'success'});
                          setTimeout(() => setGenericStatus(prev => ({...prev, iap: null})), 3000);
                        }}>
                          {genericStatus.iap ? 'Requested' : 'Request'}
                        </button>
                      </div>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Schedule an Investor Awareness Program.</p>
                      {genericStatus.iap && <p style={{ fontSize: '0.75rem', color: 'var(--color-success)', marginTop: '4px' }}>IAP request submitted to regional team.</p>}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* ==================== FUND MANAGER DESK PAGE ==================== */}
          {currentTab === 'fm_desk' && (
            <div className="page-route">
              <div className="fm-grid">
                <div className="glass-card">
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', color: 'var(--text-primary)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <BarChart2 style={{ width: '18px', height: '18px', color: 'var(--accent-gold)' }} />
                    Latest Market Commentary
                  </h3>
                  <div style={{ width: '100%', height: '280px', backgroundColor: '#000', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px', position: 'relative', overflow: 'hidden' }}>
                    {/* Mock Video Placeholder */}
                    <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url("https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=2070&auto=format&fit=crop")', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.6 }} />
                    <button style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: 'var(--accent-gold)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 10 }}>
                      <div style={{ width: 0, height: 0, borderTop: '10px solid transparent', borderBottom: '10px solid transparent', borderLeft: '16px solid white', marginLeft: '6px' }} />
                    </button>
                  </div>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>Navigating the Election Cycle Volatility</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Shriram AMC Equity Desk | May 2026</p>
                  
                  <div style={{ marginTop: '24px', borderTop: '1px solid var(--glass-border)', paddingTop: '16px' }}>
                    <h4 style={{ fontSize: '1rem', marginBottom: '12px' }}>Ask the Fund Manager</h4>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <input type="text" aria-label="Question input" className="form-input" style={{ borderColor: qaError ? 'var(--color-danger)' : undefined }} placeholder="Type your question about portfolio strategy..." value={qaInput} onChange={e => { setQaInput(e.target.value); setQaError(false); }} />
                      <button className="action-btn" onClick={() => {
                         if (!qaInput.trim()) {
                           setQaError(true);
                           return;
                         }
                         setQaStatus('success');
                         setQaInput('');
                         setQaError(false);
                         setTimeout(() => setQaStatus(''), 4000);
                      }}>Submit Q&A</button>
                    </div>
                    {qaError && <span style={{ fontSize: '0.75rem', color: 'var(--color-danger)', marginTop: '4px', display: 'block' }}>Please enter a question before submitting.</span>}
                    {qaStatus === 'success' && (
                      <p style={{ fontSize: '0.8rem', color: 'var(--color-success)', marginTop: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}><CheckCircle style={{ width: '14px', height: '14px' }} /> Question submitted! We'll address it in the next update.</p>
                    )}
                  </div>

                  {/* === NAV & UPDATES SUBSCRIPTION === */}
                  <div style={{ marginTop: '24px', borderTop: '1px solid var(--glass-border)', paddingTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h4 style={{ fontSize: '1rem', marginBottom: '4px' }}>Subscribe to Updates</h4>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Get notified when new NAVs and FM insights are published.</p>
                    </div>
                    <button className={`fund-btn ${genericStatus.subscribe ? 'fund-btn-primary' : 'fund-btn-outline'}`} style={{ padding: '8px 16px', fontSize: '0.8rem' }} onClick={() => {
                      setGenericStatus({...genericStatus, subscribe: !genericStatus.subscribe});
                    }}>
                      {genericStatus.subscribe ? 'Subscribed' : 'Subscribe'}
                    </button>
                  </div>
                </div>

                <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '8px', color: 'var(--text-primary)', fontWeight: 700 }}>Monthly Factsheets</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {['Shriram Flexi Cap Fund', 'Shriram Balanced Advantage', 'Shriram Liquid Fund', 'Shriram Overnight Fund'].map((fund, idx) => (
                      <div key={idx} style={{ padding: '12px', border: '1px solid var(--glass-border)', borderRadius: '8px', background: 'var(--bg-secondary)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{fund}</span>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', background: 'var(--bg-tertiary)', padding: '2px 6px', borderRadius: '4px' }}>Apr 2026</span>
                          <span style={{ fontSize: '0.75rem', color: viewedPdf === fund ? 'var(--color-success)' : 'var(--accent-gold)', background: viewedPdf === fund ? 'rgba(0,200,150,0.1)' : 'rgba(212,175,55,0.1)', padding: '2px 6px', borderRadius: '4px', cursor: 'pointer' }} onClick={() => {
                             setViewedPdf(fund);
                             setTimeout(() => setViewedPdf(null), 3000);
                          }}>{viewedPdf === fund ? 'Opened in New Tab' : 'View PDF'}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================== MARKETING CENTRAL PAGE ==================== */}
          {currentTab === 'marketing_central' && (
            <div className="page-route">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '30px' }}>
                <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '8px', color: 'var(--text-primary)', fontWeight: 700 }}>Co-branding Enablement</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Configure your details to generate personalized marketing banners.</p>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div>
                      <label htmlFor="cobrand-name" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Distributor Name / ARN</label>
                      <input id="cobrand-name" type="text" className="form-input" value={coBrandName} onChange={e => setCoBrandName(e.target.value)} placeholder="e.g. Rajesh Kumar | ARN-78245" />
                    </div>
                    <div>
                      <label htmlFor="cobrand-phone" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Contact Number</label>
                      <input id="cobrand-phone" type="text" className="form-input" value={coBrandPhone} onChange={e => setCoBrandPhone(e.target.value)} placeholder="e.g. +91 98765 43210" />
                    </div>
                    <div>
                      <label htmlFor="cobrand-theme" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Select Banner Theme</label>
                      <select id="cobrand-theme" className="form-select" value={selectedBanner} onChange={e => setSelectedBanner(e.target.value)}>
                        <option value="tax_season">Tax Saving Season (ELSS)</option>
                        <option value="market_volatility">Market Volatility (Balanced Advantage)</option>
                        <option value="sip_power">Power of SIP (Flexi Cap)</option>
                      </select>
                    </div>                    {/* Live Dynamic Preview Container */}
                    <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Live Co-Branded Preview:</span>
                      <div 
                        onClick={() => setShowFullPreview(true)}
                        style={{ 
                          width: '100%', 
                          aspectRatio: '1 / 1', 
                          backgroundColor: '#e2e8f0', 
                          borderRadius: '12px', 
                          display: 'flex', 
                          flexDirection: 'column', 
                          alignItems: 'center', 
                          justifyContent: 'center', 
                          color: '#64748b', 
                          backgroundImage: `url(${
                            selectedBanner === 'tax_season' ? '/tax_season.png' :
                            selectedBanner === 'market_volatility' ? '/market_volatility.png' :
                            '/sip_power.png'
                          })`, 
                          backgroundSize: '100% 100%', 
                          backgroundPosition: 'center', 
                          position: 'relative',
                          boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                          border: '1px solid var(--glass-border)',
                          overflow: 'hidden',
                          cursor: 'pointer'
                        }}
                      >
                         <div style={{ 
                           position: 'absolute', 
                           top: '12px', 
                           right: '12px', 
                           backgroundColor: 'rgba(15, 23, 42, 0.75)', 
                           backdropFilter: 'blur(4px)', 
                           color: 'white', 
                           padding: '4px 8px', 
                           borderRadius: '20px', 
                           fontSize: '0.65rem', 
                           fontWeight: 600, 
                           display: 'flex', 
                           alignItems: 'center', 
                           gap: '4px',
                           border: '1px solid rgba(255,255,255,0.1)'
                         }}>
                           <Search style={{ width: '10px', height: '10px' }} /> Click to Zoom
                         </div>
                         <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(15, 23, 42, 0.85)', backdropFilter: 'blur(4px)', color: 'white', padding: '10px 16px', fontSize: '0.8rem', display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                           <span style={{ fontWeight: 600 }}>{coBrandName || 'Rajesh Kumar | ARN-78245'}</span>
                           <span style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>{coBrandPhone || '+91 98765 43210'}</span>
                         </div>
                      </div>
                    </div>
                    <button className="fund-btn fund-btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '12px', display: 'flex', alignItems: 'center', gap: '8px' }} onClick={() => {
                      setIsGeneratingPoster(true);
                      setTimeout(() => {
                        setIsGeneratingPoster(false);
                        const a = document.createElement('a');
                        a.href = selectedBanner === 'tax_season' ? '/tax_season.png' :
                                 selectedBanner === 'market_volatility' ? '/market_volatility.png' :
                                 '/sip_power.png';
                        a.download = `shriram-${selectedBanner}-cobranded.png`;
                        document.body.appendChild(a);
                        a.click();
                        document.body.removeChild(a);
                        setGenericStatus(prev => ({...prev, posterDownload: 'success'}));
                        setTimeout(() => setGenericStatus(prev => ({...prev, posterDownload: null})), 3000);
                      }, 1000);
                    }}>
                      <Sparkles style={{ width: '16px', height: '16px' }} />
                      {isGeneratingPoster ? 'Compiling co-brand assets...' : 'Download High-Res Co-branded Banner'}
                    </button>
                    {genericStatus.posterDownload && (
                      <p style={{ fontSize: '0.8rem', color: 'var(--color-success)', textAlign: 'center', marginTop: '4px' }}>
                        ✓ Co-branded banner downloaded successfully! Ready to share.
                      </p>
                    )}
                  </div>
                </div>

                <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '8px', color: 'var(--text-primary)', fontWeight: 700 }}>Social Media Captions</h3>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Ready-to-post captions for your audience.</p>
                    <select className="form-select" style={{ width: '120px', padding: '4px 8px' }} value={socialLanguage} onChange={e => setSocialLanguage(e.target.value)}>
                      <option value="English">English</option>
                      <option value="Hindi">Hindi</option>
                      <option value="Tamil">Tamil</option>
                    </select>
                  </div>
                  
                  <div style={{ padding: '16px', backgroundColor: 'var(--bg-secondary)', borderRadius: '8px', border: '1px solid var(--glass-border)', fontSize: '0.9rem', lineHeight: '1.5', minHeight: '120px', display: 'flex', alignItems: 'center' }}>
                    <span style={{ width: '100%' }}>
                      {(() => {
                        if (selectedBanner === 'tax_season') {
                          if (socialLanguage === 'English') return "⏳ Don't wait until March to save tax! Invest in Shriram ELSS Tax Saver Fund today and enjoy wealth creation along with tax benefits up to ₹46,800 under Sec 80C. 📈 Contact me to start your SIP! #TaxSaving #MutualFunds #ShriramAMC";
                          if (socialLanguage === 'Hindi') return "⏳ टैक्स बचाने के लिए मार्च का इंतज़ार न करें! आज ही श्रीराम ईएलएसएस टैक्स सेवर फंड में निवेश करें और धारा 80C के तहत ₹46,800 तक की टैक्स छूट के साथ संपत्ति बनाएँ। 📈 अपना SIP शुरू करने के लिए मुझे संपर्क करें! #TaxSaving #ShriramAMC";
                          if (socialLanguage === 'Tamil') return "⏳ வரி சேமிக்க மார்ச் வரை காத்திருக்க வேண்டாம்! ஸ்ரீராம் இஎல்எஸ்எஸ் (ELSS) டாக்ஸ் சேவர் ஃபண்டில் இன்றே முதலீடு செய்யுங்கள். 80C-ன் கீழ் ₹46,800 வரை வரி சேமிப்புடன் செல்வத்தையும் உருவாக்குங்கள். 📈 SIP தொடங்க என்னை தொடர்பு கொள்ளவும்! #TaxSaving";
                        } else if (selectedBanner === 'market_volatility') {
                          if (socialLanguage === 'English') return "📉 Market volatility keeping you worried? Shriram Balanced Advantage Fund balances asset allocation automatically between equity and debt for smoother wealth creation. 🛡️ Contact me to invest! #BalancedAdvantage #WealthCare #ShriramAMC";
                          if (socialLanguage === 'Hindi') return "📉 बाजार के उतार-चढ़ाव से परेशान? श्रीराम बैलेंस्ड एडवांटेज फंड इक्विटी और डेट के बीच एसेट एलोकेशन को स्वचालित रूप से संतुलित करता है। 🛡️ निवेश के लिए संपर्क करें! #BalancedAdvantage #ShriramAMC";
                          if (socialLanguage === 'Tamil') return "📉 சந்தையின் ஏற்ற இறக்கங்கள் உங்களை கவலைப்பட வைக்கிறதா? ஸ்ரீராம் பேலன்ஸ்டு அட்வாண்டேஜ் ஃபண்ட் ஈக்விட்டி மற்றும் டெப்ட் இடையே தானாகவே முதலீட்டை சமநிலைப்படுத்துகிறது. 🛡️ முதலீடு செய்ய என்னை தொடர்பு கொள்ளவும்! #BalancedAdvantage";
                        } else if (selectedBanner === 'sip_power') {
                          if (socialLanguage === 'English') return "🚀 Ready to compound your wealth? Start a SIP in Shriram Flexi Cap Fund to dynamically invest across large, mid, and small-cap opportunities. 💰 Build long-term wealth consistently! #FlexiCap #SIPPower #ShriramAMC";
                          if (socialLanguage === 'Hindi') return "🚀 अपनी संपत्ति को बढ़ाने के लिए तैयार हैं? लार्ज, मिड और स्मॉल-कैप अवसरों में सक्रिय निवेश के लिए श्रीराम फ्लेक्सी कैप फंड में एक SIP शुरू करें। 💰 लगातार दीर्घकालिक संपत्ति बनाएं! #FlexiCap #SIPPower #ShriramAMC";
                          if (socialLanguage === 'Tamil') return "🚀 உங்கள் செல்வத்தைப் பெருக்கத் தயாரா? ஸ்ரீராம் பிளெக்சி கேப் ஃபண்டில் SIP-ஐத் தொடங்கி லார்ஜ், மிட் மற்றும் ஸ்மால்-கேப் வாய்ப்புகளில் முதலீடு செய்யுங்கள். 💰 நீண்ட கால செல்வத்தை உருவாக்குங்கள்! #FlexiCap #SIP";
                        }
                        return "Save and grow your wealth with Shriram AMC's curated mutual fund offerings! Contact me to invest.";
                      })()}
                    </span>
                  </div>
                  
                  <button className="fund-btn fund-btn-outline" style={{ display: 'flex', justifyContent: 'center', gap: '8px', flex: 'none' }} onClick={() => {
                    const text = (() => {
                      if (selectedBanner === 'tax_season') {
                        if (socialLanguage === 'English') return "⏳ Don't wait until March to save tax! Invest in Shriram ELSS Tax Saver Fund today and enjoy wealth creation along with tax benefits up to ₹46,800 under Sec 80C. 📈 Contact me to start your SIP! #TaxSaving #MutualFunds #ShriramAMC";
                        if (socialLanguage === 'Hindi') return "⏳ टैक्स बचाने के लिए मार्च का इंतज़ार न करें! आज ही श्रीराम ईएलएसएस टैक्स सेवर फंड में निवेश करें और धारा 80C के तहत ₹46,800 तक की टैक्स छूट के साथ संपत्ति बनाएँ। 📈 अपना SIP शुरू करने के लिए मुझे संपर्क करें! #TaxSaving #ShriramAMC";
                        if (socialLanguage === 'Tamil') return "⏳ வரி சேமிக்க மார்ச் வரை காத்திருக்க வேண்டாம்! ஸ்ரீராம் இஎல்எஸ்எஸ் (ELSS) டாக்ஸ் சேவர் ஃபண்டில் இன்றே முதலீடு செய்யுங்கள். 80C-ன் கீழ் ₹46,800 வரை வரி சேமிப்புடன் செல்வத்தையும் உருவாக்குங்கள். 📈 SIP தொடங்க என்னை தொடர்பு கொள்ளவும்! #TaxSaving";
                      } else if (selectedBanner === 'market_volatility') {
                        if (socialLanguage === 'English') return "📉 Market volatility keeping you worried? Shriram Balanced Advantage Fund balances asset allocation automatically between equity and debt for smoother wealth creation. 🛡️ Contact me to invest! #BalancedAdvantage #WealthCare #ShriramAMC";
                        if (socialLanguage === 'Hindi') return "📉 बाजार के उतार-चढ़ाव से परेशान? श्रीराम बैलेंस्ड एडवांटेज फंड इक्विटी और डेट के बीच एसेट एलोकेशन को स्वचालित रूप से संतुलित करता है। 🛡️ निवेश के लिए संपर्क करें! #BalancedAdvantage #ShriramAMC";
                        if (socialLanguage === 'Tamil') return "📉 சந்தையின் ஏற்ற இறக்கங்கள் உங்களை கவலைப்பட வைக்கிறதா? ஸ்ரீராம் பேலன்ஸ்டு அட்வாண்டேஜ் ஃபண்ட் ஈக்விட்டி மற்றும் டெப்ட் இடையே தானாகவே முதலீட்டை சமநிலைப்படுத்துகிறது. 🛡️ முதலீடு செய்ய என்னை தொடர்பு கொள்ளவும்! #BalancedAdvantage";
                      } else if (selectedBanner === 'sip_power') {
                        if (socialLanguage === 'English') return "🚀 Ready to compound your wealth? Start a SIP in Shriram Flexi Cap Fund to dynamically invest across large, mid, and small-cap opportunities. 💰 Build long-term wealth consistently! #FlexiCap #SIPPower #ShriramAMC";
                        if (socialLanguage === 'Hindi') return "🚀 अपनी संपत्ति को बढ़ाने के लिए तैयार हैं? लार्ज, मिड और स्मॉल-कैप अवसरों में सक्रिय निवेश के लिए श्रीराम फ्लेक्सी कैप फंड में एक SIP शुरू करें। 💰 लगातार दीर्घकालिक संपत्ति बनाएं! #FlexiCap #SIPPower #ShriramAMC";
                        if (socialLanguage === 'Tamil') return "🚀 உங்கள் செல்வத்தைப் பெருக்கத் தயாரா? ஸ்ரீராம் பிளெக்சி கேப் ஃபண்டில் SIP-ஐத் தொடங்கி லார்ஜ், மிட் மற்றும் ஸ்மால்-கேப் வாய்ப்புகளில் முதலீடு செய்யுங்கள். 💰 நீண்ட கால செல்வத்தை உருவாக்குங்கள்! #FlexiCap #SIP";
                      }
                      return "Save and grow your wealth with Shriram AMC's curated mutual fund offerings! Contact me to invest.";
                    })();
                    navigator.clipboard.writeText(text); 
                    setCaptionCopiedStatus(true);
                    setTimeout(() => setCaptionCopiedStatus(false), 2000);
                  }}>
                    {captionCopiedStatus ? <CheckCircle style={{ width: '16px', height: '16px', color: 'var(--color-success)' }} /> : <Copy style={{ width: '16px', height: '16px' }} />}
                    {captionCopiedStatus ? 'Copied!' : 'Copy Caption'}
                  </button>

                  {/* Social Share Feed Preview Widget */}
                  <div style={{ 
                    marginTop: '16px', 
                    borderTop: '1px solid var(--glass-border)', 
                    paddingTop: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px'
                  }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Social Share Feed Preview:</span>
                    
                    <div style={{
                      backgroundColor: 'var(--bg-secondary)',
                      border: '1px solid var(--glass-border)',
                      borderRadius: '12px',
                      padding: '16px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '12px',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.02)'
                    }}>
                      {/* Social Header */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div className="avatar" style={{ width: '36px', height: '36px', fontSize: '0.85rem' }}>RK</div>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                          <span style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                            {coBrandName || 'Rajesh Kumar'} 
                            <span style={{ display: 'inline-block', width: '12px', height: '12px', borderRadius: '50%', backgroundColor: 'var(--color-success)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '8px', fontWeight: 'bold' }}>✓</span>
                          </span>
                          <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Mutual Fund Distributor • Just now</span>
                        </div>
                      </div>

                      {/* Social Body Text */}
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-primary)', margin: 0, lineHeight: '1.4' }}>
                        {(() => {
                          if (selectedBanner === 'tax_season') {
                            if (socialLanguage === 'English') return "⏳ Don't wait until March to save tax! Invest in Shriram ELSS Tax Saver Fund today and enjoy wealth creation along with tax benefits up to ₹46,800 under Sec 80C. 📈 Contact me to start your SIP! #TaxSaving #MutualFunds #ShriramAMC";
                            if (socialLanguage === 'Hindi') return "⏳ टैक्स बचाने के लिए मार्च का इंतज़ार न करें! आज ही श्रीराम ईएलएसएस टैक्स सेवर फंड में निवेश करें और धारा 80C के तहत ₹46,800 तक की टैक्स छूट के साथ संपत्ति बनाएँ। 📈 अपना SIP शुरू करने के लिए मुझे संपर्क करें! #TaxSaving #ShriramAMC";
                            if (socialLanguage === 'Tamil') return "⏳ வரி சேமிக்க மார்ச் வரை காத்திருக்க வேண்டாம்! ஸ்ரீராம் இஎல்எஸ்எஸ் (ELSS) டாக்ஸ் சேவர் ஃபண்டில் இன்றே முதலீடு செய்யுங்கள். 80C-ன் கீழ் ₹46,800 வரை வரி சேமிப்புடன் செல்வத்தையும் உருவாக்குங்கள். 📈 SIP தொடங்க என்னை தொடர்பு கொள்ளவும்! #TaxSaving";
                          } else if (selectedBanner === 'market_volatility') {
                            if (socialLanguage === 'English') return "📉 Market volatility keeping you worried? Shriram Balanced Advantage Fund balances asset allocation automatically between equity and debt for smoother wealth creation. 🛡️ Contact me to invest! #BalancedAdvantage #WealthCare #ShriramAMC";
                            if (socialLanguage === 'Hindi') return "📉 बाजार के उतार-चढ़ाव से परेशान? श्रीराम बैलेंस्ड एडवांटेज फंड इक्विटी और डेट के बीच एसेट एलोकेशन को स्वचालित रूप से संतुलित करता है। 🛡️ निवेश के लिए संपर्क करें! #BalancedAdvantage #ShriramAMC";
                            if (socialLanguage === 'Tamil') return "📉 சந்தையின் ஏற்ற இறக்கங்கள் உங்களை கவலைப்பட வைக்கிறதா? ஸ்ரீராம் பேலன்ஸ்டு அட்வாண்டேஜ் ஃபண்ட் ஈக்விட்டி மற்றும் டெப்ட் இடையே தானாகவே முதலீட்டை சமநிலைப்படுத்துகிறது. 🛡️ முதலீடு செய்ய என்னை தொடர்பு கொள்ளவும்! #BalancedAdvantage";
                          } else if (selectedBanner === 'sip_power') {
                            if (socialLanguage === 'English') return "🚀 Ready to compound your wealth? Start a SIP in Shriram Flexi Cap Fund to dynamically invest across large, mid, and small-cap opportunities. 💰 Build long-term wealth consistently! #FlexiCap #SIPPower #ShriramAMC";
                            if (socialLanguage === 'Hindi') return "🚀 अपनी संपत्ति को बढ़ाने के लिए तैयार हैं? लार्ज, मिड और स्मॉल-कैप अवसरों में सक्रिय निवेश के लिए श्रीराम फ्लेक्सी कैप फंड में एक SIP शुरू करें। 💰 लगातार दीर्घकालिक संपत्ति बनाएं! #FlexiCap #SIPPower #ShriramAMC";
                            if (socialLanguage === 'Tamil') return "🚀 உங்கள் செல்வத்தைப் பெருக்கத் தயாரா? ஸ்ரீராம் பிளெக்சி கேப் ஃபண்டில் SIP-ஐத் தொடங்கி லார்ஜ், மிட் மற்றும் ஸ்மால்-கேப் வாய்ப்புகளில் முதலீடு செய்யுங்கள். 💰 நீண்ட கால செல்வத்தை உருவாக்குங்கள்! #FlexiCap #SIP";
                          }
                          return "Save and grow your wealth with Shriram AMC's curated mutual fund offerings! Contact me to invest.";
                        })()}
                      </p>

                      {/* Mock Shared Post Image */}
                      <div style={{
                        width: '100%',
                        aspectRatio: '1 / 1',
                        borderRadius: '8px',
                        border: '1px solid var(--glass-border)',
                        backgroundImage: `url(${
                          selectedBanner === 'tax_season' ? '/tax_season.png' :
                          selectedBanner === 'market_volatility' ? '/market_volatility.png' :
                          '/sip_power.png'
                        })`,
                        backgroundSize: '100% 100%',
                        backgroundPosition: 'center',
                        position: 'relative',
                        overflow: 'hidden'
                      }}>
                         {/* Dynamic advisor watermark inside the post */}
                         <div style={{ 
                           position: 'absolute', 
                           bottom: 0, 
                           left: 0, 
                           right: 0, 
                           backgroundColor: 'rgba(15, 23, 42, 0.85)', 
                           backdropFilter: 'blur(4px)', 
                           color: 'white', 
                           padding: '6px 12px', 
                           fontSize: '0.65rem', 
                           display: 'flex', 
                           justifyContent: 'space-between',
                           borderTop: '1px solid rgba(255,255,255,0.1)'
                         }}>
                           <span style={{ fontWeight: 600 }}>{coBrandName || 'Rajesh Kumar | ARN-78245'}</span>
                           <span style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>{coBrandPhone || '+91 98765 43210'}</span>
                         </div>
                      </div>

                      {/* Mock Social Interactions */}
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        borderTop: '1px solid var(--glass-border)',
                        paddingTop: '10px',
                        fontSize: '0.75rem',
                        color: 'var(--text-secondary)'
                      }}>
                        <span style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>👍 Like</span>
                        <span style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>💬 Comment</span>
                        <span style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>↪ Share</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* === GAMIFICATION & QUIZZES === */}
                <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px', gridColumn: '1 / -1' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h3 style={{ fontSize: '1.2rem', marginBottom: '4px', color: 'var(--text-primary)', fontWeight: 700 }}>Knowledge & Engagement Quizzes</h3>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Test your knowledge or engage your investors with interactive gamified quizzes.</p>
                    </div>
                    <Target style={{ width: '24px', height: '24px', color: 'var(--accent-gold)' }} />
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '8px' }}>
                    
                    <div style={{ padding: '20px', background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)', borderRadius: '12px' }}>
                      <h4 style={{ fontSize: '1rem', marginBottom: '8px' }}>Distributor Masterclass Quiz</h4>
                      
                      {!activeQuiz ? (
                        <>
                          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '16px', minHeight: '40px' }}>Take the monthly Shriram AMC product quiz. Top scorers win exclusive AMC merchandise.</p>
                          <button className="fund-btn fund-btn-primary" style={{ width: '100%' }} onClick={() => {
                            setActiveQuiz(true);
                            setQuizStep(1);
                            setQuizScore(0);
                            setSelectedQuizAnswer(null);
                          }}>
                            Start Quiz
                          </button>
                        </>
                      ) : (
                        <div>
                          {quizStep <= 3 ? (
                            <div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                                <span>Question {quizStep} of 3</span>
                                <span>Score: {quizScore}</span>
                              </div>
                              <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '12px' }}>
                                {quizStep === 1 && "Which Shriram AMC fund offers tax deductions under Section 80C?"}
                                {quizStep === 2 && "What is the primary benefit of a Step-Up SIP?"}
                                {quizStep === 3 && "Shriram Balanced Advantage Fund belongs to which category?"}
                              </p>
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                {(() => {
                                  const options = 
                                    quizStep === 1 ? ["Shriram Flexi Cap Fund", "Shriram ELSS Tax Saver Fund", "Shriram Balanced Advantage Fund", "Shriram Multi Asset Allocation Fund"] :
                                    quizStep === 2 ? ["Allows decreasing investment annually", "Maintains a fixed SIP amount forever", "Increases your periodic investment automatically to match your growing income", "Guarantees short-term market returns"] :
                                    ["Pure Equity Fund", "Pure Debt Fund", "Hybrid (Asset Allocator) Fund", "Liquid Fund"];
                                  const correctIdx = quizStep === 1 ? 1 : quizStep === 2 ? 2 : 2;

                                  return options.map((opt, oIdx) => {
                                    const isSelected = selectedQuizAnswer === oIdx;
                                    const isCorrect = oIdx === correctIdx;
                                    let borderStyle = '1px solid var(--glass-border)';
                                    let bgStyle = 'var(--bg-tertiary)';
                                    let cursorStyle = 'pointer';

                                    if (selectedQuizAnswer !== null) {
                                      cursorStyle = 'default';
                                      if (isCorrect) {
                                        borderStyle = '1px solid var(--color-success)';
                                        bgStyle = 'rgba(0, 200, 150, 0.1)';
                                      } else if (isSelected) {
                                        borderStyle = '1px solid var(--color-danger)';
                                        bgStyle = 'rgba(255, 71, 87, 0.1)';
                                      }
                                    }

                                    return (
                                      <div 
                                        key={oIdx} 
                                        style={{ padding: '8px 12px', border: borderStyle, background: bgStyle, borderRadius: '6px', fontSize: '0.8rem', cursor: cursorStyle, transition: 'all 0.2s' }}
                                        onClick={() => {
                                          if (selectedQuizAnswer !== null) return;
                                          setSelectedQuizAnswer(oIdx);
                                          if (oIdx === correctIdx) {
                                            setQuizScore(prev => prev + 1);
                                          }
                                        }}
                                      >
                                        {opt}
                                      </div>
                                    );
                                  });
                                })()}
                              </div>
                              {selectedQuizAnswer !== null && (
                                <button 
                                  className="fund-btn fund-btn-primary" 
                                  style={{ width: '100%', marginTop: '12px', padding: '6px' }}
                                  onClick={() => {
                                    setSelectedQuizAnswer(null);
                                    setQuizStep(prev => prev + 1);
                                  }}
                                >
                                  {quizStep === 3 ? 'Finish Quiz' : 'Next Question'}
                                </button>
                              )}
                            </div>
                          ) : (
                            <div style={{ textAlign: 'center', padding: '10px 0' }}>
                              <Award style={{ width: '40px', height: '40px', color: 'var(--accent-gold)', margin: '0 auto 10px' }} />
                              <h5 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '4px' }}>Quiz Completed!</h5>
                              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>Your Score: <strong style={{ color: 'var(--accent-gold)' }}>{quizScore} / 3</strong></p>
                              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '16px', minHeight: '36px' }}>
                                {quizScore === 3 ? "Perfect! You are a Shriram AMC Certified Product Specialist! 🏆" : "Great effort! Review our funds to score a perfect 3/3. 📈"}
                              </p>
                              <div style={{ display: 'flex', gap: '8px' }}>
                                <button className="fund-btn fund-btn-outline" style={{ flex: 1, padding: '6px' }} onClick={() => {
                                  setQuizStep(1);
                                  setQuizScore(0);
                                  setSelectedQuizAnswer(null);
                                }}>
                                  Retake
                                </button>
                                <button className="fund-btn fund-btn-primary" style={{ flex: 1, padding: '6px' }} onClick={() => {
                                  setActiveQuiz(false);
                                }}>
                                  Close
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <div style={{ padding: '20px', background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)', borderRadius: '12px' }}>
                      <h4 style={{ fontSize: '1rem', marginBottom: '8px' }}>Investor Financial Literacy Quiz</h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '16px', minHeight: '40px' }}>Share this fun, gamified quiz with your clients to test their risk appetite and financial knowledge.</p>
                      <button className="fund-btn fund-btn-outline" style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '6px' }} onClick={() => {
                        navigator.clipboard.writeText("https://portal.shriramamc.in/investor-quiz?ref=ARN-78245");
                        setGenericStatus({...genericStatus, quizLink: 'success'});
                        setTimeout(() => setGenericStatus(prev => ({...prev, quizLink: null})), 3000);
                      }}>
                        {genericStatus.quizLink ? <CheckCircle style={{ width: '14px', height: '14px', color: 'var(--color-success)' }} /> : <Copy style={{ width: '14px', height: '14px' }} />}
                        {genericStatus.quizLink ? 'Copied Link!' : 'Copy Shareable Link'}
                      </button>
                    </div>

                  </div>
                </div>

              </div>
            </div>
          )}

          {/* ==================== FEATURE 4: PERSONALIZED MARKETING CAMPAIGNS ==================== */}
          {currentTab === 'campaigns' && (
            <div className="page-route">
              <div className="split-analytics">
                
                {/* Form fields */}
                <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div className="card-title-bar" style={{ marginBottom: '10px' }}>
                    <div>
                      <h3 className="card-title-main">Campaign Template Builder</h3>
                      <span className="card-subtitle-main">Create custom marketing copy for text channels</span>
                    </div>
                  </div>

                  <div>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Select Goal Template</label>
                    <select 
                      className="compare-dropdown"
                      value={campaignTemplate}
                      onChange={(e) => setCampaignTemplate(e.target.value)}
                    >
                      <option value="sip_recovery">SIP Recovery Call-To-Action</option>
                      <option value="elss_tax">Tax Planning Season (ELSS 80C)</option>
                      <option value="market_dip">Market Index Dip Allocation Opportunity</option>
                    </select>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                    <div>
                      <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Client Name</label>
                      <input 
                        type="text" 
                        className="search-input" 
                        style={{ paddingLeft: '16px' }}
                        value={campaignData.clientName}
                        onChange={(e) => setCampaignData({...campaignData, clientName: e.target.value})}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Recommended Fund</label>
                      <select 
                        className="compare-dropdown"
                        value={campaignData.fundName}
                        onChange={(e) => setCampaignData({...campaignData, fundName: e.target.value})}
                      >
                        {DATA.funds.map((f) => (
                          <option key={f.id} value={f.name}>{f.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Personal Advisor Note</label>
                    <textarea 
                      className="search-input" 
                      style={{ paddingLeft: '16px', paddingTop: '10px', height: '80px', fontFamily: 'Inter', resize: 'none' }}
                      value={campaignData.note}
                      onChange={(e) => setCampaignData({...campaignData, note: e.target.value})}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Personalized Onboarding Link (ARN Embedded)</label>
                    <input 
                      type="text" 
                      className="search-input" 
                      style={{ paddingLeft: '16px' }}
                      value={campaignData.customLink}
                      onChange={(e) => setCampaignData({...campaignData, customLink: e.target.value})}
                    />
                  </div>

                  {/* Actions buttons */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', marginTop: '12px' }}>
                    <button 
                      className="fund-btn fund-btn-outline" 
                      style={{ border: '1px solid #25D366', color: '#25D366', backgroundColor: 'rgba(37, 211, 102, 0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                      onClick={shareWhatsApp}
                    >
                      <Share2 style={{ width: '16px', height: '16px' }} />
                      WhatsApp
                    </button>
                    
                    <button 
                      className="fund-btn fund-btn-outline" 
                      style={{ border: '1px solid #00b0ff', color: '#00b0ff', backgroundColor: 'rgba(0, 176, 255, 0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                      onClick={shareSMS}
                    >
                      <MessageSquare style={{ width: '16px', height: '16px' }} />
                      SMS Share
                    </button>
                    
                    <button 
                      className="fund-btn fund-btn-outline" 
                      style={{ border: '1px solid var(--accent-gold)', color: 'var(--accent-gold)', backgroundColor: 'rgba(255, 180, 0, 0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                      onClick={shareEmail}
                    >
                      <Mail style={{ width: '16px', height: '16px' }} />
                      Email Draft
                    </button>
                    
                    <button 
                      className="fund-btn fund-btn-outline" 
                      style={{ border: '1px solid #9c27b0', color: '#9c27b0', backgroundColor: 'rgba(156, 39, 176, 0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                      onClick={shareRCS}
                    >
                      <Copy style={{ width: '16px', height: '16px' }} />
                      {copiedSuccess ? 'Copied!' : 'RCS Share'}
                    </button>
                  </div>

                  {shareStatus && (
                    <div style={{ 
                      marginTop: '12px', 
                      padding: '10px 12px', 
                      backgroundColor: 'rgba(255, 255, 255, 0.04)', 
                      border: '1px solid var(--glass-border)', 
                      borderRadius: '8px', 
                      fontSize: '0.75rem', 
                      color: 'var(--accent-gold)', 
                      textAlign: 'center',
                      fontWeight: 600
                    }}>
                      {shareStatus}
                    </div>
                  )}
                </div>

                {/* Premium Mock Mobile Phone Live Preview */}
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <div 
                    style={{ 
                      width: '270px', 
                      height: '480px', 
                      border: '12px solid #22252a', 
                      borderRadius: '36px', 
                      backgroundColor: '#0c0f14', 
                      padding: '16px',
                      display: 'flex',
                      flexDirection: 'column',
                      boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
                      position: 'relative'
                    }}
                  >
                    {/* Speaker notch */}
                    <div style={{ width: '60px', height: '14px', backgroundColor: '#22252a', borderBottomLeftRadius: '10px', borderBottomRightRadius: '10px', position: 'absolute', top: '0', left: '50%', transform: 'translateX(-50%)', zIndex: 10 }}></div>
                    
                    {/* Mobile Header bar */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', color: 'var(--text-secondary)', marginBottom: '14px', marginTop: '4px' }}>
                      <span>Shriram MFD Chat</span>
                      <span>16:02</span>
                    </div>

                    {/* Chat Bubble container */}
                    <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                      <div 
                        style={{ 
                          backgroundColor: '#1E3A5F', 
                          border: '1px solid rgba(255,255,255,0.05)', 
                          borderRadius: '16px', 
                          borderBottomRightRadius: '2px',
                          padding: '10px', 
                          fontSize: '0.75rem', 
                          lineHeight: '1.3', 
                          color: '#fff',
                          maxHeight: '380px',
                          overflowY: 'auto'
                        }}
                      >
                        <div style={{ fontWeight: 600, color: 'var(--accent-gold)', marginBottom: '4px', fontSize: '0.65rem' }}>
                          Campaign Text (SMS, WhatsApp, RCS)
                        </div>
                        <div style={{ whiteSpace: 'pre-line' }}>{getCampaignMessage()}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* === GAMIFICATION & QUIZZES === */}
                <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px', gridColumn: '1 / -1' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h3 style={{ fontSize: '1.2rem', marginBottom: '4px', color: 'var(--text-primary)', fontWeight: 700 }}>Knowledge & Engagement Quizzes</h3>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Test your knowledge or engage your investors with interactive gamified quizzes.</p>
                    </div>
                    <Target style={{ width: '24px', height: '24px', color: 'var(--accent-gold)' }} />
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '8px' }}>
                    
                    <div style={{ padding: '20px', background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)', borderRadius: '12px' }}>
                      <h4 style={{ fontSize: '1rem', marginBottom: '8px' }}>Distributor Masterclass Quiz</h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '16px', minHeight: '40px' }}>Take the monthly Shriram AMC product quiz. Top scorers win exclusive AMC merchandise.</p>
                      <button className="action-btn" style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
                        Start Quiz
                      </button>
                    </div>

                    <div style={{ padding: '20px', background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)', borderRadius: '12px' }}>
                      <h4 style={{ fontSize: '1rem', marginBottom: '8px' }}>Investor Financial Literacy Quiz</h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '16px', minHeight: '40px' }}>Share this fun, gamified quiz with your clients to test their risk appetite and financial knowledge.</p>
                      <button className="fund-btn fund-btn-outline" style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '6px' }} onClick={() => {
                        setGenericStatus({...genericStatus, quizLink: 'success'});
                        setTimeout(() => setGenericStatus(prev => ({...prev, quizLink: null})), 3000);
                      }}>
                        {genericStatus.quizLink ? <CheckCircle style={{ width: '14px', height: '14px', color: 'var(--color-success)' }} /> : <Copy style={{ width: '14px', height: '14px' }} />}
                        {genericStatus.quizLink ? 'Copied Link!' : 'Copy Shareable Link'}
                      </button>
                    </div>

                  </div>
                </div>

              </div>
            </div>
          )}

          {/* ==================== 4. ACTIONABLE INSIGHTS PAGE ==================== */}
          {currentTab === 'insights' && (
            <div className="page-route">
              <div className="card-title-bar">
                <div>
                  <h3 className="card-title-main">MFD Intelligence Advisory Hub</h3>
                  <span className="card-subtitle-main">AI-driven actionable recommendations.</span>
                </div>
                <div className="filter-tabs">
                  {['all', 'critical', 'high', 'medium', 'low'].map((pri) => (
                    <div 
                      key={pri} 
                      className={`filter-tab ${insightPriority === pri ? 'active' : ''}`}
                      onClick={() => setInsightPriority(pri)}
                      style={{ textTransform: 'capitalize' }}
                    >
                      {pri === 'all' ? 'All Priorities' : pri}
                    </div>
                  ))}
                </div>
              </div>

              <div className="filters-bar" style={{ marginBottom: '24px' }}>
                <div className="filter-tabs">
                  {['all', 'lapsation', 'rebalancing', 'tax_harvest', 'upsell', 'kyc'].map((cat) => (
                    <div 
                      key={cat} 
                      className={`filter-tab ${insightCategory === cat ? 'active' : ''}`}
                      onClick={() => setInsightCategory(cat)}
                      style={{ textTransform: 'capitalize' }}
                    >
                      {cat === 'all' ? 'All Alerts' : cat.replace('_', ' ')}
                    </div>
                  ))}
                </div>
              </div>

              <div id="actionableInsightsList">
                {filteredInsights.map((ins) => (
                  <div className={`glass-card insight-card ${ins.priority}`} key={ins.id}>
                    <div className="insight-header">
                      {ins.priority === 'critical' && <span className="badge badge-danger">Urgent Critical</span>}
                      {ins.priority === 'high' && <span className="badge badge-warning">High Alert</span>}
                      {ins.priority === 'medium' && <span className="badge badge-info">Medium Priority</span>}
                      {ins.priority === 'low' && <span className="badge badge-success">Review Opportunity</span>}
                      <span className="insight-tag" style={{ backgroundColor: 'var(--bg-tertiary)' }}>{ins.tag}</span>
                    </div>

                    <h3 className="insight-title">{ins.title}</h3>
                    <p className="insight-desc">{ins.description}</p>
                    
                    <div className="insight-action-box">
                      <span className="action-label">RECOMMENDED ACTIONABLE NUDGE</span>
                      <div style={{ color: 'var(--text-primary)', fontSize: '0.85rem', lineHeight: '1.4' }}>
                        {ins.action}
                      </div>
                    </div>

                    <div className="insight-impact-footer">
                      <span>Affected: <strong style={{ color: 'var(--text-primary)' }}>{ins.affectedClients.join(', ')}</strong></span>
                      <span>Est. Impact: <span className="insight-impact-val">{ins.estimatedImpact}</span></span>
                    </div>

                    <div style={{ display: 'flex', gap: '12px', marginTop: '14px' }}>
                      <button className="fund-btn fund-btn-primary" style={{ maxWidth: '200px' }} onClick={() => triggerWhatsappNudge(ins)}>
                        Initiate WhatsApp Action
                      </button>
                      <button className="fund-btn fund-btn-outline" style={{ maxWidth: '140px' }} onClick={() => navigateTo('clients')}>
                        Analyze Client
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================== 5. BUSINESS ANALYTICS PAGE ==================== */}
          {currentTab === 'analytics' && (
            <div className="page-route">
              <div className="grid-metrics">
                <div className="glass-card goal-card">
                  <div className="metric-header">
                    <span className="metric-title" style={{ color: 'var(--accent-gold)' }}>Annual AUM Target Progress</span>
                    <Target style={{ width: '20px', height: '20px', color: 'var(--accent-gold)' }} />
                  </div>
                  <div className="metric-value">92.3%</div>
                  <div className="health-indicator" style={{ marginTop: '10px' }}>
                    <div className="health-bar-bg" style={{ width: '100%', height: '8px' }}>
                      <div className="health-bar-fill" style={{ width: '92.3%', backgroundColor: 'var(--accent-gold)' }}></div>
                    </div>
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '8px', display: 'block' }}>
                    ₹184.7 Cr / ₹200.0 Cr AUM target reached.
                  </span>
                </div>

                <div className="glass-card" style={{ borderColor: 'rgba(0, 200, 150, 0.2)' }}>
                  <div className="metric-header">
                    <span className="metric-title" style={{ color: 'var(--color-success)' }}>Net Fresh Inflows (MoM)</span>
                    <TrendingUp style={{ width: '20px', height: '20px', color: 'var(--color-success)' }} />
                  </div>
                  <div className="metric-value">+₹11.8 Cr</div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '8px', display: 'block' }}>
                    Gross sales: ₹16.0 Cr | Redemptions: ₹4.2 Cr
                  </span>
                </div>

                <div className="glass-card">
                  <div className="metric-header">
                    <span className="metric-title">Trail Income Share</span>
                    <Percent style={{ width: '20px', height: '20px', color: 'var(--color-info)' }} />
                  </div>
                  <div className="metric-value">79.9%</div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '8px', display: 'block' }}>
                    ₹1.87 Lakhs monthly trail out of total ₹2.34L commission.
                  </span>
                </div>

                <div className="glass-card">
                  <div className="metric-header">
                    <span className="metric-title">Active SIP Retention Rate</span>
                    <ShieldCheck style={{ width: '20px', height: '20px', color: 'var(--color-purple)' }} />
                  </div>
                  <div className="metric-value">98.4%</div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '8px', display: 'block' }}>
                    Excellent retention due to fast lapsation resolution.
                  </span>
                </div>
              </div>

              <div className="analytics-grid">
                <div className="glass-card">
                  <div className="card-title-bar">
                    <div>
                      <h3 className="card-title-main">Commissions Stream Dynamics</h3>
                      <span className="card-subtitle-main">Monthly upfront and trail income tracking (₹ in Lakhs)</span>
                    </div>
                  </div>
                  <div className="chart-container">
                    <Bar data={commissionChartData} options={commissionChartOptions} />
                  </div>
                </div>

                <div className="glass-card">
                  <div className="card-title-bar">
                    <div>
                      <h3 className="card-title-main">AUM Segments Breakdown</h3>
                      <span className="card-subtitle-main">Current distribution of AUM in different fund types (₹ in Crores)</span>
                    </div>
                  </div>
                  <div className="analytics-meta-grid">
                    {[
                      { name: "Shriram Flexi Cap Fund (Equity)", value: 96.0, pct: 52, color: "var(--accent-gold)" },
                      { name: "Shriram Hybrid Advantage (Hybrid)", value: 25.8, pct: 14, color: "var(--color-info)" },
                      { name: "Shriram ELSS Tax Saver (ELSS)", value: 18.5, pct: 10, color: "var(--color-purple)" },
                      { name: "Shriram Short Duration / Liquid (Debt)", value: 44.4, pct: 24, color: "var(--color-success)" }
                    ].map((seg, i) => (
                      <div className="meta-item" key={i}>
                        <span className="meta-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span>{seg.name}</span>
                          <span style={{ color: seg.color, fontWeight: 600 }}>{seg.pct}% share</span>
                        </span>
                        <div className="meta-val">₹{seg.value.toFixed(1)} Cr</div>
                        <div className="health-bar-bg" style={{ width: '100%', height: '4px', marginTop: '8px' }}>
                          <div className="health-bar-fill" style={{ width: `${seg.pct}%`, backgroundColor: seg.color }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================== IFA WEALTH GOALS STEP-UP SIP CALCULATOR ==================== */}
          {currentTab === 'goals' && (
            <div className="page-route">
              <div className="split-analytics" style={{ display: 'grid', gridTemplateColumns: '2fr 3fr', gap: '24px' }}>
                {/* Left Side: Inputs */}
                <div className="glass-card">
                  <div className="card-title-bar">
                    <div>
                      <h3 className="card-title-main" style={{ color: 'var(--accent-gold)' }}>Step-up Compound SIP Simulator</h3>
                      <span className="card-subtitle-main">Model compound interest projections with annual top-up steps.</span>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '20px' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Initial Monthly SIP:</span>
                        <span style={{ color: 'var(--accent-gold)', fontFamily: 'Outfit', fontWeight: 700 }}>₹{projSipAmount.toLocaleString('en-IN')}</span>
                      </div>
                      <input 
                        type="range" 
                        min="2000" 
                        max="200000" 
                        step="1000"
                        className="custom-range"
                        style={{ width: '100%' }}
                        value={projSipAmount}
                        onChange={(e) => setProjSipAmount(Number(e.target.value))}
                      />
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                        <span>₹2,000</span>
                        <span>₹2,00,000</span>
                      </div>
                    </div>

                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Expected CAGR (Annual Return):</span>
                        <span style={{ color: 'var(--color-success)', fontFamily: 'Outfit', fontWeight: 700 }}>{projRate}%</span>
                      </div>
                      <input 
                        type="range" 
                        min="5" 
                        max="20" 
                        step="0.5"
                        style={{ width: '100%' }}
                        value={projRate}
                        onChange={(e) => setProjRate(Number(e.target.value))}
                      />
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                        <span>5%</span>
                        <span>20%</span>
                      </div>
                    </div>

                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Investment Horizon:</span>
                        <span style={{ color: 'var(--color-info)', fontFamily: 'Outfit', fontWeight: 700 }}>{projYears} Years</span>
                      </div>
                      <input 
                        type="range" 
                        min="1" 
                        max="35" 
                        step="1"
                        style={{ width: '100%' }}
                        value={projYears}
                        onChange={(e) => setProjYears(Number(e.target.value))}
                      />
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                        <span>1 Year</span>
                        <span>35 Years</span>
                      </div>
                    </div>

                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Annual SIP Step-up Rate:</span>
                        <span style={{ color: 'var(--color-purple)', fontFamily: 'Outfit', fontWeight: 700 }}>{projStepUp}%</span>
                      </div>
                      <input 
                        type="range" 
                        min="0" 
                        max="25" 
                        step="1"
                        style={{ width: '100%' }}
                        value={projStepUp}
                        onChange={(e) => setProjStepUp(Number(e.target.value))}
                      />
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                        <span>0% (Constant)</span>
                        <span>25% Yearly</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Side: Projections & Comparison */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {(() => {
                    const results = calculateStepUpSIP(projSipAmount, projYears, projRate, projStepUp);
                    const deltaValue = results.futureValue - results.normalValue;
                    const deltaInvestment = results.totalInvestment - results.normalInvestment;
                    const extraWealthGain = results.futureValue - results.totalInvestment;
                    const normalWealthGain = results.normalValue - results.normalInvestment;

                    return (
                      <>
                        <div className="glass-card" style={{ borderLeft: '4px solid var(--accent-gold)', overflow: 'hidden' }}>
                          <h3 style={{ fontSize: '1rem', color: 'var(--accent-gold)', marginBottom: '16px' }}>Wealth Projections Comparison</h3>
                          
                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                            {/* Standard SIP */}
                            <div style={{ backgroundColor: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Standard SIP (No Step-up)</span>
                              <div style={{ fontSize: '1.4rem', fontWeight: 700, margin: '8px 0 4px 0', fontFamily: 'Outfit' }}>₹{(results.normalValue / 100000).toFixed(2)} Lakhs</div>
                              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                Invested: ₹{(results.normalInvestment / 100000).toFixed(2)}L
                              </div>
                              <div style={{ fontSize: '0.75rem', color: 'var(--color-success)', marginTop: '4px' }}>
                                Wealth Gain: ₹{(normalWealthGain / 100000).toFixed(2)}L
                              </div>
                            </div>

                            {/* Step-up SIP */}
                            <div style={{ background: 'linear-gradient(135deg, rgba(255,180,0,0.06), rgba(0,0,0,0))', padding: '16px', borderRadius: '12px', border: '1px solid rgba(255, 180, 0, 0.25)' }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '0.75rem', color: 'var(--accent-gold)', fontWeight: 600 }}>Step-Up Smart SIP</span>
                                <Sparkles style={{ width: '12px', height: '12px', color: 'var(--accent-gold)' }} />
                              </div>
                              <div style={{ fontSize: '1.4rem', fontWeight: 700, margin: '8px 0 4px 0', color: 'var(--accent-gold)', fontFamily: 'Outfit' }}>₹{(results.futureValue / 100000).toFixed(2)} Lakhs</div>
                              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                Invested: ₹{(results.totalInvestment / 100000).toFixed(2)}L
                              </div>
                              <div style={{ fontSize: '0.75rem', color: 'var(--color-success)', marginTop: '4px' }}>
                                Wealth Gain: ₹{(extraWealthGain / 100000).toFixed(2)}L
                              </div>
                            </div>
                          </div>

                          <div style={{ marginTop: '20px', padding: '12px', borderRadius: '8px', backgroundColor: 'rgba(0, 200, 150, 0.05)', border: '1px solid rgba(0, 200, 150, 0.15)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <TrendingUp style={{ width: '20px', height: '20px', color: 'var(--color-success)', flexShrink: 0 }} />
                            <div>
                              <div style={{ fontSize: '0.8rem', fontWeight: 600 }}>Smart Step-Up Premium Wealth Benefit:</div>
                              <div style={{ fontSize: '0.9rem', color: 'var(--color-success)', fontFamily: 'Outfit', fontWeight: 700 }}>
                                +₹{((results.futureValue - results.normalValue) / 100000).toFixed(2)} Lakhs (+{(((results.futureValue - results.normalValue) / results.normalValue) * 100).toFixed(1)}% extra corpus)
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Comparative Visual Bars */}
                        <div className="glass-card">
                          <h4 style={{ fontSize: '0.85rem', marginBottom: '12px', color: 'var(--text-secondary)' }}>Compounding Visual Share (Invested vs Wealth Gained)</h4>
                          
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '4px' }}>
                                <span>Standard SIP Projections</span>
                                <span style={{ color: 'var(--text-muted)' }}>₹{(results.normalValue/100000).toFixed(1)}L total</span>
                              </div>
                              <div style={{ display: 'flex', height: '12px', borderRadius: '6px', overflow: 'hidden', backgroundColor: 'rgba(255,255,255,0.05)' }}>
                                <div style={{ width: `${(results.normalInvestment / results.normalValue) * 100}%`, backgroundColor: '#3b82f6' }} title="Invested"></div>
                                <div style={{ width: `${(normalWealthGain / results.normalValue) * 100}%`, backgroundColor: 'var(--color-success)' }} title="Compounded Gains"></div>
                              </div>
                            </div>

                            <div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '4px' }}>
                                <span style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>Step-Up Smart Projections</span>
                                <span style={{ color: 'var(--accent-gold)' }}>₹{(results.futureValue/100000).toFixed(1)}L total</span>
                              </div>
                              <div style={{ display: 'flex', height: '12px', borderRadius: '6px', overflow: 'hidden', backgroundColor: 'rgba(255,255,255,0.05)' }}>
                                <div style={{ width: `${(results.totalInvestment / results.futureValue) * 100}%`, backgroundColor: '#3b82f6' }} title="Invested"></div>
                                <div style={{ width: `${(extraWealthGain / results.futureValue) * 100}%`, backgroundColor: 'var(--accent-gold)' }} title="Smart Step-up Gains"></div>
                              </div>
                            </div>
                          </div>

                          <div style={{ display: 'flex', gap: '16px', marginTop: '12px', justifyContent: 'center', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#3b82f6' }}></div>
                              <span>Total Capital Invested</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--color-success)' }}></div>
                              <span>Standard Growth Gains</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--accent-gold)' }}></div>
                              <span>Step-Up Top-up Boost</span>
                            </div>
                          </div>
                        </div>

                        {/* AI Strategic Accumulation Insights */}
                        <div className="glass-card" style={{ 
                          padding: '16px', 
                          border: '1px solid rgba(0, 200, 150, 0.25)', 
                          background: 'linear-gradient(135deg, var(--bg-secondary) 0%, rgba(200, 255, 235, 0.3) 100%)', 
                          borderRadius: '12px', 
                          marginBottom: '16px' 
                        }}>
                          <h4 style={{ fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-primary)', marginBottom: '10px' }}>
                            <Sparkles style={{ width: '15px', height: '15px', color: 'var(--color-success)' }} />
                            AI Strategic Accumulation & Inflation Guard
                          </h4>
                          
                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '0.75rem', lineHeight: '1.4' }}>
                            <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.6)', padding: '10px', borderRadius: '6px', border: '1px solid var(--glass-border)' }}>
                              <strong style={{ color: 'var(--color-danger)' }}>Inflation Erosion Warning (6% CAGR)</strong>
                              <div style={{ marginTop: '4px', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                                Standard SIP nominal corpus (₹{(results.normalValue / 100000).toFixed(1)}L) erodes to a purchasing power of only <strong>₹{(results.normalValue / Math.pow(1.06, projYears) / 100000).toFixed(1)} Lakhs</strong> in real money.
                              </div>
                            </div>
                            
                            <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.6)', padding: '10px', borderRadius: '6px', border: '1px solid var(--glass-border)' }}>
                              <strong style={{ color: 'var(--color-success)' }}>AI Smart Step-Up Shield</strong>
                              <div style={{ marginTop: '4px', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                                Stepping up SIP by {projStepUp}% CAGR expands nominal corpus to <strong>₹{(results.futureValue / 100000).toFixed(1)}L</strong> (real value: <strong>₹{(results.futureValue / Math.pow(1.06, projYears) / 100000).toFixed(1)}L</strong>), fully neutralizing inflation.
                              </div>
                            </div>
                          </div>

                          <div style={{ marginTop: '10px', fontSize: '0.72rem', color: 'var(--text-secondary)', padding: '8px 10px', backgroundColor: 'rgba(255, 255, 255, 0.5)', borderRadius: '6px' }}>
                            <strong>AI Efficiency Index:</strong> Stepping up by {projStepUp}% annual compounding compresses client's wealth accumulation period. The standard {projYears}-year goal of <strong>₹{(results.normalValue / 100000).toFixed(1)}L</strong> is reached in just <strong>{Math.max(1, (projYears * 0.72).toFixed(1))} years</strong>, saving <strong>{(projYears * 0.28).toFixed(1)} years</strong> of compounding time.
                          </div>
                        </div>

                        {/* Dynamic campaign call to action */}
                        <div className="glass-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: 'linear-gradient(90deg, rgba(167, 139, 250, 0.05), rgba(0,0,0,0))', border: '1px dashed var(--color-purple)' }}>
                          <div style={{ maxWidth: '70%' }}>
                            <h4 style={{ fontSize: '0.85rem', color: '#c084fc', marginBottom: '4px' }}>Draft Step-Up Strategy Campaign</h4>
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Instantly create and personalize a campaign message detailing these exact compound numbers to share with client.</p>
                          </div>
                          <button 
                            className="fund-btn fund-btn-outline" 
                            style={{ fontSize: '0.75rem', padding: '8px 12px', borderColor: 'var(--color-purple)', color: 'var(--color-purple)' }}
                            onClick={() => {
                              setCampaignTemplate('sip_step_up');
                              setCampaignData({
                                clientName: 'Valued Investor',
                                fundName: 'Shriram Smart Compounding Strategy',
                                note: `By stepping up your monthly SIP of ₹${projSipAmount.toLocaleString('en-IN')} by ${projStepUp}% every year, your estimated wealth corpus jumps from ₹${(results.normalValue / 100000).toFixed(1)} Lakhs to a whopping ₹${(results.futureValue / 100000).toFixed(1)} Lakhs in ${projYears} years! That's a premium benefit of ₹${(deltaValue / 100000).toFixed(1)} Lakhs extra corpus!`,
                                customLink: 'https://shriramamc.in/mfd-portal/'
                              });
                              navigateTo('campaigns');
                            }}
                          >
                            <Sparkles style={{ width: '12px', height: '12px', marginRight: '6px', display: 'inline' }} />
                            Create Nudge
                          </button>
                        </div>
                      </>
                    );
                  })()}
                </div>
              </div>
            </div>
          )}

          {/* ==================== RM DISTRIBUTOR MASTER WORKSPACE ==================== */}
          {currentTab === 'ifas' && (
            <div className="page-route">
              <div className="glass-card" style={{ marginBottom: '24px' }}>
                <div className="filters-bar" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                  <div className="search-input-wrapper" style={{ flexGrow: 1, minWidth: '240px' }}>
                    <Search className="search-icon-inside" />
                    <input 
                      type="text" 
                      className="search-input" 
                      placeholder="Search distributors by Name or ARN..." 
                      value={rmSearchQuery}
                      onChange={(e) => setRmSearchQuery(e.target.value)}
                    />
                  </div>
                  
                  <select 
                    className="filter-select" 
                    value={rmTerritoryFilter} 
                    onChange={(e) => setRmTerritoryFilter(e.target.value)}
                  >
                    <option value="all">All States / Regions</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Telangana">Telangana</option>
                    <option value="Kerala">Kerala</option>
                    <option value="Andhra Pradesh">Andhra Pradesh</option>
                  </select>

                  <select 
                    className="filter-select" 
                    value={rmWellnessFilter} 
                    onChange={(e) => setRmWellnessFilter(e.target.value)}
                  >
                    <option value="all">All AUM Health Scores</option>
                    <option value="high">Healthy Partner (&gt;80)</option>
                    <option value="medium">Average Growth (50-80)</option>
                    <option value="low">At Risk / Lagging (&lt;50)</option>
                  </select>
                </div>
              </div>

              {/* Grid distributors */}
              <div className="table-responsive">
                <table className="premium-table">
                  <thead>
                    <tr>
                      <th>Rank</th>
                      <th>Distributor / IFA Details</th>
                      <th>ARN Number</th>
                      <th>AUM Managed</th>
                      <th>Monthly SIP Book</th>
                      <th>Active Clients</th>
                      <th>Growth Trend</th>
                      <th>Wellness Score</th>
                      <th>Action Audits</th>
                    </tr>
                  </thead>
                  <tbody>
                    {distributorsList
                      .filter(d => {
                        const matchText = `${d.name} ${d.arnNumber} ${d.city} ${d.state}`.toLowerCase().includes(rmSearchQuery.toLowerCase());
                        const matchRegion = rmTerritoryFilter === 'all' || d.state === rmTerritoryFilter;
                        
                        let matchWellness = true;
                        if (rmWellnessFilter === 'high') matchWellness = d.wellnessScore >= 80;
                        else if (rmWellnessFilter === 'medium') matchWellness = d.wellnessScore >= 50 && d.wellnessScore < 80;
                        else if (rmWellnessFilter === 'low') matchWellness = d.wellnessScore < 50;

                        return matchText && matchRegion && matchWellness;
                      })
                      .map((d) => (
                        <tr key={d.id}>
                          <td style={{ textAlign: 'center', fontWeight: 700, color: d.rank <= 3 ? 'var(--accent-gold)' : 'var(--text-muted)' }}>
                            {d.rank <= 3 ? `🏆 ${d.rank}` : d.rank}
                          </td>
                          <td>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                              <div className="avatar" style={{ width: '32px', height: '32px', fontSize: '0.8rem', backgroundColor: 'rgba(255, 180, 0, 0.1)', color: 'var(--accent-gold)', border: '1px solid rgba(255,180,0,0.1)' }}>{d.initials}</div>
                              <div>
                                <div style={{ fontWeight: 600 }}>{d.name}</div>
                                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{d.city}, {d.state}</div>
                              </div>
                            </div>
                          </td>
                          <td style={{ fontFamily: 'monospace', fontWeight: 600 }}>{d.arnNumber}</td>
                          <td style={{ fontWeight: 600, color: 'var(--accent-gold)' }}>₹{d.aum.toFixed(1)} Cr</td>
                          <td>₹{d.sipBook.toFixed(1)} Lakhs</td>
                          <td>{d.activeClients} Clients</td>
                          <td>
                            <span className={`badge ${d.growthRate.startsWith('+') ? 'badge-success' : 'badge-danger'}`} style={{ fontSize: '0.7rem' }}>
                              {d.growthRate}
                            </span>
                          </td>
                          <td>
                            <div className="health-indicator">
                              <div className="health-bar-bg" style={{ width: '60px' }}>
                                <div className="health-bar-fill" style={{ 
                                  width: `${d.wellnessScore}%`, 
                                  backgroundColor: d.wellnessScore < 50 ? 'var(--color-danger)' : d.wellnessScore < 80 ? 'var(--color-warning)' : 'var(--color-success)' 
                                }}></div>
                              </div>
                              <span className="health-val" style={{ fontWeight: 700 }}>{d.wellnessScore}%</span>
                            </div>
                          </td>
                          <td>
                            <button 
                              className="fund-btn fund-btn-outline" 
                              style={{ padding: '6px 12px', fontSize: '0.75rem', borderColor: 'var(--accent-gold)', color: 'var(--accent-gold)', display: 'flex', alignItems: 'center', gap: '4px' }}
                              onClick={() => setActiveDistributorModal(d)}
                            >
                              <Sparkles style={{ width: '12px', height: '12px' }} />
                              Audit IFA
                            </button>
                          </td>
                        </tr>
                      ))
                    }
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ==================== RM SIP MOBILIZATION MAP & ANALYTICS ==================== */}
          {currentTab === 'sip' && (
            <div className="page-route">
              <div className="grid-metrics">
                <div className="glass-card" style={{ borderLeft: '4px solid var(--accent-gold)' }}>
                  <div className="metric-header">
                    <span className="metric-title" style={{ color: 'var(--accent-gold)' }}>Top Mobilizing Region</span>
                    <Map style={{ width: '20px', height: '20px', color: 'var(--accent-gold)' }} />
                  </div>
                  <div className="metric-value">Karnataka</div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '8px', display: 'block' }}>
                    AUM Contribution: ₹42.8 Cr (36% share)
                  </span>
                </div>

                <div className="glass-card" style={{ borderLeft: '4px solid var(--color-success)' }}>
                  <div className="metric-header">
                    <span className="metric-title" style={{ color: 'var(--color-success)' }}>Zonal Net SIP Addition</span>
                    <TrendingUp style={{ width: '20px', height: '20px', color: 'var(--color-success)' }} />
                  </div>
                  <div className="metric-value">+₹1.2 Lakhs/Mo</div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '8px', display: 'block' }}>
                    Gross Mobilized: ₹1.8L | Expired: ₹0.6L
                  </span>
                </div>

                <div className="glass-card" style={{ borderLeft: '4px solid var(--color-purple)' }}>
                  <div className="metric-header">
                    <span className="metric-title" style={{ color: 'var(--color-purple)' }}>Inactive IFA Ratio</span>
                    <AlertTriangle style={{ width: '20px', height: '20px', color: 'var(--color-purple)' }} />
                  </div>
                  <div className="metric-value">12.5%</div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '8px', display: 'block' }}>
                    10 out of 84 IFAs recorded zero fresh inflows in 30 days.
                  </span>
                </div>

                <div className="glass-card" style={{ borderLeft: '4px solid var(--color-info)' }}>
                  <div className="metric-header">
                    <span className="metric-title" style={{ color: 'var(--color-info)' }}>SIP Autodebit Success Rate</span>
                    <ShieldCheck style={{ width: '20px', height: '20px', color: 'var(--color-info)' }} />
                  </div>
                  <div className="metric-value">94.8%</div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '8px', display: 'block' }}>
                    Standard bank mandate failures resolved inside 48 hrs.
                  </span>
                </div>
              </div>

              <div className="analytics-grid">
                {/* Territory AUM Share */}
                <div className="glass-card">
                  <div className="card-title-bar">
                    <div>
                      <h3 className="card-title-main" style={{ color: 'var(--accent-gold)' }}>Regional AUM Distribution</h3>
                      <span className="card-subtitle-main">Zonal distribution of AUM in your territory (₹ in Crores)</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '20px' }}>
                    {[
                      { name: "Karnataka", value: 42.8, pct: 36, color: "var(--accent-gold)", details: "Lead partner: Amit Agarwal" },
                      { name: "Tamil Nadu", value: 36.7, pct: 31, color: "var(--color-info)", details: "Lead partner: Meera Sharma" },
                      { name: "Telangana", value: 18.4, pct: 15, color: "var(--color-purple)", details: "Lead partner: Rohan Verma" },
                      { name: "Kerala", value: 12.6, pct: 11, color: "var(--color-success)", details: "Lead partner: Sanjay Mehta" },
                      { name: "Andhra Pradesh", value: 8.4, pct: 7, color: "var(--color-danger)", details: "Lead partner: Vikram Sen" }
                    ].map((reg, i) => (
                      <div key={i}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '6px' }}>
                          <div>
                            <span style={{ fontWeight: 600 }}>{reg.name}</span>
                            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginLeft: '10px' }}>({reg.details})</span>
                          </div>
                          <span style={{ fontWeight: 700, fontFamily: 'Outfit' }}>₹{reg.value.toFixed(1)} Cr ({reg.pct}%)</span>
                        </div>
                        <div className="health-bar-bg" style={{ width: '100%', height: '8px' }}>
                          <div className="health-bar-fill" style={{ width: `${reg.pct}%`, backgroundColor: reg.color }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Territory SIP Flow Share */}
                <div className="glass-card">
                  <div className="card-title-bar">
                    <div>
                      <h3 className="card-title-main" style={{ color: 'var(--color-success)' }}>Monthly SIP Mobilization Share</h3>
                      <span className="card-subtitle-main">Zonal monthly systematic plans incoming (₹ in Lakhs)</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '20px' }}>
                    {[
                      { name: "Karnataka", value: 5.2, pct: 40, color: "var(--color-success)", trend: "+14.8% MoM" },
                      { name: "Tamil Nadu", value: 4.1, pct: 31, color: "var(--color-info)", trend: "+11.2% MoM" },
                      { name: "Telangana", value: 1.8, pct: 14, color: "var(--color-purple)", trend: "+8.4% MoM" },
                      { name: "Kerala", value: 1.2, pct: 9, color: "var(--accent-gold)", trend: "+5.1% MoM" },
                      { name: "Andhra Pradesh", value: 0.8, pct: 6, color: "var(--color-danger)", trend: "-2.4% MoM" }
                    ].map((reg, i) => (
                      <div key={i}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '6px' }}>
                          <div>
                            <span style={{ fontWeight: 600 }}>{reg.name}</span>
                            <span className={`badge ${reg.trend.startsWith('+') ? 'badge-success' : 'badge-danger'}`} style={{ fontSize: '0.65rem', marginLeft: '10px', padding: '1px 4px' }}>{reg.trend}</span>
                          </div>
                          <span style={{ fontWeight: 700, fontFamily: 'Outfit' }}>₹{reg.value.toFixed(1)} Lakhs ({reg.pct}%)</span>
                        </div>
                        <div className="health-bar-bg" style={{ width: '100%', height: '8px' }}>
                          <div className="health-bar-fill" style={{ width: `${reg.pct}%`, backgroundColor: reg.color }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actionable Insights Banner */}
              <div className="action-banner" style={{ border: '1px solid rgba(255, 71, 87, 0.2)', background: 'linear-gradient(90deg, rgba(255, 71, 87, 0.05), rgba(0,0,0,0))' }}>
                <div className="banner-left">
                  <div className="banner-icon-box" style={{ backgroundColor: 'var(--color-danger-bg)', color: 'var(--color-danger)' }}>
                    <AlertTriangle style={{ width: '24px', height: '24px' }} />
                  </div>
                  <div className="banner-text-box">
                    <h4 style={{ color: 'var(--color-danger)' }}>Lagging Territory Zone Identified!</h4>
                    <p>Andhra Pradesh has recorded a **-2.4% MoM** decline in fresh SIP flow. Partner Vikram Sen (ARN-20459) reports training gaps.</p>
                  </div>
                </div>
                <button 
                  className="banner-action-btn" 
                  style={{ backgroundColor: 'var(--color-danger)' }}
                  onClick={() => {
                    setCampaignTemplate('ifa_activation');
                    setCampaignData({
                      clientName: 'Vikram Sen',
                      fundName: 'Shriram Hybrid Advantage Support',
                      note: `Dear Vikram, I noticed a slight dip in fresh systematic mobilizations this month. Let's arrange a customized product-training workshop for your advisory team this Friday to review Shriram Hybrid Advantage's resilient downside metrics.`,
                      customLink: 'https://shriramamc.in/mfd-portal/'
                    });
                    navigateTo('campaigns');
                  }}
                >
                  Draft Partner Pitch
                </button>
              </div>
            </div>
          )}

          {/* ==================== RM PERFORMANCE SCOREBOARD & TEAM LEADERBOARD ==================== */}
          {currentTab === 'performance' && (
            <div className="page-route">
              <div className="grid-metrics">
                <div className="glass-card" style={{ borderLeft: '4px solid var(--accent-gold)' }}>
                  <div className="metric-header">
                    <span className="metric-title" style={{ color: 'var(--accent-gold)' }}>Zonal Target</span>
                    <Target style={{ width: '20px', height: '20px', color: 'var(--accent-gold)' }} />
                  </div>
                  <div className="metric-value">₹120.0 Cr</div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '8px', display: 'block' }}>
                    Annual net fresh AUM inflow quota.
                  </span>
                </div>

                <div className="glass-card" style={{ borderLeft: '4px solid var(--color-success)' }}>
                  <div className="metric-header">
                    <span className="metric-title" style={{ color: 'var(--color-success)' }}>Actual AUM Achieved</span>
                    <Briefcase style={{ width: '20px', height: '20px', color: 'var(--color-success)' }} />
                  </div>
                  <div className="metric-value">₹118.9 Cr</div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '8px', display: 'block' }}>
                    99.1% of quota reached (+14.2% YoY growth).
                  </span>
                </div>

                <div className="glass-card" style={{ borderLeft: '4px solid var(--color-info)' }}>
                  <div className="metric-header">
                    <span className="metric-title" style={{ color: 'var(--color-info)' }}>Gap to 100% Target</span>
                    <TrendingUp style={{ width: '20px', height: '20px', color: 'var(--color-info)' }} />
                  </div>
                  <div className="metric-value" style={{ color: 'var(--accent-gold)' }}>₹1.1 Cr</div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '8px', display: 'block' }}>
                    Only 0.9% deficit remains. 21 days until deadline.
                  </span>
                </div>

                <div className="glass-card" style={{ borderLeft: '4px solid var(--color-purple)' }}>
                  <div className="metric-header">
                    <span className="metric-title" style={{ color: 'var(--color-purple)' }}>Current Ranking</span>
                    <Award style={{ width: '20px', height: '20px', color: 'var(--color-purple)' }} />
                  </div>
                  <div className="metric-value">#3 in South</div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '8px', display: 'block' }}>
                    Active pod leaderboards. Podium finish secured!
                  </span>
                </div>
              </div>

              <div className="analytics-grid" style={{ gridTemplateColumns: '1fr' }}>
                {/* Team Leaderboard */}
                <div className="glass-card">
                  <div className="card-title-bar">
                    <div>
                      <h3 className="card-title-main" style={{ color: 'var(--accent-gold)' }}>South Zone Relationship Managers Leaderboard</h3>
                      <span className="card-subtitle-main">Zonal pod achievements and targets ranking</span>
                    </div>
                    <button 
                      className="fund-btn fund-btn-outline" 
                      style={{ fontSize: '0.75rem', padding: '6px 12px', border: '1px solid var(--color-success)', color: 'var(--color-success)' }}
                      onClick={() => {
                        setChatInput("How can I close the ₹1.1 Crore AUM gap and overtake Vikram Rathore to reach Rank #2 in the RM leaderboard?");
                        navigateTo('chatbot');
                      }}
                    >
                      <Sparkles style={{ width: '12px', height: '12px', marginRight: '6px', display: 'inline' }} />
                      Ask AI Strategy
                    </button>
                  </div>

                  <div className="table-responsive" style={{ marginTop: '20px' }}>
                    <table className="premium-table">
                      <thead>
                        <tr>
                          <th>Zone Rank</th>
                          <th>Relationship Manager</th>
                          <th>Assigned Territory</th>
                          <th>AUM Achieved</th>
                          <th>Target Allocation</th>
                          <th>Quota Achievement Rate</th>
                          <th>Awards & Badges</th>
                        </tr>
                      </thead>
                      <tbody>
                        {DATA.rmPerformance.teamLeaderboard.map((rm, i) => {
                          const isSelf = rm.name.includes("You");
                          return (
                            <tr key={i} style={isSelf ? { backgroundColor: 'rgba(255, 180, 0, 0.05)', border: '1px solid rgba(255,180,0,0.15)' } : {}}>
                              <td style={{ fontWeight: 700, color: rm.rank === 1 ? '#FBBF24' : rm.rank === 2 ? '#9CA3AF' : rm.rank === 3 ? '#F59E0B' : 'var(--text-muted)' }}>
                                {rm.rank === 1 ? '🥇 Rank 1' : rm.rank === 2 ? '🥈 Rank 2' : rm.rank === 3 ? '🥉 Rank 3' : `Rank ${rm.rank}`}
                              </td>
                              <td style={{ fontWeight: isSelf ? 700 : 500 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                  <div className="avatar" style={{ width: '30px', height: '30px', fontSize: '0.75rem', backgroundColor: isSelf ? 'var(--accent-gold)' : 'var(--bg-tertiary)', color: isSelf ? '#ffffff' : 'var(--text-secondary)' }}>{rm.avatar}</div>
                                  <span>{rm.name}</span>
                                </div>
                              </td>
                              <td>{rm.region}</td>
                              <td style={{ fontFamily: 'Outfit', fontWeight: 600 }}>₹{rm.aum.toFixed(1)} Cr</td>
                              <td style={{ fontFamily: 'Outfit' }}>₹{rm.target.toFixed(1)} Cr</td>
                              <td>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                  <div className="health-bar-bg" style={{ width: '80px', height: '6px' }}>
                                    <div className="health-bar-fill" style={{ width: `${Math.min(rm.achievement, 100)}%`, backgroundColor: rm.achievement >= 100 ? 'var(--color-success)' : 'var(--accent-gold)' }}></div>
                                  </div>
                                  <span style={{ fontWeight: 700, color: rm.achievement >= 100 ? 'var(--color-success)' : 'var(--accent-gold)' }}>{rm.achievement}%</span>
                                </div>
                              </td>
                              <td>
                                {rm.achievement >= 100 ? (
                                  <span className="badge badge-success" style={{ padding: '3px 8px' }}>🎯 Quota Completed</span>
                                ) : (
                                  <span className="badge badge-warning" style={{ padding: '3px 8px' }}>⚡ Achiever Track</span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================== SUPER ADMIN PORTALS ==================== */}

          {/* 1. ADMIN COMMAND CENTER DASHBOARD */}
          {currentTab === 'admin_dashboard' && (
            <div className="page-route">
              <div className="grid-metrics">
                <div className="glass-card" style={{ borderLeft: '4px solid var(--accent-gold)' }}>
                  <div className="metric-header">
                    <span className="metric-title" style={{ color: 'var(--accent-gold)' }}>Global Platform AUM</span>
                    <Briefcase style={{ width: '20px', height: '20px', color: 'var(--accent-gold)' }} />
                  </div>
                  <div className="metric-value">₹4,820 Cr</div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '8px', display: 'block' }}>
                    Aggregate active assets across all zones
                  </span>
                </div>

                <div className="glass-card" style={{ borderLeft: '4px solid var(--color-success)' }}>
                  <div className="metric-header">
                    <span className="metric-title" style={{ color: 'var(--color-success)' }}>Active Zonal IFAs</span>
                    <Users style={{ width: '20px', height: '20px', color: 'var(--color-success)' }} />
                  </div>
                  <div className="metric-value">{distributorsList.length}</div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '8px', display: 'block' }}>
                    Registered Mutual Fund Distributors
                  </span>
                </div>

                <div className="glass-card" style={{ borderLeft: '4px solid var(--color-info)' }}>
                  <div className="metric-header">
                    <span className="metric-title" style={{ color: 'var(--color-info)' }}>System Core Latency</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span className="pulse-indicator" style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981', boxShadow: '0 0 8px #10b981' }}></span>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#10b981' }}>Core OK</span>
                    </div>
                  </div>
                  <div className="metric-value">42 ms</div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '8px', display: 'block' }}>
                    Gateway response & DB roundtrip
                  </span>
                </div>

                <div className="glass-card" style={{ borderLeft: '4px solid var(--color-purple)' }}>
                  <div className="metric-header">
                    <span className="metric-title" style={{ color: 'var(--color-purple)' }}>API Request Load</span>
                    <TrendingUp style={{ width: '20px', height: '20px', color: 'var(--color-purple)' }} />
                  </div>
                  <div className="metric-value">86.4K <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>/ hr</span></div>
                  <div style={{ width: '100%', backgroundColor: 'var(--bg-primary)', height: '4px', borderRadius: '2px', marginTop: '8px' }}>
                    <div style={{ width: '64%', backgroundColor: 'var(--color-purple)', height: '100%', borderRadius: '2px' }}></div>
                  </div>
                </div>
              </div>

              <div className="split-analytics">
                <div className="glass-card" style={{ flex: 1.5 }}>
                  <div className="card-title-bar">
                    <div>
                      <h3 className="card-title-main" style={{ color: 'var(--accent-gold)' }}>Live Core Platform Traffic</h3>
                      <span className="card-subtitle-main">API request workload logs analyzed over 24-hour interval</span>
                    </div>
                  </div>
                  <div className="chart-container" style={{ height: '300px', marginTop: '20px' }}>
                    <Bar 
                      data={{
                        labels: ['10 AM', '11 AM', '12 PM', '1 PM', '2 PM', '3 PM', '4 PM'],
                        datasets: [
                          {
                            label: 'Security API Requests',
                            data: [12400, 18900, 24000, 16000, 29000, 32000, 28000],
                            backgroundColor: 'rgba(37, 99, 235, 0.7)',
                            borderColor: 'var(--color-info)',
                            borderWidth: 1,
                            borderRadius: 4
                          },
                          {
                            label: 'Calculations Sim Workload',
                            data: [8200, 14200, 19500, 12000, 21000, 28600, 22000],
                            backgroundColor: 'rgba(194, 65, 12, 0.7)',
                            borderColor: 'var(--accent-gold)',
                            borderWidth: 1,
                            borderRadius: 4
                          }
                        ]
                      }}
                      options={{
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                          legend: { labels: { color: 'var(--text-primary)', font: { family: 'Outfit', size: 11 } } }
                        },
                        scales: {
                          x: { grid: { color: 'var(--glass-border)' }, ticks: { color: 'var(--text-secondary)' } },
                          y: { grid: { color: 'var(--glass-border)' }, ticks: { color: 'var(--text-secondary)' } }
                        }
                      }}
                    />
                  </div>
                </div>

                <div className="glass-card" style={{ flex: 1 }}>
                  <div className="card-title-bar">
                    <div>
                      <h3 className="card-title-main" style={{ color: 'var(--color-success)' }}>Microservices Operational Matrix</h3>
                      <span className="card-subtitle-main">Core services status and health checks</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '20px' }}>
                    {[
                      { name: 'ARN Central Registry Engine', status: 'Online', time: '100.0%', color: 'var(--color-success)' },
                      { name: 'Vantage Point Recommendation Engine', status: 'Online', time: '99.98%', color: 'var(--color-success)' },
                      { name: 'Interactive NLP Chatbot Broker', status: 'Online', time: '100.0%', color: 'var(--color-success)' },
                      { name: 'Compounding Roadmap Simulator', status: 'Online', time: '99.95%', color: 'var(--color-success)' },
                      { name: 'Shriram SMS Campaign Gateway', status: 'Online', time: '98.42%', color: 'var(--color-success)' }
                    ].map((srv, i) => (
                      <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', border: '1px solid var(--glass-border)', borderRadius: '8px', backgroundColor: 'var(--bg-primary)' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                          <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)' }}>{srv.name}</span>
                          <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>SLA Uptime: {srv.time}</span>
                        </div>
                        <span className="badge badge-success" style={{ padding: '3px 8px', fontSize: '0.7rem', backgroundColor: 'rgba(16,185,129,0.1)', color: '#10b981', border: '1px solid rgba(16,185,129,0.2)' }}>{srv.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. ONBOARDING APPROVALS DESK */}
          {currentTab === 'admin_approvals' && (
            <div className="page-route">
              <div className="glass-card">
                <div className="card-title-bar">
                  <div>
                    <h3 className="card-title-main" style={{ color: 'var(--color-info)' }}>Distributor Onboarding Registrations</h3>
                    <span className="card-subtitle-main">Pending credentials review & ARN broker authorization desk</span>
                  </div>
                  <span className="badge badge-info" style={{ padding: '6px 12px', fontSize: '0.75rem', fontWeight: 700 }}>
                    {pendingApprovals.length} Pending Review
                  </span>
                </div>

                {pendingApprovals.length === 0 ? (
                  <div style={{ padding: '80px 20px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px' }}>
                    <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: 'rgba(16,185,129,0.1)', color: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <CheckCircle style={{ width: '32px', height: '32px' }} />
                    </div>
                    <h4 style={{ color: 'var(--text-primary)' }}>All Clear! No pending registrations</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', maxWidth: '400px', margin: 0 }}>
                      All distributor onboarding applications are approved and mapped to their respective regional managers.
                    </p>
                  </div>
                ) : (
                  <div className="table-responsive" style={{ marginTop: '20px' }}>
                    <table className="premium-table">
                      <thead>
                        <tr>
                          <th>Applicant Name</th>
                          <th>ARN ID</th>
                          <th>City & State</th>
                          <th>Region</th>
                          <th>Experience</th>
                          <th>Registered Date</th>
                          <th style={{ textAlign: 'center' }}>Operations</th>
                        </tr>
                      </thead>
                      <tbody>
                        {pendingApprovals.map((pa) => (
                          <tr key={pa.id}>
                            <td>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <div className="avatar" style={{ width: '32px', height: '32px', fontSize: '0.8rem', backgroundColor: 'rgba(59, 130, 246, 0.1)', color: 'var(--color-info)', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
                                  {pa.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                                </div>
                                <div>
                                  <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{pa.name}</div>
                                  <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{pa.phone}</div>
                                </div>
                              </div>
                            </td>
                            <td style={{ fontWeight: 700, color: 'var(--accent-gold)', fontFamily: 'Outfit' }}>{pa.arn}</td>
                            <td>{pa.city}, {pa.state}</td>
                            <td><span className="badge badge-info" style={{ textTransform: 'uppercase', fontSize: '0.65rem' }}>{pa.region}</span></td>
                            <td style={{ fontWeight: 600 }}>{pa.experience}</td>
                            <td style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{pa.requestedDate}</td>
                            <td style={{ textAlign: 'center' }}>
                              <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                                <button 
                                  className="fund-btn fund-btn-primary" 
                                  style={{ padding: '6px 12px', fontSize: '0.75rem', backgroundColor: 'var(--color-success)', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '4px' }}
                                  onClick={() => {
                                    const approvedItem = pendingApprovals.find(p => p.id === pa.id);
                                    if (approvedItem) {
                                      const newDist = {
                                        id: 'D' + String(distributorsList.length + 1).padStart(3, '0'),
                                        name: approvedItem.name,
                                        initials: approvedItem.name.split(' ').map(n => n[0]).join('').toUpperCase() || 'IF',
                                        arnNumber: approvedItem.arn,
                                        city: approvedItem.city,
                                        state: approvedItem.state,
                                        aumManaged: 2.5,
                                        sipBook: 0.15,
                                        activeClients: 42,
                                        growthTrend: "up",
                                        wellnessScore: 88,
                                        rank: distributorsList.length + 1
                                      };
                                      setDistributorsList([...distributorsList, newDist]);
                                      setPendingApprovals(pendingApprovals.filter(p => p.id !== pa.id));
                                      
                                      const newLog = {
                                        id: auditLogs.length + 1,
                                        time: new Date().toTimeString().split(' ')[0],
                                        type: 'SUCCESS',
                                        message: `APPROVED: ${approvedItem.name} (${approvedItem.arn}) onboarded and mapped to ${approvedItem.region} RM book.`
                                      };
                                      setAuditLogs(prev => [newLog, ...prev]);
                                    }
                                  }}
                                >
                                  <ShieldCheck style={{ width: '12px', height: '12px' }} />
                                  Approve
                                </button>
                                <button 
                                  className="fund-btn fund-btn-outline" 
                                  style={{ padding: '6px 12px', fontSize: '0.75rem', color: 'var(--color-danger)', border: '1px solid var(--color-danger)', backgroundColor: 'rgba(255, 71, 87, 0.05)', display: 'flex', alignItems: 'center', gap: '4px' }}
                                  onClick={() => {
                                    const declinedItem = pendingApprovals.find(p => p.id === pa.id);
                                    if (declinedItem) {
                                      setPendingApprovals(pendingApprovals.filter(p => p.id !== pa.id));
                                      
                                      const newLog = {
                                        id: auditLogs.length + 1,
                                        time: new Date().toTimeString().split(' ')[0],
                                        type: 'WARNING',
                                        message: `DECLINED: ${declinedItem.name} (${declinedItem.arn}) registration was rejected by SuperAdmin.`
                                      };
                                      setAuditLogs(prev => [newLog, ...prev]);
                                    }
                                  }}
                                >
                                  <XCircle style={{ width: '12px', height: '12px' }} />
                                  Decline
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 3. POLICY CONTROLLER SLIDERS */}
          {currentTab === 'admin_policies' && (
            <div className="page-route">
              <div className="analytics-grid">
                <div className="glass-card" style={{ flex: 1.2 }}>
                  <div className="card-title-bar">
                    <div>
                      <h3 className="card-title-main" style={{ color: 'var(--color-purple)' }}>Global Yield and Simulation Policies</h3>
                      <span className="card-subtitle-main">Adjust platform calculation rates and commission coefficients</span>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginTop: '30px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>Default SIP Interest Projection Rate (%)</label>
                        <span style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-purple)', fontFamily: 'Outfit' }}>{policyRates.defaultSipInterest}%</span>
                      </div>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Sets the baseline rate populated in the MFD Step-Up compound simulator.</span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <input 
                          type="range" 
                          min="5" 
                          max="20" 
                          step="0.5"
                          value={policyRates.defaultSipInterest}
                          onChange={(e) => {
                            const val = parseFloat(e.target.value);
                            setPolicyRates({...policyRates, defaultSipInterest: val});
                            
                            const newLog = {
                              id: auditLogs.length + 1,
                              time: new Date().toTimeString().split(' ')[0],
                              type: 'DATA',
                              message: `POLICY: Default SIP compound calculation projection rate updated to ${val}%.`
                            };
                            setAuditLogs(prev => [newLog, ...prev]);
                          }}
                          style={{ width: '100%', height: '6px', outline: 'none', accentColor: 'var(--color-purple)', cursor: 'pointer' }}
                        />
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>Default Annual SIP Step-up Rate (%)</label>
                        <span style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-purple)', fontFamily: 'Outfit' }}>{policyRates.defaultStepUpPercent}%</span>
                      </div>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Sets the starting step-up percentage default for MFD wealth goals calculator.</span>
                      <input 
                        type="range" 
                        min="2" 
                        max="25" 
                        step="1"
                        value={policyRates.defaultStepUpPercent}
                        onChange={(e) => {
                          const val = parseInt(e.target.value);
                          setPolicyRates({...policyRates, defaultStepUpPercent: val});
                          
                          const newLog = {
                            id: auditLogs.length + 1,
                            time: new Date().toTimeString().split(' ')[0],
                            type: 'DATA',
                            message: `POLICY: Baseline Annual SIP step-up rate updated to ${val}%.`
                          };
                          setAuditLogs(prev => [newLog, ...prev]);
                        }}
                        style={{ width: '100%', height: '6px', outline: 'none', accentColor: 'var(--color-purple)', cursor: 'pointer' }}
                      />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>Trail Commission Base Multiplier (x)</label>
                        <span style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-purple)', fontFamily: 'Outfit' }}>{policyRates.trailCommissionMultiplier}x</span>
                      </div>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Adjusts the aggregate commission index scale shown on MFD revenue models.</span>
                      <input 
                        type="range" 
                        min="0.5" 
                        max="2.5" 
                        step="0.1"
                        value={policyRates.trailCommissionMultiplier}
                        onChange={(e) => {
                          const val = parseFloat(e.target.value);
                          setPolicyRates({...policyRates, trailCommissionMultiplier: val});
                          
                          const newLog = {
                            id: auditLogs.length + 1,
                            time: new Date().toTimeString().split(' ')[0],
                            type: 'SECURITY',
                            message: `SYSTEM: Trail Commission Coefficient Multiplier updated to ${val}x.`
                          };
                          setAuditLogs(prev => [newLog, ...prev]);
                        }}
                        style={{ width: '100%', height: '6px', outline: 'none', accentColor: 'var(--color-purple)', cursor: 'pointer' }}
                      />
                    </div>
                  </div>
                </div>

                <div className="glass-card" style={{ flex: 1 }}>
                  <div className="card-title-bar">
                    <div>
                      <h3 className="card-title-main" style={{ color: 'var(--accent-gold)' }}>Central Campaign Templates</h3>
                      <span className="card-subtitle-main">Edit the dynamic templates broadcast by MFDs</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '20px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Default Client SMS/WhatsApp Copywriter</label>
                      <textarea 
                        rows="4" 
                        value={policyRates.marketingTemplate}
                        onChange={(e) => setPolicyRates({...policyRates, marketingTemplate: e.target.value})}
                        style={{
                          width: '100%',
                          padding: '12px',
                          borderRadius: '8px',
                          border: '1px solid var(--glass-border)',
                          backgroundColor: 'var(--bg-primary)',
                          color: 'var(--text-primary)',
                          fontSize: '0.8rem',
                          lineHeight: '1.4',
                          outline: 'none',
                          resize: 'none',
                          fontFamily: 'inherit'
                        }}
                      />
                      <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Use `{'{name}'}` token to represent dynamic client identity during compilation.</span>
                    </div>

                    <button 
                      className="fund-btn fund-btn-primary"
                      style={{ padding: '10px', fontSize: '0.8rem' }}
                      onClick={() => {
                        const newLog = {
                          id: auditLogs.length + 1,
                          time: new Date().toTimeString().split(' ')[0],
                          type: 'SUCCESS',
                          message: `CAMPAIGN: Master Campaign marketing template updated and dispatched successfully.`
                        };
                        setAuditLogs(prev => [newLog, ...prev]);
                        alert("Marketing campaign template saved successfully!");
                      }}
                    >
                      Commit Template Upgrades
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 4. REAL-TIME SECURITY AND AUDIT LOG FEED */}
          {currentTab === 'admin_logs' && (
            <div className="page-route">
              <div className="glass-card">
                <div className="card-title-bar">
                  <div>
                    <h3 className="card-title-main" style={{ color: 'var(--color-success)' }}>Cryptographic Audit Logs Console</h3>
                    <span className="card-subtitle-main">Live streaming server logs tracking operations, data adjustments, and access authorization</span>
                  </div>
                  <button 
                    className="fund-btn fund-btn-outline" 
                    style={{ fontSize: '0.75rem', padding: '6px 12px', color: 'var(--color-success)', border: '1px solid var(--color-success)', display: 'flex', alignItems: 'center', gap: '6px' }}
                    onClick={() => {
                      const mockMsgs = [
                        { type: 'INFO', msg: 'Zonal memory caches cleared. Synced 4 active geographical clusters.' },
                        { type: 'SECURITY', msg: 'IP Address 192.168.105.41 flagged: 3 unsuccessful login attempts.' },
                        { type: 'DATA', msg: 'Bulk batch execution resolved: 14 lapsed SIP mandates marked terminated.' },
                        { type: 'CAMPAIGN', msg: 'Shared Campaign TAX_HARVESTING shared to 41 clients by MFD Nilesh Shah (ARN-22941)' },
                        { type: 'INFO', msg: 'API Gateway workload peak detected: 142.6K req/hr. Autoscaling initialized.' }
                      ];
                      const sel = mockMsgs[Math.floor(Math.random() * mockMsgs.length)];
                      const newLog = {
                        id: auditLogs.length + 1,
                        time: new Date().toTimeString().split(' ')[0],
                        type: sel.type,
                        message: sel.msg
                      };
                      setAuditLogs(prev => [newLog, ...prev]);
                    }}
                  >
                    <RefreshCw style={{ width: '12px', height: '12px' }} />
                    Simulate Live Feed
                  </button>
                </div>

                <div 
                  style={{
                    marginTop: '20px',
                    borderRadius: '8px',
                    border: '1px solid var(--glass-border)',
                    backgroundColor: '#0a0f1d',
                    padding: '20px',
                    fontFamily: 'Courier New, monospace',
                    height: '450px',
                    overflowY: 'auto',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                    boxShadow: 'inset 0 4px 12px rgba(0,0,0,0.5)'
                  }}
                >
                  {auditLogs.map((log) => {
                    let badgeCol = '#4b5563';
                    let badgeBg = 'rgba(75, 85, 99, 0.15)';
                    let textCol = '#e2e8f0';

                    if (log.type === 'SECURITY') {
                      badgeCol = '#ef4444';
                      badgeBg = 'rgba(239, 68, 68, 0.15)';
                    } else if (log.type === 'DATA') {
                      badgeCol = '#3b82f6';
                      badgeBg = 'rgba(59, 130, 246, 0.15)';
                    } else if (log.type === 'CAMPAIGN') {
                      badgeCol = '#a855f7';
                      badgeBg = 'rgba(168, 85, 247, 0.15)';
                    } else if (log.type === 'SUCCESS') {
                      badgeCol = '#10b981';
                      badgeBg = 'rgba(16, 185, 129, 0.15)';
                    } else if (log.type === 'WARNING') {
                      badgeCol = '#f59e0b';
                      badgeBg = 'rgba(245, 158, 11, 0.15)';
                    }

                    return (
                      <div 
                        key={log.id} 
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '14px',
                          fontSize: '0.8rem',
                          borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                          paddingBottom: '8px'
                        }}
                      >
                        <span style={{ color: '#64748b', whiteSpace: 'nowrap', userSelect: 'none' }}>[{log.time}]</span>
                        <span 
                          style={{
                            padding: '2px 6px',
                            borderRadius: '4px',
                            fontSize: '0.65rem',
                            fontWeight: 700,
                            color: badgeCol,
                            backgroundColor: badgeBg,
                            border: `1px solid rgba(${badgeCol === '#ef4444' ? '239,68,68' : badgeCol === '#3b82f6' ? '59,130,246' : badgeCol === '#a855f7' ? '168,85,247' : badgeCol === '#10b981' ? '16,185,129' : '245,158,11'}, 0.25)`,
                            whiteSpace: 'nowrap',
                            textAlign: 'center',
                            minWidth: '76px'
                          }}
                        >
                          {log.type}
                        </span>
                        <span style={{ color: textCol, lineHeight: '1.4' }}>{log.message}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

        </div>
      </main>

      {/* ==================== CLIENT DETAILS DIALOG MODAL ==================== */}
      {activeClientModal && (
        <div className="modal-overlay active">
          <div className="modal-content">
            <button className="modal-close" onClick={() => { setActiveClientModal(null); setIsEditingClient(false); setEditClientData(null); }}>
              <X style={{ width: '20px', height: '20px' }} />
            </button>
            
            {isEditingClient && editClientData ? (
              <form onSubmit={handleEditClientSave} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <h3 style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '12px', color: 'var(--accent-gold)' }}>Edit Client Profile</h3>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                  <div>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Full Name</label>
                    <input 
                      type="text" 
                      className="search-input" 
                      style={{ paddingLeft: '16px' }}
                      value={editClientData.name}
                      onChange={(e) => setEditClientData({...editClientData, name: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Phone Number</label>
                    <input 
                      type="text" 
                      className="search-input" 
                      style={{ paddingLeft: '16px' }}
                      value={editClientData.phone}
                      onChange={(e) => setEditClientData({...editClientData, phone: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                  <div>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>City</label>
                    <input 
                      type="text" 
                      className="search-input" 
                      style={{ paddingLeft: '16px' }}
                      value={editClientData.city}
                      onChange={(e) => setEditClientData({...editClientData, city: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Risk Profile</label>
                    <select 
                      className="compare-dropdown"
                      value={editClientData.riskProfile}
                      onChange={(e) => setEditClientData({...editClientData, riskProfile: e.target.value})}
                    >
                      <option value="Aggressive">Aggressive</option>
                      <option value="Moderate">Moderate</option>
                      <option value="Conservative">Conservative</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                  <div>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Total AUM Managed (in Lakhs)</label>
                    <input 
                      type="number" 
                      step="0.1"
                      className="search-input" 
                      style={{ paddingLeft: '16px' }}
                      value={editClientData.aum}
                      onChange={(e) => setEditClientData({...editClientData, aum: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Monthly SIP Amount (₹)</label>
                    <input 
                      type="number" 
                      className="search-input" 
                      style={{ paddingLeft: '16px' }}
                      value={editClientData.sipAmount}
                      onChange={(e) => setEditClientData({...editClientData, sipAmount: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Compliance Status (KYC)</label>
                  <select 
                    className="compare-dropdown"
                    value={editClientData.kycStatus}
                    onChange={(e) => setEditClientData({...editClientData, kycStatus: e.target.value})}
                  >
                    <option value="valid">KYC Compliant (Valid)</option>
                    <option value="expiring">KYC Expiring Soon</option>
                    <option value="lapsed">KYC Lapsed / Blocked</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Investment Goals (comma-separated)</label>
                  <input 
                    type="text" 
                    className="search-input" 
                    style={{ paddingLeft: '16px' }}
                    value={editClientData.goalsString}
                    onChange={(e) => setEditClientData({...editClientData, goalsString: e.target.value})}
                  />
                </div>

                <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
                  <button type="submit" className="fund-btn fund-btn-primary" style={{ padding: '12px' }}>
                    Save Changes
                  </button>
                  <button 
                    type="button" 
                    className="fund-btn fund-btn-outline" 
                    style={{ padding: '12px' }}
                    onClick={() => { setIsEditingClient(false); setEditClientData(null); }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <>
                <div className="client-detail-header">
                  <div className="client-detail-avatar">{activeClientModal.initials}</div>
                  <div className="client-detail-identity">
                    <h3>{activeClientModal.name}</h3>
                    <div className="client-detail-meta">
                      <span><MapPin style={{ width: '14px', height: '14px', display: 'inline', marginRight: '4px' }} />{activeClientModal.city}</span>
                      <span><PhoneIcon style={{ width: '14px', height: '14px', display: 'inline', marginRight: '4px' }} />{activeClientModal.phone}</span>
                    </div>
                  </div>
                </div>

                <div className="client-detail-grid">
                  <div className="client-detail-card">
                    <div className="client-detail-card-label">Total AUM</div>
                    <div className="client-detail-card-value" style={{ color: 'var(--accent-gold)' }}>₹{activeClientModal.aum.toFixed(1)}L</div>
                  </div>
                  <div className="client-detail-card">
                    <div className="client-detail-card-label">Active Monthly SIP</div>
                    <div className="client-detail-card-value">₹{activeClientModal.sipAmount.toLocaleString('en-IN')}</div>
                  </div>
                  <div className="client-detail-card">
                    <div className="client-detail-card-label">Portfolio Return</div>
                    <div className="client-detail-card-value" style={{ color: 'var(--color-success)' }}>+{activeClientModal.portfolioReturn}%</div>
                  </div>
                </div>

                <div className="client-sections-split">
                  <div className="client-detail-card" style={{ backgroundColor: 'transparent' }}>
                    <h4 style={{ marginBottom: '12px' }}>Fund Allocations</h4>
                    <div className="table-responsive">
                      <table className="premium-table">
                        <thead>
                          <tr>
                            <th>Fund Name</th>
                            <th>Weight</th>
                            <th>Value</th>
                          </tr>
                        </thead>
                        <tbody>
                          {activeClientModal.funds.map((f, i) => (
                            <tr key={i}>
                              <td style={{ padding: '10px 8px', fontWeight: 600, color: 'var(--accent-gold)' }}>{f.name}</td>
                              <td style={{ padding: '10px 8px' }}>{f.allocation}%</td>
                              <td style={{ padding: '10px 8px', fontFamily: 'Outfit' }}>₹{f.value.toFixed(2)}L</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {/* AI Action Nudges */}
                    <div className="client-detail-card" style={{ padding: '16px', borderRadius: '12px', border: '1px solid var(--glass-border)', background: 'var(--bg-secondary)', boxShadow: 'var(--glass-shadow)' }}>
                      <h4 style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-gold)' }}>
                        <Lightbulb style={{ width: '16px', height: '16px' }} />
                        AI Action Nudges
                      </h4>
                      <div className="nudges-list">
                        {activeClientModal.insights && activeClientModal.insights.map((ins, i) => (
                          <div className="nudge-item" style={{ padding: '10px', marginBottom: '8px' }} key={i}>
                            <div className="nudge-icon" style={{ color: 'var(--accent-gold)', backgroundColor: 'rgba(255,180,0,0.1)', padding: '4px', borderRadius: '4px' }}>
                              <Lightbulb style={{ width: '14px', height: '14px' }} />
                            </div>
                            <div className="nudge-content">
                              <span className="nudge-desc" style={{ fontSize: '0.75rem' }}>{ins}</span>
                              <a 
                                onClick={() => triggerWhatsappNudge({ name: activeClientModal.name, insight: ins })}
                                className="nudge-action-link" 
                                style={{ fontSize: '0.7rem', cursor: 'pointer' }}
                              >
                                Send WhatsApp Reminder <ArrowRight style={{ width: '10px', height: '10px' }} />
                              </a>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* AI Portfolio Health & Risk Audit Card */}
                    <div className="client-detail-card" style={{ 
                      padding: '16px', 
                      borderRadius: '12px', 
                      border: '1px solid rgba(217, 119, 6, 0.15)', 
                      background: 'linear-gradient(135deg, var(--bg-secondary) 0%, rgba(255, 248, 230, 0.4) 100%)', 
                      boxShadow: 'var(--glass-shadow)' 
                    }}>
                      <h4 style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-primary)' }}>
                        <Sparkles style={{ width: '16px', height: '16px', color: 'var(--accent-gold)' }} />
                        AI Portfolio Health & Risk Audit
                      </h4>
                      
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          {/* Circle Health Indicator */}
                          <div style={{
                            width: '46px',
                            height: '46px',
                            borderRadius: '50%',
                            background: `conic-gradient(${activeClientModal.healthScore > 80 ? '#00C896' : activeClientModal.healthScore > 50 ? '#FFB400' : '#FF6B6B'} ${activeClientModal.healthScore * 3.6}deg, var(--bg-tertiary) 0deg)`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}>
                            <div style={{
                              width: '38px',
                              height: '38px',
                              borderRadius: '50%',
                              backgroundColor: 'var(--bg-secondary)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontWeight: 'bold',
                              fontSize: '0.8rem',
                              color: 'var(--text-primary)'
                            }}>
                              {activeClientModal.healthScore}%
                            </div>
                          </div>
                        </div>
                        <div>
                          <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Portfolio Health Index</div>
                          <div style={{ 
                            fontSize: '0.8rem', 
                            fontWeight: 'bold', 
                            color: activeClientModal.healthScore > 80 ? 'var(--color-success)' : activeClientModal.healthScore > 50 ? 'var(--accent-gold)' : 'var(--color-danger)'
                          }}>
                            {activeClientModal.healthScore > 80 ? 'Excellent Health' : activeClientModal.healthScore > 50 ? 'Moderate Drift Alert' : 'Rebalancing Required'}
                          </div>
                        </div>
                      </div>

                      <div style={{ fontSize: '0.75rem', lineHeight: '1.4', color: 'var(--text-secondary)', padding: '10px', backgroundColor: 'rgba(255, 255, 255, 0.7)', borderRadius: '6px', border: '1px dashed var(--glass-border)', marginBottom: '12px' }}>
                        <strong>AI Strategic Assessment:</strong><br />
                        {activeClientModal.riskProfile === 'Aggressive' && (
                          <span>Current equity concentration is 100% of mapped corpus (High concentration in Small/Mid cap). Overweight in hyper-growth assets exposes client to short-term cyclical drawdowns. Recommend lock-in of 15% gains to Shriram Flexi Cap Fund to stabilize core capital.</span>
                        )}
                        {activeClientModal.riskProfile === 'Moderate' && (
                          <span>Portfolio exhibits asset allocation drift. Cash and debt reserves comprise 50%, which drags aggregate portfolio yield in a strong macroeconomic climate. Tactical equity step-up of 10% is recommended via active SIPs into Shriram Flexi Cap.</span>
                        )}
                        {activeClientModal.riskProfile === 'Conservative' && (
                          <span>Client capital is highly preserved, but has a 97% probability of trailing long-term retail inflation (+6.0% CAGR). A strategic allocation of 12% to Shriram Balanced Advantage Fund would hedge inflation risk with controlled drawdowns.</span>
                        )}
                        {!['Aggressive', 'Moderate', 'Conservative'].includes(activeClientModal.riskProfile) && (
                          <span>Asset distribution aligns well with basic parameters. Periodic compliance check indicates active KYC status. Next portfolio rebalancing event is scheduled in 45 days.</span>
                        )}
                      </div>

                      {/* Micro Allocation targets */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.7rem', marginBottom: '12px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                          <span>Current vs Target Equity:</span>
                          <span style={{ fontWeight: 600 }}>
                            {activeClientModal.riskProfile === 'Aggressive' ? '100% / 80%' : activeClientModal.riskProfile === 'Moderate' ? '50% / 65%' : '0% / 15%'}
                          </span>
                        </div>
                        <div style={{ width: '100%', height: '6px', backgroundColor: 'var(--bg-tertiary)', borderRadius: '3px', overflow: 'hidden', display: 'flex' }}>
                          <div style={{ 
                            width: activeClientModal.riskProfile === 'Aggressive' ? '100%' : activeClientModal.riskProfile === 'Moderate' ? '50%' : '5%', 
                            height: '100%', 
                            backgroundColor: 'var(--accent-gold)' 
                          }} />
                        </div>
                      </div>

                      <button 
                        type="button"
                        onClick={() => {
                          const proposalText = `AI REBALANCE PROPOSAL for ${activeClientModal.name}:\n\nTarget asset reallocation generated by Shriram AI Co-Strategist:\n- Risk Class: ${activeClientModal.riskProfile}\n- Health Score: ${activeClientModal.healthScore}%\n\nAction Plan:\n${
                            activeClientModal.riskProfile === 'Aggressive' 
                            ? 'Trimming 15% Small/Mid Cap exposure into Shriram Flexi Cap to anchor portfolio volatility.' 
                            : activeClientModal.riskProfile === 'Moderate'
                            ? 'Scaling Equity exposure by +15% using monthly SIP allocations to capture active market trends.'
                            : 'Deploying 12% allocation into Shriram Balanced Advantage Fund to safeguard against persistent inflation drag.'
                          }\n\nGenerated via Shriram AMC MFD Intelligence Portal.`;
                          navigator.clipboard.writeText(proposalText);
                          alert("AI Rebalancing Proposal copied to clipboard successfully!");
                        }}
                        className="fund-btn" 
                        style={{ width: '100%', padding: '6px 12px', fontSize: '0.7rem', height: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', border: '1px solid var(--accent-gold)', color: 'var(--accent-gold)', background: 'transparent' }}
                      >
                        <Sparkles style={{ width: '12px', height: '12px' }} />
                        Copy Rebalance Proposal
                      </button>
                    </div>
                  </div>
                </div>

                {/* Visual Goal Tracking & Milestones */}
                <div style={{ marginTop: '24px' }}>
                  <h4 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-primary)' }}>
                    <Target style={{ width: '18px', height: '18px', color: 'var(--color-success)' }} />
                    Visual Goal Tracking
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
                    {activeClientModal.goals && activeClientModal.goals.map((goal, i) => {
                      // Mocking goal target amounts for demo
                      let targetAmount = 50; // default 50L
                      if (goal.includes('Retirement')) targetAmount = 200;
                      else if (goal.includes('Education')) targetAmount = 80;
                      else if (goal.includes('Home')) targetAmount = 150;
                      
                      const progress = Math.min(100, Math.round((activeClientModal.aum / targetAmount) * 100));
                      
                      return (
                        <div key={i} className="glass-card" style={{ padding: '16px', borderRadius: '10px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                            <span style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.9rem' }}>{goal}</span>
                            <span style={{ color: 'var(--color-success)', fontWeight: 700, fontSize: '0.9rem' }}>{progress}%</span>
                          </div>
                          <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--bg-tertiary)', borderRadius: '4px', overflow: 'hidden', marginBottom: '8px' }}>
                            <div style={{ width: `${progress}%`, height: '100%', backgroundColor: 'var(--color-success)', borderRadius: '4px' }} />
                          </div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                            Current: ₹{activeClientModal.aum}L / Target: ₹{targetAmount}L
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', marginTop: '30px', paddingTop: '20px', borderTop: '1px solid var(--glass-border)' }}>
                  <button 
                    className="download-btn fund-btn fund-btn-primary" 
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', maxWidth: '200px' }}
                    onClick={() => window.print()}
                  >
                    <FileText style={{ width: '16px', height: '16px' }} />
                    Download Report
                  </button>
                  <button 
                    className="fund-btn fund-btn-outline" 
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', border: '1px solid var(--accent-gold)', color: 'var(--accent-gold)', maxWidth: '160px' }}
                    onClick={() => handleEditClientStart(activeClientModal)}
                  >
                    <Sliders style={{ width: '16px', height: '16px' }} />
                    Edit Profile
                  </button>
                  <button 
                    className="fund-btn fund-btn-outline" 
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', border: '1px solid var(--color-danger)', color: 'var(--color-danger)', backgroundColor: 'rgba(255, 71, 87, 0.05)', maxWidth: '160px' }}
                    onClick={() => handleDeleteClient(activeClientModal.id)}
                  >
                    <AlertTriangle style={{ width: '16px', height: '16px' }} />
                    Delete Client
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ==================== DISTRIBUTOR DETAILS DIALOG MODAL ==================== */}
      {activeDistributorModal && (
        <div className="modal-overlay active">
          <div className="modal-content" style={{ maxWidth: '650px' }}>
            <button className="modal-close" onClick={() => setActiveDistributorModal(null)}>
              <X style={{ width: '20px', height: '20px' }} />
            </button>

            <div className="client-detail-header" style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '16px', marginBottom: '16px' }}>
              <div className="client-detail-avatar" style={{ backgroundColor: 'rgba(255, 180, 0, 0.1)', color: 'var(--accent-gold)', border: '1px solid rgba(255, 180, 0, 0.1)' }}>
                {activeDistributorModal.initials}
              </div>
              <div className="client-detail-identity">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <h3 style={{ margin: 0 }}>{activeDistributorModal.name}</h3>
                  <span className="badge badge-info" style={{ fontSize: '0.7rem', padding: '2px 8px' }}>
                    {activeDistributorModal.commissionTier} Tier
                  </span>
                </div>
                <div className="client-detail-meta" style={{ marginTop: '4px' }}>
                  <span><Briefcase style={{ width: '14px', height: '14px', display: 'inline', marginRight: '4px' }} />{activeDistributorModal.arnNumber}</span>
                  <span><MapPin style={{ width: '14px', height: '14px', display: 'inline', marginRight: '4px' }} />{activeDistributorModal.city}, {activeDistributorModal.state}</span>
                </div>
              </div>
            </div>

            <div className="client-detail-grid" style={{ marginBottom: '20px' }}>
              <div className="client-detail-card" style={{ padding: '12px' }}>
                <div className="client-detail-card-label" style={{ fontSize: '0.7rem' }}>Aggregate AUM</div>
                <div className="client-detail-card-value" style={{ color: 'var(--accent-gold)', fontSize: '1.2rem' }}>₹{activeDistributorModal.aum.toFixed(1)} Cr</div>
              </div>
              <div className="client-detail-card" style={{ padding: '12px' }}>
                <div className="client-detail-card-label" style={{ fontSize: '0.7rem' }}>Monthly SIP Book</div>
                <div className="client-detail-card-value" style={{ fontSize: '1.2rem' }}>₹{activeDistributorModal.sipBook.toFixed(1)} Lakhs</div>
              </div>
              <div className="client-detail-card" style={{ padding: '12px' }}>
                <div className="client-detail-card-label" style={{ fontSize: '0.7rem' }}>Active Clients</div>
                <div className="client-detail-card-value" style={{ fontSize: '1.2rem' }}>{activeDistributorModal.activeClients} Mapped</div>
              </div>
              <div className="client-detail-card" style={{ padding: '12px' }}>
                <div className="client-detail-card-label" style={{ fontSize: '0.7rem' }}>Growth Trend</div>
                <div className="client-detail-card-value" style={{ color: 'var(--color-success)', fontSize: '1.2rem' }}>{activeDistributorModal.growthRate}</div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Wellness Score Circular Indicator & Overview */}
              <div className="client-detail-card" style={{ 
                padding: '16px', 
                borderRadius: '12px', 
                border: '1px solid var(--glass-border)', 
                background: 'var(--bg-secondary)', 
                boxShadow: 'var(--glass-shadow)',
                display: 'flex',
                alignItems: 'center',
                gap: '20px'
              }}>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <div style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    background: `conic-gradient(${activeDistributorModal.wellnessScore > 80 ? '#00C896' : activeDistributorModal.wellnessScore > 50 ? '#FFB400' : '#FF6B6B'} ${activeDistributorModal.wellnessScore * 3.6}deg, var(--bg-tertiary) 0deg)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <div style={{
                      width: '52px',
                      height: '52px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--bg-secondary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 'bold',
                      fontSize: '1rem',
                      color: 'var(--text-primary)'
                    }}>
                      {activeDistributorModal.wellnessScore}%
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>ARN Distributor Wellness Index</div>
                  <h4 style={{ margin: 0, color: 'var(--text-primary)' }}>
                    {activeDistributorModal.wellnessScore > 80 ? 'Highly Compliant & Productive' : activeDistributorModal.wellnessScore > 50 ? 'Moderate Compliance Drift' : 'Urgent Compliance Remediation'}
                  </h4>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', margin: 0 }}>
                    Tracks active investor KYC validation, NISM-v certification currency, and systematic asset allocation compliance.
                  </p>
                </div>
              </div>

              {/* AI Sales & Compliance Nudge Card */}
              <div className="client-detail-card" style={{ 
                padding: '16px', 
                borderRadius: '12px', 
                border: '1px solid rgba(217, 119, 6, 0.15)', 
                background: 'linear-gradient(135deg, var(--bg-secondary) 0%, rgba(255, 248, 230, 0.4) 100%)', 
                boxShadow: 'var(--glass-shadow)' 
              }}>
                <h4 style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-primary)', fontSize: '0.85rem' }}>
                  <Sparkles style={{ width: '16px', height: '16px', color: 'var(--accent-gold)' }} />
                  AI Sales & Compliance Strategic Audit
                </h4>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.75rem', lineHeight: '1.4' }}>
                  {/* Compliance Audit Section */}
                  <div style={{ padding: '10px', backgroundColor: 'rgba(255, 255, 255, 0.7)', borderRadius: '6px', border: '1px dashed var(--glass-border)' }}>
                    <strong style={{ color: activeDistributorModal.wellnessScore < 80 ? 'var(--color-danger)' : 'var(--color-success)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <ShieldCheck style={{ width: '14px', height: '14px' }} />
                      Compliance & Mandate Check
                    </strong>
                    <div style={{ marginTop: '4px', fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                      {activeDistributorModal.wellnessScore < 80 ? (
                        <span><strong>ALERT:</strong> Low wellness score due to expiring EUIN certification in <strong>22 days</strong>. Immediate renewal required to prevent automated trailing commission withholding. Action: Forward NISM study portal link to partner immediately.</span>
                      ) : (
                        <span><strong>HEALTHY:</strong> Partner NISM-v certification valid until Q4 2028. All active client KYC records are fully authenticated and mandate trail logs are clean. Zero pending compliance issues.</span>
                      )}
                    </div>
                  </div>

                  {/* Asset & Sales Optimization Audit */}
                  <div style={{ padding: '10px', backgroundColor: 'rgba(255, 255, 255, 0.7)', borderRadius: '6px', border: '1px dashed var(--glass-border)' }}>
                    <strong style={{ color: 'var(--accent-gold)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <TrendingUp style={{ width: '14px', height: '14px' }} />
                      AUM & Product Expansion Opportunities
                    </strong>
                    <div style={{ marginTop: '4px', fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                      {activeDistributorModal.aum > 25 ? (
                        <span>Partner possesses high client trust (₹{activeDistributorModal.aum} Cr AUM). However, their equity-to-debt mix is significantly skewed at 82% equity. <strong>Strategic Action:</strong> Pitch <strong>Shriram Flexi Cap Fund</strong> and <strong>Shriram Hybrid Advantage</strong> to bridge their asset allocation gaps, stabilizing client portfolios against volatility while increasing client wallet share.</span>
                      ) : (
                        <span>Partner has systematic books but experiences a 4% client lapsation rate. <strong>Strategic Action:</strong> Guide them to execute the <strong>'SIP Step-Up Smart Compounding'</strong> marketing campaign to their active client base. Estimated potential incremental AUM flow: +₹32.0 Lakhs in 12 months.</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '12px', marginTop: '10px' }}>
                <button 
                  onClick={() => {
                    const briefText = `Dear ${activeDistributorModal.name},\n\nThis is Amit, your Relationship Manager from Shriram AMC. I just reviewed your systematic books in Chennai region. You are doing a fantastic job with ₹${activeDistributorModal.aum} Cr AUM!\n\nHere is a strategic observation to boost your trail commissions this quarter:\n${
                      activeDistributorModal.wellnessScore < 80 
                      ? '- Note: Your EUIN certificate is approaching its renewal date. Let\'s renew it this week to keep trail payouts active.'
                      : '- Suggestion: Your systematic books have high equity skewness. Pitching Shriram Balanced Advantage Fund would hedge client risks and expand your wallet share.'
                    }\n\nLet\'s connect tomorrow at 11 AM for a quick alignment.\n\nBest,\nAmit Sharma\nShriram AMC RM`;
                    navigator.clipboard.writeText(briefText);
                    alert("AI Distributor Strategy Brief copied to clipboard! You can paste and send this via WhatsApp/Email.");
                  }}
                  className="fund-btn fund-btn-primary" 
                  style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                >
                  <Send style={{ width: '14px', height: '14px' }} />
                  Copy Strategy Brief for Partner
                </button>
                <button 
                  onClick={() => setActiveDistributorModal(null)}
                  className="fund-btn fund-btn-outline" 
                  style={{ maxWidth: '100px' }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== ADD CLIENT DIALOG MODAL ==================== */}
      {showAddClientModal && (
        <div className="modal-overlay active">
          <div className="modal-content">
            <button className="modal-close" onClick={() => setShowAddClientModal(false)}>
              <X style={{ width: '20px', height: '20px' }} />
            </button>
            <form onSubmit={handleAddClient} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h3 style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '12px', color: 'var(--accent-gold)' }}>Add New Client Profile</h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Full Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Priyanth Sen"
                    className="search-input" 
                    style={{ paddingLeft: '16px' }}
                    value={newClientData.name}
                    onChange={(e) => setNewClientData({...newClientData, name: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Phone Number</label>
                  <input 
                    type="text" 
                    placeholder="e.g. +91 98400 54321"
                    className="search-input" 
                    style={{ paddingLeft: '16px' }}
                    value={newClientData.phone}
                    onChange={(e) => setNewClientData({...newClientData, phone: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>City</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Bengaluru"
                    className="search-input" 
                    style={{ paddingLeft: '16px' }}
                    value={newClientData.city}
                    onChange={(e) => setNewClientData({...newClientData, city: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Risk Profile</label>
                  <select 
                    className="compare-dropdown"
                    value={newClientData.riskProfile}
                    onChange={(e) => setNewClientData({...newClientData, riskProfile: e.target.value})}
                  >
                    <option value="Aggressive">Aggressive (High Equity tilt)</option>
                    <option value="Moderate">Moderate (Balanced/Hybrid tilt)</option>
                    <option value="Conservative">Conservative (Debt/Liquid tilt)</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Total AUM (₹ in Lakhs)</label>
                  <input 
                    type="number" 
                    step="0.1"
                    placeholder="e.g. 5.0"
                    className="search-input" 
                    style={{ paddingLeft: '16px' }}
                    value={newClientData.aum}
                    onChange={(e) => setNewClientData({...newClientData, aum: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Monthly SIP Amount (₹)</label>
                  <input 
                    type="number" 
                    placeholder="e.g. 10000"
                    className="search-input" 
                    style={{ paddingLeft: '16px' }}
                    value={newClientData.sipAmount}
                    onChange={(e) => setNewClientData({...newClientData, sipAmount: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Compliance Status (KYC)</label>
                  <select 
                    className="compare-dropdown"
                    value={newClientData.kycStatus}
                    onChange={(e) => setNewClientData({...newClientData, kycStatus: e.target.value})}
                  >
                    <option value="valid">KYC Compliant (Valid)</option>
                    <option value="expiring">KYC Expiring Soon</option>
                    <option value="lapsed">KYC Lapsed / Blocked</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Primary Financial Goal</label>
                  <select 
                    className="compare-dropdown"
                    value={newClientData.goals}
                    onChange={(e) => setNewClientData({...newClientData, goals: e.target.value})}
                  >
                    <option value="Wealth Creation">Wealth Creation</option>
                    <option value="Retirement Corpus">Retirement Planning</option>
                    <option value="Tax Saving (ELSS)">Tax Saving (ELSS)</option>
                    <option value="Children Education">Children Education</option>
                    <option value="Emergency Fund">Emergency Fund</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
                <button type="submit" className="fund-btn fund-btn-primary" style={{ padding: '12px' }}>
                  Register Client Profile
                </button>
                <button 
                  type="button" 
                  className="fund-btn fund-btn-outline" 
                  style={{ padding: '12px' }}
                  onClick={() => setShowAddClientModal(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== FLOATING AI COPILOT WORKSPACE ==================== */}
      <div className="copilot-container" style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 1000 }}>
        {/* Toggle Button */}
        <button 
          onClick={() => setShowCopilot(!showCopilot)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'linear-gradient(135deg, var(--accent-gold), #e09f00)',
            color: '#ffffff',
            border: 'none',
            padding: '12px 18px',
            borderRadius: '50px',
            fontWeight: 700,
            fontSize: '0.85rem',
            cursor: 'pointer',
            boxShadow: '0 8px 32px rgba(255, 180, 0, 0.4)',
            transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
          }}
          className="copilot-trigger"
        >
          <Sparkles style={{ width: '16px', height: '16px' }} />
          <span>AI Copilot</span>
          {showCopilot ? <X style={{ width: '14px', height: '14px', marginLeft: '4px' }} /> : null}
        </button>

        {/* Floating Panel */}
        {showCopilot && (
          <div 
            style={{
              position: 'absolute',
              bottom: '64px',
              right: 0,
              width: '340px',
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(194, 65, 12, 0.15)',
              borderRadius: '16px',
              boxShadow: '0 12px 40px rgba(15, 23, 42, 0.12)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            {/* Header */}
            <div style={{ padding: '16px', background: 'linear-gradient(90deg, rgba(255, 180, 0, 0.12), rgba(0,0,0,0))', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Sparkles style={{ width: '16px', height: '16px', color: 'var(--accent-gold)' }} />
                <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--accent-gold)' }}>Shriram AI Co-Strategist</span>
              </div>
              <span style={{ fontSize: '0.65rem', padding: '2px 6px', borderRadius: '4px', backgroundColor: 'var(--accent-gold)', color: '#ffffff', fontWeight: 700, textTransform: 'uppercase' }}>
                {portalMode === 'ifa' ? 'IFA Companion' : 'RM Companion'}
              </span>
            </div>

            {/* Suggestions/Smart presets body */}
            <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-secondary)', fontWeight: 600 }}>Suggested Page Actions:</span>
              
              {/* IFA Context Actions */}
              {portalMode === 'ifa' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <button 
                    style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px', border: '1px solid var(--glass-border)', borderRadius: '8px', background: 'rgba(15, 23, 42, 0.03)', color: 'var(--text-secondary)', fontSize: '0.75rem', cursor: 'pointer', textAlign: 'left', width: '100%' }}
                    onClick={() => { navigateTo('goals'); setShowCopilot(false); }}
                  >
                    <Compass style={{ width: '12px', height: '12px', color: 'var(--color-info)' }} />
                    Run Step-Up Compounding Simulation
                  </button>
                  
                  <button 
                    style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px', border: '1px solid var(--glass-border)', borderRadius: '8px', background: 'rgba(15, 23, 42, 0.03)', color: 'var(--text-secondary)', fontSize: '0.75rem', cursor: 'pointer', textAlign: 'left', width: '100%' }}
                    onClick={() => { navigateTo('clients'); setHealthFilter('low'); setShowCopilot(false); }}
                  >
                    <Users style={{ width: '12px', height: '12px', color: 'var(--color-danger)' }} />
                    Filter Low Health Score Clients
                  </button>

                  <button 
                    style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px', border: '1px solid var(--glass-border)', borderRadius: '8px', background: 'rgba(15, 23, 42, 0.03)', color: 'var(--text-secondary)', fontSize: '0.75rem', cursor: 'pointer', textAlign: 'left', width: '100%' }}
                    onClick={() => { navigateTo('insights'); setInsightCategory('lapsation'); setShowCopilot(false); }}
                  >
                    <Lightbulb style={{ width: '12px', height: '12px', color: 'var(--accent-gold)' }} />
                    Check Client Mandate Expiries
                  </button>
                </div>
              )}
              {/* Instant Ask AI Strategy input box */}
              <div style={{ marginTop: '10px', paddingTop: '10px', borderTop: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Instantly Consult AI:</span>
                <div style={{ position: 'relative', display: 'flex' }}>
                  <input 
                    type="text" 
                    placeholder="Ask portfolio strategy..." 
                    className="search-input" 
                    style={{ paddingLeft: '12px', paddingRight: '40px', height: '36px', fontSize: '0.75rem' }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && e.target.value.trim()) {
                        setChatInput(e.target.value);
                        navigateTo('chatbot');
                        setShowCopilot(false);
                        e.target.value = '';
                      }
                    }}
                  />
                  <button 
                    style={{ position: 'absolute', right: '4px', top: '4px', height: '28px', width: '28px', border: 'none', background: 'var(--accent-gold)', borderRadius: '6px', color: '#ffffff', display: 'flex', alignItems: 'center', justify: 'center', cursor: 'pointer' }}
                    onClick={(e) => {
                      const inp = e.currentTarget.previousSibling;
                      if (inp && inp.value.trim()) {
                        setChatInput(inp.value);
                        navigateTo('chatbot');
                        setShowCopilot(false);
                        inp.value = '';
                      }
                    }}
                  >
                    <Send style={{ width: '10px', height: '10px' }} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Full Preview Modal for Co-branded Poster */}
      {showFullPreview && (
        <div 
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: 'rgba(15, 23, 42, 0.75)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px'
          }}
          onClick={() => setShowFullPreview(false)}
        >
          <div 
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '500px',
              backgroundColor: 'var(--bg-secondary)',
              borderRadius: '16px',
              border: '1px solid var(--glass-border)',
              boxShadow: '0 24px 50px rgba(0, 0, 0, 0.3)',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>Co-branded Poster Full Preview</h3>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Full aspect ratio (1:1) high-resolution campaign banner</span>
              </div>
              <button 
                onClick={() => setShowFullPreview(false)}
                style={{ border: 'none', background: 'transparent', cursor: 'pointer', padding: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <X style={{ width: '20px', height: '20px', color: 'var(--text-secondary)' }} />
              </button>
            </div>

            {/* Poster Body */}
            <div style={{ 
              width: '100%', 
              aspectRatio: '1 / 1', 
              backgroundColor: '#e2e8f0', 
              borderRadius: '8px', 
              border: '1px solid var(--glass-border)',
              backgroundImage: `url(${
                selectedBanner === 'tax_season' ? '/tax_season.png' :
                selectedBanner === 'market_volatility' ? '/market_volatility.png' :
                '/sip_power.png'
              })`, 
              backgroundSize: '100% 100%', 
              backgroundPosition: 'center', 
              position: 'relative',
              overflow: 'hidden'
            }}>
              {/* Advisor Info Footer */}
              <div style={{ 
                position: 'absolute', 
                bottom: 0, 
                left: 0, 
                right: 0, 
                backgroundColor: 'rgba(15, 23, 42, 0.85)', 
                backdropFilter: 'blur(4px)', 
                color: 'white', 
                padding: '12px 20px', 
                fontSize: '0.85rem', 
                display: 'flex', 
                justifyContent: 'space-between', 
                borderTop: '1px solid rgba(255,255,255,0.1)' 
              }}>
                <span style={{ fontWeight: 600 }}>{coBrandName || 'Rajesh Kumar | ARN-78245'}</span>
                <span style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>{coBrandPhone || '+91 98765 43210'}</span>
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
              <button 
                className="fund-btn fund-btn-outline" 
                style={{ flex: 1 }} 
                onClick={() => setShowFullPreview(false)}
              >
                Close Preview
              </button>
              <button 
                className="fund-btn fund-btn-primary" 
                style={{ flex: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }} 
                onClick={() => {
                  const a = document.createElement('a');
                  a.href = selectedBanner === 'tax_season' ? '/tax_season.png' :
                           selectedBanner === 'market_volatility' ? '/market_volatility.png' :
                           '/sip_power.png';
                  a.download = `shriram-${selectedBanner}-cobranded.png`;
                  document.body.appendChild(a);
                  a.click();
                  document.body.removeChild(a);
                }}
              >
                <Sparkles style={{ width: '16px', height: '16px' }} />
                Download Image
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

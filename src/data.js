// ============================================================
// SHRIRAM AMC MFD PLATFORM — DATA LAYER (ESM Export)
// ============================================================

export const DATA = {
  mfd: {
    name: "Rajesh Kumar",
    code: "MFD-SHR-00412",
    arnNumber: "ARN-78245",
    region: "South Zone",
    city: "Chennai",
    joinedDate: "2018-03-15",
    tier: "Gold Partner",
    avatar: "RK"
  },

  summary: {
    totalAUM: 184.7,       // Crores
    aumChange: +12.4,      // % MoM
    totalClients: 312,
    newClientsThisMonth: 8,
    activeSIPs: 247,
    totalSIPBook: 18.6,    // Lakhs per month
    monthlyCommission: 2.34, // Lakhs
    commissionChange: +9.2,
    trailIncome: 1.87,
    upfrontIncome: 0.47,
    redemptions: 4.2,      // Crores this month
    netFlows: +11.8,       // Crores this month
  },

  aumTrend: {
    labels: ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May"],
    data: [142.1, 148.9, 155.3, 161.7, 168.4, 175.2, 184.7]
  },

  assetAllocation: {
    labels: ["Equity", "Debt", "Hybrid", "ELSS", "Liquid"],
    data: [52, 18, 14, 10, 6],
    colors: ["#FFB400", "#00C896", "#4D9EFF", "#FF6B6B", "#A78BFA"]
  },

  sipInflows: {
    labels: ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May"],
    data: [15.2, 15.8, 16.1, 16.9, 17.4, 17.9, 18.6]
  },

  commissions: {
    labels: ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May"],
    trail:   [1.51, 1.58, 1.63, 1.70, 1.77, 1.82, 1.87],
    upfront: [0.31, 0.38, 0.42, 0.39, 0.44, 0.41, 0.47]
  },

  clients: [
    {
      id: "C001", name: "Ananya Sharma", initials: "AS",
      city: "Chennai", phone: "+91 98400 12345",
      aum: 28.4, sipAmount: 25000, sipStatus: "active",
      riskProfile: "Aggressive", healthScore: 94,
      portfolioReturn: 18.7, lastInteraction: "2 days ago",
      kycStatus: "valid", goals: ["Retirement", "Children Education"],
      funds: [
        { name: "Shriram Flexi Cap Fund", allocation: 45, value: 12.78 },
        { name: "Shriram ELSS Tax Saver", allocation: 25, value: 7.10 },
        { name: "Shriram Large Cap Fund", allocation: 30, value: 8.52 }
      ],
      insights: ["Increase SIP by 10% to meet retirement goal", "ELSS investment optimal for tax saving"]
    },
    {
      id: "C002", name: "Suresh Patel", initials: "SP",
      city: "Coimbatore", phone: "+91 97890 56789",
      aum: 15.2, sipAmount: 15000, sipStatus: "at_risk",
      riskProfile: "Moderate", healthScore: 67,
      portfolioReturn: 11.3, lastInteraction: "12 days ago",
      kycStatus: "valid", goals: ["Wealth Creation"],
      funds: [
        { name: "Shriram Hybrid Advantage", allocation: 50, value: 7.60 },
        { name: "Shriram Debt Fund", allocation: 50, value: 7.60 }
      ],
      insights: ["SIP mandate due for renewal in 15 days", "Consider equity exposure increase given risk profile"]
    },
    {
      id: "C003", name: "Priya Nair", initials: "PN",
      city: "Bengaluru", phone: "+91 99001 34567",
      aum: 42.1, sipAmount: 50000, sipStatus: "active",
      riskProfile: "Aggressive", healthScore: 88,
      portfolioReturn: 22.1, lastInteraction: "5 days ago",
      kycStatus: "valid", goals: ["Early Retirement", "Wealth Creation"],
      funds: [
        { name: "Shriram Small Cap Fund", allocation: 35, value: 14.74 },
        { name: "Shriram Mid Cap Fund", allocation: 40, value: 16.84 },
        { name: "Shriram Flexi Cap Fund", allocation: 25, value: 10.52 }
      ],
      insights: ["Top performer — schedule review meeting", "Recommend adding Shriram ELSS for tax benefit"]
    },
    {
      id: "C004", name: "Vijay Menon", initials: "VM",
      city: "Hyderabad", phone: "+91 96780 11122",
      aum: 8.7, sipAmount: 10000, sipStatus: "lapsed",
      riskProfile: "Conservative", healthScore: 32,
      portfolioReturn: 6.4, lastInteraction: "45 days ago",
      kycStatus: "expiring", goals: ["Capital Preservation"],
      funds: [
        { name: "Shriram Liquid Fund", allocation: 60, value: 5.22 },
        { name: "Shriram Short Duration Fund", allocation: 40, value: 3.48 }
      ],
      insights: ["URGENT: SIP lapsed — call immediately", "KYC expiring in 30 days", "Portfolio stagnant — schedule review"]
    },
    {
      id: "C005", name: "Kavitha Reddy", initials: "KR",
      city: "Chennai", phone: "+91 98500 77890",
      aum: 19.8, sipAmount: 20000, sipStatus: "active",
      riskProfile: "Moderate", healthScore: 79,
      portfolioReturn: 14.2, lastInteraction: "1 week ago",
      kycStatus: "valid", goals: ["Children Education", "Home Purchase"],
      funds: [
        { name: "Shriram Hybrid Advantage", allocation: 60, value: 11.88 },
        { name: "Shriram ELSS Tax Saver", allocation: 40, value: 7.92 }
      ],
      insights: ["Education goal on track", "Review debt allocation for home purchase goal"]
    },
    {
      id: "C006", name: "Arjun Krishnamurthy", initials: "AK",
      city: "Chennai", phone: "+91 99440 23456",
      aum: 31.5, sipAmount: 35000, sipStatus: "active",
      riskProfile: "Aggressive", healthScore: 91,
      portfolioReturn: 19.8, lastInteraction: "3 days ago",
      kycStatus: "valid", goals: ["Wealth Creation", "Retirement"],
      funds: [
        { name: "Shriram Mid Cap Fund", allocation: 40, value: 12.60 },
        { name: "Shriram Small Cap Fund", allocation: 30, value: 9.45 },
        { name: "Shriram Flexi Cap Fund", allocation: 30, value: 9.45 }
      ],
      insights: ["Rebalancing recommended — equity overweight by 8%", "Increase SIP in debt for stability"]
    },
    {
      id: "C007", name: "Deepa Sundar", initials: "DS",
      city: "Madurai", phone: "+91 97600 45678",
      aum: 5.2, sipAmount: 5000, sipStatus: "at_risk",
      riskProfile: "Conservative", healthScore: 55,
      portfolioReturn: 7.8, lastInteraction: "20 days ago",
      kycStatus: "valid", goals: ["Emergency Fund"],
      funds: [
        { name: "Shriram Liquid Fund", allocation: 100, value: 5.20 }
      ],
      insights: ["Opportunity to upgrade to Shriram Hybrid Fund", "No equity exposure — missing growth potential"]
    },
    {
      id: "C008", name: "Ramesh Iyer", initials: "RI",
      city: "Coimbatore", phone: "+91 98700 89012",
      aum: 22.3, sipAmount: 22000, sipStatus: "active",
      riskProfile: "Moderate", healthScore: 83,
      portfolioReturn: 15.6, lastInteraction: "4 days ago",
      kycStatus: "valid", goals: ["Retirement", "Wealth Creation"],
      funds: [
        { name: "Shriram Large Cap Fund", allocation: 45, value: 10.03 },
        { name: "Shriram Hybrid Advantage", allocation: 35, value: 7.81 },
        { name: "Shriram Short Duration Fund", allocation: 20, value: 4.46 }
      ],
      insights: ["Portfolio well-diversified", "Consider adding Mid Cap for enhanced returns"]
    }
  ],

  funds: [
    {
      id: "F001", name: "Shriram Flexi Cap Fund",
      category: "Equity", subCategory: "Flexi Cap",
      nav: 48.72, navChange: +0.34,
      aum: "₹3,240 Cr",
      returns: { "1Y": 28.4, "3Y": 19.2, "5Y": 16.8 },
      benchmark: "Nifty 500 TRI",
      benchmarkReturns: { "1Y": 22.1, "3Y": 16.4, "5Y": 14.2 },
      riskometer: "Very High",
      starRating: 5,
      sipMin: 500,
      expenseRatio: 1.12,
      fundManager: "Arun Sivakumar",
      inception: "2019-04-15",
      color: "#FFB400"
    },
    {
      id: "F002", name: "Shriram ELSS Tax Saver",
      category: "ELSS", subCategory: "ELSS",
      nav: 62.18, navChange: +0.21,
      aum: "₹1,890 Cr",
      returns: { "1Y": 31.2, "3Y": 21.8, "5Y": 18.4 },
      benchmark: "Nifty 500 TRI",
      benchmarkReturns: { "1Y": 22.1, "3Y": 16.4, "5Y": 14.2 },
      riskometer: "Very High",
      starRating: 5,
      sipMin: 500,
      expenseRatio: 1.24,
      fundManager: "Pradeep Nair",
      inception: "2018-11-20",
      color: "#FF6B6B"
    },
    {
      id: "F003", name: "Shriram Mid Cap Fund",
      category: "Equity", subCategory: "Mid Cap",
      nav: 34.56, navChange: -0.12,
      aum: "₹2,150 Cr",
      returns: { "1Y": 36.8, "3Y": 24.1, "5Y": 20.3 },
      benchmark: "Nifty Midcap 150 TRI",
      benchmarkReturns: { "1Y": 29.4, "3Y": 20.8, "5Y": 17.1 },
      riskometer: "Very High",
      starRating: 4,
      sipMin: 1000,
      expenseRatio: 1.38,
      fundManager: "Kavitha Subramaniam",
      inception: "2020-06-01",
      color: "#4D9EFF"
    },
    {
      id: "F004", name: "Shriram Small Cap Fund",
      category: "Equity", subCategory: "Small Cap",
      nav: 28.94, navChange: +0.58,
      aum: "₹980 Cr",
      returns: { "1Y": 42.3, "3Y": 28.7, "5Y": 22.9 },
      benchmark: "Nifty Smallcap 250 TRI",
      benchmarkReturns: { "1Y": 35.6, "3Y": 24.2, "5Y": 19.8 },
      riskometer: "Very High",
      starRating: 4,
      sipMin: 1000,
      expenseRatio: 1.52,
      fundManager: "Suresh Menon",
      inception: "2021-03-15",
      color: "#A78BFA"
    },
    {
      id: "F005", name: "Shriram Large Cap Fund",
      category: "Equity", subCategory: "Large Cap",
      nav: 72.34, navChange: +0.18,
      aum: "₹4,560 Cr",
      returns: { "1Y": 22.7, "3Y": 15.8, "5Y": 13.4 },
      benchmark: "Nifty 100 TRI",
      benchmarkReturns: { "1Y": 18.9, "3Y": 13.2, "5Y": 11.8 },
      riskometer: "High",
      starRating: 4,
      sipMin: 500,
      expenseRatio: 0.98,
      fundManager: "Ramesh Krishnan",
      inception: "2017-08-10",
      color: "#00C896"
    },
    {
      id: "F006", name: "Shriram Hybrid Advantage",
      category: "Hybrid", subCategory: "Aggressive Hybrid",
      nav: 41.28, navChange: +0.09,
      aum: "₹2,780 Cr",
      returns: { "1Y": 18.4, "3Y": 13.6, "5Y": 11.9 },
      benchmark: "CRISIL Hybrid 35+65 Aggressive Index",
      benchmarkReturns: { "1Y": 15.2, "3Y": 11.8, "5Y": 10.4 },
      riskometer: "Very High",
      starRating: 4,
      sipMin: 500,
      expenseRatio: 1.18,
      fundManager: "Deepa Rangaswamy",
      inception: "2018-05-22",
      color: "#FFB400"
    },
    {
      id: "F007", name: "Shriram Short Duration Fund",
      category: "Debt", subCategory: "Short Duration",
      nav: 18.92, navChange: +0.02,
      aum: "₹1,240 Cr",
      returns: { "1Y": 7.8, "3Y": 6.9, "5Y": 7.1 },
      benchmark: "NIFTY Short Duration Debt Index",
      benchmarkReturns: { "1Y": 6.9, "3Y": 6.1, "5Y": 6.4 },
      riskometer: "Moderate",
      starRating: 3,
      sipMin: 500,
      expenseRatio: 0.42,
      fundManager: "Arun Sivakumar",
      inception: "2016-09-12",
      color: "#00C896"
    },
    {
      id: "F008", name: "Shriram Liquid Fund",
      category: "Debt", subCategory: "Liquid",
      nav: 1284.56, navChange: +0.24,
      aum: "₹8,920 Cr",
      returns: { "1Y": 7.2, "3Y": 6.4, "5Y": 6.8 },
      benchmark: "NIFTY Liquid Index",
      benchmarkReturns: { "1Y": 6.8, "3Y": 6.0, "5Y": 6.3 },
      riskometer: "Low to Moderate",
      starRating: 4,
      sipMin: 500,
      expenseRatio: 0.18,
      fundManager: "Pradeep Nair",
      inception: "2014-01-20",
      color: "#4D9EFF"
    }
  ],

  insights: [
    {
      id: "I001", type: "lapsation", priority: "critical",
      title: "SIP Lapsation Risk — 3 Clients",
      description: "3 clients have SIP mandates expiring within 15 days. Risk of ₹45,000/month SIP book loss.",
      affectedClients: ["Suresh Patel", "Meera Krishnan", "Balan R."],
      action: "Call and initiate mandate renewal. Send pre-filled forms via WhatsApp.",
      estimatedImpact: "Retain ₹45,000/month SIP inflow",
      icon: "AlertTriangle", iconColor: "#FF4757",
      tag: "Urgent Action",
      tagColor: "#FF4757"
    },
    {
      id: "I002", type: "lapsation", priority: "critical",
      title: "SIP Lapsed — Vijay Menon",
      description: "Vijay Menon's SIP of ₹10,000/month has lapsed 45 days ago. Portfolio stagnant at ₹8.7L.",
      affectedClients: ["Vijay Menon"],
      action: "Immediate callback required. Understand reason for lapsation and re-activate.",
      estimatedImpact: "Re-activate ₹10,000/month + opportunity for AUM upgrade",
      icon: "XCircle", iconColor: "#FF4757",
      tag: "Urgent Action",
      tagColor: "#FF4757"
    },
    {
      id: "I003", type: "rebalancing", priority: "high",
      title: "Portfolio Rebalancing — 5 Clients",
      description: "5 client portfolios are equity-overweight by 8-12% due to recent market rally. Risk exposure elevated.",
      affectedClients: ["Arjun Krishnamurthy", "Priya Nair", "Ananya Sharma", "Kavitha Reddy", "Ramesh Iyer"],
      action: "Recommend switch from equity to hybrid/debt. Prepare switch forms.",
      estimatedImpact: "Risk-adjusted portfolio optimization for ₹142L AUM",
      icon: "RefreshCw", iconColor: "#FFB400",
      tag: "Portfolio Health",
      tagColor: "#FFB400"
    },
    {
      id: "I004", type: "tax_harvest", priority: "high",
      title: "Tax Loss Harvesting Opportunity",
      description: "6 clients have short-term capital losses that can be harvested before March 31 to offset gains.",
      affectedClients: ["Suresh Patel", "Deepa Sundar", "Vijay Menon", "2 others"],
      action: "Initiate redemptions for loss-making units and reinvest. Saves approx ₹1.2L in taxes.",
      estimatedImpact: "Save ₹1.2L in taxes for clients",
      icon: "TrendingDown", iconColor: "#FFB400",
      tag: "Tax Planning",
      tagColor: "#FFB400"
    },
    {
      id: "I005", type: "upsell", priority: "medium",
      title: "ELSS Season — 12 Eligible Clients",
      description: "12 clients haven't exhausted their Section 80C limit. ELSS investment deadline: March 31.",
      affectedClients: ["Multiple clients"],
      action: "Send ELSS reminder with Shriram ELSS Tax Saver application link. Potential ₹24L fresh inflow.",
      estimatedImpact: "₹24L fresh AUM + tax savings for clients",
      icon: "Gift", iconColor: "#4D9EFF",
      tag: "Opportunity",
      tagColor: "#4D9EFF"
    },
    {
      id: "I006", type: "kyc", priority: "medium",
      title: "KYC Expiry Alert — 4 Clients",
      description: "4 client KYCs expire within 60 days. Transactions will be blocked post-expiry.",
      affectedClients: ["Vijay Menon", "2 others"],
      action: "Send KYC renewal reminder. Assist with eKYC process via Shriram Portal.",
      estimatedImpact: "Prevent transaction blockage for ₹28L AUM",
      icon: "ShieldAlert", iconColor: "#A78BFA",
      tag: "Compliance",
      tagColor: "#A78BFA"
    },
    {
      id: "I007", type: "upsell", priority: "medium",
      title: "New Fund Recommendation — Small Cap",
      description: "Shriram Small Cap Fund has outperformed benchmark by 6.7% in 1Y. 8 moderate-risk clients have no small cap exposure.",
      affectedClients: ["Kavitha Reddy", "Ramesh Iyer", "6 others"],
      action: "Present Small Cap fund to eligible clients. Start with ₹2,000-5,000/month SIP.",
      estimatedImpact: "Potential ₹3.2L/month new SIP book",
      icon: "TrendingUp", iconColor: "#00C896",
      tag: "Growth Opportunity",
      tagColor: "#00C896"
    },
    {
      id: "I008", type: "review", priority: "low",
      title: "Annual Review Due — 18 Clients",
      description: "18 clients haven't had a portfolio review in 6+ months. Good opportunity for relationship building.",
      affectedClients: ["18 clients"],
      action: "Schedule review calls. Prepare personalized portfolio summary reports.",
      estimatedImpact: "Strengthen relationships, potential SIP step-up",
      icon: "Calendar", iconColor: "#A78BFA",
      tag: "Relationship",
      tagColor: "#A78BFA"
    }
  ],

  recentActivity: [
    { type: "sip_success", client: "Priya Nair", amount: "₹50,000", fund: "Shriram Mid Cap Fund", time: "2 hours ago", icon: "CheckCircle", color: "#00C896" },
    { type: "new_client", client: "Karthik Venkat", amount: "₹15,000", fund: "Shriram Flexi Cap Fund", time: "5 hours ago", icon: "UserPlus", color: "#4D9EFF" },
    { type: "redemption", client: "Suresh Patel", amount: "₹1,50,000", fund: "Shriram Liquid Fund", time: "1 day ago", icon: "LogOut", color: "#FF6B6B" },
    { type: "sip_failure", client: "Vijay Menon", amount: "₹10,000", fund: "Shriram Liquid Fund", time: "1 day ago", icon: "XCircle", color: "#FF4757" },
    { type: "sip_success", client: "Ananya Sharma", amount: "₹25,000", fund: "Shriram Flexi Cap Fund", time: "2 days ago", icon: "CheckCircle", color: "#00C896" },
    { type: "kyc_alert", client: "Vijay Menon", amount: null, fund: null, time: "2 days ago", icon: "ShieldAlert", color: "#FFB400" },
  ],

  marketData: {
    nifty50: { value: 24687.35, change: +0.84, changeAmt: +205.6 },
    sensex: { value: 81234.72, change: +0.76, changeAmt: +614.8 },
    niftyMidcap: { value: 54321.18, change: +1.24, changeAmt: +664.9 },
    goldRate: { value: 71245, change: -0.12, changeAmt: -85.4 },
    usdInr: { value: 83.42, change: +0.08, changeAmt: +0.067 }
  },

  distributors: [
    {
      id: "D001", name: "Amit Agarwal", initials: "AA", city: "Bengaluru", state: "Karnataka",
      arnNumber: "ARN-48291", aum: 42.8, activeClients: 210, sipBook: 5.2,
      commissionTier: "Platinum", growthRate: "+14.8% MoM", wellnessScore: 94, rank: 1
    },
    {
      id: "D002", name: "Meera Sharma", initials: "MS", city: "Chennai", state: "Tamil Nadu",
      arnNumber: "ARN-72945", aum: 31.5, activeClients: 145, sipBook: 3.6,
      commissionTier: "Gold", growthRate: "+11.2% MoM", wellnessScore: 88, rank: 2
    },
    {
      id: "D003", name: "Rohan Verma", initials: "RV", city: "Hyderabad", state: "Telangana",
      arnNumber: "ARN-19348", aum: 18.4, activeClients: 92, sipBook: 1.8,
      commissionTier: "Gold", growthRate: "+8.4% MoM", wellnessScore: 79, rank: 3
    },
    {
      id: "D004", name: "Sanjay Mehta", initials: "SM", city: "Kochi", state: "Kerala",
      arnNumber: "ARN-83210", aum: 12.6, activeClients: 78, sipBook: 1.2,
      commissionTier: "Silver", growthRate: "+5.1% MoM", wellnessScore: 67, rank: 4
    },
    {
      id: "D005", name: "Vikram Sen", initials: "VS", city: "Visakhapatnam", state: "Andhra Pradesh",
      arnNumber: "ARN-20459", aum: 8.4, activeClients: 45, sipBook: 0.8,
      commissionTier: "Silver", growthRate: "-2.4% MoM", wellnessScore: 48, rank: 5
    },
    {
      id: "D006", name: "Priya Iyer", initials: "PI", city: "Madurai", state: "Tamil Nadu",
      arnNumber: "ARN-94301", aum: 5.2, activeClients: 32, sipBook: 0.5,
      commissionTier: "Bronze", growthRate: "-4.8% MoM", wellnessScore: 35, rank: 6
    }
  ],

  rmPerformance: {
    territoryTarget: 120.0,
    territoryActual: 118.9,
    activeDistributorsCount: 84,
    rankInZone: 3,
    teamLeaderboard: [
      { name: "Rajesh Kumar (You)", region: "South Zone", aum: 118.9, target: 120.0, achievement: 99.1, rank: 3, avatar: "RK" },
      { name: "Neha Gupta", region: "North Zone", aum: 142.5, target: 135.0, achievement: 105.6, rank: 1, avatar: "NG" },
      { name: "Vikram Rathore", region: "West Zone", aum: 128.4, target: 125.0, achievement: 102.7, rank: 2, avatar: "VR" },
      { name: "Ananya Roy", region: "East Zone", aum: 65.2, target: 80.0, achievement: 81.5, rank: 4, avatar: "AR" }
    ]
  },

  sipMobilization: {
    regions: ["South", "West", "North", "East"],
    aum: [84.2, 54.8, 48.2, 31.2],
    sipBook: [8.4, 5.2, 4.6, 2.9]
  }
};

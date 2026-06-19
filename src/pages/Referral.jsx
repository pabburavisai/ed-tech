import React, { useState, useContext, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Gift, 
  Copy, 
  RefreshCw, 
  QrCode, 
  Share2, 
  Users, 
  Trophy, 
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  Mail,
  MessageCircle,
  Linkedin,
  Facebook,
  Twitter,
  ExternalLink,
  Wallet,
  Clock,
  UserPlus
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import ScrollReveal from '@/components/effects/ScrollReveal';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { UserContext } from '@/lib/User';
import API_BASE from '@/lib/API_BASE';

// Mock user data - in real app, this would come from AuthContext
const mockUserData = {
  referralCode: 'REF-5423-K9P2M7',
  referralLink: 'https://xceededge.com/signup?ref=REF-5423-K9P2M7',
  totalReferrals: 2,
  totalRewards: 1500,
  currentTier: 2,
  coupons: [
    { code: 'REFERAL500', discount: '₹500 OFF', status: 'active', expiry: '2026-05-27' },
    { code: 'REFERAL1000', discount: '₹1000 OFF', status: 'used', expiry: '2026-04-15' }
  ],
  recentReferrals: [
    { name: 'Rahul Sharma', course: 'Full Stack Development', enrolledDate: '2026-04-20', status: 'completed' },
    { name: 'Priya Patel', course: 'Data Science Bootcamp', enrolledDate: '2026-04-18', status: 'completed' },
    { name: 'Amit Kumar', course: 'UI/UX Design Masterclass', enrolledDate: '2026-04-25', status: 'pending' }
  ]
};

const rewardTiers = [
  { tier: 1, referrals: 1, reward: '₹500 OFF', color: 'from-amber-400 to-yellow-500', icon: '🎯' },
  { tier: 2, referrals: 2, reward: '₹1000 OFF', color: 'from-orange-400 to-amber-500', icon: '⭐' },
  { tier: 3, referrals: 3, reward: '₹1500 OFF', color: 'from-red-400 to-orange-500', icon: '🔥' },
  { tier: 4, referrals: 4, reward: '20% OFF', color: 'from-purple-400 to-pink-500', icon: '👑' }
];

const howItWorks = [
  {
    step: 1,
    title: 'Share Your Link',
    description: 'Copy your unique referral link and share it with friends via WhatsApp, Email, or Social Media.',
    icon: Share2
  },
  {
    step: 2,
    title: 'Friend Enrolls',
    description: 'Your friend signs up and completes enrollment in any course using your referral link.',
    icon: UserPlus
  },
  {
    step: 3,
    title: 'You Earn Rewards',
    description: 'Once they complete their first paid course, you instantly receive a reward coupon.',
    icon: Gift
  },
  {
    step: 4,
    title: 'Level Up Rewards',
    description: 'Refer more friends to unlock bigger discounts — up to 20% OFF on your next course!',
    icon: TrendingUp
  }
];

const socialPlatforms = [
  { name: 'WhatsApp', icon: MessageCircle, color: 'bg-green-500 hover:bg-green-600', bgColor: '#25D366' },
  { name: 'Telegram', icon: MessageCircle, color: 'bg-blue-400 hover:bg-blue-500', bgColor: '#0088cc' },
  { name: 'Email', icon: Mail, color: 'bg-gray-600 hover:bg-gray-700', bgColor: '#EA4335' },
  { name: 'Twitter', icon: Twitter, color: 'bg-black hover:bg-gray-800', bgColor: '#000000' },
  { name: 'LinkedIn', icon: Linkedin, color: 'bg-blue-700 hover:bg-blue-800', bgColor: '#0A66C2' },
  { name: 'Facebook', icon: Facebook, color: 'bg-blue-600 hover:bg-blue-700', bgColor: '#1877F2' }
];

export default function Referral() {
  const { user } = useContext(UserContext);
  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [loading, setLoading] = useState(false);
  const [referralData, setReferralData] = useState(null);

  // Fetch referral data on mount
  useEffect(() => {
    const fetchReferralData = async () => {
      if (!user?.session) {
        console.warn('No session found. User may not be logged in.');
        return;
      }

      setLoading(true);
      try {
        const response = await axios.post(
          `${API_BASE}/get-referral-id.php`,
          { session: user.session },
          {
            headers: {
              'Content-Type': 'application/json',
            },
          }
        );

        if (response.data.status === 'success') {
          setReferralData(response.data);
        } else {
          console.error('Failed to fetch referral data:', response.data.message);
        }
      } catch (err) {
        console.error('Error fetching referral data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchReferralData();
  }, [user?.session]);

  // Use API data if available, fallback to mock data
  const userData = mockUserData

  const handleCopyLink = () => {
    navigator.clipboard.writeText("https://xceededge.com/signup?ref="+referralData.referral_code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRegenerateCode = async () => {
    if (window.confirm('Are you sure you want to regenerate your referral code? Your old link will stop working.')) {
      if (!user?.session) {
        alert('Please log in to regenerate your referral code.');
        return;
      }

      try {
        const response = await axios.post(
          `${API_BASE}/get-referral-id.php`,
          { session: user.session, action: 'regenerate' },
          {
            headers: {
              'Content-Type': 'application/json',
            },
          }
        );

        if (response.data.status === 'success') {
          setReferralData(response.data);
          alert('New referral code generated!');
        } else {
          alert(response.data.message || 'Failed to regenerate referral code.');
        }
      } catch (err) {
        console.error('Error regenerating referral code:', err);
        alert('An error occurred while regenerating the referral code.');
      }
    }
  };

  const handleSocialShare = (platform) => {
    const message = `🎉 Join XceedEdge and transform your career! Use my referral link:https://xceededge.com/signup?ref=${referralData.referral_code}`;
    const encodedMessage = encodeURIComponent(message);
    
    const urls = {
      'WhatsApp': `https://wa.me/?text=${encodedMessage}`,
      'Telegram': `https://t.me/share/url?url=https://xceededge.com/signup?ref=${referralData.referral_code}&text=${encodedMessage}`,
      'Email': `mailto:?subject=Join XceedEdge&body=${message}`,
      'Twitter': `https://twitter.com/intent/tweet?text=${encodedMessage}`,
      'LinkedIn': `https://www.linkedin.com/sharing/share-offsite/?url=https://xceededge.com/signup?ref=${referralData.referral_code}`,
      'Facebook': `https://www.facebook.com/sharer/sharer.php?u=https://xceededge.com/signup?ref=${referralData.referral_code}`
    };
    
    window.open(urls[platform], '_blank', 'width=600,height=400');
  };

  const currentTierIndex = userData.currentTier - 1;
  const nextTier = rewardTiers[currentTierIndex + 1];
  const progressToNext = nextTier ? ((userData.totalReferrals - rewardTiers[currentTierIndex].referrals) / (nextTier.referrals - rewardTiers[currentTierIndex].referrals)) * 100 : 100;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-20 lg:py-28">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
        </div>
        
        <div className="container relative z-10 px-4 mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="mb-6 bg-primary/20 text-primary border-primary/30 px-4 py-1 text-sm font-medium">
                <Gift className="w-4 h-4 mr-2" />
                Referral Program
              </Badge>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6 leading-tight">
                Share & Earn{' '}
                <span className="text-primary">Big Rewards</span>
              </h1>
              
              <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
                Invite your friends to XceedEdge and earn up to{' '}
                <span className="text-primary font-semibold">20% OFF</span> coupons for every successful referral.
                The more you share, the more you save!
              </p>

              {/* Floating Rewards Preview */}
              <div className="flex flex-wrap justify-center gap-4 mt-10">
                {rewardTiers.map((tier, index) => (
                  <motion.div
                    key={tier.tier}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 ${
                      index <= currentTierIndex ? 'ring-2 ring-primary' : ''
                    }`}
                  >
                    <span className="text-xl">{tier.icon}</span>
                    <span className="text-sm font-medium text-white">
                      {tier.referrals} Referral{tier.referrals > 1 ? 's' : ''} → {tier.reward}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Referral Link Section */}
      <section className="relative -mt-12 pb-16">
        <div className="container px-4 mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-4xl mx-auto"
          >
            <Card className="border-0 shadow-2xl overflow-hidden">
              <div className="bg-gradient-to-r from-primary/20 via-primary/10 to-transparent p-6 md:p-8">
                <div className="flex flex-col lg:flex-row gap-8 items-center">
                  {/* Referral Link Display */}
                  <div className="flex-1 w-full">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                        <Link className="w-5 h-5 text-slate-900" />
                      </div>
                      <div>
                        <h3 className="font-heading font-semibold text-slate-900">My Referral Link</h3>
                        <p className="text-xs text-muted-foreground">Share this link with your friends</p>
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-xl p-4 border-2 border-dashed border-slate-200 mb-4">
                      <code className="text-sm md:text-base font-mono text-slate-700 break-all">
                        {"https://xceededge.com/signup?ref="+referralData.referral_code}
                      </code>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <Button 
                        onClick={handleCopyLink}
                        className="flex-1 bg-primary hover:bg-primary/90 text-slate-900 font-semibold h-12"
                      >
                        {copied ? (
                          <>
                            <CheckCircle2 className="w-5 h-5 mr-2" />
                            Link Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="w-5 h-5 mr-2" />
                            Copy Link
                          </>
                        )}
                      </Button>
                      
                 
                      
                      <Button 
                        variant="outline"
                        onClick={() => setShowQR(!showQR)}
                        className="h-12 border-slate-300"
                      >
                        <QrCode className="w-4 h-4 mr-2" />
                        QR Code
                      </Button>
                    </div>
                  </div>

                  {/* QR Code Section */}
                  <AnimatePresence>
                    {showQR && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="flex-shrink-0"
                      >
                        <Card className="p-4 bg-white">
                          <div className="w-32 h-32 md:w-40 md:h-40 bg-slate-100 rounded-lg flex items-center justify-center">
                            {/* Placeholder for QR Code - In real app, use a QR library */}
                            <div className="text-center">
                              <QrCode className="w-16 h-16 text-slate-300 mx-auto mb-2" />
                              <p className="text-xs text-muted-foreground">Scan to join</p>
                            </div>
                          </div>
                        </Card>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-slate-50">
        <div className="container px-4 mx-auto">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
                How It Works
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Start earning rewards in just 4 simple steps
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {howItWorks.map((item, index) => (
                <ScrollReveal key={item.step} delay={index * 0.1}>
                  <Card className="relative h-full border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <CardContent className="p-6 text-center">
                      <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary to-amber-400 flex items-center justify-center shadow-lg">
                        <item.icon className="w-8 h-8 text-slate-900" />
                      </div>
                      <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-sm font-bold">
                        {item.step}
                      </div>
                      <h3 className="font-heading font-semibold text-slate-900 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              ))}
            </div>

            {/* Arrow connectors for desktop */}
            <div className="hidden lg:flex justify-center mt-4">
              <ArrowRight className="w-6 h-6 text-slate-300" />
              <ArrowRight className="w-6 h-6 text-slate-300 ml-8" />
              <ArrowRight className="w-6 h-6 text-slate-300 ml-8" />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Reward Tiers Section */}
      <section className="py-16">
        <div className="container px-4 mx-auto">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
                Reward Tiers
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                The more friends you refer, the bigger the rewards!
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {rewardTiers.map((tier, index) => (
                <ScrollReveal key={tier.tier} delay={index * 0.1}>
                  <Card className={`relative overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 ${
                    index === currentTierIndex ? 'ring-4 ring-primary scale-105' : ''
                  } ${index < currentTierIndex ? 'bg-primary/10' : ''}`}>
                    <div className={`absolute inset-0 bg-gradient-to-br ${tier.color} opacity-10`}></div>
                    <CardContent className="relative p-6 text-center">
                      <div className="text-4xl mb-4">{tier.icon}</div>
                      <div className="text-5xl font-heading font-bold text-slate-900 mb-2">
                        {tier.referrals}
                      </div>
                      <div className="text-sm text-muted-foreground mb-4">
                        Referral{tier.referrals > 1 ? 's' : ''}
                      </div>
                      <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-primary to-amber-400 text-slate-900 font-semibold">
                        {tier.reward}
                      </div>
                      {index === currentTierIndex && (
                        <Badge className="absolute top-3 right-3 bg-primary text-slate-900">
                          Current
                        </Badge>
                      )}
                    </CardContent>
                  </Card>
                </ScrollReveal>
              ))}
            </div>

            {/* Progress to next tier */}
            {nextTier && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mt-8 max-w-2xl mx-auto"
              >
                <Card className="border border-slate-200">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-slate-700">
                        Progress to {nextTier.reward}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {userData.totalReferrals} / {nextTier.referrals} referrals
                      </span>
                    </div>
                    <Progress value={progressToNext} className="h-3 mb-2" />
                    <p className="text-sm text-muted-foreground text-center">
                      {nextTier.referrals - userData.totalReferrals} more referral{nextTier.referrals - userData.totalReferrals > 1 ? 's' : ''} to unlock {nextTier.reward}!
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </ScrollReveal>
        </div>
      </section>

      {/* My Referrals Stats Section */}
      <section className="py-16 bg-slate-50">
        <div className="container px-4 mx-auto">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
                My Referrals Stats
              </h2>
            </div>
{/* 
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-blue-100 flex items-center justify-center">
                    <Users className="w-7 h-7 text-blue-600" />
                  </div>
                  <div className="text-4xl font-heading font-bold text-slate-900 mb-1">
                    {userData.totalReferrals}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Total Referrals
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-green-100 flex items-center justify-center">
                    <Wallet className="w-7 h-7 text-green-600" />
                  </div>
                  <div className="text-4xl font-heading font-bold text-slate-900 mb-1">
                    ₹{userData.totalRewards}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Total Rewards Earned
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-purple-100 flex items-center justify-center">
                    <Trophy className="w-7 h-7 text-purple-600" />
                  </div>
                  <div className="text-lg font-heading font-bold text-slate-900 mb-1">
                    {userData.coupons[0].code}
                  </div>
                  <div className="text-sm text-muted-foreground mb-2">
                    {userData.coupons[0].discount}
                  </div>
                  <Button variant="link" className="text-primary h-auto p-0">
                    View Details
                  </Button>
                </CardContent>
              </Card>
            </div>  */}

            {/* Recent Referrals Table */}
            {/* <Card className="border-0 shadow-lg">
              <CardHeader className="border-b">
                <CardTitle className="text-xl">Recent Referrals</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-slate-50">
                      <tr>
                        <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">Friend</th>
                        <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">Course</th>
                        <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">Enrolled Date</th>
                        <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {userData.recentReferrals.map((referral, index) => (
                        <tr key={index} className="hover:bg-slate-50/50">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center">
                                <span className="text-sm font-medium text-slate-600">
                                  {referral.name.charAt(0)}
                                </span>
                              </div>
                              <span className="font-medium text-slate-900">{referral.name}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-600">{referral.course}</td>
                          <td className="px-6 py-4 text-sm text-slate-600">{referral.enrolledDate}</td>
                          <td className="px-6 py-4">
                            <Badge className={referral.status === 'completed' 
                              ? 'bg-green-100 text-green-700 border-0' 
                              : 'bg-yellow-100 text-yellow-700 border-0'
                            }>
                              {referral.status === 'completed' ? (
                                <><CheckCircle2 className="w-3 h-3 mr-1" /> Completed</>
                              ) : (
                                <><Clock className="w-3 h-3 mr-1" /> Pending</>
                              )}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card> */}
          </ScrollReveal>
        </div>
      </section> 

      {/* Sharing Options Section */}
      <section className="py-16">
        <div className="container px-4 mx-auto">
          <ScrollReveal>
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
                Share & Invite Friends
              </h2>
              <p className="text-muted-foreground mb-8">
                Choose your favorite way to share and start earning rewards today!
              </p>

              <div className="grid grid-cols-3 md:grid-cols-6 gap-4 mb-8">
                {socialPlatforms.map((platform) => (
                  <motion.button
                    key={platform.name}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleSocialShare(platform.name)}
                    className="flex flex-col items-center gap-2 p-4 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors group"
                  >
                    <div 
                      className="w-12 h-12 rounded-full flex items-center justify-center transition-colors"
                      style={{ backgroundColor: platform.bgColor }}
                    >
                      <platform.icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xs font-medium text-slate-600 group-hover:text-slate-900">
                      {platform.name}
                    </span>
                  </motion.button>
                ))}
              </div>

              <Button 
                onClick={handleCopyLink}
                className="w-full md:w-auto md:px-8 h-12 bg-primary hover:bg-primary/90 text-slate-900 font-semibold"
              >
                {copied ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 mr-2" />
                    Link Copied Successfully!
                  </>
                ) : (
                  <>
                    <Copy className="w-5 h-5 mr-2" />
                    Copy Referral Link
                  </>
                )}
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Footer / Motivation Section */}
      <section className="py-16 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="container px-4 mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="text-6xl mb-6">🎁</div>
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-white mb-4">
                The more you share, the more you save!
              </h2>
              <p className="text-slate-300 mb-8 max-w-xl mx-auto">
                Help your friends learn and grow with XceedEdge. 
                Every referral brings you closer to bigger rewards while 
                empowering someone else to start their learning journey.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button className="bg-primary hover:bg-primary/90 text-slate-900 font-semibold">
                  <Share2 className="w-4 h-4 mr-2" />
                  Start Sharing Now
                </Button>
                <Button variant="outline" className="border-white/30 text-white hover:bg-white/10">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Terms
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Toast Notification */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
          >
            <div className="bg-slate-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-400" />
              <span className="font-medium">Link copied successfully!</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
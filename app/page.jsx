"use client"
import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { 
  Home,
  ShieldCheck,
  Building2,
  Users2,
  Calculator,
  TrendingUp,
  MapPin,
  Phone,
  Mail,
  Instagram,
  CheckCircle2,
  Sparkles,
  Handshake,
  Search,
  Info
} from "lucide-react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import "./globals.css";

// Mock Data
const properties = [
  { id: "p1", title: "Sunshine Apartments — 1BR (Gerji)", priceETB: 65000, type: "managed", multiTenant: false, img: "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1600&auto=format&fit=crop", features: ["Furnished","Owner pays utilities (excl. DSTV)","3rd floor"], location: "Gerji, Addis Ababa", propertyValueETB: 4500000 },
  { id: "p2", title: "Al-Sam Towers — 2BR (Bole)", priceETB: 140000, type: "managed", multiTenant: true, img: "https://images.unsplash.com/photo-1505692794403-34d4982f88aa?q=80&w=1600&auto=format&fit=crop", features: ["Co-living ready","Gym & security","Great for roommates"], location: "Bole, Addis Ababa", propertyValueETB: 12000000 },
  { id: "p3", title: "Ayat Residence — 3BR (Ayat)", priceETB: 180000, type: "managed", multiTenant: true, img: "https://images.unsplash.com/photo-1502005229762-cf1b2da7c8e2?q=80&w=1600&auto=format&fit=crop", features: ["Spacious","Parking","Great light"], location: "Ayat, Addis Ababa", propertyValueETB: 15000000 },
  { id: "p4", title: "Arat Kilo Heights — 3BR (Arat Kilo)", priceETB: 160000, type: "managed", multiTenant: true, img: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?q=80&w=1600&auto=format&fit=crop", features: ["Central location","Elevator","Study/office nook"], location: "Arat Kilo, Addis Ababa", propertyValueETB: 16000000 },
  { id: "p5", title: "Sar Bet Villa — 5BR (Sar Bet)", priceETB: 260000, type: "managed", multiTenant: false, img: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1600&auto=format&fit=crop", features: ["Private compound","Maid’s room","Parking for 2+"], location: "Sar Bet, Addis Ababa", propertyValueETB: 35000000 },
  { id: "p6", title: "Kazanchis Skyline — 2BR (Kazanchis)", priceETB: 120000, type: "managed", multiTenant: true, img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1600&auto=format&fit=crop", features: ["Near UNECA/Hotels","24/7 security","City views"], location: "Kazanchis, Addis Ababa", propertyValueETB: 11000000 },
  { id: "p7", title: "CMC Villa Zone — 4BR (CMC)", priceETB: 220000, type: "managed", multiTenant: false, img: "https://images.unsplash.com/photo-1515263487990-61b07816b324?q=80&w=1600&auto=format&fit=crop", features: ["Quiet street","Backyard","New kitchen"], location: "CMC, Addis Ababa", propertyValueETB: 22000000 },
  { id: "p8", title: "Old Airport Gardens — 3BR (Old Airport)", priceETB: 200000, type: "managed", multiTenant: true, img: "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1600&auto=format&fit=crop", features: ["Green area","Great for families","Close to schools"], location: "Old Airport, Addis Ababa", propertyValueETB: 20000000 },
];

const roommatePosts = [
  { id:"r1", headline:"Looking for female roommate — Al-Sam 2BR (Bole)", budgetETB:70000, prefs:["Non-smoker","Quiet on weeknights","Shared utilities"]},
  { id:"r2", headline:"Room in 3BR — Arat Kilo Heights", budgetETB:55000, prefs:["Student-friendly","Study hours respected","Split internet & power"]},
  { id:"r3", headline:"Room in 5BR — Sar Bet Villa", budgetETB:60000, prefs:["Pet-friendly","Large shared kitchen","Weekly cleaner"]},
  { id:"r4", headline:"Room in 2BR — Kazanchis Skyline", budgetETB:65000, prefs:["Walk to UNECA","Gym in building","Prefer professional"]},
  { id:"r5", headline:"Room in 3BR — Old Airport Gardens", budgetETB:70000, prefs:["Family-style home","Shared garden","No smoking indoors"]},
];

const formatETB = (n) => new Intl.NumberFormat("en-ET",{style:"currency",currency:"ETB",maximumFractionDigits:0}).format(n);

const Section = ({ id, eyebrow, title, subtitle, children }) => (
  <section id={id} className="py-14 md:py-20">
    <div className="mx-auto max-w-7xl px-4 md:px-6">
      <div className="mb-8 md:mb-12">
        {eyebrow && (<div className="mb-2 inline-flex items-center gap-2 text-sm text-gray-500"><Sparkles className="h-4 w-4"/><span>{eyebrow}</span></div>)}
        {title && (<h2 className="text-2xl md:text-4xl font-semibold tracking-tight">{title}</h2>)}
        {subtitle && (<p className="mt-2 max-w-3xl text-gray-500">{subtitle}</p>)}
      </div>
      {children}
    </div>
  </section>
);

// Investment calculator logic
function useInvestmentCalc({ additionalInvestment, expectedMonthlyRent, propertyValue, mgmtPct, occupancyPct, otherMonthlyCosts, horizonMonths }){
  const result = useMemo(()=>{
    const investorPoolPct = 90;
    const pool = investorPoolPct/100;
    const investableValue = propertyValue * pool;
    const poolOwnershipPct = investableValue>0 ? Math.min(100, (additionalInvestment/investableValue)*100) : 0;
    const wholePropertyOwnershipPct = poolOwnershipPct * pool;
    const rentToInvestors = expectedMonthlyRent * pool;
    const userGrossRentShare = rentToInvestors * (poolOwnershipPct/100);
    const occRent = userGrossRentShare * (occupancyPct/100);
    const mgmtFee = occRent * (mgmtPct/100);
    const netMonthly = occRent - mgmtFee - otherMonthlyCosts;
    const timeline = Array.from({length:horizonMonths}, (_,i)=>({month:`M${i+1}`, cashflow:netMonthly, cum: Math.max(0, netMonthly*(i+1))}));
    const breakevenMonth = netMonthly>0 ? Math.ceil((additionalInvestment||0)/netMonthly) : Infinity;
    return { netMonthly, mgmtFee, occRent, timeline, breakevenMonth, poolOwnershipPct, wholePropertyOwnershipPct, investorPoolPct, investableValue };
  },[additionalInvestment, expectedMonthlyRent, propertyValue, mgmtPct, occupancyPct, otherMonthlyCosts, horizonMonths]);
  return result;
}

export default function Page(){
  const [search, setSearch] = useState("");
  const [onlyMultiTenant, setOnlyMultiTenant] = useState(false);
  const [areaFilter, setAreaFilter] = useState("any");
  const [priceMin, setPriceMin] = useState(0);
  const [priceMax, setPriceMax] = useState(0);
  const [viewingOpen, setViewingOpen] = useState(false);
  const [selectedForViewing, setSelectedForViewing] = useState(null);

  const [selectedPropertyId, setSelectedPropertyId] = useState(properties[1]?.id || properties[0]?.id);
  const [propertyValue, setPropertyValue] = useState(properties[1]?.propertyValueETB || 0);
  const [expectedMonthlyRent, setExpectedMonthlyRent] = useState(properties[1]?.priceETB || 140000);
  const [additionalInvestment, setAdditionalInvestment] = useState(0);
  const [mgmtPct, setMgmtPct] = useState(10);
  const [occupancyPct, setOccupancyPct] = useState(95);
  const [otherMonthlyCosts, setOtherMonthlyCosts] = useState(5000);
  const [horizonMonths, setHorizonMonths] = useState(24);

  const { netMonthly, mgmtFee, occRent, timeline, breakevenMonth, poolOwnershipPct, wholePropertyOwnershipPct, investorPoolPct, investableValue } = useInvestmentCalc({
    additionalInvestment, expectedMonthlyRent, propertyValue, mgmtPct, occupancyPct, otherMonthlyCosts, horizonMonths
  });

  const filtered = properties.filter((p)=>{
    const hay = (p.title + p.location + p.features.join(" ")).toLowerCase();
    const matches = hay.includes(search.toLowerCase());
    const areaOk = areaFilter==="any" || p.location.toLowerCase().includes(areaFilter.toLowerCase());
    const priceOk = (!priceMin || p.priceETB >= priceMin) && (!priceMax || p.priceETB <= priceMax);
    return matches && areaOk && priceOk && (!onlyMultiTenant || p.multiTenant);
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 text-foreground">
      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b bg-white/90 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 md:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-2xl bg-primary/10 grid place-items-center">
              <Building2 className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <div className="font-semibold tracking-tight">YEZET</div>
              <div className="text-xs text-gray-500 -mt-0.5">Managed listings • No brokerage fees</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#listings" className="hover:underline">Listings</a>
            <a href="#roommates" className="hover:underline">Roommates</a>
            <a href="#calculator" className="hover:underline">Calculator</a>
            <a href="#owners" className="hover:underline">For Owners</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>
          <div className="hidden md:flex items-center gap-4">
            <Button variant="outline" size="sm" className="rounded-2xl">Sign in</Button>
            <Button size="sm" className="rounded-2xl">List your property</Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-14 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Badge className="mb-4 w-fit gap-2" variant="secondary"><ShieldCheck className="h-4 w-4"/> Property Management • Addis Ababa</Badge>
            <h1 className="text-3xl md:text-5xl font-semibold tracking-tight leading-tight">
              Find a home, a roommate, or invest—<span className="text-primary"> all with YEZET.</span>
            </h1>
            <p className="mt-3 text-gray-500 max-w-prose">
              We manage every listing you see here. No brokerage fees for renters.
              Multi-tenant options available. Fractional investing access for trusted friends & family.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a href="#listings"><Button size="lg" className="rounded-2xl gap-2"><Search className="h-5 w-5"/> Browse listings</Button></a>
              <a href="#owners"><Button size="lg" variant="outline" className="rounded-2xl gap-2"><Handshake className="h-5 w-5"/> For property owners</Button></a>
            </div>
            <div className="mt-6 flex flex-wrap gap-3 text-sm text-gray-600">
              <div className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4"/> Utilities support</div>
              <div className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4"/> Compliance & tax guidance</div>
              <div className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4"/> Maintenance & security</div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <Card className="rounded-3xl shadow-xl">
              <CardHeader><CardTitle className="flex items-center gap-2"><Home className="h-5 w-5"/> Quick search</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <Input placeholder="Search by area, building, feature…" value={search} onChange={(e)=> setSearch(e.target.value)} />
                <div className="flex items-center justify-between">
                  <Label htmlFor="multitenant" className="text-sm">Show only multi-tenant (roommate-ready)</Label>
                  <Switch id="multitenant" checked={onlyMultiTenant} onCheckedChange={setOnlyMultiTenant} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Select value={areaFilter} onValueChange={(v)=> setAreaFilter(v)}>
                    <SelectTrigger className="rounded-2xl"><SelectValue placeholder="Neighborhood"/></SelectTrigger>
                    <SelectContent>{/* simplified select; replace with real menu in production */}</SelectContent>
                  </Select>
                  <div className="flex gap-2">
                    <Input type="number" placeholder="Min ETB" value={priceMin} onChange={(e)=> setPriceMin(Number(e.target.value||0))} />
                    <Input type="number" placeholder="Max ETB" value={priceMax} onChange={(e)=> setPriceMax(Number(e.target.value||0))} />
                  </div>
                </div>
                <Button className="rounded-2xl w-full">Search</Button>
                <p className="text-xs text-gray-500">All properties shown are managed by YEZET. Renters pay <strong>no brokerage fee</strong>.</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Listings */}
      <Section id="listings" eyebrow="Managed Listings" title="Available properties" subtitle="Every home here is professionally managed by YEZET—transparent pricing, responsive maintenance, reliable service.">
        <div className="grid md:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <Card key={p.id} className="rounded-3xl overflow-hidden group">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={p.img} alt={p.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center justify-between gap-4">
                  <span>{p.title}</span>
                  {p.multiTenant && <Badge variant="secondary">Multi-tenant</Badge>}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                  <MapPin className="h-4 w-4"/> {p.location}
                </div>
                <ul className="text-sm list-disc pl-5 space-y-1 mb-3">
                  {p.features.map((f, i) => <li key={i}>{f}</li>)}
                </ul>
                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-2xl font-semibold">{formatETB(p.priceETB)}</div>
                    <div className="text-xs text-gray-500">per month</div>
                  </div>
                  <Button className="rounded-2xl" onClick={()=>{ setSelectedForViewing(p); setViewingOpen(true); }}>Request viewing</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* Roommate Finder */}
      <Section id="roommates" eyebrow="Co-living" title="Roommate finder" subtitle="Create a profile, set your preferences, and match into multi-tenant units—fit for your budget and lifestyle.">
        <div className="grid md:grid-cols-2 gap-6">
          {roommatePosts.map((r) => (
            <Card key={r.id} className="rounded-3xl">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2"><Users2 className="h-4 w-4"/>{r.headline}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-sm mb-2">Budget: <strong>{formatETB(r.budgetETB)}</strong>/mo</div>
                <ul className="text-sm list-disc pl-5 space-y-1 mb-4">{r.prefs.map((p, i) => <li key={i}>{p}</li>)}</ul>
                <Button className="rounded-2xl" variant="outline">View profile</Button>
              </CardContent>
            </Card>
          ))}
          <Card className="rounded-3xl">
            <CardHeader className="pb-2"><CardTitle className="text-base flex items-center gap-2"><Users2 className="h-4 w-4"/>Create your roommate post</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <Input placeholder="Headline (e.g., ‘Looking for 1 roommate in Bole’)"/>
              <div className="grid grid-cols-2 gap-3">
                <Input type="number" placeholder="Budget (ETB/month)"/>
                <Select value={"addis"} onValueChange={()=>{}}>
                  <SelectTrigger className="rounded-2xl"><SelectValue placeholder="Area"/></SelectTrigger>
                  <SelectContent/>
                </Select>
              </div>
              <Textarea placeholder="Preferences (quiet, non-smoker, short-term, etc.)"/>
              <Button className="rounded-2xl w-full">Publish</Button>
              <p className="text-xs text-gray-500">Profiles are public to potential roommates. Final matching is coordinated by YEZET for safety and fit.</p>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* Calculator */}
      <Section id="calculator" eyebrow="Numbers that make sense" title="Fractional investing — quick estimate" subtitle="Investor pool is 90% (YEZET retains 10%). Enter your investment in ETB; we compute your % of the 90% pool and estimate your monthly share from that pool.">
        <Card className="rounded-3xl">
          <CardContent className="p-6 md:p-8">
            <TooltipProvider>
              <div className="mb-4 flex items-start gap-2 text-sm text-gray-500">
                <Info className="h-4 w-4 mt-0.5" />
                <div>
                  Investor pool is <strong>90%</strong> (YEZET retains 10%).
                  <Tooltip>
                    <TooltipTrigger className="underline decoration-dotted ml-1">What does this mean?</TooltipTrigger>
                    <TooltipContent className="max-w-xs text-xs">
                      Your ownership is calculated as a percent of the 90% investor pool: investment ÷ (property value × 0.90). Net monthly uses your pool share × rent × occupancy minus management fee and other costs.
                    </TooltipContent>
                  </Tooltip>
                </div>
              </div>
            </TooltipProvider>

            <Tabs defaultValue="inputs">
              { (active, setActive) => (
                <>
                  <TabsList className="rounded-2xl">
                    <TabsTrigger value="inputs" onClick={()=>setActive("inputs")} className="gap-2"><Calculator className="h-4 w-4"/> Inputs</TabsTrigger>
                    <TabsTrigger value="projection" onClick={()=>setActive("projection")} className="gap-2"><TrendingUp className="h-4 w-4"/> Projection</TabsTrigger>
                  </TabsList>

                  <TabsContent when="inputs" activeValue={active} className="mt-6 grid md:grid-cols-5 gap-4">
                    <div className="md:col-span-2 space-y-3">
                      <Label>Property</Label>
                      <Select value={selectedPropertyId} onValueChange={(val)=>{
                        setSelectedPropertyId(val);
                        const p = properties.find(x=>x.id===val);
                        if(p){ setPropertyValue(p.propertyValueETB||0); setExpectedMonthlyRent(p.priceETB||0); }
                      }}>
                        <SelectTrigger className="rounded-2xl"><SelectValue placeholder="Choose property"/></SelectTrigger>
                        <SelectContent/>{/* Simplified */}
                      </Select>

                      <Label className="mt-3">Property value (ETB)</Label>
                      <Input type="number" value={propertyValue} onChange={(e)=> setPropertyValue(Number(e.target.value||0))} />

                      <Label className="mt-3">Expected monthly rent (ETB)</Label>
                      <Input type="number" value={expectedMonthlyRent} onChange={(e)=> setExpectedMonthlyRent(Number(e.target.value||0))} />

                      <Label className="mt-3">Occupancy (%)</Label>
                      <Input type="number" value={occupancyPct} onChange={(e)=> setOccupancyPct(Number(e.target.value||0))} />
                    </div>

                    <div className="md:col-span-2 space-y-3">
                      <Label>Management fee (%)</Label>
                      <Input type="number" value={mgmtPct} onChange={(e)=> setMgmtPct(Number(e.target.value||0))} />

                      <Label className="mt-3">Other monthly costs (ETB)</Label>
                      <Input type="number" value={otherMonthlyCosts} onChange={(e)=> setOtherMonthlyCosts(Number(e.target.value||0))} />

                      <Label className="mt-3">Projection horizon (months)</Label>
                      <Input type="number" value={horizonMonths} onChange={(e)=> setHorizonMonths(Number(e.target.value||0))} />

                      <Label className="mt-3">Additional investment (ETB)</Label>
                      <div className="flex gap-2">
                        <Button type="button" variant="outline" className="rounded-2xl" onClick={()=> setAdditionalInvestment(Math.max(0, additionalInvestment-10000))}>-10,000</Button>
                        <Input type="number" step={10000} value={additionalInvestment} onChange={(e)=> setAdditionalInvestment(Math.max(0, Math.round(Number(e.target.value||0)/10000)*10000))} />
                        <Button type="button" className="rounded-2xl" onClick={()=> setAdditionalInvestment(additionalInvestment+10000)}>+10,000</Button>
                      </div>

                      <div className="mt-3">
                        <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                          <span>Your stake vs 90% pool</span>
                          <span>{(investableValue>0 ? Math.min(100,(additionalInvestment/investableValue)*100):0).toFixed(2)}%</span>
                        </div>
                        <Progress value={investableValue>0 ? Math.min(100,(additionalInvestment/investableValue)*100):0} />
                        <div className="mt-1 text-xs text-gray-500">Pool value: {formatETB(investableValue)}</div>
                      </div>
                    </div>

                    <div className="md:col-span-1">
                      <div className="h-full rounded-2xl bg-gray-100 p-4 flex flex-col gap-3 justify-between">
                        <div>
                          <div className="text-xs text-gray-500 mb-1">Ownership</div>
                          <div className="text-sm">YEZET sponsor stake: <strong>10%</strong> (not investable)</div>
                          <div className="text-sm">Investor pool: <strong>{investorPoolPct}%</strong></div>
                          <div className="text-sm">Your pool share: <strong>{poolOwnershipPct?.toFixed(2)}%</strong></div>
                          <div className="text-sm">≈ Whole property: <strong>{wholePropertyOwnershipPct?.toFixed(2)}%</strong></div>
                        </div>
                        <div>
                          <div className="text-xs text-gray-500 mb-1">Net monthly (est.)</div>
                          <div className="text-2xl font-semibold">{formatETB(netMonthly)}</div>
                        </div>
                        <div>
                          <div className="text-xs text-gray-500 mb-1">Mgmt fee on your rent share</div>
                          <div className="text-lg">{formatETB(mgmtFee)}</div>
                        </div>
                        <div>
                          <div className="text-xs text-gray-500 mb-1">Breakeven on added investment</div>
                          <div className="text-lg">{Number.isFinite(breakevenMonth)?breakevenMonth:"—"} months</div>
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent when="projection" activeValue={active} className="mt-6">
                    <div className="h-72 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={timeline} margin={{ top: 10, right: 16, left: -10, bottom: 0 }}>
                          <defs>
                            <linearGradient id="colorA" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="currentColor" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="currentColor" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                          <XAxis dataKey="month"/>
                          <YAxis tickFormatter={(v) => `${Math.round(v/1000)}k`} />
                          <Tooltip formatter={(v) => formatETB(v)} />
                          <Area type="monotone" dataKey="cum" stroke="currentColor" fillOpacity={1} fill="url(#colorA)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                    <p className="text-xs text-gray-500 mt-3">This projection uses your share of the 90% investor pool (YEZET retains 10%) and your selected assumptions.</p>
                  </TabsContent>
                </>
              )}
            </Tabs>
          </CardContent>
        </Card>
      </Section>

      {/* For Owners */}
      <Section id="owners" eyebrow="Partner with YEZET" title="Property owners — we make life easier" subtitle="Full-service management focused on compliance, stable occupancy, and clear reporting.">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: <ShieldCheck className="h-5 w-5"/>, title: "Compliance & taxes", body: "We help you navigate local regulations, filings, and receipts so you stay on the right side of the rules." },
            { icon: <Users2 className="h-5 w-5"/>, title: "Tenant placement", body: "Screened tenants, clear contracts (with proper notice terms), and responsive support." },
            { icon: <Home className="h-5 w-5"/>, title: "Maintenance & security", body: "Trusted vendors for cleaning, repairs, and building security coordination." },
          ].map((f, idx) => (
            <Card key={idx} className="rounded-3xl">
              <CardHeader className="pb-2"><CardTitle className="text-base flex items-center gap-2">{f.icon}{f.title}</CardTitle></CardHeader>
              <CardContent><p className="text-sm text-gray-600">{f.body}</p></CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-6">
          <Card className="rounded-3xl">
            <CardContent className="p-6 md:p-8 grid md:grid-cols-2 gap-6 items-center">
              <div>
                <h3 className="text-xl font-semibold mb-2">Our standard fee: 10% of collected rent</h3>
                <p className="text-sm text-gray-600">Transparent terms, no junk fees. We can coordinate utilities under your name or tenant’s, and provide monthly summaries.</p>
              </div>
              <div className="flex md:justify-end">
                <Button size="lg" className="rounded-2xl">Request a proposal</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" eyebrow="Say hello" title="Contact YEZET" subtitle="We’d love to hear from you.">
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="rounded-3xl">
            <CardContent className="p-6 md:p-8 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><Label>Your name</Label><Input placeholder="Your full name" /></div>
                <div><Label>Phone</Label><Input placeholder="+251 9xx xxx xxx" /></div>
                <div className="md:col-span-2"><Label>Email</Label><Input placeholder="eyob1994@gmail.com" defaultValue="eyob1994@gmail.com" /></div>
                <div className="md:col-span-2"><Label>Message</Label><Textarea rows={4} placeholder="Tell us what you need—renting, management, or investing." /></div>
              </div>
              <Button className="rounded-2xl">Send</Button>
              <p className="text-xs text-gray-500">By sending, you agree we may contact you about your request.</p>
            </CardContent>
          </Card>

          <Card className="rounded-3xl">
            <CardContent className="p-6 md:p-8 space-y-4">
              <div className="flex items-center gap-2 text-sm"><Phone className="h-4 w-4"/> +251 913 053 606</div>
              <div className="flex items-center gap-2 text-sm"><Mail className="h-4 w-4"/> eyob1994@gmail.com</div>
              <div className="flex items-center gap-2 text-sm"><Instagram className="h-4 w-4"/> @yezet.et</div>
              <div className="flex items-center gap-2 text-sm"><Building2 className="h-4 w-4"/> Addis Ababa, Ethiopia</div>
              <div className="pt-2 text-xs text-gray-500">Renters who find a unit through YEZET pay <strong>no additional property/brokerage fee</strong>.</div>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* Footer & Viewing Dialog */}
      <footer className="border-t mt-10">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="font-semibold tracking-tight">YEZET</div>
            <div className="text-xs text-gray-500">© {new Date().getFullYear()} YEZET. All listings managed by YEZET. Fractional access is private & invitation-only.</div>
          </div>
          <div className="flex gap-4 text-sm">
            <a href="#listings" className="hover:underline">Listings</a>
            <a href="#roommates" className="hover:underline">Roommates</a>
            <a href="#calculator" className="hover:underline">Calculator</a>
            <a href="#owners" className="hover:underline">For Owners</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </div>
        </div>
      </footer>

      <Dialog open={viewingOpen} onOpenChange={setViewingOpen}>
        <DialogContent className="rounded-3xl">
          <DialogHeader>
            <DialogTitle>Request a viewing</DialogTitle>
            <DialogDescription>We’ll contact you to confirm a time.</DialogDescription>
          </DialogHeader>
          {selectedForViewing && (
            <div className="space-y-3">
              <div className="text-sm"><strong>Property:</strong> {selectedForViewing.title}</div>
              <div className="text-sm text-gray-500 flex items-center gap-2"><MapPin className="h-4 w-4"/> {selectedForViewing.location}</div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div><Label>Your name</Label><Input placeholder="Full name" /></div>
                <div><Label>Phone</Label><Input placeholder="+251 9xx xxx xxx" /></div>
                <div className="md:col-span-2"><Label>Email</Label><Input placeholder="eyob1994@gmail.com" defaultValue="eyob1994@gmail.com" /></div>
                <div className="md:col-span-2"><Label>Preferred date/time</Label><Input placeholder="e.g., Tuesday 3pm" /></div>
                <div className="md:col-span-2"><Label>Notes</Label><Textarea placeholder="Anything we should know?" /></div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={()=> setViewingOpen(false)}>Cancel</Button>
            <Button onClick={()=> setViewingOpen(false)}>Submit</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

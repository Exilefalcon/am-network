"use client";
import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Printer,
  Factory,
  FlaskConical,
  MapPin,
  Users,
  Rocket,
  Calendar,
  FileText,
  Search,
  Mail,
  Link as LinkIcon,
  Building2,
  Package,
  Star,
  User2,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import Image from "next/image";
/* ------------------------------------------------------------------ */
/* Sample Data                                                         */
/* ------------------------------------------------------------------ */

type Member = {
  id: string;
  name: string;
  type: "SME" | "Supplier" | "Service Bureau" | "Academia" | "Enterprise";
  location: string;
  processes: string[];
  materials: string[];
  focus: string;
  email: string;
  website: string;
};

const MEMBERS: Member[] = [
  {
    id: "m1",
    name: "Nordic AM Labs",
    type: "SME",
    location: "Copenhagen, DK",
    processes: ["FDM", "SLS"],
    materials: ["PLA", "Nylon"],
    focus: "Rapid prototyping for medtech",
    email: "contact@nordicamlabs.io",
    website: "https://example.com",
  },
  {
    id: "m2",
    name: "Scandimet Powders",
    type: "Supplier",
    location: "Aarhus, DK",
    processes: ["PBF-LB/M"],
    materials: ["Ti-6Al-4V", "316L"],
    focus: "Certified metal powders for aerospace & health",
    email: "hello@scandimet.com",
    website: "https://example.com",
  },
  {
    id: "m3",
    name: "DTU Additive Research",
    type: "Academia",
    location: "Lyngby, DK",
    processes: ["SLA", "SLM"],
    materials: ["Resin", "AlSi10Mg"],
    focus: "Process monitoring & in-situ QA",
    email: "info@dtu-am.dk",
    website: "https://example.com",
  },
  {
    id: "m4",
    name: "GreenPrint Service Bureau",
    type: "Service Bureau",
    location: "Odense, DK",
    processes: ["MJF", "FDM"],
    materials: ["PA12", "rPETG"],
    focus: "Low-volume end-use parts with recycled polymers",
    email: "team@greenprint.io",
    website: "https://example.com",
  },
  // New suppliers (more cards on page)
  {
    id: "m5",
    name: "Jutland Precision AM",
    type: "Service Bureau",
    location: "Viborg, DK",
    processes: ["SLM", "PBF-LB/M"],
    materials: ["316L", "AlSi10Mg"],
    focus: "Metal brackets & fixtures for food processing OEMs",
    email: "orders@jpa.dk",
    website: "https://example.com",
  },
  {
    id: "m6",
    name: "BlueWave Dental Prints",
    type: "SME",
    location: "Aalborg, DK",
    processes: ["SLA"],
    materials: ["Resin"],
    focus: "Dental models & trays with medical-grade resins",
    email: "hello@bluewavedental.dk",
    website: "https://example.com",
  },
  {
    id: "m7",
    name: "EcoPowder Nordic",
    type: "Supplier",
    location: "Roskilde, DK",
    processes: ["PBF-LB/M", "DED"],
    materials: ["Ti-6Al-4V", "316L"],
    focus: "Recycled-content metal powders with batch traceability",
    email: "sales@ecopowder.dk",
    website: "https://example.com",
  },
  {
    id: "m8",
    name: "RapidForm Aarhus",
    type: "Service Bureau",
    location: "Aarhus, DK",
    processes: ["FDM", "MJF", "SLS"],
    materials: ["PLA", "PA12", "Nylon", "rPETG"],
    focus: "Same-day prototypes, 48h low-volume production",
    email: "team@rapidform.dk",
    website: "https://example.com",
  },
];

const PROJECTS = [
  {
    id: "p1",
    title: "Lightweight bracket redesign",
    lead: "Nordic AM Labs",
    lookingFor: ["Topology optimization", "Fatigue testing"],
    tags: ["Aerospace", "DfAM"],
  },
  {
    id: "p2",
    title: "Powder reuse traceability pilot",
    lead: "DTU Additive Research",
    lookingFor: ["LIMS/MES", "Material analytics"],
    tags: ["Metals", "Sustainability"],
  },
];

const EVENTS = [
  { id: "e1", title: "Nordic AM Meetup – Quality by Design", date: "2025-09-12", where: "DTU Skylab, Lyngby" },
  { id: "e2", title: "Hands-on: Intro to MJF", date: "2025-10-03", where: "Odense Makerspace" },
];

const PROCESSES = ["FDM", "SLA", "SLS", "MJF", "SLM", "PBF-LB/M", "DED"];
const MATERIALS = ["PLA", "Resin", "Nylon", "PA12", "rPETG", "Ti-6Al-4V", "316L", "AlSi10Mg"];
const TYPES = ["SME", "Supplier", "Service Bureau", "Academia", "Enterprise"];

/* ------------------------------------------------------------------ */
/* UI Helper                                                           */
/* ------------------------------------------------------------------ */

function Section({
  title,
  icon: Icon,
  children,
  className = "",
}: {
  title: string;
  icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex items-center gap-2 text-sm font-medium text-blue-900">
        {Icon ? <Icon className="h-4 w-4" /> : null}
        <span>{title}</span>
      </div>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Types for orders & reviews                                          */
/* ------------------------------------------------------------------ */

type OrderStatus = "Received" | "In Production" | "Ready" | "Delivered";

type Order = {
  id: string;
  supplierId: string;
  supplierName: string;
  process: string;
  material: string;
  qty: number;
  fileName: string;
  notes?: string;
  placedAt: string;
  dueDate?: string;
  status: OrderStatus;
  history: { date: string; status: OrderStatus }[];
  review?: { stars: number; text: string };
};

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export default function AMNetworkInterface() {
  const [q, setQ] = useState("");
  const [proc, setProc] = useState("");
  const [mat, setMat] = useState("");
  const [typ, setTyp] = useState("");
  const [openMember, setOpenMember] = useState<null | Member>(null);

  const [activeTab, setActiveTab] = useState<
    "directory" | "projects" | "events" | "resources" | "order" | "tracking" | "reviews" | "profile"
  >("directory");

  const [selectedSupplier, setSelectedSupplier] = useState<null | Member>(null);

  const [orders, setOrders] = useState<Order[]>([
    {
      id: "o-1001",
      supplierId: "m4",
      supplierName: "GreenPrint Service Bureau",
      process: "MJF",
      material: "PA12",
      qty: 12,
      fileName: "gearbox-cover-v3.stl",
      placedAt: new Date().toISOString(),
      dueDate: "",
      status: "In Production",
      history: [
        { date: new Date().toISOString(), status: "Received" },
        { date: new Date().toISOString(), status: "In Production" },
      ],
    },
  ]);

  // Order form state
  const [orderFile, setOrderFile] = useState<File | null>(null);
  const [orderQty, setOrderQty] = useState<number>(1);
  const [orderProcess, setOrderProcess] = useState<string>("");
  const [orderMaterial, setOrderMaterial] = useState<string>("");
  const [orderDue, setOrderDue] = useState<string>("");
  const [orderNotes, setOrderNotes] = useState<string>("");

  // Profile (demo)
  const [profile, setProfile] = useState({
    company: "Skylab Robotics ApS",
    contact: "Mette Sørensen",
    email: "mette@skylabrobotics.dk",
    city: "Copenhagen, DK",
  });

  const filtered = useMemo(() => {
    return MEMBERS.filter((m) => {
      const matchesQ = q
        ? [m.name, m.location, m.focus, ...m.processes, ...m.materials]
            .join(" ")
            .toLowerCase()
            .includes(q.toLowerCase())
        : true;
      const matchesProc = proc ? m.processes.includes(proc) : true;
      const matchesMat = mat ? m.materials.includes(mat) : true;
      const matchesTyp = typ ? m.type === typ : true;
      return matchesQ && matchesProc && matchesMat && matchesTyp;
    });
  }, [q, proc, mat, typ]);

  /* ----------------------------- Actions ---------------------------- */

  function startOrderForSupplier(s: Member) {
    setSelectedSupplier(s);
    // reset form defaults to supplier's first options
    setOrderProcess(s.processes[0] ?? "");
    setOrderMaterial(s.materials[0] ?? "");
    setOrderQty(1);
    setOrderDue("");
    setOrderNotes("");
    setOrderFile(null);
    setActiveTab("order");
    window.location.hash = "#order";
  }

  function placeOrder() {
    if (!selectedSupplier) return;
    if (!orderFile || !orderProcess || !orderMaterial) {
      alert("Please upload an STL and choose process & material.");
      return;
    }
    const newOrder: Order = {
      id: `o-${Math.floor(Math.random() * 1_000_000)}`,
      supplierId: selectedSupplier.id,
      supplierName: selectedSupplier.name,
      process: orderProcess,
      material: orderMaterial,
      qty: orderQty || 1,
      fileName: orderFile.name,
      notes: orderNotes,
      placedAt: new Date().toISOString(),
      dueDate: orderDue,
      status: "Received",
      history: [{ date: new Date().toISOString(), status: "Received" }],
    };
    setOrders((prev) => [newOrder, ...prev]);
    setActiveTab("tracking");
    window.location.hash = "#tracking";
  }

  function advanceStatus(orderId: string) {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        const flow: OrderStatus[] = ["Received", "In Production", "Ready", "Delivered"];
        const idx = flow.indexOf(o.status);
        const next = flow[Math.min(idx + 1, flow.length - 1)];
        if (next === o.status) return o;
        const updated = {
          ...o,
          status: next,
          history: [...o.history, { date: new Date().toISOString(), status: next }],
        };
        return updated;
      })
    );
  }

  function submitReview(orderId: string, stars: number, text: string) {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, review: { stars, text } } : o))
    );
    alert("Thanks for your review!");
  }

  /* ------------------------------------------------------------------ */

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
      {/* Header / Nav */}
      <header className="border-b border-blue-200 bg-white/70 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2 text-blue-900">
            <Image
              src="/logo.png" 
              width={28}
              height={28}
              alt="Printernet logo"
              priority
              className="rounded"
            />
            <span className="font-semibold">Printernet</span>
          </div>
          <nav className="hidden gap-4 md:flex">
            <a href="#directory" onClick={() => setActiveTab("directory")} className="text-sm text-blue-800 hover:underline">
              Directory
            </a>
            <a href="#projects" onClick={() => setActiveTab("projects")} className="text-sm text-blue-800 hover:underline">
              Projects
            </a>
            <a href="#events" onClick={() => setActiveTab("events")} className="text-sm text-blue-800 hover:underline">
              Events
            </a>
            <a href="#resources" onClick={() => setActiveTab("resources")} className="text-sm text-blue-800 hover:underline">
              Resources
            </a>
            <a href="#order" onClick={() => setActiveTab("order")} className="text-sm text-blue-800 hover:underline">
              Order
            </a>
            <a href="#tracking" onClick={() => setActiveTab("tracking")} className="text-sm text-blue-800 hover:underline">
              Tracking
            </a>
            <a href="#reviews" onClick={() => setActiveTab("reviews")} className="text-sm text-blue-800 hover:underline">
              Reviews
            </a>
            <a href="#profile" onClick={() => setActiveTab("profile")} className="text-sm text-blue-800 hover:underline">
              Profile
            </a>
          </nav>
          <Button className="bg-blue-600 text-white hover:bg-blue-700">Join the Network</Button>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="space-y-4 md:col-span-2">
            <h1 className="text-3xl font-bold leading-tight text-blue-900 md:text-4xl">
              Connect. Collaborate. Accelerate. {" "}
              <span className="text-blue-600">AM</span>.
            </h1>
            <p className="text-blue-800/80">
              A curated network for SMEs, suppliers, service bureaus, academia, and enterprises to
              find partners, share resources, and launch AM projects faster.
            </p>
            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-400" />
                <Input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  className="border-blue-300 pl-9 focus-visible:ring-blue-500"
                  placeholder="Search members, materials, processes, locations..."
                />
              </div>
              <Button variant="secondary" className="bg-blue-50 text-blue-700 hover:bg-blue-100">
                <Rocket className="mr-2 h-4 w-4" />
                Propose Collaboration
              </Button>
            </div>
          </div>

          <Card className="border border-blue-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base text-blue-900">
                <Factory className="h-5 w-5" />
                Quick Stats (sample)
              </CardTitle>
              <CardDescription className="text-blue-700/70">What’s inside the network today</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-2xl font-semibold text-blue-900">46</div>
                <div className="text-xs text-blue-700/70">Organizations</div>
              </div>
              <div>
                <div className="text-2xl font-semibold text-blue-900">92</div>
                <div className="text-xs text-blue-700/70">Active Projects</div>
              </div>
              <div>
                <div className="text-2xl font-semibold text-blue-900">16</div>
                <div className="text-xs text-blue-700/70">Events / year</div>
              </div>
              <div>
                <div className="text-2xl font-semibold text-blue-900">31</div>
                <div className="text-xs text-blue-700/70">Materials</div>
              </div>
            </CardContent>
            <CardFooter className="flex gap-2">
              <Badge className="border border-blue-200 bg-blue-50 text-blue-700">Metals</Badge>
              <Badge className="border border-blue-200 bg-blue-50 text-blue-700">Polymers</Badge>
              <Badge className="border border-blue-200 bg-blue-50 text-blue-700">Ceramics</Badge>
            </CardFooter>
          </Card>
        </div>
      </section>

      {/* Filters */}
      <section className="mx-auto max-w-7xl px-4 pb-6">
        <Card className="border border-blue-200">
          <CardContent className="grid gap-4 p-4 sm:grid-cols-4">
            <div>
              <div className="mb-2 text-xs font-medium text-blue-700">Process</div>
              <Select value={proc} onValueChange={setProc}>
                <SelectTrigger className="border-blue-300 focus:ring-blue-500">
                  <SelectValue placeholder="Any" />
                </SelectTrigger>
                <SelectContent className="border-blue-200">
                  {PROCESSES.map((p) => (
                    <SelectItem key={p} value={p} className="focus:bg-blue-50 focus:text-blue-900">
                      {p}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <div className="mb-2 text-xs font-medium text-blue-700">Material</div>
              <Select value={mat} onValueChange={setMat}>
                <SelectTrigger className="border-blue-300 focus:ring-blue-500">
                  <SelectValue placeholder="Any" />
                </SelectTrigger>
                <SelectContent className="border-blue-200">
                  {MATERIALS.map((m) => (
                    <SelectItem key={m} value={m} className="focus:bg-blue-50 focus:text-blue-900">
                      {m}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <div className="mb-2 text-xs font-medium text-blue-700">Organization</div>
              <Select value={typ} onValueChange={setTyp}>
                <SelectTrigger className="border-blue-300 focus:ring-blue-500">
                  <SelectValue placeholder="Any" />
                </SelectTrigger>
                <SelectContent className="border-blue-200">
                  {TYPES.map((t) => (
                    <SelectItem key={t} value={t} className="focus:bg-blue-50 focus:text-blue-900">
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end gap-2">
              <Button
                variant="secondary"
                onClick={() => {
                  setProc("");
                  setMat("");
                  setTyp("");
                }}
                className="bg-blue-50 text-blue-700 hover:bg-blue-100"
              >
                Clear filters
              </Button>
              <Button className="bg-blue-600 text-white hover:bg-blue-700" onClick={() => (window.location.hash = "#directory")}>
                Apply
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Main Tabs */}
      <section className="mx-auto max-w-7xl px-4 pb-12">
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)}>
          <TabsList className="flex w-full justify-start gap-2 overflow-x-auto border border-blue-200 bg-blue-50">
            <TabsTrigger value="directory" id="directory" className="gap-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Users className="h-4 w-4" /> Directory
            </TabsTrigger>
            <TabsTrigger value="projects" id="projects" className="gap-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <FileText className="h-4 w-4" /> Projects
            </TabsTrigger>
            <TabsTrigger value="events" id="events" className="gap-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Calendar className="h-4 w-4" /> Events
            </TabsTrigger>
            <TabsTrigger value="resources" id="resources" className="gap-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <LinkIcon className="h-4 w-4" /> Resources
            </TabsTrigger>
            <TabsTrigger value="order" id="order" className="gap-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Package className="h-4 w-4" /> Order
            </TabsTrigger>
            <TabsTrigger value="tracking" id="tracking" className="gap-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <CheckCircle2 className="h-4 w-4" /> Tracking
            </TabsTrigger>
            <TabsTrigger value="reviews" id="reviews" className="gap-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Star className="h-4 w-4" /> Reviews
            </TabsTrigger>
            <TabsTrigger value="profile" id="profile" className="gap-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <User2 className="h-4 w-4" /> Profile
            </TabsTrigger>
          </TabsList>

          {/* Directory */}
          <TabsContent value="directory" className="pt-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((m) => (
                <motion.div key={m.id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                  <Card className="h-full border border-blue-200">
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between gap-2 text-base text-blue-900">
                        <span className="truncate">{m.name}</span>
                        <Badge className="bg-blue-600 text-white">{m.type}</Badge>
                      </CardTitle>
                      <CardDescription className="flex items-center gap-2 text-blue-700">
                        <MapPin className="h-4 w-4" />
                        {m.location}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        {m.processes.map((p) => (
                          <Badge key={p} className="border border-blue-200 bg-blue-50 text-blue-700">
                            {p}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        {m.materials.map((mm) => (
                          <Badge key={mm} variant="outline" className="border-blue-300 text-blue-800">
                            {mm}
                          </Badge>
                        ))}
                      </div>
                      <p className="line-clamp-3 text-sm text-blue-800/80">{m.focus}</p>
                    </CardContent>
                    <CardFooter className="flex flex-wrap items-center gap-2">
                      <Button size="sm" variant="secondary" onClick={() => setOpenMember(m)} className="bg-blue-50 text-blue-700 hover:bg-blue-100">
                        View profile
                      </Button>
                      <Button size="sm" className="bg-blue-600 text-white hover:bg-blue-700" asChild>
                        <a href={`mailto:${m.email}`}>
                          <Mail className="mr-2 h-4 w-4" /> Contact
                        </a>
                      </Button>
                      <Button
                        size="sm"
                        className="bg-blue-600 text-white hover:bg-blue-700"
                        onClick={() => startOrderForSupplier(m)}
                      >
                        <Package className="mr-2 h-4 w-4" /> Place order
                      </Button>
                      <Button size="sm" variant="secondary" className="bg-blue-50 text-blue-700 hover:bg-blue-100" asChild>
                        <a href={m.website} target="_blank" rel="noreferrer">
                          <LinkIcon className="mr-2 h-4 w-4" /> Website
                        </a>
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </div>
            {filtered.length === 0 && (
              <div className="rounded-lg border border-dashed border-blue-300 p-8 text-center text-blue-700">
                No members match your filters. Try clearing them above.
              </div>
            )}
          </TabsContent>

          {/* Projects */}
          <TabsContent value="projects" className="pt-6">
            <div className="grid gap-4 md:grid-cols-2">
              {PROJECTS.map((p) => (
                <Card key={p.id} className="border border-blue-200">
                  <CardHeader>
                    <CardTitle className="text-base text-blue-900">{p.title}</CardTitle>
                    <CardDescription className="text-blue-700/80">Lead: {p.lead}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Section title="Looking for" icon={Users}>
                      <div className="flex flex-wrap gap-2">
                        {p.lookingFor.map((t) => (
                          <Badge key={t} className="border border-blue-200 bg-blue-50 text-blue-700">
                            {t}
                          </Badge>
                        ))}
                      </div>
                    </Section>
                    <div className="flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <Badge key={t} variant="outline" className="border-blue-300 text-blue-800">
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button size="sm" className="bg-blue-600 text-white hover:bg-blue-700">
                      <Rocket className="mr-2 h-4 w-4" /> Propose to collaborate
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Events */}
          <TabsContent value="events" className="pt-6">
            <div className="space-y-3">
              {EVENTS.map((e) => (
                <Card key={e.id} className="border border-blue-200">
                  <CardContent className="flex items-center justify-between gap-4 p-4">
                    <div className="flex items-center gap-3">
                      <Calendar className="h-5 w-5" />
                      <div>
                        <div className="font-medium text-blue-900">{e.title}</div>
                        <div className="text-sm text-blue-800/80">
                          {new Date(e.date).toLocaleDateString()} • {e.where}
                        </div>
                      </div>
                    </div>
                    <Button size="sm" variant="secondary" className="bg-blue-50 text-blue-700 hover:bg-blue-100">
                      Add to calendar
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Resources */}
          <TabsContent value="resources" className="pt-6">
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="border border-blue-200">
                <CardHeader>
                  <CardTitle className="text-base text-blue-900">Getting Started with DfAM</CardTitle>
                  <CardDescription className="text-blue-700/80">A short guide for designers new to AM</CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button size="sm" variant="secondary" className="bg-blue-50 text-blue-700 hover:bg-blue-100">
                    <FileText className="mr-2 h-4 w-4" /> Open guide
                  </Button>
                </CardFooter>
              </Card>
              <Card className="border border-blue-200">
                <CardHeader>
                  <CardTitle className="text-base text-blue-900">Standards & Certification Overview</CardTitle>
                  <CardDescription className="text-blue-700/80">Key ISO/ASTM standards and where to find them</CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button size="sm" variant="secondary" className="bg-blue-50 text-blue-700 hover:bg-blue-100">
                    <LinkIcon className="mr-2 h-4 w-4" /> Visit resources
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </TabsContent>

          {/* ORDER PAGE */}
          <TabsContent value="order" className="pt-6">
            <div className="grid gap-4 md:grid-cols-3">
              <Card className="border border-blue-200 md:col-span-2">
                <CardHeader>
                  <CardTitle className="text-base text-blue-900">Upload & Configure Order</CardTitle>
                  <CardDescription className="text-blue-700/80">
                    {selectedSupplier ? (
                      <>Supplier: <span className="font-medium text-blue-900">{selectedSupplier.name}</span></>
                    ) : (
                      <>Choose a supplier from <button className="underline" onClick={() => setActiveTab("directory")}>Directory</button></>
                    )}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <div className="mb-2 text-xs font-medium text-blue-700">STL File</div>
                      <Input
                        type="file"
                        accept=".stl"
                        onChange={(e) => setOrderFile(e.target.files?.[0] ?? null)}
                        className="border-blue-300"
                      />
                      {orderFile && (
                        <p className="mt-1 text-xs text-blue-700/80">Selected: {orderFile.name}</p>
                      )}
                    </div>
                    <div>
                      <div className="mb-2 text-xs font-medium text-blue-700">Quantity</div>
                      <Input
                        type="number"
                        min={1}
                        value={orderQty}
                        onChange={(e) => setOrderQty(parseInt(e.target.value || "1", 10))}
                        className="border-blue-300"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <div className="mb-2 text-xs font-medium text-blue-700">Process</div>
                      <Select
                        value={orderProcess}
                        onValueChange={setOrderProcess}
                        disabled={!selectedSupplier}
                      >
                        <SelectTrigger className="border-blue-300">
                          <SelectValue placeholder="Select process" />
                        </SelectTrigger>
                        <SelectContent className="border-blue-200">
                          {(selectedSupplier?.processes ?? PROCESSES).map((p) => (
                            <SelectItem key={p} value={p} className="focus:bg-blue-50">
                              {p}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <div className="mb-2 text-xs font-medium text-blue-700">Material</div>
                      <Select
                        value={orderMaterial}
                        onValueChange={setOrderMaterial}
                        disabled={!selectedSupplier}
                      >
                        <SelectTrigger className="border-blue-300">
                          <SelectValue placeholder="Select material" />
                        </SelectTrigger>
                        <SelectContent className="border-blue-200">
                          {(selectedSupplier?.materials ?? MATERIALS).map((m) => (
                            <SelectItem key={m} value={m} className="focus:bg-blue-50">
                              {m}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <div className="mb-2 text-xs font-medium text-blue-700">Due date</div>
                      <Input
                        type="date"
                        value={orderDue}
                        onChange={(e) => setOrderDue(e.target.value)}
                        className="border-blue-300"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 text-xs font-medium text-blue-700">Notes (tolerances, surface, color)</div>
                    <textarea
                      value={orderNotes}
                      onChange={(e) => setOrderNotes(e.target.value)}
                      className="w-full rounded-md border border-blue-300 p-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                      rows={4}
                      placeholder="e.g., ±0.1 mm on holes Ø6; black dye; vapour-smooth"
                    />
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end">
                  <Button className="bg-blue-600 text-white hover:bg-blue-700" onClick={placeOrder}>
                    <Package className="mr-2 h-4 w-4" /> Place Order
                  </Button>
                </CardFooter>
              </Card>

              <Card className="border border-blue-200">
                <CardHeader>
                  <CardTitle className="text-base text-blue-900">Order Summary</CardTitle>
                  <CardDescription className="text-blue-700/80">Review before placing</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-blue-900">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4" />
                    <span>{selectedSupplier ? selectedSupplier.name : "No supplier selected"}</span>
                  </div>
                  <div>File: <span className="font-medium">{orderFile?.name || "—"}</span></div>
                  <div>Qty: <span className="font-medium">{orderQty}</span></div>
                  <div>Process: <span className="font-medium">{orderProcess || "—"}</span></div>
                  <div>Material: <span className="font-medium">{orderMaterial || "—"}</span></div>
                  <div>Due: <span className="font-medium">{orderDue || "—"}</span></div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* TRACKING */}
          <TabsContent value="tracking" className="pt-6">
            <div className="space-y-4">
              {orders.map((o) => (
                <Card key={o.id} className="border border-blue-200">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between text-base text-blue-900">
                      <span>Order {o.id}</span>
                      <Badge className="bg-blue-600 text-white">{o.status}</Badge>
                    </CardTitle>
                    <CardDescription className="text-blue-700/80">
                      {o.supplierName} • {o.fileName} • {o.qty} pcs
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="text-sm text-blue-800/80">
                      Placed: {new Date(o.placedAt).toLocaleString()}
                      {o.dueDate ? ` • Due: ${new Date(o.dueDate).toLocaleDateString()}` : ""}
                    </div>
                    <div className="rounded-md border border-blue-200 p-3">
                      <div className="text-xs font-medium text-blue-700 mb-2">History</div>
                      <ul className="list-disc pl-5 text-sm text-blue-900">
                        {o.history.map((h, i) => (
                          <li key={i}>
                            {h.status} — {new Date(h.date).toLocaleString()}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                  <CardFooter className="flex gap-2">
                    {o.status !== "Delivered" && (
                      <Button
                        size="sm"
                        className="bg-blue-600 text-white hover:bg-blue-700"
                        onClick={() => advanceStatus(o.id)}
                      >
                        Advance status
                      </Button>
                    )}
                    {o.status === "Delivered" && !o.review && (
                      <Button
                        size="sm"
                        variant="secondary"
                        className="bg-blue-50 text-blue-700 hover:bg-blue-100"
                        onClick={() => setActiveTab("reviews")}
                      >
                        Leave a review
                      </Button>
                    )}
                  </CardFooter>
                </Card>
              ))}
              {orders.length === 0 && (
                <div className="rounded-lg border border-dashed border-blue-300 p-8 text-center text-blue-700">
                  No orders yet. Start in the Directory and click “Place order”.
                </div>
              )}
            </div>
          </TabsContent>

          {/* REVIEWS */}
          <TabsContent value="reviews" className="pt-6">
            <div className="grid gap-4 md:grid-cols-2">
              {orders
                .filter((o) => o.status === "Delivered")
                .map((o) => (
                  <ReviewCard key={o.id} order={o} onSubmit={submitReview} />
                ))}
              {orders.filter((o) => o.status === "Delivered").length === 0 && (
                <div className="rounded-lg border border-dashed border-blue-300 p-8 text-center text-blue-700 md:col-span-2">
                  Delivered orders will appear here for review.
                </div>
              )}
            </div>
          </TabsContent>

          {/* PROFILE */}
          <TabsContent value="profile" className="pt-6">
            <div className="grid gap-4 md:grid-cols-3">
              <Card className="border border-blue-200">
                <CardHeader>
                  <CardTitle className="text-base text-blue-900">Customer Profile</CardTitle>
                  <CardDescription className="text-blue-700/80">SME information</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div>
                    <div className="mb-1 text-xs text-blue-700">Company</div>
                    <Input
                      value={profile.company}
                      onChange={(e) => setProfile({ ...profile, company: e.target.value })}
                      className="border-blue-300"
                    />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <div className="mb-1 text-xs text-blue-700">Contact</div>
                      <Input
                        value={profile.contact}
                        onChange={(e) => setProfile({ ...profile, contact: e.target.value })}
                        className="border-blue-300"
                      />
                    </div>
                    <div>
                      <div className="mb-1 text-xs text-blue-700">Email</div>
                      <Input
                        value={profile.email}
                        onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                        className="border-blue-300"
                      />
                    </div>
                  </div>
                  <div>
                    <div className="mb-1 text-xs text-blue-700">City</div>
                    <Input
                      value={profile.city}
                      onChange={(e) => setProfile({ ...profile, city: e.target.value })}
                      className="border-blue-300"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-blue-200 md:col-span-2">
                <CardHeader>
                  <CardTitle className="text-base text-blue-900">Previous Orders</CardTitle>
                  <CardDescription className="text-blue-700/80">History for {profile.company}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {orders.map((o) => (
                    <div key={o.id} className="rounded-md border border-blue-200 p-3 text-sm">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="font-medium text-blue-900">
                          {o.fileName} • {o.qty} pcs
                        </div>
                        <Badge className="bg-blue-50 text-blue-700 border border-blue-200">{o.status}</Badge>
                      </div>
                      <div className="text-blue-800/80">
                        {o.supplierName} • {o.process} • {o.material}
                      </div>
                      {o.review && (
                        <div className="mt-1 text-blue-800/80">
                          Review: {"★".repeat(o.review.stars)}{" "}
                          <span className="ml-2">{o.review.text}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </section>

      {/* Member Dialog */}
      <Dialog
        open={!!openMember}
        onOpenChange={(open) => {
          if (!open) setOpenMember(null);
        }}
      >
        <DialogContent className="max-w-lg border-blue-200">
          {openMember && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center justify-between gap-2 text-blue-900">
                  <span>{openMember.name}</span>
                  <Badge className="bg-blue-600 text-white">{openMember.type}</Badge>
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-blue-800/80">
                  <Building2 className="h-4 w-4" />
                  {openMember.location}
                </div>

                <Section title="Processes" icon={Printer}>
                  <div className="flex flex-wrap gap-2">
                    {openMember.processes.map((p) => (
                      <Badge key={p} className="border border-blue-200 bg-blue-50 text-blue-700">
                        {p}
                      </Badge>
                    ))}
                  </div>
                </Section>

                <Section title="Materials" icon={FlaskConical}>
                  <div className="flex flex-wrap gap-2">
                    {openMember.materials.map((m) => (
                      <Badge key={m} variant="outline" className="border-blue-300 text-blue-800">
                        {m}
                      </Badge>
                    ))}
                  </div>
                </Section>

                <p className="text-sm text-blue-800/90">{openMember.focus}</p>

                <div className="flex flex-wrap gap-2">
                  <Button size="sm" asChild className="bg-blue-600 text-white hover:bg-blue-700">
                    <a href={`mailto:${openMember.email}`}>
                      <Mail className="mr-2 h-4 w-4" /> Email
                    </a>
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    className="bg-blue-50 text-blue-700 hover:bg-blue-100"
                    asChild
                  >
                    <a href={openMember.website} target="_blank" rel="noreferrer">
                      <LinkIcon className="mr-2 h-4 w-4" /> Website
                    </a>
                  </Button>
                  <Button
                    size="sm"
                    className="bg-blue-600 text-white hover:bg-blue-700"
                    onClick={() => {
                      startOrderForSupplier(openMember);
                      setOpenMember(null);
                    }}
                  >
                    <Package className="mr-2 h-4 w-4" /> Place order
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Footer */}
      <footer className="border-t border-blue-200 bg-white/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 md:flex-row">
          <p className="text-sm text-blue-800/80">
            © {new Date().getFullYear()} Printernet. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-sm text-blue-800/80">
            <a className="hover:underline" href="#">
              Privacy
            </a>
            <span>•</span>
            <a className="hover:underline" href="#">
              Terms
            </a>
            <span>•</span>
            <a className="hover:underline" href="#">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Review Card (small helper)                                          */
/* ------------------------------------------------------------------ */

function ReviewCard({
  order,
  onSubmit,
}: {
  order: Order;
  onSubmit: (id: string, stars: number, text: string) => void;
}) {
  const [stars, setStars] = useState(5);
  const [text, setText] = useState("");

  return (
    <Card className="border border-blue-200">
      <CardHeader>
        <CardTitle className="text-base text-blue-900">Review {order.supplierName}</CardTitle>
        <CardDescription className="text-blue-700/80">
          {order.fileName} • {order.qty} pcs
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              onClick={() => setStars(n)}
              className={`p-1 ${n <= stars ? "text-yellow-500" : "text-blue-300"}`}
              aria-label={`rate ${n}`}
            >
              <Star className="h-5 w-5 fill-current" />
            </button>
          ))}
        </div>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full rounded-md border border-blue-300 p-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
          rows={4}
          placeholder="What went well? What could be improved?"
        />
      </CardContent>
      <CardFooter className="justify-end">
        <Button className="bg-blue-600 text-white hover:bg-blue-700" onClick={() => onSubmit(order.id, stars, text)}>
          Submit review
        </Button>
      </CardFooter>
    </Card>
  );
}

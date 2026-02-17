import { useEffect, useState, useMemo } from "react";
import { supabase } from "@/lib/supabase";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Search,
  Download,
  Eye,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  ExternalLink,
  Loader2,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

interface Inquiry {
  id: string;
  full_name: string;
  email: string | null;
  country: string;
  phone: string;
  product_of_interest: string | null;
  additional_details: string | null;
  source_page: string | null;
  ip_address: string | null;
  status: string;
  priority: string;
  lead_score: number;
  assigned_to: string | null;
  internal_notes: string | null;
  tags: string[];
  is_spam: boolean;
  created_at: string;
  updated_at: string;
}

const STATUSES = ["New", "Contacted", "Qualified", "Converted", "Spam"];
const PRIORITIES = ["Low", "Medium", "High", "Urgent"];
const DATE_RANGES = [
  { label: "All Time", value: "all" },
  { label: "Last 7 Days", value: "7" },
  { label: "Last 30 Days", value: "30" },
];
const PRESET_TAGS = ["Distributor", "Export", "Bulk Order", "OEM", "Hospital", "Clinic"];
const PAGE_SIZE = 20;

const statusColors: Record<string, string> = {
  New: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  Contacted: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
  Qualified: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
  Converted: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300",
  Spam: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
};

const priorityColors: Record<string, string> = {
  Low: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  Medium: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  High: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
  Urgent: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
};

const countryFlags: Record<string, string> = {
  India: "🇮🇳", "United States": "🇺🇸", "United Kingdom": "🇬🇧", Canada: "🇨🇦",
  Australia: "🇦🇺", Germany: "🇩🇪", France: "🇫🇷", UAE: "🇦🇪",
  "Saudi Arabia": "🇸🇦", Singapore: "🇸🇬", Malaysia: "🇲🇾",
  "South Africa": "🇿🇦", Nigeria: "🇳🇬", Kenya: "🇰🇪", Other: "🌍",
};

function exportCSV(data: Inquiry[]) {
  const headers = [
    "Date", "Name", "Email", "Phone", "Country", "Product", "Status",
    "Priority", "Assigned To", "Lead Score", "Tags", "Source Page", "Notes",
  ];
  const rows = data.map((i) => [
    format(new Date(i.created_at), "yyyy-MM-dd HH:mm"),
    i.full_name, i.email || "", i.phone, i.country,
    i.product_of_interest || "", i.status, i.priority,
    i.assigned_to || "", String(i.lead_score),
    (i.tags || []).join("; "), i.source_page || "", i.internal_notes || "",
  ]);
  const csv = [headers, ...rows].map((r) => r.map((v) => `"${v.replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `inquiries-export-${format(new Date(), "yyyy-MM-dd")}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function AdminInquiries() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [dateRange, setDateRange] = useState("all");
  const [page, setPage] = useState(0);
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [updating, setUpdating] = useState(false);
  const { toast } = useToast();

  // Edit state for the detail panel
  const [editStatus, setEditStatus] = useState("");
  const [editPriority, setEditPriority] = useState("");
  const [editAssignedTo, setEditAssignedTo] = useState("");
  const [editNotes, setEditNotes] = useState("");
  const [editTags, setEditTags] = useState<string[]>([]);

  const fetchInquiries = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("inquiries")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      setInquiries(data || []);
    } catch {
      toast({ title: "Error", description: "Failed to load inquiries", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchInquiries(); }, []);

  const filtered = useMemo(() => {
    let result = inquiries;
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (i) =>
          i.full_name.toLowerCase().includes(q) ||
          (i.email && i.email.toLowerCase().includes(q)) ||
          i.phone.toLowerCase().includes(q) ||
          (i.product_of_interest && i.product_of_interest.toLowerCase().includes(q))
      );
    }
    if (statusFilter !== "all") result = result.filter((i) => i.status === statusFilter);
    if (priorityFilter !== "all") result = result.filter((i) => i.priority === priorityFilter);
    if (dateRange !== "all") {
      const days = parseInt(dateRange);
      const cutoff = new Date(Date.now() - days * 86400000).toISOString();
      result = result.filter((i) => i.created_at >= cutoff);
    }
    return result;
  }, [inquiries, search, statusFilter, priorityFilter, dateRange]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  const openDetail = (inquiry: Inquiry) => {
    setSelectedInquiry(inquiry);
    setEditStatus(inquiry.status);
    setEditPriority(inquiry.priority);
    setEditAssignedTo(inquiry.assigned_to || "");
    setEditNotes(inquiry.internal_notes || "");
    setEditTags(inquiry.tags || []);
    setSheetOpen(true);
  };

  const handleUpdate = async () => {
    if (!selectedInquiry) return;
    setUpdating(true);
    try {
      const { error } = await supabase
        .from("inquiries")
        .update({
          status: editStatus,
          priority: editPriority,
          assigned_to: editAssignedTo || null,
          internal_notes: editNotes || null,
          tags: editTags,
          updated_at: new Date().toISOString(),
        })
        .eq("id", selectedInquiry.id);
      if (error) throw error;
      toast({ title: "Updated", description: "Inquiry updated successfully" });
      setSheetOpen(false);
      fetchInquiries();
    } catch {
      toast({ title: "Error", description: "Failed to update", variant: "destructive" });
    } finally {
      setUpdating(false);
    }
  };

  const toggleTag = (tag: string) => {
    setEditTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  };

  return (
    <AdminLayout>
      <div className="p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-heading">Inquiries</h1>
            <p className="text-muted-foreground mt-1">
              {filtered.length} total {statusFilter !== "all" ? `(${statusFilter})` : ""}
            </p>
          </div>
          <Button onClick={() => exportCSV(filtered)} variant="outline" className="gap-2">
            <Download className="h-4 w-4" /> Export CSV
          </Button>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="p-4 flex flex-wrap gap-3 items-center">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search name, email, phone, product..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(0); }}
                className="pl-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v); setPage(0); }}>
              <SelectTrigger className="w-[150px]"><SelectValue placeholder="Status" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                {STATUSES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={priorityFilter} onValueChange={(v) => { setPriorityFilter(v); setPage(0); }}>
              <SelectTrigger className="w-[150px]"><SelectValue placeholder="Priority" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priority</SelectItem>
                {PRIORITIES.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={dateRange} onValueChange={(v) => { setDateRange(v); setPage(0); }}>
              <SelectTrigger className="w-[150px]"><SelectValue placeholder="Date Range" /></SelectTrigger>
              <SelectContent>
                {DATE_RANGES.map((d) => <SelectItem key={d.value} value={d.value}>{d.label}</SelectItem>)}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {/* Table */}
        <Card>
          <CardContent className="p-0">
            {loading ? (
              <div className="flex items-center justify-center p-12">
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              </div>
            ) : paged.length === 0 ? (
              <div className="text-center p-12 text-muted-foreground">No inquiries found</div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Country</TableHead>
                    <TableHead>Product</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Assigned To</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead className="w-[60px]" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paged.map((inq) => (
                    <TableRow key={inq.id}>
                      <TableCell className="whitespace-nowrap text-sm">
                        {format(new Date(inq.created_at), "dd MMM yyyy, HH:mm")}
                      </TableCell>
                      <TableCell className="font-medium">{inq.full_name}</TableCell>
                      <TableCell>
                        {countryFlags[inq.country] || "🌍"} {inq.country}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {inq.product_of_interest || "—"}
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={statusColors[inq.status] || ""}>
                          {inq.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm">{inq.assigned_to || "—"}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={priorityColors[inq.priority] || ""}>
                          {inq.priority}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button size="icon" variant="ghost" onClick={() => openDetail(inq)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between mt-4">
            <p className="text-sm text-muted-foreground">
              Page {page + 1} of {totalPages}
            </p>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" disabled={page === 0} onClick={() => setPage((p) => p - 1)}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="outline" disabled={page >= totalPages - 1} onClick={() => setPage((p) => p + 1)}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Detail Sheet */}
        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <SheetContent side="right" className="w-full sm:max-w-2xl overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Inquiry Details</SheetTitle>
            </SheetHeader>
            {selectedInquiry && (
              <div className="mt-6 grid md:grid-cols-2 gap-6">
                {/* Left: Read-only submission data */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-heading text-sm uppercase tracking-wider">Submission</h3>
                  <div className="space-y-3 text-sm">
                    <div>
                      <span className="text-muted-foreground">Name:</span>
                      <p className="font-medium">{selectedInquiry.full_name}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Email:</span>
                      <p className="font-medium">{selectedInquiry.email || "—"}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Phone:</span>
                      <p className="font-medium">{selectedInquiry.phone}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Country:</span>
                      <p className="font-medium">
                        {countryFlags[selectedInquiry.country] || "🌍"} {selectedInquiry.country}
                      </p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Product:</span>
                      {selectedInquiry.product_of_interest ? (
                        <a href="/products" className="font-medium text-primary hover:underline flex items-center gap-1">
                          {selectedInquiry.product_of_interest} <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : (
                        <p className="font-medium">—</p>
                      )}
                    </div>
                    <div>
                      <span className="text-muted-foreground">Message:</span>
                      <p className="font-medium whitespace-pre-wrap">{selectedInquiry.additional_details || "—"}</p>
                    </div>
                    <div className="pt-2 border-t border-border">
                      <span className="text-muted-foreground">Source Page:</span>
                      <p className="font-medium">{selectedInquiry.source_page || "—"}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Submitted:</span>
                      <p className="font-medium">
                        {format(new Date(selectedInquiry.created_at), "dd MMM yyyy, HH:mm:ss")}
                      </p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">IP Address:</span>
                      <p className="font-medium font-mono text-xs">{selectedInquiry.ip_address || "—"}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Lead Score:</span>
                      <p className="font-medium">{selectedInquiry.lead_score}/100</p>
                    </div>
                  </div>
                </div>

                {/* Right: Admin actions */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-heading text-sm uppercase tracking-wider">Actions</h3>

                  <div className="space-y-3">
                    <div>
                      <Label>Status</Label>
                      <Select value={editStatus} onValueChange={setEditStatus}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          {STATUSES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label>Priority</Label>
                      <Select value={editPriority} onValueChange={setEditPriority}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          {PRIORITIES.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label>Assigned To</Label>
                      <Input
                        placeholder="Enter name..."
                        value={editAssignedTo}
                        onChange={(e) => setEditAssignedTo(e.target.value)}
                      />
                    </div>

                    <div>
                      <Label>Internal Notes</Label>
                      <Textarea
                        placeholder="Add notes about this inquiry..."
                        value={editNotes}
                        onChange={(e) => setEditNotes(e.target.value)}
                        className="min-h-[100px]"
                      />
                    </div>

                    <div>
                      <Label>Tags</Label>
                      <div className="flex flex-wrap gap-2 mt-1.5">
                        {PRESET_TAGS.map((tag) => (
                          <Badge
                            key={tag}
                            variant={editTags.includes(tag) ? "default" : "outline"}
                            className="cursor-pointer select-none"
                            onClick={() => toggleTag(tag)}
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* WhatsApp quick reply */}
                    <a
                      href={`https://wa.me/${selectedInquiry.phone.replace(/[^0-9+]/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex"
                    >
                      <Button variant="outline" className="gap-2 w-full">
                        <MessageCircle className="h-4 w-4" /> WhatsApp Reply
                      </Button>
                    </a>

                    <Button onClick={handleUpdate} disabled={updating} className="w-full">
                      {updating ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                      Update Inquiry
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </SheetContent>
        </Sheet>
      </div>
    </AdminLayout>
  );
}

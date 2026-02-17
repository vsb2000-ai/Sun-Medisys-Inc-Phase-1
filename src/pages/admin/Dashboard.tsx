import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Package,
  FolderTree,
  Layers,
  MessageSquareText,
  Inbox,
  ArrowRight,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface DashboardStats {
  products: number;
  categories: number;
  series: number;
  inquiries: number;
  newInquiries: number;
}

const quickLinks = [
  { label: "Manage Products", path: "/admin/products", icon: Package, description: "Add, edit or remove products" },
  { label: "Categories", path: "/admin/categories", icon: FolderTree, description: "Organize product categories" },
  { label: "Series", path: "/admin/series", icon: Layers, description: "Manage product series" },
  { label: "Testimonials", path: "/admin/testimonials", icon: MessageSquareText, description: "Update client reviews" },
  { label: "Inquiries", path: "/admin/inquiries", icon: Inbox, description: "View form submissions" },
];

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({ products: 0, categories: 0, series: 0, inquiries: 0, newInquiries: 0 });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [productsRes, categoriesRes, seriesRes, inquiriesRes, newInquiriesRes] = await Promise.all([
          supabase.from("products").select("id", { count: "exact", head: true }),
          supabase.from("categories").select("id", { count: "exact", head: true }),
          supabase.from("series").select("id", { count: "exact", head: true }),
          supabase.from("inquiries").select("id", { count: "exact", head: true }),
          supabase.from("inquiries").select("id", { count: "exact", head: true }).eq("status", "New"),
        ]);

        setStats({
          products: productsRes.count ?? 0,
          categories: categoriesRes.count ?? 0,
          series: seriesRes.count ?? 0,
          inquiries: inquiriesRes.count ?? 0,
          newInquiries: newInquiriesRes.count ?? 0,
        });
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    { label: "Total Products", value: stats.products, icon: Package, color: "text-primary" },
    { label: "Categories", value: stats.categories, icon: FolderTree, color: "text-secondary" },
    { label: "Product Series", value: stats.series, icon: Layers, color: "text-primary" },
    { label: "Total Inquiries", value: stats.inquiries, icon: Inbox, color: "text-secondary" },
    { label: "New Leads", value: stats.newInquiries, icon: Inbox, color: "text-destructive" },
  ];

  return (
    <AdminLayout>
      <div className="p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-heading">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Overview of your content management system</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-8">
          {statCards.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-3xl font-bold text-heading mt-1">
                      {loading ? "—" : stat.value}
                    </p>
                  </div>
                  <div className={`h-12 w-12 rounded-xl bg-accent flex items-center justify-center ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Links */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-heading mb-4 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-secondary" />
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {quickLinks.map((link) => (
              <Card
                key={link.path}
                className="cursor-pointer hover:border-primary/40 transition-colors group"
                onClick={() => navigate(link.path)}
              >
                <CardContent className="p-5 flex items-center gap-4">
                  <div className="h-10 w-10 rounded-lg bg-accent flex items-center justify-center text-primary shrink-0">
                    <link.icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-heading text-sm">{link.label}</p>
                    <p className="text-xs text-muted-foreground">{link.description}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {stats.newInquiries > 0 && (
          <Card className="border-destructive/30 bg-destructive/5">
            <CardContent className="p-5 flex items-start gap-4">
              <div className="h-10 w-10 rounded-lg bg-destructive/10 flex items-center justify-center text-destructive shrink-0">
                <Inbox className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-heading text-sm">
                  {stats.newInquiries} New {stats.newInquiries === 1 ? "Inquiry" : "Inquiries"}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  You have unreviewed lead submissions waiting for action.
                </p>
              </div>
              <Button size="sm" variant="outline" onClick={() => navigate("/admin/inquiries")}>
                View <ArrowRight className="h-3 w-3 ml-1" />
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </AdminLayout>
  );
}

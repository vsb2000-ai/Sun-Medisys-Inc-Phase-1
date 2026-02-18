import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import AdminLayout from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/components/ui/use-toast";
import { Plus, Edit2, Trash2 } from "lucide-react";

interface Series {
  id: string;
  name: string;
  description: string;
  color: string;
  created_at: string;
}

const COLOR_PRESETS = [
  { label: "Blue", value: "bg-blue-100 text-blue-800" },
  { label: "Green", value: "bg-green-100 text-green-800" },
  { label: "Purple", value: "bg-purple-100 text-purple-800" },
  { label: "Orange", value: "bg-orange-100 text-orange-800" },
  { label: "Red", value: "bg-red-100 text-red-800" },
  { label: "Teal", value: "bg-teal-100 text-teal-800" },
  { label: "Pink", value: "bg-pink-100 text-pink-800" },
  { label: "Yellow", value: "bg-yellow-100 text-yellow-800" },
  { label: "Indigo", value: "bg-indigo-100 text-indigo-800" },
  { label: "Slate", value: "bg-slate-100 text-slate-800" },
];

export default function AdminSeries() {
  const [seriesList, setSeriesList] = useState<Series[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingSeries, setEditingSeries] = useState<Series | null>(null);
  const [productCounts, setProductCounts] = useState<Record<string, number>>({});
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    color: COLOR_PRESETS[0].value,
  });

  useEffect(() => {
    fetchSeries();
    fetchProductCounts();
  }, []);

  const fetchSeries = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("series")
        .select("*")
        .order("name");
      if (error) throw error;
      setSeriesList(data || []);
    } catch (err) {
      toast({ title: "Error", description: (err as Error).message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const fetchProductCounts = async () => {
    const { data } = await supabase.from("products").select("series_id");
    if (data) {
      const counts: Record<string, number> = {};
      data.forEach((p) => {
        counts[p.series_id] = (counts[p.series_id] || 0) + 1;
      });
      setProductCounts(counts);
    }
  };

  const handleSave = async () => {
    if (!formData.name.trim()) {
      toast({ title: "Validation Error", description: "Series name is required", variant: "destructive" });
      return;
    }

    try {
      if (editingSeries) {
        const { error } = await supabase
          .from("series")
          .update({ name: formData.name, description: formData.description, color: formData.color })
          .eq("id", editingSeries.id);
        if (error) throw error;
        toast({ title: "Success", description: "Series updated" });
      } else {
        const newId = formData.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "");
        const { error } = await supabase.from("series").insert({
          id: newId,
          name: formData.name,
          description: formData.description,
          color: formData.color,
        });
        if (error) throw error;
        toast({ title: "Success", description: "Series created" });
      }

      setDialogOpen(false);
      resetForm();
      fetchSeries();
    } catch (err) {
      toast({ title: "Error", description: (err as Error).message, variant: "destructive" });
    }
  };

  const handleDelete = async (id: string) => {
    try {
      // Unlink products from this series first
      const { error: unlinkError } = await supabase
        .from("products")
        .update({ series_id: "" })
        .eq("series_id", id);
      if (unlinkError) throw unlinkError;

      const { error } = await supabase.from("series").delete().eq("id", id);
      if (error) throw error;
      toast({ title: "Success", description: "Series deleted. Products were unlinked." });
      fetchSeries();
      fetchProductCounts();
    } catch (err) {
      toast({ title: "Error", description: (err as Error).message, variant: "destructive" });
    }
  };

  const handleEdit = (s: Series) => {
    setEditingSeries(s);
    setFormData({ name: s.name, description: s.description, color: s.color });
    setDialogOpen(true);
  };

  const resetForm = () => {
    setEditingSeries(null);
    setFormData({ name: "", description: "", color: COLOR_PRESETS[0].value });
  };

  const handleDialogOpenChange = (open: boolean) => {
    setDialogOpen(open);
    if (!open) resetForm();
  };

  return (
    <AdminLayout>
      <div className="p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-heading">Series</h1>
            <p className="text-muted-foreground mt-1">
              Manage product series — badge colors, names & descriptions
            </p>
          </div>
          <Dialog open={dialogOpen} onOpenChange={handleDialogOpenChange}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="w-4 h-4" />
                Add Series
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingSeries ? "Edit Series" : "Add New Series"}</DialogTitle>
                <DialogDescription>
                  {editingSeries ? "Update series details and badge appearance" : "Create a new product series"}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">
                    Series Name <span className="text-destructive">*</span>
                  </label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Dyno Series"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Description</label>
                  <Textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Brief description of this series"
                    className="resize-none"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Badge Color</label>
                  <div className="grid grid-cols-5 gap-2 mt-2">
                    {COLOR_PRESETS.map((preset) => (
                      <button
                        key={preset.value}
                        type="button"
                        onClick={() => setFormData({ ...formData, color: preset.value })}
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${preset.value} ${
                          formData.color === preset.value
                            ? "ring-2 ring-primary ring-offset-2"
                            : "opacity-70 hover:opacity-100"
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
                {/* Live badge preview */}
                <div className="rounded-lg border border-border p-4 bg-muted/30">
                  <p className="text-xs text-muted-foreground mb-2">Badge Preview</p>
                  <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${formData.color}`}>
                    {formData.name || "Series Name"}
                  </span>
                </div>
                <Button onClick={handleSave} className="w-full">
                  {editingSeries ? "Update Series" : "Create Series"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {loading ? (
          <p className="text-center text-muted-foreground py-12">Loading series...</p>
        ) : seriesList.length === 0 ? (
          <p className="text-center text-muted-foreground py-12">No series found</p>
        ) : (
          <div className="border border-border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Badge</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead className="text-center">Products</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {seriesList.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell>
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${s.color}`}>
                        {s.name}
                      </span>
                    </TableCell>
                    <TableCell className="font-medium">{s.name}</TableCell>
                    <TableCell className="text-sm text-muted-foreground max-w-xs truncate">
                      {s.description}
                    </TableCell>
                    <TableCell className="text-center text-sm">
                      {productCounts[s.id] || 0}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button variant="ghost" size="sm" onClick={() => handleEdit(s)}>
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Series</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to delete "{s.name}"? Products in this series will be unlinked but not deleted.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDelete(s.id)}>
                              Delete
                            </AlertDialogAction>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}

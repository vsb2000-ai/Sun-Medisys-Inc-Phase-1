import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import AdminLayout from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/components/ui/use-toast";
import {
  Plus,
  Edit2,
  Trash2,
  ArrowUp,
  ArrowDown,
  Upload,
  Loader2,
  User,
  Eye,
  EyeOff,
} from "lucide-react";

interface Testimonial {
  id: string;
  quote: string;
  author_name: string;
  author_role: string;
  author_image: string;
  display_order: number;
  visible: boolean;
  created_at: string;
}

export default function AdminTestimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Testimonial | null>(null);
  const [uploading, setUploading] = useState(false);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    quote: "",
    author_name: "",
    author_role: "",
    author_image: "",
  });

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("testimonials")
        .select("*")
        .order("display_order", { ascending: true });
      if (error) throw error;
      setTestimonials(data || []);
    } catch (err) {
      toast({ title: "Error", description: (err as Error).message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const deleteOldImage = async (imageUrl: string) => {
    if (!imageUrl) return;
    try {
      const url = new URL(imageUrl);
      const parts = url.pathname.split("/product-assets/");
      if (parts.length === 2) {
        const oldPath = decodeURIComponent(parts[1]);
        await supabase.storage.from("product-assets").remove([oldPath]);
      }
    } catch {
      // Not a storage URL
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      if (formData.author_image) await deleteOldImage(formData.author_image);
      const fileExt = file.name.split(".").pop();
      const filePath = `testimonials/${Date.now()}-${Math.random().toString(36).substr(2, 9)}.${fileExt}`;
      const { error: uploadError } = await supabase.storage.from("product-assets").upload(filePath, file);
      if (uploadError) throw uploadError;
      const { data: urlData } = supabase.storage.from("product-assets").getPublicUrl(filePath);
      setFormData((prev) => ({ ...prev, author_image: urlData.publicUrl }));
      toast({ title: "Success", description: "Image uploaded" });
    } catch (err) {
      toast({ title: "Upload Error", description: (err as Error).message, variant: "destructive" });
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async () => {
    if (!formData.quote.trim() || !formData.author_name.trim()) {
      toast({ title: "Validation Error", description: "Quote and author name are required", variant: "destructive" });
      return;
    }

    try {
      if (editing) {
        const { error } = await supabase
          .from("testimonials")
          .update({
            quote: formData.quote,
            author_name: formData.author_name,
            author_role: formData.author_role,
            author_image: formData.author_image,
            updated_at: new Date().toISOString(),
          })
          .eq("id", editing.id);
        if (error) throw error;
        toast({ title: "Success", description: "Testimonial updated" });
      } else {
        const maxOrder = testimonials.length > 0
          ? Math.max(...testimonials.map((t) => t.display_order ?? 0))
          : 0;
        const { error } = await supabase.from("testimonials").insert({
          quote: formData.quote,
          author_name: formData.author_name,
          author_role: formData.author_role,
          author_image: formData.author_image,
          display_order: maxOrder + 1,
          visible: true,
        });
        if (error) throw error;
        toast({ title: "Success", description: "Testimonial created" });
      }
      setDialogOpen(false);
      resetForm();
      fetchTestimonials();
    } catch (err) {
      toast({ title: "Error", description: (err as Error).message, variant: "destructive" });
    }
  };

  const handleDelete = async (t: Testimonial) => {
    try {
      if (t.author_image) await deleteOldImage(t.author_image);
      const { error } = await supabase.from("testimonials").delete().eq("id", t.id);
      if (error) throw error;
      toast({ title: "Success", description: "Testimonial deleted" });
      fetchTestimonials();
    } catch (err) {
      toast({ title: "Error", description: (err as Error).message, variant: "destructive" });
    }
  };

  const handleToggleVisibility = async (t: Testimonial) => {
    try {
      const { error } = await supabase
        .from("testimonials")
        .update({ visible: !t.visible })
        .eq("id", t.id);
      if (error) throw error;
      setTestimonials((prev) =>
        prev.map((item) => (item.id === t.id ? { ...item, visible: !item.visible } : item))
      );
    } catch (err) {
      toast({ title: "Error", description: (err as Error).message, variant: "destructive" });
    }
  };

  const handleReorder = async (index: number, direction: "up" | "down") => {
    const newIndex = direction === "up" ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= testimonials.length) return;

    const updated = [...testimonials];
    [updated[index], updated[newIndex]] = [updated[newIndex], updated[index]];

    const updates = updated.map((t, i) => ({ id: t.id, display_order: i + 1 }));
    setTestimonials(updated.map((t, i) => ({ ...t, display_order: i + 1 })));

    try {
      for (const u of updates) {
        const { error } = await supabase
          .from("testimonials")
          .update({ display_order: u.display_order })
          .eq("id", u.id);
        if (error) throw error;
      }
    } catch (err) {
      toast({ title: "Error", description: (err as Error).message, variant: "destructive" });
      fetchTestimonials();
    }
  };

  const handleEdit = (t: Testimonial) => {
    setEditing(t);
    setFormData({
      quote: t.quote,
      author_name: t.author_name,
      author_role: t.author_role,
      author_image: t.author_image || "",
    });
    setDialogOpen(true);
  };

  const resetForm = () => {
    setEditing(null);
    setFormData({ quote: "", author_name: "", author_role: "", author_image: "" });
  };

  const handleDialogOpenChange = (open: boolean) => {
    setDialogOpen(open);
    if (!open) resetForm();
  };

  return (
    <AdminLayout>
      <div className="p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-heading">Testimonials</h1>
            <p className="text-muted-foreground mt-1">Manage client reviews and display order</p>
          </div>
          <Dialog open={dialogOpen} onOpenChange={handleDialogOpenChange}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="w-4 h-4" />
                Add Testimonial
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editing ? "Edit Testimonial" : "Add New Testimonial"}</DialogTitle>
                <DialogDescription>
                  {editing ? "Update testimonial details" : "Create a new client testimonial"}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">
                    Quote <span className="text-destructive">*</span>
                  </label>
                  <Textarea
                    value={formData.quote}
                    onChange={(e) => setFormData({ ...formData, quote: e.target.value })}
                    placeholder="Their testimonial text..."
                    className="resize-none"
                    rows={4}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">
                    Author Name <span className="text-destructive">*</span>
                  </label>
                  <Input
                    value={formData.author_name}
                    onChange={(e) => setFormData({ ...formData, author_name: e.target.value })}
                    placeholder="Dr. Sarah Jenkins"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Role / Subtitle</label>
                  <Input
                    value={formData.author_role}
                    onChange={(e) => setFormData({ ...formData, author_role: e.target.value })}
                    placeholder="Head Physiotherapist, Apex Sport Rehab"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Author Photo</label>
                  <div className="mt-1 flex items-center gap-3">
                    <label
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-md border border-input bg-background text-sm font-medium cursor-pointer hover:bg-accent transition-colors ${
                        uploading ? "opacity-50 pointer-events-none" : ""
                      }`}
                    >
                      {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                      {uploading ? "Uploading..." : "Upload Photo"}
                      <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} disabled={uploading} />
                    </label>
                    {formData.author_image && (
                      <img src={formData.author_image} alt="Author" className="h-12 w-12 rounded-full object-cover" />
                    )}
                  </div>
                </div>
                <Button onClick={handleSave} className="w-full">
                  {editing ? "Update Testimonial" : "Create Testimonial"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Table */}
        {loading ? (
          <p className="text-center text-muted-foreground py-12">Loading testimonials...</p>
        ) : testimonials.length === 0 ? (
          <p className="text-center text-muted-foreground py-12">No testimonials found</p>
        ) : (
          <div className="border border-border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">Order</TableHead>
                  <TableHead className="w-14">Photo</TableHead>
                  <TableHead>Author</TableHead>
                  <TableHead>Quote</TableHead>
                  <TableHead className="text-center">Visible</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {testimonials.map((t, index) => (
                  <TableRow key={t.id} className={!t.visible ? "opacity-50" : ""}>
                    <TableCell>
                      <div className="flex flex-col gap-1">
                        <button
                          onClick={() => handleReorder(index, "up")}
                          disabled={index === 0}
                          className="text-muted-foreground hover:text-heading disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleReorder(index, "down")}
                          disabled={index === testimonials.length - 1}
                          className="text-muted-foreground hover:text-heading disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </TableCell>
                    <TableCell>
                      {t.author_image ? (
                        <img src={t.author_image} alt={t.author_name} className="w-10 h-10 rounded-full object-cover" />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                          <User className="w-4 h-4 text-muted-foreground" />
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="font-medium text-sm">{t.author_name}</div>
                      <div className="text-xs text-muted-foreground">{t.author_role}</div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground max-w-xs truncate">
                      {t.quote}
                    </TableCell>
                    <TableCell className="text-center">
                      <button
                        onClick={() => handleToggleVisibility(t)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                          t.visible ? "bg-green-100 text-green-700" : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {t.visible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                        {t.visible ? "Visible" : "Hidden"}
                      </button>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button variant="ghost" size="sm" onClick={() => handleEdit(t)}>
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
                              <AlertDialogTitle>Delete Testimonial</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to delete the testimonial from "{t.author_name}"?
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDelete(t)}>Delete</AlertDialogAction>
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

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import AdminLayout from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { Plus, Edit2, Trash2, Upload, Loader2, Star, ChevronDown, ChevronRight, Filter } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

interface Product {
  id: string;
  name: string;
  description: string;
  category_id: string;
  series_id: string;
  image: string;
  usps: string[];
  featured: boolean;
  created_at: string;
}

interface Category {
  id: string;
  name: string;
}

interface Series {
  id: string;
  name: string;
  badge_color: string;
}

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [series, setSeries] = useState<Series[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [openCategories, setOpenCategories] = useState<Set<string>>(new Set());
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [uploading, setUploading] = useState(false);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category_id: "",
    series_id: "",
    image: "",
    usps: ["", "", ""],
    featured: false,
  });

  useEffect(() => {
    fetchProducts();
    fetchCategories();
    fetchSeries();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      setProducts(data || []);
    } catch (err) {
      const error = err as Error;
      toast({ title: "Error", description: error.message || "Failed to fetch products", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    const { data } = await supabase.from("categories").select("id, name").order("display_order");
    if (data) setCategories(data);
  };

  const fetchSeries = async () => {
    const { data } = await supabase.from("series").select("id, name, badge_color").order("name");
    if (data) setSeries(data);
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
      // Not a storage URL, skip cleanup
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      // Delete old image if exists
      if (formData.image) {
        await deleteOldImage(formData.image);
      }

      const fileExt = file.name.split(".").pop();
      const filePath = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from("product-assets")
        .upload(filePath, file);
      if (uploadError) throw uploadError;

      const { data: urlData } = supabase.storage
        .from("product-assets")
        .getPublicUrl(filePath);

      setFormData((prev) => ({ ...prev, image: urlData.publicUrl }));
      toast({ title: "Success", description: "Image uploaded" });
    } catch (err) {
      const error = err as Error;
      toast({ title: "Upload Error", description: error.message, variant: "destructive" });
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async () => {
    if (!formData.name || !formData.description) {
      toast({ title: "Validation Error", description: "Please fill in all required fields", variant: "destructive" });
      return;
    }

    try {
      const payload = {
        ...formData,
        usps: formData.usps.filter((u) => u.trim()),
      };

      if (editingProduct) {
        const { error } = await supabase.from("products").update(payload).eq("id", editingProduct.id);
        if (error) throw error;
        toast({ title: "Success", description: "Product updated successfully" });
      } else {
        const { error } = await supabase.from("products").insert({ id: Math.random().toString(36).substr(2, 9), ...payload });
        if (error) throw error;
        toast({ title: "Success", description: "Product created successfully" });
      }

      setDialogOpen(false);
      setEditingProduct(null);
      setFormData({ name: "", description: "", category_id: "", series_id: "", image: "", usps: ["", "", ""], featured: false });
      fetchProducts();
    } catch (err) {
      const error = err as Error;
      toast({ title: "Error", description: error.message || "Failed to save product", variant: "destructive" });
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const { error } = await supabase.from("products").delete().eq("id", id);
      if (error) throw error;
      toast({ title: "Success", description: "Product deleted successfully" });
      fetchProducts();
    } catch (err) {
      const error = err as Error;
      toast({ title: "Error", description: error.message || "Failed to delete product", variant: "destructive" });
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    const usps = product.usps || [];
    setFormData({
      name: product.name,
      description: product.description,
      category_id: product.category_id,
      series_id: product.series_id,
      image: product.image,
      usps: [usps[0] || "", usps[1] || "", usps[2] || ""],
      featured: product.featured || false,
    });
    setDialogOpen(true);
  };

  const handleDialogOpenChange = (open: boolean) => {
    setDialogOpen(open);
    if (!open) {
      setEditingProduct(null);
      setFormData({ name: "", description: "", category_id: "", series_id: "", image: "", usps: ["", "", ""], featured: false });
    }
  };

  const getCategoryName = (id: string) => categories.find((c) => c.id === id)?.name || id;
  const getSeriesName = (id: string) => series.find((s) => s.id === id)?.name || id;
  const getSeriesBadgeColor = (id: string) => series.find((s) => s.id === id)?.badge_color || "bg-gray-100 text-gray-800";

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === "all" || p.category_id === filterCategory;
    return matchesSearch && matchesCategory;
  });

  // Group products by category
  const groupedProducts = filteredProducts.reduce<Record<string, Product[]>>((acc, product) => {
    const catId = product.category_id || "uncategorized";
    if (!acc[catId]) acc[catId] = [];
    acc[catId].push(product);
    return acc;
  }, {});

  // Build ordered category list — show ALL categories, even empty ones
  const categoryOrder = [
    ...categories,
    ...(groupedProducts["uncategorized"] ? [{ id: "uncategorized", name: "Uncategorized" }] : []),
  ];

  // Initialize all categories as open on first render
  useEffect(() => {
    if (categories.length > 0 && openCategories.size === 0) {
      setOpenCategories(new Set(categories.map((c) => c.id).concat("uncategorized")));
    }
  }, [categories]);

  const toggleCategory = (catId: string) => {
    setOpenCategories((prev) => {
      const next = new Set(prev);
      if (next.has(catId)) next.delete(catId);
      else next.add(catId);
      return next;
    });
  };

  const expandAll = () => setOpenCategories(new Set(categoryOrder.map((c) => c.id)));
  const collapseAll = () => setOpenCategories(new Set());

  return (
    <AdminLayout>
      <div className="p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-heading">Products</h1>
            <p className="text-muted-foreground mt-2">
              {products.length} products across {categories.length} categories
            </p>
          </div>
          <Dialog open={dialogOpen} onOpenChange={handleDialogOpenChange}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="w-4 h-4" />
                Add Product
              </Button>
            </DialogTrigger>
            <DialogContent className="max-h-[85vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editingProduct ? "Edit Product" : "Add New Product"}</DialogTitle>
                <DialogDescription>
                  {editingProduct ? "Update product details" : "Create a new product in your catalog"}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Product Name *</label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., DynoStim"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Description *</label>
                  <Input
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Product description"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Category</label>
                  <Select
                    value={formData.category_id}
                    onValueChange={(val) => setFormData({ ...formData, category_id: val })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id}>
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium">Series</label>
                  <Select
                    value={formData.series_id}
                    onValueChange={(val) => setFormData({ ...formData, series_id: val })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a series" />
                    </SelectTrigger>
                    <SelectContent>
                      {series.map((s) => (
                        <SelectItem key={s.id} value={s.id}>
                          {s.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium">Product Image</label>
                  <div className="flex items-center gap-3 mt-1">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="gap-2"
                      disabled={uploading}
                      onClick={() => document.getElementById("product-image-input")?.click()}
                    >
                      {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                      {uploading ? "Uploading..." : "Upload Image"}
                    </Button>
                    <input
                      id="product-image-input"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageUpload}
                    />
                    {formData.image && (
                      <img src={formData.image} alt="Preview" className="h-10 w-10 rounded object-cover border" />
                    )}
                  </div>
                  <Input
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    placeholder="Or paste image URL"
                    className="mt-2"
                  />
                </div>
                {[0, 1, 2].map((i) => (
                  <div key={i}>
                    <label className="text-sm font-medium">USP {i + 1}</label>
                    <Input
                      value={formData.usps[i]}
                      onChange={(e) => {
                        const newUsps = [...formData.usps];
                        newUsps[i] = e.target.value;
                        setFormData({ ...formData, usps: newUsps });
                      }}
                      placeholder={`Unique selling point ${i + 1}`}
                    />
                  </div>
                ))}
                <div className="flex items-center justify-between rounded-lg border p-3">
                  <div>
                    <label className="text-sm font-medium">Featured Product</label>
                    <p className="text-xs text-muted-foreground">Show on homepage featured section</p>
                  </div>
                  <Switch
                    checked={formData.featured}
                    onCheckedChange={(checked) => setFormData({ ...formData, featured: checked })}
                  />
                </div>
                <Button onClick={handleSave} className="w-full">
                  {editingProduct ? "Update Product" : "Create Product"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Filters Row */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <Input
            placeholder="Search products by name or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1"
          />
          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger className="w-full sm:w-[200px]">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-muted-foreground" />
                <SelectValue placeholder="All Categories" />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Expand/Collapse Controls */}
        {filterCategory === "all" && (
          <div className="flex gap-2 mb-4">
            <Button variant="ghost" size="sm" onClick={expandAll} className="text-xs">
              Expand All
            </Button>
            <Button variant="ghost" size="sm" onClick={collapseAll} className="text-xs">
              Collapse All
            </Button>
          </div>
        )}

        {loading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading products...</p>
          </div>
        ) : categoryOrder.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No products found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {categoryOrder.map((cat) => {
              const catProducts = groupedProducts[cat.id] || [];
              const isOpen = openCategories.has(cat.id);

              return (
                <div key={cat.id} className="border border-border rounded-lg overflow-hidden">
                  {/* Category Header */}
                  <button
                    onClick={() => toggleCategory(cat.id)}
                    className="w-full flex items-center justify-between px-5 py-3.5 bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      {isOpen ? (
                        <ChevronDown className="w-4 h-4 text-muted-foreground" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      )}
                      <span className="font-semibold text-heading">{cat.name}</span>
                      <Badge variant="secondary" className="text-xs">
                        {catProducts.length} product{catProducts.length !== 1 ? "s" : ""}
                      </Badge>
                    </div>
                  </button>

                  {/* Products Table */}
                  {isOpen && (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[250px]">Name</TableHead>
                          <TableHead>Series</TableHead>
                          <TableHead>Description</TableHead>
                          <TableHead className="w-[80px] text-center">Featured</TableHead>
                          <TableHead className="text-right w-[100px]">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {catProducts.map((product) => (
                          <TableRow key={product.id}>
                            <TableCell className="font-medium">
                              <div className="flex items-center gap-2">
                                {product.image && (
                                  <img src={product.image} alt="" className="h-8 w-8 rounded object-cover border flex-shrink-0" />
                                )}
                                {product.name}
                              </div>
                            </TableCell>
                            <TableCell>
                              {product.series_id ? (
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getSeriesBadgeColor(product.series_id)}`}>
                                  {getSeriesName(product.series_id)}
                                </span>
                              ) : (
                                <span className="text-xs text-muted-foreground">—</span>
                              )}
                            </TableCell>
                            <TableCell className="text-sm text-muted-foreground max-w-xs truncate">
                              {product.description}
                            </TableCell>
                            <TableCell className="text-center">
                              {product.featured && <Star className="w-4 h-4 text-yellow-500 mx-auto fill-yellow-500" />}
                            </TableCell>
                            <TableCell className="text-right space-x-1">
                              <Button variant="ghost" size="sm" onClick={() => handleEdit(product)}>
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
                                    <AlertDialogTitle>Delete Product</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      Are you sure you want to delete "{product.name}"? This action cannot be undone.
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                  <AlertDialogAction onClick={() => handleDelete(product.id)}>
                                    Delete
                                  </AlertDialogAction>
                                </AlertDialogContent>
                              </AlertDialog>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}

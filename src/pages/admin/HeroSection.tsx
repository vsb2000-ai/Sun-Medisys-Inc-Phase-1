import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import AdminLayout from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import { Upload, Loader2, Save, Plus, Trash2 } from "lucide-react";

interface HeroData {
  id: string;
  badge_text: string;
  title_line1: string;
  title_highlight: string;
  description: string;
  cta1_text: string;
  cta1_link: string;
  cta1_visible: boolean;
  cta2_text: string;
  cta2_link: string;
  cta2_visible: boolean;
  hero_image: string;
  pill_title: string;
  pill_description: string;
  stats: { value: string; label: string }[];
}

const defaultHero: HeroData = {
  id: "",
  badge_text: "TRUSTED BY 500+ CLINICS",
  title_line1: "Advanced Solutions for",
  title_highlight: "Modern Rehabilitation",
  description: "Equipping Clinics with state-of-the-art physiotherapy tables, electrotherapy devices, and mobility tools designed for faster patient recovery",
  cta1_text: "Get Product Price",
  cta1_link: "#inquiry",
  cta1_visible: true,
  cta2_text: "Explore Catalog",
  cta2_link: "#products",
  cta2_visible: true,
  hero_image: "",
  pill_title: "Patient Outcomes",
  pill_description: "Trusted by top-tier rehab centers",
  stats: [
    { value: "10K+", label: "UNITS SOLD" },
    { value: "15+", label: "YEARS EXP." },
    { value: "2 Year", label: "WARRANTY" },
    { value: "ISO, CE", label: "CERTIFICATES" },
  ],
};

export default function AdminHeroSection() {
  const [hero, setHero] = useState<HeroData>(defaultHero);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchHero();
  }, []);

  const fetchHero = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("hero_section")
        .select("*")
        .limit(1)
        .single();
      if (error) throw error;
      if (data) {
        setHero({
          ...data,
          stats: typeof data.stats === "string" ? JSON.parse(data.stats) : data.stats,
        });
      }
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
      if (hero.hero_image) await deleteOldImage(hero.hero_image);
      const fileExt = file.name.split(".").pop();
      const filePath = `hero/${Date.now()}-${Math.random().toString(36).substr(2, 9)}.${fileExt}`;
      const { error: uploadError } = await supabase.storage.from("product-assets").upload(filePath, file);
      if (uploadError) throw uploadError;
      const { data: urlData } = supabase.storage.from("product-assets").getPublicUrl(filePath);
      setHero((prev) => ({ ...prev, hero_image: urlData.publicUrl }));
      toast({ title: "Success", description: "Image uploaded" });
    } catch (err) {
      toast({ title: "Upload Error", description: (err as Error).message, variant: "destructive" });
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const { id, ...updateData } = hero;
      const { error } = await supabase
        .from("hero_section")
        .update({ ...updateData, updated_at: new Date().toISOString() })
        .eq("id", id);
      if (error) throw error;
      toast({ title: "Success", description: "Hero section updated" });
    } catch (err) {
      toast({ title: "Error", description: (err as Error).message, variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const updateStat = (index: number, field: "value" | "label", val: string) => {
    setHero((prev) => {
      const stats = [...prev.stats];
      stats[index] = { ...stats[index], [field]: val };
      return { ...prev, stats };
    });
  };

  const addStat = () => {
    setHero((prev) => ({ ...prev, stats: [...prev.stats, { value: "", label: "" }] }));
  };

  const removeStat = (index: number) => {
    setHero((prev) => ({ ...prev, stats: prev.stats.filter((_, i) => i !== index) }));
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="p-8">
          <p className="text-center text-muted-foreground py-12">Loading hero section...</p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="p-8 max-w-4xl">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-heading">Hero Section</h1>
            <p className="text-muted-foreground mt-1">Manage the homepage hero content</p>
          </div>
          <Button onClick={handleSave} disabled={saving} className="gap-2">
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            {saving ? "Saving..." : "Save Changes"}
          </Button>
        </div>

        <div className="space-y-6">
          {/* Badge & Title */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Badge & Title</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Badge Text</Label>
                <Input
                  value={hero.badge_text}
                  onChange={(e) => setHero({ ...hero, badge_text: e.target.value })}
                  placeholder="TRUSTED BY 500+ CLINICS"
                />
              </div>
              <div>
                <Label>Title (Line 1)</Label>
                <Input
                  value={hero.title_line1}
                  onChange={(e) => setHero({ ...hero, title_line1: e.target.value })}
                  placeholder="Advanced Solutions for"
                />
              </div>
              <div>
                <Label>Title Highlight (italic primary)</Label>
                <Input
                  value={hero.title_highlight}
                  onChange={(e) => setHero({ ...hero, title_highlight: e.target.value })}
                  placeholder="Modern Rehabilitation"
                />
              </div>
              <div>
                <Label>Description</Label>
                <Textarea
                  value={hero.description}
                  onChange={(e) => setHero({ ...hero, description: e.target.value })}
                  className="resize-none"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* CTAs */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Call-to-Action Buttons</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* CTA 1 */}
              <div className="space-y-3 p-4 border border-border rounded-lg">
                <div className="flex items-center justify-between">
                  <Label className="text-base font-semibold">Primary CTA</Label>
                  <div className="flex items-center gap-2">
                    <Label className="text-xs text-muted-foreground">Visible</Label>
                    <Switch
                      checked={hero.cta1_visible}
                      onCheckedChange={(v) => setHero({ ...hero, cta1_visible: v })}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-xs">Button Text</Label>
                    <Input
                      value={hero.cta1_text}
                      onChange={(e) => setHero({ ...hero, cta1_text: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label className="text-xs">Link / Anchor</Label>
                    <Input
                      value={hero.cta1_link}
                      onChange={(e) => setHero({ ...hero, cta1_link: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              {/* CTA 2 */}
              <div className="space-y-3 p-4 border border-border rounded-lg">
                <div className="flex items-center justify-between">
                  <Label className="text-base font-semibold">Secondary CTA</Label>
                  <div className="flex items-center gap-2">
                    <Label className="text-xs text-muted-foreground">Visible</Label>
                    <Switch
                      checked={hero.cta2_visible}
                      onCheckedChange={(v) => setHero({ ...hero, cta2_visible: v })}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-xs">Button Text</Label>
                    <Input
                      value={hero.cta2_text}
                      onChange={(e) => setHero({ ...hero, cta2_text: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label className="text-xs">Link / Anchor</Label>
                    <Input
                      value={hero.cta2_link}
                      onChange={(e) => setHero({ ...hero, cta2_link: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Hero Image */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Hero Image</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <label
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-md border border-input bg-background text-sm font-medium cursor-pointer hover:bg-accent transition-colors ${
                  uploading ? "opacity-50 pointer-events-none" : ""
                }`}
              >
                {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                {uploading ? "Uploading..." : "Upload Image"}
                <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} disabled={uploading} />
              </label>
              {hero.hero_image && (
                <img src={hero.hero_image} alt="Hero preview" className="mt-2 h-40 w-auto rounded-lg object-cover" />
              )}
            </CardContent>
          </Card>

          {/* Floating Pill */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Floating Info Pill</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Pill Title</Label>
                <Input
                  value={hero.pill_title}
                  onChange={(e) => setHero({ ...hero, pill_title: e.target.value })}
                />
              </div>
              <div>
                <Label>Pill Description</Label>
                <Input
                  value={hero.pill_description}
                  onChange={(e) => setHero({ ...hero, pill_description: e.target.value })}
                />
              </div>
            </CardContent>
          </Card>

          {/* Stats */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Stats Bar</CardTitle>
                <Button variant="outline" size="sm" onClick={addStat} className="gap-1">
                  <Plus className="w-3 h-3" /> Add Stat
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {hero.stats.map((stat, i) => (
                <div key={i} className="flex items-center gap-3">
                  <Input
                    value={stat.value}
                    onChange={(e) => updateStat(i, "value", e.target.value)}
                    placeholder="10K+"
                    className="flex-1"
                  />
                  <Input
                    value={stat.label}
                    onChange={(e) => updateStat(i, "label", e.target.value)}
                    placeholder="UNITS SOLD"
                    className="flex-1"
                  />
                  <Button variant="ghost" size="icon" onClick={() => removeStat(i)} className="shrink-0 text-muted-foreground hover:text-destructive">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}

import { useState, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useBookDetail } from "@/features/books/api/useBookDetail";
import { useUpdateBook } from "../api/useUpdateBook";
import { useAuthors } from "../api/useAuthors";
import { useCategories } from "@/features/categories/api/useCategories";
import { Navbar } from "@/components/shared/Navbar";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, ImagePlus, Trash2 } from "lucide-react";

export function EditBookPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data, isLoading } = useBookDetail(Number(id));
  const updateBook = useUpdateBook();
  const { data: authorsData } = useAuthors();
  const { data: categoriesData } = useCategories();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [totalPages, setTotalPages] = useState("");
  const [description, setDescription] = useState("");
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState<string | null>(null);
  const [initialized, setInitialized] = useState(false);

  const book = data?.data;
  const authors = authorsData?.data?.authors || [];
  const categories = categoriesData?.data?.categories || [];

  if (book && !initialized) {
    setTitle(book.title || "");
    setAuthorName(book.author?.name || "");
    setCategoryId(String(book.category?.id || ""));
    setTotalPages(String(book.totalCopies || ""));
    setDescription(book.description || "");
    setCoverPreview(book.coverImage || null);
    setInitialized(true);
  }

  const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCoverFile(file);
      setCoverPreview(URL.createObjectURL(file));
    }
  };

  const removeCover = () => {
    setCoverFile(null);
    setCoverPreview(null);
  };

  const handleSubmit = () => {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("authorName", authorName);
    formData.append("categoryId", categoryId);
    if (totalPages) formData.append("totalCopies", totalPages);
    if (description) formData.append("description", description);
    if (coverFile) formData.append("coverImage", coverFile);

    updateBook.mutate(
      { id: Number(id), data: formData },
      { onSuccess: () => navigate("/admin/dashboard?tab=books") },
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-12">
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-6 max-w-lg">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-foreground mb-6 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Edit Book
        </button>

        <div className="space-y-5">
          <div className="space-y-1.5">
            <Label>Title</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>

          <div className="space-y-1.5">
            <Label>Author</Label>
            <Input
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              list="authors-list"
            />
            <datalist id="authors-list">
              {authors.map((a) => (
                <option key={a.id} value={a.name} />
              ))}
            </datalist>
          </div>

          <div className="space-y-1.5">
            <Label>Category</Label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="">Select category</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <Label>Number of Pages</Label>
            <Input
              type="number"
              value={totalPages}
              onChange={(e) => setTotalPages(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label>Description</Label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
            />
          </div>

          <div className="space-y-1.5">
            <Label>Cover Image</Label>
            {coverPreview ? (
              <div className="flex flex-col items-center gap-3">
                <img
                  src={coverPreview}
                  alt="Cover preview"
                  className="w-24 h-32 rounded-lg object-cover border border-border"
                />
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                    className="text-xs"
                  >
                    <ImagePlus className="w-3 h-3 mr-1" /> Change Image
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={removeCover}
                    className="text-xs text-destructive border-destructive"
                  >
                    <Trash2 className="w-3 h-3 mr-1" /> Delete Image
                  </Button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full border-2 border-dashed border-border rounded-lg p-8 text-center hover:bg-muted/50 transition"
              >
                <ImagePlus className="w-8 h-8 mx-auto text-muted-foreground" />
                <p className="text-sm text-muted-foreground mt-2">
                  PNG or JPG (max. 5mb)
                </p>
              </button>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleCoverChange}
            />
          </div>

          <Button
            onClick={handleSubmit}
            disabled={!title || !categoryId || updateBook.isPending}
            className="w-full rounded-full h-11 font-semibold"
          >
            {updateBook.isPending ? "Saving..." : "Save"}
          </Button>
        </div>
      </div>
    </div>
  );
}

import { useRef, useState } from "react";
import { ImageUp, Trash2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const ACCEPTED = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

export default function ImageUploader({ image, onImage, onRemove, onAnalyze, analyzing }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleFile = (file) => {
    if (!file) return;
    if (!ACCEPTED.includes(file.type)) {
      toast.error("Unable to upload the image. Please try again.", {
        description: "Supported formats: JPG, JPEG, PNG or WEBP.",
      });
      return;
    }
    setProgress(12);
    const reader = new FileReader();
    reader.onprogress = (e) => e.total && setProgress(Math.round((e.loaded / e.total) * 90));
    reader.onerror = () => toast.error("Unable to upload the image. Please try again.");
    reader.onload = () => {
      setProgress(100);
      onImage({ name: file.name, url: reader.result, size: file.size, file });
      toast.success("Image uploaded successfully.");
      setTimeout(() => setProgress(0), 600);
    };
    reader.readAsDataURL(file);
  };

  if (image) {
    return (
      <div className="grid gap-4 sm:grid-cols-[200px_minmax(0,1fr)]">
        <img
          src={image.url}
          alt={`Uploaded structural component: ${image.name}`}
          className="h-40 w-full rounded-xl border border-border object-cover"
        />
        <div className="flex min-w-0 flex-col justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{image.name}</p>
            <p className="text-xs text-muted-foreground">
              {(image.size / 1024).toFixed(0)} KB · Ready for AI analysis
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button className="rounded-xl" onClick={onAnalyze} disabled={analyzing}>
              <Sparkles className="mr-1.5 h-4 w-4" />
              {analyzing ? "Analyzing structural image…" : "Analyze with AI"}
            </Button>
            <Button variant="outline" className="rounded-xl" onClick={onRemove}>
              <Trash2 className="mr-1.5 h-4 w-4" /> Remove
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        handleFile(e.dataTransfer.files?.[0]);
      }}
      className={cn(
        "flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border bg-muted/40 px-6 py-10 text-center",
        dragging && "border-brand bg-brand-soft",
      )}
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-card text-brand shadow-soft">
        <ImageUp className="h-5 w-5" />
      </span>
      <p className="mt-3 text-sm font-medium">Upload Structural Image</p>
      <p className="text-xs text-muted-foreground">JPG, JPEG, PNG, or WEBP</p>
      <Button
        variant="secondary"
        className="mt-4 rounded-xl"
        onClick={() => inputRef.current?.click()}
      >
        Choose Image
      </Button>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="sr-only"
        aria-label="Choose structural image"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
      {progress > 0 && <Progress value={progress} className="mt-4 h-1.5 w-full max-w-xs" />}
    </div>
  );
}

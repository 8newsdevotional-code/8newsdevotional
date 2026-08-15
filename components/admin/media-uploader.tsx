"use client";

import Image from "next/image";
import * as React from "react";
import { UploadCloud } from "lucide-react";
import { toast } from "sonner";
import { uploadMediaAction } from "@/actions/media";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";

export function MediaUploader() {
  const [file, setFile] = React.useState<File | null>(null);
  const [preview, setPreview] = React.useState<string | null>(null);
  const [aspect, setAspect] = React.useState("16/9");
  const [pending, startTransition] = React.useTransition();

  React.useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  function selectFile(selected?: File | null) {
    if (!selected) return;
    setFile(selected);
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!file) {
      toast.error("Select an image or video first.");
      return;
    }

    const form = new FormData(event.currentTarget);
    const preparedFile = file.type.startsWith("image/") ? await cropAndCompressImage(file, aspect) : file;
    form.set("file", preparedFile);

    startTransition(async () => {
      const result = await uploadMediaAction(form);
      if (result.ok) {
        toast.success("Media uploaded.");
        setFile(null);
        setPreview(null);
      } else {
        toast.error(result.message);
      }
    });
  }

  return (
    <form onSubmit={submit} className="grid gap-5 rounded-lg border bg-card p-5 shadow-soft">
      <div
        className="flex min-h-52 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed bg-muted/50 p-6 text-center"
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          selectFile(event.dataTransfer.files.item(0));
        }}
      >
        <UploadCloud className="mb-3 h-10 w-10 text-primary" />
        <p className="font-semibold">Drag and drop media here</p>
        <p className="text-sm text-muted-foreground">Images are center-cropped, compressed, and converted to WebP.</p>
        <Input className="mt-4 max-w-sm" type="file" accept="image/*,video/*" onChange={(event) => selectFile(event.target.files?.item(0))} />
      </div>
      {preview && file?.type.startsWith("image/") ? (
        <div className="relative aspect-video overflow-hidden rounded-lg border bg-muted">
          <Image src={preview} alt="Upload preview" fill sizes="640px" className="object-cover" />
        </div>
      ) : null}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="grid gap-2">
          <Label htmlFor="title">Title</Label>
          <Input id="title" name="title" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="altText">Alt Text</Label>
          <Input id="altText" name="altText" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="bucket">Bucket</Label>
          <Select id="bucket" name="bucket" defaultValue="media">
            <option value="media">Images</option>
            <option value="videos">Videos</option>
            <option value="brand">Brand</option>
          </Select>
        </div>
      </div>
      <div className="grid gap-2 md:max-w-xs">
        <Label htmlFor="aspect">Crop Aspect</Label>
        <Select id="aspect" value={aspect} onChange={(event) => setAspect(event.target.value)}>
          <option value="16/9">16:9 Hero</option>
          <option value="4/3">4:3 Temple</option>
          <option value="1/1">1:1 Square</option>
        </Select>
      </div>
      <Button type="submit" disabled={pending} className="w-fit">
        {pending ? "Uploading..." : "Upload Media"}
      </Button>
    </form>
  );
}

async function cropAndCompressImage(file: File, aspect: string) {
  const [widthRatio, heightRatio] = aspect.split("/").map(Number);
  const targetAspect = widthRatio / heightRatio;
  const bitmap = await createImageBitmap(file);

  let sourceWidth = bitmap.width;
  let sourceHeight = bitmap.height;
  let sourceX = 0;
  let sourceY = 0;
  const currentAspect = bitmap.width / bitmap.height;

  if (currentAspect > targetAspect) {
    sourceWidth = bitmap.height * targetAspect;
    sourceX = (bitmap.width - sourceWidth) / 2;
  } else {
    sourceHeight = bitmap.width / targetAspect;
    sourceY = (bitmap.height - sourceHeight) / 2;
  }

  const canvas = document.createElement("canvas");
  canvas.width = Math.min(1600, sourceWidth);
  canvas.height = Math.round(canvas.width / targetAspect);
  const context = canvas.getContext("2d");
  if (!context) return file;
  context.drawImage(bitmap, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, canvas.width, canvas.height);

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/webp", 0.82));
  if (!blob) return file;
  return new File([blob], `${file.name.replace(/\.[^.]+$/, "")}.webp`, { type: "image/webp" });
}

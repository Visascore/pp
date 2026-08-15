"use client";

import { useState } from "react";
import ImageUploader from "./ImageUploader";

export default function CoverImageField({
  initialUrl,
}: {
  initialUrl: string | null;
}) {
  const [url, setUrl] = useState(initialUrl ?? "");

  return (
    <div>
      <ImageUploader value={url} onChange={setUrl} label="Cover image" />
      <input type="hidden" name="cover_image" value={url} />
    </div>
  );
}

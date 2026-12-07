const FALLBACK_FILE_NAME = "brochure.pdf";

export function saveBrochureFile(blob: Blob, fileName: string | null) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName ?? FALLBACK_FILE_NAME;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

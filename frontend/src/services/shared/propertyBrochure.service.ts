import { apiFetchFile, type DownloadedFile } from "../apiClient";

export function downloadPropertyBrochure(propertyId: string, token: string): Promise<DownloadedFile> {
  return apiFetchFile(`/property-brochure/${propertyId}/download`, token);
}

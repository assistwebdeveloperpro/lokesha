"use client";

import { useState } from "react";
import ConfirmDeleteModal from "@/components/shared/ui/ConfirmDeleteModal";
import type { LimelightEntry, LimelightPropertyCategory } from "@/services/master/adminLimelightProjects.service";
import LimelightCurrentGrid from "./LimelightCurrentGrid";
import LimelightFindProjects from "./LimelightFindProjects";
import { pluralizeProjects } from "./limelightShared";
import type { ProjectSelectionConfig } from "./projectSelectionConfig";
import { useLimelightEntries } from "./useLimelightEntries";
import { useLimelightSearch } from "./useLimelightSearch";

type LimelightWorkspaceProps = {
  config: ProjectSelectionConfig;
  category?: LimelightPropertyCategory;
};

// Mounted per category, so switching tabs starts with fresh filters, paging and selection
export default function LimelightWorkspace({ config, category }: LimelightWorkspaceProps) {
  const { name } = config;
  const [isAddConfirmOpen, setIsAddConfirmOpen] = useState(false);
  const [entryToRemove, setEntryToRemove] = useState<LimelightEntry | null>(null);
  const [entriesRefreshKey, setEntriesRefreshKey] = useState(0);
  const [searchRefreshKey, setSearchRefreshKey] = useState(0);

  const entriesState = useLimelightEntries(
    config,
    entriesRefreshKey,
    () => setSearchRefreshKey((key) => key + 1),
    category
  );
  const search = useLimelightSearch(config, searchRefreshKey, () => setEntriesRefreshKey((key) => key + 1), category);

  const handleConfirmAdd = async () => {
    await search.addSelected();
    setIsAddConfirmOpen(false);
  };

  const handleConfirmRemove = async () => {
    if (!entryToRemove) return;

    await entriesState.removeProject(entryToRemove.projectId);
    setEntryToRemove(null);
  };

  return (
    <div
      id="limelight-category-panel"
      role={config.showCategoryTabs && category ? "tabpanel" : undefined}
      aria-labelledby={config.showCategoryTabs && category ? `limelight-tab-${category}` : undefined}
      className="space-y-6 sm:space-y-8"
    >
      <LimelightFindProjects config={config} search={search} onRequestAdd={() => setIsAddConfirmOpen(true)} />

      <LimelightCurrentGrid config={config} entriesState={entriesState} onRequestRemove={setEntryToRemove} />

      {isAddConfirmOpen ? (
        <ConfirmDeleteModal
          title={`Add to ${name}?`}
          isDeleting={search.isAdding}
          confirmLabel={`Add to ${name}`}
          pendingLabel="Adding..."
          confirmClassName="bg-navy-blue hover:opacity-90"
          onCancel={() => setIsAddConfirmOpen(false)}
          onConfirm={handleConfirmAdd}
        >
          {pluralizeProjects(search.selected.size, config.itemName)} will go live on the landing page right away.
        </ConfirmDeleteModal>
      ) : null}

      {entryToRemove ? (
        <ConfirmDeleteModal
          title={`Remove this ${config.itemName ?? "project"} from ${name}?`}
          isDeleting={entriesState.isRemoving}
          confirmLabel="Remove"
          pendingLabel="Removing..."
          onCancel={() => setEntryToRemove(null)}
          onConfirm={handleConfirmRemove}
        >
          {entryToRemove.projectName} will no longer appear on the landing page.
        </ConfirmDeleteModal>
      ) : null}
    </div>
  );
}

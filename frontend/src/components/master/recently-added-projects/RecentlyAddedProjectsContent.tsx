"use client";

import LimelightProjectsContent from "@/components/master/limelight-projects/LimelightProjectsContent";
import { RECENTLY_ADDED_SELECTION } from "@/components/master/limelight-projects/projectSelectionConfig";

export default function RecentlyAddedProjectsContent() {
  return <LimelightProjectsContent config={RECENTLY_ADDED_SELECTION} />;
}

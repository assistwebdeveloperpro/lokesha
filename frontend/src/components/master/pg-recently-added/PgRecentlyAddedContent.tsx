"use client";

import LimelightProjectsContent from "@/components/master/limelight-projects/LimelightProjectsContent";
import { PG_RECENTLY_ADDED_SELECTION } from "@/components/master/limelight-projects/projectSelectionConfig";

export default function PgRecentlyAddedContent() {
  return <LimelightProjectsContent config={PG_RECENTLY_ADDED_SELECTION} />;
}

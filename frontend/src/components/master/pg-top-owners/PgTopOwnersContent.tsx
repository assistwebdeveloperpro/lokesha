"use client";

import LimelightProjectsContent from "@/components/master/limelight-projects/LimelightProjectsContent";
import { PG_TOP_OWNERS_SELECTION } from "@/components/master/limelight-projects/projectSelectionConfig";

export default function PgTopOwnersContent() {
  return <LimelightProjectsContent config={PG_TOP_OWNERS_SELECTION} />;
}

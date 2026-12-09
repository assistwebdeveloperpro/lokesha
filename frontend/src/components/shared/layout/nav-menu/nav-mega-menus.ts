import { buildBuyMegaMenuColumns, type MegaMenuColumn } from "./buy-mega-menu-data";
import { buildRentMegaMenuColumns } from "./rent-mega-menu-data";

export type BuildMegaMenuColumns = (city: string) => MegaMenuColumn[];

export const NAV_MEGA_MENU_BUILDERS: Record<string, BuildMegaMenuColumns> = {
  Buy: buildBuyMegaMenuColumns,
  Rent: buildRentMegaMenuColumns,
};

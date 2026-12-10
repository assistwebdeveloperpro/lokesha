import AvailableSizesField from "@/components/master/post-property/step-2-property-details/AvailableSizesField";
import BuilderPropertyDetailsField from "@/components/master/post-property/step-2-property-details/PropertyDetailsField";
import { useState } from "react";
import {
  getBhkAreaErrorSubTypes,
  getCustomUnitAreaTabs,
  getCustomUnitNameFromTabId,
  getCustomUnitNames,
  getCustomUnitTabId,
  isCustomUnitTabId,
  validateBhkAreaDetails,
} from "../builder/bhkAreaDetails";
import BhkAreaDetailsField from "../builder/BhkAreaDetailsField";
import { BuilderProjectBlocks } from "../builder/BuilderFormBlocks";
import PostPropertyStepCard from "../components/PostPropertyStepCard";
import type { PostPropertyForm } from "../hooks/usePostPropertyForm";
import PropertyDetailsField from "./PropertyDetailsField";
import { SaleCommonSections } from "./PropertyDetailsVariants";
import SubTypeDetailsTabs from "./SubTypeDetailsTabs";
export default function PropertyDetailsStep({ form }: { form: PostPropertyForm }) {
  const { draft, derived, layout, subForms, handlers, isViewMode } = form;
  const { showBuilderFields, isMultiSubType, activeTabId, propertySubType } = derived;
  const showBhkAreaErrors = Boolean(draft.builderErrors.bhkAreas);
  const bhkAreaErrorIds = showBhkAreaErrors
    ? getBhkAreaErrorSubTypes(
        draft.projectDetails,
        draft.propertyType,
        subForms.tabs.map((tab) => tab.id),
      )
    : [];
  const [selectedCustomTabId, setSelectedCustomTabId] = useState("");
  const customTabs = getCustomUnitNames(draft.projectDetails, draft.propertyType).map((name) => ({
    id: getCustomUnitTabId(name),
    label: name,
  }));
  const allTabs = [...subForms.tabs, ...customTabs];
  const activeCustomTab = customTabs.find((tab) => tab.id === selectedCustomTabId);
  const activeCustomAreaTabs = activeCustomTab
    ? getCustomUnitAreaTabs(
        draft.projectDetails,
        draft.propertyType,
        getCustomUnitNameFromTabId(activeCustomTab.id),
      )
    : [];
  const handleActiveTabChange = (id: string) => {
    setSelectedCustomTabId(isCustomUnitTabId(id) ? id : "");
    if (!isCustomUnitTabId(id)) {
      subForms.setActiveId(id);
    }
  };

  const renderDetailsFields = () => {
    if (showBuilderFields && isMultiSubType) {
      return (
        <>
          <BuilderProjectBlocks form={form} />
          <AvailableSizesField
            values={draft.projectDetails}
            onChange={handlers.changeProjectDetails}
            propertyType={draft.propertyType}
            subType={draft.propertySubTypes}
            hideBhk={!derived.builderConfig.showBhk}
            sizeUnits={derived.builderConfig.sizeUnits}
            showUnitsAvailable
            error={draft.builderErrors.availableSizes}
          />
          {layout.commonDetailsCfg ? (
            <SaleCommonSections
              cfg={layout.commonDetailsCfg}
              sections={layout.commonSections}
              values={subForms.getDetails(subForms.firstTabId)}
              onChange={subForms.changeDetailsAll}
              errors={subForms.getCommonDetailsErrors()}
              sampleHouse={
                draft.propertyType === "residential"
                  ? {
                      value: draft.projectDetails.sampleHouseAvailability,
                      onChange: (value) =>
                        handlers.changeProjectDetails("sampleHouseAvailability", value),
                    }
                  : undefined
              }
            />
          ) : null}
          <SubTypeDetailsTabs
            tabs={allTabs}
            activeId={activeCustomTab?.id ?? activeTabId}
            onActiveChange={handleActiveTabChange}
            errorIds={[...subForms.errorIds.details, ...bhkAreaErrorIds]}
            title="Subtype Details"
            description="You’ve selected multiple subtypes. Switch between the tabs below to enter the details for each subtype separately."
          >
            {activeCustomTab ? (
              <BhkAreaDetailsField
                key={activeCustomTab.id}
                tabs={activeCustomAreaTabs}
                values={draft.projectDetails}
                onChange={handlers.changeProjectDetails}
                errors={validateBhkAreaDetails(draft.projectDetails, activeCustomAreaTabs)}
                showErrors={showBhkAreaErrors}
              />
            ) : (
            <BuilderPropertyDetailsField
              key={activeTabId}
              listingType={draft.listingType}
              propertyType={draft.propertyType}
              subType={[activeTabId]}
              firstSubType={null}
              values={subForms.getDetails(activeTabId)}
              onChange={(field, value) =>
                subForms.changeDetails(activeTabId, field, value)
              }
              errors={subForms.detailsErrors[activeTabId] ?? {}}
              projectDetails={subForms.getProject(activeTabId)}
              onProjectDetailsChange={(field, value) =>
                subForms.changeProject(
                  activeTabId,
                  field,
                  value,
                  handlers.changeProjectDetails,
                )
              }
              builderLayout
              hideAvailableSizes
              hideCommon={layout.commonSections}
              showBhkAreaErrors={showBhkAreaErrors}
            />
            )}
          </SubTypeDetailsTabs>
        </>
      );
    }

    if (showBuilderFields) {
      return (
        <BuilderPropertyDetailsField
          listingType={draft.listingType}
          propertyType={draft.propertyType}
          subType={[propertySubType]}
          values={draft.propertyDetails}
          onChange={handlers.changeDetails}
          errors={draft.propertyDetailsErrors}
          projectDetails={draft.projectDetails}
          onProjectDetailsChange={handlers.changeProjectDetails}
          builderLayout
          showBhkAreaErrors={showBhkAreaErrors}
          availableSizesError={draft.builderErrors.availableSizes}
        />
      );
    }

    return (
      <PropertyDetailsField
        listingType={draft.listingType}
        propertyType={draft.propertyType}
        subType={propertySubType}
        values={draft.propertyDetails}
        onChange={handlers.changeDetails}
        errors={draft.propertyDetailsErrors}
      />
    );
  };

  return (
    <PostPropertyStepCard
      title="Add Property Details"
      description="Step 2 of 5 - Area, rooms, and floor information"
      actionLabel={isViewMode ? "Next step" : "Next, Add Amenities"}
      onAction={handlers.submitPropertyDetails}
      onBack={handlers.goBack}
    >
      {renderDetailsFields()}
      {isMultiSubType ? null : <BuilderProjectBlocks form={form} />}
    </PostPropertyStepCard>
  );
}

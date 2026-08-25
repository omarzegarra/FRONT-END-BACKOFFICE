"use client";

import React from "react";
import { Box } from "@mui/material";

import { HomeContainer } from "../modules/home/container/HomeContainer";
import { AboutUsContainer } from "../modules/about-us/container/AboutUsContainer";
import { BusinessesContainer } from "../modules/businesses";
import {
  ProductsContainer,
  CreateProductContainer,
  EditProductContainer,
} from "../modules/products";
import {
  NewsContainer,
  AddNewsContainer,
  useNews,
  useAddNewsForm,
  NewsFilter,
} from "../modules/news";
import { LegalContainer } from "../modules/legal";
import { ConfigurationContainer } from "../modules/configuration";
import { LeadsContainer, LeadDetailContainer, type LeadsTabId } from "../modules/leads";
import { CorporateWebsiteHeader } from "../components/CorporateWebsiteHeader";
import { PageHeader } from "../shared/PageHeader";
import { useCorporateWebsite } from "../hooks/useCorporateWebsite";
import { PageType } from "../interfaces";
import { CORPORATE_WEBSITE_CONTAINER_STYLES } from "../constants";
import type { LegalTabId } from "../modules/legal/constants";
import type { ConfigurationTabId } from "../modules/configuration/constants";

interface CorporateWebsiteContainerProps {
  pageType: PageType;
  newsSubPage?: "add" | "edit";
  newsEditId?: string;
  legalSlug?: LegalTabId;
  configurationSlug?: ConfigurationTabId;
  leadsSlug?: LeadsTabId;
  leadsSubPage?: "detail";
  leadId?: string;
  productCompanySlug?: string;
  productSubPage?: "create" | "edit";
  productEditId?: string;
}

export const CorporateWebsiteContainer = ({
  pageType,
  newsSubPage,
  newsEditId,
  legalSlug,
  configurationSlug,
  leadsSlug,
  leadsSubPage,
  leadId,
  productCompanySlug,
  productSubPage,
  productEditId,
}: CorporateWebsiteContainerProps) => {
  const {
    currentLogic,
    pageTitle,
    handlePageChange,
    homeLogic,
    aboutUsLogic,
    legalLogic,
    configurationLogic,
    leadsLogic,
  } = useCorporateWebsite({
    pageType,
    legalSlug,
    configurationSlug,
    leadsSlug,
  });
  const newsLogic = useNews(pageType === "news");
  const isNewsAddPage = pageType === "news" && newsSubPage === "add";
  const isNewsEditPage =
    pageType === "news" && newsSubPage === "edit" && newsEditId;
  const addNewsForm = useAddNewsForm(isNewsEditPage ? newsEditId : undefined);

  return (
    <Box
      className="flex flex-col h-full bg-transparent"
      sx={CORPORATE_WEBSITE_CONTAINER_STYLES.container}
    >
      {pageType !== "businesses" && pageType !== "products" && (
        <CorporateWebsiteHeader
          currentPage={pageType}
          onPageChange={handlePageChange}
          pageTitle={
            isNewsAddPage
              ? "Agregar noticia"
              : isNewsEditPage
                ? "Editar noticia"
                : pageTitle
          }
          onSave={
            isNewsAddPage || isNewsEditPage
              ? addNewsForm.onSubmit
              : currentLogic?.onSubmit
          }
          isLoading={
            isNewsAddPage || isNewsEditPage
              ? addNewsForm.isLoading
              : currentLogic?.isLoading
          }
          showSaveButton={Boolean(
            isNewsAddPage || isNewsEditPage || pageType !== "news",
          )}
          customAction={
            pageType === "news" && !isNewsAddPage
              ? { label: "+ Nueva noticia", onClick: newsLogic.handleAddNew }
              : undefined
          }
        />
      )}

      <Box
        className="pb-6 flex-1 overflow-auto"
        sx={{
          ...CORPORATE_WEBSITE_CONTAINER_STYLES.contentArea,
          ...(pageType === "news" && {
            backgroundColor: "#F1F5F9",
            minHeight: "100%",
          }),
          ...(pageType === "legal" && {
            backgroundColor: "#F1F5F9",
            minHeight: "100%",
            paddingTop: 0,
            marginTop: 0,
          }),
          ...(pageType === "configuration" && {
            backgroundColor: "#F1F5F9",
            minHeight: "100%",
            paddingTop: 0,
            marginTop: 0,
          }),
          ...(pageType === "leads" && {
            backgroundColor: "#F1F5F9",
            minHeight: "100%",
            paddingTop: 0,
            marginTop: 0,
          }),
          ...(pageType === "products" && {
            backgroundColor: "#F1F5F9",
            minHeight: "100%",
            paddingTop: 0,
            marginTop: 0,
          }),
        }}
      >
        {pageType === "home" && (
          <div className="h-full bg-white rounded-xl p-6">
            <HomeContainer
              methods={homeLogic.methods}
              onSubmit={homeLogic.onSubmit}
              onQuickSave={homeLogic.onQuickSave}
              isLoading={homeLogic.isLoading}
            />
          </div>
        )}

        {pageType === "about-us" && (
          <div className="h-full bg-white rounded-xl p-6">
            <AboutUsContainer
              methods={aboutUsLogic.methods}
              onSubmit={aboutUsLogic.onSubmit}
              onQuickSave={aboutUsLogic.onQuickSave}
              isLoading={aboutUsLogic.isLoading}
            />
          </div>
        )}

        {pageType === "legal" && (
          <LegalContainer
            methods={legalLogic.methods}
            onSubmit={legalLogic.onSubmit}
            isLoading={legalLogic.isLoading}
            activeTab={legalLogic.activeTab}
            onTabChange={(id) =>
              legalLogic.handleTabChange(
                null as unknown as React.SyntheticEvent,
                id as LegalTabId,
              )
            }
            tabConfigs={legalLogic.tabConfigs}
            pageTitleForCurrentTab={legalLogic.pageTitleForCurrentTab}
            currentTabLabel={
              legalLogic.tabConfigs.find((t) => t.id === legalLogic.activeTab)
                ?.tabLabel ?? legalLogic.pageTitleForCurrentTab
            }
          />
        )}

        {pageType === "configuration" && (
          <ConfigurationContainer
            methods={configurationLogic.methods}
            onSubmit={configurationLogic.onSubmit}
            isLoading={configurationLogic.isLoading}
            activeTab={configurationLogic.activeTab}
            onTabChange={(id) =>
              configurationLogic.handleTabChange(
                null as unknown as React.SyntheticEvent,
                id as ConfigurationTabId,
              )
            }
            tabConfigs={configurationLogic.tabConfigs}
            pageTitleForCurrentTab={configurationLogic.pageTitleForCurrentTab}
            currentTabLabel={
              configurationLogic.tabConfigs.find(
                (t) => t.id === configurationLogic.activeTab,
              )?.tabLabel ?? configurationLogic.pageTitleForCurrentTab
            }
            onQuickSave={configurationLogic.onQuickSave}
          />
        )}

        {pageType === "businesses" && <BusinessesContainer />}

        {pageType === "products" &&
          productSubPage === "create" &&
          productCompanySlug && (
            <CreateProductContainer companySlug={productCompanySlug} />
          )}
        {pageType === "products" &&
          productSubPage === "edit" &&
          productCompanySlug &&
          productEditId && (
            <EditProductContainer
              companySlug={productCompanySlug}
              productId={productEditId}
            />
          )}
        {pageType === "products" &&
          productSubPage !== "create" &&
          productSubPage !== "edit" && (
            <ProductsContainer productCompanySlug={productCompanySlug} />
          )}

        {pageType === "news" && (isNewsAddPage || isNewsEditPage) && (
          <AddNewsContainer
            methods={addNewsForm.methods}
            onSubmit={addNewsForm.onSubmit}
            isLoading={addNewsForm.isLoading}
            isEditMode={addNewsForm.isEditMode}
          />
        )}

        {pageType === "news" && !isNewsAddPage && !isNewsEditPage && (
          <Box sx={{ marginTop: 2 }}>
            <NewsContainer {...newsLogic} />
          </Box>
        )}

        {pageType === "leads" && leadsSubPage === "detail" && leadId && (
          <LeadDetailContainer
            tabId={leadsSlug || "leads-contact"}
            leadId={leadId}
          />
        )}
        {pageType === "leads" && leadsSubPage !== "detail" && (
          <LeadsContainer leadsLogic={leadsLogic} />
        )}
      </Box>
    </Box>
  );
};

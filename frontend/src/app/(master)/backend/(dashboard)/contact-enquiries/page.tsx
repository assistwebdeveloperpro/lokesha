import ContactEnquiriesContent from "@/components/master/contact-enquiries/ContactEnquiriesContent";
import { getHighlightEnquiryId } from "@/components/master/contact-enquiries/contactEnquiriesShared";

type MasterContactEnquiriesPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function MasterContactEnquiriesPage({ searchParams }: MasterContactEnquiriesPageProps) {
  return <ContactEnquiriesContent highlightEnquiryId={getHighlightEnquiryId(await searchParams)} />;
}

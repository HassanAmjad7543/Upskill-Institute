import { site } from "@/content/site";
import { type Enquiry, enquiryText } from "@/lib/enquiry";
import { whatsappLink } from "@/lib/whatsapp";

/**
 * Delivers a finished enquiry to the advisors.
 * The approved canvas has no server destination for this form yet, so for now the enquiry opens in
 * WhatsApp, ready to send to the institute: nothing is stored and no enquiry is silently lost.
 * Swap this for a server route (email, CRM or sheet) once that destination is chosen.
 */
export function sendEnquiry(enquiry: Enquiry): void {
  window.open(whatsappLink(site.whatsappNumber, enquiryText(enquiry)), "_blank", "noopener,noreferrer");
}

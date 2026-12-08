import DriversMedicalContent from "@/features/Services/DriversMedicalContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  "title": "Driver's Medical Exam in Calgary | Primara Olympic Park",
  "description": "Driver's medical exams with a family doctor at Olympic Park, Calgary. Open weekdays and Saturdays, free parking. Call 403-900-5551 to arrange yours.",
  "alternates": {
    "canonical": "https://www.primaraolympicparkclinic.ca/services/drivers-medical"
  },
  "openGraph": {
    "title": "Driver's Medical Exam in Calgary | Primara Olympic Park",
    "description": "Driver's medical exams with a family doctor at Olympic Park, Calgary. Open weekdays and Saturdays, free parking. Call 403-900-5551 to arrange yours.",
    "url": "https://www.primaraolympicparkclinic.ca/services/drivers-medical",
    "siteName": "Primara Olympic Park Medical Clinic",
    "images": [
      {
        "url": "/primara_4.jpeg",
        "width": 810,
        "height": 1080,
        "alt": "Reception desk at Primara Olympic Park Clinic"
      }
    ],
    "locale": "en_CA",
    "type": "website"
  },
  "twitter": {
    "title": "Driver's Medical Exam in Calgary | Primara Olympic Park",
    "description": "Driver's medical exams with a family doctor at Olympic Park, Calgary. Open weekdays and Saturdays, free parking. Call 403-900-5551 to arrange yours.",
    "card": "summary_large_image",
    "images": [
      { "url": "/primara_4.jpeg", "alt": "Reception desk at Primara Olympic Park Clinic" }
    ]
  }
};

export default function page() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Who needs a driver's medical in Alberta?", "acceptedAnswer": {"@type": "Answer", "text": "Alberta asks some drivers for a medical exam, including seniors with a Class 3, 5, 6 or 7 licence and commercial drivers with a Class 1, 2 or 4 licence. Alberta may also send a letter asking for one because of a health condition. Check the letter you received, or alberta.ca, for what applies to you."}}, {"@type": "Question", "name": "Is a driver's medical covered by Alberta Health?", "acceptedAnswer": {"@type": "Answer", "text": "No. It is a non-insured service, so you pay the clinic. You can ask your own insurer whether they will refund it."}}, {"@type": "Question", "name": "How much does it cost?", "acceptedAnswer": {"@type": "Answer", "text": "Please call 403-900-5551 and our front desk will tell you the current fee."}}, {"@type": "Question", "name": "What should I bring?", "acceptedAnswer": {"@type": "Answer", "text": "The form or letter you received from Alberta."}}, {"@type": "Question", "name": "How do I arrange it?", "acceptedAnswer": {"@type": "Answer", "text": "Call 403-900-5551 or book online, and let us know it's for a driver's medical."}}, {"@type": "Question", "name": "Is this an emergency clinic?", "acceptedAnswer": {"@type": "Answer", "text": "No. For medical emergencies, call 911 or go to the nearest emergency department."}}]}) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.primaraolympicparkclinic.ca/"}, {"@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.primaraolympicparkclinic.ca/services"}, {"@type": "ListItem", "position": 3, "name": "Driver's Medical Exam", "item": "https://www.primaraolympicparkclinic.ca/services/drivers-medical"}]}) }} />
    <DriversMedicalContent />
  </>
}

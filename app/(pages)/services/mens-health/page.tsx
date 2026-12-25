import MensHealthContent from "@/features/Services/MensHealthContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  "title": "Men's Health Clinic in Calgary | Primara Olympic Park",
  "description": "Checkups, prostate and urinary concerns, sexual health and cancer screening with a family doctor at Olympic Park, Calgary. Open Saturdays. Call 403-900-5551.",
  "alternates": {
    "canonical": "https://www.primaraolympicparkclinic.ca/services/mens-health"
  },
  "openGraph": {
    "title": "Men's Health Clinic in Calgary | Primara Olympic Park",
    "description": "Checkups, prostate and urinary concerns, sexual health and cancer screening with a family doctor at Olympic Park, Calgary. Open Saturdays. Call 403-900-5551.",
    "url": "https://www.primaraolympicparkclinic.ca/services/mens-health",
    "siteName": "Primara Olympic Park Medical Clinic",
    "images": [
      {
        "url": "/og-image.png",
        "width": 1200,
        "height": 630
      }
    ],
    "locale": "en_CA",
    "type": "website"
  },
  "twitter": {
    "title": "Men's Health Clinic in Calgary | Primara Olympic Park",
    "description": "Checkups, prostate and urinary concerns, sexual health and cancer screening with a family doctor at Olympic Park, Calgary. Open Saturdays. Call 403-900-5551.",
    "card": "summary_large_image",
    "images": [
      "/og-image.png"
    ]
  }
};

export default function page() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Do I need a men's health clinic, or will a family doctor do?", "acceptedAnswer": {"@type": "Answer", "text": "A family doctor covers most men's health care: checkups, prostate and urinary concerns, sexual health and cancer screening. If you need a specialist, your family doctor refers you."}}, {"@type": "Question", "name": "Should I get my prostate checked?", "acceptedAnswer": {"@type": "Answer", "text": "Ask your family doctor. Whether prostate screening makes sense depends on your age, your family history and your symptoms, and your doctor talks it through with you."}}, {"@type": "Question", "name": "Can I see a male doctor?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. Dr. Jacob Eze is one of our family physicians. Call 403-900-5551 and ask for a visit with him."}}, {"@type": "Question", "name": "Are you accepting new patients?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. Our physicians are accepting new patients for ongoing family care."}}, {"@type": "Question", "name": "Can I walk in?", "acceptedAnswer": {"@type": "Answer", "text": "Walk-ins are welcome based on daily availability. Please call 403-900-5551 before coming in to confirm the current wait time."}}, {"@type": "Question", "name": "Is this an emergency clinic?", "acceptedAnswer": {"@type": "Answer", "text": "No. For medical emergencies, call 911 or go to the nearest emergency department."}}]}) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.primaraolympicparkclinic.ca/"}, {"@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.primaraolympicparkclinic.ca/services"}, {"@type": "ListItem", "position": 3, "name": "Men's Health", "item": "https://www.primaraolympicparkclinic.ca/services/mens-health"}]}) }} />
    <MensHealthContent />
  </>
}

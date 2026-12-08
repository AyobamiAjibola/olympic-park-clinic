"use client";

import { Phone, CheckCircle2 } from "lucide-react";
import { useSetAtom } from "jotai";
import { appointments } from "@/lib/atoms";
import { BOOKING_LINK } from "@/constants/helper";

const serviceItems = [["The medical exam", "a family physician examines you and goes through your health history for the driver's medical."], ["Your Alberta form", "we complete the medical form Alberta asked you for."], ["Questions about your health and driving", "if something in your health affects driving, your doctor talks it through with you plainly."]];
const expectations = [["A family physician does the exam", "Dr. Jacob Eze (MD, MRCGP, LMCC, CCFP) and Dr. Lynder Alole (MBBS, FWACP, CCFP) are the clinic's family physicians."], ["You pay the clinic directly", "a driver's medical is not covered by Alberta Health. You pay the clinic and can ask your own insurer whether they refund it."], ["Easy to get to", "we're on Canada Olympic Common, with free on-site parking."]];
const questions = [["Who needs a driver's medical in Alberta?", "Alberta asks some drivers for a medical exam, including seniors with a Class 3, 5, 6 or 7 licence and commercial drivers with a Class 1, 2 or 4 licence. Alberta may also send a letter asking for one because of a health condition. Check the letter you received, or alberta.ca, for what applies to you."], ["Is a driver's medical covered by Alberta Health?", "No. It is a non-insured service, so you pay the clinic. You can ask your own insurer whether they will refund it."], ["How much does it cost?", "Please call 403-900-5551 and our front desk will tell you the current fee."], ["What should I bring?", "The form or letter you received from Alberta."], ["How do I arrange it?", "Call 403-900-5551 or book online, and let us know it's for a driver's medical."], ["Is this an emergency clinic?", "No. For medical emergencies, call 911 or go to the nearest emergency department."]];

function Accordion({ items }: { items: string[][] }) {
  return <div className="mt-8 space-y-4">{items.map(([title, answer]) => (
    <details key={title} className="rounded-xl border border-main bg-white p-8 shadow-lg shadow-main/5">
      <summary className="cursor-pointer text-2xl font-black text-main">{title}</summary>
      <p className="mt-5 text-lg leading-8 text-slate-600">{title === "A family physician does the exam" ? <>{"Dr. Jacob Eze (MD, MRCGP, LMCC, CCFP) and "}<a href="/doctors/female-family-doctor" className="underline underline-offset-4">Dr. Lynder Alole</a>{" (MBBS, FWACP, CCFP) are the clinic's family physicians."}</> : answer}</p>
    </details>
  ))}</div>;
}

export default function DriversMedicalContent() {
  const setOpenAppointment = useSetAtom(appointments);
  const buttons = (dark = false) => <div className="mt-10 flex flex-col gap-4 sm:flex-row">
    <a href="tel:+14039005551" className={dark
      ? "inline-flex items-center justify-center gap-3 rounded-xl bg-white px-8 py-4 font-bold text-main"
      : "inline-flex items-center justify-center gap-3 rounded-xl bg-main px-8 py-4 font-bold text-white shadow-lg shadow-blue-900/20"}>
      <Phone className="h-5 w-5" />Call: 403-900-5551
    </a>
    <a 
      href="https://patient.medeohealth.com/booking/primara-olympic-park-medical-clinic"
      target="_blank" rel="noopener noreferrer"
      // onClick={(event) => {
      //   if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      //   event.preventDefault();
      //   setOpenAppointment(true);
      // }}
      className={dark
        ? "inline-flex items-center justify-center gap-3 rounded-xl border border-white/30 px-8 py-4 font-bold text-white transition hover:bg-white hover:text-main"
        : "inline-flex items-center justify-center gap-3 rounded-xl border border-main/20 bg-white px-8 py-4 font-bold text-main"}>
      Book an appointment
    </a>
  </div>;

  return <main className="bg-white">
    <section className="relative overflow-hidden bg-linear-to-br from-[#f4f8ff] via-white to-[#eaf2fb] px-5 py-10 lg:px-16">
      <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-main/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-main/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-2">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-main-light">{"Driver's Medicals · Calgary"}</p>
          <h1 className="mt-4 text-4xl font-black leading-tight text-main sm:text-5xl lg:text-6xl">{"Driver's Medical Exam"}<br /><span className="text-main-light">{"in Calgary"}</span></h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">{"Got a letter from Alberta asking for a driver's medical? Our family physicians complete driver's medical exams at Olympic Park, serving Northwest and Southwest Calgary, on weekdays and Saturdays."}</p>
          <p className="mt-5 text-lg leading-8 text-slate-600">{"Family physicians · Open Saturdays · Free parking"}</p>
          {buttons()}
        </div>
        <div className="rounded-4xl bg-main/5 p-6">
          <div className="rounded-3xl bg-main p-8 text-white">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-white/70">Clinic hours</p>
            <h2 className="mt-4 text-3xl font-black leading-tight">Open six days a week, Saturdays included</h2>
            <div className="mt-8 space-y-4">{["Monday to Friday, 9 AM to 7 PM", "Saturday, 10 AM to 4 PM", "Sunday, closed", "34 Canada Olympic Common SW, Calgary"].map(item => <div key={item} className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 shrink-0" /><span>{item}</span></div>)}</div>
          </div>
        </div>
      </div>
    </section>
    <section className="px-5 py-20 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-main-light">{"Driver's medicals"}</p>
          <h2 className="mt-4 text-4xl font-black text-main sm:text-5xl">The exam, start to finish</h2>
        </div>
        <Accordion items={serviceItems} />
      </div>
    </section>
    <section className="px-5 pb-20 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-4xl font-black text-main sm:text-5xl">What to expect</h2>
        <Accordion items={expectations} />
      </div>
    </section>
    <section className="px-5 pb-20 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-4xl font-black text-main sm:text-5xl">Questions</h2>
        <Accordion items={questions} />
      </div>
    </section>
    <section className="px-5 pb-20 lg:px-16">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-4xl bg-main p-8 text-white shadow-2xl shadow-blue-950/20 lg:p-12">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-white/60">Ready when you are</p>
            <h2 className="mt-4 text-3xl font-black sm:text-5xl">Get your driver's medical done close to home</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/80">Call us or book online. Open weekdays and Saturdays, with free parking.</p>
          </div>
          {buttons(true)}
        </div>
      </div>
    </section>
  </main>;
}

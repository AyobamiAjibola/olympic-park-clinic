"use client";

import Image from "next/image";
import { CalendarDays, CheckCircle2, CircleParking, ClipboardList, MessageCircle, Phone, Stethoscope, Wallet } from "lucide-react";
import { useSetAtom } from "jotai";
import { appointments } from "@/lib/atoms";
import { doctors } from "@/constants/helper";

const serviceItems = [
  { icon: Stethoscope, title: "The medical exam", line: "A family physician examines you and goes through your health history for the driver's medical." },
  { icon: ClipboardList, title: "Your Alberta form", line: "We complete the medical form Alberta asked you for." },
  { icon: MessageCircle, title: "Questions about your health and driving", line: "If something in your health affects driving, your doctor talks it through with you plainly." },
];

const steps = [
  { title: "Call or book online", line: "Call 403-900-5551 or use our online booking page." },
  { title: "Bring your Alberta form", line: "Bring the form or letter Alberta sent you." },
  { title: "See your family physician", line: "Your doctor does the exam and completes the form." },
];

const tiles = [
  { icon: Wallet, title: "You pay the clinic directly", line: "A driver's medical is not covered by Alberta Health. You can ask your own insurer whether they refund it." },
  { icon: CircleParking, title: "Free parking", line: "We're on Canada Olympic Common, with free on-site parking." },
  { icon: CalendarDays, title: "Open Saturdays", line: "Saturday, 10 AM to 4 PM, as well as weekdays." },
];

const questions = [["Who needs a driver's medical in Alberta?", "Alberta asks some drivers for a medical exam, including seniors with a Class 3, 5, 6 or 7 licence and commercial drivers with a Class 1, 2 or 4 licence. Alberta may also send a letter asking for one because of a health condition. Check the letter you received, or alberta.ca, for what applies to you."], ["Is a driver's medical covered by Alberta Health?", "No. It is a non-insured service, so you pay the clinic. You can ask your own insurer whether they will refund it."], ["How much does it cost?", "Please call 403-900-5551 and our front desk will tell you the current fee."], ["What should I bring?", "The form or letter you received from Alberta."], ["How do I arrange it?", "Call 403-900-5551 or book online, and let us know it's for a driver's medical."], ["Is this an emergency clinic?", "No. For medical emergencies, call 911 or go to the nearest emergency department."]];

function Accordion({ items }: { items: string[][] }) {
  return <div className="mt-8 space-y-4">{items.map(([title, answer]) => (
    <details key={title} className="rounded-xl border border-main bg-white p-8 shadow-lg shadow-main/5">
      <summary className="cursor-pointer text-2xl font-black text-main">{title}</summary>
      <p className="mt-5 text-lg leading-8 text-slate-600">{answer}</p>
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
    <section className="px-5 py-12 lg:px-16 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-main-light">{"Driver's medicals"}</p>
        <h2 className="mt-3 text-3xl font-black text-main sm:text-4xl">The exam, start to finish</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {serviceItems.map(({ icon: Icon, title, line }) => (
            <article key={title} className="rounded-2xl border border-main/15 bg-white p-6 shadow-sm">
              <span className="inline-flex rounded-xl bg-main-lightest p-3 text-main">
                <Icon aria-hidden="true" size={25} />
              </span>
              <h3 className="mt-5 text-xl font-bold text-main">{title}</h3>
              <p className="mt-2 leading-7 text-slate-600">{line}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
    <section className="bg-main/5 px-5 py-12 lg:px-16 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-main-light">How it works</p>
        <h2 className="mt-3 text-3xl font-black text-main sm:text-4xl">Three steps, one visit</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {steps.map(({ title, line }, index) => (
            <li key={title} className="flex items-start gap-4">
              <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-main text-xl font-black text-white">{index + 1}</span>
              <div>
                <h3 className="text-xl font-bold text-main">{title}</h3>
                <p className="mt-2 leading-7 text-slate-600">{line}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
    <section className="px-5 py-12 lg:px-16 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-main-light">Your doctors</p>
        <h2 className="mt-3 text-3xl font-black text-main sm:text-4xl">Family physicians you can see again</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {doctors.map((doctor) => (
            <article key={doctor.id} className="flex items-center gap-4 rounded-2xl border border-main/15 p-5 sm:gap-6 sm:p-7">
              {doctor.image ? (
                <Image src={doctor.image} alt="" width={88} height={88} className="size-20 shrink-0 rounded-full object-cover object-top sm:size-22" />
              ) : (
                <span aria-hidden="true" className="grid size-20 shrink-0 place-items-center rounded-full bg-main-lightest text-2xl font-black text-main sm:size-22">{doctor.initials}</span>
              )}
              <div>
                <h3 className="text-xl font-bold text-main">
                  {doctor.href ? <a href={doctor.href} className="underline decoration-main/30 underline-offset-4">{doctor.name}</a> : doctor.name}
                </h3>
                <p className="mt-1 leading-6 text-slate-600">{doctor.qualification.slice(1, -1)} · family physician</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
    <section className="bg-main-lightest/50 px-5 py-12 lg:px-16 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl font-black text-main sm:text-4xl">Good to know</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {tiles.map(({ icon: Icon, title, line }) => (
            <article key={title} className="flex items-start gap-3 rounded-xl border border-main/10 bg-white p-5">
              <Icon aria-hidden="true" className="mt-1 size-5 shrink-0 text-main-light" />
              <div>
                <h3 className="font-bold text-main">{title}</h3>
                <p className="mt-1 leading-6 text-slate-600">{line}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
    <section className="px-5 py-12 lg:px-16 lg:py-16">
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

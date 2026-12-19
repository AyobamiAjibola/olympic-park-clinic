"use client";

import Image from "next/image";
import {
  MessageCircle, CalendarDays, CarFront, CheckCircle2, ClipboardCheck, DoorOpen,
  HeartPulse, Phone, Stethoscope,
} from "lucide-react";

import { doctors } from "@/constants/helper";

const serviceItems = [
  { icon: Stethoscope, title: "Prostate and urinary concerns", line: "Frequent trips to the bathroom, a weak stream, or questions about your prostate. Your family doctor looks into it with you." },
  { icon: MessageCircle, title: "Sexual and reproductive health", line: "A private visit to talk through sexual or reproductive health questions, with no judgement." },
  { icon: ClipboardCheck, title: "Routine cancer screening", line: "Your doctor tells you which screening tests make sense for your age and history, then arranges them." },
  { icon: HeartPulse, title: "Checkups and lifestyle", line: "Annual physicals, blood pressure, cholesterol and blood sugar, plus plain help with weight, sleep and stress." },
];

const steps = [
  { title: "Walk in or book", line: "Walk in, or book a visit online or by phone." },
  { title: "Say what's on your mind", line: "Tell your doctor what's bothering you, even if it feels awkward. They have heard it before." },
  { title: "A plan, and a doctor who follows up", line: "Tests if you need them, then the same family doctor for what comes next." },
];

const doctorCards = [
  { name: "Dr. Jacob Eze", credentials: "MD, MRCGP, LMCC, CCFP · family physician" },
  { name: "Dr. Lynder Alole", credentials: "MBBS, FWACP, CCFP · family physician" },
];

const visitDetails = [
  { icon: DoorOpen, title: "Walk-in or booked", line: "Come in, or book ahead online or by phone." },
  { icon: CarFront, title: "Free parking", line: "We're at Olympic Park, with free on-site parking." },
  { icon: CalendarDays, title: "Open Saturdays", line: "Saturday, 10 AM to 4 PM, as well as weekdays." },
];

const questions = [
  ["Do I need a men's health clinic, or will a family doctor do?", "A family doctor covers most men's health care: checkups, prostate and urinary concerns, sexual health and cancer screening. If you need a specialist, your family doctor refers you."],
  ["Should I get my prostate checked?", "Ask your family doctor. Whether prostate screening makes sense depends on your age, your family history and your symptoms, and your doctor talks it through with you."],
  ["Can I see a male doctor?", "Yes. Dr. Jacob Eze is one of our family physicians. Call 403-900-5551 and ask for a visit with him."],
  ["Are you accepting new patients?", "Yes. Our physicians are accepting new patients for ongoing family care."],
  ["Can I walk in?", "Walk-ins are welcome based on daily availability. Please call 403-900-5551 before coming in to confirm the current wait time."],
  ["Is this an emergency clinic?", "No. For medical emergencies, call 911 or go to the nearest emergency department."],
];

function Accordion({ items }: { items: string[][] }) {
  return <div className="mt-8 space-y-4">{items.map(([title, answer]) => (
    <details key={title} className="rounded-xl border border-main bg-white p-8 shadow-lg shadow-main/5">
      <summary className="cursor-pointer text-2xl font-black text-main">{title}</summary>
      <p className="mt-5 text-lg leading-8 text-slate-600">{answer}</p>
    </details>
  ))}</div>;
}

export default function MensHealthContent() {

  const buttons = (dark = false) => <div className="mt-10 flex flex-col gap-4 sm:flex-row">
    <a href="tel:+14039005551" className={dark
      ? "inline-flex items-center justify-center gap-3 rounded-xl bg-white px-8 py-4 font-bold text-main"
      : "inline-flex items-center justify-center gap-3 rounded-xl bg-main px-8 py-4 font-bold text-white shadow-lg shadow-blue-900/20"}>
      <Phone className="h-5 w-5" />Call: 403-900-5551
    </a>
    <a
      href="https://patient.medeohealth.com/booking/primara-olympic-park-medical-clinic"
      target="_blank" rel="noopener noreferrer"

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
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-main-light">{"Men's Health · Calgary"}</p>
          <h1 className="mt-4 text-4xl font-black leading-tight text-main sm:text-5xl lg:text-6xl">{"Men's Health Clinic"}<br /><span className="text-main-light">{"in Calgary"}</span></h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">{"A family doctor for the health questions men tend to put off. See our family physicians for checkups, prostate and urinary concerns, sexual health and routine cancer screening at Olympic Park, serving Northwest and Southwest Calgary."}</p>
          <p className="mt-5 text-lg leading-8 text-slate-600">{"Accepting new patients · Open Saturdays · Free parking"}</p>
          {buttons()}
        </div>
        <div className="rounded-4xl bg-main/5 p-6">
          <div className="rounded-3xl bg-main p-8 text-white">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-white/70">Clinic hours</p>
            <h2 className="mt-4 text-3xl font-black leading-tight">Open six days a week, Saturdays included</h2>
            <div className="mt-8 space-y-4">{["Monday to Friday, 9 AM to 7 PM", "Saturday, 10 AM to 4 PM", "Sunday, closed", "34 Canada Olympic Common SW, Calgary, at Canada Olympic Park"].map(item => <div key={item} className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 shrink-0" /><span>{item}</span></div>)}</div>
          </div>
        </div>
      </div>
    </section>
    <section className="px-5 py-12 sm:py-16 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-main-light">{"Men's health care"}</p>
        <h2 className="mt-3 text-3xl font-black text-main sm:text-4xl">The things worth a proper conversation</h2>
        <div className="mt-7 grid gap-4 md:grid-cols-2">
          {serviceItems.map(({ icon: Icon, title, line }) => (
            <article key={title} className="flex items-start gap-4 rounded-2xl border border-main/15 bg-white p-5 shadow-sm sm:p-6">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-main-lightest text-main-light">
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <div>
                <h3 className="text-xl font-bold text-main">{title}</h3>
                <p className="mt-2 leading-7 text-slate-600">{line}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
    <section className="bg-[#f4f8ff] px-5 py-12 sm:py-16 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-main-light">How it works</p>
        <h2 className="mt-3 text-3xl font-black text-main sm:text-4xl">One visit to get started</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {steps.map(({ title, line }, index) => (
            <li key={title} className="flex items-start gap-4">
              <span aria-hidden="true" className="flex size-12 shrink-0 items-center justify-center rounded-full bg-main text-xl font-black text-white">{index + 1}</span>
              <div>
                <h3 className="text-xl font-bold text-main">{title}</h3>
                <p className="mt-1 leading-7 text-slate-600">{line}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
    <section className="px-5 py-12 sm:py-16 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-main-light">Your doctors</p>
        <h2 className="mt-3 text-3xl font-black text-main sm:text-4xl">Family physicians accepting new patients</h2>
        <div className="mt-7 grid gap-4 md:grid-cols-2">
          {doctorCards.map(({ name, credentials }) => {
            const doctor = doctors.find((profile) => profile.name === name);
            return (
              <article key={name} className="flex flex-col items-start gap-4 rounded-2xl border border-main/15 p-6 sm:flex-row">
                {doctor?.image ? (
                  <Image src={doctor.image} alt="" width={80} height={80} className="size-20 shrink-0 rounded-full object-cover" />
                ) : (
                  <span aria-hidden="true" className="flex size-20 shrink-0 items-center justify-center rounded-full bg-main-lightest text-2xl font-bold text-main">{doctor?.initials}</span>
                )}
                <div>
                  <h3 className="text-xl font-bold text-main">{name}</h3>
                  <p className="mt-1 font-semibold text-main">{credentials}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
    <section className="bg-[#f1f9fa] px-5 py-12 sm:py-16 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl font-black text-main sm:text-4xl">Good to know</h2>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {visitDetails.map(({ icon: Icon, title, line }) => (
            <article key={title} className="flex items-start gap-3 rounded-xl border border-main/10 bg-white p-5">
              <Icon aria-hidden="true" className="mt-1 size-5 shrink-0 text-main-light" />
              <div>
                <h3 className="text-lg font-bold text-main">{title}</h3>
                <p className="mt-1 leading-7 text-slate-600">{line}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
    <section className="px-5 py-12 sm:py-16 lg:px-16">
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
            <h2 className="mt-4 text-3xl font-black sm:text-5xl">Stop putting off the checkup</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/80">Call us or book online. Walk-ins are welcome based on daily availability.</p>
          </div>
          {buttons(true)}
        </div>
      </div>
    </section>
  </main>;
}

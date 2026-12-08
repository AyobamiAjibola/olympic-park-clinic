"use client";

import Image from "next/image";
import {
  Baby, CalendarDays, CarFront, CheckCircle2, ClipboardCheck, DoorOpen,
  HeartPulse, Phone, Stethoscope,
} from "lucide-react";
import { useSetAtom } from "jotai";
import { appointments } from "@/lib/atoms";
import { doctors } from "@/constants/helper";

const serviceItems = [
  { icon: ClipboardCheck, title: "Pap tests and cervical screening", line: "routine cervical screening with your family doctor." },
  { icon: Baby, title: "Prenatal care", line: "prenatal care with your family doctor." },
  { icon: HeartPulse, title: "Menopause support", line: "care for the changes and symptoms of menopause." },
  { icon: Stethoscope, title: "UTIs, yeast infections and hormonal care", line: "a visit with your family doctor for these common concerns." },
];

const steps = [
  { title: "Walk in or book", line: "walk in, or book a visit online or by phone." },
  { title: "Choose your doctor", line: "see a female family doctor if you prefer." },
  { title: "Care that continues", line: "your family doctor looks after you at every stage of life." },
];

const doctorCards = [
  { name: "Dr. Lynder Alole", credentials: "MBBS, FWACP, CCFP · family physician.", line: "She believes in building lasting relationships with her patients and supporting them through every stage of life." },
  { name: "Dr. Jacob Eze", credentials: "MD, MRCGP, LMCC, CCFP · family physician" },
];

const visitDetails = [
  { icon: DoorOpen, title: "Walk-in or booked", line: "come in, or book ahead online or by phone." },
  { icon: CarFront, title: "Free parking", line: "we're at Olympic Park in NW Calgary, with free parking." },
  { icon: CalendarDays, title: "Open Saturdays", line: "Saturday, 10 AM to 4 PM, as well as weekdays." },
];

const questions = [["Can I see a female doctor?", "Yes. Dr. Lynder Alole is a female family physician here. Call 403-900-5551 and ask for a visit with her."], ["Are you accepting new patients?", "Yes. Our physicians are accepting new patients for ongoing family care."], ["Can I walk in?", "Walk-ins are welcome based on daily availability. Please call 403-900-5551 before coming in to confirm the current wait time."], ["Are you open on weekends?", "Saturdays, 10 AM to 4 PM. We're closed on Sundays."], ["Is this an emergency clinic?", "No. For medical emergencies, call 911 or go to the nearest emergency department."]];

function Accordion({ items }: { items: string[][] }) {
  return <div className="mt-8 space-y-4">{items.map(([title, answer]) => (
    <details key={title} className="rounded-xl border border-main bg-white p-8 shadow-lg shadow-main/5">
      <summary className="cursor-pointer text-2xl font-black text-main">{title}</summary>
      <p className="mt-5 text-lg leading-8 text-slate-600">{title === "Can I see a female doctor?" ? <>Yes. <a href="/doctors/female-family-doctor" className="underline underline-offset-4">Dr. Lynder Alole</a> is a female family physician here. Call 403-900-5551 and ask for a visit with her.</> : answer}</p>
    </details>
  ))}</div>;
}

export default function WomensHealthContent() {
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
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-main-light">{"Women's Health · NW Calgary"}</p>
          <h1 className="mt-4 text-4xl font-black leading-tight text-main sm:text-5xl lg:text-6xl">{"Women's Health Clinic"}<br /><span className="text-main-light">{"in NW Calgary"}</span></h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">{"A women's health clinic in Calgary with a female family doctor accepting new patients. See Dr. Lynder Alole (MBBS, FWACP, CCFP) for pap tests, prenatal care, menopause support and UTIs, weekdays or Saturdays."}</p>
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
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-main-light">{"Women's health care"}</p>
        <h2 className="mt-3 text-3xl font-black text-main sm:text-4xl">Care for every stage of life</h2>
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
        <h2 className="mt-3 text-3xl font-black text-main sm:text-4xl">Getting seen is simple</h2>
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
        <h2 className="mt-3 text-3xl font-black text-main sm:text-4xl">A female family doctor, and a whole-family clinic</h2>
        <div className="mt-7 grid gap-4 md:grid-cols-2">
          {doctorCards.map(({ name, credentials, line }) => {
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
                  {line && <p className="mt-3 leading-7 text-slate-600">{line}</p>}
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
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-white/60">Ready to visit?</p>
            <h2 className="mt-4 text-3xl font-black sm:text-5xl">See a family doctor who listens</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/80">Call us or book online. Walk-ins are welcome based on daily availability.</p>
          </div>
          {buttons(true)}
        </div>
      </div>
    </section>
  </main>;
}

import Image from "next/image";

export default function Home() {
  const services = [
    "Employee Transportation Services",
    "Airport Transfers",
    "Event Transportation Services",
    "Outstation Services",
    "Dedicated On-Call Business Support",
  ];

  const fleet = [
    { type: "4+1 Seater", companyOwned: "12", outsourced: "325" },
    { type: "6+1 Seater", companyOwned: "5", outsourced: "125" },
    { type: "17 Seater", companyOwned: "1", outsourced: "35" },
    { type: "32 Seater", companyOwned: "-", outsourced: "15" },
    { type: "41 Seater", companyOwned: "-", outsourced: "10" },
    { type: "49 Seater", companyOwned: "-", outsourced: "20" },
    { type: "Electric Vehicle", companyOwned: "4", outsourced: "20" },
  ];

  const clients = [
    "Credence Resource Management Pvt. Ltd.",
    "Credit Suisse",
    "MDI Networx Pvt. Ltd.",
    "Robertshaw Controls Pvt. Ltd.",
    "Niju Business Solutions Pvt. Ltd.",
    "Creospan Private Limited",
    "Magna Automotive India Pvt. Ltd.",
    "FPS Innovation Labs Pvt. Ltd.",
  ];

  return (
    <div className="px-6 py-10 md:px-10">
      <main className="mx-auto w-full max-w-6xl rounded-3xl bg-white p-6 shadow-[0_20px_60px_rgba(30,30,50,0.08)] md:p-10">
        <header className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-zinc-100 pb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
              One Stop Solution
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900 md:text-4xl">
              ATR Cabs & Services Pvt. Ltd.
            </h1>
          </div>
          <a
            href="mailto:sales@atrcabs.com"
            className="rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-zinc-700"
          >
            Get Proposal
          </a>
        </header>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-zinc-50 p-6">
            <p className="text-sm font-medium text-zinc-500">About Us</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900">
              Reliable corporate transportation since 2008
            </h2>
            <p className="mt-4 text-zinc-600">
              Started as Ashtavinayak Travels and transformed into ATR Cabs &
              Services Pvt. Ltd. in March 2021, we provide end-to-end employee
              transportation, short and long-term rentals, and city-wide fleet
              support for corporate clients.
            </p>
          </div>
          <div className="relative h-full min-h-72 w-full overflow-hidden rounded-2xl">
            <Image
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80"
              alt="Professional team discussing transport operations"
              fill
              className="object-cover"
            />
          </div>
        </section>

        <section className="mt-12 rounded-2xl bg-zinc-50 p-6 ring-1 ring-zinc-100">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-2xl font-semibold tracking-tight text-zinc-900">
              Our Services
            </h3>
            <span className="rounded-full bg-zinc-900 px-3 py-1 text-xs font-medium uppercase tracking-wide text-white">
              Core
            </span>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service}
                className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <p className="font-medium text-zinc-800">{service}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-zinc-100 p-6">
            <h3 className="text-2xl font-semibold tracking-tight text-zinc-900">
              Fleet Snapshot
            </h3>
            <p className="mt-2 text-sm text-zinc-500">
              Outsourced fleet can be increased as per client requirements.
            </p>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="text-zinc-500">
                    <th className="py-2">Vehicle Type</th>
                    <th className="py-2">Company Owned</th>
                    <th className="py-2">Outsourced</th>
                  </tr>
                </thead>
                <tbody>
                  {fleet.map((item) => (
                    <tr key={item.type} className="border-t border-zinc-100">
                      <td className="py-3 font-medium text-zinc-800">{item.type}</td>
                      <td className="py-3 text-zinc-700">{item.companyOwned}</td>
                      <td className="py-3 text-zinc-700">{item.outsourced}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="relative h-full min-h-80 w-full overflow-hidden rounded-2xl">
            <Image
              src="https://plus.unsplash.com/premium_photo-1729018715734-ae43c1fb56de?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y2Fic3xlbnwwfHwwfHx8MA%3D%3D"
              alt="Yellow cab on city road"
              fill
              className="object-cover"
            />
          </div>
        </section>

        <section className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl bg-zinc-50 p-5">
            <p className="text-3xl font-semibold text-zinc-900">15+</p>
            <p className="mt-2 text-sm text-zinc-600">Active client companies</p>
          </div>
          <div className="rounded-2xl bg-zinc-50 p-5">
            <p className="text-3xl font-semibold text-zinc-900">500+</p>
            <p className="mt-2 text-sm text-zinc-600">Vehicles in operations</p>
          </div>
          <div className="rounded-2xl bg-zinc-50 p-5">
            <p className="text-3xl font-semibold text-zinc-900">20+</p>
            <p className="mt-2 text-sm text-zinc-600">Skilled staff members</p>
          </div>
          <div className="rounded-2xl bg-zinc-50 p-5">
            <p className="text-3xl font-semibold text-zinc-900">2000+</p>
            <p className="mt-2 text-sm text-zinc-600">Daily completed trips</p>
          </div>
        </section>

        <section className="mt-12 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-zinc-100 p-6">
            <p className="text-sm font-medium text-zinc-500">Vision</p>
            <p className="mt-3 text-zinc-700">
              To become the leading provider of reliable, efficient, and safe
              employee transportation solutions that improve workforce
              productivity and well-being.
            </p>
          </div>
          <div className="rounded-2xl border border-zinc-100 p-6">
            <p className="text-sm font-medium text-zinc-500">Mission</p>
            <p className="mt-3 text-zinc-700">
              Help customers reach anywhere, anytime with greater speed and
              savings by combining proven operations with market expertise.
            </p>
          </div>
          <div className="rounded-2xl border border-zinc-100 p-6">
            <p className="text-sm font-medium text-zinc-500">Plan</p>
            <p className="mt-3 text-zinc-700">
              Build reputation and market share by delivering a dependable
              alternative to existing taxi services in every operating area.
            </p>
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-zinc-100 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-zinc-500">Company Profile</p>
              <h3 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900">
                ATR CABS & SERVICES PROFILE
              </h3>
            </div>
            <div className="flex gap-3">
              <a
                href="/atr-cabs-services-profile.pdf"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-800 transition hover:bg-zinc-50"
              >
                Open PDF
              </a>
              <a
                href="/atr-cabs-services-profile.pdf"
                download
                className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700"
              >
                Download
              </a>
            </div>
          </div>
          <div className="mt-5 overflow-hidden rounded-xl border border-zinc-100">
            <iframe
              src="/atr-cabs-services-profile.pdf"
              title="ATR Cabs profile PDF"
              className="h-[560px] w-full"
            />
          </div>
        </section>

        <section className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl bg-zinc-50 p-6">
            <h3 className="text-2xl font-semibold tracking-tight text-zinc-900">
              Why Choose ATR
            </h3>
            <ul className="mt-4 grid gap-3 text-zinc-700">
              <li>Educated and knowledgeable operations team</li>
              <li>Strong financial backbone and service continuity</li>
              <li>24x7 support and active trip monitoring with GPS</li>
              <li>Familiar with local Pune routes and all-India operations</li>
              <li>Efficient fleet and driver induction compliance process</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-zinc-100 p-6">
            <h3 className="text-2xl font-semibold tracking-tight text-zinc-900">
              Trusted By
            </h3>
            <div className="mt-4 grid gap-3 text-zinc-700 sm:grid-cols-2">
              {clients.map((client) => (
                <p key={client}>{client}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-12 grid gap-6 border-t border-zinc-100 pt-8 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight text-zinc-900">
              Contact Us
            </h3>
            <p className="mt-4 text-zinc-700">
              Office No. 401, A-Wing, Parmar Square, Near Gagan Sweets, IT Tower
              Chowk, Kharadi, Pune.
            </p>
            <p className="mt-4 text-zinc-700">+91-9284735326 | +91-9767434319</p>
            <p className="mt-2 text-zinc-700">sales@atrcabs.com</p>
            <p className="text-zinc-700">operations@atrcabs.com</p>
            <a
              href="https://www.atrcabs.com"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block text-sm font-medium text-zinc-900 underline"
            >
              www.atrcabs.com
            </a>
          </div>
          <div className="relative h-full min-h-64 w-full overflow-hidden rounded-2xl">
            <Image
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
              alt="City skyline for corporate transport services"
              fill
              className="object-cover"
            />
          </div>
        </section>
      </main>
    </div>
  );
}

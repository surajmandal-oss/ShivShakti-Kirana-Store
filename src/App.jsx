import { useState } from "react";
import {
  ArrowRight,
  MapPin,
  Clock3,
  Menu,
  X,
  Store,
  ShieldCheck,
  HeartHandshake,
  Navigation,
  MapPinned,
  ChevronRight,
} from "lucide-react";
import storeInfo from "./storeInfo";

const navLinks = [
  { label: "होम", href: "#home" },
  { label: "हमारे बारे में", href: "#about" },
  { label: "सुविधाएँ", href: "#features" },
  { label: "संपर्क", href: "#contact" },
  { label: "लोकेशन", href: "#location" },
];

const features = [
  {
    icon: Store,
    title: "रोज़मर्रा की ज़रूरतें",
    text: "घर में इस्तेमाल होने वाले दैनिक उपयोग के सामान के लिए आपकी नज़दीकी दुकान।",
  },
  {
    icon: ShieldCheck,
    title: "भरोसेमंद सेवा",
    text: "ग्राहकों के साथ अच्छा व्यवहार और सुविधाजनक खरीदारी का अनुभव।",
  },
  {
    icon: HeartHandshake,
    title: "आपका अपना स्टोर",
    text: "स्थानीय ग्राहकों की ज़रूरतों को समझने वाली आपकी अपनी किराना दुकान।",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(storeInfo.mapQuery || storeInfo.address)}`;

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen overflow-hidden bg-[#fbfdf9] text-slate-800">
      <header className="sticky top-0 z-50 border-b border-green-100/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8 lg:px-10">
          <a
            href="#home"
            onClick={closeMenu}
            className="flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-green-800 text-white shadow-lg shadow-green-900/15">
              <Store size={23} strokeWidth={2.2} />
            </div>
            <div>
              <p className="font-extrabold leading-tight tracking-tight text-green-950">
                ShivShakti
              </p>
              <p className="text-xs font-semibold tracking-[0.16em] text-green-700">
                KIRANA STORE
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-slate-600 transition hover:text-green-800"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            aria-label={menuOpen ? "मेन्यू बंद करें" : "मेन्यू खोलें"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-xl border border-green-100 p-2.5 text-green-900 md:hidden"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="border-t border-green-100 bg-white px-5 py-3 md:hidden">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="block rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-green-50 hover:text-green-800"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        {/* STORE BANNER SECTION - NEW */}
        <section className="w-full overflow-hidden bg-white">
          <div className="mx-auto max-w-7xl px-3 py-6 sm:px-8 lg:px-10">
            <img
              src={storeInfo.bannerPhoto}
              alt="ShivShakti Kirana Store Banner"
              className="h-auto w-full rounded-xl object-contain shadow-lg"
            />
          </div>
        </section>
        <section id="home" className="relative isolate">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_20%,#dcfce7,transparent_32%),linear-gradient(120deg,#f0fdf4,#ffffff_55%,#f7fee7)]" />
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.02fr_0.98fr] lg:px-10 lg:py-24">
            <div className="max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-200 bg-white/80 px-4 py-2 text-xs font-bold tracking-wide text-green-800 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                आपका अपना स्थानीय किराना स्टोर
              </div>
              <h1 className="text-4xl font-black leading-[1.12] tracking-tight text-green-950 sm:text-5xl lg:text-6xl">
                आपकी हर दिन की ज़रूरत,
                <span className="mt-2 block text-green-700">
                  अब आपके अपने स्टोर पर।
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
                {storeInfo.tagline}. {storeInfo.description}
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#location"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-green-800 px-7 py-4 font-bold text-white shadow-xl shadow-green-900/15 transition hover:-translate-y-1 hover:bg-green-900"
                >
                  दुकान तक पहुँचें <ArrowRight size={18} />
                </a>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-medium text-slate-500">
                <span className="flex items-center gap-2">
                  <ShieldCheck size={17} className="text-green-700" /> भरोसेमंद
                  सेवा
                </span>
                <span className="flex items-center gap-2">
                  <MapPin size={17} className="text-green-700" /> आपके नज़दीक
                </span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -left-5 -top-5 h-28 w-28 rounded-full bg-lime-200/70 blur-2xl" />
              <div className="absolute -bottom-7 -right-5 h-36 w-36 rounded-full bg-green-200/70 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2rem] border-[8px] border-white bg-green-100 shadow-2xl shadow-green-950/15">
                <img
                  src={storeInfo.storePhoto}
                  alt="ShivShakti Kirana Store"
                  onError={(event) => {
                    event.currentTarget.src =
                      "https://images.unsplash.com/photo-1604719312566-8912e9c8a213?auto=format&fit=crop&w=1200&q=85";
                  }}
                  className="h-[340px] w-full object-cover sm:h-[430px]"
                />
                <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/60 bg-white/90 p-4 shadow-xl backdrop-blur-md sm:inset-x-6 sm:bottom-6 sm:p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-700">
                    WELCOME TO
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-green-950 sm:text-2xl">
                    {storeInfo.name}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                    <MapPin size={14} /> {storeInfo.address}
                  </p>
                </div>
              </div>
              <div className="absolute -right-2 top-8 hidden rounded-2xl bg-white px-4 py-3 shadow-xl sm:block">
                <div className="flex items-center gap-2 text-sm font-bold text-green-900">
                  <span className="rounded-full bg-green-100 p-2">
                    <Store size={17} />
                  </span>{" "}
                  आपका अपना स्टोर
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* END STORE BANNER SECTION */}

        <section id="about" className="scroll-mt-24 py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-center lg:px-10">
            <div>
              <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-green-700">
                हमारे बारे में
              </p>
              <h2 className="mt-3 text-3xl font-black leading-tight text-green-950 sm:text-4xl">
                आपका भरोसा,
                <br />
                हमारी पहचान।
              </h2>
              <div className="mt-5 h-1.5 w-20 rounded-full bg-lime-500" />
            </div>
            <div className="rounded-3xl border border-green-100 bg-white p-7 shadow-[0_20px_60px_-45px_rgba(20,83,45,0.35)] sm:p-9">
              <p className="text-base leading-8 text-slate-600">
                {storeInfo.description}
              </p>
              <p className="mt-4 text-base leading-8 text-slate-600">
                ShivShakti Kirana Store में आपका स्वागत है। हम चाहते हैं कि हर
                ग्राहक को अच्छा अनुभव मिले। दुकान से जुड़ी जानकारी, समय और
                संपर्क के लिए आप इस वेबसाइट का उपयोग कर सकते हैं।
              </p>
              <div className="mt-7 flex items-center gap-3 border-t border-green-50 pt-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-100 text-green-800">
                  <HeartHandshake size={24} />
                </div>
                <div>
                  <p className="font-extrabold text-green-950">
                    ग्राहक संतुष्टि हमारी प्राथमिकता
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    आपका स्वागत है — कभी भी पधारें।
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="features"
          className="scroll-mt-24 bg-green-950 py-20 text-white sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-lime-300">
                हमें क्यों चुनें
              </p>
              <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                आपकी सुविधा, हमारा प्रयास
              </h2>
              <p className="mt-4 leading-7 text-green-100/70">
                हमारी दुकान से जुड़ी कुछ खास बातें।
              </p>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <article
                    key={feature.title}
                    className="rounded-3xl border border-white/10 bg-white/[0.06] p-7 transition hover:-translate-y-1 hover:bg-white/[0.1]"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-lime-300 text-green-950">
                      <Icon size={26} />
                    </div>
                    <p className="mt-6 text-xs font-bold tracking-[0.2em] text-lime-300">
                      0{index + 1}
                    </p>
                    <h3 className="mt-2 text-xl font-extrabold">
                      {feature.title}
                    </h3>
                    <p className="mt-3 leading-7 text-green-100/70">
                      {feature.text}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
              <div>
                <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-green-700">
                  संपर्क करें
                </p>
                <h2 className="mt-3 text-3xl font-black leading-tight text-green-950 sm:text-4xl">
                  हम आपकी मदद के लिए यहाँ हैं।
                </h2>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row"></div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-green-100 bg-white p-6 shadow-sm">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-100 text-green-800">
                    <Clock3 size={22} />
                  </div>
                  <p className="mt-5 text-sm font-semibold text-slate-500">
                    दुकान का समय
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-green-950">
                    {storeInfo.openingTime}
                  </p>
                  <p className="mt-2 text-xs text-slate-400">
                    {storeInfo.weeklyOff}
                  </p>
                </div>
                <div className="rounded-3xl border border-green-100 bg-white p-6 shadow-sm sm:col-span-2">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-green-100 text-green-800">
                      <MapPin size={22} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-500">
                        दुकान का पता
                      </p>
                      <p className="mt-1 font-bold leading-7 text-green-950">
                        {storeInfo.address}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="location"
          className="scroll-mt-24 bg-[#f0fdf4] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-green-700">
                  हमारी लोकेशन
                </p>
                <h2 className="mt-3 text-3xl font-black text-green-950 sm:text-4xl">
                  हमारे स्टोर तक पहुँचें।
                </h2>
                <p className="mt-3 max-w-xl leading-7 text-slate-600">
                  नीचे दिए गए बटन पर क्लिक करके Google Maps में दुकान की लोकेशन
                  और रास्ता देखें।
                </p>
              </div>
              <a
                href={mapUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-green-800 px-6 py-4 font-bold text-white shadow-lg shadow-green-900/10 transition hover:-translate-y-1 hover:bg-green-900"
              >
                <Navigation size={18} /> Google Maps पर देखें{" "}
                <ChevronRight size={18} />
              </a>
            </div>
            <div className="grid overflow-hidden rounded-[2rem] border border-green-100 bg-white shadow-xl shadow-green-900/5 lg:grid-cols-[0.8fr_1.2fr]">
              <div className="p-7 sm:p-9">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-800">
                  <MapPinned size={27} />
                </div>
                <h3 className="mt-6 text-xl font-extrabold text-green-950">
                  {storeInfo.name}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">
                  {storeInfo.address}
                </p>
                <div className="mt-7 border-t border-green-50 pt-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                    दुकान का समय
                  </p>
                  <p className="mt-2 flex items-center gap-2 font-bold text-slate-700">
                    <Clock3 size={17} className="text-green-700" />{" "}
                    {storeInfo.openingTime}
                  </p>
                </div>
                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex items-center gap-2 font-extrabold text-green-800 hover:text-green-950"
                >
                  रास्ता देखें <ArrowRight size={17} />
                </a>
              </div>
              <a
                href={mapUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Google Maps में दुकान की लोकेशन खोलें"
                className="group relative min-h-[300px] overflow-hidden bg-[#e5f3e8]"
              >
                <iframe
                  title="Shiv Shakti Kirana Store Map"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(storeInfo.mapQuery || storeInfo.address)}&output=embed`}
                  className="pointer-events-none absolute inset-0 h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="absolute inset-0 flex items-end justify-center bg-transparent p-5">
                  <span className="rounded-full bg-white px-5 py-3 text-sm font-extrabold text-green-900 shadow-lg transition group-hover:-translate-y-1">
                    Google Maps में खोलें ↗
                  </span>
                </div>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#082c1b] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1fr_auto] lg:px-10">
          <div>
            <a href="#home" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-lime-300 text-green-950">
                <Store size={22} />
              </span>
              <span>
                <span className="block font-extrabold">{storeInfo.name}</span>
                <span className="text-xs tracking-[0.18em] text-green-200">
                  आपका अपना किराना स्टोर
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-md text-sm leading-7 text-green-100/65">
              आपकी रोज़मर्रा की ज़रूरतों के लिए आपका स्थानीय और भरोसेमंद किराना
              स्टोर।
            </p>
          </div>
          <div>
            <p className="font-extrabold">Quick Links</p>
            <div className="mt-4 grid grid-cols-2 gap-x-8 gap-y-3 text-sm text-green-100/70">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="transition hover:text-lime-300"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-green-100/50 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
            <p>
              © {new Date().getFullYear()} {storeInfo.name}. All rights
              reserved.
            </p>
            <p>Designed with care for our customers.</p>
            <p>Developed By 'Suraj Mandal'</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

export const personalInfo = {
  name: "DamixB",
  title: "Aplikacje, narzędzia i strony WWW",
  bio: "Niezależne aplikacje desktopowe, narzędzia webowe i strony internetowe. Proste, szybkie i stworzone do realnej pracy.",
  email: "damixb.apps@proton.me",
  socialLinks: [
    {
      platform: "GitHub",
      url: "https://github.com/DamixB",
      icon: "github",
    },
  ],
};

export const projects = [
  {
    id: "autoprint",
    emoji: "🖨️",
    title: "AutoPrint",
    description:
      "Cały folder, jedno kliknięcie. Darmowa aplikacja Windows (100% offline), która automatycznie drukuje mieszane pliki od najmniejszego do największego formatu na przypisane drukarki i podajniki.",
    technologies: ["Windows 10/11", "Microsoft Store", "100% Offline", "Darmowa"],
    link: "/autoprint/",
    category: "Aplikacje",
  },
  {
    id: "dekonstrukt",
    emoji: "🔍",
    title: "Dekonstrukt",
    description:
      "Aplikacja AI weryfikująca informacje z artykułów i filmów na YouTube. Analizuje narracje, wskazuje techniki manipulacyjne i wyciąga twarde fakty.",
    technologies: ["Node.js", "Express", "Gemini AI", "Web App"],
    link: "/dekonstrukt",
    category: "Aplikacje",
  },
  {
    id: "scadia",
    emoji: "🤖",
    title: "Scadia",
    description:
      "Narzędzie AI do generowania parametrycznych modeli 3D w OpenSCAD z podglądem w Three.js. Opisz model słowami, obejrzyj w przeglądarce i pobierz STL na drukarkę 3D.",
    technologies: ["Three.js", "Gemini API", "OpenSCAD", "WebGL"],
    link: "/scadia",
    category: "Narzędzia",
  },
  {
    id: "nailflow",
    emoji: "🌐",
    title: "NailFlow",
    description:
      "System dla salonów kosmetycznych — landing page, formularz kontaktowy i integracja z tagami NFC do szybkiego przekierowania klientek.",
    technologies: ["HTML5", "CSS3", "JavaScript", "NFC"],
    link: "/nailflow",
    category: "Strony WWW",
  },
  {
    id: "dompiekna",
    emoji: "💅",
    title: "Dom Piękna",
    description:
      "Strona internetowa i wizytówka dla salonu manicure/pedicure z integracją tagów NFC umożliwiającą automatyczne przekierowanie na stronę rezerwacji.",
    technologies: ["HTML5", "CSS3", "JavaScript", "NFC Tags"],
    link: "/dompiekna",
    category: "Strony WWW",
  },
  {
    id: "magiawspomnien",
    emoji: "🎨",
    title: "Magia Wspomnień",
    description:
      "Projekt strony do cyfrowej renowacji, kolorowania i retuszu starych fotografii z galerią efektów przed i po oraz formularzem zamówienia.",
    technologies: ["HTML5", "CSS3", "AI Restoration", "Responsive"],
    link: "/magiawspomnien",
    category: "Strony WWW",
  },
  {
    id: "ilezadruk",
    emoji: "⚙️",
    title: "IleZaDruk3D",
    description:
      "Kalkulator kosztów druku 3D — szybkie i precyzyjne wyliczenie ceny wydruku na podstawie materiału, czasu pracy i parametrów modelu.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Kalkulator"],
    link: "/ilezadruk3d",
    category: "Narzędzia",
  },
  {
    id: "przelicznik-anodowanie",
    emoji: "📏",
    title: "Przelicznik Anodowanie",
    description:
      "Przelicznik wymiarów do anodowania twardego — szybkie obliczanie naddatków i wymiarów końcowych detali przed i po procesie.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Kalkulator"],
    link: "/przelicznik-anodowanie",
    category: "Narzędzia",
  },
  {
    id: "kalkulator-powloki",
    emoji: "🧮",
    title: "Kalkulator Powłok",
    description:
      "Kalkulator wymiarów surowych dla detali CNC pod powłoki galwaniczne. Obsługuje wymiary zewnętrzne, wewnętrzne, wałki, otwory, rowki i odsadzenia.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Kalkulator"],
    link: "/kalkulator-powloki",
    category: "Narzędzia",
  },
  {
    id: "kompendium-barmanskie",
    emoji: "🍹",
    title: "Kompendium Barmańskie",
    description:
      "Baza wiedzy barmańskiej — receptury koktajli, teoria miksologii, sprzęt barowy i przegląd marek.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    link: "/kompendium-barmanskie",
    category: "Strony WWW",
  },
];

export const navLinks = [
  { label: "Projekty", href: "/#projects" },
  { label: "Kontakt", href: "/#contact" },
];

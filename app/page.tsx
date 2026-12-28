

"use client";

import { useState } from "react";

const WHATSAPP_NUMBER = "33751758473";

const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const galleryPhotos = [
  1, 88, 89, 80, 81, 82, 3, 32, 9, 72, 13,
  16, 19, 31, 25, 29, 30, 40, 35, 41, 36,
  68, 70, 71, 73, 83,
];

const allAvailablePhotos = [
  1, 2, 3, 4, 5, 6, 7, 8, 10, 12,
  13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23,
  25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35,
  36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46,
  47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57,
  58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68,
  69, 70, 71, 72, 73, 74, 75, 76, 77, 78,
  80, 81, 82, 83, 85, 86, 87, 88, 89,
];

const photoAltDescriptions: Record<string, string> = {
  "1.jpg": "Chaton blanc au pelage long à adopter, tenu dans les mains – Le Petit Monde des Chatons",
  "2.jpg": "Chaton gris et blanc à adopter, assis à l'intérieur – Le Petit Monde des Chatons",
  "3.jpg": "Chaton blanc aux oreilles foncées à adopter – Le Petit Monde des Chatons",
  "4.jpg": "Chaton au pelage clair à adopter, assis sur un canapé – Le Petit Monde des Chatons",
  "5.jpg": "Chaton blanc et gris au pelage duveteux à adopter – Le Petit Monde des Chatons",
  "6.jpg": "Chaton blanc à adopter, installé sur une couverture – Le Petit Monde des Chatons",
  "7.jpg": "Chaton blanc et gris à adopter, photographié en portrait – Le Petit Monde des Chatons",
  "8.jpg": "Chaton roux à adopter, assis sur un lit – Le Petit Monde des Chatons",
  "9.jpg": "Chat roux au pelage épais à adopter – Le Petit Monde des Chatons",
  "10.jpg": "Chaton tigré beige à adopter – Le Petit Monde des Chatons",
  "12.jpg": "Chaton tigré à adopter – Le Petit Monde des Chatons",
  "13.jpg": "Petit chien blanc à adopter dans un jardin – Le Petit Monde des Chatons",
  "14.jpg": "Chiot blanc à adopter – Le Petit Monde des Chatons",
  "15.jpg": "Chiot blanc au pelage doux à adopter – Le Petit Monde des Chatons",
  "16.jpg": "Chiot au pelage beige à adopter – Le Petit Monde des Chatons",
  "17.jpg": "Petit chien blanc à adopter en extérieur – Le Petit Monde des Chatons",
  "18.jpg": "Chiot au pelage clair à adopter – Le Petit Monde des Chatons",
  "19.jpg": "Chatte et ses chatons dans un panier – Le Petit Monde des Chatons",
  "20.jpg": "Chatons installés ensemble dans un panier – Le Petit Monde des Chatons",
  "21.jpg": "Groupe de chatons dans un panier – Le Petit Monde des Chatons",
  "22.jpg": "Chatte accompagnée de ses chatons – Le Petit Monde des Chatons",
  "23.jpg": "Chatte à poil long et ses chatons – Le Petit Monde des Chatons",
  "25.jpg": "Chaton blanc à adopter sur un fauteuil en osier – Le Petit Monde des Chatons",
  "26.jpg": "Chaton blanc à adopter photographié sur un fauteuil – Le Petit Monde des Chatons",
  "27.jpg": "Petit chaton blanc à adopter – Le Petit Monde des Chatons",
  "28.jpg": "Chaton blanc à adopter sur un fauteuil en osier – Le Petit Monde des Chatons",
  "29.jpg": "Chaton gris à adopter en portrait – Le Petit Monde des Chatons",
  "30.jpg": "Chat au pelage clair et au visage foncé – Le Petit Monde des Chatons",
  "31.jpg": "Chat endormi à adopter – Le Petit Monde des Chatons",
  "32.jpg": "Chat blanc installé sur un fauteuil en osier – Le Petit Monde des Chatons",
  "33.jpg": "Groupe de chiots à adopter – Le Petit Monde des Chatons",
  "34.jpg": "Chiots photographiés avec leur accompagnateur – Le Petit Monde des Chatons",
  "35.jpg": "Plusieurs chiots réunis dans un enclos – Le Petit Monde des Chatons",
  "36.jpg": "Chiot blanc et beige à adopter – Le Petit Monde des Chatons",
  "37.jpg": "Chiot blanc à adopter photographié sur l'herbe – Le Petit Monde des Chatons",
  "38.jpg": "Chiot en laisse à adopter – Le Petit Monde des Chatons",
  "39.jpg": "Chat installé dans un espace protégé – Le Petit Monde des Chatons",
  "40.jpg": "Chaton gris tenu délicatement dans les mains – Le Petit Monde des Chatons",
  "41.jpg": "Chaton gris foncé à adopter en portrait – Le Petit Monde des Chatons",
  "42.jpg": "Groupe de chatons réunis sur une couverture – Le Petit Monde des Chatons",
  "43.jpg": "Deux chiots à adopter photographiés en extérieur – Le Petit Monde des Chatons",
  "44.jpg": "Chiot tenu dans les bras – Le Petit Monde des Chatons",
  "45.jpg": "Deux petits chiens présentés ensemble – Le Petit Monde des Chatons",
  "46.jpg": "Chiot au pelage clair tenu dans les mains – Le Petit Monde des Chatons",
  "47.jpg": "Chiot marron à adopter tenu dans les mains – Le Petit Monde des Chatons",
  "48.jpg": "Deux chiots au pelage beige – Le Petit Monde des Chatons",
  "49.jpg": "Petit chiot tenu délicatement dans une main – Le Petit Monde des Chatons",
  "50.jpg": "Plusieurs chiens réunis dans un enclos – Le Petit Monde des Chatons",
  "51.jpg": "Chiot blanc à adopter tenu dans les mains – Le Petit Monde des Chatons",
  "52.jpg": "Chiot noir et blanc à adopter – Le Petit Monde des Chatons",
  "53.jpg": "Deux chiens photographiés sur l'herbe – Le Petit Monde des Chatons",
  "54.jpg": "Deux chiens au pelage tacheté – Le Petit Monde des Chatons",
  "55.jpg": "Chien blanc avec des taches foncées – Le Petit Monde des Chatons",
  "56.jpg": "Petit chiot noir et marron à adopter – Le Petit Monde des Chatons",
  "57.jpg": "Petit chien blanc et duveteux à adopter – Le Petit Monde des Chatons",
  "58.jpg": "Petit chien roux photographié dans une voiture – Le Petit Monde des Chatons",
  "59.jpg": "Petit chien blanc et crème photographié en extérieur – Le Petit Monde des Chatons",
  "60.jpg": "Chien beige au pelage bouclé – Le Petit Monde des Chatons",
  "61.jpg": "Chien photographié aux côtés de son accompagnateur – Le Petit Monde des Chatons",
  "62.jpg": "Petit chien marron et blanc sur un fauteuil en osier – Le Petit Monde des Chatons",
  "63.jpg": "Chiot noir et blanc à adopter – Le Petit Monde des Chatons",
  "64.jpg": "Chaton gris à adopter – Le Petit Monde des Chatons",
  "65.jpg": "Chiot beige au pelage bouclé – Le Petit Monde des Chatons",
  "66.jpg": "Chien blanc au pelage duveteux en extérieur – Le Petit Monde des Chatons",
  "67.jpg": "Petit chien blanc avec un harnais bleu – Le Petit Monde des Chatons",
  "68.jpg": "Groupe de chats et de chiens – Le Petit Monde des Chatons",
  "69.jpg": "Petit chien blanc tenu dans les bras – Le Petit Monde des Chatons",
  "70.jpg": "Chat noir à adopter – Le Petit Monde des Chatons",
  "71.jpg": "Chat gris photographié en extérieur – Le Petit Monde des Chatons",
  "72.jpg": "Chat blanc et gris photographié en intérieur – Le Petit Monde des Chatons",
  "73.jpg": "Groupe de chatons réunis dans un espace protégé – Le Petit Monde des Chatons",
  "74.jpg": "Chat tigré assis près d'un grillage – Le Petit Monde des Chatons",
  "75.jpg": "Chaton gris sur une couverture colorée – Le Petit Monde des Chatons",
  "76.jpg": "Chaton installé sur une couverture bleue – Le Petit Monde des Chatons",
  "77.jpg": "Chat gris allongé sur le dos – Le Petit Monde des Chatons",
  "78.jpg": "Chat tigré gris à adopter – Le Petit Monde des Chatons",
  "80.jpg": "Chat à poil long à adopter – Le Petit Monde des Chatons",
  "81.jpg": "Chien marron à adopter – Le Petit Monde des Chatons",
  "82.jpg": "Chien noir et blanc photographié en extérieur – Le Petit Monde des Chatons",
  "83.jpg": "Petit chien roux au pelage duveteux – Le Petit Monde des Chatons",
  "85.jpg": "Chien noir et marron à adopter – Le Petit Monde des Chatons",
  "86.jpg": "Chaton au pelage clair tenu dans les mains – Le Petit Monde des Chatons",
  "87.jpg": "Chat tigré roux et blanc endormi – Le Petit Monde des Chatons",
  "88.jpg": "Chat noir et blanc au pelage épais – Le Petit Monde des Chatons",
  "89.jpg": "Chiot noir à adopter photographié en portrait – Le Petit Monde des Chatons",

  "photo_2026-12-08_08-49-09.jpg": "Chaton tenu délicatement dans les mains – Le Petit Monde des Chatons",
  "photo_2026-12-08_08-48-21.jpg": "Chat photographié dans les bras en extérieur – Le Petit Monde des Chatons"
};
const albumPhotos = allAvailablePhotos.filter(
  (number) => !galleryPhotos.includes(number)
);

export default function Home() {
  const [showAlbum, setShowAlbum] = useState(false);
const [showMobileMenu, setShowMobileMenu] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden bg-[#faf7f1] text-[#3e342d]">

      {/* HERO */}
      <section
        id="accueil"
        className="relative flex min-h-screen items-center overflow-hidden bg-[#302720]"
      >
        <img
          src="/images/cover%20pic%201.jpg"
          alt="Le Petit Monde des Chatons"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#1b140f]/60 via-[#241b14]/30 to-[#241b14]/5" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#241b14]/35 via-transparent to-[#241b14]/40" />

                {/* NAVIGATION */}
        
<header className="absolute left-0 right-0 top-0 z-30 border-b border-white/20 bg-[#241b14]/60 backdrop-blur-sm">
  <div className="mx-auto flex w-full max-w-[1600px] flex-row items-center justify-between gap-3 px-4 py-3 sm:px-5 lg:gap-5 lg:px-10 lg:py-5 xl:px-14">

    {/* LOGO AND BUSINESS NAME */}
    <a
      href="#accueil"
      className="flex min-w-0 shrink items-center gap-2 sm:gap-3"
    >
      <img
        src="/images/logo.jpg"
        alt="Logo Le Petit Monde des Chatons"
        className="h-11 w-11 shrink-0 rounded-full bg-[#faf7f1] object-contain p-1.5 sm:h-14 sm:w-14 md:h-16 md:w-16"
      />

      <span className="max-w-[155px] truncate font-serif text-sm leading-tight text-white sm:max-w-[190px] sm:text-lg md:text-2xl">
        Le Petit Monde
        <span className="block">des Chatons</span>
      </span>
    </a>

    {/* NAVIGATION LINKS AND CONTACT BUTTON */}
    <nav className="flex shrink-0 items-center gap-2 whitespace-nowrap text-xs text-white sm:gap-3 lg:gap-5 lg:text-sm xl:gap-7">

      <a href="#accueil" className="hidden shrink-0 border-b border-[#e8c995] pb-2 text-[#f4d9ae] lg:inline-flex">
        Accueil
      </a>

      <a href="#animaux" className="hidden shrink-0 transition hover:text-[#f4d9ae] lg:inline-flex">
        Nos animaux
      </a>

      <a href="#album-button" className="hidden shrink-0 transition hover:text-[#f4d9ae] lg:inline-flex">
        Notre album
      </a>

      <a href="#adoption" className="hidden shrink-0 transition hover:text-[#f4d9ae] lg:inline-flex">
  Adoption
</a>

<a href="#adoption-pays" className="hidden shrink-0 transition hover:text-[#f4d9ae] lg:inline-flex">
  Adoption par pays
</a>

      <a
        href="#contact"
        className="shrink-0 rounded-full border-2 border-[#f5d49f] bg-[#f2d09e] px-4 py-2.5 text-[11px] font-extrabold tracking-wide text-[#302720] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#ffe6bd] sm:px-5 sm:py-3 sm:text-xs lg:px-7 lg:text-sm"
      >
        CONTACT
      </a>

      {/* MOBILE MENU BUTTON */}
      <button
        type="button"
        onClick={() => setShowMobileMenu(!showMobileMenu)}
        aria-label={showMobileMenu ? "Fermer le menu" : "Ouvrir le menu"}
        aria-expanded={showMobileMenu}
        aria-controls="mobile-navigation"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#f5d49f] text-xl text-[#f5d49f] transition hover:bg-white/10 lg:hidden"
      >
        {showMobileMenu ? "✕" : "☰"}
      </button>

    </nav>
  </div>

  {/* MOBILE NAVIGATION DROPDOWN */}
  {showMobileMenu && (
    <div
      id="mobile-navigation"
      className="absolute left-0 right-0 top-full border-t border-white/20 bg-[#302720] px-6 py-5 shadow-xl lg:hidden"
    >
      <nav className="flex flex-col gap-5 text-sm text-white">
        <a href="#accueil" onClick={() => setShowMobileMenu(false)} className="transition hover:text-[#f4d9ae]">
          Accueil
        </a>
        <a href="#animaux" onClick={() => setShowMobileMenu(false)} className="transition hover:text-[#f4d9ae]">
          Nos animaux
        </a>
        <a href="#album-button" onClick={() => setShowMobileMenu(false)} className="transition hover:text-[#f4d9ae]">
  Notre album
</a>

<a href="#adoption" onClick={() => setShowMobileMenu(false)} className="transition hover:text-[#f4d9ae]">
  Adoption
</a>

<a href="#adoption-pays" onClick={() => setShowMobileMenu(false)} className="transition hover:text-[#f4d9ae]">
  Adoption par pays
</a>
      </nav>
    </div>
  )}
</header>

        {/* HERO TEXT */}
        <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1600px] items-center px-6 pb-20 pt-36 md:px-12 md:pb-28 md:pt-48 lg:px-16">
          <div className="max-w-[760px]">

            <p className="mb-7 text-xs font-medium uppercase tracking-[0.25em] text-[#f2d5a9] sm:tracking-[0.35em] md:text-sm">
              Bienvenue dans notre petit monde
            </p>

            <h1 className="font-serif text-5xl leading-[1.08] text-white sm:text-6xl md:text-7xl lg:text-[88px]">
  Adoption de chats
  <span className="block">et de chiens.</span>
</h1>


<p className="mt-5 font-serif text-2xl italic text-[#f1d5ad] sm:text-3xl md:text-4xl">
  Des chats, chatons, chiens et chiots attendent leur famille.
</p>

<p className="mt-8 max-w-xl text-base leading-8 text-white/90 md:text-lg">
  Découvrez nos chats et nos chiens à adopter, consultez leurs photos et leurs histoires.
  Nous accompagnons les familles souhaitant adopter en France, en Belgique,
  en Suisse romande, au Luxembourg et à Monaco.
  Contactez-nous pour obtenir des renseignements sur les démarches d'adoption.
</p>
          </div>
        </div>

        {/* BOTTOM CATEGORY LINE */}
        <div className="absolute bottom-10 left-7 z-10 text-white md:bottom-14 md:left-16">
          <div className="mb-5 flex items-center gap-3">
            <div className="h-px w-16 bg-white/60" />
            <span className="text-xl text-[#f2d09e]">♥</span>
            <div className="h-px w-16 bg-white/60" />
          </div>

          <p className="text-xs tracking-[0.15em] text-white/90 md:text-sm">
            Chats <span className="mx-2 text-[#f2d09e]">•</span>
            Chiens <span className="mx-2 text-[#f2d09e]">•</span>
            Belles rencontres
          </p>
        </div>
      </section>
<div className="flex justify-center bg-[#faf7f1] px-6 py-8">
  <a
    href="#animaux"
    className="inline-flex items-center gap-4 rounded-full bg-[#f2d09e] px-8 py-4 font-serif text-base text-[#302720] shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-[#ffe0b2] md:px-11 md:py-5 md:text-lg"
  >
    Découvrir notre galerie
    <span className="text-xl">→</span>
  </a>
</div>
      {/* INTRODUCTION */}
      <section id="introduction" className="px-6 pt-20 pb-6 text-center md:pt-28 md:pb-8">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#a27c5d]">
          Notre collection
        </p>

        <h2 className="mx-auto max-w-3xl font-serif text-3xl leading-tight text-[#514238] md:text-5xl">
          Chaque animal mérite une belle histoire.
        </h2>

        <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#827264]">
  Découvrez nos chats et nos chiens à adopter. Consultez leurs photographies,
  découvrez leurs histoires et prenez le temps de faire connaissance avec ces
  compagnons qui attendent une famille aimante, en France et dans les pays
  francophones d'Europe.
</p>
      </section>



      {/* NEW PHOTO SECTION */}
      <section className="bg-[#faf7f1] px-5 py-8 md:px-8 md:py-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#a27c5d]">
              Notre univers
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#514238] md:text-5xl">
              Nos adorables compagnons
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[
              "40.jpg",
              "46.jpg",
              "45.jpg",
              "49.jpg",
              "47.jpg",
              "photo_2026-12-08_08-49-09.jpg",
              "photo_2026-12-08_08-48-21.jpg",
              "63.jpg",
            ].map((photo, index) => (
              <div
                key={photo}
                className="group overflow-hidden bg-[#eee6dc] shadow-md transition duration-500 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="overflow-hidden">
                  <img
                    src={`/images/${photo}`}
                    alt={photoAltDescriptions[photo] || "Photographie d'un animal présenté par Le Petit Monde des Chatons"}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* MAIN GALLERY AND ALBUM */}
      <section id="animaux" className="bg-[#eee6dc] px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#a27c5d]">
              Notre galerie
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#514238] md:text-6xl">
              Découvrez nos compagnons.
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-[#827264]">
              Une collection de photographies à découvrir,
              avec de jolis visages et de belles rencontres.
            </p>
          </div>

          {/* MAIN GALLERY */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {galleryPhotos.map((number, index) => (
              <div
                key={number}
                className="group overflow-hidden bg-[#faf7f1] shadow-md transition duration-500 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="overflow-hidden">
  <img
    src={`/images/${number}.jpg`}
    alt={photoAltDescriptions[`${number}.jpg`] || "Chat ou chien présenté à l'adoption par Le Petit Monde des Chatons"}
    loading="lazy"
    className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105"
  />
</div>

                <div className="px-5 py-5 text-center">
                  <p className="mb-4 font-serif text-lg text-[#514238]">
                    {index === 0 ? "Notre galerie" : "Une belle rencontre"}
                  </p>

                  <a
                    href={whatsappLink(
                      `Bonjour, j'ai découvert la photographie numéro ${number} sur votre site Le Petit Monde des Chatons. Je souhaiterais obtenir davantage de renseignements.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block rounded-full border border-[#d9b47e] bg-[#d9b47e] px-6 py-3 text-xs font-bold tracking-wide text-[#302720] transition hover:bg-[#edcc9e]"
                  >
                    EN SAVOIR PLUS
                  </a>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-12 text-center text-xs tracking-[0.2em] text-[#927d6d]">
            26 PHOTOGRAPHIES · NOTRE GALERIE
          </p>

          {/* LUXURY ALBUM BUTTON - IMMEDIATELY AFTER GALLERY */}
          <div id="album-button" className="mt-14 flex justify-center px-3">
            <button
              type="button"
              onClick={() => setShowAlbum(!showAlbum)}
              aria-expanded={showAlbum}
              className="group w-full max-w-xl rounded-sm border-2 border-[#c9a66b] bg-[#493326] px-7 py-7 text-center shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-[#5b4030] hover:shadow-2xl"
            >
              <span className="block font-serif text-xl font-bold tracking-[0.12em] text-[#f1d8a8] sm:text-2xl">
                {showAlbum ? "FERMER L'ALBUM" : "DÉCOUVRIR L'ALBUM"}
              </span>

              <span className="mt-3 block text-sm font-medium tracking-[0.12em] text-[#e6d2b5]">
                ENTREZ DANS NOTRE UNIVERS ♥
              </span>

              <span className="mt-4 block text-lg text-[#c9a66b] transition group-hover:translate-y-1">
                {showAlbum ? "↑" : "↓"}
              </span>
            </button>
          </div>

          {/* REMAINING ALBUM PHOTOS APPEAR UNDER THE BUTTON */}
          {showAlbum && (
            <div className="mt-12">
              <div className="mb-10 text-center">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#a27c5d]">
                  Notre album
                </p>
                <h3 className="font-serif text-3xl text-[#514238] md:text-4xl">
                  Des petits êtres, un immense amour.
                </h3>
                <p className="mt-4 text-sm tracking-[0.15em] text-[#927d6d]">
                  {albumPhotos.length} PHOTOGRAPHIES À DÉCOUVRIR
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {albumPhotos.map((number) => (
                  <div
                    key={number}
                    className="group overflow-hidden bg-[#faf7f1] shadow-md"
                  >
                    <div className="overflow-hidden">
                      <img
                        src={`/images/${number}.jpg`}
                        alt={photoAltDescriptions[`${number}.jpg`] || "Chat ou chien présenté à l'adoption par Le Petit Monde des Chatons"}
                        loading="lazy"
                        className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                    </div>

                    <div className="px-5 py-5 text-center">
                      <a
                        href={whatsappLink(
                          `Hello, I am interested in the pet shown in photo number ${number} on your Le Petit Monde des Chatons website. Could you please provide me with more information about this pet?`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block rounded-full border border-[#d9b47e] bg-[#d9b47e] px-5 py-3 text-xs font-bold tracking-wide text-[#302720] transition hover:bg-[#edcc9e]"
                      >
                        EN SAVOIR PLUS SUR CET ANIMAL
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SWEET ARTICLE */}
         
<div className="mx-auto mt-20 max-w-3xl text-center">
  <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#a27c5d]">
    Adoption de chats et de chiens
  </p>

  <h3 className="font-serif text-3xl leading-tight text-[#514238] md:text-4xl">
    Offrez un foyer aimant à un compagnon qui attend sa famille.
  </h3>


            
<p className="mt-7 leading-9 text-[#827264]">
  Adopter un chat ou un chien, c'est accueillir un nouveau membre
  dans sa famille et lui offrir amour, sécurité et attention.
  Découvrez nos compagnons, apprenez à connaître leur histoire
  et contactez-nous pour obtenir des informations sur les démarches
  d'adoption. Chaque adoption est une belle rencontre qui mérite
  du temps, de la réflexion et un engagement responsable.
</p>


            <p className="mt-5 leading-9 text-[#827264]">
              Derrière chaque photographie se trouve une invitation
              à découvrir, à échanger et peut-être à faire une belle
              rencontre. Si l'un de ces adorables compagnons a retenu
              votre attention, nous serons heureux d'échanger avec vous.
            </p>

            <a
              href={whatsappLink(
                "Bonjour, j'ai découvert votre album sur votre site Le Petit Monde des Chatons. Je souhaiterais obtenir davantage de renseignements. Pouvez-vous m'aider ?"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-block rounded-full bg-[#79563f] px-9 py-5 text-sm font-semibold tracking-wide text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#5c4030]"
            >
              EN SAVOIR PLUS
            </a>
          </div>

        </div>
      </section>

      {/* ADOPTION */}
      <section className="bg-[#514238] px-6 py-24 text-[#faf7f1] md:py-28" id="adoption">
        <div className="mx-auto max-w-6xl">

          <div className="mb-16 text-center">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#d2b99e]">
              Votre prochaine rencontre
            </p>

            <h2 className="font-serif text-4xl md:text-5xl">
              L'adoption commence ici.
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-[#e2d4c7]">
  Vous souhaitez adopter un chat ou un chien ?
  Découvrez nos compagnons et contactez-nous pour obtenir
  des renseignements sur leur histoire, leurs besoins
  et les démarches à suivre pour une adoption responsable.
</p>

</div>

<div className="grid gap-10 text-center md:grid-cols-3">
            <div className="border-t border-[#9b8069] px-5 pt-8">
              <span className="font-serif text-4xl text-[#d2b99e]">01</span>
              <h3 className="mb-3 mt-5 font-serif text-2xl">Découvrez</h3>
              <p className="leading-7 text-[#e2d4c7]">
                Découvrez nos photos de chats et de chiens et faites connaissance avec nos compagnons.
              </p>
            </div>

            <div className="border-t border-[#9b8069] px-5 pt-8">
              <span className="font-serif text-4xl text-[#d2b99e]">02</span>
              <h3 className="mb-3 mt-5 font-serif text-2xl">Échangez</h3>
              <p className="leading-7 text-[#e2d4c7]">
                Posez vos questions sur l'animal qui vous intéresse.
              </p>
            </div>

            <div className="border-t border-[#9b8069] px-5 pt-8">
              <span className="font-serif text-4xl text-[#d2b99e]">03</span>
              <h3 className="mb-3 mt-5 font-serif text-2xl">Préparez-vous</h3>
             
<p className="leading-7 text-[#e2d4c7]">
  Échangez avec nous sur les besoins de l'animal et les étapes
  à prévoir pour préparer son arrivée dans votre foyer.
</p>
           </div>
          </div>
        </div>
      </section>
      {/* ADOPTION PAR PAYS */}
      <section id="adoption-pays" className="bg-[#faf7f1] px-6 py-20 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#a27c5d]">
              Nos destinations
            </p>
            <h2 className="font-serif text-3xl leading-tight text-[#514238] md:text-5xl">
              Découvrez l'adoption par pays
            </h2>
            <p className="mx-auto mt-5 max-w-2xl leading-8 text-[#827264]">
              Retrouvez nos informations dédiées aux familles en France et dans les pays francophones d'Europe.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <a href="/adoption-france" className="group rounded-xl border border-[#e4d7c8] bg-white p-7 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <span className="text-4xl">🇫🇷</span>
              <h3 className="mt-4 font-serif text-xl text-[#514238]">France</h3>
              <p className="mt-2 text-sm leading-6 text-[#827264]">Découvrez nos animaux à adopter en France.</p>
              <span className="mt-5 inline-block text-sm font-semibold text-[#98744a] group-hover:underline">Découvrir →</span>
            </a>

            <a href="/adoption-belgique" className="group rounded-xl border border-[#e4d7c8] bg-white p-7 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <span className="text-4xl">🇧🇪</span>
              <h3 className="mt-4 font-serif text-xl text-[#514238]">Belgique</h3>
              <p className="mt-2 text-sm leading-6 text-[#827264]">Découvrez nos animaux à adopter en Belgique.</p>
              <span className="mt-5 inline-block text-sm font-semibold text-[#98744a] group-hover:underline">Découvrir →</span>
            </a>

            <a href="/adoption-suisse" className="group rounded-xl border border-[#e4d7c8] bg-white p-7 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <span className="text-4xl">🇨🇭</span>
              <h3 className="mt-4 font-serif text-xl text-[#514238]">Suisse romande</h3>
              <p className="mt-2 text-sm leading-6 text-[#827264]">Découvrez nos animaux à adopter en Suisse.</p>
              <span className="mt-5 inline-block text-sm font-semibold text-[#98744a] group-hover:underline">Découvrir →</span>
            </a>

            <a href="/adoption-luxembourg" className="group rounded-xl border border-[#e4d7c8] bg-white p-7 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <span className="text-4xl">🇱🇺</span>
              <h3 className="mt-4 font-serif text-xl text-[#514238]">Luxembourg</h3>
              <p className="mt-2 text-sm leading-6 text-[#827264]">Découvrez nos animaux à adopter au Luxembourg.</p>
              <span className="mt-5 inline-block text-sm font-semibold text-[#98744a] group-hover:underline">Découvrir →</span>
            </a>
          </div>
        </div>
      </section>
      {/* CONTACT */}
      <section id="contact" className="bg-[#eee6dc] px-6 py-24 text-center md:py-28">
        <div className="mx-auto max-w-3xl">

          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#a27c5d]">
            Restons en contact
          </p>

          <h2 className="font-serif text-4xl leading-tight text-[#514238] md:text-5xl">
            Un projet d'adoption ? Contactez-nous.
          </h2>

          <p className="mx-auto mb-10 mt-6 max-w-xl leading-8 text-[#827264]">
  Vous avez un coup de cœur pour l'un de nos chats ou chiens ?
  Écrivez-nous sur WhatsApp pour poser vos questions et
  obtenir des informations sur les démarches d'adoption.
</p>

          <a
            href={whatsappLink("Bonjour, je souhaite obtenir des renseignements sur une adoption.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full border-2 border-[#f0c98f] bg-[#d9b47e] px-9 py-5 text-sm font-bold tracking-wide text-[#302720] shadow-lg transition hover:-translate-y-1 hover:bg-[#edcc9e]"
          >
            CONTACTER SUR WHATSAPP
          </a>

          <p className="mt-7 text-sm tracking-widest text-[#927d6d]">
            +33 7 51 75 84 73
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#302720] px-6 py-12 text-center text-[#f5eadd]">
        <a href="#accueil" className="flex flex-col items-center">
          <img
            src="/images/logo.jpg"
            alt="Logo Le Petit Monde des Chatons"
            className="mb-4 h-20 w-20 rounded-full bg-[#faf7f1] object-contain p-1"
          />

          <span className="font-serif text-2xl">
            Le Petit Monde des Chatons
          </span>
        </a>

        <p className="mt-4 text-xs tracking-[0.2em] text-[#c5ad98]">
          CHATS · CHIENS · BELLES RENCONTRES
        </p>

        <div className="mx-auto my-7 h-px w-16 bg-[#8c715b]" />
<div className="mx-auto mb-7 flex max-w-3xl flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-[#f5eadd]">
  <a href="/adoption-france" className="transition hover:text-[#f4d9ae]">France</a>
  <a href="/adoption-belgique" className="transition hover:text-[#f4d9ae]">Belgique</a>
  <a href="/adoption-suisse" className="transition hover:text-[#f4d9ae]">Suisse romande</a>
  <a href="/adoption-luxembourg" className="transition hover:text-[#f4d9ae]">Luxembourg</a>
</div>
        <p className="text-xs text-[#c5ad98]">
          © 2026 Le Petit Monde des Chatons. Tous droits réservés.
        </p>
      </footer>

    </main>
  );
}

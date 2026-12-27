
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Adoption de Chats et de Chiens en Suisse Romande | Le Petit Monde des Chatons",
  description:
    "Vous habitez en Suisse romande ? Découvrez nos chats, chatons, chiens et chiots proposés à l'adoption. Consultez leurs profils et contactez-nous pour plus d'informations.",
  alternates: {
    canonical: "/adoption-suisse",
  },
  openGraph: {
    title: "Adoption de Chats et de Chiens en Suisse Romande",
    description:
      "Découvrez nos chats, chatons, chiens et chiots à adopter pour les familles francophones en Suisse.",
    url: "https://lepetitmondedeschatschiens.com/adoption-suisse",
    type: "website",
  },
};

export default function AdoptionSuissePage() {
  return (
    <main className="min-h-screen bg-[#f8f4ed] text-[#302720]">
      <header className="bg-[#302720] px-6 py-8 text-center text-white">
        <a
          href="/"
          className="font-serif text-2xl font-bold text-[#f4d9ae]"
        >
          Le Petit Monde des Chatons
        </a>
        <p className="mt-2 text-sm text-white/80">
          Chats et chiens à adopter
        </p>
      </header>

      <section className="mx-auto max-w-4xl px-6 py-16">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-[#98744a]">
          Adoption en Suisse romande
        </p>

        <h1 className="font-serif text-4xl leading-tight sm:text-5xl">
          Adoptez un chat ou un chien en Suisse romande
        </h1>

        <p className="mt-6 text-lg leading-8 text-[#66594c]">
          Vous habitez en Suisse romande et souhaitez accueillir un
          nouvel animal dans votre famille ? Le Petit Monde des Chatons
          vous invite à découvrir ses chats, chatons, chiens et chiots
          proposés à l'adoption.
        </p>

        <div className="my-10 rounded-2xl bg-white p-7 shadow-sm">
          <h2 className="font-serif text-2xl">
            Découvrez nos animaux à adopter
          </h2>
          <p className="mt-4 leading-8 text-[#66594c]">
            Chaque animal possède sa propre personnalité et mérite une
            famille qui lui offrira du temps, de l'attention et un
            environnement adapté à ses besoins.
          </p>
          <p className="mt-4 leading-8 text-[#66594c]">
            Consultez les photos et les présentations de nos compagnons
            sur notre site pour découvrir ceux qui pourraient correspondre
            à votre foyer.
          </p>
          <a
            href="/#animaux"
            className="mt-6 inline-flex rounded-full bg-[#302720] px-7 py-3 font-semibold text-white transition hover:bg-[#594638]"
          >
            Voir les animaux disponibles
          </a>
        </div>

        <h2 className="font-serif text-2xl">
          Comment se renseigner sur une adoption ?
        </h2>
        <p className="mt-4 leading-8 text-[#66594c]">
          La première étape consiste à nous contacter pour connaître
          les animaux actuellement disponibles et obtenir des
          renseignements sur leur situation, leurs besoins et les
          conditions d'adoption pour les familles résidant en Suisse.
        </p>

        <h2 className="mt-10 font-serif text-2xl">
          Préparez l'arrivée de votre compagnon
        </h2>
        <p className="mt-4 leading-8 text-[#66594c]">
          Avant d'accueillir un animal, prenez le temps de préparer
          votre logement, de choisir les équipements nécessaires et
          de réfléchir au temps que vous pourrez lui consacrer.
          Une adoption doit être une décision réfléchie et durable.
        </p>

        <div className="mt-12 rounded-2xl bg-[#302720] p-8 text-center text-white">
          <h2 className="font-serif text-2xl text-[#f4d9ae]">
            Vous avez un projet d'adoption en Suisse ?
          </h2>
          <p className="mt-4 leading-7 text-white/85">
            Contactez notre équipe pour obtenir davantage
            d'informations sur nos animaux et les démarches à suivre.
          </p>
          <a
            href="/#contact"
            className="mt-6 inline-flex rounded-full bg-[#f2d09e] px-8 py-3 font-bold text-[#302720] transition hover:bg-[#ffe6bd]"
          >
            Nous contacter
          </a>
        </div>

        <p className="mt-12 text-center text-sm text-[#806f5d]">
          <a href="/" className="underline hover:text-[#302720]">
            Retour à la page d'accueil
          </a>
        </p>
      </section>
    </main>
  );
}

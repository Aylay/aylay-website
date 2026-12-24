import { use } from "react";
import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { useTranslations } from "next-intl";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const f = await getTranslations({ locale, namespace: "footer" });
  return {
    title: `${f("privacy")} · Lucas Attali`,
    robots: { index: false, follow: true },
  };
}

export default function Confidentialite({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const f = useTranslations("footer");

  return (
    <section className="py-[clamp(56px,10vw,104px)] pt-[clamp(80px,12vw,140px)] wrap [&_h2]:font-display [&_h2]:font-semibold [&_h2]:text-[20px] [&_h2]:mt-8.5 [&_h2]:mb-3.5 [&_p]:text-muted [&_p]:max-w-[calc(64*var(--ch-sans))] [&_p]:mb-2">
      <div className="flex items-baseline gap-3.5 mb-11">
        <span className="font-mono text-[clamp(22px,3.4vw,34px)] text-coral-ink font-bold">§</span>
        <h1 className="font-display font-semibold text-[clamp(30px,5.2vw,52px)] tracking-[-0.02em] leading-none">{f("privacy")}</h1>
      </div>

      {locale === "fr" ? (
        <>
          <p>
            Ce site ne dépose aucun cookie de traçage et n’utilise aucun outil de mesure d’audience. Les seules données traitées sont celles que vous transmettez volontairement via le formulaire de contact.
          </p>
          <h2>Responsable de traitement</h2>
          <p>Lucas Attali, Roquebrune-sur-Argens (83), France.</p>
          <h2>Données collectées et finalité</h2>
          <p>
            Via le formulaire : prénom, nom, adresse email, objet et message. Ces données servent uniquement à traiter et à répondre à votre demande.
          </p>
          <h2>Base légale</h2>
          <p>Votre consentement, matérialisé par l’envoi du formulaire.</p>
          <h2>Destinataires et sous-traitant</h2>
          <p>
            Vos messages sont reçus par Lucas Attali. L’acheminement de l’email est assuré par Brevo (Sendinblue SAS), prestataire d’envoi. Aucun message n’est enregistré dans une base de données.
          </p>
          <h2>Durée de conservation</h2>
          <p>Le temps nécessaire au traitement de votre demande, puis suppression.</p>
          <h2>Vos droits</h2>
          <p>
            Vous disposez d’un droit d’accès, de rectification, d’effacement, d’opposition, de limitation et de portabilité. Pour les exercer, écrivez via le formulaire de contact. Vous pouvez aussi introduire une réclamation auprès de la CNIL (cnil.fr).
          </p>
        </>
      ) : (
        <>
          <p>
            This site sets no tracking cookies and uses no analytics. The only data processed is what you voluntarily submit through the contact form.
          </p>
          <h2>Data controller</h2>
          <p>Lucas Attali, Roquebrune-sur-Argens (83), France.</p>
          <h2>Data collected and purpose</h2>
          <p>
            Via the form: first name, last name, email address, subject and message. Used solely to handle and answer your request.
          </p>
          <h2>Legal basis</h2>
          <p>Your consent, given by submitting the form.</p>
          <h2>Recipients and processor</h2>
          <p>
            Your messages are received by Lucas Attali. Email delivery is handled by Brevo (Sendinblue SAS). No message is stored in any database.
          </p>
          <h2>Retention</h2>
          <p>For as long as needed to handle your request, then deleted.</p>
          <h2>Your rights</h2>
          <p>
            You have the right to access, rectify, erase, object to, restrict and port your data. To exercise them, write via the contact form. You may also lodge a complaint with the French authority, the CNIL (cnil.fr).
          </p>
        </>
      )}
    </section>
  );
}
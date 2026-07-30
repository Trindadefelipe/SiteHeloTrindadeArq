import Link from "next/link";
import Script from "next/script";

const STORAGE_KEY = "ht-cookie-consent";

export default function CookieBanner() {
  return (
    <>
      <div
        role="dialog"
        aria-label="Aviso de cookies"
        className="cookie-banner safe-cookie fixed inset-x-0 bottom-0 z-30"
      >
        <div className="max-w-3xl mx-auto bg-cafe text-algodao/90 shadow-lg rounded-sm px-5 py-4 flex flex-col sm:flex-row items-center gap-4">
          <p className="text-xs sm:text-sm leading-relaxed text-center sm:text-left">
            Usamos cookies para melhorar sua experiência de navegação. Ao continuar,
            você concorda com nossa{" "}
            <Link href="/privacidade" className="underline underline-offset-2 hover:text-algodao">
              Política de Privacidade
            </Link>
            .
          </p>
          <button
            id="cookie-consent-accept"
            type="button"
            className="min-h-11 w-full flex-none bg-algodao px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-cafe transition-colors hover:bg-algodao/90 sm:w-auto"
          >
            Aceitar
          </button>
        </div>
      </div>
      <Script id="cookie-consent-handler" strategy="afterInteractive">
        {`(() => {
          const button = document.getElementById("cookie-consent-accept");
          if (!button || button.dataset.bound === "1") return;
          button.dataset.bound = "1";
          button.addEventListener("click", () => {
            try { localStorage.setItem("${STORAGE_KEY}", "1"); } catch {}
            document.documentElement.dataset.cookieConsent = "accepted";
          });
        })();`}
      </Script>
    </>
  );
}

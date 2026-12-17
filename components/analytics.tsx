/**
 * Google Analytics, property "Maria Meads Art" (account kpgg). A weekly report is emailed from it.
 *
 * It only runs on the live site, and never on the soul portrait question pages: their links can
 * carry a customer's name and their answers are private. For the same reason the query string is
 * cut from the referrer, and "Outbound clicks" and "Form interactions" must stay off in the
 * property: WhatsApp links contain the whole message a visitor wrote.
 */
const MEASUREMENT_ID = "G-DJF5LLF0PC";

const SCRIPT = `
if (location.hostname === "mariameadsart.com" && !location.pathname.startsWith("/your-soul-portrait")) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag("js", new Date());
  gtag("config", "${MEASUREMENT_ID}", { page_referrer: document.referrer.split("?")[0] });
  addEventListener("load", function () {
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}";
    document.head.appendChild(s);
  });
}`;

export function Analytics() {
  return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />;
}

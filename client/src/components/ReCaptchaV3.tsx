import { useEffect } from "react";

const loadReCaptcha = (siteKey: string) => {
  if (document.getElementById("recaptcha-script")) return;
  const script = document.createElement("script");
  script.id = "recaptcha-script";
  script.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`;
  script.async = true;
  document.body.appendChild(script);
};

export default function ReCaptchaV3({ siteKey }: { siteKey: string }) {
  useEffect(() => {
    loadReCaptcha(siteKey);
  }, [siteKey]);
  return null;
}

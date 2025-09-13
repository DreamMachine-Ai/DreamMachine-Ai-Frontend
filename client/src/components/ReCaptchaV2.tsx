import { useEffect, useRef } from "react";

interface ReCaptchaV2Props {
  siteKey: string;
  onChange?: (token: string | null) => void;
}

const ReCaptchaV2 = ({ siteKey, onChange }: ReCaptchaV2Props) => {
  const recaptchaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Remove any previous widget
    if (recaptchaRef.current) recaptchaRef.current.innerHTML = "";
    // Load script if not present
    if (!document.getElementById("recaptcha-v2-script")) {
      const script = document.createElement("script");
      script.id = "recaptcha-v2-script";
      script.src = "https://www.google.com/recaptcha/api.js?onload=onloadCallback&render=explicit";
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);
    }
    // Render widget after script loads
    (window as any).onloadCallback = () => {
      if ((window as any).grecaptcha && recaptchaRef.current) {
        (window as any).grecaptcha.render(recaptchaRef.current, {
          sitekey: siteKey,
          callback: (token: string) => onChange?.(token),
          "expired-callback": () => onChange?.(null),
        });
      }
    };
    // If grecaptcha is already loaded
    if ((window as any).grecaptcha && recaptchaRef.current) {
      (window as any).grecaptcha.render(recaptchaRef.current, {
        sitekey: siteKey,
        callback: (token: string) => onChange?.(token),
        "expired-callback": () => onChange?.(null),
      });
    }
    // Cleanup
    return () => {
      if (recaptchaRef.current) recaptchaRef.current.innerHTML = "";
    };
  }, [siteKey, onChange]);

  return <div ref={recaptchaRef} className="my-4" />;
};

export default ReCaptchaV2;

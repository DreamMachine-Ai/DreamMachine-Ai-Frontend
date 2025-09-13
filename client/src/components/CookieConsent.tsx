import { useEffect, useState } from "react";
import Cookies from "js-cookie";

const CookieConsent = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = Cookies.get("cookie_consent");
    if (!consent) setVisible(true);
  }, []);



  const acceptCookies = () => {
    Cookies.set("cookie_consent", "true", { expires: 365 });
    setVisible(false);
  };

  const declineCookies = () => {
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-0 right-0 z-50 flex justify-center">
      <div className="bg-gray-900 text-white px-6 py-4 rounded shadow-lg flex items-center gap-4">
        <span>This website uses cookies to enhance the user experience.</span>
        <button
          onClick={acceptCookies}
          className="bg-accent text-accent-foreground px-4 py-2 rounded hover:bg-accent/80 transition"
        >
          Accept
        </button>
        <button
          onClick={declineCookies}
          className="bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-600 transition"
        >
          Decline
        </button>
      </div>
    </div>
  );
};

export default CookieConsent;

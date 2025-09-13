import { useEffect } from "react";

const TawkToWidget = () => {
  useEffect(() => {
    if (document.getElementById("tawkto-script")) return;
    const s1 = document.createElement("script");
    s1.id = "tawkto-script";
    s1.async = true;
    s1.src = "https://embed.tawk.to/68c2533793f9a019254ad8b7/1j4rha4j5";
    s1.charset = "UTF-8";
    s1.setAttribute("crossorigin", "*");
    document.body.appendChild(s1);
    return () => {
      s1.remove();
    };
  }, []);
  return null;
};

export default TawkToWidget;

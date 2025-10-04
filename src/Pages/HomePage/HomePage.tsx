import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import HomeExtended from "./HomeExtended/HomeExtended";
import CodeCollabSection from "./CodeCollabSection/CodeCollabSection";
import HeroSection from "./HeroSection/HeroSection";
import CardSection from "./CardSection/CardSection";

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const confirmToken = params.get("confirmToken");
    if (confirmToken) {
      fetch(`https://localhost:7243/api/auth/confirm?token=${confirmToken}`)
        .then((res) => (res.ok ? alert("Email confirmed!") : alert("Failed")))
        .finally(() => window.history.replaceState({}, "", "/home"));
    }
  }, [location]);

  return (
    <>
      <HeroSection />
      <CardSection />
      <HomeExtended />
      <CodeCollabSection />
    </>
  );
}

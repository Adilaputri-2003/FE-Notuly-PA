import type { Route } from "./+types/home";
import {LandingPage} from "../components/landing-page";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Notuly - AI-Powered Note Taking" },
    { name: "description", content: "Transform your thoughts into intelligent notes with AI-powered voice recording and smart insights" },
  ];
}

export default function Home() {
  return <LandingPage />;
}

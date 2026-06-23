// src/components/HtmlOverlay.tsx
import Prologue from "./sections/Prologue";
import Act1 from "./sections/Act1";
import ZipsarBento from "./sections/ZipsarBento";
import Finale from "./sections/Finale";

export default function HtmlOverlay() {
  return (
    <div className="w-full relative z-10">
      <Prologue />
      <Act1 />
      <ZipsarBento />
      <Finale />
    </div>
  );
}

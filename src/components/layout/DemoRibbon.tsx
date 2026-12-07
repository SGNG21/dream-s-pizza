/** Rappel discret que la maquette contient des données de démonstration. */
export function DemoRibbon() {
  return (
    <div className="pointer-events-none fixed bottom-24 left-3 z-30 hidden lg:bottom-4 lg:block">
      <span className="tag-demo bg-night/80 backdrop-blur">Maquette · données de démo</span>
    </div>
  );
}

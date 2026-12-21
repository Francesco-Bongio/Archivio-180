import React, { useState } from 'react';

const PLATES = [
  {
    src: '/src/assets/images/equipment_tungsten_darts_1797782121738.jpg',
    caption: 'Tavola 02 — Geometria dei fusti in tungsteno: calibro, anellatura radiale e zigrinatura knurled a confronto.',
    title: 'Ingegneria del tungsteno',
    text: 'Dal 80% al 95% di densità: la percentuale di tungsteno determina quanto sottile può essere un fusto a parità di peso, aumentando lo spazio utile nel triplo 20.',
    alt: 'Tre fusti di freccette in tungsteno accanto a un calibro in ottone su pietra chiara',
  },
  {
    src: '/src/assets/images/arena_walkout_stage_1797782123470.jpg',
    caption: 'Tavola 03 — La passerella verso l’oche: il momento del walkout unisce musica, pubblico e concentrazione.',
    title: 'Rito del walkout',
    text: 'Ogni canzone d’ingresso è parte integrante dell’identità del giocatore: da “Seven Nation Army” a “Mr. Brightside”, l’arena diventa protagonista prima della prima freccetta.',
    alt: 'Passerella del palco di un campionato di freccette illuminata da riflettori ambrati',
  },
  {
    src: '/src/assets/images/archive_flights_shafts_1797782123634.jpg',
    caption: 'Tavola 04 — Alette, asticelle e punte in acciaio: micro-variazioni che modificano drasticamente l’angolo di ingresso.',
    title: 'Alette, asticelle e punte',
    text: 'Alette piccole come le Vapor S di Phil Taylor stringono il raggruppamento; asticelle XL come quelle di Luke Humphries stabilizzano i fusti corti a siluro.',
    alt: 'Collezione ordinata di alette, asticelle e punte per freccette su carta d’archivio crema',
  },
];

export const EditorialInterlude: React.FC = () => {
  const [failed, setFailed] = useState<Record<number, boolean>>({});

  return (
    <section
      aria-label="Approfondimenti tecnici sull'equipaggiamento"
      className="border-t border-[#DDD8CE] bg-[#EFECE5]/50 py-14"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#57534C]">
              Quaderni Tecnici
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-medium text-[#171614]">
              Anatomia dell’assetto da torneo
            </h2>
          </div>
          <p className="text-sm text-[#57534C] max-w-[46ch]">
            Tre dettagli che distinguono ogni professionista: densità del fusto, rito d’ingresso sul palco e bilanciamento tra punta, asticella e aletta.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PLATES.map((plate, idx) => (
            <figure key={plate.title} className="bg-[#FFFFFF] border border-[#DDD8CE] flex flex-col">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#241E19]">
                {!failed[idx] ? (
                  <img
                    src={plate.src}
                    alt={plate.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setFailed((p) => ({ ...p, [idx]: true }))}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#154734] text-[#F8F6F1] font-display text-lg">
                    {plate.title}
                  </div>
                )}
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-display text-lg font-medium text-[#171614]">
                  {plate.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#57534C] flex-1">
                  {plate.text}
                </p>
                <figcaption className="mt-4 pt-3 border-t border-[#EFECE5] font-display italic text-xs text-[#6E6A61]">
                  {plate.caption}
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

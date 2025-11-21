# Retroinspirerat Whack a Mole-game

Ett retro-inspirerat Whack a mole-spel med medvetet stel åttiotalsdesign, som kontrasterar vulgär neonestetik.
Spelet är en övning i DOM-manipulation, eventhantering, modulär kod och tillgänglighet.

## Hur man spelar

Öppna index.html i en webbläsare, gärna med Live Server.
Spelet är fullt spelbart i de flesta moderna webbläsare, såsom Brave, Chrome och Firefox.

## Design och tekniska val

**Estetik:** Sidan är främst inspirerad av minimalistisk, vektor-baserad grafik, och saknar moderna inslag såsom exempelvis emojis. I stället ersätts "mullvaden" av en neonrosa fyrkant.
Trots sidans avskalade retro-design följer den dock god WCAG-standard, samt uppnår 100 % Accessibility i Lightouse.

**Tillgänglighet:**

- Samtliga rutor är `<button>`-element, och går att navigera med både mus samt tangentbord (Tab + Enter/Space).
- Aria-Live ger realtidsfeedback, såsom exempelvis "Träff!" och "Miss!"

**Modulär struktur:** Fullt modulär, import/export, event delegation på brädet, ingen global kod och dynamisk DOM-skapande.

**Övrigt:** Trots att omsorg har lagts på tillgänglighet är spelet inte anpassat för färgblindhet. Detta beror på att Form prioriterades framför Funktion: De bländande neonfärgerna passade helt enkelt bättre till retro-estetiken framför mörkare diton. På grund av detta blir det svårt, om inte omöjligt, att se vilka rutor som markeras om enbart gråtoner uppfattas.

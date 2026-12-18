<script setup>
import { wettbewerb } from '../data/wettbewerb.js'

// das erste Foto der Galerie (Team) kommt groß neben den Text,
// die anderen in die Fotoreihe darunter neben die Urkunde
const teamFoto = wettbewerb.galerie[0]
const weitereFotos = wettbewerb.galerie.slice(1)
</script>

<template>
  <section class="wettbewerb" aria-labelledby="wettbewerb-titel">
    <div class="container inhalt">
      <div>
        <h2 id="wettbewerb-titel">
          <span class="platz">{{ wettbewerb.platz }}</span> {{ wettbewerb.name }}
        </h2>
        <p class="wann-wo">{{ wettbewerb.datum }}, {{ wettbewerb.ort }}</p>
        <p v-for="absatz in wettbewerb.text" :key="absatz">{{ absatz }}</p>
      </div>

      <img :src="teamFoto.bild" :alt="teamFoto.alt" class="team-foto" width="1400" height="934" />
    </div>

    <!-- Fotoreihe: alle Fotos gleich hoch, nichts wird abgeschnitten -->
    <figure class="container fotoreihe">
      <div class="fotos">
        <img :src="wettbewerb.foto" :alt="wettbewerb.alt" class="hoch" width="900" height="1200" loading="lazy" />
        <img
          v-for="foto in weitereFotos"
          :key="foto.alt"
          :src="foto.bild"
          :alt="foto.alt"
          class="quer"
          width="1000"
          height="667"
          loading="lazy"
        />
      </div>
      <figcaption>{{ wettbewerb.fotoNachweis }}</figcaption>
    </figure>
  </section>
</template>

<style scoped>
.wettbewerb {
  padding-top: 88px;
  padding-bottom: 40px;
}

.inhalt {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 64px;
  align-items: center;
}

h2 {
  color: var(--dunkelblau);
  font-size: 2.1rem;
  font-weight: 800;
  margin: 0 0 12px;
}

/* der Platz steht groß in einer eigenen Zeile */
.platz {
  display: block;
  color: var(--blau);
  font-size: 3.8rem;
  line-height: 1.1;
}

p {
  margin: 0 0 16px;
}

.wann-wo {
  color: var(--text-hell);
  /* gleiche Linie wie unter dem Slogan */
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 3px solid var(--flaeche);
}

/* Teamfoto steht am Desktop links, im Code aber nach dem Text */
.team-foto {
  order: -1;
  display: block;
  width: 100%;
  height: auto;
  border-radius: 24px;
}

.fotoreihe {
  margin-top: 40px;
  margin-bottom: 0;
}

/* Trick für gleiche Höhe: die Breite wird im Verhältnis zum Seitenverhältnis
   verteilt (hochformat 3:4 = 0,75, querformat 3:2 = 1,5, also 1 zu 2) */
.fotos {
  display: flex;
  gap: 16px;
}

.fotos img {
  display: block;
  min-width: 0;
  height: auto;
  border-radius: 18px;
}

.hoch {
  flex: 1;
}

.quer {
  flex: 2;
}

figcaption {
  margin-top: 8px;
  color: var(--text-hell);
  font-size: 0.85rem;
}

/* Tablet und Handy: Text oben, Teamfoto darunter */
@media (max-width: 800px) {
  .wettbewerb {
    padding-top: 56px;
    padding-bottom: 16px;
  }

  .inhalt {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  h2 {
    font-size: 1.7rem;
  }

  .platz {
    font-size: 3rem;
  }

  .team-foto {
    order: 0;
    border-radius: 18px;
  }

  .fotoreihe {
    margin-top: 16px;
  }
}

/* Handy */
@media (max-width: 600px) {
  /* Urkunde links, die zwei Querformat-Fotos rechts übereinander.
     Die Breiten sind so gewählt, dass beide Seiten bei 12px Abstand gleich hoch sind */
  .fotos {
    display: grid;
    grid-template-columns: calc(50% - 1.5px) calc(50% - 10.5px);
    gap: 12px;
  }

  .fotos img {
    width: 100%;
    border-radius: 14px;
  }

  .hoch {
    grid-row: span 2;
  }
}
</style>

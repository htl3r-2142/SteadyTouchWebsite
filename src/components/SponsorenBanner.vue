<script setup>
import { sponsoren } from '../data/sponsoren.js'
</script>

<template>
  <section class="banner" aria-labelledby="banner-titel">
    <div class="container kopf">
      <h2 id="banner-titel">Unsere Sponsoren</h2>

      <RouterLink to="/sponsoren" class="alle">
        Alle ansehen
        <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20">
          <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.5" />
        </svg>
      </RouterLink>
    </div>

    <!-- aria-hidden: Screenreader überspringen das Laufband, alle Sponsoren stehen auf der Sponsorenseite.
         Die Logos sind keine Links, weil man etwas Bewegtes mit zittriger Hand schlecht trifft -->
    <div class="streifen" aria-hidden="true">
      <div class="laufband">
        <!-- Liste ist 2x da, damit beim Durchlaufen keine Lücke entsteht -->
        <ul v-for="nummer in 2" :key="nummer" class="logos">
          <li v-for="sponsor in sponsoren" :key="sponsor.id">
            <img :src="sponsor.logoFrei || sponsor.logo" alt="" />
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.banner {
  padding-top: 56px;
}

.kopf {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px 24px;
  margin-bottom: 28px;
}

h2 {
  color: var(--blau);
  font-size: 2.1rem;
  font-weight: 800;
  margin: 0;
}

/* mind. 44px hoch, damit man den Link gut trifft */
.alle {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  color: var(--blau);
  font-weight: 700;
  text-decoration: none;
}

.alle:hover {
  text-decoration: underline;
  text-underline-offset: 6px;
}

/* hellblauer Streifen über die ganze Breite, nur hinter den Logos */
.streifen {
  background-color: var(--flaeche);
  padding: 32px 0;
}

/* Logos werden links und rechts ausgeblendet, der Streifen dahinter nicht */
.laufband {
  display: flex;
  overflow: hidden;
  -webkit-mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
  mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
}

/* min-width: 100%, damit eine Liste auch auf großen Bildschirmen die ganze Breite füllt */
.logos {
  display: flex;
  flex-shrink: 0;
  justify-content: space-around;
  min-width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
  animation: durchlaufen 40s linear infinite;
}

/* jede Liste wandert um ihre eigene Breite nach links, dann geht es von vorne los */
@keyframes durchlaufen {
  to {
    transform: translateX(-100%);
  }
}

/* bleibt stehen, wenn man mit der Maus darüberfährt */
.laufband:hover .logos {
  animation-play-state: paused;
}

.logos li {
  flex-shrink: 0;
  padding: 0 36px;
}

/* jedes Logo bekommt gleich viel Platz und wird ganz angezeigt */
.logos img {
  display: block;
  width: 180px;
  height: 72px;
  object-fit: contain;
}

/* Handy */
@media (max-width: 600px) {
  .banner {
    padding-top: 40px;
  }

  .streifen {
    padding: 24px 0;
  }

  .kopf {
    margin-bottom: 20px;
  }

  h2 {
    font-size: 1.7rem;
  }

  .logos li {
    padding: 0 20px;
  }

  .logos img {
    width: 140px;
    height: 58px;
  }
}

/* Wer im System Animationen ausgeschaltet hat, sieht alle Logos stehend.
   (die Animation selbst wird schon in style.css abgeschaltet) */
@media (prefers-reduced-motion: reduce) {
  .logos + .logos {
    display: none;
  }

  .laufband {
    -webkit-mask-image: none;
    mask-image: none;
  }

  .logos {
    flex-shrink: 1;
    flex-wrap: wrap;
    justify-content: center;
    row-gap: 16px;
    /* so passen genau 3 Logos in eine Reihe */
    min-width: 0;
    max-width: 760px;
    margin: 0 auto;
  }
}
</style>

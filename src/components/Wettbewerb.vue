<script setup>
import { wettbewerb } from '../data/wettbewerb.js'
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

      <img :src="wettbewerb.foto" :alt="wettbewerb.alt" class="foto" width="900" height="1200" loading="lazy" />
    </div>
  </section>
</template>

<style scoped>
.wettbewerb {
  padding-top: 88px;
  padding-bottom: 40px;
}

.inhalt {
  display: grid;
  grid-template-columns: 2fr 3fr;
  gap: 72px;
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

/* Foto steht am Desktop links, im Code aber nach dem Text */
.foto {
  order: -1;
  width: 100%;
  height: auto;
  border-radius: 24px;
}

/* Tablet und Handy: Text oben, Foto darunter */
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

  .foto {
    order: 0;
    max-width: 400px;
    justify-self: center;
    border-radius: 18px;
  }
}
</style>

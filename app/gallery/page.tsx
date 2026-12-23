import type { Metadata } from "next";
import Image from "next/image";
import PageShell from "@/components/PageShell";
import styles from "./gallery.module.css";

export const metadata: Metadata = {
  title: "Gallery | Levincia",
  description: "Explore Levincia's custom gear, monster models and upcoming raid development previews.",
};

const previews = [
  {
    file: "armory-refit.webp",
    title: "Armory Refit",
    kind: "Model renders",
    description: "Updated armor proportions for male and female characters, alongside the Astral Longsword, Rift Warhammer and Stormglass Staff.",
    alt: "Armory refit render showing male and female armor variants and three custom weapons.",
    width: 1600,
    height: 1000,
  },
  {
    file: "npc-overhaul.webp",
    title: "Monster & Boss Overhaul",
    kind: "Model renders",
    description: "A look at the revised sizes and silhouettes of nine custom creatures and bosses.",
    alt: "Nine resized creature and boss models, from Gloomwing to Oryx.",
    width: 1600,
    height: 1600,
  },
  {
    file: "meridian-dungeon.webp",
    title: "Shattered Meridian",
    kind: "Environment concept",
    description: "Crystal-lit raid chambers connected by bridges above a mysterious underground abyss.",
    alt: "Overhead concept artwork of a purple and teal crystal dungeon with interconnected raid arenas.",
    width: 1536,
    height: 1024,
  },
  {
    file: "meridian-bosses.webp",
    title: "Shattered Meridian Bosses",
    kind: "Model renders",
    description: "Meet Varrik the Crystal Warden, Ilyra the Riftweaver and Oryx the Meridian Devourer.",
    alt: "Three original boss model previews: Varrik, Ilyra and Oryx.",
    width: 1500,
    height: 740,
  },
  {
    file: "meridian-rooms.webp",
    title: "Raid Encounters",
    kind: "Encounter concepts",
    description: "Concepts for three boss arenas and a golden reward chamber.",
    alt: "Four concept images showing three magical boss arenas and a treasure chamber.",
    width: 1536,
    height: 1024,
  },
  {
    file: "hollowcrypt-stormcourt.webp",
    title: "Hollowcrypt & Stormcourt",
    kind: "Layouts & model renders",
    description: "Dungeon and world boss arena layout previews, with four custom creature models and aura effects.",
    alt: "Hollowcrypt and Stormcourt arena diagrams, creature models and aura previews.",
    width: 1550,
    height: 1510,
  },
  {
    file: "astral-collection.webp",
    title: "Astral Collection",
    kind: "Model renders",
    description: "The Astral Vanguard, Everdeep Ravager and Rift Colossus, plus companion pets, accessories and aura effects.",
    alt: "Astral Collection render sheet with custom armor, creatures, pets, accessories and auras.",
    width: 1678,
    height: 1090,
  },
  {
    file: "armor-weapon-concepts.webp",
    title: "Custom Armor & Void Scythe",
    kind: "Gear concepts",
    description: "Design concepts for Frostborn, Bloodforged, Storm and Infernal armor and the Void Scythe.",
    alt: "Fantasy armor design concepts in four color schemes beside a purple Void Scythe.",
    width: 1536,
    height: 1024,
  },
] as const;

export default function Page() {
  return (
    <PageShell title="Gallery" subtitle="A first look at Levincia's custom monsters, armor, weapons and upcoming adventures.">
      <div className={styles.intro}>
        <div>
          <h2>Development previews</h2>
          <p>Concept artwork and model renders from recent updates. These are not live gameplay screenshots; content is subject to testing and change.</p>
        </div>
        <p className={styles.hint}>Select an image to view it full size.</p>
      </div>
      <div className={styles.grid}>
        {previews.map((preview, index) => {
          const src = `/images/gallery/${preview.file}`;
          return (
            <figure className={styles.card} key={preview.file}>
              <a
                className={styles.art}
                href={src}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${preview.title} full size (opens in a new tab)`}
              >
                <Image
                  src={src}
                  width={preview.width}
                  height={preview.height}
                  alt={preview.alt}
                  loading={index < 2 ? "eager" : "lazy"}
                  className={styles.image}
                />
                <span className={styles.view} aria-hidden="true">View full size ↗</span>
              </a>
              <figcaption className={styles.caption}>
                <p className={styles.kind}>{preview.kind}</p>
                <h3>{preview.title}</h3>
                <p>{preview.description}</p>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </PageShell>
  );
}

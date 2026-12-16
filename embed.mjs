// Paths inside the unzipped library. Serve these folders from your own origin.
export function snippet({ id, name, groups }, format = "html") {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) throw new Error("Invalid exercise ID");
  if (!["html", "react"].includes(format)) throw new Error("Unknown format");
  const react = format === "react";
  const alt = `${name}. Highlighted muscles: ${groups.join(", ")}.`
    .replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  return `<figure>
  <picture>
    <source media="(prefers-reduced-motion: reduce)"
            ${react ? "srcSet" : "srcset"}="/720-png/${id}.png" />
    <img src="/720-webp/${id}.webp"
         width="240" height="240"
         alt="${alt}" />
  </picture>
  <figcaption>
    Muscles: human-muscle-rig © 2026 Robin Neubauer (CC BY 4.0),
    adapted from BodyParts3D © The Database Center for Life Science
    (CC BY 4.0). Modified: baked onto our own body, animated and rendered.
  </figcaption>
</figure>`;
}

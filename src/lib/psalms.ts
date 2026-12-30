/* King James Version, like every verse on the site.
   `share` is the finished picture people send on: the photo with the psalm set on it. */
export type Psalm = { id: string; title: string; psalm: string; src: string; share: string };

export const PSALMS: Psalm[] = [
  { id: "hillside", title: "Psalm 23:1", psalm: "The Lord is my shepherd; I shall not want.", src: "/images/psalms/hillside.jpg", share: "/images/psalms/share/hillside.jpg" },
  { id: "shore", title: "Psalm 46:10", psalm: "Be still, and know that I am God.", src: "/images/psalms/shore.jpg", share: "/images/psalms/share/shore.jpg" },
  { id: "steps", title: "Psalm 37:23", psalm: "The steps of a good man are ordered by the Lord.", src: "/images/psalms/steps.jpg", share: "/images/psalms/share/steps.jpg" },
  { id: "wall", title: "Psalm 27:14", psalm: "Wait on the Lord: be of good courage.", src: "/images/psalms/stone-wall.jpg", share: "/images/psalms/share/wall.jpg" },
  { id: "path", title: "Psalm 119:105", psalm: "Thy word is a lamp unto my feet, and a light unto my path.", src: "/images/psalms/lit-path.jpg", share: "/images/psalms/share/path.jpg" },
];

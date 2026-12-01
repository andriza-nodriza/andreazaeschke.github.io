/* ============================================================
   SITE SETTINGS: name, menu, links. Edit this once, and it
   updates on every page.
   ============================================================ */
window.SITE = {
  name: "Andrea Zäschke",
  email: "andrea.zaeschke@gmail.com",

  // The top menu. "href" must match a real .html file in this folder.
  nav: [
    { label: "About",      href: "about.html" },
    {
      label: "Projects",
      children: [
        { label: "University projects", href: "university.html" },
        { label: "Personal projects",  href: "projects.html" }
      ]
    },
    { label: "Interests",  href: "interests.html" },
    { label: "Notes",      href: "notes.html" }
  ],

  // Shown in the footer. Add or remove as you like.
  links: [
    { label: "GitHub",   url: "https://github.com/your-username" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/andrea-z%C3%A4schke/" }
  ]
};

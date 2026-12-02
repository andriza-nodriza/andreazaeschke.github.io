/* ============================================================
   CONTENT: most site text and images live here.
   Project entries live in projects/personal/ and projects/university/; run
   "node scripts/build-projects.js" after changing them.

   HOW TO WRITE LONG TEXT
   Wrap it in backticks ( ` ) and write it like normal text.
   You can use a few simple formatting tricks:

     **bold**   *italic*   [link text](https://example.com)
     ## A heading
     - a bullet point
     ![description of image](images/my-photo.jpg)

   Leave a blank line between paragraphs.

   HOW TO ADD IMAGES
   1. Put the image file in the "images" folder.
   2. Refer to it as "images/file-name.jpg".
   ============================================================ */

window.CONTENT = {

  /* ---------- HOME ---------- */
  home: {
    intro: `Currently a 5th semester DDIT student BSc at the IT-University of Copenhagen.`
  },

  /* ---------- ABOUT ---------- */
  about: {
    education: { src: "images/education.svg", darkSrc: "images/education_dark.svg", alt: "Education" },
    heartHead: { src: "images/heart_head.svg", darkSrc: "images/heart_head_dark.svg", alt: "Heart and head illustration" },
    fullAbout: { src: "images/full_about.svg", darkSrc: "images/full_about_dark.svg", alt: "About information" }
  },

  /* ---------- INTERESTS ---------- */
  interests: [
    {
      title: "Music production",
      text: "I have my own little improvised home studio where I produce snippets of music. ",
      image: "images/music_setup.svg",
      imageAlt: ""
    },
    {
      title: "Bouldering",
      text: "I have found myself enjoying climbing fake plastic walls hahah. It's a great problem-solving activity that often helps me clear my mind :))",
      image: "images/bouldering.svg",
      imageAlt: "Image of woman bouldering"
    },
    {
      title: "Board games",
      text: "And another.",
      image: ""
    }
  ],

  /* ---------- NOTES (a simple blog) ----------
     To publish a new post, copy one block and paste it at the TOP.
     "id" must be unique, with no spaces (it becomes part of the link). */
  posts: [
    {
      id: "hello-world",
      title: "Hello, world",
      date: "2026-11-23",
      summary: "First post: why I made this site.",
      body: `
This is the first note on my new site.

You can write **long posts** here, add [links](https://example.com),
and include images:

![Describe the image](images/placeholder-1.svg)

## A heading

- bullet one
- bullet two
`
    }
  ]
};

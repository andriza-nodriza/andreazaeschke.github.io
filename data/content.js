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
    photo: "images/andrea.svg",
    photoAlt: "Portrait of me",
    body: `
Hi, I'm Andrea. I'm on my 5th semester of the DDIT program at the IT-University of Copenhagen.

## What I'm doing now

- Finishing my third year
- Building my own website with all my projects and interests in my free time
- Learning more about JavaScript, web development...

## A bit more

Write as much as you like here. A paragraph about how you got started, what
you care about, what you're looking for (an internship, collaborators, a job).
`
  },

  /* ---------- INTERESTS ---------- */
  interests: [
    {
      title: "Music production",
      text: "I have my own little improvised home studio where I produce snippets of music. ",
      image: "images/placeholder-4.svg",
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

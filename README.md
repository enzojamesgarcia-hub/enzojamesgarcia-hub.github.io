# Repository-School

## Adding media to projects

Edit the matching project in `site-data.js`. Put uploaded files in the repository (for example, under `Assets/Images/home/boxcar/`) and use a case-sensitive, repository-relative path. Keep commas between array entries and fields.

### Image

Set `image` for the project's main image. Add images to `gallery` to show them in its gallery:

```js
image: "Assets/Images/home/boxcar/flight-test.jpg",
gallery: [
  "Assets/Images/home/boxcar/flight-test.jpg",
  "Assets/Images/home/boxcar/wing-detail.jpeg"
]
```

### Video

Set `video` for the main video on the project detail page. Or add a video file path to `gallery` to make it available in the gallery lightbox:

```js
video: "Assets/Images/home/boxcar/flight-test.mp4",
gallery: [
  "Assets/Images/home/boxcar/flight-test.jpg",
  "Assets/Images/home/boxcar/flight-test.mp4"
]
```

Use a direct video file (`.mp4`, `.webm`, `.ogg`, or `.mov`), not a YouTube or Vimeo page URL. Gallery tiles are currently image-based, so a video tile may not have a useful thumbnail; clicking it opens the video with controls.

### Captions

For any project media field, use an object with `src` and `caption` instead of a plain path string:

```js
image: {
  src: "Assets/Images/home/boxcar/first-flight.jpg",
  caption: "The first successful flight test."
},
video: {
  src: "Assets/Images/home/boxcar/flight-test.mp4",
  caption: "The Boxcar carrying its camera payload."
},
pdf: {
  src: "Assets/pdfs/boxcar-design-report.pdf",
  caption: "Design report for the Boxcar."
},
link: {
  src: "https://example.com/flight-data",
  caption: "Flight data and test results."
},
gallery: [
  {
    src: "Assets/Images/home/boxcar/wing-detail.jpeg",
    caption: "The first successful flight test."
  },
  {
    src: "Assets/Images/home/boxcar/flight-test.mp4",
    caption: "The Boxcar carrying its camera payload."
  }
]
```

Captions display below main images/videos, below PDF and external-link buttons, and below gallery tiles and their lightbox media. Existing string paths and URLs remain supported without captions; convert any field to the `{ src, caption }` form to add one.

### PDF

Set `pdf` to a repository path or direct URL. The project detail page will show an **Open PDF** button:

```js
pdf: "Assets/Images/home/boxcar/design-report.pdf",
```

### Other files or external media

Use `link` for a webpage or other file you want visitors to open in a new tab. It appears as an **Open external link** button:

```js
link: "Assets/Images/home/boxcar/flight-data.csv",
```

The gallery viewer supports images and direct video files; PDFs and other file types belong in `pdf` or `link`, not `gallery`.

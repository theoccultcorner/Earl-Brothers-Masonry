export const site = {
  name: "Earl Brothers Masonry",
  origin: "https://earlbrothersmasonry.com",
  phone: "(805) 863-7747",
  phoneHref: "tel:+18058637747",
  email: "earlbrothersmasonry@gmail.com",
  instagram: "https://www.instagram.com/earlbrothersmasonry",
  areas: [
    { "@type": "City", name: "Santa Maria", containedInPlace: { "@type": "State", name: "California" } },
    { "@type": "Place", name: "California Central Coast" }
  ]
};
export const estimateHref = "mailto:" + site.email + "?subject=Masonry%20estimate%20request&body=Project%20location%3A%0AWhat%20I%E2%80%99d%20like%20built%3A%0AApproximate%20dimensions%3A%0APreferred%20timeline%3A%0ABest%20number%20to%20reach%20me%3A%0A";
export const organization = {
  "@type": "Organization",
  "@id": site.origin + "/#business",
  name: site.name,
  url: site.origin + "/",
  logo: site.origin + "/mark.svg",
  telephone: "+1-805-863-7747",
  email: site.email,
  sameAs: [site.instagram],
  areaServed: site.areas
};
export const services = [
  {
    number: "01", slug: "brick-and-stone-masonry-santa-maria",
    title: "Brick & stonework", heading: "Brick and stone masonry in Santa Maria, CA",
    summary: "Brick, stone veneer, chimneys and architectural details that suit the character of your property.",
    description: "Explore brickwork, stone veneer, chimney details and architectural masonry by Earl Brothers Masonry in Santa Maria and California's Central Coast. Request an estimate.",
    intro: "Brick and stone can give an exterior a distinctive finish, add texture around an entry or bring definition to a chimney. Earl Brothers Masonry works with property owners across Santa Maria and California's Central Coast to plan masonry that fits the existing architecture and intended use.",
    photo: { number: 4, title: "Stone veneer exterior", alt: "Stone veneer wrapping the lower story of a home", width: 960, height: 720 },
    details: [
      ["Brickwork and architectural details", "Brick can be used at entrances, along walls and in visible architectural features. Share the area you want built, the finish you want and whether the masonry should match an existing surface."],
      ["Stone veneer and exterior finishes", "Stone veneer can change the appearance of a facade, porch, garage surround or chimney. Photos of the existing surface and examples of the look you like help the crew discuss the scope and materials."],
      ["Planning a masonry estimate", "Send the project location, approximate measurements and photos of the work area. Tell us whether you have chosen materials or are still exploring options. Ask about a free brickwork estimate."]
    ],
    gallery: [
      {number:2,title:"Stone chimney",alt:"Stacked stone chimney against a blue-gray house",width:960,height:960},
      {number:3,title:"Stone facade detail",alt:"Stone veneer around a window beneath a gable",width:960,height:960},
      {number:11,title:"Garage stonework",alt:"Stone trim framing a wood garage door",width:960,height:720}
    ]
  },
  {
    number: "02", slug: "block-and-retaining-walls-santa-maria",
    title: "Block & retaining walls", heading: "Block and retaining walls in Santa Maria, CA",
    summary: "Block walls, retaining walls and masonry stairs for outdoor spaces with changes in grade.",
    description: "Planning a block wall, retaining wall or masonry stairs in Santa Maria? View real project photos and contact Earl Brothers Masonry for an estimate.",
    intro: "A masonry wall can define an outdoor area, create a usable transition on a sloping property or complement existing steps and paths. Earl Brothers Masonry discusses the location, intended purpose, materials and project scope with Santa Maria and Central Coast property owners.",
    photo: {number:5,title:"Retaining walls & stairs",alt:"Curved block retaining walls alongside masonry stairs",width:960,height:960},
    details: [
      ["Block walls", "Block masonry can provide a tidy, durable boundary or define an outdoor space. Tell us the approximate length, height, intended use and whether there is existing masonry to match."],
      ["Retaining walls on sloped properties", "The site conditions, soil, drainage and height matter when planning a retaining wall. Depending on the project, local permitting or professional engineering may be required. Share photos and grade changes so the appropriate requirements can be discussed before work is planned."],
      ["Masonry stairs and grade transitions", "Stairs and retaining walls often work together to connect outdoor levels. Include the number of steps or the approximate elevation difference, access conditions and how you want people to move through the space."]
    ],
    gallery: [
      {number:6,title:"Block retaining wall",alt:"Stepped block retaining wall along a sloping yard",width:960,height:960},
      {number:10,title:"Retaining wall build",alt:"Long retaining wall under construction around a raised yard",width:960,height:720},
      {number:7,title:"Block construction",alt:"Block walls under construction beneath wood framing",width:799,height:688}
    ]
  },
  {
    number: "03", slug: "outdoor-masonry-santa-maria",
    title: "Outdoor masonry", heading: "Outdoor masonry in Santa Maria, CA",
    summary: "Brick paving, stone fire pits, outdoor fireplaces and built-in barbecues.",
    description: "Explore outdoor fireplaces, stone fire pits, brick paving and built-in barbecues by Earl Brothers Masonry in Santa Maria and California's Central Coast.",
    intro: "A well-planned outdoor masonry feature makes a yard or patio more usable. From a fire feature to brick paving or a built-in barbecue, Earl Brothers Masonry works with Santa Maria and Central Coast property owners to discuss the layout, materials, access and intended use.",
    photo: {number:9,title:"Outdoor fireplace",alt:"Stucco fireplace with a chimney and raised hearth",width:720,height:960},
    details: [
      ["Outdoor fireplaces and fire pits", "Plan your fire feature around the space available, seating and how you intend to use it. Local fire restrictions, clearances and any utility work need to be considered before a project starts."],
      ["Brick paving and outdoor areas", "Brick paving can define a walkway or seating area and complement other masonry. Share the approximate dimensions, photos of the existing ground, access to the work area and preferred finish."],
      ["Built-in barbecues", "A built-in masonry barbecue can become a focal point for outdoor gatherings. Tell us what equipment and surfaces you have in mind and whether additional trades may need to be involved."]
    ],
    gallery: [
      {number:8,title:"Brick paving",alt:"Red brick paving laid across an outdoor area",width:720,height:960},
      {number:9,title:"Outdoor fireplace",alt:"Stucco fireplace with a chimney and raised hearth",width:720,height:960}
    ]
  }
];

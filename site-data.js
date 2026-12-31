const FALLBACK_CONTENT = {
  profile: {
    name: "Enzo Garcia",
    intro: "Hi, I'm a student at Belen Jesuit Preparatory School and an aspiring engineer with an interest in all things aerospace-related."
  },
  about: {
    blurb: "My name is Enzo Garcia, I am a student at Belen Jesuit Preparatory School with a strong interest in aerospace and mechanical engineering. My interest in engineering comes from a desire to understand how things work and use that understanding to create something of my own. "+
           "To create from creation, to understand creation. This idea reflects what draws me to engineering: the opportunity to study the systems and designs that already exist, understand the principles behind them, and use that knowledge to build something new. For me, engineering is not just about knowing how something works, but about applying that knowledge to bring an idea to life. "+
           "Through robotics, CAD, 3D printing, and aerospace projects, I've developed hands-on experience turning ideas into functional designs. As a co-founder of my school's Aerospace Club, I've helped design, build, and test rockets and model aircraft while collaborating with other students to bring projects to life. These experiences have allowed me to explore the full design process, from developing an initial concept and creating models to fabricating components, assembling systems, and learning from testing. "+
           "I'm particularly interested in the engineering behind aerospace vehicles: how they're designed, how their components work together, and how theoretical ideas translate into real-world performance. I enjoy tackling technical challenges, refining designs, and finding practical solutions when something doesn't work as expected. As I continue developing my technical skills and taking on new projects, I hope to deepen my understanding of aerospace engineering and eventually contribute to the design and development of vehicles and systems that push the boundaries of exploration. ",
    skills: [
      "CAD & DESIGN: Autodesk Fusion, 3D modeling for mechanical, aerospace, and part assemblies. Design for 3D printing, laser cutting, and other manufacturing workflows.",
      "PROTOTYPING & MANUFACTURING: FDM 3D printing, prototype fabrication, component assembly, material selection, design iteration, troubleshooting, and basic manufacturing workflows.",
      "AEROSPACE & FLIGHT PROJECTS: Model rocketry, rocket assembly and testing, basic aerodynamics, wing and fuselage construction, and flight testing and performance evaluation.",
      "ROBOTICS & ENGINEERING: FTC/FRC robotics, robot component design, mechanical integration, assembly and testing, collaborative engineering, and design troubleshooting.",
      "PROGRAMMING & TECHNICAL TOOLS: Fluency in JavaScript, CSS, HTML, and other programming languages. Technical problem-solving, basic electronics, engineering software, and data collection and analysis."
    ]
  },
  projects: [
    {
      id: "Attending Artemis II",
      title: "Attending Artemis II",
      summary: "I recently got to attend the launch of the ARTEMIS II mission on the SLS rocket. A once in a lifetime experience, I still remember the ground trembling. ",
      details: "Attending the Artemis II launch and how it gave me a new perspective, literally. Note: All pictures were taken by me or affiliates of the Belen Aerospace club. ",
      longDescription: "It all started in the early stages of junior year. The newly formed Belen Aerospace Club had a competition to compete in, it had its workspace, it had a monthly launch schedule, but it was missing something... "+
      "We knew from very early on that we wanted the club to stand out from the rest. Many of our members (including me) came from the Belen Robotics club, and we knew that the club would likely die out if we didn’t distinguish it through something. After all, Robotics had its own competition already, which would likely take our members’ time. We wanted to show how the field of Aerospace is much more than the same mechanical/electrical focus of robotics. "+
      "I especially took note of this, and began coordinating a project with a few other clubmates. I knew from watching SpaceX streams how thrilling watching a launch in real time could be. I suggested we watch videos and/or streams of launches during club meetings, or even while working on our projects. However, it didn’t take me long to realize a much larger ambition, something that would set a club tradition for far into the future. Before I could finish presenting the idea to the rest of the club, I casually mentioned how we could possibly even see a real launch. Much to my surprise, this idea suddenly became central. "+
      "We quickly coordinated a project to find launches we could attend that year. At first, I was quick to suggest attending a routine Starlink launch out of the Cape, which at this point was happening almost every day. However, scheduling quickly became an issue. SpaceX launches happened so fast it was hard to pinpoint dates or times for us to meet. We knew the day-long drive would need a much larger and more important launch to justify the time. "+
      "We knew of Artemis II and a couple of other launches scheduled for that year. At first, Artemis II’s date didn’t work for the group: other activities, projects, or tests were scheduled precisely on its launch date. Many of the other launches for the next months also conflicted with schedules or were changing too often. However, this would prove fortunate for us, as by spring of that year, we had been given a second chance at the Artemis II launch. It had been delayed twice, and its new schedule had perfectly aligned with the club’s, with April 1st being the launch date. "+
      "With this fortunate turn of events, combined with a progression in our launch tracking abilities, we were able to plan out the trip. This was amazing to us: our struggle to even find a launch had been met with the most important of the whole year. For context, Artemis II was set to be the first crewed flight to the Moon by NASA in 50 years! "+
      "We left early that April 1st morning, and, untrue to the holiday, the launch would not prank us that afternoon. As we arrived, we began to set up viewing equipment like telescopes and cameras. To our surprise, many people began to approach and ask to see through our equipment. One group had come from as far as India and told us their story, traveling all the way to America just to watch this launch. It was great meeting so many people and getting to share in our passion for the space frontier. "+
      "While I had never gotten to see a rocket in person before, I think meeting all those people who shared that common interest with us was the most important new perspective I gained. ",
      tags: ["ROCKETRY", "EVENT", "INSPIRATION"],
      image: "Assets/Images/home/artemis-ii-1.jpg",
      video: "",
      pdf: "",
      link: "",
      highlights: [
        "Inspirational Experience",
        "SLS Rocket",
        "New Perspectives"
      ],
      gallery: [
        "Assets/Images/home/artemis-ii-1.jpg",
        {
          src: "Assets/Images/home/Me.jpg",
          caption: "Me. lol."
        },
        "Assets/Images/home/artemis-ii-2.jpg",
        "Assets/Images/home/artemis-ii-4.jpg",
        "Assets/Images/home/artemis-ii-6.jpg",
        "Assets/Images/home/artemis-ii-3.jpg"
      ]
    },
    {
      id: "BOXCAR'",
      title: "The 'Boxcar'(IN DEVELOPMENT)",
      summary: "The 'Boxcar' is a multipurpose testbed aircraft for future projects and various payloads. Its first associated project will be a series of mounted cameras to locate and anaylze landed rockets.",
      details: "Innovating, Designing, and Developing my first fixed wing aircraft project.",
      longDescription: "The idea for this project initially came from another, my first model rocket: Big Bertha. We frequently bring our other rockets to launch days so that if one fails, we can still watch our previous ones fly for fun. During our routine launches, we loved to launch our first rocket, Big Bertha. " +
      "This time, however, we wanted to try the most powerful motor the design was meant to handle, a C6-5. That launch, Big Bertha soared higher than ever. We watched as her chute deployed and she began to descend, but she quickly drifted away from us, carried by the wind. She was heading toward a treeline that we knew opened into a field of bushes and trees. We started to chase her, eventually sprinting toward where we last spotted her. One of our members stopped and watched as she sank below the treeline. "+
      "We must have spent the rest of that day searching for her, with no luck. We never saw her again. "+
      "Later, as I reflected on our loss, I thought of ways to prevent this problem on our future, much larger projects. I knew we’d need a way to find our rockets quickly and effectively. The answer quickly became evident: we needed a drone. An aerial platform could give us a view of the surrounding terrain that we could never get from the ground, helping us locate our rockets and determine where they had landed. "+
      "But as we began considering how to make this idea a reality, I saw an opportunity to do more than simply build a flying camera. I wanted something that could serve as a foundation for future projects: a reliable, reusable aircraft capable of carrying different payloads and supporting a variety of experiments. Rather than build a drone dedicated solely to rocket recovery, we decided to design a multipurpose RC aircraft that could adapt to whatever challenges we pursued next. Its first mission would be to help us find our rockets, but its potential applications would extend far beyond the launch field. "+
      "<p><strong>Early Design and Criteria:</strong></p>"+
      "<p>Starting this project, I knew I wanted this vehicle to be an easily usable, repairable, and flyable aircraft, so I focused primarily on simplicity, modularity, and practicality. I began the design around its thrust, since I knew the motors would be the basis for much of the rest of the design. Thrust-to-weight ratio determines everything. I knew I would need a lot of thrust to carry the payload I wanted, and overall the more I could carry the better. 5 pounds would be nice, but realisitically anything over 1 lb would be acceptable this early on. I also knew stability would be critical, so that even while carrying a payload the plane would fly reasonably steadily and be easy to use for projects. Because of this, I chose two motors, which allow thrust vector control (increasing the thrust of one motor to steer). I also figured that as I optimized the design, dual motors would allow more complex configurations. Thrust vector control has drawbacks, particularly that it requires a flight controller to be effective. That isn’t much of a drawback, though, since I am happy to learn about electronics, and doing so is a particular goal of this project. Along with this conclusion, I saw the benefit of having two motors separate from the fuselage and expanded on it into a design similar to the famed P-38 or the C-119 “Flying Boxcar,” which I can neither confirm nor deny influenced the name of this project. I chose the twin-boom, twin-motor setup for its modularity, which I would take full advantage of using pultruded carbon-fiber spars. Carbon fiber is strong and lightweight, so the booms and tail can be an assembly of spars with simple foam control surfaces (fins that move to steer) attached. I would also use the spars to divide the design into three sections: the main fuselage, or “Boxcar”; the wings; and the booms and tail. The wings attach directly to a spar running through them, which provides structure and connectivity. That spar also acts as the attachment point for the fuselage, while the tail boom spars connect to slots in the motor mounts, positioned under the wing. Because each part can be removed individually, parts can be preserved or upgraded while keeping a ready-to-fly assembly. If one part breaks, a simple replacement is all that’s needed for repair, and the design can be improved later on.</p>"+
      "<p><strong>V1 Fuselage Design:</strong><p>"+
      "<p>I would start early into the summer of 2026 by sketching up my first concepts. I had various ideas of ways to keep each part as simple, accesable, and practical to make. One of the my favorite and most immediate design choices was to settle for a foot long, box fuesalage. I wanted to make the fuesalge its own module that was central to the asssembly but much less fixed than you would see in a conventional airframe. I began by dividing the fuselage into parts. At each end, 2 inch semi-circular fairings would divert air around the box like fuselage to reduce drag. The nose for the fusealge would also get an added benefit of having this act as a absorbent part of the vehicle incase of crash or a rapid collision with the ground. The central part of the fuselage would consist of a simple 4x4 box of .2 inch balsa wood laser cut-outs. Each part would fit together similar to a puzzle, and the idea would be to wood glue these together as I already had experience with wood gluing from model rocketry. This would later prove to be one of my strongest design chocies. By making the fuselage this way I also allowed the box to have a removable top for the eventual need of access to the electronics of the vehicle. I would also add mounting points for each of the central spars for the airframe into the fusealge parts. Later on in the assembly and prototyping process a I would incorporate a few additional modifications, the most significant of which being the usage of the .125in bass wood plywood we already had significant amounts of at Belen. While the design used .2in cutouts, the 2d nature of the cuts meant that not much modification would be necessary for the inital protoype, and early on in prototyping the material and assembly proved succesful in their ability to survive numerous hard throws off the second floor bridge outside the Innovation Center. Not only did the assembled fuselage box survive everythrow from over 10ft, but it would exceed my expectations and not show any signs of damage. It would take my adament stomping on the box for it to eventually succumb to an outside force. With the success of the fuselage protoype I would begin to understand how useful this assembly would later become.</p>"+
      "<p><strong>V1 Motor Mount Design:</strong><p>"+
      "<p>The next major part of the vehicle I knew was one of the most critical. The twin boon-twin motor layout I had chosen would require two strong mounting points for both the tail boons and the motors. To keep consitancy across the design, use already on hand materials, and because of the exceptional fuselage testing results I again chose to utilize bass wood plywood for the motormounts, and to lazercut the overall frame for my motormounts. Each Motor Mount would consist of two side peices, each with mounting points for 3 central peices that joined the motor mount assembly together. Initially this would consist of a circular friction fit adapter for the motors towards the front, with a screw fit central peice and a last supporting structural peice at the end. Upon further research this would quickly be changed to two structural connections at the back and center, with the front being screw fit. The benefits to encourage this change being the advancment of the center of thrust forward, spacing for the motors to recieve air to cool, and the lack of a need for a friction fit adapter for the motors. The two side peices each consisted of an elevated portion towards the aft with 2 mounting points for the central wing spars these allowed a smooth friction fit with enough room for later epoxying after compelting the basic layout of the full airframe. The central peices each had a extruded mounting point that would stick out beneath them on the assembly for the rear spars. These mounting points would go through many iterations to get the tightest but also smoothest fit possible to ensure a stable construction. As you will later see much of the design process would incorporate various itterations and attempts to perfect these tolerances. </p>"+
      "<p><strong>V1 Wing assembly</strong></p>"+
      "<p><strong>V1 Tail assembly</strong></p>"+
      "<p><strong>V1 Iteration and Prototyping</strong></p>",
      tags: ["AIRCRAFT", "DESIGN&DEVELOPMENT", "AEROSPACE CLUB"],
      image: "Assets/Images/home/boxcar/BOXCAR.jpg",
      video: "",
      pdf: "",
      link: "",
      highlights: ["Manufacuring Experience", "Detailed Design", "Activce Project"],
      gallery: ["Assets/Images/home/boxcar/motormount-foam.jpeg",
               "Assets/Images/home/boxcar/motor-mount-firstcuts.jpeg",
                "Assets/Images/home/boxcar/foam-wing assembly.jpeg",
                "Assets/Images/home/boxcar/first-foamcoveredwing.jpeg",
                "Assets/Images/home/boxcar/first-foam-assembly.jpeg",
                "Assets/Images/home/boxcar/earlymotor-mount-assembly.jpeg"
               ]
    },
    {
      id: "ARC Rocket-1",
      title: "'Bigger Bertha' ARC Rocket-1",
      summary: "'Bigger Bertha' or ARC Rocket-1 was my first ever competitive rocket, along side the Belen Aerospace club's aswell. using our previous experience from our earlier rockets, we sought to make our first competitive rocket.",
      details: "My first ever competition rocket, developed alongside the members of the Belen Aerospace club, and how we learned from it.",
      longDescription: "Coming soon...",
      tags: ["ROCKETRY", "DESIGN&DEVELOPMENT", "AEROSPACE CLUB"],
      image: "Assets/Images/home/ARC-1/COOL PICTURE.jpeg",
      video: "",
      pdf: "",
      link: "",
      highlights: ["Competition Rocket", "Learning Experience"],
      gallery: ["Assets/Images/home/ARC-1/COOL PICTURE.jpeg","Assets/Images/home/ARC-1/SETUP.jpeg","Assets/Images/home/ARC-1/WhatsApp Image 2026-03-08 at 8.36.33 AM.jpeg","TRINITY(2).jpeg"]
    },
    {
      id: "L1 Rocket",
      title: "Designing an L1 Rocket with the Belen Aerospace Club",
      summary: "My role in the process of designing and developing our first L1 Rockets. A collaborative design between the Belen Aerospace Club, this project will allow a common source design for members to build and improve L1 rockets from.",
      details: "Working with other members of the Belen Aerospace Club to design and make our first L1 Rockets for certifcation.",
      longDescription: "Coming soon...",
      tags: ["ROCKETRY", "AEROSPACE CLUB", "CERTIFICATION"],
      image: "Assets/Images/home/L1/WhatsApp Image 2026-06-14 at 6.43.44 PM.jpeg",
      video: "",
      pdf: "",
      link: "",
      highlights: ["Collaborative Project", "Largest Rocket Project Yet", "Active Project"],
      gallery: ["Assets/Images/home/L1/L!(!)jpeg","Assets/Images/home/L1/dixie.jpeg","Assets/Images/home/L1/Land.jpeg"]
    },
     {
      id: "Early Rockets",
      title: "Early Rockets",
      summary: "A general page for my earliest rockets with the Belen Aerospace club, and how they prepared us for the future. These early rockets would help develop our skills and knowledge for our later and current projects.",
      details: "Learning how to build rockets with the Belen Aerospace Club.",
      longDescription: "Coming soon",
      tags: ["ROCKETRY", "EXPERIENCE", "FIRST STEPS"],
      image: "Assets/Images/home/EarlyRockets/WhatsApp Image 2026-03-07 at 2.58.05 PM.jpeg",
      video: "",
      pdf: "",
      link: "",
      highlights: ["", "", ""],
      gallery: ["Assets/Images/home/EarlyRockets/WhatsApp Image 2026-03-07 at 2.58.05 PM.jpeg","Assets/Images/home/EarlyRockets/trinity-1.jpeg"]
    }
  ],
  contact: {
    email: "ejgarcia@belenwolverines.org",
    github: "https://github.com/enzojamesgarcia",
    location: "Miami, FL"
  }
};
window.FALLBACK_CONTENT = FALLBACK_CONTENT;
window.siteContent = window.siteContent || FALLBACK_CONTENT;

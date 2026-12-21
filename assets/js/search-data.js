// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-about",
          title: "about",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/about-me/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "projects-designing-robots-for-families-in-situ-prototyping-for-contextual-reminders-on-family-routines",
          title: 'Designing Robots for Families: In-Situ Prototyping for Contextual Reminders on Family Routines',
          description: "We co-designed contextual reminders for family routines with ten families and deployed a mobile social robot in their homes for four days.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/contextual-reminders/";
            },},{id: "projects-exploring-the-use-of-robots-for-diary-studies",
          title: 'Exploring the Use of Robots for Diary Studies',
          description: "We explored whether a social robot can serve as an interactive diary, comparing it with text and audio diaries in a one-week in-home study with 24 parents.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/diary-robot/";
            },},{id: "projects-developing-robot-prototypes-to-explore-robot-facilitated-family-routines",
          title: 'Developing Robot Prototypes to Explore Robot-Facilitated Family Routines',
          description: "We co-designed two compact, low-cost, screen-free social robot prototypes, a flowerpot and a teddy bear, to support family routines and long-term in-home HRI studies.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/family-robot-prototypes/";
            },},{id: "projects-robots-in-family-routines-development-of-and-initial-insights-from-the-family-robot-routines-inventory",
          title: 'Robots in Family Routines: Development of and Initial Insights from the Family-Robot Routines...',
          description: "We developed the Family-Robot Routines Inventory (FRRI) and surveyed 150 parents about where a social robot could help in their family routines.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/family-robot-routines-inventory/";
            },},{id: "projects-supporting-family-school-partnerships-with-robot-facilitated-home-based-activities",
          title: 'Supporting Family-School Partnerships with Robot-Facilitated Home-Based Activities',
          description: "We co-designed a social robot with families to support school-related communication at home and deployed it for a week in ten homes.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/family-school-partnerships/";
            },},{id: "projects-designing-robots-to-support-parent-child-connections-opportunities-through-robot-mediated-communication",
          title: 'Designing Robots to Support Parent-Child Connections: Opportunities Through Robot-Mediated Communication',
          description: "Through in-home technology probes and a lab study with 20 families, we explored how robot-mediated communication can create opportunities for parent-child connection.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/parent-child-connections/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6D%69%63%68%61%65%6C%66%78%75@%63%73.%77%69%73%63.%65%64%75", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=FMfDs6YAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];

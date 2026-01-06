/* Change this file to get your personal Porfolio */

// Website related settings
const settings = {
  isSplash: false, // Change this to false if you don't want Splash screen.
};

//SEO Related settings
const seo = {
  title: "Mithilesh Kumar's Portfolio",
  description:
    "I am a Full Stack Developer & DevOps Engineer with strong expertise as a Backend Developer & Cloud Server Administrator. I specialize in building scalable web applications, RESTful APIs, and deploying cloud-based solutions. My work primarily involves backend development, API integration, cloud infrastructure management, and CI/CD automation.",
  og: {
    title: "Mithilesh Kumar Portfolio",
    type: "website",
    url: "https://github.com/mithileshfdb",
  },
};

//Home Page
const greeting = {
  title: "Mithilesh Kumar",
  logo_name: "Mithilesh Kumar",
  nickname: "mithileshfdb",
  subTitle:
    "I am a Full Stack Developer & DevOps Engineer with strong expertise as a Backend Developer & Cloud Server Administrator. I specialize in building scalable web applications, RESTful APIs, and deploying cloud-based solutions. My work primarily involves backend development, API integration, cloud infrastructure management, and CI/CD automation.",
  resumeLink: "#",
  portfolio_repository: "https://github.com/mithileshfdb/masterPortfolio",
  githubProfile: "https://github.com/mithileshfdb",
};

const socialMediaLinks = [
  /* Your Social Media Link */
  // github: "https://github.com/mithileshfdb",
  // linkedin: "https://www.linkedin.com/in/mithilesh8j/",
  // gmail: "mithilesh.backend@gmail.com",
  // gitlab: "https://gitlab.com/mithileshfdb",
  // facebook: "https://www.facebook.com/mithileshfdb/",
  // twitter: "https://twitter.com/mithileshfdb",
  // instagram: "https://www.instagram.com/mithileshfdb"

  {
    name: "Github",
    link: "https://github.com/mithileshfdb",
    fontAwesomeIcon: "fa-github", // Reference https://fontawesome.com/icons/github?style=brands
    backgroundColor: "#181717", // Reference https://simpleicons.org/?q=github
  },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/mithilesh8j/",
    fontAwesomeIcon: "fa-linkedin-in", // Reference https://fontawesome.com/icons/linkedin-in?style=brands
    backgroundColor: "#0077B5", // Reference https://simpleicons.org/?q=linkedin
  },
  /* {
    name: "YouTube",
    link: "https://youtube.com/c/DevSense19",
    fontAwesomeIcon: "fa-youtube", // Reference https://fontawesome.com/icons/youtube?style=brands
    backgroundColor: "#FF0000", // Reference https://simpleicons.org/?q=youtube
  }, */
  {
    name: "Gmail",
    link: "mailto:mithilesh.backend@gmail.com",
    fontAwesomeIcon: "fa-google", // Reference https://fontawesome.com/icons/google?style=brands
    backgroundColor: "#D14836", // Reference https://simpleicons.org/?q=gmail
  },
  /* {
    name: "X-Twitter",
    link: "https://twitter.com/ashutosh_1919",
    fontAwesomeIcon: "fa-x-twitter", // Reference https://fontawesome.com/icons/x-twitter?f=brands&s=solid
    backgroundColor: "#000000", // Reference https://simpleicons.org/?q=x
  },
  {
    name: "Facebook",
    link: "https://www.facebook.com/laymanbrother.19/",
    fontAwesomeIcon: "fa-facebook-f", // Reference https://fontawesome.com/icons/facebook-f?style=brands
    backgroundColor: "#1877F2", // Reference https://simpleicons.org/?q=facebook
  },
  {
    name: "Instagram",
    link: "https://www.instagram.com/layman_brother/",
    fontAwesomeIcon: "fa-instagram", // Reference https://fontawesome.com/icons/instagram?style=brands
    backgroundColor: "#E4405F", // Reference https://simpleicons.org/?q=instagram
  }, */
];

const skills = {
  data: [
    {
      title: "DevOps Engineer",
      fileName: "DevOps Engineer",
      skills: [
        "🔹 CI/CD Pipeline Implementation (Jenkins): Accelerated release cycles with faster feature delivery and improved developer productivity",

        "🔹 Version Control (GitHub | Bitbucket | GitLab): Secure collaboration with full traceability and controlled code management",

        "🔹 Build & Compile (Apache Maven): Reliable, repeatable builds resulting in fewer production failures",

        "🔹 Static Code Analysis (SonarQube): Improved code quality, security, and maintainability—reducing long-term technical debt",

        "🔹 Containerization (Docker): Consistent, predictable deployments with optimized infrastructure utilization",

        "🔹 Deployment & Orchestration (Kubernetes): High availability, fault tolerance, and enterprise-grade scalability",

        "🔹 Package Management (Helm): Rapid environment provisioning with minimized configuration drift and errors",

        "🔹 Monitoring & Alerting (Prometheus & Grafana): Proactive system monitoring to reduce downtime and performance risks",

        "🔹 Centralized Logging (Fluent Bit & Grafana Loki): Faster root-cause analysis and improved operational reliability",
      ],
      softwareSkills: [
        {
          skillName: "GitJHb",
          fontAwesomeClassname: "simple-icons:github",
          style: {
            color: "#181717",
          },
        },
        {
          skillName: "Bitbucket",
          fontAwesomeClassname: "simple-icons:bitbucket",
          style: {
            color: "#0052CC",
          },
        },
        {
          skillName: "GitLab",
          fontAwesomeClassname: "simple-icons:gitlab",
          style: {
            color: "##FC6D26",
          },
        },
        {
          skillName: "Docker",
          fontAwesomeClassname: "simple-icons:docker",
          style: {
            color: "#1488C6",
          },
        },
        {
          skillName: "Kubernetes",
          fontAwesomeClassname: "simple-icons:kubernetes",
          style: {
            color: "#326CE5",
          },
        },
        {
          skillName: "Apache Maven",
          fontAwesomeClassname: "simple-icons:apachemaven",
          style: {
            color: "#C71A36",
          },
        },
        {
          skillName: "SonarQube",
          fontAwesomeClassname: "simple-icons:sonarqubeserver",
          style: {
            color: "#126ED3",
          },
        },
        {
          skillName: "Helm Charts",
          fontAwesomeClassname: "simple-icons:helm",
          style: {
            color: "#0F1689",
          },
        },
        {
          skillName: "Prometheus",
          fontAwesomeClassname: "simple-icons:prometheus",
          style: {
            color: "#E6522C",
          },
        },
        {
          skillName: "Grafana",
          fontAwesomeClassname: "simple-icons:grafana",
          style: {
            color: "#F46800",
          },
        },
        {
          skillName: "Fluent Bit",
          fontAwesomeClassname: "simple-icons:fluentbit",
          style: {
            color: "#49BDA5",
          },
        },
      ],
    },
    {
      title: "Cloud Infrastructure Engineer",
      fileName: "CloudInfraImg",
      skills: [
        "🔹 Hands-on experience working across multiple cloud platforms including Amazon Web Services, Google Cloud Platform, Microsoft Azure, DigitalOcean and Alibaba Cloud",

        "🔹 Designed, deployed, and managed scalable cloud infrastructure using virtual machines, networking, storage, and security best practices",

        "🔹 Hosted and maintained production-ready websites and backend services on cloud VM instances with integrated MySQL, PostgreSQL, and MongoDB databases",

        "🔹 Implemented end-to-end CI/CD pipelines to automate build, test, and deployment workflows across multi-cloud environments",

        "🔹 Containerized and deployed applications using Docker and Kubernetes for high availability and simplified scalability",

        "🔹 Deployed and served machine learning and deep learning models on cloud infrastructure for mobile and web-based applications",

        "🔹 Configured real-time and batch data streaming jobs between databases and application servers on GCP and AWS",

        "🔹 Implemented monitoring, logging, alerting, and cost-optimization strategies to ensure performance, reliability, and security",
      ],
      softwareSkills: [
        {
          skillName: "GCP",
          fontAwesomeClassname: "simple-icons:googlecloud",
          style: {
            color: "#4285F4",
          },
        },
        {
          skillName: "AWS",
          fontAwesomeClassname: "simple-icons:amazonaws",
          style: {
            color: "#FF9900",
          },
        },
        {
          skillName: "Azure",
          fontAwesomeClassname: "simple-icons:microsoftazure",
          style: {
            color: "#0089D6",
          },
        },
        {
          skillName: "DigitalOcean",
          fontAwesomeClassname: "simple-icons:digitalocean",
          style: {
            color: "#0080FF",
          },
        },
        {
          skillName: "Alibaba Cloud",
          fontAwesomeClassname: "simple-icons:alibabacloud",
          style: {
            color: "#FF6A00",
          },
        },
      ],
    },
    {
      title: "FullStack Developer",
      fileName: "FullStackImg",
      skills: [
        "🔹 Designing and developing responsive, high-performance user interfaces using HTML5, CSS3, Sass, Bootstrap, and JavaScript",
        "🔹 Building scalable, production-ready front-end applications using React JS, VueJS, and NextJS",
        "🔹 Developing reusable UI components and managing application state efficiently in modern JavaScript frameworks",
        "🔹 Creating secure, scalable server-side applications and RESTful APIs using Node JS",
        "🔹 Integrating front-end applications with backend services, databases, and third-party APIs",
        "🔹 Managing project dependencies, builds, and automation using NPM and YARN",
        "🔹 Optimizing applications for performance, accessibility, cross-browser compatibility, and clean UI/UX",
        "🔹 Collaborating with cross-functional teams to deliver end-to-end full-stack solutions",
      ],
      softwareSkills: [
        {
          skillName: "HTML5",
          fontAwesomeClassname: "simple-icons:html5",
          style: {
            color: "#E34F26",
          },
        },
        {
          skillName: "CSS3",
          fontAwesomeClassname: "fa-css3",
          style: {
            color: "#1572B6",
          },
        },
        {
          skillName: "Sass",
          fontAwesomeClassname: "simple-icons:sass",
          style: {
            color: "#CC6699",
          },
        },
        {
          skillName: "JavaScript",
          fontAwesomeClassname: "simple-icons:javascript",
          style: {
            backgroundColor: "#000000",
            color: "#F7DF1E",
          },
        },
        {
          skillName: "VueJS",
          fontAwesomeClassname: "simple-icons:vuedotjs",
          style: {
            color: "#4FC08D",
          },
        },
        {
          skillName: "NextJs",
          fontAwesomeClassname: "simple-icons:nextdotjs",
          style: {
            color: "#000000",
          },
        },
        {
          skillName: "ReactJS",
          fontAwesomeClassname: "simple-icons:react",
          style: {
            color: "#61DAFB",
          },
        },
        {
          skillName: "NodeJS",
          fontAwesomeClassname: "devicon-plain:nodejs-wordmark",
          style: {
            color: "#339933",
          },
        },
        {
          skillName: "NPM",
          fontAwesomeClassname: "simple-icons:npm",
          style: {
            color: "#CB3837",
          },
        },
        {
          skillName: "Yarn",
          fontAwesomeClassname: "simple-icons:yarn",
          style: {
            color: "#2C8EBB",
          },
        },
        {
          skillName: "Bootstrap",
          fontAwesomeClassname: "simple-icons:bootstrap",
          style: {
            color: "#000000",
          },
        },
      ],
    },
    {
      title: "Backend Developer",
      fileName: "DesignImg",
      skills: [
        "🔹 Designing and developing scalable, secure backend architectures using Core & Advanced PHP, Laravel, and NodeJS",

        "🔹 Building high-performance RESTful APIs and backend services for web and mobile applications",

        "🔹 Designing, managing, and optimizing relational and NoSQL databases using MySQL, PostgreSQL, and MongoDB",

        "🔹 Integrating multiple payment gateways such as Razorpay, Paytm, Stripe, CCAvenue, EasyPay, HDFC, Moneris, and PayU Money for seamless and secure transactions",

        "🔹 Implementing authentication, authorization, and role-based access control to ensure application security",

        "🔹 Optimizing backend performance through efficient queries, caching strategies, and scalable system design",

        "🔹 Managing server-side logic, third-party API integrations, and payment workflows to support business requirements",

        "🔹 Collaborating with frontend and DevOps teams to deliver reliable, end-to-end backend solutions",
      ],
      softwareSkills: [
        {
          skillName: "Core & Advanced PHP",
          fontAwesomeClassname: "simple-icons:php",
          style: {
            color: "#777BB4",
          },
        },
        {
          skillName: "Laravel",
          fontAwesomeClassname: "simple-icons:laravel",
          style: {
            color: "#FF2D20",
          },
        },
        {
          skillName: "NodeJS",
          fontAwesomeClassname: "simple-icons:nodedotjs",
          style: {
            color: "##5FA04E",
          },
        },
        {
          skillName: "MySQL",
          fontAwesomeClassname: "simple-icons:mysql",
          style: {
            color: "#4479A1",
          },
        },
        {
          skillName: "MongoDB",
          fontAwesomeClassname: "simple-icons:mongodb",
          style: {
            color: "#47A248",
          },
        },
        {
          skillName: "PostgreSQL",
          fontAwesomeClassname: "simple-icons:postgresql",
          style: {
            color: "#336791",
          },
        },
        {
          skillName: "Razorpay",
          fontAwesomeClassname: "simple-icons:razorpay",
          style: {
            color: "#0C2451",
          },
        },
        {
          skillName: "Paytm",
          fontAwesomeClassname: "simple-icons:paytm",
          style: {
            color: "#20336B",
          },
        },
        {
          skillName: "Stripe",
          fontAwesomeClassname: "simple-icons:stripe",
          style: {
            color: "#635BFF",
          },
        },
        {
          skillName: "Stripe",
          fontAwesomeClassname: "simple-icons:stripe",
          style: {
            color: "#635BFF",
          },
        },
      ],
    },
  ],
};

// Education Page
const competitiveSites = {
  competitiveSites: [
    {
      siteName: "LeetCode",
      iconifyClassname: "simple-icons:leetcode",
      style: {
        color: "#F79F1B",
      },
      profileLink: "https://leetcode.com/layman_brother/",
    },
    {
      siteName: "HackerRank",
      iconifyClassname: "simple-icons:hackerrank",
      style: {
        color: "#2EC866",
      },
      profileLink: "https://www.hackerrank.com/layman_brother",
    },
    {
      siteName: "Codechef",
      iconifyClassname: "simple-icons:codechef",
      style: {
        color: "#5B4638",
      },
      profileLink: "https://www.codechef.com/users/ashutosh_1919",
    },
    {
      siteName: "Codeforces",
      iconifyClassname: "simple-icons:codeforces",
      style: {
        color: "#1F8ACB",
      },
      profileLink: "http://codeforces.com/profile/layman_brother",
    },
    {
      siteName: "Hackerearth",
      iconifyClassname: "simple-icons:hackerearth",
      style: {
        color: "#323754",
      },
      profileLink: "https://www.hackerearth.com/@ashutosh391",
    },
    {
      siteName: "Kaggle",
      iconifyClassname: "simple-icons:kaggle",
      style: {
        color: "#20BEFF",
      },
      profileLink: "https://www.kaggle.com/laymanbrother",
    },
  ],
};

const degrees = {
  degrees: [
    {
      title: "DAV Institute of Management Faridabad (DAVIM)",
      subtitle: "Master in Computer Application (MCA), MDU Rohtak",
      logo_path: "davim.png",
      alt_name: "DAV Institute of Management Faridabad (DAVIM)",
      duration: "2011 - 2014",
      descriptions: [
        "🔹 Master’s in Computer Applications (MCA) with a strong foundation in computer science principles, software engineering, and enterprise application development",

        "🔹 In-depth understanding of data structures, algorithms, object-oriented programming, and database management systems",

        "🔹 Hands-on experience in designing, developing, and maintaining scalable software applications using modern programming paradigms",

        "🔹 Practical exposure to system design, application architecture, and performance optimization techniques",

        "🔹 Experience working with relational and NoSQL databases, including schema design, query optimization, and data integrity",

        "🔹 Strong problem-solving and analytical skills with the ability to translate business requirements into technical solutions",

        "🔹 Familiarity with software development life cycle (SDLC), Agile methodologies, and collaborative development practices",

        "🔹 Experience in debugging, testing, and maintaining applications to ensure reliability, security, and scalability",

        "🔹 Cross-functional collaboration experience gained through academic and project-based teamwork, enhancing communication and delivery efficiency",
      ],
      website_link: "http://www.davim.ac.in",
    },
    {
      title: "Sikkim Manipal University DE",
      subtitle: "Bachelor's in Computer Application (BCA)",
      logo_path: "smu.png",
      alt_name: "Sikkim Manipal University DE",
      duration: "2008 - 2011",
      descriptions: [
        "🔹 Built a strong programming foundation using C and C++, focusing on data structures, algorithms, memory management, and object-oriented programming concepts.",

        "🔹 Developed desktop and business applications using Visual Basic (VB), gaining hands-on experience with event-driven programming and form-based application development.",

        "🔹 Implemented robust, object-oriented applications using Java, including core Java concepts, exception handling, multithreading, and basic application architecture.",

        "🔹 Designed and developed responsive, standards-compliant user interfaces using HTML5, CSS3, and JavaScript, emphasizing usability, performance, and cross-browser compatibility.",

        "🔹 Created dynamic web features and client-side logic using JavaScript, improving interactivity and user experience.",

        "🔹 Designed, managed, and optimized relational databases using MySQL and MS Access, including schema design, queries, joins, indexing, and data normalization.",

        "🔹 Worked with MongoDB for NoSQL data modeling, handling semi-structured data and understanding document-based database architecture.",

        "🔹 Integrated front-end applications with backend logic and databases, applying full-stack development concepts in academic and project-based environments.",
      ],
      website_link: "https://smu.edu.in",
    },
    {
      title: "Bihar School Examination Board, Patna",
      subtitle: "11th & 12th Science (PCM)",
      logo_path: "bseb.png",
      alt_name: "Bihar School Examination Board, Patna",
      duration: "2004 - 2007",
      descriptions: [
        "🔹 Higher Secondary Education (11th & 12th Standard – PCM) – Physics, Chemistry, Mathematics, English & Hindi",
        "🔹 Built a strong foundation in Physics, Chemistry, and Mathematics, enhancing logical reasoning, analytical thinking, and quantitative problem-solving skills",
        "🔹 Developed proficiency in Mathematics, including algebra, trigonometry, and calculus, supporting future technical and engineering learning",
        "🔹 Gained conceptual understanding of Physics fundamentals such as mechanics, optics, and electricity",
        "🔹 Acquired core knowledge in Chemistry, covering physical, organic, and inorganic chemistry basics",
        "🔹 Strengthened communication skills through English, focusing on technical comprehension, writing, and presentation",
        "🔹 Enhanced linguistic and cultural understanding through Hindi, supporting effective written and verbal communication",
      ],
      website_link: "https://biharboardonline.com",
    },
    {
      title: "Bihar School Examination Board, Patna",
      subtitle: "Secondary School (10th Standard)",
      logo_path: "bseb.png",
      alt_name: "Bihar School Examination Board, Patna",
      duration: "2004",
      descriptions: [
        "🔹 Secondary School (10th Standard) – Bihar School Examination Board, Patna (2004)",
        "🔹 Completed secondary education with a strong foundation in Mathematics, Science, and English",
        "🔹 Developed basic analytical thinking, logical reasoning, and problem-solving skills",
        "🔹 Actively participated in academic and extracurricular activities during school years",
        "🔹 Built early interest in technology, learning, and structured problem solving",
      ],
      website_link: "https://biharboardonline.com",
    },
  ],
};

const certifications = {
  certifications: [],
  /* certifications: [
    {
      title: "Machine Learning",
      subtitle: "- Andrew Ng",
      logo_path: "stanford_logo.png",
      certificate_link:
        "https://www.coursera.org/account/accomplishments/verify/22MTSSC5WDTM",
      alt_name: "Stanford University",
      color_code: "#8C151599",
    },
    {
      title: "Deep Learning",
      subtitle: "- Andrew Ng",
      logo_path: "deeplearning_ai_logo.png",
      certificate_link:
        "https://www.coursera.org/account/accomplishments/specialization/H8CPSFXAJD2G",
      alt_name: "deeplearning.ai",
      color_code: "#00000099",
    },
    {
      title: "ML on GCP",
      subtitle: "- GCP Training",
      logo_path: "google_logo.png",
      certificate_link:
        "https://www.coursera.org/account/accomplishments/specialization/EB4VJARK8647",
      alt_name: "Google",
      color_code: "#0C9D5899",
    },
    {
      title: "Data Science",
      subtitle: "- Alex Aklson",
      logo_path: "ibm_logo.png",
      certificate_link:
        "https://www.coursera.org/account/accomplishments/specialization/PLEAPCSJBZT5",
      alt_name: "IBM",
      color_code: "#1F70C199",
    },
    {
      title: "Big Data",
      subtitle: "- Kim Akers",
      logo_path: "microsoft_logo.png",
      certificate_link:
        "https://drive.google.com/file/d/164zKCFOsI4vGqokc-Qj-e_D00kLDHIrG/view",
      alt_name: "Microsoft",
      color_code: "#D83B0199",
    },
    {
      title: "Advanced Data Science",
      subtitle: "- Romeo Kienzler",
      logo_path: "ibm_logo.png",
      certificate_link:
        "https://www.coursera.org/account/accomplishments/verify/BH2T9BRU87BH",
      alt_name: "IBM",
      color_code: "#1F70C199",
    },
    {
      title: "Advanced ML on GCP",
      subtitle: "- GCP Training",
      logo_path: "google_logo.png",
      certificate_link:
        "https://www.coursera.org/account/accomplishments/verify/5JZZM7TNQ2AV",
      alt_name: "Google",
      color_code: "#0C9D5899",
    },
    {
      title: "DL on Tensorflow",
      subtitle: "- Laurence Moroney",
      logo_path: "deeplearning_ai_logo.png",
      certificate_link:
        "https://www.coursera.org/account/accomplishments/verify/6T4DCUGNK8J8",
      alt_name: "deeplearning.ai",
      color_code: "#00000099",
    },
    {
      title: "Fullstack Development",
      subtitle: "- Jogesh Muppala",
      logo_path: "coursera_logo.png",
      certificate_link:
        "https://www.coursera.org/account/accomplishments/certificate/NRANJA66Y2YA",
      alt_name: "Coursera",
      color_code: "#2A73CC",
    },
    {
      title: "Kuberenetes on GCP",
      subtitle: "- Qwiklabs",
      logo_path: "gcp_logo.png",
      certificate_link:
        "https://google.qwiklabs.com/public_profiles/e4d5a92b-faf6-4679-a70b-a9047c0cd750",
      alt_name: "GCP",
      color_code: "#4285F499",
    },
    {
      title: "Cryptography",
      subtitle: "- Saurabh Mukhopadhyay",
      logo_path: "nptel_logo.png",
      certificate_link:
        "https://drive.google.com/open?id=1z5ExD_QJVdU0slLkp8CBqSF3-C3g-ro_",
      alt_name: "NPTEL",
      color_code: "#FFBB0099",
    },
    {
      title: "Cloud Architecture",
      subtitle: "- Qwiklabs",
      logo_path: "gcp_logo.png",
      certificate_link:
        "https://google.qwiklabs.com/public_profiles/5fab4b2d-be6f-408c-8dcb-6d3b58ecb4a2",
      alt_name: "GCP",
      color_code: "#4285F499",
    },
  ], */
};

// Experience Page
const experience = {
  title: "Experience",
  subtitle: "Work, Internship and Volunteership",
  description:
    "I have led and contributed to complex engineering initiatives across fast-growing startups and established organizations as a Senior Full-Stack Developer, DevOps Engineer, and Cloud Architect. My role has involved designing end-to-end application architectures, defining cloud infrastructure strategies, and establishing robust CI/CD pipelines to ensure scalability, security, and operational excellence. I have extensive hands-on and leadership experience with Laravel, PHP, React JS, Next JS, and MySQL, alongside multi-cloud environments including AWS, GCP, Azure, DigitalOcean, and Linode. I drive automation-first engineering practices using Jenkins, GitHub, Bitbucket, and GitLab, enforce high code-quality standards through Maven and SonarQube, and architect containerized, production-grade systems leveraging Docker and Kubernetes. I regularly mentor teams, guide architectural decisions, and align engineering execution with long-term business and platform goals.",
  header_image_path: "experience.svg",
  sections: [
    {
      title: "Work",
      work: true,
      experiences: [
        {
          title: "Machine Learning Engineer",
          company: "TikTok Inc.",
          company_url: "https://www.tiktok.com/en/",
          logo_path: "tiktok_logo.png",
          duration: "June 2023 - Present",
          location: "San Jose, CA, USA",
          description:
            "Improving ads ranking models on the core TikTok product. Experience working on modeling two-tower architectures like DeepFM, Wide & deep learning, etc. Working on Large Language Models (LLM) pretraining and Large Multi-modal Model (LMM) finetuning strategies.",
          color: "#000000",
        },
        {
          title: "Associate AI Engineer",
          company: "Legato Health Technology",
          company_url: "https://legatohealthtech.com/",
          logo_path: "legato_logo.png",
          duration: "June 2020 - Aug 2021",
          location: "Hyderabad, Telangana",
          description:
            "I am working on automating healthcare products. The projects involve automation for process improvements and for significantly enhancing the profits. I am currently working on Cancer Survival and Reoccurence Prediction. Our goal is to make AI system which scales and removes doctor dependency as much as possible.",
          color: "#0879bf",
        },
        {
          title: "Android and ML Developer",
          company: "Muffito Incorporation",
          company_url: "https://www.linkedin.com/company/muffito-inc/about/",
          logo_path: "muffito_logo.png",
          duration: "May 2018 - Oct 2018",
          location: "Pune, Maharashtra",
          description:
            "I have created complete Android Application for locating Pub, Bar and beverage shops around you. I have also worked on implementation of algorithms for Face Detection, Text extraction from Image. I was involved in a team for creating complete software architecure of mobile and web application as well as admin panel for company.",
          color: "#9b1578",
        },
        {
          title: "Android Developer",
          company: "FreeCopy Pvt. Ltd.",
          company_url: "https://www.linkedin.com/company/freecopy/about/",
          logo_path: "freecopy_logo.png",
          duration: "Nov 2017 - Dec 2017",
          location: "Ahmedabad, Gujarat",
          description:
            "FreeCopy is the Start up from Indian Institute of Management, Ahmedabad. I have changed the integration of the whole app from Google to Firebase. I learnt the efﬁcient ways of Data communications like Retroﬁt, Eventbus etc. I experienced the real time start up. I learnt the Design thinking of UI on perspective of People.",
          color: "#fc1f20",
        },
      ],
    },

    /*
        {
          title: "Internships",
          experiences: [
            {
              title: "Machine Learning Intern",
              company: "TikTok Inc.",
              company_url: "https://www.tiktok.com/en/",
              logo_path: "tiktok_logo.png",
              duration: "May 2022 - Aug 2022",
              location: "San Francisco, USA",
              description:
                "Building new features on the backend recommendation system, specifically ranking algorithms for Ads that touch hundreds of millions of people around the world. Improving online and offline content ranking algorithms by performing hard sample data replays for training steps.",
              color: "#000000",
            },
            {
              title: "Data Science Research Intern",
              company: "Delhivery Pvt. Ltd.",
              company_url: "https://www.delhivery.com/",
              logo_path: "delhivery_logo.png",
              duration: "May 2019 - Sept 2019",
              location: "Gurgaon, Haryana",
              description:
                "I have worked on project of predicting freight rates based on previous data. There were two objectives: (1) To build a forecasting engine to predict daily freight rates. (2) To embed feature in the model which can explain the seasonal major changes in freight rate based on regions and locations. I have closely worked with deep learning models in combination with statistical methods to create solution for this. At the end of internship, I had created model deployed on AWS EC2 with the use of Kafka stream jobs, ElasticSearch and PostgreSQL.",
              color: "#ee3c26",
            },
            {
              title: "Data Science Intern",
              company: "Intel Indexer LLC",
              company_url:
                "https://opencorporates.com/companies/us_dc/EXTUID_4170286",
              logo_path: "intel_logo.jpg",
              duration: "Nov 2018 - Dec 2018",
              location: "Work From Home",
              description:
                "This is financial Solution Company. I have made Supervised Learning model for the company which can perform time series analysis on Stock price data for 32 companies. I have built LSTM Neural Networks Model and trained the data of 32 companies for last 2 years. This model is also used for forecasting.",
              color: "#0071C5",
            },
          ],
        },
        {
          title: "Volunteerships",
          experiences: [
            {
              title: "Google Explore ML Facilitator",
              company: "Google",
              company_url: "https://about.google/",
              logo_path: "google_logo.png",
              duration: "June 2019 - April 2020",
              location: "Hyderabad, Telangana",
              description:
                "Explore Machine Learning (ML) is a Google-sponsored program for university students to get started with Machine Learning. The curriculum offers 3 tracks of ML Content (Beginner, Intermediate, Advanced) and relies on university student facilitators to train other students on campus and to build opensource projects under this program.",
              color: "#4285F4",
            },
            {
              title: "Microsoft Student Partner",
              company: "Microsoft",
              company_url: "https://www.microsoft.com/",
              logo_path: "microsoft_logo.png",
              duration: "Aug 2019 - May 2020",
              location: "Hyderabad, Telangana",
              description:
                "Microsoft Student Partner is a program for university students to lead the awareness and use of Cloud especially Azure tools in the development of their projects and startups. Under this program, I have organised hands on workshops and seminars to teach Cloud Computing concepts to students.",
              color: "#D83B01",
            },
            {
              title: "Mozilla Campus Captain",
              company: "Mozilla",
              company_url: "https://www.mozilla.org/",
              logo_path: "mozilla_logo.png",
              duration: "Oct 2019 - May 2020",
              location: "Kurnool, Andhra Pradesh",
              description:
                "My responsibility for this program was to create opensource environment in college and in the city. We have organised multiple hackathons on the problems collected by ordinary people from Kurnool city. We have build opensource community of our own college. The community is available at dsc_iiitdmk on github.",
              color: "#000000",
            },
            {
              title: "Developer Students Club Member",
              company: "DSC IIITDM Kurnool",
              company_url:
                "https://www.linkedin.com/company/developer-students-club-iiitdm-kurnool",
              logo_path: "dsc_logo.png",
              duration: "Jan 2018 - May 2020",
              location: "Kurnool, Andhra Pradesh",
              description:
                "We have well established developer club in college which is directly associated with Google Developers. We have developed many interdisciplinary projects under the membership of this club. We have organised workshops and activities on Android Application Development, Flutter and React JS.",
              color: "#0C9D58",
            },
            {
              title: "Developer Program Member",
              company: "Github",
              company_url: "https://github.com/",
              logo_path: "github_logo.png",
              duration: "July 2019 - PRESENT",
              location: "Work From Home",
              description:
                "I am actively contributing to many opensource projects. I have contributed to projects of organisations like Tensorflow, Uber, Facebook, Google, Scikit-learn, Kiwix, Sympy, Python, NVLabs, Fossasia, Netrack, Keras etc. These contributions include bug fixes, feature requests and formulating proper documentation for project.",
              color: "#181717",
            },
          ],
        },
     */
  ],
};

// Projects Page
const projectsHeader = {
  title: "Projects",
  description:
    "My projects makes use of vast variety of latest technology tools. My best experience is to create Data Science projects and deploy them to web applications using cloud infrastructure.",
  avatar_image_path: "projects_image.svg",
};

const publicationsHeader = {
  title: "Publications",
  description: "Some of my published Articles, Blogs and Research.",
  avatar_image_path: "projects_image.svg",
};

const publications = {
  data: [
    {
      id: "neuro-symbolic-sudoku-solver",
      name: "Neuro-Symbolic Sudoku Solver",
      createdAt: "2023-07-02T00:00:00Z",
      description: "Paper published in KDD KiML 2023",
      url: "https://arxiv.org/abs/2307.00653",
    },
    {
      id: "mdp-diffusion",
      name: "MDP-Diffusion",
      createdAt: "2023-09-19T00:00:00Z",
      description: "Blog published in Paperspace",
      url: "https://blog.paperspace.com/mdp-diffusion/",
    },
    {
      id: "consistency-models",
      name: "Consistency Models",
      createdAt: "2023-10-12T00:00:00Z",
      description: "Blog published in Paperspace",
      url: "https://blog.paperspace.com/consistency-models/",
    },
  ],
};

// Contact Page
const contactPageData = {
  contactSection: {
    title: "Contact Me",
    profile_image_path: "animated_ashutosh.png",
    description:
      "I am available on almost every social media. You can message me, I will reply within 24 hours. I can help you with ML, AI, React, Android, Cloud and Opensource Development.",
  },
  blogSection: {
    title: "Blogs",
    subtitle:
      "I like to document some of my experiences in professional career journey as well as some technical knowledge sharing.",
    link: "https://blogs.ashutoshhathidara.com/",
    avatar_image_path: "blogs_image.svg",
  },
  addressSection: {
    title: "Address",
    subtitle: "Saratoga Ave, San Jose, CA, USA 95129",
    locality: "San Jose",
    country: "USA",
    region: "California",
    postalCode: "95129",
    streetAddress: "Saratoga Avenue",
    avatar_image_path: "address_image.svg",
    location_map_link: "https://maps.app.goo.gl/NvYZqa34Wye4tpS17",
  },
  phoneSection: {
    title: "",
    subtitle: "",
  },
};

export {
  settings,
  seo,
  greeting,
  socialMediaLinks,
  skills,
  competitiveSites,
  degrees,
  certifications,
  experience,
  projectsHeader,
  publicationsHeader,
  publications,
  contactPageData,
};

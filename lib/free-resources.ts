export interface ResourceDatabase {
  [key: string]: {
    videos: Array<{ title: string; url: string; description: string }>
    articles: Array<{ title: string; url: string; description: string }>
    projects: Array<{ title: string; url: string; description: string }>
    certifications: Array<{ title: string; url: string; description: string }>
  }
}

export const freeResourcesDB: ResourceDatabase = {
  "data science": {
    videos: [
      {
        title: "Python for Data Science - Complete Course",
        url: "https://www.youtube.com/watch?v=LHBE6Q9XlzI",
        description: "12-hour comprehensive Python data science tutorial covering pandas, numpy, matplotlib",
      },
      {
        title: "Machine Learning Course - Andrew Ng",
        url: "https://www.coursera.org/learn/machine-learning",
        description: "Stanford's famous ML course with hands-on programming assignments",
      },
      {
        title: "Data Analysis with Python - FreeCodeCamp",
        url: "https://www.youtube.com/watch?v=r-uOLxNrNk8",
        description: "4-hour practical data analysis tutorial with real datasets",
      },
    ],
    articles: [
      {
        title: "Python Data Science Handbook",
        url: "https://jakevdp.github.io/PythonDataScienceHandbook/",
        description: "Complete free online book covering essential Python tools for data science",
      },
      {
        title: "Kaggle Learn - Data Science Micro-Courses",
        url: "https://www.kaggle.com/learn",
        description: "Free hands-on micro-courses in Python, ML, and data visualization",
      },
      {
        title: "Towards Data Science - Medium Publication",
        url: "https://towardsdatascience.com/",
        description: "Top data science articles and tutorials from industry professionals",
      },
    ],
    projects: [
      {
        title: "Netflix Movie Recommendation System",
        url: "https://github.com/khanhnamle1994/movielens",
        description: "Build a movie recommendation system using collaborative filtering",
      },
      {
        title: "Stock Price Prediction with LSTM",
        url: "https://github.com/NourozR/Stock-Price-Prediction-LSTM",
        description: "Predict stock prices using deep learning and time series analysis",
      },
      {
        title: "Customer Segmentation Analysis",
        url: "https://github.com/SteffiPeTaffy/machineLearningAZ/tree/master/Machine%20Learning%20A-Z%20Template%20Folder/Part%204%20-%20Clustering/Section%2025%20-%20Hierarchical%20Clustering",
        description: "Segment customers using clustering algorithms for marketing insights",
      },
    ],
    certifications: [
      {
        title: "Google Data Analytics Professional Certificate",
        url: "https://www.coursera.org/professional-certificates/google-data-analytics",
        description: "6-month program covering data analysis, SQL, R, and Tableau - Financial aid available",
      },
      {
        title: "IBM Data Science Professional Certificate",
        url: "https://www.coursera.org/professional-certificates/ibm-data-science",
        description: "10-course series covering Python, SQL, machine learning, and data visualization",
      },
      {
        title: "Microsoft Azure Data Scientist Associate (DP-100)",
        url: "https://docs.microsoft.com/en-us/learn/certifications/azure-data-scientist/",
        description: "Official Microsoft certification for data science on Azure platform",
      },
    ],
  },
  "software engineer": {
    videos: [
      {
        title: "Full Stack Web Development - FreeCodeCamp",
        url: "https://www.youtube.com/watch?v=nu_pCVPKzTk",
        description: "8-hour complete web development course covering HTML, CSS, JavaScript, and React",
      },
      {
        title: "CS50 - Harvard's Computer Science Course",
        url: "https://www.youtube.com/watch?v=YoXxevp1WRQ&list=PLhQjrBD2T382_R182iC2gNZI9HzWFMC_8",
        description: "Harvard's introduction to computer science and programming fundamentals",
      },
      {
        title: "System Design Interview Preparation",
        url: "https://www.youtube.com/watch?v=UzLMhqg3_Wc",
        description: "Complete system design course for software engineering interviews",
      },
    ],
    articles: [
      {
        title: "MDN Web Docs - Complete Web Development Guide",
        url: "https://developer.mozilla.org/en-US/docs/Learn",
        description: "Mozilla's comprehensive web development documentation and tutorials",
      },
      {
        title: "The Odin Project - Full Stack Curriculum",
        url: "https://www.theodinproject.com/",
        description: "Free full-stack web development curriculum with projects and community",
      },
      {
        title: "LeetCode - Algorithm Practice Platform",
        url: "https://leetcode.com/explore/",
        description: "Practice coding problems and prepare for technical interviews",
      },
    ],
    projects: [
      {
        title: "Full Stack E-commerce Website",
        url: "https://github.com/basir/amazona",
        description: "Build a complete e-commerce site with React, Node.js, and MongoDB",
      },
      {
        title: "Real-time Chat Application",
        url: "https://github.com/adrianhajdin/project_chat_application",
        description: "Create a real-time chat app using Socket.io and React",
      },
      {
        title: "Task Management App (MERN Stack)",
        url: "https://github.com/Rishikesh1159/Mern-Stack-Todo-app",
        description: "Build a full-stack task management application with authentication",
      },
    ],
    certifications: [
      {
        title: "AWS Certified Developer - Associate",
        url: "https://aws.amazon.com/certification/certified-developer-associate/",
        description: "Official AWS certification for cloud application development - $150 exam fee",
      },
      {
        title: "Meta Front-End Developer Professional Certificate",
        url: "https://www.coursera.org/professional-certificates/meta-front-end-developer",
        description: "9-course program covering React, JavaScript, HTML/CSS, and UI/UX design",
      },
      {
        title: "Oracle Certified Professional: Java SE Developer",
        url: "https://education.oracle.com/oracle-certified-professional-java-se-11-developer/trackp_815",
        description: "Official Oracle Java certification demonstrating advanced Java programming skills",
      },
    ],
  },
  "machine learning": {
    videos: [
      {
        title: "Machine Learning Course - Andrew Ng (Stanford)",
        url: "https://www.coursera.org/learn/machine-learning",
        description: "The most popular ML course covering supervised/unsupervised learning and neural networks",
      },
      {
        title: "Deep Learning Specialization - Andrew Ng",
        url: "https://www.coursera.org/specializations/deep-learning",
        description: "5-course specialization covering neural networks, CNNs, RNNs, and transformers",
      },
      {
        title: "Practical Deep Learning for Coders - Fast.ai",
        url: "https://course.fast.ai/",
        description: "Hands-on deep learning course focusing on practical applications and coding",
      },
    ],
    articles: [
      {
        title: "Machine Learning Mastery - Jason Brownlee",
        url: "https://machinelearningmastery.com/start-here/",
        description: "Comprehensive ML tutorials and guides for beginners to advanced practitioners",
      },
      {
        title: "Papers With Code - Latest ML Research",
        url: "https://paperswithcode.com/",
        description: "Latest machine learning papers with code implementations and benchmarks",
      },
      {
        title: "Distill - Visual ML Explanations",
        url: "https://distill.pub/",
        description: "Beautiful visual explanations of machine learning concepts and research",
      },
    ],
    projects: [
      {
        title: "Image Classification with CNN",
        url: "https://github.com/tensorflow/docs/blob/master/site/en/tutorials/images/cnn.ipynb",
        description: "Build a convolutional neural network for image classification using TensorFlow",
      },
      {
        title: "Natural Language Processing with BERT",
        url: "https://github.com/google-research/bert",
        description: "Implement sentiment analysis and text classification using BERT models",
      },
      {
        title: "Reinforcement Learning Game AI",
        url: "https://github.com/openai/gym",
        description: "Create an AI agent that learns to play games using reinforcement learning",
      },
    ],
    certifications: [
      {
        title: "TensorFlow Developer Certificate",
        url: "https://www.tensorflow.org/certificate",
        description: "Official Google certification for TensorFlow machine learning development - $100 exam",
      },
      {
        title: "AWS Certified Machine Learning - Specialty",
        url: "https://aws.amazon.com/certification/certified-machine-learning-specialty/",
        description: "Advanced AWS certification for ML engineering and data science - $300 exam fee",
      },
      {
        title: "Microsoft Azure AI Engineer Associate (AI-102)",
        url: "https://docs.microsoft.com/en-us/learn/certifications/azure-ai-engineer/",
        description: "Microsoft certification for building AI solutions on Azure platform - $165 exam",
      },
    ],
  },
  "web development": {
    videos: [
      {
        title: "Complete Web Development Bootcamp - Angela Yu",
        url: "https://www.udemy.com/course/the-complete-web-development-bootcamp/",
        description: "61-hour comprehensive course covering HTML, CSS, JavaScript, Node.js, React, and databases",
      },
      {
        title: "JavaScript Crash Course - Traversy Media",
        url: "https://www.youtube.com/watch?v=hdI2bqOjy3c",
        description: "Complete JavaScript fundamentals in 1.5 hours with practical examples",
      },
      {
        title: "React Tutorial for Beginners - Programming with Mosh",
        url: "https://www.youtube.com/watch?v=Ke90Tje7VS0",
        description: "Complete React tutorial covering components, hooks, and modern React patterns",
      },
    ],
    articles: [
      {
        title: "W3Schools - Web Development Tutorials",
        url: "https://www.w3schools.com/",
        description: "Comprehensive tutorials for HTML, CSS, JavaScript, and web frameworks",
      },
      {
        title: "CSS-Tricks - Advanced CSS Techniques",
        url: "https://css-tricks.com/",
        description: "Advanced CSS tutorials, tips, and tricks for modern web development",
      },
      {
        title: "JavaScript.info - Modern JavaScript Tutorial",
        url: "https://javascript.info/",
        description: "In-depth modern JavaScript tutorial covering ES6+ features and best practices",
      },
    ],
    projects: [
      {
        title: "Responsive Portfolio Website",
        url: "https://github.com/bedimcode/responsive-portfolio-website-Alexa",
        description: "Build a fully responsive portfolio website with modern CSS and JavaScript",
      },
      {
        title: "Weather App with API Integration",
        url: "https://github.com/webdevtrick/JavaScript-Weather-App",
        description: "Create a weather application using JavaScript and external weather APIs",
      },
      {
        title: "Social Media Dashboard",
        url: "https://github.com/john-smilga/react-projects/tree/master/14-cart",
        description: "Build a social media dashboard with React and state management",
      },
    ],
    certifications: [
      {
        title: "FreeCodeCamp Responsive Web Design Certification",
        url: "https://www.freecodecamp.org/learn/responsive-web-design/",
        description: "Free certification covering HTML, CSS, responsive design, and accessibility - 300 hours",
      },
      {
        title: "Google UX Design Professional Certificate",
        url: "https://www.coursera.org/professional-certificates/google-ux-design",
        description: "6-month program covering user experience design and prototyping tools",
      },
      {
        title: "Adobe Certified Expert (ACE) - Web Authoring",
        url: "https://www.adobe.com/training/certification.html",
        description: "Official Adobe certification for web design and development tools - $150 exam",
      },
    ],
  },
  "product manager": {
    videos: [
      {
        title: "Product Management Fundamentals - Google",
        url: "https://www.coursera.org/learn/product-management-fundamentals",
        description: "Google's comprehensive course on product strategy, development, and launch",
      },
      {
        title: "Agile Product Management - University of Virginia",
        url: "https://www.coursera.org/specializations/agile-development",
        description: "4-course specialization covering agile methodologies and product development",
      },
      {
        title: "Product Analytics and A/B Testing",
        url: "https://www.youtube.com/watch?v=BhA1_9oa2z0",
        description: "Learn product analytics, metrics, and A/B testing for data-driven decisions",
      },
    ],
    articles: [
      {
        title: "Product Management Insider - Complete Guide",
        url: "https://productmanagementinsider.com/",
        description: "Comprehensive resource for product management best practices and frameworks",
      },
      {
        title: "Mind the Product - PM Community",
        url: "https://www.mindtheproduct.com/",
        description: "Leading product management community with articles, events, and resources",
      },
      {
        title: "First Round Review - Product Strategy",
        url: "https://review.firstround.com/",
        description: "In-depth articles on product strategy from successful startup founders and PMs",
      },
    ],
    projects: [
      {
        title: "Product Requirements Document (PRD) Template",
        url: "https://github.com/ProductHired/product-requirements-document-template",
        description: "Create comprehensive PRDs for new product features and initiatives",
      },
      {
        title: "User Journey Mapping Exercise",
        url: "https://www.figma.com/community/file/806284756634085456",
        description: "Map user journeys and identify pain points in product experiences",
      },
      {
        title: "Product Roadmap Planning Tool",
        url: "https://github.com/ProductPlan/roadmap-templates",
        description: "Build strategic product roadmaps with prioritization frameworks",
      },
    ],
    certifications: [
      {
        title: "Google Project Management Professional Certificate",
        url: "https://www.coursera.org/professional-certificates/google-project-management",
        description: "6-month program covering project management fundamentals and Agile methodologies",
      },
      {
        title: "Certified Scrum Product Owner (CSPO)",
        url: "https://www.scrumalliance.org/get-certified/product-owner-track/certified-scrum-product-owner",
        description: "Official Scrum Alliance certification for product owners - $1,000-1,500 course fee",
      },
      {
        title: "Product Management Certificate - UC Berkeley",
        url: "https://executive.berkeley.edu/programs/product-management",
        description: "Executive education program from UC Berkeley covering product strategy and execution",
      },
    ],
  },
  "devops engineer": {
    videos: [
      {
        title: "DevOps Engineering Course - FreeCodeCamp",
        url: "https://www.youtube.com/watch?v=j5Zsa_eOXeY",
        description: "4-hour comprehensive DevOps course covering CI/CD, Docker, Kubernetes, and AWS",
      },
      {
        title: "Docker Tutorial for Beginners - TechWorld with Nana",
        url: "https://www.youtube.com/watch?v=3c-iBn73dDE",
        description: "Complete Docker tutorial covering containers, images, and orchestration",
      },
      {
        title: "Kubernetes Course - Kubernetes Academy",
        url: "https://www.youtube.com/watch?v=X48VuDVv0do",
        description: "Complete Kubernetes course from basics to advanced cluster management",
      },
    ],
    articles: [
      {
        title: "The DevOps Handbook - Gene Kim",
        url: "https://itrevolution.com/the-devops-handbook/",
        description: "Comprehensive guide to DevOps principles, practices, and cultural transformation",
      },
      {
        title: "AWS DevOps Blog - Best Practices",
        url: "https://aws.amazon.com/blogs/devops/",
        description: "Official AWS blog covering DevOps tools, practices, and case studies",
      },
      {
        title: "DevOps.com - Industry News and Tutorials",
        url: "https://devops.com/",
        description: "Latest DevOps news, tutorials, and best practices from industry experts",
      },
    ],
    projects: [
      {
        title: "CI/CD Pipeline with Jenkins and Docker",
        url: "https://github.com/wardviaene/jenkins-course",
        description: "Build automated CI/CD pipelines using Jenkins, Docker, and Kubernetes",
      },
      {
        title: "Infrastructure as Code with Terraform",
        url: "https://github.com/terraform-providers/terraform-provider-aws",
        description: "Manage cloud infrastructure using Terraform and Infrastructure as Code principles",
      },
      {
        title: "Monitoring Stack with Prometheus and Grafana",
        url: "https://github.com/prometheus/prometheus",
        description: "Set up comprehensive monitoring and alerting for applications and infrastructure",
      },
    ],
    certifications: [
      {
        title: "AWS Certified DevOps Engineer - Professional",
        url: "https://aws.amazon.com/certification/certified-devops-engineer-professional/",
        description: "Advanced AWS certification for DevOps practices and automation - $300 exam fee",
      },
      {
        title: "Certified Kubernetes Administrator (CKA)",
        url: "https://www.cncf.io/certification/cka/",
        description: "Cloud Native Computing Foundation certification for Kubernetes administration - $375 exam",
      },
      {
        title: "Docker Certified Associate (DCA)",
        url: "https://training.mirantis.com/dca-certification-exam/",
        description: "Official Docker certification for containerization and orchestration - $195 exam fee",
      },
    ],
  },
}

export function findRelevantResources(query: string, type: "videos" | "articles" | "projects" | "certifications") {
  const queryLower = query.toLowerCase()
  const results: Array<{ title: string; url: string; description: string }> = []

  // Search through the database for relevant resources
  Object.entries(freeResourcesDB).forEach(([category, resources]) => {
    if (
      queryLower.includes(category) ||
      category.includes(queryLower.split(" ")[0]) ||
      queryLower.includes(category.replace(" ", "")) ||
      category.split(" ").some((word) => queryLower.includes(word))
    ) {
      results.push(...resources[type])
    }
  })

  // Additional keyword matching for better results
  const keywords = queryLower.split(" ")
  if (results.length === 0) {
    Object.entries(freeResourcesDB).forEach(([category, resources]) => {
      if (
        keywords.some(
          (keyword) =>
            category.includes(keyword) ||
            (keyword.includes("dev") && category.includes("development")) ||
            (keyword.includes("eng") && category.includes("engineer")) ||
            (keyword.includes("ml") && category.includes("machine")) ||
            (keyword.includes("ai") && category.includes("machine")),
        )
      ) {
        results.push(...resources[type])
      }
    })
  }

  // If still no specific matches, return general programming resources
  if (results.length === 0) {
    const generalResources = {
      videos: [
        {
          title: `${query} Complete Tutorial - Programming with Mosh`,
          url: `https://www.youtube.com/results?search_query=${encodeURIComponent(query + " complete tutorial programming")}`,
          description: `Comprehensive ${query} tutorial covering fundamentals to advanced concepts`,
        },
        {
          title: `${query} Crash Course - Traversy Media`,
          url: `https://www.youtube.com/results?search_query=${encodeURIComponent(query + " crash course traversy")}`,
          description: `Quick start guide to ${query} with practical examples and projects`,
        },
        {
          title: `${query} Full Course - FreeCodeCamp`,
          url: `https://www.youtube.com/results?search_query=${encodeURIComponent(query + " full course freecodecamp")}`,
          description: `Complete ${query} course with hands-on coding exercises`,
        },
      ],
      articles: [
        {
          title: `${query} Documentation and Guides`,
          url: `https://developer.mozilla.org/en-US/search?q=${encodeURIComponent(query)}`,
          description: `Official documentation and comprehensive guides for ${query}`,
        },
        {
          title: `${query} Best Practices - Dev.to`,
          url: `https://dev.to/search?q=${encodeURIComponent(query)}`,
          description: `Community-driven articles and best practices for ${query}`,
        },
        {
          title: `${query} Tutorial - GeeksforGeeks`,
          url: `https://www.geeksforgeeks.org/?s=${encodeURIComponent(query)}`,
          description: `Step-by-step tutorials and examples for ${query}`,
        },
      ],
      projects: [
        {
          title: `${query} Project Ideas - GitHub`,
          url: `https://github.com/search?q=${encodeURIComponent(query + " projects")}`,
          description: `Open-source projects and ideas related to ${query}`,
        },
        {
          title: `Build ${query} Application - Tutorial`,
          url: `https://github.com/topics/${encodeURIComponent(query.replace(" ", "-"))}`,
          description: `Step-by-step guide to building applications with ${query}`,
        },
        {
          title: `${query} Portfolio Projects`,
          url: `https://github.com/search?q=${encodeURIComponent(query + " portfolio")}`,
          description: `Portfolio-worthy projects showcasing ${query} skills`,
        },
      ],
      certifications: [
        {
          title: `Professional ${query} Certification - Coursera`,
          url: `https://www.coursera.org/search?query=${encodeURIComponent(query + " certification")}`,
          description: `Industry-recognized certifications for ${query} with financial aid available`,
        },
        {
          title: `${query} Certification Path - Pluralsight`,
          url: `https://www.pluralsight.com/search?q=${encodeURIComponent(query)}`,
          description: `Structured learning path with certification for ${query} skills`,
        },
        {
          title: `${query} Professional Certificate - edX`,
          url: `https://www.edx.org/search?q=${encodeURIComponent(query)}`,
          description: `University-level certification programs for ${query} from top institutions`,
        },
      ],
    }
    results.push(...generalResources[type])
  }

  // Return top 3 results
  return results.slice(0, 3)
}

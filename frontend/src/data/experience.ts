export type Job = {
  id: string
  company: string
  role: string
  period: string // shown on the page
  start: number // position on the career trace, in years (2022.5 = mid-2022)
  end: number | null // null = current job
  openStart?: boolean // start date not stated: the bar fades in
  metric?: { value: string; label: string } // must come from the bullets below
  summary: string[]
}

export const experience: Job[] = [
  {
    id: 'mphasis',
    company: 'Mphasis',
    role: 'Senior Software Engineer',
    period: 'Present',
    start: 2025,
    end: null,
    openStart: true,
    metric: { value: '60M+', label: 'transactions a day on the platform' },
    summary: [
      'Work on a high-throughput, event-driven banking platform processing 60M+ transactions daily across multiple Java and Spring Boot applications.',
      'Contribute to Spring Boot version upgrades across production services, ensuring stable and uninterrupted deployments.',
      'Debug and troubleshoot APIs and backend services to identify and resolve application issues.',
      'Perform performance and load testing using JMeter and BlazeMeter, analyzing system behavior under load and supporting capacity planning and scalability decisions.',
      'Work with containerized applications and observability tools including Splunk, Grafana, and Dynatrace.'
    ]
  },
  {
    id: 'ibm',
    company: 'IBM',
    role: 'Software Engineer',
    period: '2024',
    start: 2024.5,
    end: 2025,
    summary: [
      'Delivered core platform features using Java and Vert.x, with Docker-based containerization and deployments on Red Hat OpenShift on AWS (ROSA).',
      'Worked with custom deployment YAML, Artifactory-managed container images, Jenkins-driven CI/CD pipelines, and centralized logging for troubleshooting.',
      'Set up SRE tooling on ROSA, including Grafana dashboards and an automated test runner that continuously checks pod health and identifies unhealthy services.',
      'Integrated a control plane that registers applications at runtime and tracks event-level metrics, including latency, throughput, and error rates, providing real-time visibility into event health.',
      'Built React-based UI features for an event endpoint management platform.'
    ]
  },
  {
    id: 'ibs',
    company: 'IBS Software',
    role: 'Engineer L3 / Senior Engineer',
    period: '2023–2024',
    start: 2023.5,
    end: 2024.5,
    metric: { value: '90%+', label: 'test coverage kept across owned services' },
    summary: [
      'Built and shipped a price display feature targeting a high-conversion customer segment identified through homepage-to-checkout behavior. Used feature flags and controlled experiments to enable independent feature activation without requiring deployments.',
      'Maintained 90%+ test coverage across owned services, targeting a 95% coverage bar for new classes.',
      'Implemented changes across 5–6 backend services using Kotlin, Java, and Spring Boot.',
      'Used shadow testing and A/B experiments to identify logic mismatches between legacy and new implementations before exposing changes to production traffic.',
      'Monitored blue-green deployments using Splunk and Datadog, identifying error spikes and triggering rollbacks to prevent customer impact.',
      'Owned the end-to-end integration of a centralized configuration store, addressing cold-start gaps caused by transient Caffeine cache dependencies by implementing initial configuration loading.'
    ]
  },
  {
    id: 'cognizant',
    company: 'Cognizant',
    role: 'Programmer Analyst',
    period: '2022–2023',
    start: 2022.5,
    end: 2023.5,
    metric: { value: '10% → 85%', label: 'test coverage, built from the ground up' },
    summary: [
      'Modernized the UI of a legacy Java and Thymeleaf application while extending backend functionality using Spring Boot and Hibernate, improving usability without requiring a complete rewrite.',
      'Improved test coverage from approximately 10% to 85% by building a JUnit 5 and Mockito test suite from the ground up.',
      'Strengthened code quality practices using JaCoCo and SonarQube, introducing measurable coverage and code-quality standards.',
      'Investigated a data integrity issue and corrected the underlying mapping logic to prevent downstream data inconsistencies.'
    ]
  },
  {
    id: 'tcs',
    company: 'TCS',
    role: 'System Engineer',
    period: '2020–2022',
    start: 2020,
    end: 2022.5,
    summary: [
      'Developed custom Java modules and automation scripts to extend IBM Maximo functionality for client-specific business requirements.',
      'Owned the end-to-end implementation of Maximo Scheduler and Scheduler Optimizer, from development through production deployment, for a major water utility client in Melbourne.',
      'Led IBM Maximo and WebSphere upgrades across multiple environments while maintaining client operations.',
      'Managed end-to-end release activities, including change presentations, ServiceNow change requests, cross-team coordination, deployment monitoring, and post-deployment validation across 4–5 client environments and dedicated development environments.',
      'Diagnosed a heap-size-related deployment pipeline failure and manually executed the failing deployment step, avoiding a complete pipeline rerun and keeping the release on schedule.'
    ]
  }

  // Add Vidyatech after verifying the role, dates, and responsibilities.
];

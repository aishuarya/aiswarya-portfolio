/** What I do at work, in the order a change goes through it. */
export const delivery = {
  title: 'How I get a service to production',
  stages: [
    { name: 'Build', text: 'Java microservices with Spring Boot, and the tests that go with them.', tools: 'Java, Junit, Mockito, Spring Boot, Maven, Docker' },
    { name: 'Find the failures', text: 'Failure mode and effects analysis (FMEA): what could break, how bad it would be, and what to do about it first.', tools: 'FMEA' },
    { name: 'Test under load', text: 'Performance and load tests that show how the application behaves at peak, and how much capacity it needs.', tools: 'JMeter, BlazeMeter' },
    { name: 'Automate the release', text: 'CI/CD pipelines, including customised Jenkins, so releases are repeatable.', tools: 'Jenkins, CI/CD' },
    { name: 'Deploy and watch', text: 'Deployments on Kubernetes, followed through dashboards and logs until they are healthy.', tools: 'Kubernetes, Grafana, Splunk, Dynatrace' },
  ],
}

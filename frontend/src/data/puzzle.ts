/** The puzzle on the home page. Change the text here to set a new one. */
export const puzzle = {
  title: 'Fix the pod',
  intro: 'The checkout service went down during a sale, and customers can’t pay. Read what Kubernetes says, then choose what you would do.',
  service: 'checkout',
  status: 'CrashLoopBackOff',
  restarts: 7,
  facts: [
    ['Last state', 'Terminated: OOMKilled'],
    ['Exit code', '137'],
    ['Memory limit', '128Mi'],
  ],
  choices: [
    {
      label: 'Restart the pod',
      solved: false,
      pods: [{ status: 'OOMKilled', restarts: 8 }],
      result: 'It starts, takes traffic and runs out of memory again. A restart clears the symptom for a minute, not the cause.',
    },
    {
      label: 'Add more replicas',
      solved: false,
      pods: [{ status: 'CrashLoopBackOff', restarts: 8 }, { status: 'OOMKilled', restarts: 1 }, { status: 'OOMKilled', restarts: 1 }],
      result: 'Now three pods crash instead of one. Every copy has the same 128Mi limit.',
    },
    {
      label: 'Check memory use, then raise the limit',
      solved: true,
      pods: [{ status: 'Running', restarts: 0 }],
      result: 'Fixed. OOMKilled with exit code 137 means the container went over its memory limit. The service needs about 210Mi under load, so a 256Mi limit holds. If memory kept climbing after that, the next suspect would be a leak.',
    },
  ],
}

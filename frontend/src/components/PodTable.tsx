export type Pod = { name: string; status: string; restarts: number }

/** What `kubectl get pods` prints. Used by the terminal and the puzzle. */
export function PodTable({ pods }: { pods: Pod[] }) {
  return (
    <table className="pods">
      <thead><tr><th>NAME</th><th>STATUS</th><th>RESTARTS</th></tr></thead>
      <tbody>
        {pods.map((pod) => (
          <tr key={pod.name}><td>{pod.name}</td><td className={pod.status === 'Running' ? 'good' : 'bad'}>{pod.status}</td><td>{pod.restarts}</td></tr>
        ))}
      </tbody>
    </table>
  )
}

export default function TaskList({ tasks }) {
  return (
    <div className="container py-4">
      <h1 className="h4 mb-3">Daftar Tugas</h1>

      <div className="table-responsive bg-white rounded border">
        <table className="table table-striped mb-0">
          <thead className="table-light">
            <tr>
              <th>No</th>
              <th>Nama Tugas</th>
              <th>Tenggat</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task, index) => (
              <tr key={task.id}>
                <td>{index + 1}</td>
                <td>{task.judul}</td>
                <td>{task.tenggat}</td>
                <td>
                  <span
                    className={`badge ${
                      task.status === 'Selesai' ? 'text-bg-success' : 'text-bg-warning'
                    }`}
                  >
                    {task.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

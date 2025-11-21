import Sidebar from "../components/Sidebar";

export default function Dashboard() {
  return (
    <div className="d-flex">
      <Sidebar />
      <div className="flex-grow-1 p-4">
        <h2>Dashboard Overview</h2>
        <div className="row my-4">
          <div className="col-md-4">
            <div className="card text-white bg-primary mb-3">
              <div className="card-body">
                <h5 className="card-title">Total Students</h5>
                <p className="card-text fs-4">120</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card text-white bg-success mb-3">
              <div className="card-body">
                <h5 className="card-title">Total Bonds</h5>
                <p className="card-text fs-4">65</p>
              </div>
            </div>
          </div>
        </div>
        <p className="text-secondary">
          Welcome to the Bond Information Management System Dashboard.
        </p>
      </div>
    </div>
  );
}

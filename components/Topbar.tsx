export default function Topbar({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="bg-white border-bottom px-4 py-3 d-flex justify-content-between align-items-center sticky-top shadow-sm z-3">
      <div>
        <h4 className="fw-bold mb-1 text-dark">{title}</h4>
        <p className="text-body-secondary small mb-0">{subtitle}</p>
      </div>
      
      <div className="d-flex align-items-center gap-3">
        <div className="position-relative">
          <input 
            type="text" 
            className="form-control bg-light border-0 rounded-pill ps-4 pe-5 py-2" 
            placeholder="Search..." 
            style={{ width: '250px' }}
          />
          <i className="bi bi-search position-absolute top-50 translate-middle-y end-0 me-3 text-secondary"></i>
        </div>
        
        <button className="btn btn-light rounded-circle p-2 d-flex align-items-center justify-content-center position-relative border-0 shadow-sm" style={{ width: 40, height: 40 }}>
          <i className="bi bi-bell bg-light text-dark fs-5"></i>
          <span className="position-absolute top-0 start-100 translate-middle p-1 bg-danger border border-light rounded-circle">
            <span className="visually-hidden">New alerts</span>
          </span>
        </button>
      </div>
    </div>
  );
}

import Link from 'next/link';

export default function Sidebar() {
  return (
    <div 
      className="d-flex flex-column flex-shrink-0 p-3 bg-white border-end position-fixed h-100 shadow-sm" 
      style={{ width: '260px', left: 0, top: 0, zIndex: 1000 }}
    >
      <Link href="/" className="d-flex align-items-center mb-4 mt-2 me-md-auto link-dark text-decoration-none px-2 gap-2">
        <div className="bg-primary text-white rounded p-2 d-flex align-items-center justify-content-center" style={{ width: 36, height: 36 }}>
          <i className="bi bi-box-seam fs-5"></i>
        </div>
        <span className="fs-4 fw-bold text-dark">MyApp</span>
      </Link>
      
      <ul className="nav nav-pills flex-column mb-auto gap-1">
        <li className="nav-item">
          <Link href="/dashboard" className="nav-link active d-flex align-items-center gap-3 py-2 px-3 fw-medium rounded-3" aria-current="page">
            <i className="bi bi-grid-1x2-fill fs-5"></i>
            Dashboard
          </Link>
        </li>
        <li>
          <Link href="/orders" className="nav-link text-body-secondary d-flex align-items-center gap-3 py-2 px-3 fw-medium rounded-3 hover-bg-light">
            <i className="bi bi-cart fs-5"></i>
            Orders
          </Link>
        </li>
        <li>
          <Link href="/products" className="nav-link text-body-secondary d-flex align-items-center gap-3 py-2 px-3 fw-medium rounded-3 hover-bg-light">
            <i className="bi bi-box fs-5"></i>
            Products
          </Link>
        </li>
        <li>
          <Link href="/customers" className="nav-link text-body-secondary d-flex align-items-center gap-3 py-2 px-3 fw-medium rounded-3 hover-bg-light">
            <i className="bi bi-people fs-5"></i>
            Customers
          </Link>
        </li>
        <li>
          <Link href="/analytics" className="nav-link text-body-secondary d-flex align-items-center gap-3 py-2 px-3 fw-medium rounded-3 hover-bg-light">
            <i className="bi bi-graph-up fs-5"></i>
            Analytics
          </Link>
        </li>
      </ul>
      
      <hr className="text-secondary" />
      
      <div className="mt-3 px-2 d-flex align-items-center gap-3 pb-2">
        <div className="rounded-circle overflow-hidden bg-secondary text-white d-flex align-items-center justify-content-center" style={{ width: 40, height: 40, fontSize: '1.2rem' }}>
          J
        </div>
        <div className="d-flex flex-column">
          <span className="fw-semibold text-dark" style={{ fontSize: '0.9rem' }}>Jane Doe</span>
          <span className="text-body-secondary" style={{ fontSize: '0.8rem' }}>Admin</span>
        </div>
      </div>
    </div>
  );
}

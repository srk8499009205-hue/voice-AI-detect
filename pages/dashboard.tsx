import Sidebar from '@/components/Sidebar'
import Topbar from '@/components/Topbar'

const stats = [
  { label: 'Total Revenue', value: '$48,295', change: '+12.5%', icon: 'bi-currency-dollar', color: '#4f46e5', bg: '#ede9fe' },
  { label: 'Active Users',  value: '3,842',   change: '+8.1%',  icon: 'bi-people-fill',     color: '#0891b2', bg: '#e0f2fe' },
  { label: 'New Orders',    value: '1,257',   change: '+3.7%',  icon: 'bi-bag-check-fill',  color: '#059669', bg: '#d1fae5' },
  { label: 'Support Tickets', value: '64',    change: '-5.2%',  icon: 'bi-headset',         color: '#dc2626', bg: '#fee2e2' },
]

const orders = [
  { id: '#ORD-0081', customer: 'Alice Johnson', product: 'Pro Plan',     amount: '$99',  status: 'Completed' },
  { id: '#ORD-0080', customer: 'Bob Martinez',  product: 'Starter Plan', amount: '$29',  status: 'Pending'   },
  { id: '#ORD-0079', customer: 'Clara Smith',   product: 'Enterprise',   amount: '$499', status: 'Completed' },
  { id: '#ORD-0078', customer: 'David Lee',     product: 'Pro Plan',     amount: '$99',  status: 'Cancelled' },
  { id: '#ORD-0077', customer: 'Eva Chen',      product: 'Starter Plan', amount: '$29',  status: 'Completed' },
]

const badge: Record<string, string> = {
  Completed: 'text-success bg-success-subtle',
  Pending:   'text-warning bg-warning-subtle',
  Cancelled: 'text-danger bg-danger-subtle',
}

export default function DashboardPage() {
  return (
    <div className="d-flex">
      <Sidebar />
      <div style={{ marginLeft: 260, flex: 1 }}>
        <Topbar title="Dashboard" subtitle="Monday, March 9, 2024" />
        <div className="p-4">

          {/* Welcome banner */}
          <div className="card border-0 rounded-3 text-white mb-4"
            style={{ background: 'linear-gradient(135deg,#4f46e5,#7c3aed)' }}>
            <div className="card-body p-4">
              <p className="mb-1 small opacity-75">Good morning 👋</p>
              <h5 className="fw-bold mb-1">Welcome back, Jane!</h5>
              <p className="small opacity-75 mb-0">Here's what's happening with your store today.</p>
            </div>
          </div>

          {/* Stat cards */}
          <div className="row g-3 mb-4">
            {stats.map((s) => (
              <div key={s.label} className="col-12 col-sm-6 col-xl-3">
                <div className="card border-0 shadow-sm rounded-3">
                  <div className="card-body p-4">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div>
                        <p className="text-muted small mb-1">{s.label}</p>
                        <h4 className="fw-bold mb-0">{s.value}</h4>
                      </div>
                      <div className="rounded-3 d-flex align-items-center justify-content-center"
                        style={{ width:48, height:48, background:s.bg, color:s.color, fontSize:'1.3rem' }}>
                        <i className={`bi ${s.icon}`} />
                      </div>
                    </div>
                    <span className={`badge rounded-pill ${s.change.startsWith('+') ? 'text-success bg-success-subtle' : 'text-danger bg-danger-subtle'}`}>
                      <i className={`bi bi-arrow-${s.change.startsWith('+') ? 'up' : 'down'} me-1`} />
                      {s.change}
                    </span>
                    <span className="text-muted small ms-1">vs last month</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Orders table */}
          <div className="card border-0 shadow-sm rounded-3">
            <div className="card-header bg-white border-bottom py-3 px-4 d-flex justify-content-between align-items-center">
              <h6 className="fw-bold mb-0">Recent Orders</h6>
              <button className="btn btn-sm btn-outline-primary">View All</button>
            </div>
            <div className="table-responsive">
              <table className="table table-hover mb-0 align-middle">
                <thead className="table-light">
                  <tr>
                    <th className="px-4 py-3 small text-muted fw-semibold">Order ID</th>
                    <th className="py-3 small text-muted fw-semibold">Customer</th>
                    <th className="py-3 small text-muted fw-semibold">Product</th>
                    <th className="py-3 small text-muted fw-semibold">Amount</th>
                    <th className="py-3 small text-muted fw-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o.id}>
                      <td className="px-4 py-3 text-primary fw-semibold small">{o.id}</td>
                      <td className="py-3 small">{o.customer}</td>
                      <td className="py-3 small text-muted">{o.product}</td>
                      <td className="py-3 fw-semibold small">{o.amount}</td>
                      <td className="py-3">
                        <span className={`badge rounded-pill px-2 py-1 small ${badge[o.status]}`}>{o.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
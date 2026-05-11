'use client';

import React, { useState } from 'react';
import { Search, Eye, Edit3, MoreHorizontal, ChevronLeft, ChevronRight, Filter } from 'lucide-react';
import StatusBadge from '@/components/ui/StatusBadge';
import Link from 'next/link';

// Backend integration point: fetch recent bookings from /api/consignments?limit=10&sort=createdAt:desc
const bookings = [
  { id: 'con-001', awb: 'AWB-MUM-20260510-0218', consignor: 'Tata Motors Ltd', consignee: 'Rajesh Auto Parts', origin: 'Mumbai', destination: 'Pune', weight: '12.4 kg', service: 'Express', amount: '₹840', status: 'in_transit' as const, date: '10/05/26', pieces: 3 },
  { id: 'con-002', awb: 'AWB-MUM-20260510-0217', consignor: 'Flipkart Logistics', consignee: 'Anita Sharma', origin: 'Mumbai', destination: 'Nashik', weight: '2.1 kg', service: 'Standard', amount: '₹220', status: 'out_for_delivery' as const, date: '10/05/26', pieces: 1 },
  { id: 'con-003', awb: 'AWB-MUM-20260510-0216', consignor: 'Mahindra & Mahindra', consignee: 'Suresh Traders', origin: 'Mumbai', destination: 'Ahmedabad', weight: '28.6 kg', service: 'Cargo', amount: '₹1,840', status: 'booked' as const, date: '10/05/26', pieces: 7 },
  { id: 'con-004', awb: 'AWB-DEL-20260510-0089', consignor: 'Amazon India', consignee: 'Priya Mehta', origin: 'Delhi', destination: 'Jaipur', weight: '0.8 kg', service: 'Express', amount: '₹185', status: 'delivered' as const, date: '09/05/26', pieces: 1 },
  { id: 'con-005', awb: 'AWB-BLR-20260510-0134', consignor: 'Infosys Ltd', consignee: 'TechPark Solutions', origin: 'Bangalore', destination: 'Hyderabad', weight: '5.2 kg', service: 'Express', amount: '₹460', status: 'in_transit' as const, date: '09/05/26', pieces: 2 },
  { id: 'con-006', awb: 'AWB-CHE-20260510-0067', consignor: 'Ashok Leyland', consignee: 'Parts Depot Chennai', origin: 'Chennai', destination: 'Coimbatore', weight: '44.0 kg', service: 'Cargo', amount: '₹2,200', status: 'picked_up' as const, date: '09/05/26', pieces: 12 },
  { id: 'con-007', awb: 'AWB-MUM-20260509-0198', consignor: 'Reliance Retail', consignee: 'Kiran Stores', origin: 'Mumbai', destination: 'Surat', weight: '8.9 kg', service: 'Standard', amount: '₹580', status: 'rto' as const, date: '09/05/26', pieces: 4 },
  { id: 'con-008', awb: 'AWB-DEL-20260509-0081', consignor: 'Meesho Inc', consignee: 'Sunita Kumari', origin: 'Delhi', destination: 'Lucknow', weight: '1.4 kg', service: 'Standard', amount: '₹195', status: 'delivered' as const, date: '09/05/26', pieces: 1 },
  { id: 'con-009', awb: 'AWB-HYD-20260509-0042', consignor: 'Dr Reddys Labs', consignee: 'MedPoint Pharma', origin: 'Hyderabad', destination: 'Vijayawada', weight: '3.8 kg', service: 'Express', amount: '₹380', status: 'in_transit' as const, date: '09/05/26', pieces: 2 },
  { id: 'con-010', awb: 'AWB-MUM-20260508-0042', consignor: 'HDFC Securities', consignee: 'Vikram Nair', origin: 'Mumbai', destination: 'Kochi', weight: '0.3 kg', service: 'Express', amount: '₹310', status: 'rto' as const, date: '08/05/26', pieces: 1 },
];

const serviceColors: Record<string, string> = {
  Express: 'bg-purple-100 text-purple-700',
  Standard: 'bg-slate-100 text-slate-700',
  Cargo: 'bg-amber-100 text-amber-700',
};

export default function RecentBookingsTable() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [perPage] = useState(8);

  const filtered = bookings.filter(
    (b) =>
      b.awb.toLowerCase().includes(search.toLowerCase()) ||
      b.consignor.toLowerCase().includes(search.toLowerCase()) ||
      b.consignee.toLowerCase().includes(search.toLowerCase()) ||
      b.destination.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="card-base overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-border">
        <div>
          <h3 className="section-header">Recent Bookings</h3>
          <p className="text-xs text-muted-foreground mt-0.5">{filtered.length} consignments</p>
        </div>
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-2 bg-muted rounded-lg px-3 py-2">
            <Search size={14} className="text-muted-foreground flex-shrink-0" />
            <input
              type="text"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search AWB, customer..."
              className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none w-44"
            />
          </div>
          <button className="btn-ghost py-2 text-xs">
            <Filter size={14} />
            Filter
          </button>
          <Link href="/booking-entry" className="btn-primary py-2 text-xs">
            + New Booking
          </Link>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full min-w-[900px]">
          <thead>
            <tr>
              {['AWB Number', 'Consignor', 'Consignee', 'Route', 'Wt / Pcs', 'Service', 'Amount', 'Status', 'Date', ''].map((col) => (
                <th key={`col-${col || 'actions'}`} className="table-header-cell whitespace-nowrap">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={10} className="py-16 text-center text-sm text-muted-foreground">
                  No bookings match your search
                </td>
              </tr>
            ) : (
              paginated.map((b) => (
                <tr key={b.id} className="table-row-hover group">
                  <td className="table-cell">
                    <span className="font-mono text-xs font-semibold text-primary">{b.awb}</span>
                  </td>
                  <td className="table-cell">
                    <p className="text-sm font-medium text-foreground truncate max-w-[140px]">{b.consignor}</p>
                  </td>
                  <td className="table-cell">
                    <p className="text-sm text-muted-foreground truncate max-w-[120px]">{b.consignee}</p>
                  </td>
                  <td className="table-cell">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <span className="font-medium text-foreground">{b.origin}</span>
                      <span>→</span>
                      <span>{b.destination}</span>
                    </div>
                  </td>
                  <td className="table-cell">
                    <p className="text-xs font-tabular">{b.weight}</p>
                    <p className="text-2xs text-muted-foreground">{b.pieces} pcs</p>
                  </td>
                  <td className="table-cell">
                    <span className={`badge-status ${serviceColors[b.service] ?? 'bg-gray-100 text-gray-700'}`}>
                      {b.service}
                    </span>
                  </td>
                  <td className="table-cell">
                    <span className="text-sm font-semibold font-tabular">{b.amount}</span>
                  </td>
                  <td className="table-cell">
                    <StatusBadge status={b.status} size="sm" />
                  </td>
                  <td className="table-cell">
                    <span className="text-xs text-muted-foreground font-tabular">{b.date}</span>
                  </td>
                  <td className="table-cell">
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-primary transition-colors"
                        title="View consignment details"
                      >
                        <Eye size={14} />
                      </button>
                      <button
                        className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                        title="Edit consignment"
                      >
                        <Edit3 size={14} />
                      </button>
                      <button
                        className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                        title="More actions"
                      >
                        <MoreHorizontal size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-5 py-3 border-t border-border">
        <p className="text-xs text-muted-foreground">
          Showing {Math.min((page - 1) * perPage + 1, filtered.length)}–{Math.min(page * perPage, filtered.length)} of {filtered.length} bookings
        </p>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft size={16} />
          </button>
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={`page-${i + 1}`}
              onClick={() => setPage(i + 1)}
              className={`w-7 h-7 rounded-md text-xs font-semibold transition-colors ${
                page === i + 1
                  ? 'bg-primary text-white' :'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              {i + 1}
            </button>
          ))}
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
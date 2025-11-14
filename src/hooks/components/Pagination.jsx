import React from "react";

export default function Pagination({
  page,
  totalPages,
  pageSize,
  totalFiltered,
  onPageChange,
  onPageSizeChange,
}) {
  return (
    <div className="pagination" style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 12 }}>
      <span>
        Rows per page:
        <select
          style={{ marginLeft: 6 }}
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
        >
          {[5, 10, 20, 50].map((n) => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
      </span>
      <span>
        Page {page} / {totalPages} (Total {totalFiltered})
      </span>
      <button disabled={page <= 1} onClick={() => onPageChange(page - 1)}>Prev</button>
      <button disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>Next</button>
    </div>
  );
}
// cpn phân trang tái sử dụng 


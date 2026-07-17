import React, { useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import data from './Data.js'

const TableData = props => {
  const [currentPage, setCurrentPage] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const recordPerPage = 5
  const lastIndex = currentPage * recordPerPage
  const firstIndex = lastIndex - recordPerPage
  const records = data.slice(firstIndex, lastIndex)
  const npage = Math.ceil(data.length / recordPerPage)
  
  // Show loading animation when page changes
  useEffect(() => {
    setIsLoading(true)
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 300)
    return () => clearTimeout(timer)
  }, [currentPage])
  
  // Show only 5 page numbers at a time
  const getPageNumbers = () => {
    const delta = 2
    const left = currentPage - delta
    const right = currentPage + delta + 1
    const range = []
    
    for (let i = Math.max(1, left); i < Math.min(npage + 1, right); i++) {
      range.push(i)
    }
    return range
  }
  
  const pageNumbers = getPageNumbers()

  const prePage = () => {
    if (currentPage !== 1) {
      setCurrentPage(currentPage - 1)
    }
  }

  const nextPage = () => {
    if (currentPage !== npage) {
      setCurrentPage(currentPage + 1)
    }
  }

  const changePage = (n) => {
    setCurrentPage(n)
  }

  return (
    <div style={{ padding: '10px', display: 'flex', flexDirection: 'column' }}>
      <style>{`
        @keyframes moveRight {
          0% {
            transform: translateX(-20px);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateX(20px);
            opacity: 0;
          }
        }
      `}</style>
      <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
        <div style={{ flex: 1 }}>
          {isLoading ? (
            <div style={{ height: '350px', border: '1px solid #ddd', padding: '10px', borderRadius: '4px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#007bff', animation: 'moveRight 1s infinite' }}>
                {'>>'}&nbsp;{'>'}
              </div>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '15px', height: '350px', overflowY: 'auto', border: '1px solid #ddd', padding: '10px', borderRadius: '4px' }}>
              <div style={{ gridColumn: '1 / -1', display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '15px', position: 'sticky', top: 0, backgroundColor: '#f0f0f0', padding: '10px', marginBottom: '10px', border: '1px solid #333', borderRadius: '4px', fontWeight: 'bold', zIndex: 10 }}>
                <div style={{ textAlign: 'center', color: '#333' }}>ID</div>
                <div style={{ textAlign: 'center', color: '#333' }}>Name</div>
                <div style={{ textAlign: 'center', color: '#333' }}>Email</div>
                <div style={{ textAlign: 'center', color: '#333' }}>Phone</div>
                <div style={{ textAlign: 'center', color: '#333' }}>Details</div>
              </div>
              {records.map((row) => (
                <div
                  key={row.id}
                  style={{
                    border: '1px solid #ddd',
                    padding: '12px',
                    backgroundColor: '#f9f9f9',
                    borderRadius: '4px',
                  }}
                >
                  <div style={{ marginBottom: '8px' }}>
                    <strong style={{ color: '#666', display: 'block', marginBottom: '3px' }}>ID:</strong>
                    <span>{row.id}</span>
                  </div>
                  <div style={{ marginBottom: '8px' }}>
                    <strong style={{ color: '#666', display: 'block', marginBottom: '3px' }}>Name:</strong>
                    <span>{row.name}</span>
                  </div>
                  <div style={{ marginBottom: '8px' }}>
                    <strong style={{ color: '#666', display: 'block', marginBottom: '3px' }}>Email:</strong>
                    <span>{row.email}</span>
                  </div>
                  <div>
                    <strong style={{ color: '#666', display: 'block', marginBottom: '3px' }}>Phone:</strong>
                    <span>{row.phone}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <nav style={{ marginTop: '20px' }}>
        <ul style={{ display: 'flex', gap: '5px', listStyle: 'none', padding: 0 }}>
          <li>
            <button
              onClick={prePage}
              style={{
                padding: '8px 12px',
                border: '1px solid #ddd',
                backgroundColor: currentPage === 1 ? '#e9ecef' : '#fff',
                cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                disabled: currentPage === 1,
              }}
              disabled={currentPage === 1}
            >
              Prev
            </button>
          </li>
          {pageNumbers.map((n, i) => (
            <li key={i}>
              <button
                onClick={() => changePage(n)}
                style={{
                  padding: '8px 12px',
                  border: '1px solid #ddd',
                  backgroundColor: currentPage === n ? '#007bff' : '#fff',
                  color: currentPage === n ? '#fff' : '#000',
                  cursor: 'pointer',
                  fontWeight: currentPage === n ? 'bold' : 'normal',
                }}
              >
                {n}
              </button>
            </li>
          ))}
          <li>
            <button
              onClick={nextPage}
              style={{
                padding: '8px 12px',
                border: '1px solid #ddd',
                backgroundColor: currentPage === npage ? '#e9ecef' : '#fff',
                cursor: currentPage === npage ? 'not-allowed' : 'pointer',
                disabled: currentPage === npage,
              }}
              disabled={currentPage === npage}
            >
              Next
            </button>
          </li>
        </ul>
      </nav>
      <p style={{ marginTop: '15px', textAlign: 'center' }}>
        Page {currentPage} of {npage}
      </p>
    </div>
  )
}


export default TableData
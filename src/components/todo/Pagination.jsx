import React from 'react';

const Pagination = ({ currentPage, totalPages, paginate }) => {
    return (
        <div className="pagination-footer">
            <button
                onClick={() => paginate(currentPage - 1)}
                disabled={currentPage === 1}
                className="pagination-arrow"
            >
                &laquo;
            </button>

            <div className="page-numbers">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
                    <button
                        key={number}
                        onClick={() => paginate(number)}
                        className={`page-number ${currentPage === number ? 'active' : ''}`}
                    >
                        {number}
                    </button>
                ))}
            </div>

            <button
                onClick={() => paginate(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="pagination-arrow"
            >
                &raquo;
            </button>
        </div>
    );
};

export default Pagination;

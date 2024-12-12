import React, { useEffect } from "react";
import PropTypes from "prop-types";

const Pagination= ({
  currentPage,
  totalCount,
  itemsPerPage = 25,
  paginationRange,
  onPageChange,
  onGoToFirstPage,
  onGoToLastPage,
}) => {
  // Helper functions to calculate item range display
  const calculateStartIndex = () => {
    if (currentPage === 1) {
      return totalCount === 0 ? 0 : 1;
    }
    return (currentPage - 1) * itemsPerPage + 1;
  };

  const calculateEndIndex = () => {
    return currentPage * itemsPerPage - 1 >= totalCount
      ? totalCount
      : currentPage * itemsPerPage;
  };
  return (
    <div className="d-flex justify-content-between pagination-ui align-item-center">
      <div className="mb-2 mt-2" style={{ alignSelf: "flex-end" }}>
        {`Showing ${calculateStartIndex()} to ${calculateEndIndex()} of ${totalCount} Entries`}
      </div>
      <div className="pagination-container">
        <div className="pagination-controls">
          <button
            className="pagination-button switchPage previousPage"
            onClick={onGoToFirstPage}
            disabled={currentPage === 1}
            title="Go to the first page"
          >
            {"|<<"}
          </button>
        </div>
        <div className="pagination-controls">
          <button
            className="pagination-button switchPage previousPage"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            {"<<"}
          </button>
        </div>
        <div className="pagination-pages">
          {paginationRange.map((page, index) => (
            <input
              key={index}
              type="button"
              value={page}
              className={`pagination-button pageNumber ${
                page === currentPage ? "active" : ""
              }`}
              onClick={() => onPageChange(page)}
            />
          ))}
        </div>
        <div>
          <button
            className="pagination-button switchPage nextPage"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={paginationRange[paginationRange.length - 1] === currentPage}
          >
            {">>"}
          </button>
        </div>
        <div className="pagination-controls">
          <button
            className="pagination-button switchPage nextPage"
            onClick={onGoToLastPage}
            disabled={paginationRange[paginationRange.length - 1] === currentPage}
            title="Go to the last page"
          >
            {">>|"}
          </button>
        </div>
      </div>
    </div>
  );
};

// PropTypes for type-checking
Pagination.propTypes = {
  currentPage: PropTypes.number.isRequired,
  totalCount: PropTypes.number.isRequired,
  itemsPerPage: PropTypes.number,
  paginationRange: PropTypes.arrayOf(PropTypes.number).isRequired,
  onPageChange: PropTypes.func.isRequired,
  onGoToFirstPage: PropTypes.func.isRequired,
  onGoToLastPage: PropTypes.func.isRequired,
};

export default Pagination;

import { useState, useMemo } from "react";

const useDefaultPagination = (apiResponse, itemsPerPage = 25) => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = useMemo(() => {
    return Math.ceil(apiResponse.length / itemsPerPage);
  }, [apiResponse, itemsPerPage]);

  const currentData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    return apiResponse.slice(start, end);
  }, [apiResponse, currentPage, itemsPerPage]);

  const nextPage = () => {
    setCurrentPage((prev) => (prev < totalPages ? prev + 1 : prev));
  };

  const prevPage = () => {
    setCurrentPage((prev) => (prev > 1 ? prev - 1 : prev));
  };

  const goToFirstPage = () => {
    setCurrentPage(1);
  };

  const goToLastPage = () => {
    setCurrentPage(totalPages);
  };

  return {
    // state values
    state:{
      currentData,
      currentPage,
      totalPages,
    },
    // navigation function
    handlers:{
      nextPage,
      prevPage,
      goToFirstPage,
      goToLastPage,
    }
  };
};

export default useDefaultPagination;
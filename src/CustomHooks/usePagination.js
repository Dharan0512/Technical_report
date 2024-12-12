import React, {useMemo} from 'react'
// const range = (start, end)=>{
//     let length = end -start + 1;
//     return Array.from({length},(_,idx)=>idx+start)
// }
// export const usePagination = ({
//     totalCount, 
//     pageSize,
//     siblingCount = 1,
//     currentPage
// }) => {
//     const paginationRange = useMemo(()=>{
//         const totalPageCount = Math.ceil(totalCount/pageSize)

//         const totalPageNumbers = siblingCount + 5;

//         // case 1
//         if(totalPageNumbers >= totalPageCount){
//             return range(1,totalPageCount)
//         }

//         const leftSiblingIndex = Math.max(currentPage - siblingCount, 1)
//         const rightSiblingIndex = Math.min(currentPage + siblingCount,  totalPageCount);

//         const shouldShowLeftDots = leftSiblingIndex > 2;
//         const shouldShowRightDots = rightSiblingIndex < totalPageCount - 2;

//         const firstPageIndex = 1
//         const lastPageIndex = totalPageCount;

//         // case 2
//         const DOTS = "..."
//         if(!shouldShowLeftDots && shouldShowRightDots){
//             let leftItemCount = 3 + 2 * siblingCount;
//             let leftRange = range(1, leftItemCount);

//             return [...leftRange, DOTS, totalPageCount]
//         }

//         // case 3
//         if(shouldShowLeftDots && !shouldShowRightDots){
//             let rightItemCount = 3 + 2 * siblingCount;
//             let rightRange = range(totalPageCount - rightItemCount + 1, totalPageCount)
//             return [rightItemCount, DOTS, ...rightRange]
//         }

//         // case 4
//         if(shouldShowLeftDots && shouldShowRightDots){
//             let middleRange = range(leftSiblingIndex, rightSiblingIndex);
//             return [firstPageIndex, DOTS,...middleRange,DOTS,lastPageIndex]
//         }
//     },[totalCount,pageSize,siblingCount,currentPage])
//     return paginationRange
// }



export const usePagination = ({ totalCount, pageSize, currentPage }) => {
  const calculateTotalPages = (totalCount, pageSize) =>
    Math.ceil(totalCount / pageSize);

  const generatePageNumbers = (totalPages) =>
    Array.from({ length: totalPages }, (_, idx) => idx + 1);

  const calculatePagesToShow = (totalPages, currentPage, pagesToShow) => {
    const halfPagesToShow = Math.floor(pagesToShow / 2);
    let startPage = Math.max(currentPage - halfPagesToShow, 1);
    let endPage = startPage + pagesToShow - 1;

    if (endPage > totalPages) {
      endPage = totalPages;
      startPage = Math.max(endPage - pagesToShow + 1, 1);
    }

    return range(startPage, endPage);
  };

  const range = (start, end) =>
    Array.from({ length: end - start + 1 }, (_, idx) => idx + start);

  const totalPages = useMemo(() => calculateTotalPages(totalCount, pageSize), [
    totalCount,
    pageSize,
  ]);

  const pagesToShow = 5;  

  const pageNumbers = useMemo(
    () => calculatePagesToShow(totalPages, currentPage, pagesToShow),
    [totalPages, currentPage, pagesToShow]
  );
  
  return pageNumbers;
};

export default usePagination
import { useCallback, useEffect, useRef, useState } from "react";

export const useListQuery = (pageKey) => {
  const [query, setQuery] = useState(null);
  const pageRef = useRef(pageKey);

  // Reset query when page changes
  useEffect(() => {
    if (pageRef.current !== pageKey) {
      setQuery(null);
      pageRef.current = pageKey;
    }
  }, [pageKey]);

  /**
   * Accepts ANY filter shape.
   * The hook does not interpret filters.
   */
  const applyQuery = useCallback((filters = {}) => {
    // if (!filters || Object.keys(filters).length === 0) return;

    setQuery({
      page: pageKey,
      filters,
      trigger: true,
      timestamp: Date.now(),
    });
  }, [pageKey]);


  const clearQuery = useCallback(() => {
    setQuery(null);
  }, []);

  return {
    query,
    filters: query?.filters || {},
    applyQuery,
    clearQuery,
    hasQuery: !!query?.trigger,
  };
};


// export const useListQueryContext = (pageKey) => {
//   const { state, dispatch } = useProjectContext();

//   const query = state.listQueries[pageKey] || null;

//   const applyQuery = (filters = {}) => {
//     if (!Object.keys(filters).length) return;

//     dispatch({
//       type: "SET_LIST_QUERY",
//       payload: {
//         pageKey,
//         query: {
//           filters,
//           trigger: true,
//           timestamp: Date.now(),
//         },
//       },
//     });
//   };

//   const clearQuery = () => {
//     dispatch({
//       type: "CLEAR_LIST_QUERY",
//       payload: { pageKey },
//     });
//   };

//   return {
//     query,
//     filters: query?.filters || {},
//     hasQuery: !!query?.trigger,
//     applyQuery,
//     clearQuery,
//   };
// };

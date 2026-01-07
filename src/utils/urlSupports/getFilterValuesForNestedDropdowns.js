
const getFilterValuesForNestedDropDown = (queryValue, dropdownOptions = []) => {
  if (!queryValue || !Array.isArray(dropdownOptions)) return [];

  const valueList = queryValue?.split(',').map(v => v.trim().toUpperCase());
  const matchedOptions = [];

  dropdownOptions.forEach(mainProduct => {
    const parentId = mainProduct.mainProductId;
    const parentLabel = mainProduct.mainProductName;

    const subProducts = Array.isArray(mainProduct.subProducts) ? mainProduct.subProducts : [];

    if (subProducts.length > 0) {
      // Process sub-products
      subProducts.forEach(sub => {
        const subId = (sub.id || "").toUpperCase();
        if (valueList.includes(subId)) {
          matchedOptions.push({
            value: sub.id,
            label: sub.name,
            parentId,
            parentLabel,
            isParent: false
          });
        }
      });
    } else {
      // Parentless product (standalone product)
      const parentValue = (parentId || "").toUpperCase();
      if (valueList.includes(parentValue)) {
        matchedOptions.push({
          value: parentId,
          label: parentLabel,
          isParent: true,
          hasNoChildren: true
        });
      }
    }
  });

  return matchedOptions;
};







export default getFilterValuesForNestedDropDown;
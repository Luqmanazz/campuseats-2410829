
export function updateRecentlyViewed(
  previousItems,
  item,
  vendorId,
  vendorName
) {
  const newEntry = {
    ...item,
    vendorId,
    vendorName,
  }

  const updatedItems = [
    newEntry,
    ...previousItems.filter(
      (previousItem) =>
        previousItem.id !== item.id ||
        previousItem.vendorId !== vendorId
    ),
  ]

  return updatedItems.slice(0, 5)
}

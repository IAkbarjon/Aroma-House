import { getDataRepository } from '../contexts/DataContext'

/**
 * @param {number} materialTypeId 
 * @param {number} productTypeId 
 * @param {number} materialQuantity 
 * @param {number} productHeight 
 * @param {number} productDiameter
 */
function calculateProductQuantity(
    materialTypeId, productTypeId, materialQuantity, productHeight, productDiameter
) {
    if (!(
        Number.isInteger(materialTypeId) &&
        Number.isInteger(productTypeId) &&
        Number.isFinite(materialQuantity) &&
        Number.isFinite(productHeight) &&
        Number.isFinite(productDiameter) &&
        materialQuantity > 0 &&
        materialTypeId > 0 &&
        productTypeId > 0 &&
        productHeight > 0 &&
        productDiameter > 0
    )) {
        console.log(Number.isInteger(materialTypeId))
        console.log(Number.isInteger(productTypeId))
        console.log(Number.isFinite(materialQuantity))
        console.log(Number.isFinite(productHeight))
        console.log(Number.isFinite(productDiameter))
        return -1
    }
   
    const dataRepository = getDataRepository()

    const materialLossesPercent = dataRepository.materialsTypes.find(t => t.id === materialTypeId)?.percent_of_losses ?? null
    const productCoefficient = dataRepository.productsTypes.find(t => t.id === productTypeId)?.coefficient ?? null

    if (!materialLossesPercent || !productCoefficient) {
        return -1
    }

    const rawMaterialsConsumption = productHeight * productDiameter * productCoefficient
    const usefulAmountOfRawMaterials = materialQuantity * (1 - materialLossesPercent)
    return Math.floor(usefulAmountOfRawMaterials / rawMaterialsConsumption)
}

export { calculateProductQuantity }

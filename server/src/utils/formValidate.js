/**
 * 
 * @param {object} bodyData 
 * @param {string[]} allowedFields 
 * @returns {boolean} 
 */
export function validateBodyFields(bodyData, allowedFields) {
    for (const field in bodyData) {
        if (!allowedFields.includes(field)) {
            return false
        }
    }
    return true
}

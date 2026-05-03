import { Button, Card } from 'react-bootstrap'
import useNotification from '../../hooks/useNotification'

/**
 * @typedef {Object} Product 
 * @property {string} article 
 * @property {string} type_name
 * @property {string} product_name
 * @property {number} min_price_for_partner
 * @property {number?} materials_amount 
 * @property {string?} unit_measurement 
 * @property {any[]} materials
 *
 * @param {Object} params
 * @param {Product} params.product 
 * @param {number} params.materialsAmount 
 * @param {string?} params.measurementUnit 
 * @param {boolean?} params.calculateMode 
 * @param {function} params.handleCalculate 
 * @returns 
 */
function ProductView({ product, materialsAmount, measurementUnit, calculateMode, handleCalculate }) {
    return (
        <Card className="w-[400px] h-[600px]">
            <Card.Header className="flex flex-col-reverse justify-between bg-[#8A5A44] h-[60px]">
                <Card.Subtitle>{product.type_name}</Card.Subtitle>
                <Card.Title>{product.product_name}</Card.Title>
            </Card.Header>
            <Card.Body className="bg-[#F4E6D4]">
                <div className="flex justify-between">
                    <Card.Text>Минимальная стоимость для партнеров:</Card.Text>
                    <Card.Text>{product.min_price_for_partner} ₽</Card.Text>
                </div>
                {(materialsAmount && measurementUnit) && 
                    <div className='flex justify-between'>
                        <Card.Text>Необходимое количество материала:</Card.Text>
                        <Card.Text>{materialsAmount} {measurementUnit}</Card.Text>
                    </div>
                }
            </Card.Body>
            <Card.Footer className="flex justify-between items-center bg-[#8A5A44]">
                <div className='flex gap-2'>
                    <Card.Text>Артикул: </Card.Text>
                    <Card.Text>{product.article}</Card.Text>
                </div>
                {calculateMode && (
                    <button
                        className="bg-[#8A5A44] text-white p-2 rounded shadow-sm"
                        onClick={() => handleCalculate(product.product_name, product.type_id)}
                    >Рассчитать</button>
                )}
            </Card.Footer>
        </Card>
    )
}

export default ProductView

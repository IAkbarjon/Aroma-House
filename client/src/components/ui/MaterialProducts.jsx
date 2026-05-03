import { Button, Form, Modal } from 'react-bootstrap'
import { useData } from '../../contexts/DataContext'
import ProductView from './ProductView'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import useNotification from '../../hooks/useNotification'
import { calculateProductQuantity } from '../../utils/productUtils'

function MaterialsProducts({ materialId, onClose }) {
    const [materialsCount, setMaterialsCount] = useState(0)
    const [productHeight, setProductHeight] = useState(0)
    const [productDiameter, setProductDiameter] = useState(0)
    const [isCalculateMode, setIsCalculateMode] = useState(false)
    
    const { materials, products } = useData()
    const navigate = useNavigate()
    const notification = useNotification()

    const material = materials.find(m => m.id === materialId)
    const materialProducts = products.filter(p => p.materials.some(m => m.material_id === materialId)) ?? []

    if (!material) {
        navigate('/materials', { replace: true })
    }

    const handleCalculate = (productName, productTypeId) => {
        if (!productTypeId || !materialsCount || !productHeight || !productDiameter) {
            notification.info(-1)
            return
        }
        
        const result = calculateProductQuantity(
            material.type_id,
            productTypeId,
            Number(materialsCount),
            Number(productHeight),
            Number(productDiameter)
        )
        
        notification.info(
            `Можно изготовить: ${result} ${material.unit_of_measurement}`,
            `Материал ${material.material_name}`,
            10_000
        )
    }

    return (
        <Modal show={true} onHide={onClose} size='xl'>
            <Modal.Header>
                <Modal.Title>
                    Продукты, использующие материал '{material.material_name}' в своем производстве
                </Modal.Title>
            </Modal.Header>
            <Modal.Body className='flex flex-col gap-4'>
                {materialProducts.length > 0 && (
                    isCalculateMode && (
                        <div className='flex flex-col gap-2'>
                            <div className='flex gap-2'>
                                <Form.Control
                                    type='number'
                                    value={productHeight || ''}
                                    onChange={e => setProductHeight(e.target.value)}
                                    placeholder='Высота продукта'
                                />
                                <Form.Control
                                    type='number'
                                    value={productDiameter || ''}
                                    onChange={e => setProductDiameter(e.target.value)}
                                    placeholder='Диаметр продукта'
                                />
                            </div>
                            <div className='flex gap-2'>
                                <Form.Control
                                    type='number'
                                    value={materialsCount || ''}
                                    onChange={e => setMaterialsCount(e.target.value)}
                                    placeholder='Количество сырья для расчета количества товаров'
                                    isInvalid={materialsCount < 0}
                                />
                                <Button
                                    variant='outline-secondary'
                                    onClick={() => {
                                        setIsCalculateMode(false)
                                        setMaterialsCount(0)
                                        setProductHeight(0)
                                        setProductDiameter(0)
                                    }}
                                >Закрыть</Button>
                            </div>
                            <hr />
                        </div>
                    )
                )}
                <div className='flex flex-wrap justify-center gap-3'>
                    {materialProducts.length ? (
                        materialProducts.map(p => 
                            <ProductView
                                key={p.id}
                                product={p}
                                materialId={material.id}
                                measurementUnit={material.unit_of_measurement}
                                materialsAmount={
                                    p.materials.find(m => m.material_id == material.id).materials_amount
                                }
                                calculateMode={isCalculateMode}
                                handleCalculate={handleCalculate}
                            />
                        )) : (
                            <div className='m-4'>
                                Не один из товаров не использует данный материал в своем производстве
                            </div>
                        )
                    }
                </div>
            </Modal.Body>
            <Modal.Footer>
                <Button
                    variant={isCalculateMode ? 'primary' : 'outline-primary'}
                    onClick={() => setIsCalculateMode(prev => !prev)}
                    disabled={isCalculateMode}
                > Режим расчета</Button>
                <Button variant='secondary' onClick={onClose}>Закрыть</Button>
            </Modal.Footer>
        </Modal>
    )
}

export default MaterialsProducts

import { useEffect, useState } from 'react'
import { useData } from '../contexts/DataContext'
import { Spinner } from 'react-bootstrap'
import MaterialView from '../components/ui/MaterialView'
import MaterialCreateModal from '../components/ui/MaterialCreateModal'
import MaterialsProducts from '../components/ui/MaterialProducts'

function Materials() {
    const [createMode, setCreateMode] = useState(false)
    const [editableMaterial, setEditableMaterial] = useState()
    const [selectedMaterial, setSelectedMaterial] = useState()
    const { isLoading, materials, materialsTypes, setMaterials, setTitle } = useData()

    useEffect(() => {
        setTitle('Материалы')
    }, [])

    useEffect(() => {
        if (editableMaterial) {
            setCreateMode(true)
        } else {
            setCreateMode(false)
        }
    }, [editableMaterial])

    if (isLoading) return (
        <Spinner animation='border' role='status' />
    )
    
    return (
        <div>
            <div className="flex justify-between m-4 h-[40px] pl-[calc(8%)] pr-[calc(8%)]">
                <h4>Материалы</h4>
                <button
                    className="bg-[#8A5A44] text-white p-2 rounded shadow-sm"
                    onClick={() => setCreateMode(true)}
                >Добавить</button>
            </div>
            <hr />
            <div className="flex gap-2 items-center justify-center flex-wrap">
                {materials.map(m => (
                    <MaterialView
                        id={m.id}
                        key={m.id}
                        name={m.material_name}
                        price={m.price_of_unit}
                        quantityInStock={m.quantity_in_stock}
                        minQuantity={m.min_quantity}
                        unitOfMeasurement={m.unit_of_measurement}
                        type={m.type_name}
                        requriedAmount={m.required_amount}
                        onEdit={() => { setEditableMaterial(m) }}
                        onShowProducts={() => { setSelectedMaterial(m) }}
                    />
                ))}
            </div>

            {createMode &&
                <MaterialCreateModal
                    onClose={() => {
                        setCreateMode(false)
                        setEditableMaterial(undefined)
                    }}
                    materials={materials}
                    setMaterials={setMaterials}
                    types={materialsTypes}
                    editableMaterial={editableMaterial}
                />
            }

            {selectedMaterial &&
                <MaterialsProducts
                    materialId={selectedMaterial.id}
                    onClose={() => setSelectedMaterial(undefined)}
                />
            }
        </div>
    )
}

export default Materials

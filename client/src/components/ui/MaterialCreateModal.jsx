import { useState } from 'react'
import { Button, Form, Modal } from 'react-bootstrap'
import useNotification from '../../hooks/useNotification'
import httpService from '../../services/httpService'

function MaterialCreateModal({
  onClose, materials, types, setMaterials, editableMaterial
}) {
  const [name, setName] = useState(editableMaterial?.material_name || '')
  const [typeId, setTypeId] = useState(editableMaterial?.type_id || 0)
  const [price, setPrice] = useState(editableMaterial?.price_of_unit || undefined)
  const [stockQuantity, setStockQuantity] = useState(editableMaterial?.quantity_in_stock || undefined)
  const [minQuantity, setMinQuantity] = useState(editableMaterial?.min_quantity || undefined)
  const [quantityInPackage, setQuantityInPackage] = useState(editableMaterial?.quantity_in_package || undefined)
  const [measurementUnit, setMeasurementUnit] = useState(editableMaterial?.unit_of_measurement || 0)

  const notification = useNotification()
  const measurementUnits = ['кг', 'л', 'шт', 'м']

  const handleSaveMaterial = () => {
    if (!name) {
      notification.warning('Введите название материала')
    } else if (materials.includes(name.trim())) {
      notification.warning('Материал с таким именем уже существует')
    } else if (!typeId) {
      notification.warning('Выберите тип материала')
    } else if (!price) {
      notification.warning('Введите цену материала')
    } else if (!stockQuantity) {
      notification.warning('Введите количество материала на складе')
    } else if (!minQuantity) {
      notification.warning('Введите минимальное количество материала')
    } else if (!quantityInPackage) {
      notification.warning('Введите количество материала в упаковке')
    } else if (!measurementUnit) {
      notification.warning('Выберите в чем измеряется материала')
    } else {
      const body = {
        material_name: name,
        type_id: typeId,
        price_of_unit: price,
        quantity_in_stock: stockQuantity,
        min_quantity: minQuantity,
        quantity_in_package: quantityInPackage,
        unit_of_measurement: measurementUnit,
      }
      
      ;(editableMaterial
        ? httpService.patch(`/materials/${editableMaterial.id}`, body)
        : httpService.post('/materials', body)
        ).then(res => {
          setMaterials(prev => {
            if (editableMaterial)
              return prev.map(m => m.id === res.data.id ? res.data : m)
            else
              return [...prev, res.data]
          })
          notification.success(`Материал успешно ${editableMaterial ? 'отредактирован' : 'добавлен'}`)
          onClose()
        })
        .catch(err => {
          console.error(err.error || err)
          notification.error(err.error || err)
        })
    }
  }

  return (
    <Modal show={true} onHide={onClose}>
      <Modal.Header>
        <Modal.Title>{editableMaterial ? 'Редактирование' : 'Добавление'} материала</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group>
            <Form.Label>Название</Form.Label>
            <Form.Control
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </Form.Group>
          <Form.Group>
            <Form.Label>Тип материала</Form.Label>
            <Form.Select
              value={typeId}
              onChange={e => setTypeId(e.target.value)}
            >
              <option value={0} disabled>-- Выберите тип материала --</option>
              {types.map(t => (
                <option key={t.id} value={t.id}>{t.type_name}</option>
              ))}
            </Form.Select>
          </Form.Group>
          <Form.Group>
            <Form.Label>Стоимость</Form.Label>
            <Form.Control
              type='number'
              value={price || ''}
              onChange={e => setPrice(Number.parseFloat(e.target.value))}
            />
          </Form.Group>
          <Form.Group>
            <Form.Label>Количество на складе</Form.Label>
            <Form.Control
              type='number'
              value={stockQuantity || ''}
              onChange={e => setStockQuantity(Number.parseFloat(e.target.value))}
            />
          </Form.Group>
          <Form.Group>
            <Form.Label>Минимальное количество</Form.Label>
            <Form.Control
              type='number'
              value={minQuantity || ''}
              onChange={e => setMinQuantity(Number.parseFloat(e.target.value))}
            />
          </Form.Group>
          <Form.Group>
            <Form.Label>Количество в упаковке</Form.Label>
            <Form.Control
              type='number'
              value={quantityInPackage || ''}
              onChange={e => setQuantityInPackage(Number.parseFloat(e.target.value))}
            />
          </Form.Group>
          <Form.Group>
            <Form.Label>Единица измерения</Form.Label>
            <Form.Select
              value={measurementUnit}
              onChange={e => setMeasurementUnit(e.target.value)}
            >
              <option value="0" disabled>-- Выберите единицу измерения --</option>
              {measurementUnits.map(m => (
                <option key={m} value={m}>{m}</option>
              ))}
            </Form.Select>
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={() => onClose()}>Отмена</Button>
        <Button variant="success" onClick={handleSaveMaterial}>{editableMaterial ? 'Сохранить' : 'Добавить'}</Button>
      </Modal.Footer>
    </Modal>
  )
}

export default MaterialCreateModal

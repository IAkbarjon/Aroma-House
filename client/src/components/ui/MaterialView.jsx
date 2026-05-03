import { Button, Card } from 'react-bootstrap'

function MaterialView({
  name, price, quantityInStock, minQuantity, unitOfMeasurement, type, requriedAmount, onEdit, onShowProducts
}) {
  return (
    <Card className="w-[400px] h-[600px]">
      <Card.Header className="flex justify-between flex-wrap-reverse bg-[#8A5A44] h-[60px]">
        <Card.Subtitle>{type}</Card.Subtitle>
        <Card.Title>{name}</Card.Title>
      </Card.Header>
      <Card.Body className="bg-[#F4E6D4]">
        <div className="flex justify-between">
          <Card.Text>Минимальное количество</Card.Text>
          <Card.Text>{minQuantity} {unitOfMeasurement}</Card.Text>
        </div>
        <div className="flex justify-between">
          <Card.Text>Количество на складе</Card.Text>
          <Card.Text>{quantityInStock} {unitOfMeasurement}</Card.Text>
        </div>
        <div>
          <Card.Text>Цена: {price} ₽</Card.Text>
        </div>
        <div className='flex justify-end gap-2'>
          <Card.Text>Требуемое количество: </Card.Text>
          <Card.Text>{requriedAmount || 0} {unitOfMeasurement}</Card.Text>
        </div>
      </Card.Body>
      <Card.Footer className="flex justify-end gap-2 bg-[#8A5A44]">
        <Button
          variant='secondary'
          onClick={onShowProducts}
        >Список товаров</Button>
        <button
          className="bg-[#8A5A44] text-white p-2 rounded shadow-sm"
          onClick={onEdit}
        >Редактировать</button>
      </Card.Footer>
    </Card>
  )
}

export default MaterialView

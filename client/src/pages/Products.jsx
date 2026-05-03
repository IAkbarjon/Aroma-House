import { useEffect, useState } from 'react'
import { useData } from '../contexts/DataContext'
import ProductView from '../components/ui/ProductView'
import { Form } from 'react-bootstrap'

function Products() {
    const [materialsCount, setMaterialsCount] = useState(0)
    const { setTitle, products } = useData()

    useEffect(() => {
        setTitle('Товары')
    }, [])
    
    return (
        <div className='h-full w-full'>
            <div className="flex justify-start m-4 h-[40px] pl-[calc(8%)] pr-[calc(8%)] gap-[10%]">
                <h4>Товары</h4>
            </div>
            <hr />
            <div className="flex gap-2 items-center justify-center flex-wrap">
                {products.map(p => (
                    <ProductView
                        key={p.id}
                        product={p}
                    />
                ))}
            </div>
        </div>
    )
}

export default Products

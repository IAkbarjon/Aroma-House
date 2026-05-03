import { createContext, useContext, useEffect, useState } from 'react'
import useNotification from '../hooks/useNotification'
import httpService from '../services/httpService'

const DataContext = createContext()

const useData = () => {
    const context = useContext(DataContext)

    if (!context) {
        throw new Error('DataContext must be used within DataProvider')
    }

    return context
}

const DataProvider = ({ children }) => {
    const [materials, setMaterials] = useState([])
    const [products, setProducts] = useState([])
    const [materialsTypes, setMaterialsTypes] = useState()
    const [productsTypes, setProductsTypes] = useState()
    const [title, setTitle] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const notification = useNotification()

    const [loads, setLoads] = useState({
        materials: true,
        materialsTypes: true,
        products: true,
        productsTypes: true,
    })

    useEffect(() => {
        document.title = 'Арома дом' + (title ? ` — ${title}` : '')
    }, [title])

    // Проверка и установка значния загрузки
    useEffect(() => {
        for (const field in loads) {
            if (loads[field]) {
                setIsLoading(true)
                return
            }
            setIsLoading(false)
        }
    }, [loads])

    useEffect(() => {
        getData()
    }, [])

    // Загрузка всех данных из бд
    const getData = () => {
        loadMaterials()
        loadMaterialsTypes()
        loadProducts()
        loadProductsTypes()
    }

    const loadMaterials = () => {
        httpService.get('/materials')
            .then(res => {
                const data = res.data ?? []
                setMaterials(data)
                dataRepository.materials = data
            })
            .catch(() => {
                notification.error('Не удалось загрузить материалы')
            })
            .finally(() => setLoads(prev => ({ ...prev, materials: false })))
    }

    const loadMaterialsTypes = () => {
        httpService.get('/materials/types')
            .then(res => {
                const data = res.data ?? []
                setMaterialsTypes(data)
                dataRepository.materialsTypes = data
            })
            .catch(() => {
                notification.error('Не удалось загрузить типы материалов')
            })
            .finally(() => setLoads(prev => ({ ...prev, materialsTypes: false })))
    }

    const loadProducts = () => {
        httpService.get('/products')
            .then(res => {
                const data = res.data ?? []
                setProducts(data)
                dataRepository.products = data
            })
            .catch(() => {
                notification.error('Не удалось загрузить товары')
            })
            .finally(() => setLoads(prev => ({ ...prev, products: false })))
    }

    const loadProductsTypes = () => {
        httpService.get('/products/types')
            .then(res => {
                const data = res.data ?? []
                setProductsTypes(data)
                dataRepository.productsTypes = data
            })
            .catch(() => {
                notification.error('Не удалось загрузить типы товаров')
            })
            .finally(() => setLoads(prev => ({ ...prev, productsTypes: false })))
    }
    
    const value = {
        isLoading,
        title,
        materials,
        products,
        materialsTypes,
        productsTypes,
        setTitle,
        setMaterials,
    }
    
    return (
        <DataContext.Provider value={value}>
            {children}
        </DataContext.Provider>
    )
}

// Данные для использования вне компонентов
const dataRepository = {
    materials: [],
    products: [],
    materialsTypes: [],
    productsTypes: []
}

const getDataRepository = () => dataRepository

export { DataProvider, useData, getDataRepository, DataProvider as default }

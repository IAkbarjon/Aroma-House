import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Heading from './components/layout/Heading'
import Materials from './pages/Materials'
import Products from './pages/Products'
import DataProvider from './contexts/DataContext'
import NotificationProvider from './contexts/NotificationContext'

function App() {
    return (
        <NotificationProvider>
            <DataProvider>
                <BrowserRouter>
                    <Routes>
                        <Route element={<Heading />}>
                            <Route path='/materials' element={<Materials />} />
                            <Route path='/products' element={<Products />} />
                            <Route path='*' element={<Navigate to='/materials' replace />} />
                        </Route>
                    </Routes>
                </BrowserRouter>
            </DataProvider>
        </NotificationProvider>
    )
}

export default App

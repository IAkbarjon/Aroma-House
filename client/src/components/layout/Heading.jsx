import { Outlet, useNavigate } from 'react-router-dom'

function Heading() {
    const navigate = useNavigate()
    const routes = [
        {
            path: 'materials',
            title: 'Материалы'
        },
        {
            path: 'products',
            title: 'Товары'
        }
    ]
    
    return (
        <div className='flex flex-col'>
            <header className='bg-[#F4E6D4] flex items-center justify-between h-[60px] pl-[40px] pr-[40px] fixed top-0 left-0 right-0 z-10'>
                <h2 className='text-[#8A5A44]!'>Арома дом</h2>
                <nav className="flex gap-[30px] items-center">
                    {routes.map((route, idx) => (
                        <button
                            key={idx}
                            className="text-[#8A5A44]"
                            onClick={() => navigate(route.path)}
                            tabIndex={-1}
                        >{route.title}</button>
                    ))}
                </nav>
            </header>

            <div className="mt-[60px]">
                <Outlet />
            </div>
        </div>
    )
}

export default Heading

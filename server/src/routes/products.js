import { Router } from 'express'
import pool from '../services/db.service.js'

const router = Router()

router.get('/', async (req, res) => {
    try {
        // const result = await pool.query(`
        //     SELECT
        //         p.*,
        //         t.type_name,
        //         mp.material_id,
        //         mp.materials_amount
        //     FROM products p
        //     LEFT JOIN types_of_products t
        //         ON p.type_id = t.id
        //     LEFT JOIN materials_for_products mp
        //         ON p.id = mp.product_id
        //     GROUP BY p.id
        //     ORDER BY p.id
        // `)

        const result = await pool.query(`
            SELECT
                p.*,
                t.type_name,
                COALESCE(
                    json_agg(
                        json_build_object(
                            'material_id', mp.material_id,
                            'materials_amount', mp.materials_amount
                        )
                    ) FILTER (WHERE mp.material_id IS NOT NULL),
                    '[]'::json
                ) as materials
            FROM products p
            LEFT JOIN types_of_products t ON p.type_id = t.id
            LEFT JOIN materials_for_products mp ON p.id = mp.product_id
            GROUP BY p.id, t.type_name
            ORDER BY p.id
        `)

        return res.status(200).json({
            success: true,
            data: result.rows
        })
    } catch (error) {
        return res.status(error.status || 500).json({
            error: error.message || erro
        })
    }
})

router.get('/types', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT *
            FROM types_of_products
        `)

        return res.status(200).json({
            success: true,
            data: result.rows
        })
    } catch (error) {
        return res.status(error.status || 500).json({
            error: error.message || error
        })
    }
})

export default router

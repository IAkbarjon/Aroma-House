import { Router } from 'express'
import pool from '../services/db.service.js'
import { validateBodyFields } from '../utils/formValidate.js'

const router = Router()

const columns = ['material_name', 'type_id', 'price_of_unit', 'quantity_in_stock', 'min_quantity', 'quantity_in_package', 'unit_of_measurement']

router.get('/', async (req, res) => {
    try {
        const result =  await pool.query(`
            SELECT
                m.*,
                t.type_name,
                calc.required_amount
            FROM materials m
            JOIN types_of_materials t
                ON m.type_id = t.id
            LEFT JOIN calculate_materials_required_amounts() calc
                ON m.id= calc.material_id
            ORDER BY m.id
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

router.get('/types', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT *
            FROM types_of_materials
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

router.post('/', async (req, res) => {
    try {
        const { name, typeId, price, stockQuantity, minQuantity, quantityInPackage, measurementUnit } = req.body

        const insertQuery = `
            INSERT INTO materials
            (
                ${columns.join(', ')}
            )
            VALUES ($1, $2, $3, $4, $5, $6, $7)
            RETURNING *
        `;
            
        const values = [
            String(name).trim(),
            Number(typeId),
            Number(price),
            Number(stockQuantity),
            Number(minQuantity),
            Number(quantityInPackage),
            String(measurementUnit).trim()
        ];

        const result = await pool.query(insertQuery, values)

        return res.status(201).json({
            success: true,
            data: result.rows[0]
        })
    } catch (error) {
        return res.status(error.status || 500).json({
            error: error.message || error
        })
    }
})

router.patch('/:id', async (req, res) => {
    try {
        const { id: materialId } = req.params
        const body = req.body

        if (!materialId || !body || !(body instanceof Object)) throw {
            status: 401,
            message: 'Тело или параметры запроса неправильного формата'
        }

        if (!validateBodyFields(body, columns)) throw {
            status: 422,
            message: 'Тело запроса содержит неправильные данные'
        }

        const bodyFields = Object.keys(body)

        const query = `
            UPDATE materials
            SET ${bodyFields.map((field, index) => `${field} = $${index + 1}`).join(', ')}
            WHERE id = $${bodyFields.length + 1}
            RETURNING *
        `
        console.log(query)

        const result = await pool.query(query, [...bodyFields.map(field => body[field]), materialId])

        return res.status(201).json({
            success: true,
            data: result.rows[0]
        })
    } catch (error) {
        return res.status(error.status || 500).json({
            error: error.message || error
        })
    }
})

export default router

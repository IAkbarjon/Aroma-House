-- ==Создание таблиц==
create table types_of_materials (
	id serial primary key,
	type_name varchar(40),
	percent_of_losses decimal(5, 2)
);

create table materials (
	id serial primary key,
	material_name varchar(40),
	type_name varchar(40),
	type_id int references types_of_materials(id),
	price_of_unit decimal(10, 2),
	quantity_in_stock decimal(6, 2),
	min_quantity decimal(6, 2),
	quantity_in_package decimal(6, 2),
	unit_of_measurement varchar(10)
);

create table types_of_products (
	id serial primary key,
	type_name varchar(40),
	coefficient decimal(4, 2)
);

create table products (
	id serial primary key,
	article varchar(20),
	type_name varchar(40),
	type_id int references types_of_products(id),
	product_name varchar(40),
	min_price_for_partner decimal(10, 2)
);

create table materials_for_products (
	id serial primary key,
	material_name varchar(40),
	product_name varchar(40),
	material_id int references materials(id),
	product_id int references products(id),
	materials_amount decimal(5, 3)
);

-- ==Изменение таблиц и создание связей==
-- Материалы
update materials m
set type_id = t.id
from types_of_materials t
where t.type_name = m.type_name;

alter table materials
drop column type_name;

-- Товары
update products p
set type_id = t.id
from types_of_products t
where t.type_name = p.type_name;

alter table products
drop column type_name;

-- Материалы для товаров
-- материалы
update materials_for_products mip
set material_id = m.id
from materials m
where m.material_name = mip.material_name;

alter table materials_for_products
drop column material_name;

-- товары
update materials_for_products mip
set product_id = p.id
from products p
where p.product_name = mip.product_name;

alter table materials_for_products
drop column product_name;

-- ==Вывод данных таблиц==
select * from types_of_materials;
select * from types_of_products;
select * from materials;
select * from products;
select * from materials_for_products;

-- == Функций ==
-- Функция для расчета необходимого количества материалов для каждого материала
CREATE OR REPLACE FUNCTION calculate_materials_total_amount()
RETURNS TABLE (
	material_id INT,
	required_amount DECIMAL
)
LANGUAGE plpgsql
AS $$
BEGIN
	RETURN QUERY
	SELECT
		material_id,
		SUM(materials_amount) AS required_amount
	FROM materials_for_products
	GROUP BY material_id;
END;
$$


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
import pool from '../../../lib/db';

export const runtime = 'nodejs';

export async function GET() {
  try {
    const result = await pool.query('SELECT id, name, category, price, created_at FROM products ORDER BY id DESC');
    return Response.json(result.rows, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error('Product read failed:', error);
    return Response.json({ message: 'Could not load products. Please try again.' }, { status: 500 });
  }
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return invalid('Request body must be valid JSON.');
  }
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const category = typeof body?.category === 'string' ? body.category.trim() : '';
  const price = typeof body?.price === 'number' || typeof body?.price === 'string' ? String(body.price).trim() : '';

  if (!name || name.length > 100) return invalid('Enter a name between 1 and 100 characters.');
  if (!category || category.length > 50) return invalid('Enter a category between 1 and 50 characters.');
  if (!/^\d{1,8}(\.\d{1,2})?$/.test(price)) {
    return invalid('Enter a non-negative price up to 99999999.99 with at most two decimal places.');
  }

  try {
    const { rows } = await pool.query(
      'INSERT INTO products (name, category, price) VALUES ($1, $2, $3) RETURNING id, name, category, price, created_at',
      [name, category, price],
    );
    return Response.json(rows[0], { status: 201 });
  } catch (error) {
    console.error('Product insert failed:', error);
    return Response.json({ message: 'Could not save the product. Please try again.' }, { status: 500 });
  }
}

function invalid(message) {
  return Response.json({ message }, { status: 400 });
}

import { createGroceryItem, listGroceryItems } from '@/lib/server/db-actions';

// GET = obtener productos
export async function GET() {
  try {
    // obtiene productos desde DB
    const items = await listGroceryItems();

    // respuesta exitosa
    return Response.json({
      items,
    });
  } catch (error) {
    // obtiene mensaje error
    const message = error instanceof Error ? error.message : 'Error al obtener productos';

    // respuesta error
    return Response.json(
      {
        error: message,
      },
      {
        status: 500,
      }
    );
  }
}

// POST = crear producto
export async function POST(request: Request) {
  try {
    // obtiene body enviado
    const body = await request.json();

    // extrae propiedades
    const { name, category, quantity, priority } = body;

    // validación básica
    if (!name || !category || !priority) {
      return Response.json(
        {
          error: 'Por favor completa todos los campos requeridos.',
        },
        {
          status: 400,
        }
      );
    }

    // crea producto
    const item = await createGroceryItem({
      name,
      category,
      quantity,
      priority,
    });

    // respuesta creada
    return Response.json(
      {
        item,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    // obtiene mensaje error
    const message = error instanceof Error ? error.message : 'Error al crear producto';

    // respuesta error
    return Response.json(
      {
        error: message,
      },
      {
        status: 500,
      }
    );
  }
}

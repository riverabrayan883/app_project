import {
  deleteGroceryItem,
  setGroceryItemPurchased,
  updateGroceryItemQuantity,
} from '@/lib/server/db-actions';

// PATCH = actualizar producto
export async function PATCH(request: Request, { id }: { id: string }) {
  try {
    // obtiene datos enviados desde frontend
    const body = await request.json();

    // si existe quantity:
    // actualiza cantidad
    // si no:
    // cambia purchased
    const item = body.quantity
      ? await updateGroceryItemQuantity(id, body.quantity)
      : await setGroceryItemPurchased(id, body.purchased ?? true);

    // si no encuentra producto
    if (!item) {
      return Response.json(
        {
          error: 'Producto no encontrado.',
        },
        {
          status: 404,
        }
      );
    }

    // respuesta exitosa
    return Response.json({
      item,
    });
  } catch (error) {
    // obtiene mensaje de error
    const message = error instanceof Error ? error.message : 'Error al actualizar producto';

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

// DELETE = eliminar producto
export async function DELETE(_request: Request, { id }: { id: string }) {
  try {
    // elimina producto
    await deleteGroceryItem(id);

    // respuesta exitosa
    return Response.json({
      ok: true,
    });
  } catch (error) {
    // obtiene mensaje de error
    const message = error instanceof Error ? error.message : 'Error al eliminar producto';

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

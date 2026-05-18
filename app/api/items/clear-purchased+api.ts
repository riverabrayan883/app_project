import { clearPurchasedItems } from '@/lib/server/db-actions';

// endpoint POST
export async function POST() {
  try {
    // elimina productos comprados
    await clearPurchasedItems();

    // respuesta exitosa
    return Response.json({
      ok: true,
    });
  } catch (error) {
    // obtiene mensaje de error
    const message =
      error instanceof Error ? error.message : 'Error al limpiar productos completados';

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

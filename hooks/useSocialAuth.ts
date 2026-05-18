import { useSSO } from '@clerk/expo';
import { useState } from 'react';
import { Alert } from 'react-native';

const useSocialAuth = () => {
  // guarda qué proveedor está cargando
  const [loadingStrategy, setLoadingStrategy] = useState<string | null>(null);

  // hook de Clerk para autenticación SSO
  const { startSSOFlow } = useSSO();

  const handleSocialAuth = async (strategy: 'oauth_google' | 'oauth_github' | 'oauth_apple') => {
    // evita múltiples procesos simultáneos
    if (loadingStrategy) return;

    // guarda el proveedor actual
    setLoadingStrategy(strategy);

    try {
      // inicia el flujo OAuth
      const { createdSessionId, setActive } = await startSSOFlow({
        strategy,
      });

      // valida que la sesión exista
      if (!createdSessionId || !setActive) {
        Alert.alert(
          'Inicio de sesión incompleto',
          'El inicio de sesión no se completó. Inténtalo nuevamente.'
        );

        return;
      }

      // activa la sesión creada
      await setActive({
        session: createdSessionId,
      });
    } catch (error) {
      console.log('💥 Error en autenticación social:', error);

      Alert.alert('Error', 'No se pudo iniciar sesión. Inténtalo nuevamente.');
    } finally {
      setLoadingStrategy(null);
    }
  };

  return {
    handleSocialAuth,
    loadingStrategy,
  };
};

export default useSocialAuth;

import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Linking from 'expo-linking';
import { router } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import styles from '../components/styles/checkoutStyles';
import styles2 from '../components/styles/localizacionStyles';
import { useCarrito } from '@/context/CarritoContext';
import { Typography, Spacing, Radius } from '@/constants/theme';

export default function Checkout() {
  const [loading, setLoading] = useState(false);
  const { carrito, totalPrecio, vaciarCarrito } = useCarrito();

  const BACKEND_URL = 'https://50ee-187-249-110-232.ngrok-free.app';

  const subtotal = totalPrecio;
  const envio = 15;
  const total = subtotal + envio;

  const clienteData = {
    email: 'rumenhussen@gmail.com',
    nombre: 'Jane Doe',
    direccion: '3 Newbridge Court, Chino Hills, CA 91709, United States'
  };

  useEffect(() => {
    const subscription = Linking.addEventListener('url', handleDeepLink);
    Linking.getInitialURL().then((url) => {
      if (url) handleDeepLink({ url });
    });
    return () => subscription.remove();
  }, []);

  const handleDeepLink = async ({ url }: { url: string }) => {
    WebBrowser.dismissBrowser();
    try {
      let status = null;
      if (url.includes('status=')) {
        const match = url.match(/status=([^&]+)/);
        if (match) status = match[1];
      }

      const isSuccess = url.includes('/congrats') || url.includes('success') || url.includes('approved') || status === 'approved';
      const isFailure = url.includes('/failure') || url.includes('fail') || status === 'rejected';
      const isPending = url.includes('/pending') || status === 'pending';

      if (isSuccess) {
        vaciarCarrito();
        setTimeout(() => {
          router.replace({
            pathname: '/successPay',
            params: { message: 'Pago procesado exitosamente', total: total.toString() }
          });
        }, 500);
      } else if (isFailure) {
        Alert.alert('Pago rechazado', 'No se pudo procesar tu pago.', [
          { text: 'Reintentar', onPress: () => handlePayment() },
          { text: 'Cancelar', style: 'cancel' }
        ]);
      } else if (isPending) {
        Alert.alert('Pago pendiente', 'Tu pago está siendo procesado.', [
          { text: 'Entendido', onPress: () => router.replace('/') }
        ]);
      }
    } catch (error: any) {
      console.error('Error procesando deep link:', error);
    }
  };

  const handlePayment = async () => {
    if (carrito.length === 0) {
      Alert.alert('Carrito vacío', 'No hay productos para pagar');
      return;
    }
    setLoading(true);
    try {
      const items = carrito.map(producto => ({
        title: producto.nombreProducto,
        description: producto.descripcion || 'Producto',
        quantity: producto.cantidad,
        unit_price: Number(producto.precio),
        currency_id: 'MXN'
      }));
      items.push({
        title: 'Costo de envío',
        description: 'Envío a domicilio',
        quantity: 1,
        unit_price: envio,
        currency_id: 'MXN'
      });

      const payload = {
        items,
        back_urls: {
          success: 'abarrotess://checkout/successPay',
          failure: 'abarrotess://checkout/paymentFailure',
          pending: 'abarrotess://checkout/pending'
        },
        auto_return: 'approved',
        metadata: { email: clienteData.email, nombre: clienteData.nombre, direccion: clienteData.direccion, subtotal, envio, total }
      };

      const response = await fetch(`${BACKEND_URL}/api/payments/create-preference`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'No se pudo crear la preferencia.');

      const paymentUrl = data.init_point || data.sandbox_init_point;
      if (!paymentUrl) throw new Error("El backend no devolvió la URL de pago.");

      const result = await WebBrowser.openBrowserAsync(paymentUrl, {
        showTitle: true,
        toolbarColor: '#009EE3',
      });

      const pollInterval = setInterval(async () => {
        try {
          const response = await fetch(`${BACKEND_URL}/api/pagos/ultimo/${clienteData.email}`);
          if (response.ok) {
            const pago = await response.json();
            clearInterval(pollInterval);
            WebBrowser.dismissBrowser();
            vaciarCarrito();
            router.replace({ pathname: '/successPay', params: { recibo: JSON.stringify(pago) } });
          }
        } catch (error) {
          console.log('Esperando pago...', error);
        }
      }, 3000);

      setTimeout(() => clearInterval(pollInterval), 120000);

      if (result.type === 'cancel') {
        clearInterval(pollInterval);
        Alert.alert('Pago cancelado', '¿Deseas intentar nuevamente?', [
          { text: 'Sí', onPress: () => handlePayment() },
          { text: 'No', style: 'cancel' }
        ]);
      }
    } catch (error: any) {
      Alert.alert('Error al procesar pago', error.message || 'No se pudo conectar con el servidor.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.root} contentContainerStyle={{ paddingBottom: Spacing.xxl }}>

        {/* Header */}
        <View style={styles.headerContainer}>
          <Text style={styles.headerTitle}>Dirección de envío</Text>
        </View>
        {/* Dirección */}
        <View style={styles.section}>
          <View style={styles.card}>
            <View style={styles.cardRow}>
              <View style={styles.cardInfo}>
                <Text style={styles.name}>{clienteData.nombre}</Text>
                <Text style={styles.address}>{clienteData.direccion}</Text>
              </View>
              <TouchableOpacity onPress={() => router.push("/addresses")}>
                <Text style={styles.changeButton}>Editar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Productos */}
        <View style={styles.section}>
          <Text style={styles2.sectionTitle}>Productos ({carrito.length})</Text>
          <View style={styles.card}>
            {carrito.map((producto) => (
              <View key={producto.productoId} style={localStyles.productoRow}>
                <Image source={{ uri: producto.imagen }} style={localStyles.productoImage} />
                <View style={{ flex: 1 }}>
                  <Text style={{ ...Typography.styles.cardTitle }}>{producto.nombreProducto}</Text>
                  <Text style={{ ...Typography.styles.subtitle, color: "#8E8E93" }}>
                    Cantidad: {producto.cantidad}
                  </Text>
                </View>
                <Text style={{ ...Typography.styles.price }}>
                  ${(producto.precio * producto.cantidad).toFixed(2)}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Contacto */}
        <View style={styles.section}>
          <Text style={styles2.sectionTitle}>Información de contacto</Text>
          <View style={styles2.card}>
            <View style={styles2.infoRow}>
              <View style={styles2.iconCircle}>
                <MaterialCommunityIcons name="email-outline" size={20} color="#000" />
              </View>
              <View style={styles2.infoContent}>
                <View style={styles2.inlineRow}>
                  <Text style={styles2.value}>{clienteData.email}</Text>
                  <View style={styles2.editCircle}>
                    <MaterialCommunityIcons name="pencil-outline" size={20} color="#000" />
                  </View>
                </View>
                <Text style={styles2.label}>Correo</Text>
              </View>
            </View>

            <View style={styles2.infoRow}>
              <View style={styles2.iconCircle}>
                <MaterialCommunityIcons name="phone-outline" size={20} color="#000" />
              </View>
              <View style={styles2.infoContent}>
                <View style={styles2.inlineRow}>
                  <Text style={styles2.value}>+88-692-764-269</Text>
                  <View style={styles2.editCircle}>
                    <MaterialCommunityIcons name="pencil-outline" size={20} color="#000" />
                  </View>
                </View>
                <Text style={styles2.label}>Teléfono</Text>
              </View>
            </View>

            <Text style={[styles2.sectionTitle, { marginTop: Spacing.sm }]}>Dirección</Text>
            <View style={styles2.infoRow}>
              <View style={styles2.iconCircle}>
                <MaterialCommunityIcons name="map-marker-outline" size={20} color="#000" />
              </View>
              <View>
                <Text style={styles2.value}>Marquez Hoyos, Veracruz, 12908</Text>
              </View>
            </View>

            <Image
              source={require('../assets/images/map.png')}
              style={styles2.map}
              resizeMode="cover"
            />
          </View>
        </View>

        {/* Resumen */}
        <View style={styles.summarySection}>
          <View style={[styles.card, { gap: Spacing.sm }]}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>${subtotal.toFixed(2)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Envío</Text>
              <Text style={styles.summaryValue}>${envio}</Text>
            </View>
            <View style={[styles.summaryRow, { paddingTop: Spacing.sm, borderTopWidth: 1, borderTopColor: "#F2F2F7" }]}>
              <Text style={styles.summaryTotal}>Total</Text>
              <Text style={styles.summaryTotal}>${total.toFixed(2)}</Text>
            </View>
          </View>
        </View>

        {/* Botón pagar */}
        <TouchableOpacity
          style={[localStyles.payButton, loading && { opacity: 0.6 }]}
          onPress={handlePayment}
          disabled={loading}
        >
          <View style={localStyles.payButtonContent}>
            {loading ? (
              <>
                <ActivityIndicator color="#fff" size="small" />
                <Text style={localStyles.payButtonText}>Procesando...</Text>
              </>
            ) : (
              <>
                <MaterialCommunityIcons name="credit-card-outline" size={22} color="#fff" />
                <Text style={localStyles.payButtonText}>Pagar ${total.toFixed(2)}</Text>
              </>
            )}
          </View>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const localStyles = StyleSheet.create({
  productoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F7',
    gap: Spacing.sm,
  },
  productoImage: {
    width: 50,
    height: 50,
    borderRadius: Radius.sm,
  },
  payButton: {
    backgroundColor: '#009EE3',
    borderRadius: Radius.md,
    padding: Spacing.md,
    marginHorizontal: Spacing.md,
    marginTop: Spacing.sm,
    elevation: 3,
  },
  payButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  payButtonText: {
    ...Typography.styles.button,
    color: '#fff',
  },
});
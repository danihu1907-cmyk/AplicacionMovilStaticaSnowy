import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import {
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
  const { carrito, totalPrecio, vaciarCarrito } = useCarrito();

  const subtotal = totalPrecio;
  const envio = 0;
  const total = subtotal + envio;

  const clienteData = {
    email: 'alexishh@gmail.com.com',
    nombre: 'Alexis Huerta Hernandez',
    direccion: '3 Potrero Viejo, Veracruz, CA 91709'
  };

  const handlePayment = () => {
    vaciarCarrito();
    router.replace({
      pathname: '/successPay',
      params: { message: 'Pago procesado exitosamente', total: total.toString() }
    });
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
                <Image source={producto.imagen} style={localStyles.productoImage} resizeMode="contain" />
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
                <Text style={styles2.value}>Potrero Viejo, Veracruz, 12908</Text>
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
          style={localStyles.payButton}
          onPress={handlePayment}
        >
          <View style={localStyles.payButtonContent}>
            <MaterialCommunityIcons name="credit-card-outline" size={22} color="#fff" />
            <Text style={localStyles.payButtonText}>Pagar ${total.toFixed(2)}</Text>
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
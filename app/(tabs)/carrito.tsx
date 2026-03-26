import {
  View,
  ScrollView,
  Image,
  Text,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import styles from "@/components/styles/carritoStyles";
import { useCarrito } from "@/context/CarritoContext";

export default function Cart() {
  const router = useRouter();
  const { carrito, eliminarProducto, actualizarCantidad, totalPrecio } = useCarrito();

  const cambiarCantidad = (productoId: string, cambio: number) => {
    const producto = carrito.find(p => p.productoId === productoId);
    if (producto) {
      actualizarCantidad(productoId, producto.cantidad + cambio);
    }
  };

  const irAlCheckout = () => {
    if (carrito.length === 0) {
      alert('Tu carrito está vacío');
      return;
    }
    router.push('/checkout');
  };

  const totalItems = carrito.reduce((acc, p) => acc + p.cantidad, 0);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.root} contentContainerStyle={styles.scrollContent}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Carrito</Text>
          <Text style={styles.headerCount}>
            {totalItems} {totalItems === 1 ? 'artículo' : 'artículos'}
          </Text>
        </View>

        {/* Lista de productos */}
        {carrito.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Tu carrito está vacío</Text>
          </View>
        ) : (
          carrito.map((producto) => (
            <View key={producto.productoId} style={styles.card}>

              {/* Imagen + info + precio */}
              <View style={styles.cardTop}>
                <View style={styles.productImageWrapper}>
                  <Image
                    source={producto.imagen}
                    style={styles.productImage}
                    resizeMode="contain"
                  />
                </View>

                <View style={styles.productInfo}>
                  <Text style={styles.productName}>{producto.nombreProducto}</Text>
                  <Text style={styles.productCategory}>{producto.descripcion}</Text>
                </View>

                <Text style={styles.productPrice}>
                  ${(producto.precio * producto.cantidad).toFixed(2)}
                </Text>
              </View>

              {/* Cantidad + Eliminar */}
              <View style={styles.cardBottom}>
                <View style={styles.quantityRow}>
                  <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() => cambiarCantidad(producto.productoId, -1)}
                  >
                    <Text style={styles.quantityButtonText}>−</Text>
                  </TouchableOpacity>

                  <Text style={styles.quantityText}>{producto.cantidad}</Text>

                  <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() => cambiarCantidad(producto.productoId, 1)}
                  >
                    <Text style={styles.quantityButtonText}>+</Text>
                  </TouchableOpacity>
                </View>

                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => eliminarProducto(producto.productoId)}
                >
                  <Text style={styles.deleteButtonText}>Eliminar</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}

        {/* Totales — solo si hay productos */}
        {carrito.length > 0 && (
          <View style={styles.totalsCard}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Subtotal</Text>
              <Text style={styles.totalValue}>${totalPrecio.toFixed(2)}</Text>
            </View>

            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Envío</Text>
              <Text style={styles.totalValue}>Gratis</Text>
            </View>

            <View style={styles.totalDivider} />

            <View style={styles.totalRow}>
              <Text style={styles.totalFinalLabel}>Total</Text>
              <Text style={styles.totalFinalValue}>${totalPrecio.toFixed(2)}</Text>
            </View>
          </View>
        )}

      </ScrollView>

      {/* Botón verificar */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.verifyButton} onPress={irAlCheckout}>
          <Text style={styles.verifyButtonText}>Verificar</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}
import { View, Text, TextInput, ScrollView, TouchableOpacity, Image, ActivityIndicator, RefreshControl, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import styles from '../../components/styles/indexStyles';
import { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import { useCarrito } from '@/context/CarritoContext';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Producto {
  productoId: string;
  nombreProducto: string;
  imagen: string;
  descripcion: string;
  precio: number;
  cantidad: number;
}

const API_URL = "https://50ee-187-249-110-232.ngrok-free.app";

export default function Home() {
  const router = useRouter();
  const [productos, setProductos] = useState<Producto[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const { agregarProducto, totalItems } = useCarrito();

  const obtenerProductos = async (esRefresh = false) => {
    try {
      if (!esRefresh) setLoading(true);
      const respuesta = await fetch(`${API_URL}/api/Producto`, {
        method: 'GET',
        headers: {
          'ngrok-skip-browser-warning': 'true',
          'Content-Type': 'application/json',
        },
      });
      if (!respuesta.ok) return;
      const data = await respuesta.json();
      const productosConImagenes = data.map((p: Producto) => ({
        ...p,
        imagen: p.imagen.replace('https://localhost:5264', API_URL)
      }));
      setProductos(productosConImagenes);
    } catch (error) {
      // Error silencioso
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    obtenerProductos(true);
  };

  const agregarAlCarrito = (producto: Producto) => {
    agregarProducto(producto);
    Alert.alert(
      'Producto agregado',
      `${producto.nombreProducto} agregado al carrito`,
      [
        { text: 'Seguir comprando', style: 'cancel' },
        { text: 'Ir al carrito', onPress: () => router.push('/(tabs)/carrito') }
      ]
    );
  };

  useEffect(() => {
    obtenerProductos();
    const interval = setInterval(() => obtenerProductos(true), 10000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F2F2F7' }}>
        <ActivityIndicator size="large" color="#4A90E2" />
        <Text style={{ marginTop: 10, fontSize: 14, color: '#8E8E93' }}>Cargando productos...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F2F2F7' }}>
      <ScrollView
        style={styles.container}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#4A90E2']} tintColor="#4A90E2" />
        }
      >
        {/* Header — título a la izquierda, campana a la derecha */}
        <View style={styles.headerRow}>
          <View style={styles.headerLeft}>
            <Text style={styles.locationText}>Bienvenido Alexis</Text>
            <Text style={styles.greetingText}>¿Qué vas a comprar hoy? 🛒</Text>
          </View>

          <TouchableOpacity
            style={styles.bagIcon}
            onPress={() => router.push('/(tabs)/carrito')}
          >
            <MaterialCommunityIcons name="bell-outline" size={22} color="#000" />
            {totalItems > 0 && (
              <View style={styles.notificationDot}>
                <Text style={{ color: '#fff', fontSize: 10, fontWeight: 'bold' }}>
                  {totalItems}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* Buscador */}
        <View style={styles.searchBar}>
          <View style={styles.searchInputWrapper}>
            <MaterialCommunityIcons name="magnify" size={20} color="#6e6e6e" style={styles.searchIcon} />
            <TextInput placeholder="Buscar" style={styles.searchInput} placeholderTextColor="#aaa" />
          </View>
        </View>

        {/* Filtros */}
        <View style={styles.filterRow}>
          <TouchableOpacity style={styles.filterButton}>
            <Text style={styles.filterText}>Refrescos</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.filterButton}>
            <Text style={styles.filterText}>Sabritas</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.filterButton}>
            <Text style={styles.filterText}>Limpieza</Text>
          </TouchableOpacity>
        </View>

        {/* Ordenar */}
        <View style={styles.sortFilterBar}>
          <TouchableOpacity style={styles.sortFilterItem}>
            <MaterialCommunityIcons name="tune" size={18} color="#000" style={styles.sortFilterIcon} />
            <Text style={styles.sortFilterText}>Filtros</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.sortFilterItem}>
            <MaterialCommunityIcons name="swap-vertical" size={18} color="#000" style={styles.sortFilterIcon} />
            <Text style={styles.sortFilterText}>Precio</Text>
          </TouchableOpacity>
        </View>

        {/* Productos */}
        <View style={styles.sectionWrapper}>
          <View style={styles.cardRow}>
            {productos.length === 0 ? (
              <View style={{ padding: 40, alignItems: 'center' }}>
                <MaterialCommunityIcons name="package-variant" size={80} color="#ccc" />
                <Text style={{ marginTop: 20, fontSize: 14, color: '#8E8E93' }}>
                  No hay productos disponibles
                </Text>
              </View>
            ) : (
              productos.map((p) => (
                <View key={p.productoId} style={styles.card}>
                  <View style={styles.imageWrapper}>
                    <Image source={{ uri: p.imagen }} style={styles.image} resizeMode="contain" />
                    <TouchableOpacity style={styles.favoriteIcon} onPress={() => agregarAlCarrito(p)}>
                      <MaterialCommunityIcons name="cart-outline" size={16} color="#4A90E2" />
                    </TouchableOpacity>
                  </View>
                  <Text style={styles.description} numberOfLines={2}>{p.descripcion}</Text>
                  <Text style={styles.name} numberOfLines={1}>{p.nombreProducto}</Text>
                  <Text style={styles.price}>${p.precio.toFixed(2)}</Text>
                </View>
              ))
            )}
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
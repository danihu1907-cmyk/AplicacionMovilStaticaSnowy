import { View, Text, TextInput, ScrollView, TouchableOpacity, Image, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import styles from '../../components/styles/indexStyles';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { useCarrito } from '@/context/CarritoContext';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Producto {
  productoId: string;
  nombreProducto: string;
  imagen: any;
  descripcion: string;
  precio: number;
  cantidad: number;
}

const PRODUCTOS_ESTATICOS: Producto[] = [
  {
    productoId: '1',
    nombreProducto: 'Takis Fuego',
    imagen: require('../../assets/images/Takis Fuego con especias ardientes.png'),
    descripcion: 'Takis Fuego con especias ardientes',
    precio: 18.50,
    cantidad: 50,
  },
  {
    productoId: '2',
    nombreProducto: 'Ruffles Queso',
    imagen: require('../../assets/images/Papas Ruffles sabor queso.png'),
    descripcion: 'Papas Ruffles sabor queso',
    precio: 15.00,
    cantidad: 40,
  },
  {
    productoId: '3',
    nombreProducto: 'Rexona Quantum',
    imagen: require('../../assets/images/Desodorante Rexona Quantum Dry 48H.png'),
    descripcion: 'Desodorante Rexona Quantum Dry 48H',
    precio: 52.00,
    cantidad: 20,
  },
  {
    productoId: '4',
    nombreProducto: 'Coca-Cola 600ml',
    imagen: require('../../assets/images/Botella de Coca-Cola sobre fondo blanco.png'),
    descripcion: 'Botella de Coca-Cola sobre fondo blanco',
    precio: 22.00,
    cantidad: 100,
  },
  {
    productoId: '5',
    nombreProducto: 'Power Drink',
    imagen: require('../../assets/images/powerr.png'),
    descripcion: 'Bebida energética Power',
    precio: 28.00,
    cantidad: 30,
  },
];

export default function Home() {
  const router = useRouter();
  const [searchText, setSearchText] = useState('');
  const { agregarProducto, totalItems } = useCarrito();

  const productosFiltrados = PRODUCTOS_ESTATICOS.filter((p) =>
    p.nombreProducto.toLowerCase().includes(searchText.toLowerCase()) ||
    p.descripcion.toLowerCase().includes(searchText.toLowerCase())
  );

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

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F2F2F7' }}>
      <ScrollView style={styles.container}>

        {/* Header */}
        <View style={styles.headerRow}>
          <View style={styles.headerLeft}>
            <Text style={styles.locationText}>Bienvenido Alexis</Text>
            <Text style={styles.greetingText}>¿Qué vas a comprar hoy? 🛒</Text>
          </View>

          {/* 👇 CAMPANA → va a notificaciones */}
          <TouchableOpacity
            style={styles.bagIcon}
            onPress={() => router.push('/notificaciones')}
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
            <TextInput
              placeholder="Buscar"
              style={styles.searchInput}
              placeholderTextColor="#aaa"
              value={searchText}
              onChangeText={setSearchText}
            />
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
            {productosFiltrados.length === 0 ? (
              <View style={{ padding: 40, alignItems: 'center' }}>
                <MaterialCommunityIcons name="package-variant" size={80} color="#ccc" />
                <Text style={{ marginTop: 20, fontSize: 14, color: '#8E8E93' }}>
                  No hay productos disponibles
                </Text>
              </View>
            ) : (
              productosFiltrados.map((p) => (
                <View key={p.productoId} style={styles.card}>
                  <View style={styles.imageWrapper}>
                    <Image source={p.imagen} style={styles.image} resizeMode="contain" />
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